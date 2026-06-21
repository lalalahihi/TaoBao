/**
 * 口袋助手 - 淘宝/天猫商品详情页采集器
 *
 * 输出统一的 ProductSnapshot 结构，供搬家流程消费。
 * 仅采集页面 DOM 中已经渲染的可见内容，不读取 Cookie 或登录凭证。
 *
 * 采集策略：按业务区域分区采集，避免全页面粗筛。
 *   - 主图：从主图轮播区 + 缩略图列表采集
 *   - 手机主图：优先读取移动端字段，无则 fallback 到 PC 主图
 *   - 详情图：从图文详情区域采集，需等待懒加载
 *   - SKU 图：绑定到 SKU 选项节点，输出 skuId -> image 映射
 */
(function () {
  if (!window.__PH) return;
  if (window.__PH.collectProductSnapshot) return;

  const { unique, normalizeImageUrl, MESSAGE_TYPES, sendRuntimeMessage } = window.__PH;

  const IGNORED_SKU_TOKENS = ["切换大图模式", "推荐", "有货", "保障服务", "选购更多"];

  // 通用图片过滤词：logo、icon、店铺装修、评价、推荐、二维码等
  const NOISE_IMAGE_PATTERNS = [
    /tps-2-2/i,
    /avatar/i,
    /\/logo[\.\-_]/i,
    /icon[\.\-_]/i,
    /font[\.\-_]/i,
    /qrcode/i,
    /\/banner[\.\-_]/i,
    /\/shop_logo/i,
    /tbcdn\.cn\/tps\//i
  ];

  // 主图轮播 / 缩略图区域的候选选择器，按命中优先级排列
  // 经实测淘宝新版商品页：缩略图列表 [class*="thumbnails--"] 内正好含 5 张商品主图，
  // 优先级最高；picGallery 含大图重复，作为兜底
  const MAIN_GALLERY_SELECTORS = [
    '[class*="thumbnails--"]',
    '[class*="ThumbnailList"]',
    '[class*="thumbnailList"]',
    '[class*="ThumbList"]',
    '[class*="thumbList"]',
    '[class*="MainPic"]',
    '[class*="mainPic"]',
    '[class*="PicGallery"]',
    '[class*="picGallery"]',
    '[class*="ImageGallery"]',
    '[class*="imageGallery"]',
    '[class*="Gallery--"]',
    '[class*="gallery--"]',
    '#mainPic',
    '#J_UlThumb',
    '.tb-gallery',
    '.tb-thumb',
    '.tb-thumb-list',
    '.gallery-info'
  ];

  // 图文详情区域的候选选择器
  // 经实测淘宝新版商品页：tabDetailItem--* 是最精确的详情容器（约 14 张图），
  // detailInfo--* 略大但范围仍合理；旧的 desc-- 在新版意外命中价格区，已剔除
  const DETAIL_ROOT_SELECTORS = [
    '[class*="tabDetailItem--"]',
    '[class*="detailInfo--"]',
    '[class*="DetailContent"]',
    '[class*="detailContent"]',
    '#J_DetailContent',
    '#description',
    '#J_DivItemDesc',
    '[class*="Desc--"]',
    '[class*="IframeDesc"]',
    '[class*="iframeDesc"]',
    '[class*="ProductDetail"]',
    '[class*="productDetail"]',
    '.tb-detail-hd',
    '.J_DescContent'
  ];

  // SKU 容器候选选择器
  const SKU_ROOT_SELECTORS = [
    '[class*="SkuContent"]',
    '[class*="skuContent"]',
    '[class*="Sku--"]',
    '[class*="sku--"]',
    '[class*="SkuItem"]',
    '[class*="skuItem"]',
    '[class*="SkuArea"]',
    '[class*="skuArea"]',
    '[class*="SpecArea"]',
    '[class*="specArea"]',
    '[class*="SkuValueItem"]',
    '[class*="skuValueItem"]'
  ];

  // SKU 选项节点的精确 class token 前缀（防止误匹配 valueItemImg / valueItemText / valueItemImgWrap）
  const VALUE_ITEM_TOKEN_REGEX =
    /^(?:valueItem|ValueItem|skuValueItem|SkuValueItem|skuItem|SkuItem)--/;

  /** 等待若干毫秒。 */
  function sleep(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  async function fetchCategoryFromDetailBridge(itemId, timeout = 20000) {
    const id = String(itemId || "").trim();
    if (!id) return { __categoryDebug: { detailGetdetail: "missing_item_id" } };
    const requestId = `ph-source-category-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return new Promise((resolve) => {
      const timer = window.setTimeout(() => {
        window.removeEventListener("message", onMessage);
        resolve({ __categoryDebug: { detailGetdetail: "timeout" } });
      }, timeout);
      function onMessage(event) {
        const message = event.data;
        if (
          event.source !== window ||
          message?.channel !== "PH_SOURCE_DETAIL_BRIDGE_V1" ||
          message?.direction !== "response" ||
          message?.requestId !== requestId
        ) {
          return;
        }
        window.removeEventListener("message", onMessage);
        window.clearTimeout(timer);
        if (!message.ok) {
          resolve({ __categoryDebug: { detailGetdetail: message.error || "error" } });
          return;
        }
        const result = message.result || {};
        const category = window.__PHSourceCategoryCore?.buildSourceCategory(result);
        resolve(category || {
          __categoryDebug: {
            detailGetdetail: result?.debug?.status || "empty",
            detailGetdetailRet: result?.debug?.ret || ""
          }
        });
      }
      window.addEventListener("message", onMessage);
      window.postMessage({
        channel: "PH_SOURCE_DETAIL_BRIDGE_V1",
        direction: "request",
        requestId,
        action: "GET_SOURCE_CATEGORY",
        payload: { itemId: id }
      }, "*");
    });
  }

  function getBodyText() {
    return (document.body && document.body.innerText ? document.body.innerText : "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function readMetaContent(selector) {
    const node = document.querySelector(selector);
    return node ? node.getAttribute("content") || "" : "";
  }

  function readProductParam(label) {
    const labels = Array.from(document.querySelectorAll("div, span, dt, label")).filter(
      (node) => (node.textContent || "").trim() === label
    );
    for (const node of labels) {
      const parent = node.closest('[class*="ParamsInfoItem"], [class*="param"], li, dl, div');
      if (!parent) continue;
      const text = (parent.innerText || parent.textContent || "").replace(/\s+/g, " ").trim();
      const value = text.replace(label, "").trim().replace(/^[:：]/, "").trim();
      if (value) return value;
    }
    return "";
  }

  /**
   * 从页面内嵌 inline <script> 与 ld+json 抽取类目信息。
   *
   * 淘宝详情页 SSR 阶段会把商品状态塞进 inline script，常见键：
   *   "catId":"50526625" / "categoryId":"50526625"
   *   "rootCatId":"50026601"
   *   "categoryName":"天窗及配件" / "leafCat":"天窗及配件" / "leafCategoryName":"..."
   *   "categoryPath":"50026601/50026605/50526625" / "catPath":"..."
   *   "categoryPathText":"汽车用品 > 内饰 > 天窗" / "fullPathName":"..."
   *
   * 参数信息区"类目"字段在汽配 / 家居 / 服饰大量商品都缺失，
   * inline JSON 命中率显著更高，这里把它作为 categoryName 的主要来源。
   * @returns {{catId: string, rootCatId: string, categoryName: string, leafName: string, categoryPath: string, categoryPathText: string, source: string}}
   */
  function collectCategoryFromEmbeddedJson() {
    const result = {
      catId: "",
      rootCatId: "",
      categoryName: "",
      leafName: "",
      categoryPath: "",
      categoryPathText: "",
      source: ""
    };

    const tryAssign = (key, value, source) => {
      if (!value || result[key]) return;
      result[key] = decodeJsonishText(value);
      if (!result.source) result.source = source;
    };

    const scripts = Array.from(document.querySelectorAll("script:not([src])"));
    for (const node of scripts) {
      const text = node.textContent || "";
      if (!text || text.length < 50) continue;

      // leafName 字段（最准确）：leafCat / leafCatName / leafCategoryName
      const leafMatch =
        text.match(/"leafCat"\s*:\s*"([^"]{1,40})"/) ||
        text.match(/"leafCatName"\s*:\s*"([^"]{1,40})"/) ||
        text.match(/"leafCategoryName"\s*:\s*"([^"]{1,40})"/) ||
        text.match(/"itemCategoryName"\s*:\s*"([^"]{1,60})"/) ||
        text.match(/"catName"\s*:\s*"([^"]{1,60})"/);
      if (leafMatch) tryAssign("leafName", leafMatch[1], "inline_script");

      // categoryName：精确字段名，避免命中 "categoryNameKey" 等长键
      const nameMatch = text.match(/"categoryName"\s*:\s*"([^"]{1,40})"/);
      if (nameMatch) tryAssign("categoryName", nameMatch[1], "inline_script");

      // 可读路径：categoryPathText / fullPathName / fullCatName
      const pathTextMatch =
        text.match(/"categoryPathText"\s*:\s*"([^"]{1,200})"/) ||
        text.match(/"fullPathName"\s*:\s*"([^"]{1,200})"/) ||
        text.match(/"fullCatName"\s*:\s*"([^"]{1,200})"/);
      if (pathTextMatch) tryAssign("categoryPathText", pathTextMatch[1], "inline_script");

      const pathMatch =
        text.match(/"categoryPath"\s*:\s*"([^"]+)"/) ||
        text.match(/"catPath"\s*:\s*"([^"]+)"/);
      if (pathMatch) tryAssign("categoryPath", pathMatch[1], "inline_script");

      const catIdMatch =
        text.match(/"catId"\s*:\s*"?(\d{4,})"?/) ||
        text.match(/"categoryId"\s*:\s*"?(\d{4,})"?/) ||
        text.match(/"itemCategoryId"\s*:\s*"?(\d{4,})"?/) ||
        text.match(/"leafCategory"\s*:\s*"?(\d{4,})"?/);
      if (catIdMatch) tryAssign("catId", catIdMatch[1], "inline_script");

      const rootMatch = text.match(/"rootCatId"\s*:\s*"?(\d{4,})"?/);
      if (rootMatch) tryAssign("rootCatId", rootMatch[1], "inline_script");

      if (result.leafName && result.catId && result.categoryPathText) break;
    }

    // 兜底：解析 ld+json（淘宝偶尔会输出 schema.org/Product）
    if (!result.categoryName && !result.leafName) {
      const ldNodes = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
      for (const node of ldNodes) {
        try {
          const json = JSON.parse(node.textContent || "{}");
          const graph = Array.isArray(json["@graph"]) ? json["@graph"] : [json];
          for (const item of graph) {
            const cat = item?.category;
            if (typeof cat === "string") {
              const leaf = cat.split(/[>/\\]/).map((part) => part.trim()).filter(Boolean).pop();
              if (leaf) {
                tryAssign("leafName", leaf, "ld_json");
                tryAssign("categoryName", leaf, "ld_json");
                tryAssign("categoryPathText", cat, "ld_json");
                break;
              }
            }
          }
          if (result.leafName) break;
        } catch (_) {
          /* ld+json 偶尔写得不合法，跳过 */
        }
      }
    }

    return result;
  }

  function decodeJsonishText(value) {
    let text = String(value || "").trim();
    if (!text) return "";
    try {
      text = JSON.parse(`"${text.replace(/"/g, '\\"')}"`);
    } catch (_) {
      // Keep original text when it is not JSON-escaped.
    }
    return text.replace(/\s+/g, " ").trim();
  }

  /**
   * 兜底：从页面面包屑导航抽取类目路径。
   * 旧版淘宝 PC 详情页常见 .ItemBreadcrumb / nav[aria-label="breadcrumb"] / .breadcrumb，
   * 新版多数已移除面包屑，这里只在 inline JSON 完全失败时启用。
   * @returns {{pathText: string, leafName: string, source: string}}
   */
  function collectCategoryFromBreadcrumb() {
    const directLinks = Array.from(
      document.querySelectorAll(
        '.tb-breadcrumb a, .breadcrumb a, [class*="breadcrumb"] a, [class*="Breadcrumb"] a'
      )
    )
      .map((node) => (node.textContent || "").trim())
      .filter((text) => text && text.length <= 40 && !/首页|home/i.test(text));
    if (directLinks.length > 0) {
      return {
        pathText: directLinks.join(" > "),
        leafName: directLinks[directLinks.length - 1],
        source: "breadcrumb"
      };
    }

    const selectors = [
      ".tb-breadcrumb",
      'nav[aria-label="breadcrumb"]',
      '[class*="Breadcrumb"]',
      '[class*="breadcrumb"]',
      '[class*="path-nav"]'
    ];
    for (const selector of selectors) {
      const container = document.querySelector(selector);
      if (!container) continue;
      const items = Array.from(container.querySelectorAll("a, span, li"))
        .map((node) => (node.textContent || "").trim())
        .filter((text) => text && text.length <= 30 && !/首页|home/i.test(text));
      if (items.length < 2) continue;
      const pathText = items.join(" > ");
      const leafName = items[items.length - 1];
      return { pathText, leafName, source: "breadcrumb" };
    }
    return { pathText: "", leafName: "", source: "" };
  }

  /** Collect the highest-priority category fields embedded in the source page. */
  function collectSourceCategory() {
    const embedded = collectCategoryFromEmbeddedJson();
    const sourceCategoryLeafName = embedded.leafName || embedded.categoryName || "";
    const sourceCategoryName = embedded.categoryName || embedded.leafName || "";
    let sourceCategoryPathText = embedded.categoryPathText || "";
    if (!sourceCategoryPathText && sourceCategoryLeafName) {
      sourceCategoryPathText = sourceCategoryLeafName;
    }

    let sourceCategorySource = "unknown";
    if (embedded.source === "inline_script") sourceCategorySource = "inline_json";
    else if (embedded.source === "ld_json") sourceCategorySource = "ld_json";

    return {
      sourceCatId: embedded.catId || "",
      sourceRootCatId: embedded.rootCatId || "",
      sourceCategoryName,
      sourceCategoryPath: embedded.categoryPath || "",
      sourceCategoryPathText,
      sourceCategoryLeafName,
      sourceCategorySource,
      sourceCategoryDebug: {}
    };
  }

  /** Collect low-confidence DOM category hints after all structured sources are exhausted. */
  function collectDomFallbackSourceCategory() {
    const paramCategory = readProductParam("类目");
    const breadcrumb = collectCategoryFromBreadcrumb();
    const leafName = paramCategory || breadcrumb.leafName || "";
    const pathText = breadcrumb.pathText || leafName;
    return {
      sourceCatId: "",
      sourceRootCatId: "",
      sourceCategoryName: leafName,
      sourceCategoryPath: "",
      sourceCategoryPathText: pathText,
      sourceCategoryLeafName: leafName,
      sourceCategorySource: paramCategory ? "param" : breadcrumb.source || "unknown",
      sourceCategoryDebug: {}
    };
  }

  /**
   * 判断 URL 是否为淘宝/天猫 CDN 图片。
   */
  function isTaobaoImage(src) {
    if (!src) return false;
    return /alicdn\.com|gw\.alipayobjects\.com|taobaocdn|tbcdn\.cn/.test(src);
  }

  /**
   * 判断 URL 是否为典型噪声图片（logo、icon、banner、评价头像等）。
   */
  function isNoiseImage(src) {
    if (!src) return true;
    // g.alicdn.com 是工具静态资源域（s.gif 等占位图、ICON），不是商品图
    if (/^https?:\/\/g\.alicdn\.com\b/i.test(src)) return true;
    // 文件名带 tps-W-H 且尺寸很小（W 或 H < 300）：小图标 / 按钮过滤
    const tps = src.match(/tps-(\d+)-(\d+)/i);
    if (tps && (parseInt(tps[1], 10) < 300 || parseInt(tps[2], 10) < 300)) return true;
    return NOISE_IMAGE_PATTERNS.some((re) => re.test(src));
  }

  /**
   * 从 style 属性中解析 background-image url。
   */
  function extractBackgroundImage(node) {
    if (!node || !node.getAttribute) return "";
    const style = node.getAttribute("style") || "";
    const match = style.match(/background(?:-image)?\s*:\s*url\((['"]?)(.+?)\1\)/i);
    if (match) return match[2];
    // 兜底读取 computed style
    try {
      const computed = window.getComputedStyle(node).backgroundImage;
      const m2 = computed && computed.match(/url\((['"]?)(.+?)\1\)/);
      if (m2) return m2[2];
    } catch (_) {
      // ignore
    }
    return "";
  }

  /**
   * 从一个节点子树中提取所有图片 URL。
   * 来源包括：img.src / img.currentSrc / img[data-src] / img[data-lazy-src]
   *           / source[srcset] / [style*='background-image']
   * @param {Element} root
   * @returns {string[]}
   */
  function extractImagesFrom(root) {
    if (!root) return [];
    const urls = [];

    root.querySelectorAll("img").forEach((img) => {
      const candidates = [
        img.currentSrc,
        img.getAttribute("src"),
        img.getAttribute("data-src"),
        img.getAttribute("data-lazy-src"),
        img.getAttribute("data-original"),
        img.getAttribute("data-ks-lazyload")
      ];
      candidates.forEach((url) => {
        if (url) urls.push(url);
      });
      const srcset = img.getAttribute("srcset");
      if (srcset) {
        srcset.split(",").forEach((part) => {
          const u = part.trim().split(/\s+/)[0];
          if (u) urls.push(u);
        });
      }
    });

    root.querySelectorAll("source").forEach((source) => {
      const srcset = source.getAttribute("srcset");
      if (srcset) {
        srcset.split(",").forEach((part) => {
          const u = part.trim().split(/\s+/)[0];
          if (u) urls.push(u);
        });
      }
    });

    // background-image
    const bgRoots = root.querySelectorAll("[style*='background']");
    bgRoots.forEach((node) => {
      const bg = extractBackgroundImage(node);
      if (bg) urls.push(bg);
    });

    return urls.map(normalizeImageUrl).filter(Boolean);
  }

  /**
   * 找到所有可能的主图轮播 / 缩略图根节点。
   * @returns {Element[]}
   */
  function findMainGalleryRoots() {
    const roots = new Set();
    for (const selector of MAIN_GALLERY_SELECTORS) {
      document.querySelectorAll(selector).forEach((node) => {
        if (node && isVisibleNode(node)) roots.add(node);
      });
    }
    return Array.from(roots);
  }

  /**
   * 找到图文详情区域根节点。
   * 淘宝详情页可能存在多个同 selector 的节点（图集 tab、参数 tab、图文详情 tab、推荐 tab），
   * 我们挑 img 数量最多的可见节点作为详情主容器。
   * @returns {Element|null}
   */
  function findDetailRoot() {
    for (const selector of DETAIL_ROOT_SELECTORS) {
      const nodes = Array.from(document.querySelectorAll(selector)).filter(isVisibleNode);
      if (!nodes.length) continue;
      let best = null;
      let bestCount = 0;
      for (const node of nodes) {
        const count = node.querySelectorAll("img").length;
        if (count > bestCount) {
          best = node;
          bestCount = count;
        }
      }
      // 当前 selector 至少有一个候选节点能采到 >= 3 张图，才认为找到了详情区
      if (best && bestCount >= 3) return best;
      // 否则继续看下一个 selector
    }
    // 兜底：根据「图文详情」标题节点向上找最近的容器
    const markers = Array.from(document.querySelectorAll("div, span, h2, h3, p")).filter(
      (n) => (n.textContent || "").trim() === "图文详情"
    );
    for (const marker of markers) {
      let parent = marker.parentElement;
      let hops = 0;
      while (parent && hops < 6) {
        if (parent.querySelectorAll("img").length >= 3) return parent;
        parent = parent.parentElement;
        hops += 1;
      }
    }
    return null;
  }

  /**
   * 找到 SKU 区域所有候选节点。
   * @returns {Element[]}
   */
  function findSkuRoots() {
    const roots = new Set();
    for (const selector of SKU_ROOT_SELECTORS) {
      document.querySelectorAll(selector).forEach((node) => {
        if (node && isVisibleNode(node)) roots.add(node);
      });
    }
    return Array.from(roots);
  }

  function isVisibleNode(node) {
    if (!node || !node.getBoundingClientRect) return false;
    const rect = node.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
    const style = window.getComputedStyle(node);
    if (style.display === "none" || style.visibility === "hidden") return false;
    return true;
  }

  /**
   * 判断一张图片是否像「商品主图」，主要靠 URL 中的尺寸或路径线索。
   * @param {string} src 规范化后的 URL
   */
  function isLikelyProductMainImage(src) {
    if (!src) return false;
    if (isNoiseImage(src)) return false;
    if (!isTaobaoImage(src)) return false;
    // bao/uploaded 路径是 SKU 选中预览图（如自行车商品），不是主图
    if (/bao\/uploaded/i.test(src)) return false;
    // 主图通常是较大的方图，URL 后缀如 _800x800、_400x400、_O1CN 等
    if (/O1CN/i.test(src)) return true;
    if (/_(?:400|460|600|620|640|720|750|790|800|960|1200)x(?:400|460|600|620|640|720|750|790|800|960|1200)/.test(src)) {
      return true;
    }
    // 没有后缀视为原图，允许
    if (!/_\d+x\d+/.test(src)) return true;
    return false;
  }

  /**
   * 判断一张图片是否像「详情图」。
   * @param {string} src 规范化后的 URL
   */
  function isLikelyDetailImage(src) {
    if (!src) return false;
    // 详情图不使用 isNoiseImage 的小尺寸 tps 检查，避免误删认证图标等小尺寸合法详情图。
    // g.alicdn.com 占位图和 NOISE_IMAGE_PATTERNS 的 logo/icon/banner 等仍需排除。
    if (/^https?:\/\/g\.alicdn\.com\b/i.test(src)) return false;
    if (NOISE_IMAGE_PATTERNS.some((re) => re.test(src))) return false;
    if (!isTaobaoImage(src)) return false;
    // 详情图常见路径包含 i?/imgextra/imageextra 等
    if (/imgextra|i\d-imgextra|i\d\.alicdn/.test(src)) return true;
    // 大尺寸图视为详情图
    if (/_(?:600|640|720|750|790|800|960|1200|1500|1600|1920)x/.test(src)) return true;
    if (!/_\d+x\d+/.test(src)) return true;
    return false;
  }

  /**
   * 主图采集：从轮播区 + 缩略图列表收集 PC 主图。
   * @returns {{ images: string[], sources: object[] }}
   */
  function collectMainGalleryImages() {
    const roots = findMainGalleryRoots();
    const sources = [];
    const urls = [];

    for (const root of roots) {
      const imgs = extractImagesFrom(root);
      for (const u of imgs) {
        urls.push(u);
        sources.push({
          url: u,
          type: "pcMain",
          source: "main-gallery",
          rootClass: root.className || ""
        });
      }
    }

    const filtered = unique(urls).filter(isLikelyProductMainImage).slice(0, 8);
    return { images: filtered, sources };
  }

  /**
   * 手机主图采集：优先寻找 3:4、wireless、mobile 类容器；否则 fallback PC 主图。
   * @param {string[]} pcMainImages
   * @returns {{ images: string[], fallbackFromPc: boolean, sources: object[] }}
   */
  function collectMobileMainImages(pcMainImages) {
    const sources = [];
    const urls = [];

    const mobileSelectors = [
      '[class*="MobileMainPic"]',
      '[class*="mobileMainPic"]',
      '[class*="WirelessPic"]',
      '[class*="wirelessPic"]',
      '[class*="MobilePic"]',
      '[class*="mobilePic"]',
      '[class*="Pic34"]',
      '[class*="pic34"]',
      '[class*="ratio34"]',
      '[class*="vertical"]'
    ];

    for (const selector of mobileSelectors) {
      document.querySelectorAll(selector).forEach((node) => {
        if (!isVisibleNode(node)) return;
        const imgs = extractImagesFrom(node);
        imgs.forEach((u) => {
          urls.push(u);
          sources.push({ url: u, type: "mobileMain", source: "mobile-gallery", selector });
        });
      });
    }

    // 也尝试从 page state 中拿 wireless 主图
    const stateUrls = readMobileImagesFromState();
    stateUrls.forEach((u) => {
      urls.push(u);
      sources.push({ url: u, type: "mobileMain", source: "page-state" });
    });

    const filtered = unique(urls).filter(isLikelyProductMainImage);
    if (filtered.length > 0) {
      return { images: filtered.slice(0, 8), fallbackFromPc: false, sources };
    }

    return { images: pcMainImages.slice(), fallbackFromPc: true, sources: [] };
  }

  /**
   * 尝试从 window 状态对象中读取无线端主图列表。
   * 不依赖具体字段名，做防御式扫描。
   * @returns {string[]}
   */
  function readMobileImagesFromState() {
    const results = [];
    const candidates = [
      window.runParams,
      window.g_config,
      window.__INIT_DATA__,
      window.__NEXT_DATA__,
      window.__APP_DATA__
    ];
    for (const obj of candidates) {
      if (!obj) continue;
      try {
        const stack = [obj];
        let steps = 0;
        while (stack.length && steps < 5000) {
          steps += 1;
          const cur = stack.pop();
          if (!cur || typeof cur !== "object") continue;
          for (const key of Object.keys(cur)) {
            const value = cur[key];
            if (!value) continue;
            if (Array.isArray(value)) {
              if (/wireless|mobile|3?4|vertical/i.test(key)) {
                value.forEach((v) => {
                  if (typeof v === "string" && /alicdn/.test(v)) results.push(v);
                  else if (v && typeof v === "object" && typeof v.url === "string") results.push(v.url);
                });
              } else {
                value.forEach((v) => stack.push(v));
              }
            } else if (typeof value === "object") {
              stack.push(value);
            }
          }
        }
      } catch (_) {
        // ignore traversal failures
      }
    }
    return unique(results.map(normalizeImageUrl));
  }

  /**
   * 详情图采集：限定在图文详情区域内，去重并排除噪声。
   * 额外排除未完成 lazyload 的淘宝平台图（currentSrc 仍为 s.gif 占位且 data-src 含 !!600000000）。
   * @param {{ exclude: string[] }} options
   * @returns {{ images: string[], sources: object[] }}
   */
  function collectDetailImages(options) {
    const exclude = new Set((options && options.exclude) || []);
    const root = findDetailRoot();
    if (!root) return { images: [], sources: [] };

    // 从详情区提取所有图片来源（含 data-src 等懒加载属性）
    const urls = extractImagesFrom(root);

    // 异类图过滤：排除平台模板图（服务保障/尺码表/资质证类）。
    // 平台模板图特征：!!600000000* seller ID + tps-W-H 后缀 + 至少一边 >= 300px。
    // 小尺寸认证图标（如 6000000007429 tps-84-82）不在此列，口袋参谋保留此类图。
    for (let j = urls.length - 1; j >= 0; j--) {
      const nu = normalizeImageUrl(urls[j]);
      const m = nu && nu.match(/!!600000000\d+.*tps-(\d+)-(\d+)/i);
      if (m) {
        const w = parseInt(m[1], 10);
        const h = parseInt(m[2], 10);
        if (w >= 300 || h >= 300) {
          urls.splice(j, 1);
        }
      }
    }
    const sources = urls.map((u) => ({
      url: u,
      type: "detail",
      source: "detail-section",
      rootClass: root.className || root.id || ""
    }));

    const filtered = unique(urls)
      .filter(isLikelyDetailImage)
      .filter((u) => !exclude.has(u))
      .slice(0, 50);

    return { images: filtered, sources };
  }

  /**
   * 等待详情图加载：滚动到详情区域，等待懒加载图片出现。
   * 注意：本函数不再在末尾回滚 scrollY，否则淘宝详情区的虚拟渲染会立刻卸载图片，
   *       导致后续 collectDetailImages 拿到 0 张。回滚改由调用方在采集完成后执行。
   * @param {number} maxRound
   */
  async function ensureDetailImagesLoaded(maxRound) {
    const round = Math.max(1, maxRound || 4);

    const detail = findDetailRoot();
    if (detail) {
      try {
        detail.scrollIntoView({ behavior: "auto", block: "start" });
      } catch (_) {
        window.scrollTo(0, detail.getBoundingClientRect().top + window.scrollY - 80);
      }
      await sleep(400);
    } else {
      // 仍然滚动一段距离触发详情懒加载
      window.scrollTo(0, document.body.scrollHeight * 0.6);
      await sleep(400);
    }

    let lastCount = 0;
    for (let i = 0; i < round; i += 1) {
      const root = findDetailRoot();
      if (root) {
        const imgs = root.querySelectorAll("img");
        if (imgs.length === lastCount && imgs.length > 0) break;
        lastCount = imgs.length;
        // 平滑向下滚动一屏，触发后续图片加载
        window.scrollBy(0, window.innerHeight * 0.9);
      } else {
        window.scrollBy(0, window.innerHeight * 0.9);
      }
      await sleep(450);
    }
  }

  /**
   * 判断节点的 class token 中是否含有「真正的 SKU 选项」前缀。
   * 用 token 严格匹配，避免误选 valueItemImg-- / valueItemText-- / valueItemImgWrap-- 这类子节点。
   */
  function isSkuOptionNode(node) {
    const className = (node && node.className) || "";
    if (!className) return false;
    const tokens = String(className).split(/\s+/);
    return tokens.some((token) => VALUE_ITEM_TOKEN_REGEX.test(token));
  }

  /**
   * 收集 SKU 选项与其图片绑定。
   * @returns {{ propName: string, options: Array<{rawName: string, image: string, enabled: boolean}> }}
   */
  function collectSkuOptions() {
    const propName = detectPrimarySkuPropName() || "颜色分类";

    // 用宽匹配 + token 精校的方式锁定真正的 SKU 选项节点
    const candidates = document.querySelectorAll(
      '[class*="valueItem--"],[class*="ValueItem--"],[class*="skuValueItem--"],[class*="SkuValueItem--"]'
    );

    const optionNodes = [];
    candidates.forEach((node) => {
      if (!isVisibleNode(node)) return;
      if (!isSkuOptionNode(node)) return;
      const text = (node.innerText || node.textContent || "").trim();
      if (!text || IGNORED_SKU_TOKENS.includes(text)) return;
      optionNodes.push(node);
    });

    const options = optionNodes.map((node) => {
      const rawName = (node.innerText || node.textContent || "").replace(/\s+/g, " ").trim();
      const image = pickFirstImage(node);
      const disabled =
        node.getAttribute("aria-disabled") === "true" ||
        node.getAttribute("data-disabled") === "true" ||
        /(?:^|\s)(?:disabled|isDisabled|sold-out)/i.test(node.className || "") ||
        /缺货|无货|已售完/.test(node.textContent || "");
      return {
        rawName,
        image,
        enabled: !disabled
      };
    });

    return { propName, options };
  }

  /**
   * 从节点中挑出第一张可用的图片 URL（img / background-image）。
   */
  function pickFirstImage(node) {
    if (!node) return "";
    const img = node.querySelector("img");
    if (img) {
      const direct =
        img.currentSrc ||
        img.getAttribute("src") ||
        img.getAttribute("data-src") ||
        img.getAttribute("data-lazy-src");
      const normalized = normalizeImageUrl(direct);
      if (normalized && isTaobaoImage(normalized)) return normalized;
    }
    const bgRoots = [node].concat(Array.from(node.querySelectorAll("[style*='background']")));
    for (const root of bgRoots) {
      const bg = extractBackgroundImage(root);
      const normalized = normalizeImageUrl(bg);
      if (normalized && isTaobaoImage(normalized)) return normalized;
    }
    return "";
  }

  const SKU_PROP_LABELS = ["颜色分类", "颜色", "尺码", "规格", "型号", "套餐", "口味", "版本", "速别"];

  /**
   * 检测所有可见的 SKU 规格组（标签 + 对应选项节点）。
   * 返回 { propGroups: [{name, options}], optionCounts: {name: count} }
   */
  function detectSkuPropGroups() {
    const propGroups = [];

    // 找到所有 skuItem 容器（每个容器代表一个规格组）并按 DOM 顺序处理
    const containers = Array.from(document.querySelectorAll('[class*="skuItem--"], [class*="SkuItem--"]'));

    containers.forEach((container) => {
      if (!isVisibleNode(container)) return;

      // 在容器中找标签
      const labelEl = Array.from(container.querySelectorAll("div, span, dt, label")).find(
        (n) => {
          const t = (n.textContent || "").trim();
          return SKU_PROP_LABELS.includes(t);
        }
      );
      if (!labelEl) return;
      const propName = (labelEl.textContent || "").trim();

      // 在容器内部查找选项节点（不是整个父级，确保每个组的选项独立）
      const candidates = container.querySelectorAll(
        '[class*="valueItem--"],[class*="ValueItem--"],[class*="skuValueItem--"],[class*="SkuValueItem--"]'
      );

      const options = [];
      candidates.forEach((node) => {
        if (!isVisibleNode(node)) return;
        if (!isSkuOptionNode(node)) return;
        const text = (node.innerText || node.textContent || "").trim();
        if (!text || IGNORED_SKU_TOKENS.includes(text)) return;

        const disabled =
          node.getAttribute("aria-disabled") === "true" ||
          node.getAttribute("data-disabled") === "true" ||
          /(?:^|\s)(?:disabled|isDisabled|sold-out)/i.test(node.className || "") ||
          /缺货|无货|已售完/.test(node.textContent || "");
        options.push({
          rawName: (node.innerText || node.textContent || "").replace(/\s+/g, " ").trim(),
          image: pickFirstImage(node),
          enabled: !disabled
        });
      });

      if (options.length > 0) {
        propGroups.push({ name: propName, options });
      }
    });

    return propGroups;
  }

  /**
   * 从 SKU 区域文本中检测主规格名称（如「颜色分类」「尺码」）。
   */
  function detectPrimarySkuPropName() {
    const candidates = ["颜色分类", "颜色", "尺码", "规格", "型号", "套餐", "口味", "版本"];
    for (const name of candidates) {
      const found = Array.from(document.querySelectorAll("div, span, dt, label")).find(
        (n) => (n.textContent || "").trim() === name
      );
      if (found) return name;
    }
    return "";
  }

  function collectVideoSource() {
    // 1) 直接查找页面中的 video 标签
    const video = document.querySelector("video[src], video source[src]");
    if (video) {
      const src = video.getAttribute("src") || video.querySelector("source")?.getAttribute("src");
      if (src) return normalizeImageUrl(src);
    }

    // 2) 扫描页面内嵌脚本中的视频数据（Tmall 常把视频 JSON 内联在 <script> 中）
    const scripts = document.querySelectorAll("script");
    for (const script of scripts) {
      const text = script.textContent || "";
      const idx = text.indexOf('"videos"');
      if (idx < 0) continue;
      try {
        // 从 "videos" 位置向后取足够长的窗口（视频 JSON 可能含嵌套对象很长）
        const window1 = text.slice(idx, idx + 4000);
        const urlMatch = window1.match(/"videoThumbnailURL"\s*:\s*"([^"]+)"/i);
        if (urlMatch) return normalizeImageUrl(urlMatch[1]);
      } catch (_) {
        // ignore parse failures
      }
    }

    // 3) 扫描全局状态对象中的视频 ID
    try {
      const configs = [
        window.g_config,
        window.runParams,
        window.__INIT_DATA__,
        window.__APP_DATA__
      ];
      for (const cfg of configs) {
        if (!cfg || typeof cfg !== "object") continue;
        const stack = [cfg];
        let steps = 0;
        while (stack.length && steps < 200) {
          steps += 1;
          const cur = stack.pop();
          if (!cur || typeof cur !== "object") continue;
          if (cur.videoId || cur.videoURL || cur.videoUrl) {
            return cur.videoURL || cur.videoUrl || String(cur.videoId);
          }
          if (Array.isArray(cur.videos) && cur.videos.length > 0) {
            const v = cur.videos[0];
            if (v.videoURL || v.videoUrl) return v.videoURL || v.videoUrl;
            if (v.videoThumbnailURL) return v.videoThumbnailURL;
          }
          for (const key of Object.keys(cur)) {
            const val = cur[key];
            if (val && typeof val === "object") stack.push(val);
          }
        }
      }
    } catch (_) {
      // ignore
    }

    return "";
  }

  function collectPrice(pageText) {
    const coupon = pageText.match(/券后\s*￥?\s*([0-9]+(?:\.[0-9]+)?)/);
    const main = pageText.match(/￥\s*([0-9]+(?:\.[0-9]+)?)/);
    return {
      priceText: coupon ? coupon[1] : main ? main[1] : "",
      originalPriceText: main && coupon && main[1] !== coupon[1] ? main[1] : ""
    };
  }

  function collectShopName() {
    const shopAnchor = Array.from(document.querySelectorAll("a"))
      .find((a) => /shop\d+/i.test(a.href || "") && (a.innerText || "").trim());
    if (shopAnchor) return (shopAnchor.innerText || "").trim();
    const shopMeta = readMetaContent('meta[name="seller"]');
    return shopMeta;
  }

  function collectLogistics(pageText) {
    const ship = pageText.match(/(?:发货地|发货|物流|配送)[：: ]?\s*([一-鿿·]{2,12})/);
    const deliveryTime = pageText.match(/(\d+\s*小时内?发货|当日发货|次日发货|预售)/);
    const freight = pageText.match(/(快递免运费|包邮|运费\s*￥?\d+(?:\.\d+)?)/);
    return {
      shipFrom: ship ? ship[1] : "",
      deliveryTime: deliveryTime ? deliveryTime[1] : "",
      freightText: freight ? freight[1] : ""
    };
  }

  /**
   * 兜底：当页面无法分区识别 SKU 选项时，回退到文本扫描方式获取 SKU 名称。
   */
  function collectSkuValuesFromText(pageText) {
    const marker = "颜色分类";
    const clean = (values) =>
      unique(
        values
          .map((item) => item.replace(/\s+/g, " ").trim())
          .filter((item) => item && item.length > 1)
          .filter((item) => !IGNORED_SKU_TOKENS.includes(item))
      );

    const paramTitle = Array.from(document.querySelectorAll("div, span, dt, label")).find(
      (node) => (node.textContent || "").trim() === marker
    );
    const paramItem = paramTitle && paramTitle.closest(
      '[class*="ParamsInfoItem"], [class*="params"], li, dl, div'
    );
    if (paramItem) {
      const paramText = (paramItem.innerText || paramItem.textContent || "")
        .replace(/\s+/g, " ")
        .trim();
      const fromParam = clean(paramText.replace(marker, "").split(/[,，]/));
      if (fromParam.length > 1) return fromParam.slice(0, 40);
    }

    const saleStart = pageText.lastIndexOf(marker);
    if (saleStart < 0) return [];
    const end = pageText.indexOf("数量", saleStart);
    const section = pageText.slice(saleStart + marker.length, end > saleStart ? end : saleStart + 800);
    return clean(section.split(/\s+/)).slice(0, 40);
  }

  /**
   * 构造 sku.items，绑定图片到 SKU 名称。
   * @param {{propName: string, options: Array<{rawName:string,image:string,enabled:boolean}>}} skuOptionsResult
   * @param {{priceText: string}} price
   * @param {string[]} fallbackNames
   */
  function buildSkuItems(skuOptionsResult, price, fallbackNames) {
    const { propName, options } = skuOptionsResult;
    let items;
    if (options && options.length > 0) {
      items = options;
    } else {
      items = fallbackNames.map((name) => ({ rawName: name, image: "", enabled: true }));
    }

    return items
      .map((item, index) => ({
        skuId: String(index + 1),
        rawName: item.rawName,
        normalizedName: window.__PH.normalizeSkuName(item.rawName),
        price: price.priceText,
        stock: "",
        image: item.image || "",
        enabled: true,
        props: { [propName || "颜色分类"]: item.rawName }
      }));
  }

  /**
   * 基于多规格组结构构建 SKU items。
   * 每个 SKU item 是各规格组选项的笛卡尔积的一项。
   */
  function buildMultiSpecSkuItems(propGroups, price) {
    if (!propGroups || propGroups.length === 0) return [];

    // 计算笛卡尔积：每个组的 enabled 选项相乘
    const groups = propGroups.map((g) => ({
      name: g.name,
      options: g.options
    }));

    // 如果只有一个组，直接展开
    if (groups.length === 1) {
      const g = groups[0];
      return g.options.map((opt, idx) => ({
        skuId: String(idx + 1),
        rawName: opt.rawName,
        normalizedName: window.__PH.normalizeSkuName(opt.rawName),
        price: price.priceText,
        stock: "",
        image: opt.image || "",
        enabled: true,
        props: { [g.name]: opt.rawName }
      }));
    }

    // 多组笛卡尔积：先展开第一个组，再依次与后续组交叉
    let combinations = groups[0].options.map((opt) => ({
      props: { [groups[0].name]: opt.rawName },
      image: opt.image || "",
      enabled: true
    }));

    for (let gi = 1; gi < groups.length; gi += 1) {
      const g = groups[gi];
      const next = [];
      for (const combo of combinations) {
        if (!combo.enabled) continue;
        for (const opt of g.options) {
          next.push({
            props: { ...combo.props, [g.name]: opt.rawName },
            image: combo.image || opt.image || "",
            enabled: true
          });
        }
      }
      combinations = next;
    }

    return combinations.map((combo, idx) => ({
      skuId: String(idx + 1),
      rawName: Object.values(combo.props).join(" / "),
      normalizedName: window.__PH.normalizeSkuName(Object.values(combo.props).join(" ")),
      price: price.priceText,
      stock: "",
      image: combo.image,
      enabled: true,
      props: combo.props
    }));
  }

  function buildStructuredSkuData(data) {
    const skuBase = data?.skuBase || {};
    const skuCore = data?.skuCore || {};
    const props = Array.isArray(skuBase.props) ? skuBase.props : [];
    const skus = Array.isArray(skuBase.skus) ? skuBase.skus : [];
    const sku2info = skuCore.sku2info || {};
    const valueByPath = new Map();
    const dimensions = [];

    props.forEach((prop) => {
      const name = String(prop?.name || prop?.propName || "").trim();
      if (name) dimensions.push(name);
      (prop?.values || []).forEach((value) => {
        const pid = String(prop?.pid || prop?.propId || "");
        const vid = String(value?.vid || value?.valueId || "");
        if (!pid || !vid) return;
        valueByPath.set(`${pid}:${vid}`, {
          dimension: name || pid,
          value: String(value?.name || value?.valueName || "").trim(),
          image: window.__PH.normalizeImageUrl(value?.image || value?.imageUrl || "")
        });
      });
    });

    const items = skus.map((sku, index) => {
      const skuId = String(sku?.skuId || sku?.id || index + 1);
      const propPath = String(sku?.propPath || sku?.properties || "");
      const resolved = propPath.split(";").map((part) => valueByPath.get(part)).filter(Boolean);
      const propsMap = Object.fromEntries(
        resolved.filter((item) => item.dimension && item.value).map((item) => [item.dimension, item.value])
      );
      const info = sku2info[skuId] || {};
      const price =
        info?.subPrice?.priceText ||
        info?.subPrice?.priceTitle ||
        info?.promotionPrice?.priceText ||
        info?.promotionPrice?.priceTitle ||
        info?.promotionPrice ||
        info?.price?.priceText ||
        info?.price?.priceTitle ||
        info?.priceText ||
        info?.price ||
        "";
      return {
        skuId,
        sourceKey: propPath || skuId,
        rawName: Object.values(propsMap).join(" / ") || `规格${index + 1}`,
        normalizedName: window.__PH.normalizeSkuName(Object.values(propsMap).join(" ")),
        price: String(price || ""),
        stock: Number(info?.quantity ?? info?.stock ?? 0),
        image: resolved.find((item) => item.image)?.image || "",
        enabled: Number(info?.quantity ?? info?.stock ?? 0) >= 0,
        props: propsMap
      };
    }).filter((item) => Object.keys(item.props).length > 0);

    return {
      dimensions: Array.from(new Set(dimensions.filter(Boolean))),
      items
    };
  }

  function collectDetailTextBlocks() {
    const root = findDetailRoot();
    if (!root) return [];
    const seen = new Set();
    return Array.from(root.querySelectorAll("p, li, h1, h2, h3, h4, span, div"))
      .filter((node) => node.children.length === 0)
      .map((node) => (node.textContent || "").replace(/\s+/g, " ").trim())
      .filter((value) => value.length >= 4 && value.length <= 500 && !seen.has(value) && seen.add(value))
      .slice(0, 50);
  }

  /**
   * 从标题字符串中匹配已知品牌/型号关键词候选。
   * @param {string} titleText 商品标题
   * @param {string} knownParam 页面参数区域已读出的值
   * @param {string[]} dictionary 候选词词典
   * @returns {string[]}
   */
  function extractCandidates(titleText, knownParam, dictionary) {
    const candidates = [];
    if (knownParam)
      candidates.push(knownParam);
    for (const word of dictionary) {
      if (titleText.includes(word)) {
        candidates.push(word);
      }
    }
    return unique(candidates);
  }

  function scoreSnapshot(snapshot) {
    let score = 0;
    if (snapshot.basic.title) score += 2;
    if (snapshot.basic.priceText) score += 2;
    if (snapshot.media.pcMainImages.length) score += 2;
    if (snapshot.media.detailImages.length > 3) score += 2;
    if (snapshot.sku.items.length) score += 2;
    return Math.min(10, score);
  }

  function deriveCounts(snapshot) {
    const media = snapshot.media;
    const skuItems = snapshot.sku.items || [];
    const hasSkuImages =
      (media.skuImages && media.skuImages.length > 0) ||
      skuItems.some((item) => !!item.image);

    const propGroups = snapshot.sku._propGroups || [];
    const specTypes = propGroups.length > 1
      ? propGroups.length
      : (snapshot.sku.propName ? 1 : 0);

    return {
      pcMainImages: media.pcMainImages.length,
      mobileMainImages: media.mobileMainImages.length,
      detailImages: media.detailImages.length,
      videos: media.video ? 1 : 0,
      hasSkuImages,
      specTypes,
      skuCount: skuItems.length
    };
  }

  function buildWarnings(snapshot, debug) {
    const warnings = [];
    if (!snapshot.basic.title) warnings.push("缺少商品标题");
    if (!snapshot.basic.priceText) warnings.push("缺少价格");
    if (!snapshot.media.pcMainImages.length) warnings.push("缺少主图");
    if (!snapshot.media.detailImages.length) warnings.push("缺少详情图");
    if (!snapshot.sku.items.length) warnings.push("未识别 SKU 规格");
    if (!snapshot.basic.brand) warnings.push("未识别品牌");
    if (!snapshot.category?.sourceCategoryLeafName && !snapshot.category?.sourceCategoryName && !snapshot.basic.categoryName) {
      const detail = snapshot.category?.sourceCategoryDebug?.detailGetdetail || "";
      const status = snapshot.category?.sourceCategoryDebug?.status || "";
      const lookup = snapshot.category?.sourceCategoryDebug?.categoryLookup || "";
      warnings.push(
        detail || status || lookup
          ? `未识别源类目名称（getdetail: ${detail || "-"}，mtop: ${status || "-"}，lookup: ${lookup || "-"}）`
          : "未识别源类目名称"
      );
    }
    if (debug && debug.mobileFallbackFromPc) warnings.push("手机主图缺失，已用 PC 主图兜底");
    if (debug && debug.detailRootMissing && !snapshot.media.detailImages.length) {
      warnings.push("未定位到图文详情区域");
    }
    return warnings;
  }

  /**
   * mtop.taobao.detail.getdesc API 调用 — 口袋参谋同款。
   *
   * 实测（2026-05-28）: 大部分汽配商品 detail page SSR 不含 brand/model，
   * 但此 API 在所有商品返回 itemProperties[] 中包含品牌和型号结构。
   * 本函数做最小化 mtop 签名：md5(token+&+ts+&+appKey+&+data)。
   * 注意：WebCrypto 不支持 MD5，所以这里用内置纯 JS MD5，避免品牌/型号采集静默失效。
   */
  async function fetchItemPropertiesFromMtopApi(itemId) {
    const empty = { brand: "", model: "", parameters: {}, detailImages: [] };
    if (!itemId) return empty;

    const appKey = "12574478";
    const dataJson = JSON.stringify({ id: itemId });

    // mtop 令牌刷新机制：首次令牌过期会返回“非法请求/令牌为空”并通过 set-cookie 下发新的
    // _m_h5_tk，必须读取刷新后的 token 重新签名重试，否则单次请求常静默失败（实测原生请求
    // 也是先失败刷新再重试）——这会导致详情图/属性整批拿不到。
    let json = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const cookieMatch = (document.cookie || "").match(/_m_h5_tk=([^;]+)/);
      const token = cookieMatch ? ((cookieMatch[1] || "").split("_")[0] || "") : "";
      if (!token) return empty;
      const ts = String(Date.now());
      const sign = md5String(token + "&" + ts + "&" + appKey + "&" + dataJson);
      try {
        const params = new URLSearchParams({
          jsv: "2.7.2", api: "mtop.taobao.detail.getdesc", v: "6.0",
          appKey, t: ts, sign, preventFallback: "true", data: dataJson
        });
        const resp = await fetch(
          `https://h5api.m.taobao.com/h5/mtop.taobao.detail.getdesc/6.0/?${params}`,
          { credentials: "include" }
        );
        json = await resp.json();
      } catch (_) {
        return empty;
      }
      const ret = String((json && json.ret && json.ret[0]) || "");
      if (!/FAIL_SYS|非法|令牌|TOKEN/i.test(ret)) break;
      await sleep(300); // 等响应的 set-cookie 写入后，用刷新后的 token 重试
    }

    const props = (json?.data?.itemProperties || []);
    let brand = "", model = "";
    const parameters = {};
    props.forEach((p) => {
      const name = String(p?.name || "").trim();
      const value = String(p?.value || "").trim();
      if (name && value) parameters[name] = value;
      if (p.name === "品牌") brand = p.value || "";
      if (p.name === "型号") model = p.value || "";
    });
    // 详情图：getdesc 是详情图的权威来源（DOM 抓取在 iframe / 懒加载 / 纯 API 渲染时拿不到）。
    // PC 商品页在 data.pcDescContent（HTML），移动端在 data.wdescContent.pages，两者都解析。
    const detailImages = window.__PH?.extractGetdescImages
      ? window.__PH.extractGetdescImages(json?.data)
      : [];
    return { brand, model, parameters, detailImages };
  }

  /**
   * mtop.taobao.pcdetail.data.get 类目兜底。
   *
   * 口袋参谋在 tb_detail_new 中用该接口拿 item.categoryId。新版淘宝详情页
   * 经常不再渲染面包屑，inline script 也可能被压缩/延迟；此接口仍能给出
   * categoryId，少数场景还会包含 categoryName / categoryPath。
   */
  async function fetchCategoryFromPcDetailMtop(itemId) {
    if (!itemId) return { __categoryDebug: { status: "missing_item_id" } };
    const cookieMatch = (document.cookie || "").match(/_m_h5_tk=([^;]+)/);
    const token = cookieMatch ? ((cookieMatch[1] || "").split("_")[0] || "") : "";
    if (!token) return { __categoryDebug: { status: "missing_token" } };

    const appKey = "12574478";
    const ts = String(Date.now());
    const dataJson = JSON.stringify({ id: itemId, detail_v: "3.3.2" });
    const signStr = token + "&" + ts + "&" + appKey + "&" + dataJson;
    const sign = md5String(signStr);

    try {
      const params = new URLSearchParams({
        jsv: "2.7.4",
        api: "mtop.taobao.pcdetail.data.get",
        v: "1.0",
        appKey,
        t: ts,
        sign,
        data: dataJson
      });
      const resp = await fetch(
        `https://h5api.m.taobao.com/h5/mtop.taobao.pcdetail.data.get/1.0/?${params}`,
        { credentials: "include" }
      );
      const json = await resp.json();
      const item = json?.data?.item || {};
      const categoryId = item.categoryId || item.catId || item.leafCategory || "";
      const categoryName =
        item.categoryName ||
        item.itemCategoryName ||
        item.leafCategoryName ||
        item.catName ||
        "";
      const categoryPathText =
        item.categoryPathText ||
        item.categoryFullPath ||
        item.fullPathName ||
        item.fullCatName ||
        "";
      if (!categoryId && !categoryName && !categoryPathText) {
        return {
          __categoryDebug: {
            status: "empty",
            ret: Array.isArray(json?.ret) ? json.ret[0] || "" : ""
          },
          __skuPayload: buildStructuredSkuData(json?.data)
        };
      }
      return {
        sourceCatId: String(categoryId || ""),
        sourceRootCatId: "",
        sourceCategoryName: categoryName,
        sourceCategoryPath: "",
        sourceCategoryPathText: categoryPathText || categoryName,
        sourceCategoryLeafName: categoryName || leafFromPath(categoryPathText),
        sourceCategorySource: "pcdetail_mtop",
        sourceCategoryDebug: { status: "ok" },
        __skuPayload: buildStructuredSkuData(json?.data)
      };
    } catch (error) {
      return {
        __categoryDebug: {
          status: "error",
          message: error?.message || ""
        }
      };
    }
  }

  function mergeSourceCategory(primary, fallback) {
    if (!fallback) return primary;
    if (fallback.__categoryDebug) {
      return {
        ...primary,
        sourceCategoryDebug: {
          ...(primary.sourceCategoryDebug || {}),
          ...fallback.__categoryDebug
        }
      };
    }
    const primaryHasName = !!(primary.sourceCategoryLeafName || primary.sourceCategoryName);
    const primaryHasId = !!primary.sourceCatId;
    return {
      sourceCatId: primary.sourceCatId || fallback.sourceCatId || "",
      sourceRootCatId: primary.sourceRootCatId || fallback.sourceRootCatId || "",
      sourceCategoryName: primary.sourceCategoryName || fallback.sourceCategoryName || "",
      sourceCategoryPath: primary.sourceCategoryPath || fallback.sourceCategoryPath || "",
      sourceCategoryPathText: primary.sourceCategoryPathText || fallback.sourceCategoryPathText || "",
      sourceCategoryLeafName: primary.sourceCategoryLeafName || fallback.sourceCategoryLeafName || "",
      sourceCategorySource:
        primaryHasName
          ? primary.sourceCategorySource
          : primaryHasId
            ? primary.sourceCategorySource
            : fallback.sourceCategorySource,
      sourceCategoryDebug: {
        ...(primary.sourceCategoryDebug || {}),
        ...(fallback.sourceCategoryDebug || {})
      }
    };
  }

  async function enrichCategoryNameById(sourceCategory) {
    const catId = String(sourceCategory?.sourceCatId || "").trim();
    if (!catId || sourceCategory.sourceCategoryLeafName || sourceCategory.sourceCategoryName) {
      return sourceCategory;
    }
    try {
      const result = await sendRuntimeMessage({
        type: MESSAGE_TYPES.FETCH_CATEGORY_BY_ID,
        categoryId: catId,
        headers: getKoudaiApiHeaders()
      });
      if (!result?.ok || !result.categoryName) {
        return {
          ...sourceCategory,
          sourceCategoryDebug: {
            ...(sourceCategory.sourceCategoryDebug || {}),
            categoryLookup: result?.debug || result?.error || "failed"
          }
        };
      }
      return mergeSourceCategory(sourceCategory, {
        sourceCatId: catId,
        sourceRootCatId: sourceCategory.sourceRootCatId || "",
        sourceCategoryName: result.categoryName,
        sourceCategoryPath: "",
        sourceCategoryPathText: result.categoryName,
        sourceCategoryLeafName: result.leafName || leafFromPath(result.categoryName),
        sourceCategorySource: result.source || "koudai_category_lookup",
        sourceCategoryDebug: {
          ...(sourceCategory.sourceCategoryDebug || {}),
          categoryLookup: result.debug || "ok"
        }
      });
    } catch (error) {
      return {
        ...sourceCategory,
        sourceCategoryDebug: {
          ...(sourceCategory.sourceCategoryDebug || {}),
          categoryLookup: error?.message || "error"
        }
      };
    }
  }

  function getKoudaiApiHeaders() {
    const headers = {};
    try {
      const toolsToken = localStorage.getItem("cj-tools-plugin-token") || window.AppConfig?.toolsPluginToken || "";
      const userToken =
        localStorage.getItem("cj-user-token") ||
        localStorage.getItem("user-token") ||
        window.AppConfig?.userToken ||
        "";
      if (toolsToken) headers["tools-plugin-token"] = toolsToken;
      if (userToken) headers["user-token"] = userToken;
    } catch (_) {
      /* localStorage 读取失败时仍尝试无 token 请求 */
    }
    return headers;
  }

  function leafFromPath(pathText) {
    return String(pathText || "")
      .split(/[>>/》→]/)
      .map((part) => part.trim())
      .filter(Boolean)
      .pop() || "";
  }

  function md5String(input) {
    const bytes = Array.from(new TextEncoder().encode(String(input)));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    const bitLenLow = bitLen >>> 0;
    const bitLenHigh = Math.floor(bitLen / 0x100000000) >>> 0;
    for (let i = 0; i < 4; i += 1) bytes.push((bitLenLow >>> (8 * i)) & 0xff);
    for (let i = 0; i < 4; i += 1) bytes.push((bitLenHigh >>> (8 * i)) & 0xff);

    let a0 = 0x67452301;
    let b0 = 0xefcdab89;
    let c0 = 0x98badcfe;
    let d0 = 0x10325476;

    const s = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
    ];
    const k = Array.from({ length: 64 }, (_, i) =>
      Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0
    );

    for (let offset = 0; offset < bytes.length; offset += 64) {
      const m = [];
      for (let i = 0; i < 16; i += 1) {
        const j = offset + i * 4;
        m[i] =
          (bytes[j] |
            (bytes[j + 1] << 8) |
            (bytes[j + 2] << 16) |
            (bytes[j + 3] << 24)) >>>
          0;
      }

      let a = a0;
      let b = b0;
      let c = c0;
      let d = d0;

      for (let i = 0; i < 64; i += 1) {
        let f;
        let g;
        if (i < 16) {
          f = (b & c) | (~b & d);
          g = i;
        } else if (i < 32) {
          f = (d & b) | (~d & c);
          g = (5 * i + 1) % 16;
        } else if (i < 48) {
          f = b ^ c ^ d;
          g = (3 * i + 5) % 16;
        } else {
          f = c ^ (b | ~d);
          g = (7 * i) % 16;
        }
        const temp = d;
        d = c;
        c = b;
        b = (b + leftRotate((a + f + k[i] + m[g]) >>> 0, s[i])) >>> 0;
        a = temp;
      }

      a0 = (a0 + a) >>> 0;
      b0 = (b0 + b) >>> 0;
      c0 = (c0 + c) >>> 0;
      d0 = (d0 + d) >>> 0;
    }

    return [a0, b0, c0, d0].map(wordToHexLE).join("");
  }

  function leftRotate(value, shift) {
    return ((value << shift) | (value >>> (32 - shift))) >>> 0;
  }

  function wordToHexLE(word) {
    let out = "";
    for (let i = 0; i < 4; i += 1) {
      out += ((word >>> (8 * i)) & 0xff).toString(16).padStart(2, "0");
    }
    return out;
  }

  /**
   * 主采集流程（异步）。
   * 1. 等待详情图懒加载
   * 2. 分区采集主图、手机主图、详情图、SKU 图
   * 3. 输出 ProductSnapshot + counts + warnings + debug
   */
  async function collectProductSnapshot() {
    // 记录初始滚动位置：所有采集完成之后再回滚，避免淘宝详情区被虚拟渲染卸载
    const initialScrollY = window.scrollY;

    // 让详情图先加载，再读取页面文本，确保 SKU/详情部分稳定
    await ensureDetailImagesLoaded(4);
    await sleep(200);

    const pageText = getBodyText();
    const url = new URL(location.href);
    const title =
      readMetaContent('meta[property="og:title"]') ||
      readMetaContent('meta[name="keywords"]') ||
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.replace(/-淘宝网.*$/, "").trim();
    const price = collectPrice(pageText);

    // 1) PC 主图
    const pcMainResult = collectMainGalleryImages();
    const pcMainImages = pcMainResult.images;

    // 2) SKU 选项（含图片 + 多规格检测）
    // 先尝试多规格组检测（适用天猫多规格商品如自行车：速别 + 颜色分类）
    const propGroups = detectSkuPropGroups();
    const skuOptionsResult = collectSkuOptions();
    const skuImageMap = {};
    skuOptionsResult.options.forEach((opt) => {
      if (opt.image) skuImageMap[opt.rawName] = opt.image;
    });
    // 多规格组的图片也纳入
    propGroups.forEach((g) => {
      g.options.forEach((opt) => {
        if (opt.image) skuImageMap[opt.rawName] = opt.image;
      });
    });
    const skuImages = unique(Object.values(skuImageMap));

    // 3) 详情图（详情区内的完整图片集合，不排除主图或 SKU 图，
    //       因为口袋参谋的 13 张详情图包含与主图轮播区重叠的图片）
    const detailResult = collectDetailImages({ exclude: [] });
    const detailRootMissing = detailResult.images.length === 0 && !findDetailRoot();

    // 4) 手机主图（独立采集，必要时 fallback PC）
    const mobileResult = collectMobileMainImages(pcMainImages);
    const mobileMainImages = mobileResult.images;

    // 5) 视频
    const video = collectVideoSource();

    // 兜底 SKU 名称（如果区域识别失败）
    const fallbackSkuNames = collectSkuValuesFromText(pageText);

    // 如果检测到多个规格组，使用多规格构建；否则沿用单规格逻辑
    const useMultiSpec = propGroups.length > 1;
    let skuItems = useMultiSpec
      ? buildMultiSpecSkuItems(propGroups, price)
      : buildSkuItems(skuOptionsResult, price, fallbackSkuNames);

    let propNameForOutput = useMultiSpec
      ? propGroups.map((g) => g.name).join(" / ")
      : skuOptionsResult.propName || (fallbackSkuNames.length ? "颜色分类" : "");

    const media = {
      pcMainImages,
      mobileMainImages,
      detailImages: detailResult.images,
      skuImages,
      video,
      skuImageMap
    };

    // 6) 从标题提炼品牌/车型候选
    const titleWords = (title || "").replace(/\s+/g, " ").trim();
    const brandParam = readProductParam("品牌");
    const modelParam = readProductParam("型号");
    const brandCandidates = extractCandidates(titleWords, brandParam, [
      "奔驰", "宝马", "奥迪", "大众", "丰田", "本田", "福特", "别克", "雪佛兰",
      "睿石", "博世", "曼牌", "马勒", "索菲玛",
      "GLA", "GLC", "GLE", "CLA", "C级", "A级", "S级", "E级",
      "A180L", "A200L", "W177"
    ]);
    const modelCandidates = extractCandidates(titleWords, modelParam, [
      "A180L", "A200L", "W177", "GLA", "GLC", "GLE", "CLA",
      "200", "260", "300", "C260", "GLC300"
    ]);

    // 7) 类目信息（inline JSON → getdetail 真实叶子 ID → pcdetail → 参数区/面包屑）
    let sourceCategory = collectSourceCategory();
    let structuredSkuData = { dimensions: [], items: [] };
    try {
      const detailCategory = await fetchCategoryFromDetailBridge(url.searchParams.get("id") || "");
      sourceCategory = mergeSourceCategory(sourceCategory, detailCategory);
    } catch (_) {
      /* MAIN 世界 getdetail 类目桥接失败不阻断采集 */
    }
    try {
      const mtopCategory = await fetchCategoryFromPcDetailMtop(url.searchParams.get("id") || "");
      structuredSkuData = mtopCategory.__skuPayload || structuredSkuData;
      sourceCategory = mergeSourceCategory(sourceCategory, mtopCategory);
    } catch (_) {
      /* mtop 类目兜底失败不阻断采集 */
    }
    sourceCategory = mergeSourceCategory(sourceCategory, collectDomFallbackSourceCategory());
    try {
      sourceCategory = await enrichCategoryNameById(sourceCategory);
    } catch (_) {
      /* 类目 ID 反查失败不阻断采集 */
    }

    // 8) 尝试从 mtop.taobao.detail.getdesc API 抓商品属性（品牌 / 型号 / 颜色分类）
    //    实测 inline JSON + DOM 参数区都拿不到品牌/型号时（汽配类商品常见），
    //    这个 API 是口袋参谋的唯一来源
    let mtopBrand = "", mtopModel = "", mtopParameters = {}, mtopDetailImages = [];
    try {
      const mtopProps = await fetchItemPropertiesFromMtopApi(
        url.searchParams.get("id") || ""
      );
      mtopBrand = mtopProps.brand || "";
      mtopModel = mtopProps.model || "";
      mtopParameters = mtopProps.parameters || {};
      mtopDetailImages = mtopProps.detailImages || [];
    } catch (_) {
      /* mtop 请求失败不阻断采集 */
    }

    // 详情图优先用 getdesc API：它是页面自身使用的权威详情源，稳定可靠；
    // DOM 抓取受详情图懒加载时序影响（document_idle 跑采集时详情区常还没渲染，
    // findDetailRoot 拿到空），不稳定。API 有结果时直接覆盖 DOM 结果，
    // API 无结果时保留 DOM 兜底。就地改写 detailResult.images，
    // 使 media.detailImages 与 snapshot.description.images（同一数组引用）一并生效。
    if (mtopDetailImages.length) {
      const fromApi = unique(mtopDetailImages.map(normalizeImageUrl).filter(Boolean))
        .filter(isLikelyDetailImage)
        .slice(0, 50);
      if (fromApi.length) {
        detailResult.images.splice(0, detailResult.images.length, ...fromApi);
        detailResult.sources = fromApi.map((u) => ({ url: u, type: "detail", source: "mtop-getdesc" }));
      }
    }

    if (structuredSkuData.items.length) {
      skuItems = structuredSkuData.items;
      propNameForOutput = structuredSkuData.dimensions.join(" / ");
    }

    const snapshot = {
      source: {
        platform: location.hostname.includes("tmall") ? "tmall" : "taobao",
        url: location.href,
        itemId: url.searchParams.get("id") || "",
        capturedAt: Date.now()
      },
      basic: {
        title,
        categoryName: sourceCategory.sourceCategoryName,
        brand: readProductParam("品牌") || mtopBrand,
        model: readProductParam("型号") || mtopModel,
        priceText: price.priceText,
        originalPriceText: price.originalPriceText,
        salesText: (pageText.match(/(?:月销|销量)\s*\d+\+?/) || [""])[0],
        shopName: collectShopName()
      },
      logistics: collectLogistics(pageText),
      parameters: {
        ...mtopParameters,
        ...(readProductParam("品牌") ? { 品牌: readProductParam("品牌") } : {}),
        ...(readProductParam("型号") ? { 型号: readProductParam("型号") } : {})
      },
      description: {
        images: detailResult.images,
        textBlocks: collectDetailTextBlocks()
      },
      // 通用类目匹配引擎主消费字段（snapshot.category.source*）
      category: sourceCategory,
      meta: {
        brandCandidates,
        modelCandidates,
        // 向后兼容字段（旧代码仍读 meta.categoryHint / catId / rootCatId / categoryPath）
        categoryHint: sourceCategory.sourceCategoryLeafName || sourceCategory.sourceCategoryName || "",
        categoryPath: sourceCategory.sourceCategoryPath || "",
        catId: sourceCategory.sourceCatId || "",
        rootCatId: sourceCategory.sourceRootCatId || ""
      },
      media,
      sku: {
        propName: propNameForOutput,
        dimensions: structuredSkuData.dimensions.length
          ? structuredSkuData.dimensions
          : propGroups.map((group) => group.name).filter(Boolean),
        items: skuItems,
        _propGroups: propGroups
      },
      raw: {
        visibleTextLength: pageText.length
      }
    };

    const debug = {
      mobileFallbackFromPc: mobileResult.fallbackFromPc,
      detailRootMissing,
      pcMainSources: pcMainResult.sources,
      mobileMainSources: mobileResult.sources,
      detailSources: detailResult.sources,
      skuOptionCount: skuOptionsResult.options.length,
      categorySource: sourceCategory.sourceCategorySource,
      sourceCategory
    };

    snapshot.counts = deriveCounts(snapshot);
    snapshot.warnings = buildWarnings(snapshot, debug);
    snapshot.qualityScore = scoreSnapshot(snapshot);
    snapshot.debug = debug;

    // 采集完成后再恢复用户滚动位置，避免虚拟渲染卸载详情图
    try {
      window.scrollTo(0, initialScrollY);
    } catch (_) {
      // ignore
    }

    return snapshot;
  }

  window.__PH.collectProductSnapshot = collectProductSnapshot;
})();

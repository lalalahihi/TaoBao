/**
 * 口袋助手 - 淘宝发布类目页顶部商品信息框
 *
 * 1:1 参考口袋参谋在 https://item.upload.taobao.com/sell/ai/category.htm 的注入信息框：
 *   ┌──────────────────────────────────────────────────────────────┐
 *   │ 商品来源链接：[url] [采集] [重置]                              │
 *   │ ┌────────────┬─────┬───────┬──────────┐                       │
 *   │ │ 商品信息   │原价 │券后价 │ 店铺名   │                       │
 *   │ ├────────────┼─────┼───────┼──────────┤                       │
 *   │ │ [图] 标题  │￥35 │￥29.7 │ 小路...  │                       │
 *   │ │ 类目: xx   │     │       │          │                       │
 *   │ └────────────┴─────┴───────┴──────────┘                       │
 *   │ 搬家配置：当前使用 [淘宝默认搬家配置 · 默认]  创建 [日期]      │
 *   │           [刷新] [去新建配置]                                  │
 *   │ 亲，欢迎使用新版商品发布，点击查看使用教程                     │
 *   └──────────────────────────────────────────────────────────────┘
 *
 * 行为：
 *   - 渲染顶部信息框（不破坏淘宝原页面），最高 z-index 浮在淘宝 header 之下
 *   - 把 snapshot.basic.categoryName / brand / model 填入对应输入框
 *   - 监听淘宝的「确认，下一步」按钮，被用户点击后任务状态推进到
 *     STATUS.OPENING_PUBLISH_PAGE
 *   - 第一次进入时弹出"类目需手动确认"提示，支持"今日不再提醒"
 *   - 类目页刷新仍能从 chrome.storage.local 恢复任务
 */
(function () {
  if (!window.__PH) return;
  if (window.__PH.mountCategoryInfoPanel) return;

  const {
    STATUS,
    MESSAGE_TYPES,
    escapeHtml,
    truncateByWeightedLength,
    sendRuntimeMessage,
    readStorage,
    writeStorage,
    waitForElement,
    waitForCondition,
    setFieldValue,
    setReactInputValue,
    dispatchRealClick,
    clickWithReactFallback,
    dispatchKeyboard
  } = window.__PH;
  const CategoryMatching = window.__PHCategoryMatching;

  const PANEL_ROOT_ID = "ph-category-info-panel";
  const REMIND_KEY = "phCategoryRemindSkipUntil";
  const CATEGORY_SEARCH_PLACEHOLDER = "可输入产品名称、类目关键词、条码信息";

  // ============ 入口 ============

  /**
   * 把信息框挂载到当前页面顶部。
   * 由 category_panel.js 在进入类目页时调用。
   * @param {object} task 当前 MigrationTask（含 productSnapshot）
   * @param {object} [runtime] 运行时状态
   */
  function mountCategoryInfoPanel(task, runtime) {
    const root = ensureRoot();
    renderPanel(root, task, runtime);
    bindEvents(root, task);
    bindNextStepWatcher(task);
    maybeShowConfirmHint(root, runtime);
    autoFillFromSnapshot(task);
  }

  function ensureRoot() {
    let root = document.getElementById(PANEL_ROOT_ID);
    if (!root) {
      root = document.createElement("section");
      root.id = PANEL_ROOT_ID;
      root.className = "phc-root";
      // 挂在 body 最前，避免淘宝 header 把它顶下去
      if (document.body.firstChild) {
        document.body.insertBefore(root, document.body.firstChild);
      } else {
        document.body.appendChild(root);
      }
    }
    return root;
  }

  /**
   * 兼容两类任务数据：
   *   - 口袋助手当前 ProductSnapshot：task.productSnapshot.basic/category
   *   - 口袋参谋口径 ProductData：categoryName/categoryId/title 等扁平字段
   *
   * 类目页只消费统一后的 basic/category，避免已有采集结果因为字段形态不同
   * 被误判成“没有源类目 / 没有标题”。
   */
  function normalizeTaskSnapshot(task) {
    const source = task?.productSnapshot || task?.productData || task?.product || {};
    const basic = { ...(source.basic || {}) };
    const category = { ...(source.category || {}) };

    const title = firstNonEmpty(
      basic.title,
      source.title,
      task?.title,
      task?.productData?.title
    );
    const categoryName = firstNonEmpty(
      basic.categoryName,
      source.categoryName,
      source.category,
      task?.categoryName,
      task?.productData?.categoryName,
      task?.category?.sourceCategoryName,
      task?.category?.selectedText
    );
    const categoryId = firstNonEmpty(
      category.sourceCatId,
      source.categoryId,
      source.catId,
      task?.categoryId,
      task?.catId,
      task?.productData?.categoryId
    );
    const categoryPathText = firstNonEmpty(
      category.sourceCategoryPathText,
      source.categoryFullPath,
      source.categoryPathText,
      source.categoryPath,
      task?.productData?.categoryFullPath
    );
    const leafName = firstNonEmpty(
      category.sourceCategoryLeafName,
      extractLeafCategoryName(categoryName),
      extractLeafCategoryName(categoryPathText)
    );

    basic.title = title;
    basic.categoryName = categoryName || leafName;
    category.sourceCatId = categoryId;
    category.sourceCategoryName = firstNonEmpty(category.sourceCategoryName, categoryName, leafName);
    category.sourceCategoryLeafName = leafName;
    category.sourceCategoryPathText = categoryPathText || leafName;

    return {
      ...source,
      basic,
      category,
      source: source.source || {
        url: task?.sourceUrl || "",
        itemId: task?.sourceItemId || task?.itemId || ""
      },
      media: source.media || task?.media || {},
      sku: source.sku || task?.sku || {}
    };
  }

  function firstNonEmpty(...values) {
    for (const value of values) {
      const text = coerceText(value);
      if (text) return text;
    }
    return "";
  }

  function coerceText(value) {
    if (value == null) return "";
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return cleanFieldText(value);
    }
    if (Array.isArray(value)) {
      return cleanFieldText(value.map(coerceText).filter(Boolean).join(" "));
    }
    if (typeof value === "object") {
      const keys = [
        "text",
        "value",
        "name",
        "label",
        "title",
        "categoryName",
        "leafName",
        "leafCategoryName",
        "catName",
        "fullPath",
        "categoryFullPath",
        "categoryPathText",
        "pathText",
        "sourceCategoryLeafName",
        "sourceCategoryName",
        "selectedText"
      ];
      for (const key of keys) {
        const text = coerceText(value[key]);
        if (text) return text;
      }
    }
    return "";
  }

  function cleanFieldText(value) {
    let text = String(value ?? "").trim();
    if (!text || text === "[object Object]") return "";
    for (let i = 0; i < 3; i += 1) {
      const next = text
        .replace(/^[`'"“”‘’]+/, "")
        .replace(/[`'"“”‘’]+$/, "")
        .trim();
      if (next === text) break;
      text = next;
    }
    return text === "[object Object]" ? "" : text;
  }

  function formatSourceCategoryDebug(cat = {}, basic = {}, task = null, meta = {}) {
    const source = cleanFieldText(cat.sourceCategorySource || meta.categorySource || "");
    const catId = cleanFieldText(
      cat.sourceCatId || meta.catId || basic.categoryId || task?.categoryId || task?.catId || ""
    );
    const debug = cat.sourceCategoryDebug || {};
    const detailStatus = cleanFieldText(debug.detailGetdetail || "");
    const mtopStatus = cleanFieldText(debug.status || "");
    const lookupStatus = cleanFieldText(debug.categoryLookup || "");
    return [
      source ? `来源 ${source}` : "",
      catId ? `ID ${catId}` : "",
      detailStatus ? `getdetail ${detailStatus}` : "",
      mtopStatus ? `mtop ${mtopStatus}` : "",
      lookupStatus ? `lookup ${lookupStatus}` : ""
    ].filter(Boolean).join(" / ");
  }

  async function resolveCategoryNameById(cat = {}, basic = {}, task = null) {
    const categoryId = cleanFieldText(
      cat.sourceCatId || basic.categoryId || task?.categoryId || task?.catId || ""
    );
    if (!categoryId) return null;
    try {
      updateTipStatus(document.getElementById(PANEL_ROOT_ID), `正在按类目 ID ${categoryId} 反查源类目...`);
      const result = await sendRuntimeMessage({
        type: MESSAGE_TYPES.FETCH_CATEGORY_BY_ID,
        categoryId,
        headers: {}
      });
      if (!result?.ok || !result.categoryName) {
        cat.sourceCategoryDebug = {
          ...(cat.sourceCategoryDebug || {}),
          categoryLookup: result?.debug || result?.error || "failed"
        };
        return null;
      }
      return {
        sourceCatId: categoryId,
        sourceRootCatId: cat.sourceRootCatId || "",
        sourceCategoryName: result.categoryName,
        sourceCategoryPath: cat.sourceCategoryPath || "",
        sourceCategoryPathText: result.categoryName,
        sourceCategoryLeafName: result.leafName || extractLeafCategoryName(result.categoryName),
        sourceCategorySource: result.source || "koudai_category_lookup",
        sourceCategoryDebug: {
          ...(cat.sourceCategoryDebug || {}),
          categoryLookup: result.debug || "ok"
        }
      };
    } catch (error) {
      cat.sourceCategoryDebug = {
        ...(cat.sourceCategoryDebug || {}),
        categoryLookup: error?.message || "error"
      };
      return null;
    }
  }

  async function persistResolvedCategory(task, resolved) {
    if (!task || !resolved) return;
    const nextTask = {
      ...task,
      categoryName: resolved.sourceCategoryLeafName || resolved.sourceCategoryName || task.categoryName || "",
      categoryId: resolved.sourceCatId || task.categoryId || "",
      catId: resolved.sourceCatId || task.catId || "",
      productSnapshot: {
        ...(task.productSnapshot || {}),
        basic: {
          ...(task.productSnapshot?.basic || {}),
          categoryName: resolved.sourceCategoryLeafName || resolved.sourceCategoryName || ""
        },
        category: {
          ...(task.productSnapshot?.category || {}),
          ...resolved
        },
        meta: {
          ...(task.productSnapshot?.meta || {}),
          categoryHint: resolved.sourceCategoryLeafName || resolved.sourceCategoryName || "",
          catId: resolved.sourceCatId || "",
          categorySource: resolved.sourceCategorySource || ""
        }
      },
      updatedAt: Date.now()
    };
    Object.assign(task, nextTask);
    await writeStorage({ phMoveTask: nextTask });
  }

  // ============ 渲染 ============

  function renderPanel(root, task, runtime) {
    const snapshot = normalizeTaskSnapshot(task);
    const basic = snapshot.basic || {};
    const counts = snapshot.counts || {};
    const meta = snapshot.meta || {};
    const source = snapshot.source || {};
    const category = snapshot.category || {};

    const titleSafe = escapeHtml(basic.title || "未识别商品标题");
    const titleShort = escapeHtml(truncateByWeightedLength(basic.title || "", 60));
    const heroImage = (snapshot.media?.pcMainImages || [])[0] || "";

    const priceText = basic.priceText ? `￥${escapeHtml(basic.priceText)}` : "￥—";
    const originalPriceText = basic.originalPriceText
      ? `￥${escapeHtml(basic.originalPriceText)}`
      : priceText;

    const shopRaw = String(basic.shopName || "").split(/[\n\r]+/)[0].trim();
    const shopSafe = escapeHtml(shopRaw || "未识别店铺");
    const categoryText = escapeHtml(
        category.sourceCategoryLeafName ||
        category.sourceCategoryName ||
        basic.categoryName ||
        meta.categoryHint ||
        buildPrimaryKeywords(category, basic, task)[0] ||
        ""
    );
    const categoryDebug = formatSourceCategoryDebug(category, basic, task, meta);
    const categoryLabel = categoryText || "需人工确认";
    const sourceUrl = escapeHtml(source.url || task.sourceUrl || "");
    const configName = escapeHtml(task.configName || "淘宝默认搬家配置");
    const createdAt = task.createdAt
      ? new Date(task.createdAt).toLocaleString()
      : "—";

    root.innerHTML = `
      <div class="phc-shell">
        <div class="phc-row phc-row-source">
          <span class="phc-row-label">商品来源</span>
          <input
            class="phc-source-url"
            type="text"
            value="${sourceUrl}"
            readonly
            title="${sourceUrl}"
          >
          <button type="button" class="phc-btn phc-btn-primary phc-recollect" title="重新打开源商品采集">回到源商品</button>
          <button type="button" class="phc-btn phc-reset" title="重置任务">重置</button>
        </div>

        <div class="phc-summary">
          <div class="phc-summary-header">
            <div class="phc-th phc-th-info">商品信息</div>
            <div class="phc-th">原价</div>
            <div class="phc-th">券后价</div>
            <div class="phc-th">店铺名</div>
          </div>
          <div class="phc-summary-body">
            <div class="phc-cell phc-cell-info">
              <div class="phc-hero">
                ${
                  heroImage
                    ? `<img src="${escapeHtml(heroImage)}" alt="${titleShort}" referrerpolicy="no-referrer">`
                    : `<div class="phc-hero-fallback">无图</div>`
                }
              </div>
              <div class="phc-info-text">
                <div class="phc-title" title="${titleSafe}">${titleShort}</div>
                <div class="phc-category">类目：${categoryLabel}${categoryDebug ? `（${escapeHtml(categoryDebug)}）` : ""}</div>
                <div class="phc-collect-stats">
                  主图 ${counts.pcMainImages || 0} · 详情 ${counts.detailImages || 0} · SKU ${counts.skuCount || 0}
                  · 视频 ${counts.videos ? "有" : "无"}
                </div>
              </div>
            </div>
            <div class="phc-cell phc-cell-price">${originalPriceText}</div>
            <div class="phc-cell phc-cell-price-discount">${priceText}</div>
            <div class="phc-cell phc-cell-shop" title="${shopSafe}">${shopSafe}</div>
          </div>
        </div>

        <div class="phc-row phc-row-config">
          <span class="phc-row-label">搬家配置</span>
          <span class="phc-config-current">当前使用：</span>
          <span class="phc-config-chip">
            <strong>${configName}</strong>
            <span class="phc-config-default">默认</span>
          </span>
          <span class="phc-config-created">创建时间：${escapeHtml(createdAt)}</span>
          <button type="button" class="phc-btn phc-config-refresh" title="重新读取任务">刷新</button>
          <button type="button" class="phc-btn phc-config-new" title="打开搬家配置">去新建配置</button>
        </div>

        <div class="phc-row phc-row-tip" data-role="status">
          <span class="phc-tip-dot"></span>
          <span class="phc-tip-text">
            ${
              runtime?.status === "category_filled"
                ? "已自动填入类目关键词，请人工确认类目后点击「确认，下一步」"
                : "源商品信息获取成功！请确认类目后点击「确认，下一步」进入发布页"
            }
          </span>
          <button type="button" class="phc-btn phc-tip-fill">把类目关键词填入搜索框</button>
        </div>
      </div>

      <div class="phc-toast" role="status" aria-live="polite"></div>
    `;
  }

  // ============ 事件绑定 ============

  function bindEvents(root, task) {
    const sourceUrl = task?.productSnapshot?.source?.url || task?.sourceUrl || "";

    root.querySelector(".phc-recollect").addEventListener("click", () => {
      if (sourceUrl) {
        window.open(sourceUrl, "_blank", "noopener");
      } else {
        showToast(root, "未记录源商品 URL");
      }
    });

    root.querySelector(".phc-reset").addEventListener("click", async () => {
      if (!confirm("确定要重置当前搬家任务吗？\n所有采集数据将被清空。")) return;
      await writeStorage({ phMoveTask: null, phMoveTaskRuntime: null });
      showToast(root, "已重置任务，返回源商品页重新发起搬家");
    });

    root.querySelector(".phc-config-refresh").addEventListener("click", () => {
      reloadFromStorage(root);
    });

    root.querySelector(".phc-config-new").addEventListener("click", () => {
      if (typeof chrome !== "undefined" && chrome.runtime?.openOptionsPage) {
        chrome.runtime.openOptionsPage();
      } else {
        showToast(root, "搬家配置入口待接入");
      }
    });

    root.querySelector(".phc-tip-fill").addEventListener("click", async () => {
      const snapshot = normalizeTaskSnapshot(task);
      const candidates = buildPrimaryKeywords(snapshot.category || {}, snapshot.basic || {}, task);
      const keyword = candidates[0] || "";
      if (!keyword) {
        showToast(root, "未识别到类目候选词，请人工输入");
        return;
      }
      const ok = await fillCategoryKeyword(root, keyword);
      if (ok) {
        showToast(root, `已填入类目关键词「${keyword}」，请确认类目`);
        await persistCategoryState(task, { keyword, status: "filled" });
      }
    });
  }

  async function reloadFromStorage(root) {
    const { phMoveTask, phMoveTaskRuntime } = await readStorage([
      "phMoveTask",
      "phMoveTaskRuntime"
    ]);
    if (!phMoveTask) {
      showToast(root, "未找到搬家任务");
      return;
    }
    renderPanel(root, phMoveTask, phMoveTaskRuntime);
    bindEvents(root, phMoveTask);
    showToast(root, "已重新读取任务");
  }

  // ============ 类目匹配引擎（通用）============

  const MAPPING_STORAGE_KEY = "phCategoryMappings";
  const MAPPING_MAX_ENTRIES = 500;

  /**
   * 扫描类目搜索结果列表。
   * 淘宝类目页有两种形态：
   *   1. 推荐结果行：文本包含完整路径（汽车零部件/... > 内饰系统 > 天窗及配件）
   *   2. 三列类目树：叶子节点只显示"天窗及配件"
   *
   * 口袋参谋实测中第二种很常见，所以这里先收完整路径结果，再按当前
   * keyword 补一个"精确叶子节点"候选。
   * @param {string} keyword 当前搜索关键词
   * @returns {Array<{element: Element, text: string, pathText: string, leafName: string, segments: string[], categoryId: string}>}
   */
  function readCategorySearchResults(keyword = "") {
    // 2026-05-26 实测：淘宝新版发布类目页推荐结果行的可点击节点 = div.sell-rich-text.path-text
    // （onClick 通过 React 合成事件绑定）。外层 div.wrap / div.result-cate 不带 onClick。
    //
    // 去重时优先保留"有 React onClick 的节点"，避免同文本的外层非可点击 div 抢先占位。
    const elements = Array.from(
      document.querySelectorAll(
        [
          "a",
          "button",
          "[role='button']",
          "[role='option']",
          "[role='treeitem']",
          "[role='menuitem']",
          "li",
          // 淘宝特有：搜索推荐类目行 —— 把绑 onClick 的精准节点放前面，让它先被收集
          ".result-item .sell-component-general-category-result-cate-path",
          ".search-select-item",
          "div.sell-rich-text.path-text",
          "div.sell-rich-text",
          "div[class*='result-cate-path']",
          // 类目页 3 列树叶子
          "li.category-item",
          // 淘宝原生 select 弹层选项（div.options-item，非标准 [role=option]）
          "div.options-item"
        ].join(", ")
      )
    );

    // 按 text 分组，每组保留一个最佳候选（优先：有 React onClick > 有原生 onclick attr > 其它）
    const groups = new Map();
    for (const el of elements) {
      if (!isVisibleNode(el)) continue;
      if (isPluginOrHistoryNode(el)) continue;
      if (!isTaobaoCategoryResultNode(el)) continue;
      const text = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
      if (!text || text.length < 2 || text.length > 100) continue;
      const isLeafOnlyMatch = keyword && text === keyword;
      if (!isLeafOnlyMatch && !/[>>/》→]/.test(text)) continue;
      if (/^首页|^全部分类|^商品发布$|发布$|参考价/i.test(text)) continue;
      const segments = text.split(/[>>/》→]/).map((s) => s.trim()).filter(Boolean);
      if (!isLeafOnlyMatch && segments.length < 2) continue;
      if (segments.every((s) => /^\d+$/.test(s))) continue;

      const rank = hasReactOnClick(el) ? 2 : el.onclick ? 1 : 0;
      const existing = groups.get(text);
      if (!existing || rank > existing.rank) {
        groups.set(text, { el, rank, segments });
      }
    }

    const out = [];
    for (const { el, segments } of groups.values()) {
      const text = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
      const categoryId =
        el.getAttribute("data-cat-id") ||
        el.getAttribute("data-category-id") ||
        el.getAttribute("data-catid") ||
        "";
      out.push({
        element: el,
        text,
        pathText: text,
        leafName: segments[segments.length - 1],
        segments,
        categoryId
      });
    }

    const leaf = findExactLeafCategoryResult(keyword, out);
    if (leaf) out.push(leaf);
    return out;
  }

  function isTaobaoCategoryResultNode(el) {
    return !!el.closest(
      [
        ".sell-component-general-category-search-result",
        ".sell-component-general-category-result-cate",
        ".sell-component-general-category-tree",
        ".category-tree",
        ".result-item",
        ".search-select-item",
        ".next-overlay-wrapper"
      ].join(",")
    );
  }

  function pickCategoryResult(results, keyword, category, officialCandidates) {
    const context = {
      keyword,
      sourceCategoryId: category?.sourceCatId,
      sourceCategoryLeafName: category?.sourceCategoryLeafName,
      sourceCategoryName: category?.sourceCategoryName,
      sourcePathText: category?.sourceCategoryPathText
    };
    const officialTarget = CategoryMatching?.pickCategoryCandidate(officialCandidates, context);
    if (category?.sourceCatId && !officialTarget) return null;
    if (!category?.sourceCatId && officialCandidates?.length !== 1) return null;
    if (officialTarget) {
      const pathText = CategoryMatching.pathText(officialTarget);
      const leafName = CategoryMatching.nameOf(officialTarget);
      const domTarget = CategoryMatching.pickCategoryCandidate(results, {
        keyword: leafName,
        sourcePathText: pathText
      });
      if (domTarget) {
        return {
          ...domTarget,
          categoryId: CategoryMatching.idOf(officialTarget),
          officialTarget
        };
      }
    }
    return CategoryMatching?.pickCategoryCandidate(results, context) || null;
  }

  async function fetchTaobaoCategoryCandidates(keyword) {
    try {
      const url = new URL("/router/asyncOpt.htm", window.location.origin);
      url.searchParams.set("optType", "categorySearch");
      url.searchParams.set("fromSmart", "true");
      url.searchParams.set("keyword", keyword);
      const response = await fetch(url, { credentials: "include" });
      if (!response.ok) return [];
      const payload = await response.json();
      return Array.isArray(payload?.data) ? payload.data : [];
    } catch (_) {
      return [];
    }
  }

  function hasReactOnClick(el) {
    if (!el) return false;
    const k = Object.keys(el).find((key) => key.startsWith("__reactProps$"));
    if (!k) return false;
    const p = el[k];
    return !!(p && typeof p.onClick === "function");
  }

  function isVisibleNode(el) {
    if (!(el instanceof Element)) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const style = window.getComputedStyle(el);
    return style.visibility !== "hidden" && style.display !== "none";
  }

  function findClickableCategoryAncestor(el) {
    let node = el;
    for (let depth = 0; depth < 6 && node; depth += 1) {
      if (
        hasReactOnClick(node) ||
        node.onclick ||
        node.matches("li, button, a, [role='button'], [role='treeitem'], [role='option']")
      ) {
        return node;
      }
      node = node.parentElement;
    }
    return el;
  }

  function isPluginOrHistoryNode(el) {
    return !!el.closest(
      [
        `#${PANEL_ROOT_ID}`,
        "#ph-sidebar",
        ".ph-sidebar",
        ".goods-side-panel-wrapper",
        "#cj-goods-side-panel-root",
        ".next-tabs-tab",
        "[role='tab']",
        ".phc-shell"
      ].join(",")
    );
  }

  function findExactLeafCategoryResult(keyword, existing) {
    const wanted = String(keyword || "").replace(/\s+/g, " ").trim();
    if (!wanted) return null;
    if (existing.some((item) => item.leafName === wanted || item.text === wanted)) return null;

    const nodes = Array.from(document.querySelectorAll("li, div, span"))
      .filter((el) => {
        if (!isVisibleNode(el)) return false;
        if (isPluginOrHistoryNode(el)) return false;
        const text = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim();
        return text === wanted;
      })
      .map((el) => {
        const target = findClickableCategoryAncestor(el);
        const rank =
          (hasReactOnClick(target) ? 20 : 0) +
          (target.matches("li, [role='treeitem'], [role='option']") ? 10 : 0) -
          (target.matches("button, a") ? 5 : 0);
        return { el, target, rank };
      })
      .sort((a, b) => b.rank - a.rank);

    const best = nodes[0];
    if (!best) return null;
    const categoryId =
      best.target.getAttribute("data-cat-id") ||
      best.target.getAttribute("data-category-id") ||
      best.target.getAttribute("data-catid") ||
      "";
    return {
      element: best.target,
      text: wanted,
      pathText: wanted,
      leafName: wanted,
      segments: [wanted],
      categoryId
    };
  }

  function categoryPathSegmentsForTree(target) {
    const raw = target?.officialTarget?.path || target?.path || target?.segments || target?.pathText || target?.text || "";
    if (Array.isArray(raw)) return raw.map(coerceText).filter(Boolean);
    return coerceText(raw)
      .split(/\s*(?:>|＞|》|→)\s*/)
      .map(coerceText)
      .filter(Boolean);
  }

  function findCategoryTreeNodeByText(segment) {
    const wanted = coerceText(segment);
    if (!wanted) return null;
    const nodes = Array.from(document.querySelectorAll("li, div, span, [role='treeitem'], [role='option']"))
      .filter((el) => {
        if (!isVisibleNode(el)) return false;
        if (isPluginOrHistoryNode(el)) return false;
        const text = coerceText(el.innerText || el.textContent);
        return text === wanted;
      })
      .map((el) => {
        const target = findClickableCategoryAncestor(el);
        const rank =
          (target.closest(".sell-component-general-category-tree, .category-tree, [class*='category-tree'], [class*='CategoryTree']") ? 40 : 0) +
          (hasReactOnClick(target) ? 20 : 0) +
          (target.matches("li, [role='treeitem'], [role='option']") ? 10 : 0) -
          (target.matches("button, a") ? 5 : 0);
        return { target, rank };
      })
      .sort((a, b) => b.rank - a.rank);
    return nodes[0]?.target || null;
  }

  async function openCategoryTreePanel() {
    const button = Array.from(document.querySelectorAll("button, [role='button']"))
      .find((node) => /选择类目/.test(coerceText(node.innerText || node.textContent || node.getAttribute?.("aria-label"))));
    if (!button) return false;
    clickWithReactFallback(button);
    await new Promise((r) => window.setTimeout(r, 500));
    return true;
  }

  async function selectCategoryTreePathFromTarget(target) {
    const segments = categoryPathSegmentsForTree(target);
    if (!segments.length) return false;
    await openCategoryTreePanel();
    let clicked = 0;
    for (const segment of segments) {
      const node = await waitForCondition(
        () => findCategoryTreeNodeByText(segment),
        { timeout: 5000, interval: 250 }
      );
      if (!node) return false;
      clickWithReactFallback(node);
      clicked += 1;
      await new Promise((r) => window.setTimeout(r, 700));
    }
    return clicked === segments.length;
  }
  // ============ 历史人工选择映射 ============

  /**
   * 写入 / 更新历史人工映射。
   * key 顺序：sourceCatId > sourceCategoryLeafName。
   */
  async function saveCategoryMapping(snapshot, target) {
    const cat = snapshot?.category || {};
    const basic = snapshot?.basic || {};
    if (!target?.targetCategoryText && !target?.targetLeafName) return null;

    const stored = await readStorage([MAPPING_STORAGE_KEY]);
    const list = Array.isArray(stored[MAPPING_STORAGE_KEY]) ? stored[MAPPING_STORAGE_KEY] : [];

    const matchIdx = list.findIndex((m) => {
      if (cat.sourceCatId && m.sourceCatId === cat.sourceCatId) return true;
      if (
        cat.sourceCategoryLeafName &&
        m.sourceCategoryLeafName === cat.sourceCategoryLeafName
      )
        return true;
      return false;
    });

    const now = Date.now();
    const existing = matchIdx >= 0 ? list[matchIdx] : null;
    const entry = {
      sourceCatId: cat.sourceCatId || "",
      sourceCategoryLeafName: cat.sourceCategoryLeafName || "",
      sourceCategoryPathText: cat.sourceCategoryPathText || "",
      titleCategoryKeyword: target.keyword || existing?.titleCategoryKeyword || "",
      targetCategoryId: target.targetCategoryId || existing?.targetCategoryId || "",
      targetCategoryText: target.targetCategoryText || existing?.targetCategoryText || "",
      targetLeafName: target.targetLeafName || existing?.targetLeafName || "",
      confidence: target.confidence != null ? target.confidence : existing?.confidence || 100,
      titleSample: truncateByWeightedLength(basic.title || existing?.titleSample || "", 40),
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      useCount: (existing?.useCount || 0) + 1
    };

    if (matchIdx >= 0) list[matchIdx] = entry;
    else list.push(entry);

    if (list.length > MAPPING_MAX_ENTRIES) list.splice(0, list.length - MAPPING_MAX_ENTRIES);
    await writeStorage({ [MAPPING_STORAGE_KEY]: list });
    return entry;
  }

  // ============ 类目搜索自动填入 主流程 ============

  /**
   * 进入类目页后的主流程（对齐口袋参谋 category.htm）：
   *   1. 先采集商品源类目（snapshot.category.* 由采集器完成）
   *   2. 采集到源类目 → 优先用 sourceCategoryLeafName / sourceCategoryName 搜索
   *   3. 使用 DOM 注入 + Enter 触发淘宝 SPA 自己搜索
   *   4. 点击淘宝渲染出的类目路径 DOM
   *   5. 类目选中后扫描属性面板填写类目属性
   *   6. 成功标准：「确认，下一步」按钮可点击
   *
   * 无源类目名称时使用完整商品标题调用淘宝官方类目搜索；不使用硬编码词典。
   * @param {object} task 当前 MigrationTask
   */
  async function autoFillFromSnapshot(task) {
    const root = document.getElementById(PANEL_ROOT_ID);
    const snapshot = normalizeTaskSnapshot(task);
    const cat = snapshot.category || {};
    const basic = snapshot.basic || {};

    // 已有真实叶子类目 ID 时优先反查名称；失败后仍可用完整标题走淘宝官方推荐。
    if (
      cat.sourceCatId &&
      !cat.sourceCategoryLeafName &&
      !cat.sourceCategoryName
    ) {
      const resolved = await resolveCategoryNameById(cat, basic, task);
      if (resolved?.sourceCategoryLeafName || resolved?.sourceCategoryName) {
        Object.assign(cat, resolved);
        await persistResolvedCategory(task, resolved);
        renderPanel(root, task, { status: "category_lookup_resolved" });
        bindEvents(root, task);
      }
    }
    // 关键词序列：配置自定义类目 → 源类目 → 完整标题。
    const keywords = buildPrimaryKeywords(cat, basic, task, snapshot);

    if (!keywords.length) {
      const categoryDebug = formatSourceCategoryDebug(cat, basic, task, snapshot.meta || {});
      updateTipStatus(root, "未采集到源类目名称或商品标题，请人工输入类目关键词");
      await persistCategoryState(task, {
        candidates: [],
        status: "no_candidate",
        failureReason: "no_candidate",
        categoryDebug
      });
      // 不挂 watcher：按产品决策不再回退到"等人工选"
      return;
    }

    if (collectCategoryAttributeItems().length) {
      updateTipStatus(root, "已检测到类目属性面板，正在按口袋参谋逻辑填写必填属性...");
      const attrResult = await fillCategoryAttributesFromSnapshot(snapshot, task);
      const enabled = await waitForCondition(isNextButtonEnabled, { timeout: 3000, interval: 250 });
      await persistCategoryState(task, {
        status: enabled ? "ready_next" : "auto_selected_button_disabled",
        keyword: keywords[0],
        selectedText: readCurrentSelectedCategoryText() || "",
        autoAttributeCount: attrResult.filledCount,
        autoAttributeSkipped: attrResult.skippedCount,
        attributeDiagnostics: attrResult.diagnostics || [],
        failureReason: enabled ? "" : "next_button_disabled_after_attribute_fill"
      });
      updateTipStatus(
        root,
        enabled
          ? "类目属性已填写，「确认，下一步」可以点击"
          : "已尝试填写类目属性，页面仍有必填项或校验未通过，请检查右侧属性"
      );
      return;
    }

    await persistCategoryState(task, {
      candidates: keywords,
      status: "searching",
      keyword: "",
      selectedText: ""
    });
    updateTipStatus(root, `正在搜索类目：${shortPreview(keywords[0])}`);
    await sendRuntimeMessage({
      type: MESSAGE_TYPES.UPDATE_STATUS,
      status: STATUS.CATEGORY_SEARCHING
    });

    await new Promise((resolve) => window.setTimeout(resolve, 1200));
    await prepareTaobaoCategorySearchSurface(root);

    // 逐个类目关键词搜索；点击淘宝 SPA 渲染出的类目路径结果。
    let lastAutoClick = null; // 记录"最后一次自动点击过的类目"
    let lastAmbiguity = null;

    for (const keyword of keywords) {
      const officialCandidatesPromise = fetchTaobaoCategoryCandidates(keyword);
      const filled = await fillCategoryKeyword(root, keyword, { silent: true });
      if (!filled) continue;
      await persistCategoryState(task, { keyword, status: "filled" });
      updateTipStatus(root, `已搜索「${shortPreview(keyword)}」，等待淘宝推荐类目...`);

      const results = await waitForCondition(() => {
        const list = readCategorySearchResults(keyword);
        return list.length ? list : null;
      }, { timeout: 8000, interval: 250 });
      if (!results || !results.length) continue;

      const officialCandidates = CategoryMatching.filterPublishableCategoryCandidates(
        await officialCandidatesPromise
      );
      const target = pickCategoryResult(results, keyword, cat, officialCandidates);
      if (!target) {
        const candidates = officialCandidates.map((candidate) => ({
          id: CategoryMatching.idOf(candidate),
          name: CategoryMatching.nameOf(candidate),
          path: CategoryMatching.pathOf(candidate),
          publish: candidate?.publish !== false,
          leaf: candidate?.leaf !== false
        }));
        if (!cat.sourceCatId && candidates.length > 1) {
          lastAmbiguity = { keyword, candidates };
        }
        await persistCategoryState(task, {
          keyword,
          status: !cat.sourceCatId && candidates.length > 1
            ? "needs_user_category"
            : "ambiguous_candidates",
          failureReason: !cat.sourceCatId && candidates.length > 1
            ? "ambiguous_official_candidates"
            : "source_category_id_not_matched",
          candidateCount: candidates.length || results.length,
          sourceCategoryId: cat.sourceCatId || "",
          officialCandidates: candidates
        });
        continue;
      }
      // 兼容淘宝新版（React onClick）+ 旧版（原生 click）
      clickWithReactFallback(target.element);
      lastAutoClick = { target, keyword, count: results.length };

      // 类目选中后只走口袋参谋同款属性面板扫描，不另起品牌/型号猜测逻辑。
      await new Promise((r) => window.setTimeout(r, 600));
      const selectedCategoryId = readSelectedCategoryId();
      const genericSourceCategory = CategoryMatching?.isGenericCategoryName?.(
        cat.sourceCategoryLeafName || cat.sourceCategoryName || cat.sourceCategoryPathText
      );
      if (
        cat.sourceCatId &&
        selectedCategoryId &&
        String(cat.sourceCatId) !== selectedCategoryId &&
        !genericSourceCategory
      ) {
        await persistCategoryState(task, {
          keyword,
          status: "category_id_mismatch",
          failureReason: "selected_category_id_differs_from_source",
          sourceCategoryId: cat.sourceCatId,
          selectedId: selectedCategoryId
        });
        updateTipStatus(root, "淘宝选中的类目 ID 与源商品类目不一致，已停止自动填写，请人工确认。");
        return;
      }
      let attrResult = await fillCategoryAttributesFromSnapshot(snapshot, task);
      await persistCategoryState(task, {
        autoAttributeCount: attrResult.filledCount,
        autoAttributeSkipped: attrResult.skippedCount,
        attributeDiagnostics: attrResult.diagnostics || []
      });

      let selectedViaTree = false;
      let enabled = await waitForCondition(isNextButtonEnabled, { timeout: 3000, interval: 250 });
      if (!enabled) {
        selectedViaTree = await selectCategoryTreePathFromTarget(target);
        if (selectedViaTree) {
          const treeAttrResult = await fillCategoryAttributesFromSnapshot(snapshot, task);
          attrResult = {
            filledCount: attrResult.filledCount + treeAttrResult.filledCount,
            skippedCount: treeAttrResult.skippedCount,
            diagnostics: [
              ...(attrResult.diagnostics || []),
              ...(treeAttrResult.diagnostics || [])
            ].slice(-30)
          };
          await persistCategoryState(task, {
            autoAttributeCount: attrResult.filledCount,
            autoAttributeSkipped: attrResult.skippedCount,
            attributeDiagnostics: attrResult.diagnostics || [],
            treePathSelected: true
          });
          enabled = await waitForCondition(isNextButtonEnabled, { timeout: 3000, interval: 250 });
        }
      }
      if (!enabled) {
        // 类目已经选中后不再换下一个关键词。淘宝此时的 disabled 往往是属性或资质校验。
        await persistDisabledSelectedCategoryState(root, task, snapshot, lastAutoClick);
        return;
      }

      await persistCategoryState(task, {
        keyword,
        status: "ready_next",
        selectedText: target.text,
        selectedId: target.categoryId || "",
        candidateCount: results.length,
        selectedRank: 1,
        autoSelected: true,
        treePathSelected: selectedViaTree
      });

      // 历史映射写入作为兜底/调试，失败不阻塞主流程
      saveCategoryMapping(snapshot, {
        keyword,
        targetCategoryText: target.text,
        targetLeafName: target.leafName,
        targetCategoryId: target.categoryId,
        confidence: results.length === 1 ? 100 : 90
      }).catch(() => {});

      const tip =
        results.length === 1
          ? `唯一推荐类目已选定：${target.text}`
          : `推荐类目共 ${results.length} 条，已点击淘宝推荐类目：${target.text}`;
      updateTipStatus(root, `${tip}，可点击「确认，下一步」`);
      await sendRuntimeMessage({
        type: MESSAGE_TYPES.UPDATE_STATUS,
        status: STATUS.CATEGORY_READY_NEXT
      });
      return;
    }

    // 所有关键词都没有搜索结果。
    if (lastAutoClick) {
      await persistDisabledSelectedCategoryState(root, task, snapshot, lastAutoClick);
    } else if (lastAmbiguity) {
      await persistCategoryState(task, {
        keyword: lastAmbiguity.keyword,
        candidates: lastAmbiguity.candidates,
        status: "needs_user_category",
        failureReason: "ambiguous_official_candidates",
        candidateCount: lastAmbiguity.candidates.length
      });
      updateTipStatus(
        root,
        `淘宝官方返回 ${lastAmbiguity.candidates.length} 个类目候选，已保留搜索结果，请人工确认类目`
      );
      await sendRuntimeMessage({
        type: MESSAGE_TYPES.UPDATE_STATUS,
        status: STATUS.NEEDS_USER_CATEGORY
      });
    } else {
      await persistCategoryState(task, {
        keyword: keywords[keywords.length - 1],
        status: "no_results",
        failureReason: "all_keywords_returned_zero_results"
      });
      updateTipStatus(
        root,
        "所有关键词均未搜出淘宝推荐类目，请刷新页面或检查网络后重试"
      );
    }
    // 本分支不再调用 startNextButtonWatcher，避免回退到"等用户人工选"
  }

  async function persistDisabledSelectedCategoryState(root, task, snapshot, autoClick) {
    const { target, keyword, count } = autoClick;
    const readonlyInfo = detectTaobaoReadonlyLock();
    const isTaobaoReadonly = readonlyInfo?.btnReadonly === true;

    await persistCategoryState(task, {
      keyword,
      status: isTaobaoReadonly ? "taobao_readonly" : "auto_selected_button_disabled",
      selectedText: target.text,
      selectedId: target.categoryId || "",
      candidateCount: count,
      selectedRank: 1,
      autoSelected: true,
      failureReason: isTaobaoReadonly
        ? "taobao_btn_readonly_account_no_qualification"
        : "next_button_disabled_after_auto_select",
      taobaoFormValue: readonlyInfo?.formValue || null
    });
    saveCategoryMapping(snapshot, {
      keyword,
      targetCategoryText: target.text,
      targetLeafName: target.leafName,
      targetCategoryId: target.categoryId,
      confidence: 70
    }).catch(() => {});

    const stateBrand = readonlyInfo?.formValue?.selectProp
      ? Object.values(readonlyInfo.formValue.selectProp)
          .map((v) => v?.text)
          .filter(Boolean)
          .join(" / ")
      : "";
    const brand = stateBrand;
    const brandSuffix = brand ? `、品牌「${brand}」` : "";
    const reasonTip = isTaobaoReadonly
      ? "淘宝返回当前账号/类目资质锁定"
      : "页面仍有必填项或校验未通过";
    updateTipStatus(
      root,
      `已自动选定类目「${target.text}」${brandSuffix}，${reasonTip}，` +
      `「确认，下一步」暂不可点击。请检查品牌/型号后再点。`
    );
  }

  /**
   * 对齐口袋参谋 category.htm 初始化动作：
   *   1. 若淘宝展示“选择类目发品/搜索发品”入口，先切到搜索发品面板
   *   2. 若页面出现 AI 类目引导块，点击按钮进入真正的类目搜索区域
   *   3. 等待类目搜索 input/button 挂载完成后再开始写值
   */
  async function prepareTaobaoCategorySearchSurface(root) {
    try {
      await switchToSearchPublishTab();
      await dismissCategoryBootstrap();
      const ready = await waitForCondition(
        () => findCategorySearchInput() && findCategorySearchButton(),
        { timeout: 10000, interval: 250 }
      );
      if (!ready) {
        updateTipStatus(root, "淘宝类目搜索区尚未加载完成，正在继续尝试写入关键词");
      }
    } catch (error) {
      updateTipStatus(root, `类目搜索区初始化异常：${error?.message || "继续尝试"}`);
    }
  }

  async function switchToSearchPublishTab() {
    const activeText = (
      document.querySelector(".sell-component-ai-category-tab .active-style div")
        ?.innerText || ""
    ).trim();
    if (activeText && /搜索发品|选择类目发品/.test(activeText)) return;

    const tabTitles = Array.from(
      document.querySelectorAll(
        [
          ".sell-component-ai-category-tab .default-style div",
          ".business-info-tab-item-title",
          "[role='tab']",
          "button",
          "span",
          "div"
        ].join(", ")
      )
    );
    const tab = tabTitles.find((node) => {
      if (node.children.length > 0 && !node.getAttribute("role")) return false;
      const text = (node.innerText || node.textContent || "").trim();
      return text === "搜索发品" || text === "选择类目发品";
    });
    if (tab) {
      clickWithReactFallback(tab.closest("[role='tab'], .business-info-tab-item") || tab);
      await new Promise((r) => window.setTimeout(r, 500));
    }
  }

  async function dismissCategoryBootstrap() {
    const bootstrap = document.querySelector(
      ".sell-component-ai-category-bootstrap, .sell-component-ai-category-bootstrap-block"
    );
    if (!bootstrap) return;
    const button = bootstrap.querySelector("button, [role='button']");
    if (button) {
      clickWithReactFallback(button);
      await new Promise((r) => window.setTimeout(r, 1000));
    }
  }

  /**
   * 组装类目搜索关键词序列（Round 4 按口袋参谋实测对齐）。
   *
   * 口袋参谋在 category.htm 填的搜索词是 **leafName "天窗及配件"**，
   * 不是整标题。口袋参谋搜出唯一匹配 → 自动选定 → 品牌/型号另外填。
   *
   * 优先级对齐口袋参谋类目页实际填充：
   *   1. 搬家配置 category_type=2 时的 category_custom_name
   *   2. 源页面采集到的类目名 / 叶子类目名
   *
   * 最后使用完整商品标题触发淘宝官方类目推荐，不使用硬编码标题词典。
   *
   * @param {{sourceCategoryLeafName?: string, sourceCategoryName?: string}} cat snapshot.category
   * @param {{title?: string, categoryName?: string}} basic snapshot.basic
   * @returns {string[]} 去重后的关键词数组
   */
  function buildPrimaryKeywords(cat, basic, task = null, snapshot = null) {
    const config = getMoveConfig(task);
    return CategoryMatching.buildCategorySearchKeywords({
      categoryType: config.category_type,
      customName: coerceText(config.category_custom_name),
      sourceCategoryLeafName: cat?.sourceCategoryLeafName,
      sourceCategoryPathText: cat?.sourceCategoryPathText,
      sourceCategoryPath: cat?.sourceCategoryPath,
      sourceCategoryName: cat?.sourceCategoryName,
      basicCategoryName: basic?.categoryName,
      parameters: snapshot?.parameters || task?.productSnapshot?.parameters || task?.productData?.parameters || {},
      title: basic?.title
    });
  }

  function extractLeafCategoryName(value) {
    const text = coerceText(value);
    if (!text) return "";
    const parts = text
      .replace(/[＞>》→]/g, "/")
      .split(/[\/\-－—–|｜]/)
      .map((part) => part.trim())
      .filter(Boolean);
    return parts.length ? parts[parts.length - 1] : text;
  }

  /** 关键词预览（长串截断 + 省略号），仅用于 UI 提示。 */
  function shortPreview(text) {
    const s = String(text || "");
    return s.length > 30 ? `${s.slice(0, 30)}...` : s;
  }

  /**
   * 探测淘宝服务端是否通过 config.btnReadonly 锁住「确认，下一步」按钮。
   *
   * 实测：当类目和品牌都已通过 React onClick 写入 formValue 后，按钮仍 disabled，
   * 是因为 GeneralCategory 组件树中 Footer 组件的 props.state.config.btnReadonly = true
   * 这个值由 GeneralCategory 初始化时的 dataSource（mtop 接口）返回，通常对应
   * "当前账号无该类目发布资质"。代码无法绕过，只能识别并提示用户。
   *
   * @returns {{btnReadonly: boolean, formValue: object|null}|null}
   */
  function detectTaobaoReadonlyLock() {
    const btn = Array.from(document.querySelectorAll("button")).find((n) =>
      /确认.{0,2}下一步/.test((n.innerText || n.textContent || "").replace(/\s+/g, ""))
    );
    if (!btn) return null;
    const fiberKey = Object.keys(btn).find((k) => k.startsWith("__reactFiber$"));
    if (!fiberKey) return null;
    let fiber = btn[fiberKey];
    for (let i = 0; i < 16 && fiber; i += 1) {
      const props = fiber.memoizedProps;
      if (props && props.state && props.state.config) {
        return {
          btnReadonly: props.state.config.btnReadonly === true,
          formValue: props.state.formValue || null
        };
      }
      fiber = fiber.return;
    }
    return null;
  }

  function readSelectedCategoryId() {
    const formValue = detectTaobaoReadonlyLock()?.formValue;
    const selected = formValue?.categorySelect || formValue?.category || formValue?.selectedCategory;
    return String(selected?.submitId || selected?.id || selected?.categoryId || "").trim();
  }

  function findOpenSelectOverlay() {
    const overlays = Array.from(
      document.querySelectorAll(
        [
          ".next-overlay-wrapper.opened",
          ".next-overlay-wrapper",
          ".sell-o-select-popup-overlay",
          ".sell-o-select-options",
          ".next-menu",
          "[role='listbox']"
        ].join(",")
      )
    );
    return overlays.find((overlay) =>
      isVisibleNode(overlay) &&
      overlay.querySelector("div.options-item, .next-menu-item, [role='option']")
    ) || null;
  }

  /**
   * 类目选中后的属性回填。
   *
   * 口袋参谋会扫描 `.sell-catProp-item-common`，按采集到的 base_attr /
   * parameters 给“品牌、型号、类目属性”等字段写值。品牌找不到精确候选时
   * 只回退“无品牌”，不会误选任意品牌首项。
   */
  async function fillCategoryAttributesFromSnapshot(snapshot, task) {
    const attrMap = buildCategoryAttributeMap(snapshot, task);
    const moveConfig = getMoveConfig(task);
    const initialItems = await waitForCondition(
      () => {
        const list = collectCategoryAttributeItems();
        return list.length ? list : null;
      },
      { timeout: 8000, interval: 250 }
    );
    if (!initialItems || !initialItems.length) {
      return { filledCount: 0, skippedCount: 0, reason: "no_catprop_items", diagnostics: [] };
    }

    window.__phCatPropSelectionAttempts = [];
    let filledCount = 0;
    let previousItemCount = 0;
    let idlePasses = 0;
    for (let passIndex = 0; passIndex < 8; passIndex += 1) {
      const items = collectCategoryAttributeItems();
      let progressCount = 0;
      for (const prop of items) {
        const filled = await fillCategoryAttributeItem(prop, attrMap, moveConfig);
        if (filled) {
          filledCount += 1;
          progressCount += 1;
        }
      }

      idlePasses = progressCount > 0 || items.length > previousItemCount
        ? 0
        : idlePasses + 1;
      const shouldContinue = CategoryMatching?.shouldContinueAttributePasses({
        passIndex,
        itemCount: items.length,
        previousItemCount,
        progressCount,
        idlePasses
      });
      previousItemCount = items.length;
      if (!shouldContinue) break;
      await new Promise((r) => window.setTimeout(r, 500));
    }

    const skippedCount = collectCategoryAttributeItems()
      .filter((prop) => !readCurrentCatPropValue(prop.root))
      .length;
    return {
      filledCount,
      skippedCount,
      diagnostics: Array.isArray(window.__phCatPropSelectionAttempts)
        ? window.__phCatPropSelectionAttempts.slice(-30)
        : []
    };
  }

  async function fillCategoryAttributeItem(prop, attrMap, moveConfig) {
      const item = prop.root;
      const labelText = prop.labelText;
      if (!labelText || readCurrentCatPropValue(item)) return false;

      const required = prop.required;
      const isBrand = labelText === "品牌" || labelText.includes("品牌");
      const value = isBrand
        ? resolveBrandValue(attrMap.get(labelText), moveConfig)
        : attrMap.get(labelText) || "";
      const selectTrigger = prop.selectTrigger;
      const input = prop.input;

      if (input && value && CategoryMatching?.isEditableAttributeInput(input)) {
        input.scrollIntoView({ block: "center", inline: "nearest" });
        await new Promise((r) => window.setTimeout(r, 80));
        setCatPropSearchText(input, value);
        try { input.blur(); } catch (_) { /* ignore */ }
        const written = await waitForCondition(
          () => String(input.value || "").trim() === String(value).trim(),
          { timeout: 1500, interval: 100 }
        );
        return !!written;
      }

      if (selectTrigger) {
        const candidates = buildCatPropCandidates(labelText, value, required, moveConfig);
        return selectCategoryAttributeOption(selectTrigger, candidates, required, labelText);
      }

      if (input && value) {
        input.scrollIntoView({ block: "center", inline: "nearest" });
        await new Promise((r) => window.setTimeout(r, 80));
        setCatPropSearchText(input, value);
        try { input.blur(); } catch (_) { /* ignore */ }
        return true;
      }
      return false;
  }

  function collectCategoryAttributeItems() {
    const out = [];
    const seen = new Set();
    const add = (root, labelNode) => {
      if (!root || seen.has(root) || !isVisibleNode(root)) return;
      const labelText = normalizeAttributeLabel(labelNode?.textContent || "");
      if (!labelText || labelText.length > 20) return;
      const selectTrigger = findCatPropSelectTrigger(root);
      const input = findCatPropInput(root);
      if (!selectTrigger && !input) return;
      seen.add(root);
      out.push({
        root,
        labelText,
        required: isCatPropRequired(root, labelNode),
        selectTrigger,
        input
      });
    };

    document.querySelectorAll(".sell-catProp-item-common").forEach((root) => {
      add(root, root.querySelector("label.label, label, .label, [class*='label'], [class*='Label']"));
    });

    const labelNodes = Array.from(
      document.querySelectorAll("label, .label, [class*='label'], [class*='Label'], span, div")
    ).filter((node) => {
      if (!isVisibleNode(node)) return false;
      const text = normalizeAttributeLabel(node.textContent || "");
      return text && text.length <= 20 && (text === "品牌" || text === "型号" || text.includes("品牌"));
    });

    for (const labelNode of labelNodes) {
      const root = findCatPropRootFromLabel(labelNode);
      if (root) add(root, labelNode);
    }
    return out;
  }

  function findCatPropRootFromLabel(labelNode) {
    let node = labelNode;
    for (let depth = 0; depth < 8 && node && node !== document.body; depth += 1) {
      if (findCatPropSelectTrigger(node) || findCatPropInput(node)) return node;
      node = node.parentElement;
    }
    return null;
  }

  function findCatPropSelectTrigger(root) {
    return root.querySelector(
      [
        ".next-select-single",
        ".next-select.next-select-trigger",
        ".sell-catProp-item-select",
        "[role='combobox']",
        "[aria-haspopup='listbox']",
        "[class*='select'][class*='trigger']",
        "[class*='Select'][class*='trigger']"
      ].join(",")
    );
  }

  function findCatPropInput(root) {
    return root.querySelector(".sell-catProp-item-input input, input[role='combobox'], input");
  }

  function isCatPropRequired(root, labelNode) {
    return !!(
      labelNode?.classList?.contains("required") ||
      root.querySelector(".required") ||
      /^\s*[*＊]/.test(labelNode?.textContent || "") ||
      /^\s*[*＊]/.test(root.innerText || "")
    );
  }

  function buildCategoryAttributeMap(snapshot, task) {
    const basic = snapshot?.basic || {};
    const meta = snapshot?.meta || {};
    const raw = {
      ...(snapshot?.parameters || {}),
      ...(snapshot?.base_attr || {}),
      ...(snapshot?.baseAttr || {}),
      ...(snapshot?.attributes || {})
    };
    const keyProps = task?.keyProps || {};
    raw.品牌 ||= keyProps.brand ||
      keyProps["品牌"] ||
      keyProps["p-20000"]?.text ||
      basic.brand ||
      (meta.brandCandidates || [])[0] ||
      "";
    raw.型号 ||= keyProps.model ||
      keyProps["型号"] ||
      keyProps["p-20000~1"] ||
      basic.model ||
      (meta.modelCandidates || [])[0] ||
      "";

    const map = new Map();
    for (const [key, value] of Object.entries(raw)) {
      const label = normalizeAttributeLabel(key);
      const text = coerceText(value);
      if (label && text) map.set(label, text);
    }
    return map;
  }

  function getMoveConfig(task) {
    return task?.moveConfigPayload || task?.movingConfig || task?.config || {};
  }

  function resolveBrandValue(userProvided, config) {
    const type = Number(config?.brand_type || 1);
    if (type === 2) return "无品牌";
    if (type === 3) return "OTHER";
    if (type === 4) {
      const custom = coerceText(config?.brand_custom_name);
      return custom ? `${custom},无品牌` : "无品牌";
    }
    return coerceText(userProvided);
  }

  function buildCatPropCandidates(labelText, value, required, config) {
    return CategoryMatching?.buildAttributeCandidates({
      label: labelText,
      value,
      required,
      isBrand: isBrandLabel(labelText),
      brandType: config?.brand_type,
      customBrandName: config?.brand_custom_name
    }) || [];
  }

  function normalizeAttributeLabel(text) {
    return String(text || "")
      .replace(/^\s*[*＊]\s*/g, "")
      .replace(/\s+/g, "")
      .trim();
  }

  function readCurrentCatPropValue(item) {
    const value = (
      item.querySelector(".next-select-values em")?.textContent?.trim() ||
      item.querySelector(".next-select-single .next-select-inner")?.textContent?.trim() ||
      item.querySelector(".sell-catProp-item-input input")?.value?.trim() ||
      item.querySelector("input")?.value?.trim() ||
      ""
    );
    return isCatPropPlaceholder(value) ? "" : value;
  }

  function readSelectedCategoryAttributes() {
    const values = {};
    const ids = {};
    collectCategoryAttributeItems().forEach((item) => {
      const value = readCurrentCatPropValue(item.root);
      if (value) values[item.labelText] = value;
      const selectedNode = item.root.querySelector(
        "[data-value][aria-selected='true'], [data-id][aria-selected='true'], option:checked"
      );
      const selectedId =
        selectedNode?.getAttribute("data-value") ||
        selectedNode?.getAttribute("data-id") ||
        selectedNode?.value ||
        item.selectTrigger?.getAttribute("data-value") ||
        "";
      if (selectedId) ids[item.labelText] = String(selectedId);
    });
    return { values, ids };
  }

  function isCatPropPlaceholder(value) {
    const text = normalizeAttributeLabel(value);
    return !text || ["请选择", "名称/拼音首字母", "请输入", "待选择"].some((item) => text.includes(item));
  }

  function setCatPropSearchText(input, value) {
    if (!input) return false;
    const text = coerceText(value);
    input.focus();
    try {
      document.execCommand("selectAll", false, null);
      const inserted = document.execCommand("insertText", false, text);
      if (inserted && String(input.value || "").trim() === text) {
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
      }
    } catch (_) {
      /* execCommand can be blocked outside focused editable fields; fallback below. */
    }
    return setReactInputValue(input, text);
  }

  async function selectCategoryAttributeOption(trigger, candidates, required, labelText = "") {
    trigger.scrollIntoView({ block: "center", inline: "nearest" });
    await new Promise((r) => window.setTimeout(r, 80));
    clickWithReactFallback(trigger);
    await new Promise((r) => window.setTimeout(r, 300));

    let overlay = await waitForCondition(() => findOpenSelectOverlay(), {
      timeout: 2500,
      interval: 200
    });
    if (!overlay) return false;

    const isBrand = isBrandLabel(labelText);
    let filterInput = overlay.querySelector("input");
    const optionSelector = [
      "div.options-content div.options-item",
      "div.options-item",
      ".next-menu-item",
      "[role='option']"
    ].join(",");
    for (const candidate of (Array.isArray(candidates) ? candidates : []).filter(Boolean)) {
      const fallbackBrand = isBrand && isNoBrandCandidateText(candidate);
      if (filterInput && candidate) {
        setCatPropSearchText(filterInput, candidate);
        await waitForCondition(
          () => String(filterInput.value || "").trim() === String(candidate).trim(),
          { timeout: 600, interval: 80 }
        );
        await new Promise((r) => window.setTimeout(r, fallbackBrand ? 350 : 650));
      }

      let lastOptions = [];
      const matched = await waitForCondition(() => {
        overlay = findOpenSelectOverlay() || overlay;
        filterInput = overlay?.querySelector("input") || filterInput;
        const list = overlay
          ? Array.from(overlay.querySelectorAll(optionSelector)).filter((el) => isVisibleNode(el))
          : [];
        if (list.length) lastOptions = list;
        return findOptionByText(list, candidate);
      }, {
        timeout: isBrand && !fallbackBrand ? 4200 : 1800,
        interval: 180
      });

      recordCatPropSelectionAttempt({
        label: labelText,
        candidate,
        fallbackBrand,
        matched: !!matched,
        optionCount: lastOptions.length,
        sampleOptions: lastOptions.slice(0, 5).map(readOptionText).filter(Boolean)
      });

      if (matched) {
        clickWithReactFallback(matched);
        await new Promise((r) => window.setTimeout(r, 200));
        return true;
      }
    }

    clickWithReactFallback(trigger);
    return false;
  }

  function isNoBrandCandidateText(value) {
    return CategoryMatching?.isNoBrandCandidate?.(value) || /^(无品牌|无品牌\/无注册商标|无注册商标)$/.test(normalizeAttributeLabel(value));
  }

  function readOptionText(option) {
    return normalizeAttributeLabel(option?.innerText || option?.textContent || "");
  }

  function recordCatPropSelectionAttempt(entry) {
    const log = Array.isArray(window.__phCatPropSelectionAttempts)
      ? window.__phCatPropSelectionAttempts
      : [];
    log.push({ ...entry, at: Date.now() });
    window.__phCatPropSelectionAttempts = log.slice(-80);
  }

  function isBrandLabel(labelText) {
    return labelText === "品牌" || String(labelText || "").includes("品牌");
  }

  function readCurrentSelectedCategoryText() {
    const nodes = Array.from(
      document.querySelectorAll(
        [
          ".sell-component-general-category-result-cate-path",
          ".sell-component-general-category-current",
          ".category-selected",
          ".selected-category",
          "[class*='selected'][class*='category']",
          "[class*='Category'][class*='selected']"
        ].join(",")
      )
    );
    for (const node of nodes) {
      const text = coerceText(node.innerText || node.textContent);
      if (text && /[>＞/]/.test(text)) return text;
    }
    const bodyText = document.body?.innerText || "";
    const line = bodyText
      .split(/\n+/)
      .map((item) => item.trim())
      .find((item) => /^类目[:：]/.test(item) && /[>＞/]/.test(item));
    return line ? line.replace(/^类目[:：]\s*/, "") : "";
  }

  function findOptionByText(options, text) {
    const wanted = normalizeAttributeLabel(text);
    if (!wanted) return null;
    return options.find((el) => {
      const current = normalizeAttributeLabel(el.innerText || el.textContent || "");
      return current === wanted;
    }) || options.find((el) => {
      const current = normalizeAttributeLabel(el.innerText || el.textContent || "");
      return current && (current.includes(wanted) || wanted.includes(current));
    });
  }

  /**
   * 把类目关键词稳定地填进搜索框 + 触发淘宝原生搜索流程：
   *   - setFieldValue 写入并触发 input/change
   *   - dispatchKeyboard 派发 Enter 键
   *   - 点击搜索框附近的"搜索"按钮兜底
   *   - 校验 input.value === keyword，否则视为失败
   * @returns {Promise<boolean>} 是否成功写入
   */
  async function fillCategoryKeyword(root, keyword, options = {}) {
    const silent = options.silent === true;
    if (!keyword) {
      if (!silent) showToast(root, "源商品没有识别到类目关键词，请人工输入");
      return false;
    }

    let input;
    try {
      input = await waitForElement(() => findCategorySearchInput(), { timeout: 8000 });
    } catch (error) {
      if (!silent) showToast(root, `未找到类目搜索框：${error?.message || "页面尚未加载"}`);
      return false;
    }

    const written = typeof setReactInputValue === "function"
      ? setReactInputValue(input, keyword)
      : setFieldValue(input, keyword);
    // 触发 compositionend + Enter，淘宝类目搜索框在原生输入法事件后才认为输入结束
    try {
      input.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: keyword }));
    } catch (_) {
      /* CompositionEvent 在极旧浏览器可能缺失，忽略 */
    }
    dispatchKeyboard(input, "Enter");
    input.dispatchEvent(new FocusEvent("blur", { bubbles: true }));

    // 校验值真的被写入了（淘宝偶尔会拦截 setter）
    if (!written || String(input.value || "").trim() !== keyword) {
      if (!silent) showToast(root, "类目搜索框拒绝写入，请人工输入");
      return false;
    }

    // 兜底点击附近的"搜索"按钮（限定输入框祖先 6 层内，避免命中淘宝顶栏全局搜索）
    const searchButton = findNearbySearchButton(input) || findCategorySearchButton();
    if (searchButton) dispatchRealClick(searchButton);

    return true;
  }

  /** 找到类目搜索框：按 placeholder 优先，再退到 aria-label 包含"类目/产品名称/条码" */
  function findCategorySearchInput() {
    const nodes = Array.from(document.querySelectorAll("input, textarea"));
    return (
      document.querySelector(".general-category-searchwrap-header .header-search input") ||
      document.querySelector("div.category-container input") ||
      nodes.find((node) =>
        (node.getAttribute("placeholder") || "").includes(CATEGORY_SEARCH_PLACEHOLDER)
      ) ||
      nodes.find((node) => {
        const placeholder = node.getAttribute("placeholder") || "";
        return /产品名称|类目关键词|关键词搜索商品类目/.test(placeholder);
      }) ||
      nodes.find((node) => {
        const aria = node.getAttribute("aria-label") || "";
        return /类目|产品名称|条码/.test(aria);
      }) ||
      null
    );
  }

  function findCategorySearchButton() {
    return (
      document.querySelector("div.category-container button") ||
      document.querySelector(".general-category-searchwrap-header .header-search button") ||
      null
    );
  }

  /**
   * 从类目搜索输入框向上回溯 6 层祖先，在每层中查找文本为"搜索"的 button/a，
   * 命中即返回，避免命中淘宝顶栏的全局搜索（淘宝顶栏的搜索点击会跳到搜索结果页）。
   */
  function findNearbySearchButton(input) {
    if (!input) return null;
    let node = input.parentElement;
    for (let depth = 0; depth < 6 && node; depth += 1) {
      const candidates = Array.from(
        node.querySelectorAll("button, a, [role='button']")
      );
      const hit = candidates.find((b) => {
        const text = (b.innerText || b.textContent || "").trim();
        return text === "搜索";
      });
      if (hit) return hit;
      node = node.parentElement;
    }
    return null;
  }

  /** 判断淘宝原生「确认，下一步」按钮当前是否可点击；可点击返回按钮节点，否则返回 null */
  function isNextButtonEnabled() {
    const button = findNextStepButton();
    if (!button) return null;
    if (button.disabled === true) return null;
    if (button.getAttribute("aria-disabled") === "true") return null;
    if ((button.className || "").includes("disabled")) return null;
    try {
      const style = window.getComputedStyle(button);
      if (style.pointerEvents === "none") return null;
    } catch (_) {
      /* getComputedStyle 在脚本注入早期可能抛错，忽略 */
    }
    return button;
  }

  function findNextStepButton() {
    return Array.from(
      document.querySelectorAll("button, a, [role='button']")
    ).find((node) => {
      const text = (node.innerText || node.textContent || "").replace(/\s+/g, "");
      return /确认.{0,2}下一步/.test(text);
    });
  }

  /**
   * 后台轮询「确认，下一步」按钮：用户人工选完类目后按钮会从 disabled 变为可点击，
   * 命中后：
   *   1. task.category.status 升级到 ready_next
   *   2. 提示用户可以点击下一步
   *   3. 保存历史映射（snapshot.category.* → 用户选定的类目路径）供下次复用
   * 单页只绑一次，60s 后自动停止避免占用 CPU。
   */
  function startNextButtonWatcher(task) {
    if (document.__phNextButtonWatcher) return;
    document.__phNextButtonWatcher = true;
    const timer = window.setInterval(async () => {
      if (!isNextButtonEnabled()) return;
      window.clearInterval(timer);
      document.__phNextButtonWatcher = false;
      const root = document.getElementById(PANEL_ROOT_ID);
      const selectedText = readSelectedCategoryText();
      const selectedId = readSelectedCategoryId();
      const selectedAttributes = readSelectedCategoryAttributes();
      const leafName = selectedText
        ? selectedText.split(/[>>/》→]/).map((s) => s.trim()).filter(Boolean).pop() || ""
        : "";
      updateTipStatus(root, "检测到类目已选定，可点击「确认，下一步」");
      await persistCategoryState(task, {
        status: "ready_next",
        selectedText: selectedText || "（用户手动选择）",
        selectedId,
        selectedAttributes: selectedAttributes.values,
        selectedAttributeIds: selectedAttributes.ids,
        brandOptionId: selectedAttributes.ids.品牌 || "",
        userConfirmed: true
      });
      // 保存映射 —— 用户人工确认的映射置信度 100
      await saveCategoryMapping(task?.productSnapshot || {}, {
        keyword: task?.category?.keyword || "",
        targetCategoryText: selectedText || "",
        targetLeafName: leafName,
        confidence: 100
      });
      await sendRuntimeMessage({
        type: MESSAGE_TYPES.UPDATE_STATUS,
        status: STATUS.CATEGORY_READY_NEXT
      });
    }, 800);
    window.setTimeout(() => {
      window.clearInterval(timer);
      document.__phNextButtonWatcher = false;
    }, 60000);
  }

  /** 尝试从类目页 DOM 上读取已选中的类目路径文本（"已选类目: xxx > yyy"等） */
  function readSelectedCategoryText() {
    const candidates = Array.from(document.querySelectorAll("span, div"))
      .filter((el) => el.children.length === 0)
      .map((el) => (el.textContent || "").trim())
      .filter((text) => /^已选|类目路径|当前类目/.test(text));
    return candidates[0] || "";
  }

  /**
   * 把类目阶段的中间状态写入 moveTask.category 并持久化到 chrome.storage.local。
   * 用 patch 模式，每次只覆盖传入的字段，其它字段保持不动。
   */
  async function persistCategoryState(task, patch) {
    if (!task) return;
    const next = {
      ...task,
      category: { ...(task.category || {}), ...patch, updatedAt: Date.now() }
    };
    // 同步更新外层引用，方便 bindNextStepWatcher 看到最新 category
    task.category = next.category;
    await writeStorage({ phMoveTask: next });
  }

  function updateTipStatus(root, text) {
    if (!root) return;
    const tipText = root.querySelector(".phc-tip-text");
    if (tipText) tipText.textContent = text;
  }

  // ============ 确认下一步监听 ============

  /**
   * 监听淘宝原生的"确认，下一步"按钮。
   * 一旦用户点击：
   *   1. 任务状态推进到 STATUS.OPENING_PUBLISH_PAGE
   *   2. 同步存到 storage 供后续问题（发布页/草稿页）继续读取
   * 用 capture 阶段抓取点击，使 background 状态先更新再让淘宝跳转。
   */
  function bindNextStepWatcher(task) {
    if (document.__phNextStepBound) return;
    document.__phNextStepBound = true;

    document.addEventListener(
      "click",
      async (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const button = target.closest("button, a, [role='button']");
        if (!button) return;
        const text = (button.innerText || button.textContent || "").replace(/\s+/g, "");
        if (!/确认.{0,2}下一步|下一步/.test(text)) return;

        const now = Date.now();
        const selectedAttributes = readSelectedCategoryAttributes();
        const finalCategory = {
          ...(task.category || {}),
          status: "next_step_clicked",
          selectedText:
            (task.category && task.category.selectedText) ||
            readSelectedCategoryText() ||
            "",
          selectedId: readSelectedCategoryId() || task.category?.selectedId || "",
          selectedAttributes: selectedAttributes.values,
          selectedAttributeIds: selectedAttributes.ids,
          brandOptionId: selectedAttributes.ids.品牌 || task.category?.brandOptionId || "",
          updatedAt: now
        };
        await writeStorage({
          phMoveTask: {
            ...task,
            category: finalCategory,
            status: STATUS.OPENING_PUBLISH_PAGE,
            updatedAt: now
          },
          phMoveTaskRuntime: { status: "next_step_clicked", updatedAt: now }
        });
        await sendRuntimeMessage({
          type: MESSAGE_TYPES.UPDATE_STATUS,
          status: STATUS.OPENING_PUBLISH_PAGE
        });
      },
      true
    );
  }

  // ============ 类目需手动确认提示 ============

  async function maybeShowConfirmHint(root, runtime) {
    const { [REMIND_KEY]: skipUntil } = await readStorage([REMIND_KEY]);
    if (typeof skipUntil === "number" && skipUntil > Date.now()) return;
    if (runtime?.status === "category_filled") return;

    const overlay = document.createElement("div");
    overlay.className = "phc-confirm-overlay";
    overlay.innerHTML = `
      <div class="phc-confirm-dialog" role="dialog" aria-modal="true" aria-label="类目需手动确认">
        <div class="phc-confirm-header">
          <span class="phc-confirm-icon">!</span>
          <strong>类目需手动确认</strong>
        </div>
        <div class="phc-confirm-body">
          <p>检测到「商品类目」在该平台无法完全匹配类目...</p>
          <p>为保证商品质量，请手动确认类目并点击 "下一步" 按钮。</p>
        </div>
        <div class="phc-confirm-actions">
          <button type="button" class="phc-btn phc-confirm-skip">今日不再提醒</button>
          <button type="button" class="phc-btn phc-btn-primary phc-confirm-ok">确定</button>
        </div>
      </div>
    `;

    overlay.querySelector(".phc-confirm-skip").addEventListener("click", async () => {
      const tomorrow = new Date();
      tomorrow.setHours(23, 59, 59, 999);
      await writeStorage({ [REMIND_KEY]: tomorrow.getTime() });
      overlay.remove();
    });
    overlay.querySelector(".phc-confirm-ok").addEventListener("click", () => overlay.remove());

    document.documentElement.appendChild(overlay);
  }

  // ============ Toast ============

  function showToast(root, text, ms = 1800) {
    if (!root) return;
    const toast = root.querySelector(".phc-toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-visible");
    window.clearTimeout(toast.__timer);
    toast.__timer = window.setTimeout(() => toast.classList.remove("is-visible"), ms);
  }

  // ============ 暴露入口 ============

  window.__PH.mountCategoryInfoPanel = mountCategoryInfoPanel;
})();







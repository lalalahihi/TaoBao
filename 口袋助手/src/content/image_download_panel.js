/**
 * 口袋助手 - 商品图片下载弹窗
 *
 * 入口：window.__PH.openImageDownloadPanel(snapshot?)
 *   - 若不传 snapshot，则内部调用 collectProductSnapshot() 现采集
 *   - 复用「搬去淘宝」同一份 ProductSnapshot，保证两侧数量与 URL 完全一致
 *
 * UI 还原参考图 3：商品主图视频下载弹窗
 *   顶部：标题 + 联系客服 + 关闭
 *   账户信息条：今日剩余次数 / 已使用次数 / 联系客服 / 前往充值 / 刷新
 *   提醒条
 *   左侧：商品主图缩略图
 *   中间：标题 / 价格 / 店铺 / 平台
 *   底部统计卡片：主图 / 视频 / 详情图 / SKU 图
 *   右侧：下载选项 + 下载配置（单/多文件夹、图片 MD5 加密）
 *   底部：取消 / 开始下载
 */
(function () {
  if (!window.__PH) return;
  if (window.__PH.openImageDownloadPanel) return;

  const {
    escapeHtml,
    MESSAGE_TYPES,
    sendRuntimeMessage,
    truncateByWeightedLength,
    sanitizeFilePathSegment,
    inferExtensionFromUrl,
    hashStringToHex,
    dedupeFilePaths
  } = window.__PH;

  const PANEL_ID = "ph-image-download-modal";

  // ============ 主入口 ============

  /**
   * 打开下载弹窗。
   * @param {object} [snapshot] 已有的 ProductSnapshot；不传则自行采集
   */
  async function openImageDownloadPanel(snapshot) {
    closePanel();
    const root = ensureContainer();
    const loading = renderLoading(root);

    let working = snapshot;
    if (!working) {
      try {
        working = await window.__PH.collectProductSnapshot();
      } catch (error) {
        loading.remove();
        renderError(root, error?.message || "采集失败，请稍后再试");
        return;
      }
    }

    loading.remove();
    renderDownloadModal(root, working);
  }

  // ============ 容器与公共行为 ============

  function ensureContainer() {
    let container = document.getElementById(PANEL_ID);
    if (container) return container;
    container = document.createElement("div");
    container.id = PANEL_ID;
    document.documentElement.appendChild(container);
    return container;
  }

  function closePanel() {
    const existing = document.getElementById(PANEL_ID);
    if (existing) existing.remove();
  }

  function renderLoading(root) {
    const wrap = document.createElement("div");
    wrap.className = "phd-backdrop";
    wrap.innerHTML = `
      <section class="phd-modal phd-modal-loading" role="dialog" aria-modal="true" aria-label="正在采集商品图片数据">
        <div class="phd-loading-spinner" aria-hidden="true"></div>
        <p>正在采集商品图片数据...</p>
      </section>
    `;
    root.appendChild(wrap);
    return wrap;
  }

  function renderError(root, message) {
    const wrap = document.createElement("div");
    wrap.className = "phd-backdrop";
    wrap.innerHTML = `
      <section class="phd-modal phd-modal-error" role="alertdialog" aria-modal="true" aria-label="采集失败">
        <header class="phd-modal-header">
          <strong>采集失败</strong>
          <button type="button" class="phd-icon-btn phd-close" title="关闭">×</button>
        </header>
        <div class="phd-error-body">
          <p>${escapeHtml(message)}</p>
        </div>
        <footer class="phd-modal-actions">
          <button type="button" class="phd-secondary phd-retry">重新采集</button>
          <button type="button" class="phd-primary phd-close">关闭</button>
        </footer>
      </section>
    `;
    wrap.querySelectorAll(".phd-close").forEach((btn) =>
      btn.addEventListener("click", () => closePanel())
    );
    wrap.querySelector(".phd-retry").addEventListener("click", () => openImageDownloadPanel());
    root.appendChild(wrap);
  }

  // ============ 下载弹窗 ============

  /**
   * 从 snapshot 派生用于下载弹窗的视图数据。
   * 数据完全来自 ProductSnapshot，不再二次采集 DOM。
   */
  function deriveDownloadView(snapshot) {
    const media = snapshot.media || {};
    const basic = snapshot.basic || {};
    const source = snapshot.source || {};

    const mainImages = Array.isArray(media.pcMainImages) ? media.pcMainImages : [];
    const videoUrl = media.video || "";
    const videos = videoUrl ? [videoUrl] : [];
    const detailImages = Array.isArray(media.detailImages) ? media.detailImages : [];

    const skuMap = media.skuImageMap && typeof media.skuImageMap === "object" ? media.skuImageMap : {};
    const skuEntries = Object.keys(skuMap)
      .map((name) => ({ skuName: name, url: skuMap[name] }))
      .filter((entry) => entry.url);

    // 兜底：旧 snapshot 可能没有 skuImageMap，但 skuImages 数组里仍有内容
    if (skuEntries.length === 0 && Array.isArray(media.skuImages)) {
      media.skuImages.forEach((url, idx) => {
        if (!url) return;
        skuEntries.push({ skuName: `SKU${idx + 1}`, url });
      });
    }

    const platformLabel = source.platform === "tmall" ? "天猫" : "淘宝";

    // 店铺名有时携带评分等附加文本（淘宝 anchor 的 innerText 全量），
    // 这里只取第一行的店铺主名展示，避免把"4.6 90天新增..."这种琐碎信息塞进弹窗
    const shopNameRaw = String(basic.shopName || "").split(/[\n\r]+/)[0].trim();

    return {
      title: basic.title || "未识别商品标题",
      price: basic.priceText || "",
      shopName: shopNameRaw,
      platform: platformLabel,
      itemId: source.itemId || "",
      sourceUrl: source.url || location.href,
      mainImages,
      videos,
      detailImages,
      skuEntries
    };
  }

  function renderDownloadModal(root, snapshot) {
    const view = deriveDownloadView(snapshot);
    const wrap = document.createElement("div");
    wrap.className = "phd-backdrop";
    wrap.innerHTML = downloadModalHtml(view);

    root.appendChild(wrap);
    bindDownloadModalEvents(wrap, root, snapshot, view);
  }

  function downloadModalHtml(view) {
    const heroImage = view.mainImages[0] || "";
    const counts = {
      main: view.mainImages.length,
      video: view.videos.length,
      detail: view.detailImages.length,
      sku: view.skuEntries.length
    };
    const titleSafe = escapeHtml(view.title);
    const titleShort = escapeHtml(truncateByWeightedLength(view.title, 60));
    const shopSafe = escapeHtml(view.shopName || "未识别店铺");
    const priceText = view.price ? `￥${escapeHtml(view.price)}` : "￥--";

    const videoDisabledAttr = counts.video === 0 ? "disabled" : "";
    const videoDisabledClass = counts.video === 0 ? "is-disabled" : "";

    return `
      <section class="phd-modal phd-download-modal" role="dialog" aria-modal="true" aria-label="商品图片下载">
        <header class="phd-modal-header">
          <div class="phd-modal-title">商品主图视频下载</div>
          <div class="phd-modal-header-tools">
            <span class="phd-brand-chip">口袋助手</span>
            <button type="button" class="phd-link-btn phd-support" title="联系客服">联系客服</button>
            <button type="button" class="phd-icon-btn phd-close" title="关闭">×</button>
          </div>
        </header>

        <div class="phd-account-bar">
          <span class="phd-account-item">今日剩余次数：<strong class="phd-account-remaining">∞</strong></span>
          <span class="phd-account-item">已使用次数：<strong class="phd-account-used">0</strong></span>
          <span class="phd-account-sep">|</span>
          <button type="button" class="phd-link-btn phd-support">联系客服</button>
          <button type="button" class="phd-link-btn phd-recharge">前往充值</button>
          <button type="button" class="phd-link-btn phd-refresh" title="重新采集">↻ 刷新</button>
        </div>

        <div class="phd-alert-bar">
          <strong>重要提醒：</strong>
          下载内容仅用于个人备份与二次设计参考，请遵守平台协议，不要用于盗图与侵权。
        </div>

        <div class="phd-body">
          <section class="phd-product-card">
            <div class="phd-product-hero">
              ${
                heroImage
                  ? `<img class="phd-product-hero-img" src="${escapeHtml(heroImage)}" alt="${titleShort}" referrerpolicy="no-referrer">`
                  : `<div class="phd-product-hero-fallback">无主图</div>`
              }
            </div>
            <div class="phd-product-info">
              <div class="phd-product-title" title="${titleSafe}">${titleShort}</div>
              <div class="phd-product-meta">
                <span class="phd-product-price">${priceText}</span>
                <span class="phd-product-shop" title="${shopSafe}">${shopSafe}</span>
                <span class="phd-product-platform">${escapeHtml(view.platform)}</span>
              </div>
              <div class="phd-stat-grid">
                ${statCard("主图", counts.main)}
                ${statCard("视频", counts.video)}
                ${statCard("详情图", counts.detail)}
                ${statCard("SKU图", counts.sku)}
              </div>
            </div>
          </section>

          <section class="phd-config-card">
            <div class="phd-config-block">
              <div class="phd-config-title">下载选项</div>
              <label class="phd-check ${counts.main === 0 ? "is-disabled" : ""}">
                <input type="checkbox" name="phd-select" value="main" ${counts.main > 0 ? "checked" : "disabled"}>
                <span>主图 (${counts.main})</span>
              </label>
              <label class="phd-check ${videoDisabledClass}">
                <input type="checkbox" name="phd-select" value="video" ${counts.video > 0 ? "checked" : ""} ${videoDisabledAttr}>
                <span>视频 (${counts.video})</span>
              </label>
              <label class="phd-check ${counts.detail === 0 ? "is-disabled" : ""}">
                <input type="checkbox" name="phd-select" value="detail" ${counts.detail > 0 ? "checked" : "disabled"}>
                <span>详情图 (${counts.detail})</span>
              </label>
              <label class="phd-check ${counts.sku === 0 ? "is-disabled" : ""}">
                <input type="checkbox" name="phd-select" value="sku" ${counts.sku > 0 ? "checked" : "disabled"}>
                <span>SKU图 (${counts.sku})</span>
              </label>
            </div>

            <div class="phd-config-block">
              <div class="phd-config-title">下载配置</div>
              <label class="phd-radio">
                <input type="radio" name="phd-folder-mode" value="multi" checked>
                <span>多文件夹</span>
              </label>
              <label class="phd-radio">
                <input type="radio" name="phd-folder-mode" value="single">
                <span>单文件夹</span>
              </label>
              <label class="phd-check">
                <input type="checkbox" name="phd-md5" value="md5">
                <span>图片MD5加密</span>
              </label>
            </div>
          </section>
        </div>

        <div class="phd-progress" hidden>
          <div class="phd-progress-bar"><div class="phd-progress-fill" style="width:0%"></div></div>
          <div class="phd-progress-text">准备下载...</div>
        </div>

        <footer class="phd-modal-actions">
          <button type="button" class="phd-secondary phd-cancel">取消</button>
          <button type="button" class="phd-primary phd-start">开始下载</button>
        </footer>
      </section>
    `;
  }

  function statCard(label, value) {
    return `
      <div class="phd-stat-card">
        <span class="phd-stat-label">${escapeHtml(label)}</span>
        <strong class="phd-stat-value">${value}</strong>
      </div>
    `;
  }

  function bindDownloadModalEvents(wrap, root, snapshot, view) {
    wrap.querySelectorAll(".phd-close, .phd-cancel").forEach((btn) =>
      btn.addEventListener("click", () => closePanel())
    );

    wrap.querySelector(".phd-refresh").addEventListener("click", async () => {
      const refreshBtn = wrap.querySelector(".phd-refresh");
      if (refreshBtn) refreshBtn.disabled = true;
      try {
        const fresh = await window.__PH.collectProductSnapshot();
        closePanel();
        const newRoot = ensureContainer();
        renderDownloadModal(newRoot, fresh);
      } catch (error) {
        showInlineMessage(wrap, `刷新失败：${error?.message || "未知错误"}`, "error");
      } finally {
        if (refreshBtn) refreshBtn.disabled = false;
      }
    });

    wrap.querySelector(".phd-support").addEventListener("click", () => {
      showInlineMessage(wrap, "客服功能待接入", "info");
    });

    const rechargeBtn = wrap.querySelector(".phd-recharge");
    if (rechargeBtn) {
      rechargeBtn.addEventListener("click", () => {
        showInlineMessage(wrap, "充值入口待接入", "info");
      });
    }

    wrap.querySelector(".phd-start").addEventListener("click", () =>
      startDownload(wrap, snapshot, view)
    );
  }

  function showInlineMessage(wrap, text, level = "info") {
    const progress = wrap.querySelector(".phd-progress");
    if (!progress) return;
    progress.hidden = false;
    progress.dataset.level = level;
    const textNode = progress.querySelector(".phd-progress-text");
    if (textNode) textNode.textContent = text;
  }

  // ============ 下载流程 ============

  /**
   * 收集复选框选中的下载类别。
   */
  function readSelectedCategories(wrap) {
    const checked = wrap.querySelectorAll('input[name="phd-select"]:checked');
    return Array.from(checked).map((node) => node.value);
  }

  function readFolderMode(wrap) {
    const radio = wrap.querySelector('input[name="phd-folder-mode"]:checked');
    return (radio && radio.value) || "multi";
  }

  function readMd5Option(wrap) {
    const check = wrap.querySelector('input[name="phd-md5"]');
    return !!(check && check.checked);
  }

  /**
   * 类别 → 中文目录名（multi 模式下作为二级目录）
   */
  const CATEGORY_FOLDER = Object.freeze({
    main: "主图",
    video: "视频",
    detail: "详情图",
    sku: "SKU图"
  });

  /**
   * 类别 → 英文文件名前缀（main_1.jpg / detail_1.jpg / video_1.mp4 / sku_<名称>.jpg）
   */
  const CATEGORY_PREFIX = Object.freeze({
    main: "main",
    video: "video",
    detail: "detail",
    sku: "sku"
  });

  // 视频空目录的占位 data URL（0 字节 text 文件，命名为 .keep）
  const EMPTY_PLACEHOLDER_DATA_URL = "data:text/plain;base64,";

  /**
   * 把视图数据 + 用户配置转为最终下载条目：
   *   每条 { url, savePath } —— savePath 为相对 Downloads 目录的路径
   *
   * 命名规则对齐口袋参谋：
   *   主图：main_1.png / main_2.jpg ...                         （不补零）
   *   视频：video_1.mp4 ...                                     （不补零）
   *   详情图：detail_1.jpg / detail_10.jpg / detail_11.png      （不补零）
   *   SKU 图：sku_<SKU 名称>.<ext>，SKU 名内 `/` 在 multi 模式下保留为真实目录层级。
   *           例如 SKU 名 `H2/H6/H7/VV6/VV7/F7拉线【改良金属】` →
   *                multi: SKU图/sku_H2/H6/H7/VV6/VV7/F7拉线【改良金属】.jpg
   *                single: sku_H2_H6_H7_VV6_VV7_F7拉线【改良金属】.jpg
   *
   * folderMode === "multi" 且视频数为 0 时，额外追加 视频/.keep 占位，保留空目录。
   */
  async function buildDownloadItems(view, categories, folderMode, useMd5) {
    const productFolder = sanitizeFilePathSegment(
      `${view.title}_${view.itemId || ""}`.replace(/_$/, ""),
      80
    );

    const items = [];

    if (categories.includes("main")) {
      for (let i = 0; i < view.mainImages.length; i += 1) {
        items.push(await buildItem({
          url: view.mainImages[i],
          category: "main",
          index: i + 1,
          productFolder,
          folderMode,
          useMd5
        }));
      }
    }

    if (categories.includes("video")) {
      for (let i = 0; i < view.videos.length; i += 1) {
        items.push(await buildItem({
          url: view.videos[i],
          category: "video",
          index: i + 1,
          productFolder,
          folderMode,
          useMd5,
          defaultExt: "mp4"
        }));
      }
    }

    if (categories.includes("detail")) {
      for (let i = 0; i < view.detailImages.length; i += 1) {
        items.push(await buildItem({
          url: view.detailImages[i],
          category: "detail",
          index: i + 1,
          productFolder,
          folderMode,
          useMd5
        }));
      }
    }

    if (categories.includes("sku")) {
      for (let i = 0; i < view.skuEntries.length; i += 1) {
        const entry = view.skuEntries[i];
        items.push(await buildItem({
          url: entry.url,
          category: "sku",
          index: i + 1,
          productFolder,
          folderMode,
          useMd5,
          skuName: entry.skuName
        }));
      }
    }

    // multi 模式下视频数为 0：仍创建"视频/"目录（用 placeholder.txt 占位）
    // Chrome downloads.download 拒绝以 `.` 开头的文件名，所以不用 .keep
    if (folderMode === "multi" && view.videos.length === 0) {
      items.push({
        url: EMPTY_PLACEHOLDER_DATA_URL,
        savePath: `${productFolder}/${CATEGORY_FOLDER.video}/placeholder.txt`,
        category: "video",
        index: 0,
        isPlaceholder: true,
        skuName: ""
      });
    }

    const paths = dedupeFilePaths(items.map((item) => item.savePath));
    return items.map((item, idx) => ({ ...item, savePath: paths[idx] }));
  }

  /**
   * 把任意 SKU 名按 `/` 切段，对每段做文件名清洗（去掉非法字符）但保留中文括号【】。
   * multi 模式下返回保留分隔符的相对路径字符串。
   * single 模式下把分隔符转回 `_`。
   */
  function buildSkuRelativePath(skuName, folderMode) {
    const segments = String(skuName || "")
      .split("/")
      .map((seg) => sanitizeFilePathSegment(seg, 60))
      .filter(Boolean);
    if (segments.length === 0) return "未命名SKU";
    if (folderMode === "multi") return segments.join("/");
    return segments.join("_");
  }

  async function buildItem(options) {
    const {
      url,
      category,
      productFolder,
      folderMode,
      useMd5,
      defaultExt = "jpg",
      index,
      skuName = ""
    } = options;

    const ext = inferExtensionFromUrl(url, defaultExt);
    const prefix = CATEGORY_PREFIX[category] || category;
    const folderName = CATEGORY_FOLDER[category] || category;

    let relativePath;
    if (category === "sku") {
      if (useMd5) {
        relativePath = `${prefix}_${await hashStringToHex(url, 32)}.${ext}`;
      } else {
        // SKU：前缀贴第一段，`/` 保留为目录分隔符（multi）/ 替换为 `_`（single）
        const skuPath = buildSkuRelativePath(skuName, folderMode);
        relativePath = `${prefix}_${skuPath}.${ext}`;
      }
    } else {
      let stem;
      if (useMd5) {
        stem = await hashStringToHex(url, 32);
      } else {
        stem = `${prefix}_${index}`;
      }
      relativePath = `${stem}.${ext}`;
    }

    const savePath = folderMode === "multi"
      ? `${productFolder}/${folderName}/${relativePath}`
      : `${productFolder}/${relativePath}`;

    return {
      url,
      savePath,
      category,
      index,
      skuName
    };
  }

  async function startDownload(wrap, snapshot, view) {
    const categories = readSelectedCategories(wrap);
    if (categories.length === 0) {
      showInlineMessage(wrap, "请至少选择一个下载类别", "error");
      return;
    }

    const folderMode = readFolderMode(wrap);
    const useMd5 = readMd5Option(wrap);

    const startBtn = wrap.querySelector(".phd-start");
    const cancelBtn = wrap.querySelector(".phd-cancel");
    if (startBtn) startBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;

    let items;
    try {
      items = await buildDownloadItems(view, categories, folderMode, useMd5);
    } catch (error) {
      showInlineMessage(wrap, `构造下载任务失败：${error?.message || "未知错误"}`, "error");
      if (startBtn) startBtn.disabled = false;
      if (cancelBtn) cancelBtn.disabled = false;
      return;
    }

    if (items.length === 0) {
      showInlineMessage(wrap, "未生成任何下载任务", "error");
      if (startBtn) startBtn.disabled = false;
      if (cancelBtn) cancelBtn.disabled = false;
      return;
    }

    showInlineMessage(wrap, `准备下载 ${items.length} 个文件...`, "info");
    updateProgress(wrap, 0, items.length);

    const response = await sendRuntimeMessage({
      type: MESSAGE_TYPES.IMAGE_DOWNLOAD_START,
      items,
      productId: view.itemId,
      sourceUrl: view.sourceUrl
    });

    if (cancelBtn) cancelBtn.disabled = false;
    if (startBtn) startBtn.disabled = false;

    if (!response || !response.ok) {
      showInlineMessage(
        wrap,
        `下载启动失败：${(response && response.error) || "background 未响应"}`,
        "error"
      );
      return;
    }

    const { succeeded = 0, failed = 0, total = items.length, errors = [] } = response;
    updateProgress(wrap, succeeded, total);
    const failMsg = failed
      ? `；失败 ${failed} 个${errors.length ? `（首项：${errors[0]?.error || ""}）` : ""}`
      : "";
    showInlineMessage(
      wrap,
      `下载完成，成功 ${succeeded} / ${total}${failMsg}。文件保存在浏览器默认下载目录的 "${escapeHtml(items[0].savePath.split("/")[0])}" 目录`,
      failed ? "warn" : "info"
    );
  }

  function updateProgress(wrap, done, total) {
    const fill = wrap.querySelector(".phd-progress-fill");
    if (!fill) return;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    fill.style.width = `${percent}%`;
  }

  // ============ 暴露入口 ============

  window.__PH.openImageDownloadPanel = openImageDownloadPanel;
  window.__PH.closeImageDownloadPanel = closePanel;
})();

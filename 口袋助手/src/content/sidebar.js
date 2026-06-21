/**
 * 口袋助手 - 侧边栏注入 (淘宝/天猫商品详情页)
 *
 * 负责：
 * - 渲染右侧固定侧边栏
 * - 展示采集入口、单品搬家、批量搬家、下载工具等菜单
 * - 处理「搬去淘宝」点击：调用采集器、弹出确认弹窗、发送任务到 background
 */
(function () {
  if (!window.__PH) {
    window.console?.warn?.("[PH] shared.js 未加载，侧边栏注入退出");
    return;
  }

  const {
    ROOT_ID,
    TAOBAO_CATEGORY_URL,
    MESSAGE_TYPES,
    STATUS,
    DEV_MODE,
    escapeHtml,
    showToast,
    sendRuntimeMessage,
    readStorage,
    writeStorage
  } = window.__PH;

  const menuSections = [
    {
      id: "library",
      icon: "◇",
      title: "选品库",
      children: ["加入选品库", "选品库列表", "录入数据包"]
    },
    {
      id: "collect",
      icon: "◎",
      title: "采集入口",
      children: ["淘宝", "天猫", "京东", "拼多多", "1688"]
    },
    {
      id: "single-move",
      icon: "▣",
      title: "单品搬家",
      children: [
        "搬去淘宝",
        "搬去天猫",
        "搬去京东",
        "搬去拼多多",
        "搬去抖店",
        "搬去快手",
        "搬去小红书",
        "搬去微信小店",
        "搬去闲鱼",
        "搬去1688",
        "搬家历史"
      ]
    },
    {
      id: "batch-move",
      icon: "▤",
      title: "批量搬家",
      children: ["批量搬去淘宝", "批量搬去天猫"]
    },
    {
      id: "download",
      icon: "⇩",
      title: "下载工具",
      children: ["商品图片下载", "修改盗图码"]
    }
  ];

  const directActions = [
    { id: "shop", icon: "⌂", title: "采集整店" },
    { id: "config", icon: "⚙", title: "搬家配置" },
    { id: "recharge", icon: "◈", title: "充值入口", separated: true },
    { id: "gift", icon: "◇", title: "礼品代发" },
    { id: "risk", icon: "⌕", title: "查降权号" }
  ];

  function removeExisting() {
    const existing = document.getElementById(ROOT_ID);
    if (existing) existing.remove();
  }

  function createButton(className, text, title) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = text;
    if (title) button.title = title;
    return button;
  }

  function closeModal(root) {
    const modal = root.querySelector(".ph-modal-backdrop");
    if (modal) modal.remove();
  }

  function summaryItem(label, value) {
    return `<div class="ph-summary-card"><span>${label}</span><strong>${value}</strong></div>`;
  }

  function setMovingState(root, moving) {
    const button = root.querySelector('[data-section="single-move"] .ph-menu-label');
    if (!button) return;
    button.textContent = moving ? "搬家中..." : "单品搬家";
  }

  function renderMoveConfirmModal(root, snapshot) {
    closeModal(root);
    const modal = document.createElement("div");
    modal.className = "ph-modal-backdrop";
    const counts = snapshot.counts;
    const warnings = snapshot.warnings || [];
    const categoryKeyword =
      taskText(snapshot.category?.sourceCategoryLeafName) ||
      taskText(snapshot.category?.sourceCategoryName) ||
      taskText(snapshot.basic.categoryName) ||
      taskText(snapshot.basic.title) ||
      "";
    const categorySource =
      taskText(snapshot.category?.sourceCategorySource) ||
      taskText(snapshot.meta?.categorySource) ||
      "unknown";
    const categoryId =
      taskText(snapshot.category?.sourceCatId) ||
      taskText(snapshot.meta?.catId) ||
      taskText(snapshot.basic?.categoryId) ||
      "无";
    const categoryMtopStatus =
      taskText(snapshot.category?.sourceCategoryDebug?.status) ||
      taskText(snapshot.category?.sourceCategoryDebug) ||
      "";
    const categoryLookupStatus = taskText(snapshot.category?.sourceCategoryDebug?.categoryLookup);

    modal.innerHTML = `
      <section class="ph-move-modal" role="dialog" aria-modal="true" aria-label="采集结果确认">
        <header class="ph-move-modal-header">
          <div class="ph-move-logo">助</div>
          <div>
            <div class="ph-move-title">采集结果确认</div>
            <div class="ph-move-subtitle">口袋助手</div>
          </div>
          <button type="button" class="ph-modal-close" title="关闭">×</button>
        </header>
        <p class="ph-move-note">本次采集已完成，请核对各项指标后确认搬运或关闭取消。</p>
        <div class="ph-move-summary">
          <div class="ph-summary-row ph-summary-title">
            <span>商品标题</span>
            <strong>${escapeHtml(snapshot.basic.title || "未识别标题")}</strong>
          </div>
          <div class="ph-summary-row">
            <span>搬运目标</span>
            <strong>淘宝</strong>
          </div>
          <div class="ph-summary-row">
            <span>类目关键词</span>
            <strong>${escapeHtml(categoryKeyword || "需在发布页人工确认")}</strong>
          </div>
          <div class="ph-summary-row">
            <span>类目来源</span>
            <strong>${escapeHtml(
              [
                categorySource,
                categoryMtopStatus ? `mtop ${categoryMtopStatus}` : "",
                categoryLookupStatus ? `lookup ${categoryLookupStatus}` : ""
              ].filter(Boolean).join(" / ")
            )}</strong>
          </div>
          <div class="ph-summary-row">
            <span>类目ID</span>
            <strong>${escapeHtml(categoryId)}</strong>
          </div>
          <div class="ph-summary-grid">
            ${summaryItem("PC 主图", `${counts.pcMainImages} 张`)}
            ${summaryItem("手机主图", `${counts.mobileMainImages} 张`)}
            ${summaryItem("详情图", `${counts.detailImages} 张`)}
            ${summaryItem("主图视频", counts.videos ? `${counts.videos} 个` : "无")}
            ${summaryItem("SKU 主图", counts.hasSkuImages ? "有" : "无")}
            ${summaryItem("规格类型", `${counts.specTypes} 个`)}
            ${summaryItem("SKU 数量", `${counts.skuCount} 个`)}
            ${summaryItem("数据质量", `${snapshot.qualityScore}/10`)}
          </div>
          ${
            warnings.length
              ? `<div class="ph-warnings"><strong>提示</strong><ul>${warnings
                  .map((item) => `<li>${escapeHtml(item)}</li>`)
                  .join("")}</ul></div>`
              : ""
          }
        </div>
        <footer class="ph-move-actions">
          <button type="button" class="ph-secondary ph-cancel-move">关闭</button>
          <button type="button" class="ph-primary ph-confirm-move">确认搬运</button>
        </footer>
      </section>
    `;

    modal.querySelector(".ph-modal-close").addEventListener("click", () => closeModal(root));
    modal.querySelector(".ph-cancel-move").addEventListener("click", () => closeModal(root));
    modal.querySelector(".ph-confirm-move").addEventListener("click", () => confirmTaobaoMove(root, snapshot));
    root.appendChild(modal);
  }

  /**
   * 构造 moveTask（2026-05-28 按口袋参谋对齐重写）。
   *
   * 关键字段（参考记录 §4 / §8 列出的必备字段）：
   *   itemId / title / catId / keyProps / media / sku / price / stock / shopName
   *
   * - keyProps：口袋参谋 URL 上的 keyProps 解码后为 { p-20000: {value, text}, p-20000~1 }，
   *   我们采集层只有 text（无 option value），这里保留简化结构：
   *     { brand: snapshot.basic.brand, model: snapshot.basic.model }
   *   当前阶段统一进入 category.htm，由类目页自动化
   *   完成类目、品牌、型号选择。
   *
   * - lowestPrice：取 SKU 中最低价（与口袋参谋一口价口径一致），无 SKU 时回退 priceText。
   * - totalStock：SKU 库存求和，无 SKU 时回退 100。
   */
  function taskText(value) {
    if (value == null) return "";
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      return cleanTaskText(value);
    }
    if (Array.isArray(value)) {
      return cleanTaskText(value.map(taskText).filter(Boolean).join(" "));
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
        "categoryFullPath",
        "categoryPathText",
        "sourceCategoryLeafName",
        "sourceCategoryName"
      ];
      for (const key of keys) {
        const text = taskText(value[key]);
        if (text) return text;
      }
    }
    return "";
  }

  function cleanTaskText(value) {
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

  function buildMigrationTask(snapshot) {
    const basic = snapshot?.basic || {};
    const cat = snapshot?.category || {};
    const skuItems = snapshot?.sku?.items || [];
    const title = taskText(basic.title || snapshot?.title);
    const categoryName =
      taskText(cat.sourceCategoryLeafName) ||
      taskText(cat.sourceCategoryName) ||
      taskText(basic.categoryName) ||
      taskText(snapshot?.categoryName);
    const categoryId =
      taskText(cat.sourceCatId) ||
      taskText(snapshot?.categoryId) ||
      taskText(snapshot?.catId) ||
      (() => {
        try {
          return localStorage[`kdds_product_${snapshot.source.itemId}_category_id`] || "";
        } catch (_) { return ""; }
      })();

    const skuPrices = skuItems
      .map((it) => parseFloat(String(it.price || "").replace(/[^\d.]/g, "")))
      .filter((n) => !Number.isNaN(n) && n > 0);
    const lowestPrice = skuPrices.length
      ? Math.min(...skuPrices).toFixed(2)
      : String(basic.priceText || basic.originalPriceText || "");

    const totalStock = skuItems.reduce(
      (sum, it) => sum + (Number(it.stock) || 0),
      0
    ) || 100;

    return {
      taskId: `taobao-${Date.now()}`,
      sourcePlatform: snapshot.source.platform,
      sourceUrl: snapshot.source.url,
      sourceItemId: snapshot.source.itemId,
      targetPlatform: "taobao",
      configName: "淘宝默认搬家配置",
      productSnapshot: snapshot,

      // 口袋参谋对齐字段（PM 记录 §8）
      itemId: snapshot.source.itemId,
      title,
      categoryName,
      categoryId,
      // catId 仅记录备用；当前阶段统一进入 category.htm。
      catId: categoryId,
      keyProps: {
        // 简化结构：text only。类目页会按文本选择品牌/型号。
        brand: taskText(basic.brand),
        model: taskText(basic.model)
      },
      media: snapshot.media || null,
      sku: snapshot.sku || null,
      price: {
        original: basic.originalPriceText || "",
        sale: basic.priceText || "",
        lowest: lowestPrice
      },
      stock: { total: totalStock },
      shopName: basic.shopName || "",

      status: STATUS.OPENING_CATEGORY_PAGE,
      steps: [
        { name: "采集源商品", status: "success", finishedAt: Date.now() },
        { name: "打开淘宝发布入口", status: "running", startedAt: Date.now() }
      ],
      warnings: snapshot.warnings || [],
      errors: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  }

  async function confirmTaobaoMove(root, snapshot) {
    const task = buildMigrationTask(snapshot);
    const response = await sendRuntimeMessage({
      type: MESSAGE_TYPES.OPEN_CATEGORY_PAGE,
      task
    });

    if (!response || !response.ok) {
      // 退化：直接打开发布类目页，仅保留任务在本地以便发布页脚本读取。
      await writeStorage({ phMoveTask: task, phMoveTaskUpdatedAt: Date.now() });
      window.open(TAOBAO_CATEGORY_URL, "_blank", "noopener");
    }

    renderMoveDoneModal(root, snapshot);
  }

  function renderMoveDoneModal(root, snapshot) {
    closeModal(root);
    const modal = document.createElement("div");
    modal.className = "ph-modal-backdrop";
    modal.innerHTML = `
      <section class="ph-move-modal ph-done-modal" role="dialog" aria-modal="true" aria-label="搬家完成">
        <header class="ph-move-modal-header">
          <div class="ph-move-logo">助</div>
          <div class="ph-move-title">搬家任务已创建</div>
          <button type="button" class="ph-modal-close" title="关闭">×</button>
        </header>
        <div class="ph-done-body">
          <div class="ph-done-icon">✓</div>
          <strong>商品搬家数据已就绪</strong>
          <p>目标平台：淘宝</p>
          <p>商品标题：${escapeHtml((snapshot.basic.title || "").slice(0, 42))}</p>
          <p>数据质量：${snapshot.qualityScore}/10</p>
          <p>主图数量：${snapshot.counts.pcMainImages} 张</p>
          <p>请在新打开的淘宝发布页完成类目选择并人工确认提交。</p>
        </div>
        <footer class="ph-move-actions">
          <button type="button" class="ph-primary ph-modal-ok">确定</button>
        </footer>
      </section>
    `;
    modal.querySelector(".ph-modal-close").addEventListener("click", () => closeModal(root));
    modal.querySelector(".ph-modal-ok").addEventListener("click", () => closeModal(root));
    root.appendChild(modal);
  }

  /**
   * 开发模式：触发扩展重载 + 当前页面刷新。
   * 由 background service worker 先 chrome.tabs.reload 再 chrome.runtime.reload，
   * 避免页面在 runtime.reload 后无法被自动刷新。
   */
  function handleDevReload(root) {
    if (!DEV_MODE) return;
    showToast(root, "开发重载：正在刷新当前页并重载扩展...");
    if (
      typeof chrome === "undefined" ||
      !chrome.runtime ||
      !chrome.runtime.sendMessage
    ) {
      // 兜底：直接刷新页面（扩展无法重载，但至少 content script 会重新跑一次）
      window.setTimeout(() => location.reload(), 200);
      return;
    }
    try {
      chrome.runtime.sendMessage(
        { type: MESSAGE_TYPES.DEV_RELOAD_EXTENSION, reloadPage: true },
        () => {
          // ignore lastError: chrome.runtime.reload() 会让连接中断
          if (chrome.runtime.lastError) {
            window.console?.info?.("[PH] dev reload sendResponse channel closed:", chrome.runtime.lastError.message);
          }
        }
      );
    } catch (error) {
      window.console?.warn?.("[PH] dev reload sendMessage failed", error);
      window.setTimeout(() => location.reload(), 200);
    }
  }

  async function handleMoveToTaobao(root) {
    if (!/item\.taobao\.com|detail\.tmall\.com/.test(location.hostname)) {
      showToast(root, "请先在淘宝/天猫商品详情页使用搬去淘宝");
      return;
    }
    if (!window.__PH.collectProductSnapshot) {
      showToast(root, "采集器尚未加载，请刷新页面后重试");
      return;
    }

    setMovingState(root, true);
    showToast(root, "搬家中... 正在采集当前商品页面");

    try {
      // 采集器为异步：内部会先滚动到详情区等待懒加载，再分区采集
      const result = window.__PH.collectProductSnapshot();
      const snapshot = result && typeof result.then === "function" ? await result : result;
      setMovingState(root, false);
      renderMoveConfirmModal(root, snapshot);
    } catch (error) {
      setMovingState(root, false);
      showToast(root, `采集失败：${error?.message || "未知错误"}`);
    }
  }

  /**
   * 入口：下载工具 -> 商品图片下载。
   * 先采集（与「搬去淘宝」复用同一份 ProductSnapshot），再委托 image_download_panel 打开弹窗。
   */
  async function handleOpenImageDownload(root) {
    if (!/item\.taobao\.com|detail\.tmall\.com/.test(location.hostname)) {
      showToast(root, "请先在淘宝/天猫商品详情页使用商品图片下载");
      return;
    }
    if (!window.__PH.collectProductSnapshot) {
      showToast(root, "采集器尚未加载，请刷新页面后重试");
      return;
    }
    if (!window.__PH.openImageDownloadPanel) {
      showToast(root, "下载面板未加载，请刷新页面后重试");
      return;
    }

    showToast(root, "正在采集商品图片数据...");
    try {
      const snapshot = await window.__PH.collectProductSnapshot();
      window.__PH.openImageDownloadPanel(snapshot);
    } catch (error) {
      showToast(root, `采集失败：${error?.message || "未知错误"}`);
    }
  }

  function buildSubMenu(root, section) {
    const wrap = document.createElement("div");
    wrap.className = "ph-menu-group";
    const button = createButton("ph-menu-item ph-menu-toggle", "", section.title);
    button.dataset.section = section.id;
    button.innerHTML = `
      <span class="ph-menu-icon">${section.icon}</span>
      <span class="ph-menu-label">${section.title}</span>
      <span class="ph-menu-arrow">›</span>
    `;

    const list = document.createElement("div");
    list.className = "ph-submenu";
    section.children.forEach((name) => {
      const child = createButton("ph-submenu-item", name, name);
      child.addEventListener("click", () => {
        if (section.id === "single-move" && name === "搬去淘宝") {
          handleMoveToTaobao(root);
          return;
        }
        if (section.id === "single-move" && name === "搬家历史") {
          openHistoryModal(root);
          return;
        }
        if (section.id === "download" && name === "商品图片下载") {
          handleOpenImageDownload(root);
          return;
        }
        showToast(root, `${name}：功能待接入`);
      });
      list.appendChild(child);
    });

    button.addEventListener("click", () => {
      const isOpen = wrap.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    wrap.appendChild(button);
    wrap.appendChild(list);
    return wrap;
  }

  function buildDirectAction(root, item) {
    const button = createButton("ph-menu-item ph-direct-action", "", item.title);
    if (item.separated) button.classList.add("is-separated");
    button.innerHTML = `
      <span class="ph-menu-icon">${item.icon}</span>
      <span class="ph-menu-label">${item.title}</span>
    `;
    button.addEventListener("click", () => {
      if (item.id === "config") {
        openOptionsPage(root);
        return;
      }
      showToast(root, `${item.title}：功能待接入`);
    });
    return button;
  }

  function openOptionsPage(root) {
    if (typeof chrome !== "undefined" && chrome.runtime?.openOptionsPage) {
      chrome.runtime.openOptionsPage();
      return;
    }
    showToast(root, "搬家配置：功能待接入");
  }

  async function openHistoryModal(root) {
    const { phMoveTaskHistory } = await readStorage(["phMoveTaskHistory"]);
    const history = Array.isArray(phMoveTaskHistory) ? phMoveTaskHistory.slice(-20).reverse() : [];

    closeModal(root);
    const modal = document.createElement("div");
    modal.className = "ph-modal-backdrop";
    const body = history.length
      ? history
          .map(
            (task) => `
        <li class="ph-history-item">
          <div class="ph-history-line">
            <strong>${escapeHtml((task.productSnapshot?.basic?.title || "").slice(0, 32) || "未命名任务")}</strong>
            <span class="ph-history-status ph-status-${escapeHtml(task.status)}">${escapeHtml(task.status)}</span>
          </div>
          <div class="ph-history-meta">
            <span>${escapeHtml(task.targetPlatform || "")}</span>
            <span>${new Date(task.updatedAt || task.createdAt || Date.now()).toLocaleString()}</span>
          </div>
          ${
            task.targetDraftUrl
              ? `<a class="ph-history-link" href="${escapeHtml(task.targetDraftUrl)}" target="_blank" rel="noopener">打开草稿页</a>`
              : ""
          }
        </li>`
          )
          .join("")
      : '<li class="ph-history-empty">还没有搬家历史，去试试「搬去淘宝」吧。</li>';

    modal.innerHTML = `
      <section class="ph-move-modal ph-history-modal" role="dialog" aria-modal="true" aria-label="搬家历史">
        <header class="ph-move-modal-header">
          <div class="ph-move-logo">史</div>
          <div class="ph-move-title">搬家历史</div>
          <button type="button" class="ph-modal-close" title="关闭">×</button>
        </header>
        <ul class="ph-history-list">${body}</ul>
        <footer class="ph-move-actions">
          <button type="button" class="ph-primary ph-modal-ok">关闭</button>
        </footer>
      </section>
    `;
    modal.querySelector(".ph-modal-close").addEventListener("click", () => closeModal(root));
    modal.querySelector(".ph-modal-ok").addEventListener("click", () => closeModal(root));
    root.appendChild(modal);
  }

  function enableDrag(root, handle) {
    let startX = 0;
    let startY = 0;
    let startRight = 18;
    let startTop = 96;
    let dragging = false;

    readStorage(["phSidebarRight", "phSidebarTop"]).then((result) => {
      if (typeof result.phSidebarRight === "number" && typeof result.phSidebarTop === "number") {
        root.style.right = `${result.phSidebarRight}px`;
        root.style.top = `${result.phSidebarTop}px`;
        root.style.bottom = "auto";
      }
    });

    handle.addEventListener("pointerdown", (event) => {
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      const rect = root.getBoundingClientRect();
      startRight = window.innerWidth - rect.right;
      startTop = rect.top;
      handle.setPointerCapture(event.pointerId);
      root.classList.add("is-dragging");
    });

    handle.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const nextRight = Math.max(8, startRight - (event.clientX - startX));
      const nextTop = Math.max(8, Math.min(window.innerHeight - 120, startTop + event.clientY - startY));
      root.style.right = `${nextRight}px`;
      root.style.top = `${nextTop}px`;
      root.style.bottom = "auto";
    });

    handle.addEventListener("pointerup", (event) => {
      dragging = false;
      root.classList.remove("is-dragging");
      handle.releasePointerCapture(event.pointerId);
      const rect = root.getBoundingClientRect();
      writeStorage({
        phSidebarRight: Math.max(8, window.innerWidth - rect.right),
        phSidebarTop: Math.max(8, rect.top)
      });
    });
  }

  function mountSidebar() {
    removeExisting();

    const root = document.createElement("aside");
    root.id = ROOT_ID;
    root.className = "ph-sidebar";
    root.innerHTML = `
      <div class="ph-panel">
        <header class="ph-header">
          <div class="ph-logo" aria-hidden="true">助</div>
          <div class="ph-brand">
            <div class="ph-brand-title">口袋助手</div>
            <div class="ph-brand-subtitle">assistant.local</div>
          </div>
          <div class="ph-window-actions">
            <button type="button" class="ph-icon-button ph-hide" title="隐藏侧边栏">×</button>
            <button type="button" class="ph-icon-button ph-collapse" title="收起侧边栏">‹</button>
          </div>
          <button type="button" class="ph-drag-handle" title="拖拽移动">拖拽移动</button>
        </header>
        <nav class="ph-menu" aria-label="口袋助手功能菜单"></nav>
        <footer class="ph-footer">
          <span class="ph-version">v0.2.0</span>
          <button type="button" class="ph-footer-action ph-user" title="个人中心">个人中心</button>
          <button type="button" class="ph-footer-action ph-cache" title="清除缓存">清缓存</button>
          ${DEV_MODE ? '<button type="button" class="ph-footer-action ph-dev-reload" title="开发模式：重载扩展并刷新当前页">开发重载</button>' : ""}
        </footer>
      </div>
      <button type="button" class="ph-restore" title="显示侧边栏">口袋助手</button>
      <div class="ph-toast" role="status" aria-live="polite"></div>
    `;

    const menu = root.querySelector(".ph-menu");
    menuSections.forEach((section) => menu.appendChild(buildSubMenu(root, section)));
    directActions.forEach((item) => menu.appendChild(buildDirectAction(root, item)));

    root.querySelector(".ph-hide").addEventListener("click", () => root.classList.add("is-hidden"));
    root.querySelector(".ph-restore").addEventListener("click", () => root.classList.remove("is-hidden"));
    root.querySelector(".ph-collapse").addEventListener("click", () => root.classList.toggle("is-collapsed"));
    root.querySelector(".ph-user").addEventListener("click", () => showToast(root, "个人中心：功能待接入"));
    root.querySelector(".ph-cache").addEventListener("click", async () => {
      await writeStorage({ phMoveTask: null, phMoveTaskHistory: [] });
      showToast(root, "已清理本地搬家任务缓存");
    });

    const devReloadBtn = root.querySelector(".ph-dev-reload");
    if (devReloadBtn) {
      devReloadBtn.addEventListener("click", () => handleDevReload(root));
    }

    enableDrag(root, root.querySelector(".ph-drag-handle"));

    document.documentElement.appendChild(root);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSidebar, { once: true });
  } else {
    mountSidebar();
  }
})();

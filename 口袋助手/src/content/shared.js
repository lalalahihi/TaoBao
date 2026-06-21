/**
 * 口袋助手 - 多页面共享工具
 *
 * 通过 window.__PH 暴露给侧边栏、类目页和发布页脚本复用。
 * 在 manifest.json 中通过 content_scripts 声明优先注入，
 * 后续脚本读取 window.__PH 即可使用统一的 DOM、事件和图片工具。
 */
(function () {
  if (window.__PH) return;

  const ROOT_ID = "pocket-helper-sidebar-root";
  const PANEL_ROOT_ID = "pocket-helper-panel-root";
  const STATE_ROOT_ID = "pocket-helper-state-root";

  const TAOBAO_CATEGORY_URL =
    "https://item.upload.taobao.com/sell/ai/category.htm?type=category";

  const MESSAGE_TYPES = Object.freeze({
    OPEN_CATEGORY_PAGE: "PH_OPEN_TAOBAO_PUBLISH",
    GET_CURRENT_TASK: "PH_GET_CURRENT_TASK",
    UPDATE_STEP: "PH_UPDATE_TASK_STEP",
    UPDATE_STATUS: "PH_UPDATE_TASK_STATUS",
    FETCH_IMAGE: "PH_FETCH_IMAGE",
    FETCH_CATEGORY_BY_ID: "PH_FETCH_CATEGORY_BY_ID",
    LOAD_CONFIG: "PH_LOAD_CONFIG",
    SAVE_TASK_HISTORY: "PH_SAVE_TASK_HISTORY",
    DEV_RELOAD_EXTENSION: "PH_DEV_RELOAD_EXTENSION",
    IMAGE_DOWNLOAD_START: "PH_IMAGE_DOWNLOAD_START",
    IMAGE_DOWNLOAD_PROGRESS: "PH_IMAGE_DOWNLOAD_PROGRESS",
    IMAGE_DOWNLOAD_DONE: "PH_IMAGE_DOWNLOAD_DONE",
    IMAGE_DOWNLOAD_ERROR: "PH_IMAGE_DOWNLOAD_ERROR",
    IMAGE_DOWNLOAD_CANCEL: "PH_IMAGE_DOWNLOAD_CANCEL"
  });

  // 开发模式开关。生产打包时改为 false（也可通过 chrome.storage.local.phDevMode 动态覆盖）。
  const DEV_MODE = true;

  /**
   * @typedef {"idle"|"collecting"|"collected"|"waiting_user_confirm"|
   *           "opening_category_page"|"category_page_ready"|"needs_user_category"|
   *           "opening_publish_page"|"publish_page_ready"|"initializing"|
   *           "uploading_main_images"|"filling_basic_fields"|"filling_sku_fields"|
   *           "uploading_sku_images"|"filling_description"|"checking_errors"|
   *           "saving_draft"|"reloading_draft"|"needs_logistics_template"|
   *           "needs_user_action"|"needs_user_review"|"submitted_by_user"|
   *           "completed"|"failed"} TaskStatus
   */

  const STATUS = Object.freeze({
    IDLE: "idle",
    COLLECTING: "collecting",
    COLLECTED: "collected",
    WAITING_USER_CONFIRM: "waiting_user_confirm",
    OPENING_CATEGORY_PAGE: "opening_category_page",
    CATEGORY_PAGE_READY: "category_page_ready",
    NEEDS_USER_CATEGORY: "needs_user_category",
    CATEGORY_SEARCHING: "category_searching",
    CATEGORY_READY_NEXT: "category_ready_next",
    OPENING_PUBLISH_PAGE: "opening_publish_page",
    PUBLISH_PAGE_READY: "publish_page_ready",
    INITIALIZING: "initializing",
    UPLOADING_MAIN_IMAGES: "uploading_main_images",
    FILLING_BASIC_FIELDS: "filling_basic_fields",
    FILLING_SKU_FIELDS: "filling_sku_fields",
    UPLOADING_SKU_IMAGES: "uploading_sku_images",
    FILLING_DESCRIPTION: "filling_description",
    CHECKING_ERRORS: "checking_errors",
    SAVING_DRAFT: "saving_draft",
    RELOADING_DRAFT: "reloading_draft",
    NEEDS_LOGISTICS_TEMPLATE: "needs_logistics_template",
    NEEDS_USER_ACTION: "needs_user_action",
    NEEDS_USER_REVIEW: "needs_user_review",
    SUBMITTED_BY_USER: "submitted_by_user",
    COMTPLETED: "completed",
    FAILED: "failed"
  });

  function detectPageType() {
    const host = location.hostname;
    const path = location.pathname;
    if (/(^|\.)item\.taobao\.com$/.test(host) && /\/item\.htm$/.test(path)) {
      return "taobao_detail_page";
    }
    if (/(^|\.)detail\.tmall\.com$/.test(host) && /\/item\.htm$/.test(path)) {
      return "tmall_detail_page";
    }
    if (/item\.upload\.taobao\.com$/.test(host)) {
      if (/\/sell\/ai\/category\.htm$/.test(path)) return "taobao_category_page";
      if (/\/sell\/v2\/publish\.htm$/.test(path)) return "taobao_publish_page";
      if (/\/sell\/v2\/draft\.htm$/.test(path)) return "taobao_draft_page";
      if (/\/sell\/v2\/success\.htm$/.test(path)) return "taobao_success_page";
    }
    return "unsupported_page";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function unique(values) {
    return Array.from(new Set((values || []).filter(Boolean)));
  }

  function normalizeImageUrl(url) {
    if (!url) return "";
    let normalized = url.startsWith("//") ? `https:${url}` : url;
    // 统一淘宝/天猫商品图片 CDN 的 host：gw / img / i? / tfs 域名实际指向同一份资源
    normalized = normalized.replace(
      /^https?:\/\/(?:gw|img|i\d+|tfs)\.alicdn\.com/i,
      "https://img.alicdn.com"
    );
    // 反复剥掉淘宝图片处理协议的尾部装饰，直到无法继续
    // 例：.png_q50.jpg_.webp -> .png；.png_.webp -> .png；.jpg_400x400q90 -> .jpg
    for (let i = 0; i < 5; i += 1) {
      const before = normalized;
      normalized = normalized.replace(/_\.(?:jpg|jpeg|png|gif|webp)$/i, "");
      normalized = normalized.replace(
        /_(?:\d+x\d+(?:q\d+)?|q\d+)\.(?:jpg|jpeg|png|gif|webp)$/i,
        ""
      );
      normalized = normalized.replace(/_(?:\d+x\d+(?:q\d+)?|q\d+)$/i, "");
      if (before === normalized) break;
    }
    return normalized;
  }

  function truncateByWeightedLength(value, limit) {
    let result = "";
    let length = 0;
    for (const char of String(value || "")) {
      const weight = /[\x00-\x7F]/.test(char) ? 1 : 2;
      if (length + weight > limit) break;
      result += char;
      length += weight;
    }
    return result;
  }

  function normalizeSkuName(name) {
    return String(name || "")
      .replace(/[\s　]+/g, "")
      .replace(/[，,。.！!？?；;：:]/g, "")
      .toLowerCase();
  }

  function waitForElement(predicate, options = {}) {
    const { timeout = 15000, interval = 200, root = document } = options;
    const deadline = Date.now() + timeout;
    return new Promise((resolve, reject) => {
      const probe = () => {
        try {
          const result = predicate(root);
          if (result) return resolve(result);
        } catch (error) {
          return reject(error);
        }
        if (Date.now() > deadline) return reject(new Error("waitForElement timeout"));
        window.setTimeout(probe, interval);
      };
      probe();
    });
  }

  function setFieldValue(node, value) {
    if (!node) return false;
    if (node.matches && node.matches("input, textarea")) {
      node.focus();
      const setter = Object.getOwnPropertyDescriptor(node.constructor.prototype, "value")?.set;
      if (setter) setter.call(node, value);
      else node.value = value;
    } else {
      node.textContent = value;
    }
    node.dispatchEvent(new InputEvent("input", {
      bubbles: true,
      inputType: "insertText",
      data: String(value)
    }));
    node.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  /**
   * 写入 React 受控 input/textarea 的值。
   *
   * 口袋参谋在类目页使用 native value setter + _valueTracker 回拨的方式，
   * 让淘宝/天猫发布页的 React 表单真正感知 value 变化。普通 node.value =
   * value 容易只改 DOM，不改 React state。
   */
  function setReactInputValue(node, value) {
    if (!node) return false;
    const text = String(value ?? "");
    const previous = node.value;
    try { node.focus(); } catch (_) { /* ignore */ }

    const proto = node instanceof HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    if (setter) setter.call(node, text);
    else node.value = text;

    const tracker = node._valueTracker;
    if (tracker && typeof tracker.setValue === "function") {
      tracker.setValue(previous);
    }

    node.dispatchEvent(new Event("input", { bubbles: true }));
    node.dispatchEvent(new Event("change", { bubbles: true }));
    return String(node.value ?? "").trim() === text.trim();
  }

  /**
   * 向受 React 控制的 input/textarea 写入值并提交。
   *
   * 完整事件序列（实测淘宝发布页必须全部走完，否则 React state 不更新、
   * 表单校验不通过、最终按钮永远 disabled）：
   *   1. node.focus()        ← 让 React 进入 focused 状态，激活 onFocus
   *   2. setFieldValue       ← 触发 input / change
   *   3. compositionend      ← 模拟中文输入法结束（淘宝类目搜索 / 型号 input 监听这个）
   *   4. node.blur()         ← 触发 onBlur 全局校验，解锁 btnReadonly
   *   5. 等待短延迟           ← 给 React 调度时间
   *
   * @param {HTMLInputElement|HTMLTextAreaElement} node 目标 input/textarea
   * @param {string|number} value 要写入的值
   * @param {{ skipBlur?: boolean, delayAfter?: number }} [options]
   * @returns {Promise<boolean>} 写入后 node.value === String(value) 视为成功
   */
  async function commitInputValue(node, value, options = {}) {
    if (!node) return false;
    const text = String(value ?? "");
    try { node.focus(); } catch (_) { /* ignore */ }
    setFieldValue(node, text);
    try {
      node.dispatchEvent(new CompositionEvent("compositionend", { bubbles: true, data: text }));
    } catch (_) { /* 极旧浏览器忽略 */ }
    if (!options.skipBlur) {
      try { node.blur(); } catch (_) { /* ignore */ }
    }
    const delay = options.delayAfter == null ? 200 : options.delayAfter;
    if (delay > 0) await new Promise((r) => window.setTimeout(r, delay));
    return String(node.value ?? "").trim() === text.trim();
  }

  /**
   * 在指定节点上派发 keydown / keypress / keyup（带 Enter 默认参数）。
   * 用于触发淘宝类目搜索框的回车搜索 —— 仅 setFieldValue 的 input/change
   * 在淘宝类目页不足以触发搜索，需要 Enter 键事件配合。
   */
  function dispatchKeyboard(node, key = "Enter", extra = {}) {
    if (!node) return;
    const KEY_CODE_MAP = { Enter: 13, Tab: 9, Escape: 27, Space: 32 };
    const keyCode = KEY_CODE_MAP[key] ?? key.charCodeAt(0);
    const init = {
      bubbles: true,
      cancelable: true,
      key,
      code: key === "Enter" ? "Enter" : `Key${key.toUpperCase()}`,
      keyCode,
      which: keyCode,
      ...extra
    };
    ["keydown", "keypress", "keyup"].forEach((type) => {
      try {
        node.dispatchEvent(new KeyboardEvent(type, init));
      } catch (_) {
        // ignore older browser quirks
      }
    });
  }

  /**
   * 判断节点是否真实可见（width/height > 0 且 display/visibility/opacity 都正常）。
   */
  function isElementVisible(el) {
    if (!el || !(el instanceof Element)) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;
    const style = window.getComputedStyle(el);
    if (style.display === "none") return false;
    if (style.visibility === "hidden" || style.visibility === "collapse") return false;
    if (parseFloat(style.opacity) === 0) return false;
    return true;
  }

  /**
   * 在页面里找文本严格相等的可见节点（叶子节点优先），可选父容器限定。
   * 用于淘宝发布页定位"上传图片" / "+创建规格" / "添加" 等按钮卡片。
   */
  function findVisibleByText(text, options = {}) {
    const { root = document, exact = true, tagSelector = "*" } = options;
    const target = String(text || "").trim();
    if (!target) return null;
    const nodes = Array.from(root.querySelectorAll(tagSelector));
    for (const el of nodes) {
      if (el.children.length > 0 && tagSelector === "*") continue; // 优先叶子
      const t = (el.textContent || "").trim();
      if (exact ? t === target : t.includes(target)) {
        if (isElementVisible(el)) return el;
      }
    }
    // 二次：放宽到非叶子（按 innerText 严格相等）
    for (const el of nodes) {
      const t = (el.innerText || "").trim();
      if (exact ? t === target : t.includes(target)) {
        if (isElementVisible(el)) return el;
      }
    }
    return null;
  }

  /**
   * 等待 selector / predicate 命中的可见元素出现。
   * 返回元素或 null（不抛异常）。
   */
  function waitForVisibleElement(predicate, options = {}) {
    const { timeout = 6000, interval = 200 } = options;
    const probe = typeof predicate === "function"
      ? predicate
      : () => document.querySelector(predicate);
    const deadline = Date.now() + timeout;
    return new Promise((resolve) => {
      const tick = () => {
        let el = null;
        try { el = probe(); } catch (_) { el = null; }
        if (el && isElementVisible(el)) return resolve(el);
        if (Date.now() > deadline) return resolve(null);
        window.setTimeout(tick, interval);
      };
      tick();
    });
  }

  /**
   * 轮询条件直到返回真值或超时。
   * 与 waitForElement 区别：不抛异常，返回最终结果（或 null）。
   */
  function waitForCondition(predicate, options = {}) {
    const { timeout = 8000, interval = 250 } = options;
    const deadline = Date.now() + timeout;
    return new Promise((resolve) => {
      const probe = () => {
        let result = null;
        try {
          result = predicate();
        } catch (_) {
          result = null;
        }
        if (result) return resolve(result);
        if (Date.now() > deadline) return resolve(null);
        window.setTimeout(probe, interval);
      };
      probe();
    });
  }

  function dispatchRealClick(node) {
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const clientX = rect.left + Math.max(1, Math.min(12, rect.width / 2));
    const clientY = rect.top + Math.max(1, Math.min(12, rect.height / 2));
    const init = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX,
      clientY,
      screenX: clientX,
      screenY: clientY
    };
    const PointerCtor = typeof PointerEvent === "function" ? PointerEvent : MouseEvent;
    ["pointerdown", "pointerup"].forEach((type) => {
      node.dispatchEvent(new PointerCtor(type, init));
    });
    ["mousedown", "mouseup", "click"].forEach((type) => {
      node.dispatchEvent(new MouseEvent(type, init));
    });
  }

  /**
   * 找到 React Fiber 在节点上的 props.onClick 并直接调用。
   * 淘宝发布页（next-design / 自研 div.options-item）的 click 通过 React 合成事件触发；
   * 普通 dispatchEvent("click") 不会让 React 进入 onClick 回调，从而 state 不会更新。
   * 这个函数兜底：找到 __reactProps$ 中的 onClick 并执行一次。
   * @param {Element} node
   * @returns {boolean} 是否成功调用 React onClick
   */
  function invokeReactOnClick(node) {
    if (!node) return false;
    const key = Object.keys(node).find((k) => k.startsWith("__reactProps$"));
    if (!key) return false;
    const props = node[key];
    if (!props || typeof props.onClick !== "function") return false;
    try {
      const event = {
        target: node,
        currentTarget: node,
        preventDefault() {},
        stopPropagation() {},
        nativeEvent: {},
        type: "click",
        bubbles: true,
        cancelable: true
      };
      props.onClick(event);
      return true;
    } catch (_) {
      return false;
    }
  }

  /**
   * 综合点击：先派发真实鼠标事件序列，再兜底调用 React onClick。
   * 双保险覆盖：原生 onClick / React 合成事件 / pointer 事件流。
   */
  function clickWithReactFallback(node) {
    if (!node) return false;
    dispatchRealClick(node);
    return invokeReactOnClick(node);
  }

  function findByText(selectorList, text) {
    return Array.from(document.querySelectorAll(selectorList)).find(
      (node) => (node.innerText || node.textContent || "").trim() === text
    );
  }

  function findContains(selectorList, text) {
    return Array.from(document.querySelectorAll(selectorList)).find((node) =>
      (node.innerText || node.textContent || "").includes(text)
    );
  }

  function sendRuntimeMessage(message) {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.runtime || !chrome.runtime.sendMessage) {
        resolve(null);
        return;
      }
      try {
        chrome.runtime.sendMessage(message, (response) => {
          if (chrome.runtime.lastError) {
            resolve(null);
            return;
          }
          resolve(response ?? null);
        });
      } catch (error) {
        resolve(null);
      }
    });
  }

  function readStorage(keys) {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) {
        resolve({});
        return;
      }
      chrome.storage.local.get(keys, (result) => resolve(result || {}));
    });
  }

  function writeStorage(values) {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.storage || !chrome.storage.local) {
        resolve(false);
        return;
      }
      chrome.storage.local.set(values, () => resolve(true));
    });
  }

  function ensureToast(parent, className = "ph-toast") {
    let toast = parent.querySelector(`.${className}`);
    if (!toast) {
      toast = document.createElement("div");
      toast.className = className;
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      parent.appendChild(toast);
    }
    return toast;
  }

  function showToast(parent, text, ms = 1800) {
    const toast = ensureToast(parent);
    toast.textContent = text;
    toast.classList.add("is-visible");
    window.clearTimeout(toast.__timer);
    toast.__timer = window.setTimeout(() => toast.classList.remove("is-visible"), ms);
  }

  // ============ 品牌 / 型号提取 ============

  /**
   * 品牌别名表。每行第一个是"中文规范名"，后面是英文 / 拼音别名。
   * 匹配时双向：候选词命中行内任一别名 → 视为命中整行。
   * 用于在淘宝固定下拉选项里把"奇瑞"匹配到"CHERY/奇瑞"。
   */
  const BRAND_ALIASES = [
    // 汽车
    ["奇瑞", "CHERY"],
    ["华为", "HUAWEI"],
    ["红米", "Redmi", "REDMI"],
    ["小米", "MI", "Xiaomi", "XIAOMI", "MIUI"],
    ["苹果", "Apple", "iPhone", "APPLE"],
    ["三星", "Samsung", "SAMSUNG", "Galaxy"],
    ["宝马", "BMW"],
    ["奥迪", "Audi", "AUDI"],
    ["丰田", "TOYOTA", "Toyota"],
    ["本田", "HONDA", "Honda"],
    ["大众", "VW", "Volkswagen", "VOLKSWAGEN"],
    ["奔驰", "Benz", "Mercedes", "MERCEDES-BENZ"],
    ["OPPO", "oppo"],
    ["vivo", "VIVO"],
    ["哈弗", "Haval", "HAVAL"],
    ["长城", "GreatWall", "GWM"],
    ["比亚迪", "BYD"],
    ["吉利", "Geely", "GEELY"],
    ["五菱", "Wuling", "WULING"],
    ["现代", "Hyundai", "HYUNDAI"],
    ["起亚", "KIA", "Kia"],
    ["雪佛兰", "Chevrolet"],
    ["福特", "Ford", "FORD"],
    ["别克", "Buick", "BUICK"],
    ["凯迪拉克", "Cadillac"],
    ["保时捷", "Porsche"],
    ["路虎", "Land Rover", "LandRover", "LANDROVER"],
    ["特斯拉", "Tesla", "TESLA"],
    ["蔚来", "NIO"],
    ["小鹏", "XPENG", "Xpeng"],
    ["理想", "Li", "LiAuto"],
    // 家电 / 数码
    ["美的", "Midea", "MIDEA"],
    ["格力", "Gree", "GREE"],
    ["海尔", "Haier", "HAIER"],
    ["索尼", "Sony", "SONY"],
    ["LG", "Lg"],
    ["飞利浦", "Philips", "PHILIPS"],
    ["松下", "Panasonic", "PANASONIC"],
    ["戴森", "Dyson", "DYSON"],
    // 服饰 / 运动
    ["耐克", "Nike", "NIKE"],
    ["阿迪达斯", "Adidas", "ADIDAS"],
    ["李宁", "LINING", "Li-Ning"],
    ["安踏", "Anta", "ANTA"],
    // 户外 / 自行车
    ["迪卡侬", "Decathlon", "DECATHLON"],
    ["捷安特", "Giant", "GIANT"],
    ["美利达", "Merida", "MERIDA"]
  ];

  /** 把字符串标准化为可比较的形式：小写、去空白、去括号、去横线 */
  function normalizeBrandToken(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[\s\-_/\\（）()【】\[\]，,。.！!？?]+/g, "")
      .trim();
  }

  /**
   * 从商品标题 + 参数区抽取品牌候选词。
   * 优先级（与任务单 §10.3 / 用户指令一致）：
   *   1. 参数区 basic.brand
   *   2. 标题"适配/适用/专用/兼容/通用"之后的连续中英文+数字片段
   *   3. 标题开头第一个连续品牌词块
   *   4. BRAND_ALIASES 字典命中（标题包含任一别名 → 整行候选）
   * @param {string} title 商品标题
   * @param {string} basicBrand 参数区品牌（可为空）
   * @returns {string[]} 去重后的候选词列表
   */
  function detectBrandCandidates(title, basicBrand) {
    const out = [];
    const seen = new Set();
    const push = (value) => {
      const trimmed = String(value || "").trim();
      if (!trimmed) return;
      if (trimmed.length > 20) return;
      const key = normalizeBrandToken(trimmed);
      if (!key || seen.has(key)) return;
      seen.add(key);
      out.push(trimmed);
    };

    push(basicBrand);

    const titleStr = String(title || "");
    // "适配/适用/专用/兼容/通用 XXX"
    const afterPrefix = titleStr.match(/(?:适配|适用|专用|兼容|通用)\s*([A-Za-z一-龥]{2,15})/);
    if (afterPrefix) push(afterPrefix[1]);

    // 标题开头的中英文品牌词（汉字 / 英文 / 字母+数字混合）
    const head = titleStr.match(/^([A-Za-z一-龥]{2,15})/);
    if (head) push(head[1]);

    // 字典命中：把 BRAND_ALIASES 中任一别名出现在标题中 → 把整行的"中文规范名"和别名都加候选
    for (const row of BRAND_ALIASES) {
      const hit = row.find((token) => titleStr.toLowerCase().includes(token.toLowerCase()));
      if (hit) row.forEach(push);
    }
    return out;
  }

  /**
   * 在一个下拉选项数组里，为给定候选词找最佳匹配。
   * 顺序：完全匹配（归一化后相等）→ 选项含候选 / 候选含选项 → 别名行命中。
   * @param {Array<{text: string, element?: Element}>} options
   * @param {string[]} candidates
   * @returns {object|null} 匹配的 option，或 null
   */
  function matchBrandInDropdown(options, candidates) {
    if (!Array.isArray(options) || !options.length) return null;
    const normOpts = options.map((o) => ({ ...o, norm: normalizeBrandToken(o.text) }));

    for (const cand of candidates) {
      const candNorm = normalizeBrandToken(cand);
      if (!candNorm) continue;

      // 1) 完全相等
      const exact = normOpts.find((o) => o.norm === candNorm);
      if (exact) return exact;

      // 2) 选项含候选 或 候选含选项（两端至少 2 字符）
      if (candNorm.length >= 2) {
        const partial = normOpts.find(
          (o) => o.norm && (o.norm.includes(candNorm) || candNorm.includes(o.norm))
        );
        if (partial) return partial;
      }

      // 3) 别名命中：把候选词所在的别名行展开，再扫一遍
      const row = BRAND_ALIASES.find((r) =>
        r.some((t) => normalizeBrandToken(t) === candNorm)
      );
      if (row) {
        for (const alias of row) {
          const aNorm = normalizeBrandToken(alias);
          const aliasHit = normOpts.find(
            (o) => o.norm === aNorm || (aNorm.length >= 2 && o.norm.includes(aNorm))
          );
          if (aliasHit) return aliasHit;
        }
      }
    }

    // 4) 兜底：寻找"其他 / 其它 / 无品牌 / 无注册商标 / 无 / other"
    const otherOption = normOpts.find((o) =>
      /其他|其它|无品牌|无注册商标|^无$|other/i.test(o.text)
    );
    if (otherOption) return otherOption;

    return null;
  }

  /**
   * 从商品标题 + 参数区抽取型号候选词。
   * 优先级（与任务单 §10.3 / 用户指令一致）：
   *   1. 参数区 basic.model
   *   2. 标题里品牌后跟的"系列名"（汉字 + 字母 + 数字组合）
   *   3. 标题里通用的字母 / 数字 / 斜杠组合（如 watch6/5/4、A180L、Tiggo 5x）
   * @param {string} title 商品标题
   * @param {string} basicModel 参数区型号
   * @param {string[]} brandCandidates 已识别的品牌候选词（用于定位品牌后位置）
   * @returns {string[]} 去重后的候选词列表
   */
  function detectModelCandidates(title, basicModel, brandCandidates) {
    const out = [];
    const seen = new Set();
    const push = (value) => {
      const trimmed = String(value || "").trim();
      if (!trimmed) return;
      if (trimmed.length > 25) return;
      const key = trimmed.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push(trimmed);
    };

    push(basicModel);

    const titleStr = String(title || "");

    // 1) 在已识别品牌后面取"型号片段"
    for (const brand of brandCandidates || []) {
      const idx = titleStr.indexOf(brand);
      if (idx < 0) continue;
      // 取品牌后的 1-20 字符，截到首个空格 / 标点
      const tail = titleStr.slice(idx + brand.length, idx + brand.length + 30);
      const match = tail.match(/^[\s]*([A-Za-z0-9一-龥][A-Za-z0-9一-龥/\s]{1,20})/);
      if (match) {
        // 截到第一个常见的"品类词"分隔（手机壳、表带、遮阳帘 等）前停止
        const cut = match[1].split(/(?:手机壳|表带|耳机|遮阳帘|拉线|卷帘|配件|套装|专用)/)[0].trim();
        if (cut) push(cut);
      }
    }

    // 2) 通用正则：watch6/5/4、8pro/9pro、A180L、GLC300、Tiggo 5x、RC100、瑞虎5X
    const patterns = [
      /(?:watch|note|book|pad|tab)\s*\d+(?:[\s/\-]*\d+){0,5}\s*(?:pro|plus|max|ultra|mini)?/gi,
      /\d+\s*(?:pro|plus|max|ultra|mini)(?:[\s/\-]*\d+\s*(?:pro|plus|max|ultra|mini))*/gi,
      /[A-Z]{1,4}\d{2,4}[A-Z]{0,2}\b/g,
      /(?:Tiggo|GLC|GLA|GLE|CLA|A|S|E|C)\d{2,4}[A-Z]{0,2}\b/gi,
      /瑞虎\s*\d+X?/g
    ];
    for (const p of patterns) {
      const matches = titleStr.match(p);
      if (matches) matches.forEach(push);
    }

    return out;
  }

  // ============ 下载工具 ============

  /**
   * 清洗成 Windows / macOS / Linux 合法的文件夹或文件名片段。
   * 同时压缩多余空白，剥掉首尾点号和空白避免某些系统报错。
   */
  function sanitizeFilePathSegment(value, maxLength = 64) {
    const cleaned = String(value || "")
      .replace(/[\\/:*?"<>|\r\n\t]+/g, "_")
      .replace(/\s+/g, " ")
      .replace(/^[\s.]+|[\s.]+$/g, "")
      .trim();
    if (!cleaned) return "未命名";
    return truncateByWeightedLength(cleaned, maxLength) || "未命名";
  }

  /**
   * 从 URL 推测文件扩展名，限定在我们关心的图片 / 视频类型，缺省回退到 jpg。
   */
  function inferExtensionFromUrl(url, fallback = "jpg") {
    if (!url) return fallback;
    const match = String(url).match(/\.([A-Za-z0-9]{2,5})(?:[?#].*)?$/);
    if (!match) return fallback;
    const ext = match[1].toLowerCase();
    const allowed = ["jpg", "jpeg", "png", "webp", "gif", "bmp", "mp4", "webm", "mov"];
    if (allowed.includes(ext)) return ext;
    return fallback;
  }

  /**
   * 计算字符串的 SHA-256 hash，返回前 32 位十六进制（与 MD5 长度一致），
   * 用于"图片 MD5 加密"开启时按 URL 哈希命名文件。
   * 在不支持 SubtleCrypto 的环境会回退到 djb2 拼接的简单哈希。
   */
  async function hashStringToHex(value, length = 32) {
    const text = String(value || "");
    try {
      if (window.crypto && window.crypto.subtle && typeof TextEncoder === "function") {
        const data = new TextEncoder().encode(text);
        const buffer = await window.crypto.subtle.digest("SHA-256", data);
        const bytes = new Uint8Array(buffer);
        let hex = "";
        for (let i = 0; i < bytes.length; i += 1) {
          hex += bytes[i].toString(16).padStart(2, "0");
        }
        return hex.slice(0, length);
      }
    } catch (_) {
      // fallthrough to djb2 fallback
    }
    let hash = 5381;
    for (let i = 0; i < text.length; i += 1) {
      hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
    }
    const positive = (hash >>> 0).toString(16);
    return (positive + positive + positive + positive).slice(0, length);
  }

  /**
   * 给定一组文件相对路径，若重复则自动追加 _2 / _3 序号。
   * 保证整批 paths 内无重名。
   */
  function dedupeFilePaths(paths) {
    const seen = new Map();
    return paths.map((path) => {
      const lower = String(path || "").toLowerCase();
      const count = seen.get(lower) || 0;
      seen.set(lower, count + 1);
      if (count === 0) return path;
      const dotIdx = path.lastIndexOf(".");
      if (dotIdx <= 0) return `${path}_${count + 1}`;
      return `${path.slice(0, dotIdx)}_${count + 1}${path.slice(dotIdx)}`;
    });
  }

  /**
   * @template T
   * @param {() => T} factory
   * @returns {T}
   */
  function once(factory) {
    let value;
    let called = false;
    return () => {
      if (!called) {
        value = factory();
        called = true;
      }
      return value;
    };
  }

  /**
   * 从一段详情 HTML / 富文本中提取图片 URL（返回裸 URL，规范化/过滤交由调用方）。
   * 兼容淘宝两种详情格式：
   *  - PC（pcDescContent）：<img src="//img.alicdn.com/xxx.png" size="WxH">
   *  - 移动（wdescContent.pages）：<img size=WxH>//img.alicdn.com/xxx.jpg</img>
   * @param {unknown} html
   * @returns {string[]}
   */
  function extractImageUrlsFromHtml(html) {
    const text = String(html == null ? "" : html);
    const urls = [];
    let match;
    const srcRe = /<img[^>]*\bsrc\s*=\s*["']?([^"'\s>]+)/gi;
    while ((match = srcRe.exec(text)) !== null) {
      if (match[1]) urls.push(match[1].trim());
    }
    const innerRe = /<img[^>]*>\s*([^<\s]+?)\s*<\/img>/gi;
    while ((match = innerRe.exec(text)) !== null) {
      if (match[1]) urls.push(match[1].trim());
    }
    return urls;
  }

  /**
   * 从 mtop.taobao.detail.getdesc 的 data 中提取详情图 URL。
   * PC 商品页用 data.pcDescContent（HTML 字符串），移动端用 data.wdescContent.pages（数组）。
   * @param {unknown} data getdesc 响应的 data 字段
   * @returns {string[]}
   */
  function extractGetdescImages(data) {
    const d = data || {};
    const urls = [];
    if (typeof d.pcDescContent === "string") {
      urls.push(...extractImageUrlsFromHtml(d.pcDescContent));
    }
    const pages = d.wdescContent && Array.isArray(d.wdescContent.pages) ? d.wdescContent.pages : [];
    pages.forEach((page) => urls.push(...extractImageUrlsFromHtml(page)));
    return urls;
  }

  const log = {
    info: (...args) => window.__PH?.config?.debug && window.console?.info?.("[PH]", ...args),
    warn: (...args) => window.console?.warn?.("[PH]", ...args),
    error: (...args) => window.console?.error?.("[PH]", ...args)
  };

  window.__PH = {
    ROOT_ID,
    PANEL_ROOT_ID,
    STATE_ROOT_ID,
    TAOBAO_CATEGORY_URL,
    MESSAGE_TYPES,
    STATUS,
    DEV_MODE,
    config: { debug: false, devMode: DEV_MODE },
    detectPageType,
    escapeHtml,
    unique,
    normalizeImageUrl,
    truncateByWeightedLength,
    normalizeSkuName,
    waitForElement,
    waitForCondition,
    waitForVisibleElement,
    isElementVisible,
    findVisibleByText,
    setFieldValue,
    setReactInputValue,
    commitInputValue,
    dispatchRealClick,
    invokeReactOnClick,
    clickWithReactFallback,
    dispatchKeyboard,
    findByText,
    findContains,
    sendRuntimeMessage,
    readStorage,
    writeStorage,
    ensureToast,
    showToast,
    sanitizeFilePathSegment,
    inferExtensionFromUrl,
    hashStringToHex,
    dedupeFilePaths,
    extractImageUrlsFromHtml,
    extractGetdescImages,
    BRAND_ALIASES,
    normalizeBrandToken,
    detectBrandCandidates,
    detectModelCandidates,
    matchBrandInDropdown,
    once,
    log
  };
})();

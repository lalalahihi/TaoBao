require.d(exports, {
  k: function () {
    return d;
  },
  A: function () {
    return p;
  },
});
require("./4114.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var r = require("./2473.js");
class i {
  constructor() {
    (0, r.A)(this, "platform", null);
    (0, r.A)(this, "displayName", null);
  }
  canPublish(e) {
    throw new Error("canPublish方法必须被实现");
  }
  async publish(e, t = {}) {
    throw new Error("publish方法必须被实现");
  }
  getConfig() {
    throw new Error("getConfig方法必须被实现");
  }
  preprocess(e) {
    throw new Error("preprocess方法必须被实现");
  }
  validateData(e) {
    throw new Error("validateData方法必须被实现");
  }
  onProgress(e) {
    this.progressCallback = e;
  }
  reportProgress(e, t) {
    if (this.progressCallback) {
      this.progressCallback(e, t);
    }
  }
  getPublishUrl() {
    throw new Error("getPublishUrl方法必须被实现");
  }
  async navigateToPublish(e = {}) {
    throw new Error("navigateToPublish方法必须被实现");
  }
}
var s = require("./7948.js");
var a = require("./898.js");
var o = require("./491.js");
var l = require("./8287.js");
var c = require("./5250.js");
var u = require("./2597.js");
class d extends i {
  constructor(e) {
    super();
    this.platform = e;
    this.displayName = "";
    this.config = null;
    this.retryCount = 0;
    this.maxRetries = 3;
    this.progressCallback = null;
    this.storage = s.default;
  }
  async initialize() {
    if (!(await (0, a.isLoggedIn)())) {
      throw new Error("请先登录后再进行发布");
    }
    await this.loadConfig();
  }
  async loadConfig() {}
  async waitForPageReady(e = 10000) {
    if (document.readyState !== "complete") {
      await new Promise((e) => {
        const t = () => {
          if (document.readyState === "complete") {
            document.removeEventListener("readystatechange", t);
            e();
          }
        };
        document.addEventListener("readystatechange", t);
      });
    }
    await this.waitForElement('form, [class*="form"], [id*="form"]', e);
  }
  async waitForElement(e, t = 10000, n = document) {
    return new Promise((r, i) => {
      const s = n.querySelector(e);
      if (s) {
        r(s);
        return;
      }
      const a = new MutationObserver((t, i) => {
        const s = n.querySelector(e);
        if (s) {
          i.disconnect();
          r(s);
        }
      });
      a.observe(n, {
        childList: true,
        subtree: true,
      });
      setTimeout(() => {
        a.disconnect();
        i(new Error(`等待元素超时: ${e}`));
      }, t);
    });
  }
  safeExecute(e, t = null) {
    try {
      return e();
    } catch (n) {
      return t;
    }
  }
  async fillInput(e, t, n = {}) {
    const r = Array.isArray(e) ? e : [e];
    for (const s of r) {
      try {
        const e = document.querySelector(s);
        if (e) {
          e.value = "";
          e.focus();
          e.value = t;
          this.triggerInputEvents(e, t);
          return true;
        }
      } catch (i) {}
    }
    return false;
  }
  triggerInputEvents(e, t) {
    const n = ["input", "change", "blur", "keyup"];
    n.forEach((t) => {
      const n = new Event(t, {
        bubbles: true,
        cancelable: true,
      });
      e.dispatchEvent(n);
    });
    const r = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set;
    if (r) {
      r.call(e, t);
      const n = new Event("input", {
        bubbles: true,
      });
      e.dispatchEvent(n);
    }
  }
  async selectOption(e, t, n = {}) {
    const r = Array.isArray(e) ? e : [e];
    for (const s of r) {
      try {
        const e = document.querySelector(s);
        if (e && e.tagName === "SELECT") {
          let n = e.querySelector(`option[value="${t}"]`);
          if (!n) {
            const r = e.querySelectorAll("option");
            n = Array.from(r).find(
              (e) => e.textContent.trim() === t || e.textContent.includes(t),
            );
          }
          if (n) {
            e.value = n.value;
            this.triggerInputEvents(e, n.value);
            return true;
          }
        }
      } catch (i) {}
    }
    return false;
  }
  async clickElement(e, t = {}) {
    const n = Array.isArray(e) ? e : [e];
    for (const i of n) {
      try {
        const e = document.querySelector(i);
        if (e) {
          e.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          await new Promise((e) => setTimeout(e, 500));
          e.click();
          return true;
        }
      } catch (r) {}
    }
    return false;
  }
  async uploadImages(e, t, n = {}) {
    if (!t || t.length === 0) {
      return 0;
    }
    const r = Array.isArray(e) ? e : [e];
    let i = 0;
    for (const a of r) {
      try {
        const e = document.querySelector(a);
        if (e && e.type === "file") {
          break;
        }
      } catch (s) {}
    }
    return i;
  }
  async withRetry(e, t = "操作") {
    let n = null;
    for (let i = 0; i <= this.maxRetries; i++) {
      try {
        const t = await e();
        return t;
      } catch (r) {
        n = r;
        if (i < this.maxRetries) {
          const e = Math.pow(2, i) * 1000;
          await new Promise((t) => setTimeout(t, e));
        }
      }
    }
    throw new Error(`${t}失败: ${n.message}`);
  }
  async checkVipPermission(e = 1) {
    if (!(await (0, a.isLoggedIn)())) {
      throw new Error("请先登录");
    }
    if (!(await (0, a.isVipUser)())) {
      throw new Error("此功能需要VIP权限");
    }
    return true;
  }
  async savePublishResult(e, t) {
    try {
      const n = `publish_result_${Date.now()}`;
      await this.storage.setItem(
        n,
        {
          ...e,
          productKey: t,
          savedAt: new Date().toISOString(),
        },
        60,
      );
    } catch (n) {}
  }
  async reportError(e, t, n = {}) {
    try {
      const r = await Promise.resolve().then(function () {
        var e = new Error(
          "Cannot find module '../../../services/ErrorHandler.js'",
        );
        e.code = "MODULE_NOT_FOUND";
        throw e;
      });
      await r.default.handleError(e, t, {
        platform: this.platform,
        url: window.location.href,
        ...n,
      });
    } catch (r) {}
  }
  validateData(e) {
    return e.validateForPlatform(this.platform);
  }
  getConfig() {
    return {
      platform: this.platform,
      displayName: this.displayName,
      version: "1.0.0",
      supportedDomains: [],
      formSelectors: {},
      fieldMapping: {},
      uploadConfig: {},
      limits: {
        maxImages: 20,
        maxRetries: this.maxRetries,
        timeout: 30000,
      },
    };
  }
  preprocess(e) {
    return e.adaptForPlatform(this.platform);
  }
  getDefaultMoveConfigSkeleton() {
    return {
      skuUpload: true,
      videoUpload: true,
      detail_image_upload: true,
      md5Value: false,
      skuFilter: "",
      stock: "999",
      inventory: "999",
      productCode: "1",
      specCode: "0",
      freightTemplate: "",
      deliveryTime: "",
      freightvalue: "",
      shelfMethod: "保存到草稿箱",
      folderId: "0",
      folderName: ["全部图片"],
      folderPath: "全部图片",
    };
  }
  safeParseNumber(e, t = 0) {
    const n = Number(e);
    if (Number.isFinite(n)) {
      return n;
    } else {
      return t;
    }
  }
  toBoolSafe(e, t = false) {
    return e === true || e === "true" || (e !== false && e !== "false" && t);
  }
  extractMainAndDetailImages(e = {}) {
    const t = Array.isArray(e.mainMedia) ? e.mainMedia : [];
    const n = t
      .filter((e) => {
        if (!e || !e.url) {
          return false;
        }
        const t = String(e.type || "").toLowerCase();
        return t !== "video";
      })
      .map((e) => e.url)
      .filter(Boolean);
    const r = (
      e.description && Array.isArray(e.description.images)
        ? e.description.images
        : Array.isArray(e.detail_img)
          ? e.detail_img
          : []
    ).filter(Boolean);
    return {
      mainImages: n,
      detailImages: r,
    };
  }
  pickBaseAttr(e = {}) {
    if (e.parameters && typeof e.parameters === "object") {
      return {
        ...e.parameters,
      };
    } else if (e.baseAttr && typeof e.baseAttr === "object") {
      return {
        ...e.baseAttr,
      };
    } else {
      return {};
    }
  }
  buildMoveConfigMeta(e, t = {}, n = "") {
    const r = parseInt(t.configId, 10);
    const i = parseInt(t.schemaVersion, 10) || null;
    return {
      source: e,
      platform: t.platform || n || "",
      configId: r > 0 ? r : null,
      schemaVersion: i,
      hasConfigJson: !!t.configJson && typeof t.configJson === "object",
    };
  }
  normalizeMergedConfig(e = {}, t = {}) {
    const n = {
      ...this.getDefaultMoveConfigSkeleton(),
      ...(t && typeof t === "object" ? t : {}),
    };
    if (e && typeof e === "object") {
      return {
        ...n,
        ...e,
      };
    } else {
      return n;
    }
  }
  async getCollectedProductDataByPlatform(e, t = {}) {
    if (!e) {
      return {
        productData: null,
        context: null,
      };
    }
    const n = !!t.includeCompleted;
    const r = `goods_manager_execute_productData_${e}`;
    try {
      const e = await c.default.getCachedData(r, null);
      if (!e) {
        return {
          productData: null,
          context: null,
        };
      }
      if (!n && e.status === "complete") {
        return {
          productData: null,
          context: e,
        };
      }
      const t = e.cjPt;
      const i = e.cjProductId;
      const s = await this.getCollectedProductData(i, t);
      return {
        productData: s || null,
        context: e,
      };
    } catch (i) {
      return {
        productData: null,
        context: null,
      };
    }
  }
  async getCollectedProductData(e, t) {
    if (!e || !t) {
      return null;
    }
    try {
      let n = t;
      let r = await c.default.getProductByPlatformId(n, e);
      if ((!r || !r.title) && n === "taobao") {
        n = "tmall";
        r = await c.default.getProductByPlatformId(n, e);
      }
      return r || null;
    } catch (n) {
      return null;
    }
  }
  async resolveMoveConfigForPlatform(e, t = {}) {
    const n = t.productData || null;
    if (
      n &&
      n.moveConfig &&
      n.moveConfig.configJson &&
      typeof n.moveConfig.configJson === "object"
    ) {
      const t = this.normalizeMergedConfig(n.moveConfig.configJson);
      const r = this.buildMoveConfigMeta(
        "productData_moveConfig",
        n.moveConfig,
        e,
      );
      return {
        mergedConfig: t,
        moveConfigMeta: r,
      };
    }
    try {
      const t = await u.A.resolveConfigForPlatform(e);
      if (t && t.configJson && typeof t.configJson === "object") {
        const n = this.normalizeMergedConfig(t.configJson);
        const r = this.buildMoveConfigMeta("runtime_store_v2", t, e);
        return {
          mergedConfig: n,
          moveConfigMeta: r,
        };
      }
    } catch (s) {}
    try {
      const t = await c.default.getCateryData(e);
      if (t && typeof t === "object") {
        const n = this.normalizeMergedConfig(t);
        const r = this.buildMoveConfigMeta(
          "legacy_storage_v1",
          {
            platform: e,
            configJson: t,
          },
          e,
        );
        return {
          mergedConfig: n,
          moveConfigMeta: r,
        };
      }
    } catch (s) {}
    const r = this.normalizeMergedConfig();
    const i = this.buildMoveConfigMeta("fallback_default", {}, e);
    return {
      mergedConfig: r,
      moveConfigMeta: i,
    };
  }
  async convertProductWithMoveConfig(e, t = null, n = {}) {
    let r = null;
    let i = t;
    if (!i) {
      const t = await this.getCollectedProductDataByPlatform(e, n);
      i = t.productData;
      r = t.context;
    }
    const { mergedConfig: s, moveConfigMeta: a } =
      await this.resolveMoveConfigForPlatform(e, {
        ...n,
        productData: i,
      });
    if (!i) {
      return {
        detailData: null,
        mergedConfig: s,
        moveConfigMeta: a,
        context: r,
      };
    }
    const { mainImages: o, detailImages: l } =
      this.extractMainAndDetailImages(i);
    const c = this.pickBaseAttr(i);
    const u = this.safeParseNumber(
      i.price,
      this.safeParseNumber(i.originalPrice, 0),
    );
    const d = {
      title: i.title || "",
      productId: i.productId || "",
      goods_id: i.productId || "",
      goods_url: i.productUrl || "",
      platform: i.platform || "",
      category_id: i.categoryId || "",
      category_name: i.categoryName || "",
      categoryName: i.categoryName || "",
      shopName: i.shopName || "",
      main_img: o,
      detail_img: l,
      detail_text:
        i.description && i.description.text ? [i.description.text] : [],
      base_attr: c,
      sku_sort: i.sku_sort || [],
      sku_price: i.sku_price || {},
      sku_subPrice: i.sku_subPrice || {},
      sku_key: i.sku_key || {},
      sku_img: i.sku_img || {},
      specList: i.specList || [],
      skuList: i.skuList || [],
      price: u,
      originalPrice: this.safeParseNumber(i.originalPrice, u),
      movingConfig: s,
      moveConfigMeta: a,
    };
    return {
      detailData: d,
      mergedConfig: s,
      moveConfigMeta: a,
      context: r,
    };
  }
  async navigateToPublish(e = {}) {
    const t = this.getPublishUrl();
    if (!t) {
      throw new Error(`${this.platform} 平台发布页面URL未配置`);
    }
    if (e.newTab !== false) {
      window.open(t, "_blank");
    } else {
      window.location.href = t;
    }
    return true;
  }
  getPublishUrl() {
    return null;
  }
  canPublish(e) {
    const t = this.getPublishUrl();
    if (!t) {
      return false;
    }
    try {
      const n = new URL(e);
      const r = new URL(t);
      const i = n.hostname === r.hostname;
      const s = n.pathname.includes(r.pathname.split("?")[0]);
      return i && s;
    } catch (n) {
      return false;
    }
  }
  async runDebugTest(e = {}) {
    const t = {
      platform: this.platform,
      pageType: "publish",
      timestamp: new Date().toISOString(),
      tests: [],
      summary: {
        total: 0,
        passed: 0,
        failed: 0,
        warnings: 0,
      },
    };
    try {
      this.addDebugTest(t, "basic_detection", "基础页面检测", () => ({
        success: true,
        message: `当前页面: ${window.location.href}`,
        details: {
          url: window.location.href,
          domain: window.location.hostname,
          platform: this.platform,
        },
      }));
      this.addDebugTest(t, "form_detection", "表单元素检测", () => {
        const e = document.querySelectorAll("form");
        const t = document.querySelectorAll("input, textarea, select");
        return {
          success: e.length > 0 || t.length > 0,
          message: `找到${e.length}个表单，${t.length}个输入元素`,
          details: {
            forms: e.length,
            inputs: t.length,
          },
        };
      });
      this.addDebugTest(t, "script_env", "脚本环境检测", () => {
        const e = {
          jquery: typeof window.$ !== "undefined",
          vue: typeof window.Vue !== "undefined",
          react: typeof window.React !== "undefined",
        };
        const t = Object.keys(e).filter((t) => e[t]);
        return {
          success: t.length > 0,
          message: `检测到${t.length}个可用库: ${t.join(", ")}`,
          details: e,
        };
      });
      return t;
    } catch (n) {
      t.error = n.message;
      return t;
    }
  }
  addDebugTest(e, t, n, r) {
    try {
      const i = r();
      e.tests.push({
        id: t,
        name: n,
        ...i,
        timestamp: new Date().toISOString(),
      });
      e.summary.total++;
      if (i.success) {
        e.summary.passed++;
      } else {
        e.summary.failed++;
      }
      if (i.warning) {
        e.summary.warnings++;
      }
    } catch (i) {
      e.tests.push({
        id: t,
        name: n,
        success: false,
        message: `测试执行失败: ${i.message}`,
        error: i.message,
        timestamp: new Date().toISOString(),
      });
      e.summary.total++;
      e.summary.failed++;
    }
  }
  async notifyPopUp() {
    try {
      const e = await Promise.resolve()
        .then(require.bind(require, 371))
        .then((e) => e.default)
        .catch((e) => null);
      if (!e) {
        return "confirm";
      }
      const t = window.Vue;
      if (!t) {
        return "confirm";
      }
      const r = t.extend(e);
      const i = new r();
      i.$mount();
      document.body.appendChild(i.$el);
      const s = await i.show(this.platform);
      setTimeout(() => {
        if (i.$el && i.$el.parentNode) {
          document.body.removeChild(i.$el);
        }
        i.$destroy();
      }, 300);
      return s;
    } catch (e) {
      return "confirm";
    }
  }
  async checkVideoRedirect(e) {
    return e;
  }
  parseFileSize(e) {
    const t = e.toLowerCase().trim();
    const n = parseFloat(t);
    if (t.endsWith("m")) {
      return n * 1024 * 1024;
    } else if (t.endsWith("k")) {
      return n * 1024;
    } else if (t.endsWith("g")) {
      return n * 1024 * 1024 * 1024;
    } else {
      return n;
    }
  }
  CropImageRatio(e, t, n, r, i, s) {
    return new Promise((a) => {
      const o = new Image();
      o.src = URL.createObjectURL(new Blob([e]));
      o.onload = async () => {
        const e = o.naturalWidth;
        const l = o.naturalHeight;
        const c = document.createElement("canvas");
        const u = c.getContext("2d");
        let d = e;
        let p = l;
        if (i === ">=") {
          d = Math.max(e, t);
        } else if (i === "<=") {
          d = Math.min(e, t);
        }
        if (s === ">=") {
          p = Math.max(l, n);
        } else if (s === "<=") {
          p = Math.min(l, n);
        }
        c.width = d;
        c.height = p;
        u.fillStyle = "white";
        u.fillRect(0, 0, d, p);
        let h = 0;
        let f = 0;
        let m = e;
        let g = l;
        let y = 0;
        let _ = 0;
        let w = e;
        let b = l;
        if (i === ">=" && e < t) {
          y = (d - e) / 2;
          w = e;
        } else if (i === "<=" && e > t) {
          h = (e - t) / 2;
          m = t;
          w = t;
        }
        if (s === ">=" && l < n) {
          _ = (p - l) / 2;
          b = l;
        } else if (s === "<=" && l > n) {
          f = 0;
          g = n;
          b = n;
        }
        u.drawImage(o, h, f, m, g, y, _, w, b);
        URL.revokeObjectURL(o.src);
        const v = this.parseFileSize(r);
        const k = await this.applyFileSizeLimit(c, v, t, n);
        a(k);
      };
      o.onerror = () => {
        URL.revokeObjectURL(o.src);
        a(e);
      };
    });
  }
  CropImageRatioOne(e, t, n, r) {
    return new Promise((i) => {
      const s = new Image();
      s.src = URL.createObjectURL(new Blob([e]));
      s.onload = async () => {
        const e = s.naturalWidth;
        const a = s.naturalHeight;
        const o = e === a;
        const l = e >= t && a >= n;
        if (o && l) {
          const t = document.createElement("canvas");
          t.width = e;
          t.height = a;
          const n = t.getContext("2d");
          n.drawImage(s, 0, 0);
          URL.revokeObjectURL(s.src);
          const o = this.parseFileSize(r);
          const l = await this.applyFileSizeLimit(t, o);
          i(l);
          return;
        }
        const c = document.createElement("canvas");
        const u = c.getContext("2d");
        const d = Math.max(t, n);
        let p;
        let h;
        let f;
        c.width = d;
        c.height = d;
        u.fillStyle = "white";
        u.fillRect(0, 0, d, d);
        if (e >= d && a >= d) {
          p = Math.min(d / e, d / a);
          h = e * p;
          f = a * p;
        } else if (e < d || a < d) {
          h = e;
          f = a;
          if (e > d || a > d) {
            p = Math.min(d / e, d / a);
            h = e * p;
            f = a * p;
          }
        }
        const m = (d - h) / 2;
        const g = (d - f) / 2;
        u.drawImage(s, 0, 0, e, a, m, g, h, f);
        URL.revokeObjectURL(s.src);
        const y = this.parseFileSize(r);
        const _ = await this.applyFileSizeLimit(c, y, d, d);
        i(_);
      };
      s.onerror = () => {
        URL.revokeObjectURL(s.src);
        i(e);
      };
    });
  }
  CropImageRatioThree(e, t, n, r) {
    return new Promise((i) => {
      const s = new Image();
      s.src = URL.createObjectURL(new Blob([e]));
      s.onload = async () => {
        const e = s.naturalWidth;
        const a = s.naturalHeight;
        const o = 3 / 4;
        const l = e / a;
        const c = Math.abs(l - o) < 0.001;
        const u = e >= t && a >= n;
        if (c && u) {
          const t = document.createElement("canvas");
          t.width = e;
          t.height = a;
          const n = t.getContext("2d");
          n.drawImage(s, 0, 0);
          URL.revokeObjectURL(s.src);
          const o = this.parseFileSize(r);
          const l = await this.applyFileSizeLimit(t, o);
          i(l);
          return;
        }
        const d = document.createElement("canvas");
        const p = d.getContext("2d");
        let h;
        let f;
        let m = t;
        let g = n;
        if (m / g !== o) {
          g = Math.round(m / o);
        }
        d.width = m;
        d.height = g;
        p.fillStyle = "white";
        p.fillRect(0, 0, m, g);
        if (e >= m && a >= g) {
          const t = Math.min(m / e, g / a);
          h = e * t;
          f = a * t;
        } else {
          h = e;
          f = a;
          if (e > m || a > g) {
            const t = Math.min(m / e, g / a);
            h = e * t;
            f = a * t;
          }
        }
        const y = (m - h) / 2;
        const _ = (g - f) / 2;
        p.drawImage(s, 0, 0, e, a, y, _, h, f);
        URL.revokeObjectURL(s.src);
        const w = this.parseFileSize(r);
        const b = await this.applyFileSizeLimit(d, w, m, g);
        i(b);
      };
      s.onerror = () => {
        URL.revokeObjectURL(s.src);
        i(e);
      };
    });
  }
  CropImageRatioCustomize(e, t = "1:1", n = {}, r = "5m") {
    return new Promise((i) => {
      const s = new Image();
      s.src = URL.createObjectURL(new Blob([e]));
      s.onload = async () => {
        const e = s.naturalWidth;
        const a = s.naturalHeight;
        if (typeof n === "number") {
          n = {
            minWidth: n,
            minHeight: n,
          };
        }
        const {
          minWidth: o = null,
          maxWidth: l = null,
          minHeight: c = null,
          maxHeight: u = null,
        } = n;
        const d = t.split(":").map(Number);
        const p = d[0] || 1;
        const h = d[1] || 1;
        const f = p / h;
        let m;
        let g;
        if (f === 1) {
          const t = Math.max(e, a);
          m = t;
          g = t;
        } else {
          m = e;
          g = Math.round(e / f);
          if (g < a) {
            g = a;
            m = Math.round(a * f);
          }
        }
        if (l !== null && m > l) {
          m = l;
          g = Math.round(m / f);
        }
        if (u !== null && g > u) {
          g = u;
          m = Math.round(g * f);
          if (l !== null && m > l) {
            m = l;
            g = Math.round(m / f);
          }
        }
        if (o !== null && m < o) {
          m = o;
          g = Math.round(m / f);
          if (u !== null && g > u) {
            g = u;
            m = Math.round(g * f);
          }
        }
        if (c !== null && g < c) {
          g = c;
          m = Math.round(g * f);
          if (l !== null && m > l) {
            m = l;
            g = Math.round(m / f);
          }
        }
        const y = Math.min(m / e, g / a);
        const _ = Math.round(e * y);
        const w = Math.round(a * y);
        const b = Math.round((m - _) / 2);
        const v = Math.round((g - w) / 2);
        const k = document.createElement("canvas");
        k.width = m;
        k.height = g;
        const S = k.getContext("2d");
        S.fillStyle = "white";
        S.fillRect(0, 0, m, g);
        S.drawImage(s, 0, 0, e, a, b, v, _, w);
        URL.revokeObjectURL(s.src);
        const x = this.parseFileSize(r);
        const C = await this.applyFileSizeLimit(k, x, m, g);
        i(C);
      };
      s.onerror = () => {
        URL.revokeObjectURL(s.src);
        i(e);
      };
    });
  }
  ScaleImageToFit(e, t = {}, n = "5m") {
    return new Promise((r) => {
      const i = new Image();
      i.src = URL.createObjectURL(new Blob([e]));
      i.onload = async () => {
        const e = i.naturalWidth;
        const s = i.naturalHeight;
        const {
          minWidth: a = null,
          maxWidth: o = null,
          minHeight: l = null,
          maxHeight: c = null,
        } = t;
        let u = 1;
        if (c !== null && s * u > c) {
          u = Math.min(u, c / s);
        }
        if (o !== null && e * u > o) {
          u = Math.min(u, o / e);
        }
        if (a !== null && e * u < a) {
          const t = a / e;
          const n = e * t;
          const r = s * t;
          if ((o === null || n <= o) && (c === null || r <= c)) {
            u = Math.max(u, t);
          }
        }
        if (l !== null && s * u < l) {
          const t = l / s;
          const n = e * t;
          const r = s * t;
          if ((o === null || n <= o) && (c === null || r <= c)) {
            u = Math.max(u, t);
          }
        }
        const d = Math.round(e * u);
        const p = Math.round(s * u);
        const h = document.createElement("canvas");
        h.width = d;
        h.height = p;
        const f = h.getContext("2d");
        f.drawImage(i, 0, 0, e, s, 0, 0, d, p);
        URL.revokeObjectURL(i.src);
        const m = this.parseFileSize(n);
        const g = await this.applyFileSizeLimit(h, m, d, p);
        r(g);
      };
      i.onerror = () => {
        URL.revokeObjectURL(i.src);
        r(e);
      };
    });
  }
  async applyFileSizeLimit(e, t, n = null, r = null) {
    let i = 0.95;
    let s = await new Promise((t) => {
      e.toBlob(t, "image/jpeg", i);
    });
    if (s.size <= t) {
      return s;
    }
    const a = 0.5;
    let o = a;
    let l = 0.95;
    let c = s;
    let u = i;
    for (let d = 0; d < 10; d++) {
      i = (o + l) / 2;
      s = await new Promise((t) => {
        e.toBlob(t, "image/jpeg", i);
      });
      if (s.size <= t) {
        c = s;
        u = i;
        o = i;
        if (s.size >= t * 0.9) {
          break;
        }
      } else {
        l = i;
      }
      if (l - o < 0.01) {
        break;
      }
    }
    if (c.size > t) {
      if (n && r) {
        const t = document.createElement("canvas");
        t.width = n;
        t.height = r;
        const i = t.getContext("2d");
        i.fillStyle = "white";
        i.fillRect(0, 0, n, r);
        const s = Math.min(n / e.width, r / e.height);
        const o = e.width * s;
        const l = e.height * s;
        const u = (n - o) / 2;
        const d = (r - l) / 2;
        i.drawImage(e, 0, 0, e.width, e.height, u, d, o, l);
        c = await new Promise((e) => {
          t.toBlob(e, "image/jpeg", a);
        });
      } else {
        let n = 0.9;
        const r = 480;
        while (c.size > t && e.width > r) {
          const i = Math.max(r, Math.floor(e.width * n));
          const s = Math.max(r, Math.floor(e.height * n));
          const o = document.createElement("canvas");
          o.width = i;
          o.height = s;
          const l = o.getContext("2d");
          l.fillStyle = "white";
          l.fillRect(0, 0, i, s);
          l.drawImage(e, 0, 0, e.width, e.height, 0, 0, i, s);
          c = await new Promise((e) => {
            o.toBlob(e, "image/jpeg", a);
          });
          if (c.size <= t || i <= r) {
            e.width = i;
            e.height = s;
            const t = e.getContext("2d");
            t.drawImage(o, 0, 0);
            break;
          }
        }
      }
    }
    return c;
  }
  _getClientInfo() {
    const e = navigator.userAgent;
    let t = "Unknown";
    if (/Windows NT/.test(e)) {
      const n = e.match(/Windows NT ([\d.]+)/);
      const r = {
        "10.0": "10",
        6.3: "8.1",
        6.2: "8",
        6.1: "7",
        "6.0": "Vista",
        5.1: "XP",
      };
      t = "Windows " + (n ? r[n[1]] || n[1] : "");
    } else if (/Mac OS X/.test(e)) {
      const n = e.match(/Mac OS X ([\d_]+)/);
      t = "macOS " + (n ? n[1].replace(/_/g, ".") : "");
    } else if (/Android/.test(e)) {
      const n = e.match(/Android ([\d.]+)/);
      t = "Android " + (n ? n[1] : "");
    } else if (/iPhone|iPad|iPod/.test(e)) {
      const n = e.match(/OS ([\d_]+)/);
      t = "iOS " + (n ? n[1].replace(/_/g, ".") : "");
    } else if (/Linux/.test(e)) {
      t = "Linux";
    }
    let n = "Unknown";
    let r = "";
    const i = [
      [/Edg\/([\d.]+)/, "Edge"],
      [/OPR\/([\d.]+)/, "Opera"],
      [/Chrome\/([\d.]+)/, "Chrome"],
      [/Firefox\/([\d.]+)/, "Firefox"],
      [/Version\/([\d.]+).*Safari/, "Safari"],
    ];
    for (const [s, a] of i) {
      const t = e.match(s);
      if (t) {
        n = a;
        r = t[1];
        break;
      }
    }
    return {
      os: t,
      browser: n,
      browserVersion: r,
    };
  }
  getExtensionPluginVersion() {
    if (window.ExtensionVersion) {
      return window.ExtensionVersion;
    } else {
      (0, l.zJ)({
        type: "get_manifest_version",
        data: {},
        fun: (e) => {
          if (e && e.result && e.result.data) {
            window.ExtensionVersion = e.result.data;
          }
        },
      });
      return "";
    }
  }
  submitErrorCollect(e, t, n) {
    const r = this._getClientInfo();
    const i = this.getExtensionPluginVersion();
    const s = {
      productData: e,
      error: t?.message || String(t),
      platform: n,
      ua: JSON.stringify(r),
      pluginVersion: i,
    };
    (0, o.apiPostJson)(
      "/plugin/api/move/keepErrorRecords",
      s,
      (e) => {
        if (e) {
          e.state;
        }
      },
      true,
      (e) => {},
    );
  }
  submitMoveResult(e, t, n) {
    const r = {
      progress: e,
      product: t,
      platform: n,
      statistics: {
        collect_goods_id: t.goods_id || t.productId,
        collect_goods_title: t.title,
        collect__cate_id: t.category_id,
        collect_cate_name: t.category || t.category_name,
        collect_platform: t.platform,
        move_platform: n,
        move_cate_id: "",
        move_cate_name: t?.move_platform_cateName || "",
      },
    };
    (0, o.apiPostJson)(
      "/plugin/api/move/keepMoveData",
      r,
      (e) => {
        if (e) {
          e.state;
        }
      },
      true,
      (e) => {},
    );
  }
  getProductStandardUrl(e, t) {
    if (!e || !t) {
      return "";
    }
    const n = {
      jd: `https://item.jd.com/${e}.html`,
      taobao: `https://item.taobao.com/item.htm?id=${e}`,
      tmall: `https://detail.tmall.com/item.htm?id=${e}`,
      1688: `https://detail.1688.com/offer/${e}.html?offerId=${e}`,
      pinduoduo: `https://mobile.yangkeduo.com/goods.html?goods_id=${e}`,
      douyin: `https://haohuo.jinritemai.com/views/product/item?id=${e}`,
    };
    return n[t] || "";
  }
  _blockUserClick() {
    if (!document.getElementById("__kdds-block-overlay")) {
      const e = document.createElement("div");
      e.id = "__kdds-block-overlay";
      e.style.cssText = [
        "position:fixed",
        "inset:0",
        "width:100vw",
        "height:100vh",
        "z-index:2147483647",
        "background:transparent",
        "cursor:not-allowed",
        "pointer-events:all",
      ].join(";");
      const t = (e) => {
        e.stopPropagation();
        e.preventDefault();
      };
      ["pointerdown", "pointerup", "mousedown", "mouseup", "click"].forEach(
        (n) => e.addEventListener(n, t, true),
      );
      document.body.appendChild(e);
      this._blockOverlayObserver = new MutationObserver((e) => {
        const t = document.getElementById("__kdds-block-overlay");
        if (t && document.body.lastElementChild !== t) {
          document.body.appendChild(t);
        }
      });
      this._blockOverlayObserver.observe(document.body, {
        childList: true,
      });
    }
    if (this._clickBlocker) {
      return;
    }
    this._clickBlocker = (e) => {
      if (e.isTrusted) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    };
    const e = ["pointerdown", "pointerup", "mousedown", "mouseup", "click"];
    e.forEach((e) => window.addEventListener(e, this._clickBlocker, true));
  }
  _unblockUserClick() {
    this._blockOverlayObserver?.disconnect();
    this._blockOverlayObserver = null;
    document.getElementById("__kdds-block-overlay")?.remove();
    if (!this._clickBlocker) {
      return;
    }
    const e = ["pointerdown", "pointerup", "mousedown", "mouseup", "click"];
    e.forEach((e) => window.removeEventListener(e, this._clickBlocker, true));
    this._clickBlocker = null;
  }
}
var p = d;

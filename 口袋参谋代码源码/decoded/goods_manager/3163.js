require.d(exports, {
  T: function () {
    return c;
  },
  A: function () {
    return u;
  },
});
require("./4114.js");
var r = require("./2473.js");
class i {
  constructor() {
    (0, r.A)(this, "platform", null);
    (0, r.A)(this, "displayName", null);
  }
  canCollect(e) {
    throw new Error("canCollect方法必须被实现");
  }
  async collect(e = {}) {
    throw new Error("collect方法必须被实现");
  }
  getConfig() {
    throw new Error("getConfig方法必须被实现");
  }
  validate(e) {
    throw new Error("validate方法必须被实现");
  }
  onProgress(e) {
    this.progressCallback = e;
  }
  reportProgress(e, t) {
    if (this.progressCallback) {
      this.progressCallback(e, t);
    }
  }
}
var s = require("./9762.js");
var a = require("./7948.js");
var o = require("./4200.js");
var l = require("./898.js");
require("./9264.js");
class c extends i {
  constructor(e) {
    super();
    this.platform = e;
    this.displayName = "";
    this.config = null;
    this.retryCount = 0;
    this.maxRetries = 3;
    this.progressCallback = null;
    this.storage = a.default;
  }
  async initialize() {
    if (!(await (0, l.isLoggedIn)())) {
      throw new Error("请先登录后再进行采集");
    }
    await this.loadConfig();
  }
  async loadConfig() {}
  async waitForElement(e, t = 10000, n = document) {
    return o.A.withRetry(
      async () =>
        new Promise((r, i) => {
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
        }),
      {
        maxRetries: 2,
        baseDelay: 1000,
        maxDelay: 5000,
      },
      {
        operation: "wait_for_element",
        platform: this.platform,
        selector: e,
      },
    );
  }
  safeExecute(e, t = null) {
    try {
      return e();
    } catch (n) {
      return t;
    }
  }
  extractText(e, t = document, n = {}) {
    const r = Array.isArray(e) ? e : [e];
    for (const s of r) {
      try {
        const e = t.querySelector(s);
        if (e) {
          let t = n.attribute ? e.getAttribute(n.attribute) : e.textContent;
          if (t) {
            t = t.trim();
            if (n.regex) {
              const e = t.match(n.regex);
              t = e ? e[1] || e[0] : t;
            }
            return t;
          }
        }
      } catch (i) {}
    }
    return null;
  }
  extractNumber(e, t = document, n = {}) {
    const r = this.extractText(e, t, n);
    if (!r) {
      return null;
    }
    const i = r.match(/[\d,.\-]+/);
    if (i) {
      const e = parseFloat(i[0].replace(/,/g, ""));
      if (isNaN(e)) {
        return null;
      } else {
        return e;
      }
    }
    return null;
  }
  extractImages(e, t = document, n = {}) {
    const r = Array.isArray(e) ? e : [e];
    const i = [];
    for (const a of r) {
      try {
        const e = t.querySelectorAll(a);
        e.forEach((e) => {
          let t = null;
          t = n.attribute
            ? e.getAttribute(n.attribute)
            : e.src ||
              e.getAttribute("data-src") ||
              e.getAttribute("data-original") ||
              e.getAttribute("data-lazy");
          if (t) {
            if (t.startsWith("//")) {
              t = "https:" + t;
            } else if (t.startsWith("/")) {
              t = window.location.origin + t;
            }
            if (!i.includes(t)) {
              i.push(t);
            }
          }
        });
      } catch (s) {}
    }
    return i;
  }
  async scrollToLoadContent(e = 5, t = 1000) {
    for (let n = 0; n < e; n++) {
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((e) => setTimeout(e, t));
      this.reportProgress(10 + (n / e) * 10, `滚动加载内容 ${n + 1}/${e}`);
    }
    window.scrollTo(0, 0);
  }
  createProductData() {
    const e = new s.A();
    e.platform = this.platform;
    e.sourceUrl = window.location.href;
    e.sourcePlatform = this.platform;
    e.collectTime = new Date().toISOString();
    return e;
  }
  async withRetry(e, t = "操作") {
    return o.A.withRetry(
      e,
      {
        maxRetries: this.maxRetries,
        baseDelay: 1000,
        maxDelay: 10000,
        exponentialBase: 2,
      },
      {
        operation: t,
        platform: this.platform,
        url: window.location.href,
      },
    );
  }
  async saveToStorage(e) {
    return o.A.withRetry(
      async () => {
        const t = e.storageKey;
        const n = e.getStorageData();
        await this.storage.setItem(t, n, 60);
        return t;
      },
      {
        maxRetries: 3,
        baseDelay: 500,
        maxDelay: 3000,
      },
      {
        operation: "save_to_storage",
        platform: this.platform,
        storageKey: e.storageKey,
      },
    );
  }
  async loadFromStorage(e) {
    try {
      const t = await this.storage.getItem(e);
      if (t) {
        return s.A.fromStorageData(t);
      } else {
        return null;
      }
    } catch (t) {
      return null;
    }
  }
  async checkVipPermission(e = 1) {
    if (!(await (0, l.isLoggedIn)())) {
      throw new Error("请先登录");
    }
    if (!(await (0, l.isVipUser)())) {
      throw new Error("此功能需要VIP权限");
    }
    return true;
  }
  async reportError(e, t, n = {}) {
    try {
      const r = new Error(t);
      r.name = e;
      await o.A.handleError(
        r,
        {
          operation: "collection",
          platform: this.platform,
          url: window.location.href,
          ...n,
        },
        "HIGH",
      );
    } catch (r) {}
  }
  validate(e) {
    const t = [];
    const n = [];
    if (!e.title) {
      t.push("商品标题不能为空");
    }
    if (!e.price || e.price <= 0) {
      t.push("商品价格无效");
    }
    if (!e.mainMedia || e.mainMedia.length === 0) {
      t.push("至少需要一张商品图片");
    }
    if (e.title && e.title.length < 10) {
      n.push("商品标题可能过短");
    }
    if (e.mainMedia && e.mainMedia.length < 3) {
      n.push("建议至少添加3张商品图片");
    }
    const r = e.calculateQuality();
    return {
      isValid: t.length === 0,
      score: r,
      errors: t,
      warnings: n,
      details: {
        titleCheck: !!e.title,
        priceCheck: e.price > 0,
        imageCheck: e.mainMedia && e.mainMedia.length > 0,
        qualityScore: r,
      },
    };
  }
  async runDebugTest(e = {}) {
    const t = {
      platform: this.platform,
      timestamp: new Date().toISOString(),
      tests: [],
      success: true,
      summary: {},
    };
    try {
      await this.testEnvironment(t);
      await this.testSelectors(t);
      await this.testPageElements(t);
      await this.testDataExtraction(t);
      return t;
    } catch (n) {
      t.success = false;
      t.error = n.message;
      return t;
    }
  }
  async testEnvironment(e) {
    const t = {
      name: "环境检测",
      results: [],
    };
    t.results.push({
      test: "URL检查",
      result: window.location.href,
      passed: true,
    });
    const n = window.location.hostname;
    t.results.push({
      test: "域名检查",
      result: n,
      passed: true,
    });
    t.results.push({
      test: "jQuery可用性",
      result: typeof window.$ !== "undefined",
      passed: typeof window.$ !== "undefined",
    });
    t.results.push({
      test: "用户登录状态",
      result: (0, l.isLoggedIn)(),
      passed: true,
    });
    e.tests.push(t);
  }
  async testSelectors(e) {
    const t = {
      name: "选择器测试",
      results: [],
    };
    const n = {
      body: "body",
      title: "title, h1",
      images: "img",
    };
    for (const [r, i] of Object.entries(n)) {
      const e = document.querySelectorAll(i);
      t.results.push({
        test: `${r}选择器`,
        selector: i,
        found: e.length,
        passed: e.length > 0,
      });
    }
    e.tests.push(t);
  }
  async testPageElements(e) {
    const t = {
      name: "页面元素测试",
      results: [],
    };
    const n = document.title;
    t.results.push({
      test: "页面标题",
      result: n,
      passed: !!n,
    });
    const r = document.querySelectorAll("img");
    t.results.push({
      test: "图片元素",
      result: `找到 ${r.length} 个图片`,
      passed: r.length > 0,
    });
    e.tests.push(t);
  }
  async testDataExtraction(e) {
    const t = {
      name: "数据提取测试",
      results: [],
    };
    const n = this.extractText("title, h1");
    t.results.push({
      test: "文本提取",
      result: n ? n.substring(0, 50) + "..." : null,
      passed: !!n,
    });
    const r = this.extractImages("img");
    t.results.push({
      test: "图片提取",
      result: `提取到 ${r.length} 张图片`,
      passed: r.length > 0,
    });
    const i = this.extractNumber("body", document, {
      regex: /\d+/,
    });
    t.results.push({
      test: "数字提取",
      result: i,
      passed: i !== null,
    });
    e.tests.push(t);
  }
  async checkVideoRedirect(e) {
    if (!e) {
      return null;
    }
    const t = e.replace("http://", "https://");
    return t;
  }
  testSelector(e, t) {
    const n = document.querySelectorAll(e);
    return {
      name: t || e,
      selector: e,
      found: n.length,
      passed: n.length > 0,
      sample: n.length > 0 ? n[0].textContent?.substring(0, 50) : null,
    };
  }
  evaluateTbFamilySkuPriceAnomalyWarnings(e) {
    try {
      if (!e || typeof e.addWarning !== "function") {
        return;
      }
      0;
      const t = e.sku_price;
      const n = e.sku_subPrice;
      const r = e.skuList;
      if (!t || typeof t !== "object") {
        return;
      }
      const i = Object.keys(t);
      if (i.length === 1 && i[0] === "default") {
        return;
      }
      if (!Array.isArray(r) || r.length === 0) {
        return;
      }
      const s = (e) => {
        if (e === undefined || e === null) {
          return true;
        }
        const t = String(e).trim();
        if (t === "") {
          return true;
        }
        const n = parseFloat(t);
        return !!Number.isNaN(n) || n === 0;
      };
      const a = (e, t) => {
        if (!e || !t || !Object.prototype.hasOwnProperty.call(e, t)) {
          return;
        }
        const n = e[t];
        if (n && typeof n === "object" && n.price !== undefined) {
          return n.price;
        } else {
          return n;
        }
      };
      let o = 0;
      const l = r.length;
      for (let e = 0; e < r.length; e += 1) {
        const i = r[e];
        const l =
          i && i.keyPath !== undefined && i.keyPath !== null && i.keyPath !== ""
            ? i.keyPath
            : i && i.propPath
              ? i.propPath
              : "";
        const c = a(t, l);
        const u = a(n, l);
        if (s(c) && s(u)) {
          o += 1;
        }
      }
      if (o < 1 || l < 1) {
        return;
      }
      const c =
        "价格检查异常。当前账号已被平台标记「封控」。可尝试刷新页面重试一次或更换设备、浏览器、账号再次尝试。";
      const u = `\nsku总数${l}条，异常数：${o}条。`;
      e.addWarning(c + u, "sku_price_anomaly");
    } catch (t) {}
  }
  getConfig() {
    return {
      platform: this.platform,
      displayName: this.displayName,
      version: "1.0.0",
      supportedDomains: [],
      selectors: {},
      strategies: {},
      limits: {
        maxImages: 20,
        maxRetries: this.maxRetries,
        timeout: 30000,
      },
    };
  }
}
var u = c;

require.d(exports, {
  Ay: function () {
    return s;
  },
});
var o = require("./491.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
function i(t) {
  if (!t || !t.type) {
    return;
  }
  const e = Date.now() + "" + Math.floor(Math.random() * 99 + 1);
  if (t.fun && typeof t.fun === "function") {
    window.funObj[e] = t.fun;
  }
  const n = {
    type: t.type,
    funId: e,
    data: t.data,
  };
  if (
    typeof chrome !== "undefined" &&
    chrome.runtime &&
    chrome.runtime.sendMessage
  ) {
    chrome.runtime.sendMessage(n, (t) => {
      if (chrome.runtime.lastError) {
        n.result = {
          success: false,
          error:
            chrome.runtime.lastError.message ||
            `Runtime error: ${chrome.runtime.lastError}`,
        };
      } else {
        n.result = t;
      }
      if (n && n.data && n.data.funId && window.funObj[n.data.funId]) {
        window.funObj[n.data.funId](n);
        setTimeout(() => {
          delete window.funObj[n.data.funId];
        }, 500);
      } else if (n.funId && window.funObj[n.funId]) {
        window.funObj[n.funId](n);
        setTimeout(() => {
          delete window.funObj[n.funId];
        }, 500);
      }
    });
  } else if (t.fun) {
    setTimeout(() => {
      t.fun({
        result: {
          error: "不在 Chrome 扩展环境中",
        },
      });
    }, 100);
  }
}
window.funObj = window.funObj || {};
class a {
  constructor() {
    this.cacheKey = "cj_app_config_2025";
    this.defaultCacheTime = 1800000;
    this.maxRetries = 3;
    this.retryDelay = 1000;
    this.isLoading = false;
    this.configPromise = null;
    this._configData = null;
    this._lastUpdate = 0;
    this.init();
  }
  async init() {
    try {
      const t = await this.getCachedData();
      if (t && this.isCacheValid(t)) {
        this._configData = t.data;
        this._lastUpdate = t.timestamp;
      } else {
        this.load().catch((t) => {});
      }
    } catch (t) {}
  }
  async load(t = {}) {
    const { forceRefresh: e = false, cacheTime: n = this.defaultCacheTime } = t;
    if (
      !e &&
      this._configData &&
      this.isCacheValid(
        {
          timestamp: this._lastUpdate,
        },
        n,
      )
    ) {
      return this._configData;
    }
    if (this.configPromise) {
      return this.configPromise;
    }
    this.configPromise = this.fetchConfigFromServer();
    try {
      const t = await this.configPromise;
      this.configPromise = null;
      return t;
    } catch (o) {
      this.configPromise = null;
      throw o;
    }
  }
  async getData(t = {}) {
    const e = await this.load(t);
    return e?.data || {};
  }
  async getConfig(t = {}) {
    return await this.load(t);
  }
  _getData() {
    return this._configData;
  }
  isReady() {
    return (
      this._getData() !== null &&
      this.isCacheValid({
        timestamp: this._lastUpdate,
      })
    );
  }
  get(t, e = null) {
    if (this._getData()) {
      return this.getNestedValue(this._getData(), t, e);
    } else {
      return e;
    }
  }
  async getAsync(t, e = null, n = {}) {
    try {
      const o = await this.load(n);
      return this.getNestedValue(o, t, e);
    } catch (o) {
      return e;
    }
  }
  async refresh() {
    return this.load({
      forceRefresh: true,
    });
  }
  async refreshData() {
    const t = await this.load({
      forceRefresh: true,
    });
    return t?.data || {};
  }
  async clearCache() {
    try {
      await this.setCachedData(null);
      this._configData = null;
      this._lastUpdate = 0;
    } catch (t) {}
  }
  getStatus() {
    return {
      isLoaded: !!this._getData(),
      isValid: this.isReady(),
      lastUpdate: this._lastUpdate,
      isLoading: this.isLoading,
    };
  }
  get titleName() {
    return this.get("data.titleName", "电商工具网");
  }
  get pluginName() {
    return this.get("data.pluginName", "工具插件");
  }
  get agentUrl() {
    return this.get("data.agentUrl", "");
  }
  get isVipEnabled() {
    return this.get("data.is_open_vip", false);
  }
  get isPluginEnabled() {
    return this.get("data.is_open_plugin", true);
  }
  get pluginImg() {
    return this.get("data.pluginImg", "");
  }
  get agentLogo() {
    return this.get("data.agentLogo", "");
  }
  get titleIcon() {
    return this.get("data.titleIcon", "");
  }
  get kfImg() {
    return this.get("data.kfImg", "");
  }
  get websiteType() {
    return this.get("data.website_type", 1);
  }
  get isUserRegisterEnabled() {
    return this.get("data.configData.switch_user_register", 0) === 1;
  }
  get isUserRechargeEnabled() {
    return this.get("data.switch_user_recharge", 0) === 1;
  }
  get isSmsLoginEnabled() {
    return this.get("data.is_switch_sms_login", false);
  }
  get rechargeAmount() {
    return this.get("data.configData.recharge_money", 30);
  }
  async fetchConfigFromServer() {
    this.isLoading = true;
    let t = null;
    for (let o = 1; o <= this.maxRetries; o++) {
      try {
        const t = await this.makeApiRequest();
        if (t && t.code === 0 && t.data) {
          const e = {
            data: t,
            timestamp: Date.now(),
          };
          this._configData = t;
          this._lastUpdate = e.timestamp;
          this.setCachedData(e).catch((t) => {});
          this.isLoading = false;
          return t;
        }
        throw new Error(`API返回错误: ${t?.msg || "未知错误"}`);
      } catch (n) {
        t = n;
        if (o < this.maxRetries) {
          await this.sleep(this.retryDelay * o);
        }
      }
    }
    this.isLoading = false;
    if (this._configData) {
      return this._configData;
    }
    const e = await this.getCachedData();
    if (e && e.data) {
      this._configData = e.data;
      this._lastUpdate = e.timestamp;
      return e.data;
    }
    throw new Error(`配置数据获取失败: ${t?.message || "网络错误"}`);
  }
  makeApiRequest() {
    return new Promise((t, e) => {
      (0, o.Vg)("/plugin/api/tools/config/new2025", {}, (n) => {
        if (n) {
          t(n);
        } else {
          e(new Error("API响应为空"));
        }
      });
    });
  }
  async getCachedData() {
    return new Promise((t) => {
      try {
        if (typeof i !== "function") {
          const e = localStorage.getItem(this.cacheKey);
          t(e ? JSON.parse(e) : null);
          return;
        }
        i({
          type: "get_storage",
          data: {
            [this.cacheKey]: null,
          },
          fun: (e) => {
            try {
              if (e && e.result && e.result.args) {
                const n = e.result.args[this.cacheKey];
                t(n ? JSON.parse(n) : null);
              } else {
                t(null);
              }
            } catch (n) {
              t(null);
            }
          },
        });
      } catch (e) {
        t(null);
      }
    });
  }
  async setCachedData(t) {
    return new Promise((e) => {
      try {
        if (typeof i !== "function") {
          if (t === null) {
            localStorage.removeItem(this.cacheKey);
          } else {
            localStorage.setItem(this.cacheKey, JSON.stringify(t));
          }
          e();
          return;
        }
        const n = {};
        n[this.cacheKey] = t === null ? "" : JSON.stringify(t);
        i({
          type: "set_storage",
          data: n,
          fun: (t) => {
            if (t && t.result) {
              t.result.msg;
            }
            e();
          },
        });
      } catch (n) {
        e();
      }
    });
  }
  isCacheValid(t, e = this.defaultCacheTime) {
    return Date.now() - t.timestamp < e;
  }
  getNestedValue(t, e, n = null) {
    const o = e.split(".");
    let i = t;
    for (const a of o) {
      if (!i || typeof i !== "object" || !(a in i)) {
        return n;
      }
      i = i[a];
    }
    return i;
  }
  sleep(t) {
    return new Promise((e) => setTimeout(e, t));
  }
}
const r = new a();
var s = r;

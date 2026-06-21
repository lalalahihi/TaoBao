var i = require("./491.js");
var n = require("./8287.js");
class o {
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
    const { forceRefresh: e = false, cacheTime: a = this.defaultCacheTime } = t;
    if (
      !e &&
      this._configData &&
      this.isCacheValid(
        {
          timestamp: this._lastUpdate,
        },
        a,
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
    } catch (i) {
      this.configPromise = null;
      throw i;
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
  async getAsync(t, e = null, a = {}) {
    try {
      const i = await this.load(a);
      return this.getNestedValue(i, t, e);
    } catch (i) {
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
    for (let i = 1; i <= this.maxRetries; i++) {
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
      } catch (a) {
        t = a;
        if (i < this.maxRetries) {
          await this.sleep(this.retryDelay * i);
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
      (0, i.apiGet)("/plugin/api/tools/config/new2025", {}, (a) => {
        if (a) {
          t(a);
        } else {
          e(new Error("API响应为空"));
        }
      });
    });
  }
  async getCachedData() {
    return new Promise((t) => {
      try {
        if (typeof n.zJ !== "function") {
          const e = localStorage.getItem(this.cacheKey);
          t(e ? JSON.parse(e) : null);
          return;
        }
        (0, n.zJ)({
          type: "get_storage",
          data: {
            [this.cacheKey]: null,
          },
          fun: (e) => {
            try {
              if (e && e.result && e.result.args) {
                const a = e.result.args[this.cacheKey];
                t(a ? JSON.parse(a) : null);
              } else {
                t(null);
              }
            } catch (a) {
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
        if (typeof n.zJ !== "function") {
          if (t === null) {
            localStorage.removeItem(this.cacheKey);
          } else {
            localStorage.setItem(this.cacheKey, JSON.stringify(t));
          }
          e();
          return;
        }
        const a = {};
        a[this.cacheKey] = t === null ? "" : JSON.stringify(t);
        (0, n.zJ)({
          type: "set_storage",
          data: a,
          fun: (t) => {
            if (t && t.result) {
              t.result.msg;
            }
            e();
          },
        });
      } catch (a) {
        e();
      }
    });
  }
  isCacheValid(t, e = this.defaultCacheTime) {
    return Date.now() - t.timestamp < e;
  }
  getNestedValue(t, e, a = null) {
    const i = e.split(".");
    let n = t;
    for (const o of i) {
      if (!n || typeof n !== "object" || !(o in n)) {
        return a;
      }
      n = n[o];
    }
    return n;
  }
  sleep(t) {
    return new Promise((e) => setTimeout(e, t));
  }
}
const r = new o();
exports.Ay = r;

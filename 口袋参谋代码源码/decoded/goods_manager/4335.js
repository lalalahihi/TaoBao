var r = require("./491.js");
var i = require("./8287.js");
class s {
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
      const e = await this.getCachedData();
      if (e && this.isCacheValid(e)) {
        this._configData = e.data;
        this._lastUpdate = e.timestamp;
      } else {
        this.load().catch((e) => {});
      }
    } catch (e) {}
  }
  async load(e = {}) {
    const { forceRefresh: t = false, cacheTime: n = this.defaultCacheTime } = e;
    if (
      !t &&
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
      const e = await this.configPromise;
      this.configPromise = null;
      return e;
    } catch (r) {
      this.configPromise = null;
      throw r;
    }
  }
  async getData(e = {}) {
    const t = await this.load(e);
    return t?.data || {};
  }
  async getConfig(e = {}) {
    return await this.load(e);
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
  get(e, t = null) {
    if (this._getData()) {
      return this.getNestedValue(this._getData(), e, t);
    } else {
      return t;
    }
  }
  async getAsync(e, t = null, n = {}) {
    try {
      const r = await this.load(n);
      return this.getNestedValue(r, e, t);
    } catch (r) {
      return t;
    }
  }
  async refresh() {
    return this.load({
      forceRefresh: true,
    });
  }
  async refreshData() {
    const e = await this.load({
      forceRefresh: true,
    });
    return e?.data || {};
  }
  async clearCache() {
    try {
      await this.setCachedData(null);
      this._configData = null;
      this._lastUpdate = 0;
    } catch (e) {}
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
    let e = null;
    for (let r = 1; r <= this.maxRetries; r++) {
      try {
        const e = await this.makeApiRequest();
        if (e && e.code === 0 && e.data) {
          const t = {
            data: e,
            timestamp: Date.now(),
          };
          this._configData = e;
          this._lastUpdate = t.timestamp;
          this.setCachedData(t).catch((e) => {});
          this.isLoading = false;
          return e;
        }
        throw new Error(`API返回错误: ${e?.msg || "未知错误"}`);
      } catch (n) {
        e = n;
        if (r < this.maxRetries) {
          await this.sleep(this.retryDelay * r);
        }
      }
    }
    this.isLoading = false;
    if (this._configData) {
      return this._configData;
    }
    const t = await this.getCachedData();
    if (t && t.data) {
      this._configData = t.data;
      this._lastUpdate = t.timestamp;
      return t.data;
    }
    throw new Error(`配置数据获取失败: ${e?.message || "网络错误"}`);
  }
  makeApiRequest() {
    return new Promise((e, t) => {
      (0, r.apiGet)("/plugin/api/tools/config/new2025", {}, (n) => {
        if (n) {
          e(n);
        } else {
          t(new Error("API响应为空"));
        }
      });
    });
  }
  async getCachedData() {
    return new Promise((e) => {
      try {
        if (typeof i.zJ !== "function") {
          const t = localStorage.getItem(this.cacheKey);
          e(t ? JSON.parse(t) : null);
          return;
        }
        (0, i.zJ)({
          type: "get_storage",
          data: {
            [this.cacheKey]: null,
          },
          fun: (t) => {
            try {
              if (t && t.result && t.result.args) {
                const n = t.result.args[this.cacheKey];
                e(n ? JSON.parse(n) : null);
              } else {
                e(null);
              }
            } catch (n) {
              e(null);
            }
          },
        });
      } catch (t) {
        e(null);
      }
    });
  }
  async setCachedData(e) {
    return new Promise((t) => {
      try {
        if (typeof i.zJ !== "function") {
          if (e === null) {
            localStorage.removeItem(this.cacheKey);
          } else {
            localStorage.setItem(this.cacheKey, JSON.stringify(e));
          }
          t();
          return;
        }
        const n = {};
        n[this.cacheKey] = e === null ? "" : JSON.stringify(e);
        (0, i.zJ)({
          type: "set_storage",
          data: n,
          fun: (e) => {
            if (e && e.result) {
              e.result.msg;
            }
            t();
          },
        });
      } catch (n) {
        t();
      }
    });
  }
  isCacheValid(e, t = this.defaultCacheTime) {
    return Date.now() - e.timestamp < t;
  }
  getNestedValue(e, t, n = null) {
    const r = t.split(".");
    let i = e;
    for (const s of r) {
      if (!i || typeof i !== "object" || !(s in i)) {
        return n;
      }
      i = i[s];
    }
    return i;
  }
  sleep(e) {
    return new Promise((t) => setTimeout(t, e));
  }
}
const a = new s();
exports.Ay = a;

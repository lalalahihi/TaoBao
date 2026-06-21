require.d(exports, {
  BackgroundIndexedDB: function () {
    return r;
  },
  VueIndexedDBMixin: function () {
    return s;
  },
});
class r {
  constructor() {
    this.isAvailable = this.checkAvailability();
    this.defaultTimeout = 10000;
    this.stats = {
      totalOperations: 0,
      successCount: 0,
      errorCount: 0,
      totalLatency: 0,
      avgLatency: 0,
    };
    this.cache = new Map();
    this.cacheTimeout = 300000;
  }
  checkAvailability() {
    try {
      return (
        !!window.chrome &&
        !!window.chrome.runtime &&
        !!window.chrome.runtime.sendMessage
      );
    } catch (e) {
      return false;
    }
  }
  sendBackgroundMessage(e, t = {}, n = this.defaultTimeout) {
    if (!this.isAvailable) {
      return Promise.reject(new Error("Chrome Extension环境不可用"));
    }
    const r = performance.now();
    this.stats.totalOperations++;
    return new Promise((i, s) => {
      const a = setTimeout(() => {
        this.stats.errorCount++;
        s(new Error(`操作超时 (${n}ms): ${e}`));
      }, n);
      try {
        chrome.runtime.sendMessage(
          {
            type: e,
            data: t,
            timestamp: Date.now(),
          },
          (e) => {
            clearTimeout(a);
            const t = performance.now() - r;
            this.updateStats(t, !chrome.runtime.lastError && e?.success);
            if (chrome.runtime.lastError) {
              this.stats.errorCount++;
              s(
                new Error(`Runtime Error: ${chrome.runtime.lastError.message}`),
              );
              return;
            }
            if (e && e.success) {
              this.stats.successCount++;
              i(e.data || e.result || true);
            } else {
              this.stats.errorCount++;
              const t = e?.error || e?.message || "未知错误";
              s(new Error(t));
            }
          },
        );
      } catch (o) {
        clearTimeout(a);
        this.stats.errorCount++;
        s(o);
      }
    });
  }
  updateStats(e) {
    this.stats.totalLatency += e;
    this.stats.avgLatency =
      this.stats.totalLatency / this.stats.totalOperations;
  }
  async setItem(e, t, n = null) {
    try {
      const r = await this.sendBackgroundMessage("indexeddb_set", {
        key: String(e),
        value: t,
        expireMinutes: n,
      });
      this.updateCache(e, t, n);
      return r;
    } catch (r) {
      throw r;
    }
  }
  async getItem(e, t = null, n = {}) {
    try {
      if (n.useCache === true) {
        const t = this.getFromCache(e);
        if (t !== null) {
          return t;
        }
      }
      const r = await this.sendBackgroundMessage("indexeddb_get", {
        key: String(e),
      });
      if (r !== null && r !== undefined) {
        if (n.useCache === true) {
          this.updateCache(e, r);
        }
        return r;
      } else {
        return t;
      }
    } catch (r) {
      return t;
    }
  }
  async removeItem(e) {
    try {
      const t = await this.sendBackgroundMessage("indexeddb_remove", {
        key: String(e),
      });
      this.cache.delete(e);
      return t;
    } catch (t) {
      throw t;
    }
  }
  async clear() {
    try {
      const e = await this.sendBackgroundMessage("indexeddb_clear");
      this.cache.clear();
      return e;
    } catch (e) {
      throw e;
    }
  }
  async getAllKeys() {
    try {
      const e = await this.sendBackgroundMessage("indexeddb_getAllKeys");
      return e;
    } catch (e) {
      throw e;
    }
  }
  async getStats() {
    try {
      const e = await this.sendBackgroundMessage("indexeddb_getStats");
      const t = {
        ...e,
        performance: {
          totalOperations: this.stats.totalOperations,
          successCount: this.stats.successCount,
          errorCount: this.stats.errorCount,
          successRate:
            this.stats.totalOperations > 0
              ? (
                  (this.stats.successCount / this.stats.totalOperations) *
                  100
                ).toFixed(2) + "%"
              : "0%",
          avgLatency: Math.round(this.stats.avgLatency * 100) / 100 + "ms",
        },
        cache: {
          size: this.cache.size,
          hitRate: "N/A",
        },
      };
      return t;
    } catch (e) {
      throw e;
    }
  }
  async cleanExpired() {
    try {
      const e = await this.sendBackgroundMessage("indexeddb_cleanExpired");
      this.cleanExpiredCache();
      return e;
    } catch (e) {
      throw e;
    }
  }
  async hasItem(e, t = {}) {
    try {
      if (t.useCache === true && this.cache.has(e)) {
        const t = this.cache.get(e);
        if (!this.isCacheExpired(t)) {
          return true;
        }
      }
      const n = await this.getItem(e, Symbol("not-found"), t);
      return n !== Symbol.for("not-found");
    } catch (n) {
      return false;
    }
  }
  clearCache(e) {
    if (this.cache.has(e)) {
      this.cache.delete(e);
    }
  }
  clearAllCache() {
    this.cache.size;
    this.cache.clear();
  }
  async setCache(e, t, n = 30) {
    return this.setItem(e, t, n);
  }
  async getCache(e, t = null) {
    return this.getItem(e, t, {
      useCache: true,
    });
  }
  async setMultiple(e) {
    try {
      const t = await this.sendBackgroundMessage("indexeddb_setMultiple", {
        items: e,
      });
      e.forEach((e) => {
        this.updateCache(e.key, e.value, e.expireMinutes);
      });
      return t;
    } catch (t) {
      throw t;
    }
  }
  updateCache(e, t, n = null) {
    const r = n ? Date.now() + n * 60 * 1000 : Date.now() + this.cacheTimeout;
    this.cache.set(e, {
      value: t,
      expireTime: r,
      createTime: Date.now(),
    });
  }
  getFromCache(e) {
    if (!this.cache.has(e)) {
      return null;
    }
    const t = this.cache.get(e);
    if (this.isCacheExpired(t)) {
      this.cache.delete(e);
      return null;
    } else {
      return t.value;
    }
  }
  isCacheExpired(e) {
    return Date.now() > e.expireTime;
  }
  cleanExpiredCache() {
    const e = Date.now();
    for (const [t, n] of this.cache.entries()) {
      if (e > n.expireTime) {
        this.cache.delete(t);
      }
    }
  }
  getCacheInfo() {
    const e = Date.now();
    let t = 0;
    let n = 0;
    for (const r of this.cache.values()) {
      if (e > r.expireTime) {
        n++;
      } else {
        t++;
      }
    }
    return {
      total: this.cache.size,
      valid: t,
      expired: n,
    };
  }
  static getVueMixin() {
    return {
      created() {
        this.$indexedDB = new r();
      },
    };
  }
  static createNamespaced(e) {
    const t = new r();
    const n = t.setItem.bind(t);
    const i = t.getItem.bind(t);
    const s = t.removeItem.bind(t);
    const a = t.hasItem.bind(t);
    t.setItem = (t, r, i) => n(`${e}:${t}`, r, i);
    t.getItem = (t, n, r) => i(`${e}:${t}`, n, r);
    t.removeItem = (t) => s(`${e}:${t}`);
    t.hasItem = (t, n) => a(`${e}:${t}`, n);
    t.setCache = (e, n, r = 30) => t.setItem(e, n, r);
    t.getCache = (e, n = null) => t.getItem(e, n);
    return t;
  }
}
const i = new r();
const s = r.getVueMixin();
exports.default = i;

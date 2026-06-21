require.d(exports, {
  StorageService: function () {
    return o;
  },
});
import * as r from "./2473.js";
require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
import * as i from "./7948.js";
import * as s from "./9762.js";
import * as a from "./2655.js";
class o {
  constructor() {
    this.storage = i.default;
    this.prefixes = {
      product: "goods_manager_product_",
      collection: "goods_manager_collection_",
      publish: "goods_manager_publish_",
      workflow: "goods_manager_workflow_",
      history: "goods_manager_history_",
      cache: "goods_manager_cache_",
    };
    this.defaultExpiry = {
      product: 60,
      collection: 30,
      publish: 1440,
      workflow: 10080,
      history: 43200,
      cache: 60,
    };
    this.retryConfig = {
      maxRetries: 3,
      retryDelay: 1000,
      backoffMultiplier: 2,
    };
  }
  async saveProductData(e, t = null) {
    if (!(e instanceof s.A)) {
      throw new Error("数据必须是 ProductData 实例");
    }
    const n = e.storageKey;
    const r = this.prefixes.product + n;
    const i = t || this.defaultExpiry.product;
    const a = {
      ...e.getStorageData(),
      savedAt: new Date().toISOString(),
      version: "1.0.0",
    };
    try {
      await this.retryOperation(() =>
        this.storage.sendBackgroundMessage("indexeddb_set", {
          key: r,
          value: a,
          expireMinutes: i,
        }),
      );
      return n;
    } catch (o) {
      if (this.isExtensionContextError(o)) {
        try {
          this.saveToLocalStorage(r, a, i);
          return n;
        } catch (l) {}
      }
      throw new Error(`商品数据保存失败: ${o.message}`);
    }
  }
  async loadProductData(e) {
    const t = this.prefixes.product + e;
    try {
      const e = await this.retryOperation(() =>
        this.storage.sendBackgroundMessage("indexeddb_get", {
          key: t,
        }),
      );
      if (!e) {
        return null;
      }
      const n = s.A.fromStorageData(e);
      return n;
    } catch (n) {
      if (this.isExtensionContextError(n)) {
        const e = this.loadFromLocalStorage(t);
        if (e) {
          return s.A.fromStorageData(e);
        }
      }
      return null;
    }
  }
  async getProductByPlatformId(e, t) {
    const n = `${e}_${t}`;
    return await this.loadProductData(n);
  }
  async saveProductByPlatformId(e, t, n, r = null) {
    n.platform = e;
    n.productId = t;
    n.updateStorageKey();
    return await this.saveProductData(n, r);
  }
  async saveCollectionResult(e, t, n = {}) {
    const r = Date.now();
    const i = `${r}_${this.generateUrlHash(e)}`;
    const s = this.prefixes.collection + i;
    const a = {
      sourceUrl: e,
      productData: t.getStorageData(),
      metadata: {
        ...n,
        collectionTime: new Date().toISOString(),
        platform: t.platform,
        quality: t.calculateQuality(),
        version: "1.0.0",
      },
    };
    try {
      await this.retryOperation(() =>
        this.storage.sendBackgroundMessage("indexeddb_set", {
          key: s,
          value: a,
          expireMinutes: this.defaultExpiry.collection,
        }),
      );
      return i;
    } catch (o) {
      if (this.isExtensionContextError(o)) {
        try {
          this.saveToLocalStorage(s, a, this.defaultExpiry.collection);
          return i;
        } catch (l) {}
      }
      throw new Error(`采集结果保存失败: ${o.message}`);
    }
  }
  async savePublishResult(e, t = null) {
    const n = Date.now();
    const r = `${n}_${e.platform}`;
    const i = this.prefixes.publish + r;
    try {
      const n = {
        ...e.toStorageData(),
        productKey: t,
        savedAt: new Date().toISOString(),
        version: "1.0.0",
      };
      await this.storage.sendBackgroundMessage("indexeddb_set", {
        key: i,
        value: n,
        expireMinutes: this.defaultExpiry.publish,
      });
      return r;
    } catch (s) {
      throw new Error(`发布结果保存失败: ${s.message}`);
    }
  }
  async loadPublishResult(e) {
    const t = this.prefixes.publish + e;
    try {
      const e = await this.storage.sendBackgroundMessage("indexeddb_get", {
        key: t,
      });
      if (!e) {
        return null;
      }
      const n = a.A.fromStorageData(e);
      return n;
    } catch (n) {
      return null;
    }
  }
  async saveWorkflowRecord(e) {
    const t = e.id || `workflow_${Date.now()}`;
    const n = this.prefixes.workflow + t;
    try {
      const r = {
        ...e,
        savedAt: new Date().toISOString(),
        version: "1.0.0",
      };
      await this.storage.sendBackgroundMessage("indexeddb_set", {
        key: n,
        value: r,
        expireMinutes: this.defaultExpiry.workflow,
      });
      return t;
    } catch (r) {
      throw new Error(`工作流记录保存失败: ${r.message}`);
    }
  }
  async getHistoryList(e = "product", t = 20) {
    try {
      const r = await this.storage.sendBackgroundMessage(
        "indexeddb_getAllKeys",
      );
      const i = this.prefixes[e];
      const s = r.filter((e) => e.startsWith(i));
      const a = s
        .sort((e, t) => {
          const n = this.extractTimestamp(e, i);
          const r = this.extractTimestamp(t, i);
          return r - n;
        })
        .slice(0, t);
      const o = [];
      for (const t of a) {
        try {
          const n = await this.storage.sendBackgroundMessage("indexeddb_get", {
            key: t,
          });
          if (n) {
            o.push({
              key: t.replace(i, ""),
              type: e,
              data: n,
              timestamp: this.extractTimestamp(t, i),
            });
          }
        } catch (n) {}
      }
      return o;
    } catch (n) {
      return [];
    }
  }
  async cleanExpiredData() {
    try {
      const e = await this.storage.sendBackgroundMessage(
        "indexeddb_cleanExpired",
      );
      return {
        success: true,
        cleanedCount: e.cleanedCount || 0,
        message: "过期数据清理完成",
      };
    } catch (e) {
      return {
        success: false,
        cleanedCount: 0,
        message: `清理失败: ${e.message}`,
      };
    }
  }
  async cacheData(e, t, n = null) {
    const r = this.prefixes.cache + e;
    const i = n || this.defaultExpiry.cache;
    try {
      await this.storage.sendBackgroundMessage("indexeddb_set", {
        key: r,
        value: {
          data: t,
          cachedAt: new Date().toISOString(),
          version: "1.0.0",
        },
        expireMinutes: i,
      });
    } catch (s) {
      throw new Error(`数据缓存失败: ${s.message}`);
    }
  }
  async getCachedData(e, t = null) {
    const n = this.prefixes.cache + e;
    try {
      const e = await this.storage.sendBackgroundMessage("indexeddb_get", {
        key: n,
      });
      if (e && e.data !== undefined) {
        return e.data;
      } else {
        return t;
      }
    } catch (r) {
      return t;
    }
  }
  async removeCachedData(e) {
    const t = this.prefixes.cache + e;
    try {
      await this.storage.sendBackgroundMessage("indexeddb_remove", {
        key: t,
      });
      return true;
    } catch (n) {
      return false;
    }
  }
  async deleteData(e, t) {
    const n = this.prefixes[e];
    if (!n) {
      throw new Error(`不支持的数据类型: ${e}`);
    }
    const r = n + t;
    try {
      await this.storage.sendBackgroundMessage("indexeddb_remove", {
        key: r,
      });
      return true;
    } catch (i) {
      return false;
    }
  }
  async getStorageStats() {
    try {
      const e = await this.storage.sendBackgroundMessage("indexeddb_getStats");
      const t = await this.storage.sendBackgroundMessage(
        "indexeddb_getAllKeys",
      );
      const n = {};
      Object.entries(this.prefixes).forEach(([e, r]) => {
        n[e] = t.filter((e) => e.startsWith(r)).length;
      });
      return {
        ...e,
        typeStats: n,
        totalManagedItems: Object.values(n).reduce((e, t) => e + t, 0),
      };
    } catch (e) {
      return {
        error: e.message,
        typeStats: {},
        totalManagedItems: 0,
      };
    }
  }
  async backupData(e = "all", t = 100) {
    try {
      const n = {
        timestamp: new Date().toISOString(),
        version: "1.0.0",
        type: e,
        data: {},
      };
      if (e === "all") {
        for (const [e] of Object.entries(this.prefixes)) {
          const r = await this.getHistoryList(e, t);
          n.data[e] = r;
        }
      } else {
        const r = await this.getHistoryList(e, t);
        n.data[e] = r;
      }
      return n;
    } catch (n) {
      throw new Error(`数据备份失败: ${n.message}`);
    }
  }
  generateUrlHash(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) {
      const r = e.charCodeAt(n);
      t = (t << 5) - t + r;
      t |= 0;
    }
    return Math.abs(t).toString(36);
  }
  extractTimestamp(e, t) {
    const n = e.replace(t, "");
    const r = n.match(/^(\d+)/);
    if (r) {
      return parseInt(r[1]);
    } else {
      return 0;
    }
  }
  async retryOperation(e, t = 1) {
    try {
      return await e();
    } catch (n) {
      if (t >= this.retryConfig.maxRetries) {
        throw n;
      }
      const r = this.isExtensionContextError(n);
      const i = r
        ? this.retryConfig.retryDelay *
          Math.pow(this.retryConfig.backoffMultiplier, t)
        : this.retryConfig.retryDelay;
      await this.sleep(i);
      return this.retryOperation(e, t + 1);
    }
  }
  isExtensionContextError(e) {
    const t = e.message.toLowerCase();
    return (
      t.includes("extension context invalidated") ||
      t.includes("extension context") ||
      t.includes("receiving end does not exist") ||
      t.includes("could not establish connection")
    );
  }
  sleep(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  saveToLocalStorage(e, t, n) {
    try {
      const r = {
        value: t,
        timestamp: Date.now(),
        expireTime: n ? Date.now() + n * 60 * 1000 : null,
      };
      localStorage.setItem(`backup_${e}`, JSON.stringify(r));
    } catch (r) {
      throw r;
    }
  }
  loadFromLocalStorage(e) {
    try {
      const t = localStorage.getItem(`backup_${e}`);
      if (!t) {
        return null;
      }
      const n = JSON.parse(t);
      if (n.expireTime && Date.now() > n.expireTime) {
        localStorage.removeItem(`backup_${e}`);
        return null;
      } else {
        return n.value;
      }
    } catch (t) {
      return null;
    }
  }
  async setProductId(e, t, n = "ProductId") {
    try {
      await this.storage.setItem(`${e}${n}`, t);
    } catch (r) {
      throw r;
    }
  }
  async getProductId(e, t = "ProductId") {
    try {
      const n = await this.storage.getItem(`${e}${t}`);
      return n;
    } catch (n) {
      return null;
    }
  }
  async setCateryData(e, t) {
    try {
      await this.storage.setItem(`${e}CateryData`, t);
    } catch (n) {
      throw n;
    }
  }
  async getCateryData(e) {
    const t = {
      type: 1,
      multiplier: 1,
      addition: 0,
      priceType: 2,
      skuUpload: true,
      videoUpload: true,
      md5Value: false,
      skuFilter: "",
      stock: "999",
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
    try {
      const n = await this.storage.getItem(`${e}CateryData`, t);
      if (n !== undefined && n !== null) {
        return n;
      } else {
        return null;
      }
    } catch (n) {
      return null;
    }
  }
  async initProcessedProductIds(e) {
    try {
      const t = `${e}ProcessedProductIds`;
      const n = await this.storage.getItem(t);
      let r;
      r = n && Array.isArray(n) ? new Set(n) : [];
      this._processedProductIds ||= {};
      this._processedProductIds[e] = r;
      return r;
    } catch (t) {
      this._processedProductIds ||= {};
      this._processedProductIds[e] = new Set();
      return new Set();
    }
  }
  async clearProcessedProductIds(e) {
    try {
      const t = `${e}ProcessedProductIds`;
      await this.storage.removeItem(t);
      if (this._processedProductIds && this._processedProductIds[e]) {
        this._processedProductIds[e].clear();
      }
    } catch (t) {}
  }
  async isProductProcessed(e, t) {
    if (!t) {
      return false;
    }
    this._processedProductIds ||= {};
    if (!this._processedProductIds[e]) {
      await this.initProcessedProductIds(e);
    }
    const n = this._processedProductIds[e];
    let r = false;
    r =
      n && typeof n.has === "function"
        ? n.has(t)
        : Array.isArray(n)
          ? n.includes(t)
          : !!n && typeof n === "object" && !!n[t];
    return r;
  }
  async markProductAsProcessed(e, t) {
    if (!t) {
      return;
    }
    this._processedProductIds ||= {};
    if (!this._processedProductIds[e]) {
      await this.initProcessedProductIds(e);
    }
    let n = this._processedProductIds[e];
    if (n && typeof n.add === "function") {
      n.add(t);
    } else if (Array.isArray(n)) {
      if (!n.includes(t)) {
        n.push(t);
      }
    } else if (n && typeof n === "object") {
      n[t] = true;
    } else {
      n = new Set([t]);
      this._processedProductIds[e] = n;
    }
    try {
      const t = `${e}ProcessedProductIds`;
      let r;
      r =
        n && typeof n.size === "number" && typeof n.forEach === "function"
          ? Array.from(n)
          : Array.isArray(n)
            ? n
            : n && typeof n === "object"
              ? Object.keys(n).filter((e) => n[e])
              : [];
      await this.storage.setItem(t, r);
    } catch (r) {}
  }
  async savePddProductData(e, t = 60) {
    const n = o.PDD_PRODUCT_CACHE_KEY;
    const r = {
      ...e,
      savedAt: new Date().toISOString(),
      version: "1.0.0",
    };
    try {
      await this.retryOperation(() =>
        this.storage.sendBackgroundMessage("indexeddb_set", {
          key: n,
          value: r,
          expireMinutes: t,
        }),
      );
      return true;
    } catch (i) {
      if (this.isExtensionContextError(i)) {
        try {
          this.saveToLocalStorage(n, r, t);
          return true;
        } catch (s) {}
      }
      return false;
    }
  }
  async getPddProductData() {
    const e = o.PDD_PRODUCT_CACHE_KEY;
    try {
      const t = await this.retryOperation(() =>
        this.storage.sendBackgroundMessage("indexeddb_get", {
          key: e,
        }),
      );
      return t || null;
    } catch (t) {
      if (this.isExtensionContextError(t)) {
        const t = this.loadFromLocalStorage(e);
        if (t) {
          return t;
        }
      }
      return null;
    }
  }
  async clearPddProductData() {
    const e = o.PDD_PRODUCT_CACHE_KEY;
    try {
      await this.storage.sendBackgroundMessage("indexeddb_remove", {
        key: e,
      });
      try {
        localStorage.removeItem(`backup_${e}`);
      } catch (t) {}
      return true;
    } catch (n) {
      return false;
    }
  }
  isExtensionAvailable() {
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
  getConfig() {
    return {
      namespace: "goods_manager",
      prefixes: this.prefixes,
      defaultExpiry: this.defaultExpiry,
      retryConfig: this.retryConfig,
      extensionAvailable: this.isExtensionAvailable(),
      version: "1.0.0",
      features: [
        "product_storage",
        "collection_history",
        "publish_results",
        "workflow_records",
        "data_caching",
        "auto_cleanup",
        "data_backup",
        "extension_failover",
        "localStorage_backup",
      ],
    };
  }
}
(0, r.A)(o, "PDD_PRODUCT_CACHE_KEY", "goods_manager_pinduoduo_product_cache");
const l = new o();
exports.default = l;

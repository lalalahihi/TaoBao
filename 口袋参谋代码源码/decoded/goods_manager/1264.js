class r {
  constructor() {
    this.dbName = "KDCM_DB";
    this.storeName = "cache_store";
    this.version = 1;
    this.db = null;
    this.defaultExpire = 86400000;
  }
  async getDB() {
    if (this.db) {
      return this.db;
    } else {
      return new Promise((e, t) => {
        const n = indexedDB.open(this.dbName, this.version);
        n.onerror = () => {
          t(n.error);
        };
        n.onsuccess = () => {
          this.db = n.result;
          e(this.db);
        };
        n.onupgradeneeded = (e) => {
          const t = e.target.result;
          if (!t.objectStoreNames.contains(this.storeName)) {
            const e = t.createObjectStore(this.storeName, {
              keyPath: "key",
            });
            e.createIndex("expireTime", "expireTime", {
              unique: false,
            });
            e.createIndex("createTime", "createTime", {
              unique: false,
            });
          }
        };
      });
    }
  }
  async set(e, t, n = this.defaultExpire) {
    if (!e) {
      throw new Error("数据键不能为空");
    }
    try {
      const r = await this.getDB();
      const i = Date.now();
      const s = {
        key: e,
        value: t,
        createTime: i,
        expireTime: i + n,
      };
      return new Promise((e, t) => {
        const n = r.transaction([this.storeName], "readwrite");
        const i = n.objectStore(this.storeName);
        const a = i.put(s);
        a.onsuccess = () => {
          e();
        };
        a.onerror = () => {
          t(a.error);
        };
      });
    } catch (r) {
      throw r;
    }
  }
  async get(e, t = false) {
    if (!e) {
      throw new Error("数据键不能为空");
    }
    try {
      const n = await this.getDB();
      return new Promise((r, i) => {
        const s = n.transaction([this.storeName], "readonly");
        const a = s.objectStore(this.storeName);
        const o = a.get(e);
        o.onsuccess = () => {
          const n = o.result;
          if (n) {
            if (!t && Date.now() > n.expireTime) {
              this.delete(e).catch((e) => {});
              r(null);
              return;
            } else {
              r(n.value);
              return;
            }
          }
          r(null);
        };
        o.onerror = () => {
          i(o.error);
        };
      });
    } catch (n) {
      return null;
    }
  }
  async delete(e) {
    if (!e) {
      throw new Error("数据键不能为空");
    }
    try {
      const t = await this.getDB();
      return new Promise((n, r) => {
        const i = t.transaction([this.storeName], "readwrite");
        const s = i.objectStore(this.storeName);
        const a = s.delete(e);
        a.onsuccess = () => {
          n();
        };
        a.onerror = () => {
          r(a.error);
        };
      });
    } catch (t) {
      throw t;
    }
  }
  async clear() {
    try {
      const e = await this.getDB();
      return new Promise((t, n) => {
        const r = e.transaction([this.storeName], "readwrite");
        const i = r.objectStore(this.storeName);
        const s = i.clear();
        s.onsuccess = () => {
          t();
        };
        s.onerror = () => {
          n(s.error);
        };
      });
    } catch (e) {
      throw e;
    }
  }
  async clearExpired() {
    try {
      const e = await this.getDB();
      const t = Date.now();
      return new Promise((n, r) => {
        const i = e.transaction([this.storeName], "readwrite");
        const s = i.objectStore(this.storeName);
        const a = s.index("expireTime");
        const o = IDBKeyRange.upperBound(t);
        const l = a.openCursor(o);
        let c = 0;
        l.onsuccess = (e) => {
          const t = e.target.result;
          if (t) {
            t.delete();
            c++;
            t.continue();
          } else {
            n(c);
          }
        };
        l.onerror = () => {
          r(l.error);
        };
      });
    } catch (e) {
      return 0;
    }
  }
  async keys() {
    try {
      const e = await this.getDB();
      return new Promise((t, n) => {
        const r = e.transaction([this.storeName], "readonly");
        const i = r.objectStore(this.storeName);
        const s = i.getAllKeys();
        s.onsuccess = () => {
          t(s.result);
        };
        s.onerror = () => {
          n(s.error);
        };
      });
    } catch (e) {
      return [];
    }
  }
  async getStats() {
    try {
      const e = await this.getDB();
      const t = Date.now();
      return new Promise((n, r) => {
        const i = e.transaction([this.storeName], "readonly");
        const s = i.objectStore(this.storeName);
        const a = s.getAll();
        a.onsuccess = () => {
          const e = a.result;
          const r = e.length;
          const i = e.filter((e) => e.expireTime < t).length;
          const s = r - i;
          const o = {
            total: r,
            valid: s,
            expired: i,
            oldestCreateTime:
              e.length > 0 ? Math.min(...e.map((e) => e.createTime)) : null,
            newestCreateTime:
              e.length > 0 ? Math.max(...e.map((e) => e.createTime)) : null,
          };
          n(o);
        };
        a.onerror = () => {
          r(a.error);
        };
      });
    } catch (e) {
      return {
        total: 0,
        valid: 0,
        expired: 0,
        oldestCreateTime: null,
        newestCreateTime: null,
      };
    }
  }
  closeDB() {
    if (this.db) {
      this.db.close();
      this.db = null;
    }
  }
}
exports.default = new r();

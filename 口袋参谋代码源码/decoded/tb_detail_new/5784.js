require.d(exports, {
  A: function () {
    return o;
  },
});
class i {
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
      return new Promise((t, e) => {
        const s = indexedDB.open(this.dbName, this.version);
        s.onerror = () => {
          e(s.error);
        };
        s.onsuccess = () => {
          this.db = s.result;
          t(this.db);
        };
        s.onupgradeneeded = (t) => {
          const e = t.target.result;
          if (!e.objectStoreNames.contains(this.storeName)) {
            const t = e.createObjectStore(this.storeName, {
              keyPath: "key",
            });
            t.createIndex("expireTime", "expireTime", {
              unique: false,
            });
            t.createIndex("createTime", "createTime", {
              unique: false,
            });
          }
        };
      });
    }
  }
  async set(t, e, s = this.defaultExpire) {
    if (!t) {
      throw new Error("数据键不能为空");
    }
    try {
      const i = await this.getDB();
      const a = Date.now();
      const o = {
        key: t,
        value: e,
        createTime: a,
        expireTime: a + s,
      };
      return new Promise((t, e) => {
        const s = i.transaction([this.storeName], "readwrite");
        const a = s.objectStore(this.storeName);
        const n = a.put(o);
        n.onsuccess = () => {
          t();
        };
        n.onerror = () => {
          e(n.error);
        };
      });
    } catch (i) {
      throw i;
    }
  }
  async get(t, e = false) {
    if (!t) {
      throw new Error("数据键不能为空");
    }
    try {
      const s = await this.getDB();
      return new Promise((i, a) => {
        const o = s.transaction([this.storeName], "readonly");
        const n = o.objectStore(this.storeName);
        const r = n.get(t);
        r.onsuccess = () => {
          const s = r.result;
          if (s) {
            if (!e && Date.now() > s.expireTime) {
              this.delete(t).catch((t) => {});
              i(null);
              return;
            } else {
              i(s.value);
              return;
            }
          }
          i(null);
        };
        r.onerror = () => {
          a(r.error);
        };
      });
    } catch (s) {
      return null;
    }
  }
  async delete(t) {
    if (!t) {
      throw new Error("数据键不能为空");
    }
    try {
      const e = await this.getDB();
      return new Promise((s, i) => {
        const a = e.transaction([this.storeName], "readwrite");
        const o = a.objectStore(this.storeName);
        const n = o.delete(t);
        n.onsuccess = () => {
          s();
        };
        n.onerror = () => {
          i(n.error);
        };
      });
    } catch (e) {
      throw e;
    }
  }
  async clear() {
    try {
      const t = await this.getDB();
      return new Promise((e, s) => {
        const i = t.transaction([this.storeName], "readwrite");
        const a = i.objectStore(this.storeName);
        const o = a.clear();
        o.onsuccess = () => {
          e();
        };
        o.onerror = () => {
          s(o.error);
        };
      });
    } catch (t) {
      throw t;
    }
  }
  async clearExpired() {
    try {
      const t = await this.getDB();
      const e = Date.now();
      return new Promise((s, i) => {
        const a = t.transaction([this.storeName], "readwrite");
        const o = a.objectStore(this.storeName);
        const n = o.index("expireTime");
        const r = IDBKeyRange.upperBound(e);
        const l = n.openCursor(r);
        let c = 0;
        l.onsuccess = (t) => {
          const e = t.target.result;
          if (e) {
            e.delete();
            c++;
            e.continue();
          } else {
            s(c);
          }
        };
        l.onerror = () => {
          i(l.error);
        };
      });
    } catch (t) {
      return 0;
    }
  }
  async keys() {
    try {
      const t = await this.getDB();
      return new Promise((e, s) => {
        const i = t.transaction([this.storeName], "readonly");
        const a = i.objectStore(this.storeName);
        const o = a.getAllKeys();
        o.onsuccess = () => {
          e(o.result);
        };
        o.onerror = () => {
          s(o.error);
        };
      });
    } catch (t) {
      return [];
    }
  }
  async getStats() {
    try {
      const t = await this.getDB();
      const e = Date.now();
      return new Promise((s, i) => {
        const a = t.transaction([this.storeName], "readonly");
        const o = a.objectStore(this.storeName);
        const n = o.getAll();
        n.onsuccess = () => {
          const t = n.result;
          const i = t.length;
          const a = t.filter((t) => t.expireTime < e).length;
          const o = i - a;
          const r = {
            total: i,
            valid: o,
            expired: a,
            oldestCreateTime:
              t.length > 0 ? Math.min(...t.map((t) => t.createTime)) : null,
            newestCreateTime:
              t.length > 0 ? Math.max(...t.map((t) => t.createTime)) : null,
          };
          s(r);
        };
        n.onerror = () => {
          i(n.error);
        };
      });
    } catch (t) {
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
var a = new i();
var o = a;

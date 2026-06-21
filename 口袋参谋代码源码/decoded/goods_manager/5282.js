require.d(exports, {
  au: function () {
    return a;
  },
});
class r {
  constructor() {
    this.isPluginEnvironment = typeof chrome !== "undefined" && chrome.runtime;
    this.requestTimeout = 30000;
  }
  _sendMessage(e, t, n = this.requestTimeout) {
    return new Promise((r, i) => {
      if (!this.isPluginEnvironment) {
        i(new Error("非Chrome扩展环境"));
        return;
      }
      const s = setTimeout(() => {
        i(new Error(`请求超时: ${e}`));
      }, n);
      try {
        chrome.runtime.sendMessage(
          {
            type: e,
            data: t,
          },
          (e) => {
            clearTimeout(s);
            if (chrome.runtime.lastError) {
              i(
                new Error(
                  `Chrome runtime error: ${chrome.runtime.lastError.message}`,
                ),
              );
            } else {
              r(e);
            }
          },
        );
      } catch (a) {
        clearTimeout(s);
        i(a);
      }
    });
  }
  async fetchCorsData(e) {
    try {
      const t = await this._sendMessage("http_data", {
        requestUrl: e,
      });
      return t;
    } catch (t) {
      throw t;
    }
  }
  async getData(e, t = {}) {
    try {
      const n = await this._sendMessage("get_data", [e, t]);
      return n.data;
    } catch (n) {
      throw n;
    }
  }
  async postData(e, t = {}) {
    try {
      const n = await this._sendMessage("post_data", [e, t]);
      return n.data;
    } catch (n) {
      throw n;
    }
  }
  async ajaxData(e) {
    try {
      const t = await this._sendMessage("ajax_data", [e]);
      return t.data;
    } catch (t) {
      throw t;
    }
  }
  async getTextData(e) {
    try {
      const t = await this._sendMessage("get_text_data", [e]);
      return t.data;
    } catch (t) {
      throw t;
    }
  }
  async getStorage(e) {
    try {
      const t = await this._sendMessage("get_storage", e);
      return t;
    } catch (t) {
      throw t;
    }
  }
  async setStorage(e) {
    try {
      const t = await this._sendMessage("set_storage", e);
      return t;
    } catch (t) {
      throw t;
    }
  }
  getStorageSync(e, t, n = 5000) {
    if (!this.isPluginEnvironment) {
      if (t) {
        t(null);
      }
      return;
    }
    const r = setTimeout(() => {
      if (t) {
        t(null);
      }
    }, n);
    try {
      chrome.runtime.sendMessage(
        {
          type: "get_storage",
          data: e,
        },
        (e) => {
          clearTimeout(r);
          if (chrome.runtime.lastError) {
            if (t) {
              t(null);
            }
          } else if (t) {
            t(e);
          }
        },
      );
    } catch (i) {
      clearTimeout(r);
      if (t) {
        t(null);
      }
    }
  }
  setStorageSync(e, t, n = 5000) {
    if (!this.isPluginEnvironment) {
      if (t) {
        t(false);
      }
      return;
    }
    const r = setTimeout(() => {
      if (t) {
        t(false);
      }
    }, n);
    try {
      chrome.runtime.sendMessage(
        {
          type: "set_storage",
          data: e,
        },
        (e) => {
          clearTimeout(r);
          if (chrome.runtime.lastError) {
            if (t) {
              t(false);
            }
            return;
          }
          const n = e && e.msg === "ok";
          if (t) {
            t(n);
          }
        },
      );
    } catch (i) {
      clearTimeout(r);
      if (t) {
        t(false);
      }
    }
  }
  getStorageValueSync(e, t = null, n) {
    this.getStorageSync([e], (r) => {
      const i = r && r[e] !== undefined ? r[e] : t;
      if (n) {
        n(i);
      }
    });
  }
  setStorageValueSync(e, t, n) {
    const r = {
      [e]: t,
    };
    this.setStorageSync(r, n);
  }
  async getCurrentCookies(e) {
    try {
      const t = await this._sendMessage("get_current_cookies", {
        url: e,
      });
      return t.args || [];
    } catch (t) {
      throw t;
    }
  }
  async getCookiesString(e) {
    try {
      const t = await this._sendMessage("get_cookies_str", e);
      return t.data || "";
    } catch (t) {
      throw t;
    }
  }
  async openUrl(e) {
    try {
      await this._sendMessage("open_url", [e]);
    } catch (t) {
      throw t;
    }
  }
  async runInBackground(e) {
    try {
      const t = await this._sendMessage("run_in_background", [e]);
      return t.data;
    } catch (t) {
      throw t;
    }
  }
  async runAllInBackground(e) {
    try {
      await this._sendMessage("all_in_background", [e]);
    } catch (t) {
      throw t;
    }
  }
  async insertLocalStyle(e) {
    const t = Array.isArray(e) ? e : [e];
    try {
      const e = await this._sendMessage("insert_local_style", t);
      return e;
    } catch (n) {
      throw n;
    }
  }
  async insertCodeStyle(e) {
    const t = Array.isArray(e) ? e : [e];
    try {
      const e = await this._sendMessage("insert_code_style", t);
      return e;
    } catch (n) {
      throw n;
    }
  }
  async insertCdnStyle(e) {
    const t = Array.isArray(e) ? e : [e];
    try {
      const e = await this._sendMessage("insert_cdn_style", t);
      return e;
    } catch (n) {
      throw n;
    }
  }
  async injectLocalScript(e) {
    const t = Array.isArray(e) ? e : [e];
    try {
      const e = await this._sendMessage("inject_local_script", t);
      return e;
    } catch (n) {
      throw n;
    }
  }
  async injectCodeScript(e) {
    const t = Array.isArray(e) ? e : [e];
    try {
      const e = await this._sendMessage("inject_code_script", t);
      return e;
    } catch (n) {
      throw n;
    }
  }
  async injectCdnScript(e) {
    const t = Array.isArray(e) ? e : [e];
    try {
      const e = await this._sendMessage("inject_cdn_script", t);
      return e;
    } catch (n) {
      throw n;
    }
  }
  async indexedDBSet(e, t, n = null, r = null) {
    const i = {
      key: e,
      value: t,
      expireMinutes: n,
      expireInSeconds: r,
    };
    try {
      const e = await this._sendMessage("indexeddb_set", i);
      return e;
    } catch (s) {
      throw s;
    }
  }
  async indexedDBGet(e) {
    try {
      const t = await this._sendMessage("indexeddb_get", {
        key: e,
      });
      if (t.success) {
        return t.data;
      } else {
        return null;
      }
    } catch (t) {
      throw t;
    }
  }
  async indexedDBRemove(e) {
    try {
      const t = await this._sendMessage("indexeddb_remove", {
        key: e,
      });
      return t;
    } catch (t) {
      throw t;
    }
  }
  async indexedDBClear() {
    try {
      const e = await this._sendMessage("indexeddb_clear", {});
      return e;
    } catch (e) {
      throw e;
    }
  }
  async indexedDBGetAllKeys() {
    try {
      const e = await this._sendMessage("indexeddb_getAllKeys", {});
      if (e.success) {
        return e.data;
      } else {
        return [];
      }
    } catch (e) {
      throw e;
    }
  }
  async indexedDBGetStats() {
    try {
      const e = await this._sendMessage("indexeddb_getStats", {});
      if (e.success) {
        return e.data;
      } else {
        return {};
      }
    } catch (e) {
      throw e;
    }
  }
  async indexedDBCleanExpired() {
    try {
      const e = await this._sendMessage("indexeddb_cleanExpired", {});
      return e;
    } catch (e) {
      throw e;
    }
  }
  async indexedDBSetMultiple(e) {
    try {
      const t = await this._sendMessage("indexeddb_setMultiple", {
        items: e,
      });
      return t;
    } catch (t) {
      throw t;
    }
  }
  async setRequestHeaders(e, t, n = ["<all_urls>"]) {
    try {
      await this._sendMessage("onBeforeSendHeaders", {
        name: e,
        value: t,
        urls: n,
      });
    } catch (r) {
      throw r;
    }
  }
  isInPluginEnvironment() {
    return this.isPluginEnvironment;
  }
  setTimeout(e) {
    this.requestTimeout = e;
  }
  getTimeout() {
    return this.requestTimeout;
  }
}
const i = new r();
function s(e) {
  const { type: t, data: n, fun: r } = e;
  if (!i.isPluginEnvironment) {
    if (r) {
      r({
        result: null,
        error: "非Chrome扩展环境",
      });
    }
    return;
  }
  const s = {
    http_data: () => i.fetchCorsData(n.requestUrl),
    get_current_cookies: () => i.getCurrentCookies(n.url),
    get_storage: () => i.getStorage(n),
    set_storage: () => i.setStorage(n),
    get_data: () => i.getData(n[0], n[1]),
    post_data: () => i.postData(n[0], n[1]),
    ajax_data: () => i.ajaxData(n[0]),
    get_text_data: () => i.getTextData(n[0]),
    run_in_background: () => i.runInBackground(n[0]),
    all_in_background: () => i.runAllInBackground(n[0]),
    get_cookies_str: () => i.getCookiesString(n),
    open_url: () => i.openUrl(n[0]),
    indexeddb_set: () =>
      i.indexedDBSet(n.key, n.value, n.expireMinutes, n.expireInSeconds),
    indexeddb_get: () => i.indexedDBGet(n.key),
    indexeddb_remove: () => i.indexedDBRemove(n.key),
    indexeddb_clear: () => i.indexedDBClear(),
    indexeddb_getAllKeys: () => i.indexedDBGetAllKeys(),
    indexeddb_getStats: () => i.indexedDBGetStats(),
    indexeddb_cleanExpired: () => i.indexedDBCleanExpired(),
    indexeddb_setMultiple: () => i.indexedDBSetMultiple(n.items),
  };
  const a = s[t];
  if (a) {
    a()
      .then((e) => {
        if (r) {
          r({
            result:
              t === "get_current_cookies"
                ? {
                    args: e,
                  }
                : e,
          });
        }
      })
      .catch((e) => {
        if (r) {
          r({
            result: null,
            error: e.message,
          });
        }
      });
  } else if (r) {
    r({
      result: null,
      error: `不支持的操作类型: ${t}`,
    });
  }
}
i.fetchCorsData.bind(i);
i.getData.bind(i);
i.postData.bind(i);
i.ajaxData.bind(i);
i.getTextData.bind(i);
i.getStorage.bind(i);
i.setStorage.bind(i);
i.getStorageSync.bind(i);
i.setStorageSync.bind(i);
i.getStorageValueSync.bind(i);
i.setStorageValueSync.bind(i);
const a = {
  getCurrentCookies: i.getCurrentCookies.bind(i),
  getCookiesString: i.getCookiesString.bind(i),
};
i.openUrl.bind(i);
i.setRequestHeaders.bind(i);
i.runInBackground.bind(i);
i.runAllInBackground.bind(i);
i.insertLocalStyle.bind(i);
i.insertCodeStyle.bind(i);
i.insertCdnStyle.bind(i);
i.injectLocalScript.bind(i);
i.injectCodeScript.bind(i);
i.injectCdnScript.bind(i);
i.indexedDBSet.bind(i);
i.indexedDBGet.bind(i);
i.indexedDBRemove.bind(i);
i.indexedDBClear.bind(i);
i.indexedDBGetAllKeys.bind(i);
i.indexedDBGetStats.bind(i);
i.indexedDBCleanExpired.bind(i);
i.indexedDBSetMultiple.bind(i);
if (typeof window !== "undefined") {
  window.chromeExtUtils = i;
  window.getChrome ||= s;
}

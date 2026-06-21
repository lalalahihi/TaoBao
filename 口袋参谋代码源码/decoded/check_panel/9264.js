require("./4114.js");
require("./6573.js");
require("./8100.js");
require("./7936.js");
require("./7467.js");
require("./4732.js");
require("./9577.js");
require("./4979.js");
class i {
  static waitForBridge() {
    return new Promise((t) => {
      if (window.chrome && window.chrome.runtime) {
        t();
        return;
      }
      let e = 0;
      const a = 100;
      const i = setInterval(() => {
        e++;
        if ((window.chrome && window.chrome.runtime) || e >= a) {
          clearInterval(i);
          t();
        }
      }, 100);
    });
  }
  static async sendMessage(t, e = {}, a = 15000) {
    await this.waitForBridge();
    return new Promise((i, n) => {
      if (!window.chrome || !window.chrome.runtime) {
        n(new Error("Chrome 扩展环境不可用"));
        return;
      }
      const o = {
        cmd: t,
        type: t,
        ...e,
      };
      const r = setTimeout(() => {
        n(new Error(`[PluginAPI] sendMessage 超时(${a}ms): ${t}`));
      }, a);
      try {
        chrome.runtime.sendMessage(o, (t) => {
          clearTimeout(r);
          if (chrome.runtime.lastError) {
            n(new Error(chrome.runtime.lastError.message));
          } else {
            i(t);
          }
        });
      } catch (s) {
        clearTimeout(r);
        n(s);
      }
    });
  }
  static async get(t, e = {}, a = {}) {
    return await this.sendMessage("fetch", {
      url: t,
      method: "GET",
      params: e,
      ...a,
    });
  }
  static async post(t, e, a = {}) {
    return await this.sendMessage("fetch", {
      url: t,
      method: "POST",
      data: e,
      ...a,
    });
  }
  static async fetch(t, e = {}) {
    return await this.sendMessage("fetch", {
      url: t,
      ...e,
    });
  }
  static async request(t, e = {}) {
    return await this.fetch(t, e);
  }
  static async fetchWithRetry(t, e = {}, a = 3) {
    return await this.sendMessage("fetch", {
      url: t,
      retries: a,
      ...e,
    });
  }
  static async fetchWithTimeout(t, e = {}, a = 10000) {
    return await this.sendMessage("fetch", {
      url: t,
      timeout: a,
      ...e,
    });
  }
  static async downloadFile(t, e = {}) {
    return await this.sendMessage("fetch", {
      url: t,
      method: "GET",
      ...e,
    });
  }
  static async fetchWithHeaders(t, e = {}) {
    const {
      customHeaders: a = {},
      method: i = "GET",
      data: n,
      credentials: o = "include",
      ...r
    } = e;
    const s = {};
    for (const [c, d] of Object.entries(a)) {
      s[`kdcm-header-${c.toLowerCase()}`] = d;
    }
    return await this.sendMessage("fetchWithHeaders", {
      url: t,
      method: i,
      headers: s,
      data: n,
      credentials: o,
      ...r,
    });
  }
  static async setSession(t, e) {
    return await this.sendMessage("sessionStorage", {
      action: "set",
      key: t,
      value: e,
    });
  }
  static async getSession(t, e = null) {
    return await this.sendMessage("sessionStorage", {
      action: "get",
      key: t,
      defaultValue: e,
    });
  }
  static async setMultipleSession(t = {}) {
    return await this.sendMessage("sessionStorage", {
      action: "setMultiple",
      items: t,
    });
  }
  static async getMultipleSession(t = []) {
    return await this.sendMessage("sessionStorage", {
      action: "getMultiple",
      keys: t,
    });
  }
  static async removeSession(t) {
    return await this.sendMessage("sessionStorage", {
      action: "remove",
      key: t,
    });
  }
  static async clearSession() {
    return await this.sendMessage("sessionStorage", {
      action: "clear",
    });
  }
  static async getAllSessionKeys() {
    return await this.sendMessage("sessionStorage", {
      action: "getAllKeys",
    });
  }
  static async setSessionWithExpiry(t, e, a = 30) {
    return await this.sendMessage("sessionStorage", {
      action: "setWithExpiry",
      key: t,
      value: e,
      expiryMinutes: a,
    });
  }
  static async getSessionWithExpiry(t) {
    return await this.sendMessage("sessionStorage", {
      action: "getWithExpiry",
      key: t,
    });
  }
  static async getCookies(t) {
    return await this.sendMessage("cookie", {
      action: "getAll",
      domain: t,
    });
  }
  static async getCookieString(t) {
    return await this.sendMessage("cookie", {
      action: "getString",
      domain: t,
    });
  }
  static async getCookie(t, e) {
    return await this.sendMessage("cookie", {
      action: "get",
      domain: t,
      name: e,
    });
  }
  static async setCookie(t) {
    return await this.sendMessage("cookie", {
      action: "set",
      details: t,
    });
  }
  static async removeCookie(t, e) {
    return await this.sendMessage("cookie", {
      action: "remove",
      url: t,
      name: e,
    });
  }
  static async removeAllCookies(t) {
    return await this.sendMessage("cookie", {
      action: "removeAll",
      domain: t,
    });
  }
  static async setBatchCookies(t) {
    return await this.sendMessage("cookie", {
      action: "setBatch",
      cookieList: t,
    });
  }
  static onCookieChanged(t) {
    if (!window.chrome || !window.chrome.cookies) {
      return () => {};
    }
    const e = (e) => {
      t(e);
    };
    chrome.cookies.onChanged.addListener(e);
    return () => {
      chrome.cookies.onChanged.removeListener(e);
    };
  }
  static async injectToAllFrames(t, e, a = {}) {
    return await this.sendMessage("iframe", {
      action: "injectToAllFrames",
      tabId: t,
      code: e,
      options: a,
    });
  }
  static async injectToFrame(t, e, a, i = {}) {
    return await this.sendMessage("iframe", {
      action: "injectToFrame",
      tabId: t,
      frameId: e,
      code: a,
      options: i,
    });
  }
  static async injectStyleToAllFrames(t, e, a = {}) {
    return await this.sendMessage("iframe", {
      action: "injectStyleToAllFrames",
      tabId: t,
      css: e,
      options: a,
    });
  }
  static async getAllFrames(t) {
    return await this.sendMessage("iframe", {
      action: "getAllFrames",
      tabId: t,
    });
  }
  static async findFrameByUrl(t, e) {
    return await this.sendMessage("iframe", {
      action: "findFrameByUrl",
      tabId: t,
      urlPattern: e,
    });
  }
  static async sendMessageToFrame(t, e, a) {
    return await this.sendMessage("iframe", {
      action: "sendMessageToFrame",
      tabId: t,
      frameId: e,
      message: a,
    });
  }
  static async injectToPageAndFrames(t, e, a = {}) {
    return await this.sendMessage("iframe", {
      action: "injectToPageAndFrames",
      tabId: t,
      code: e,
      options: a,
    });
  }
  static fileToBase64(t) {
    return new Promise((e, a) => {
      const i = new FileReader();
      i.onload = () => e(i.result);
      i.onerror = a;
      i.readAsDataURL(t);
    });
  }
  static async uploadFile(t, e, a = "file", i = {}) {
    const n = await this.fileToBase64(e);
    return await this.sendMessage("fileUpload", {
      action: "uploadSingle",
      url: t,
      file: {
        base64: n,
        name: e.name,
        type: e.type,
        size: e.size,
      },
      fieldName: a,
      extraData: i,
    });
  }
  static async uploadMultipleFiles(t, e, a = "files", i = {}) {
    const n = await Promise.all(
      e.map(async (t) => ({
        base64: await this.fileToBase64(t),
        name: t.name,
        type: t.type,
        size: t.size,
      })),
    );
    return await this.sendMessage("fileUpload", {
      action: "uploadMultiple",
      url: t,
      files: n,
      fieldName: a,
      extraData: i,
    });
  }
  static async uploadLargeFile(t, e, a = 1048576) {
    const i = await this.fileToBase64(e);
    return await this.sendMessage("fileUpload", {
      action: "uploadLarge",
      url: t,
      file: {
        base64: i,
        name: e.name,
        type: e.type,
        size: e.size,
      },
      chunkSize: a,
    });
  }
  static async validateFile(t, e = {}) {
    const a = await this.fileToBase64(t);
    return await this.sendMessage("fileUpload", {
      action: "validate",
      file: {
        base64: a,
        name: t.name,
        type: t.type,
        size: t.size,
      },
      options: e,
    });
  }
  static async base64ToFile(t, e, a = null) {
    return await this.sendMessage("fileUpload", {
      action: "base64ToFile",
      base64: t,
      filename: e,
      mimeType: a,
    });
  }
  static async setStorage(t, e) {
    return await this.sendMessage("set_storage", {
      [t]: e,
    });
  }
  static async getStorage(t) {
    return await this.sendMessage("get_storage", {
      data: t,
    });
  }
  static async getAllStorage() {
    return await this.sendMessage("get_storage", {
      data: null,
    });
  }
  static async removeStorage(t) {
    return await this.sendMessage("storage", {
      action: "remove",
      keys: t,
    });
  }
  static async clearStorage() {
    return await this.sendMessage("storage", {
      action: "clear",
    });
  }
  static async setChromeStorage(t, e, a = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "set",
      storageType: a,
      key: t,
      value: e,
    });
  }
  static async getChromeStorage(t, e = null, a = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "get",
      storageType: a,
      key: t,
      defaultValue: e,
    });
  }
  static async setMultipleChromeStorage(t, e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "setMultiple",
      storageType: e,
      items: t,
    });
  }
  static async getMultipleChromeStorage(t, e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getMultiple",
      storageType: e,
      keys: t,
    });
  }
  static async getAllChromeStorage(t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getAll",
      storageType: t,
    });
  }
  static async removeChromeStorage(t, e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "remove",
      storageType: e,
      keys: Array.isArray(t) ? t : [t],
    });
  }
  static async clearChromeStorage(t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "clear",
      storageType: t,
    });
  }
  static async getAllChromeStorageKeys(t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getAllKeys",
      storageType: t,
    });
  }
  static async getChromeStorageBytesInUse(t = null, e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getBytesInUse",
      storageType: e,
      keys: t,
    });
  }
  static async setIndexedDB(t, e, a = null) {
    return await this.sendMessage("indexeddb_set", {
      data: {
        key: t,
        value: e,
        expireMinutes: a,
      },
    });
  }
  static async getIndexedDB(t) {
    return await this.sendMessage("indexeddb_get", {
      data: {
        key: t,
      },
    });
  }
  static async removeIndexedDB(t) {
    return await this.sendMessage("indexeddb_remove", {
      data: {
        key: t,
      },
    });
  }
  static async clearIndexedDB() {
    return await this.sendMessage("indexeddb_clear", {
      data: {},
    });
  }
  static async getAllIndexedDBKeys() {
    return await this.sendMessage("indexeddb_getAllKeys", {
      data: {},
    });
  }
  static async getIndexedDBStats() {
    return await this.sendMessage("indexeddb_getStats", {
      data: {},
    });
  }
  static async cleanExpiredIndexedDB() {
    return await this.sendMessage("indexeddb_cleanExpired", {
      data: {},
    });
  }
  static async setMultipleIndexedDB(t) {
    return await this.sendMessage("indexeddb_setMultiple", {
      data: t,
    });
  }
  static async clearCacheAndRefresh() {
    return new Promise((t) => {
      if (
        window.chrome &&
        window.chrome.runtime &&
        window.chrome.runtime.sendMessage
      ) {
        chrome.runtime.sendMessage(
          {
            type: "clear_cache_and_refresh",
          },
          (e) => {
            if (chrome.runtime.lastError) {
              t({
                success: false,
                message: chrome.runtime.lastError.message,
                fallback: true,
              });
            } else if (e && e.success) {
              t({
                success: true,
                message: e.message || "缓存已清除，插件配置已刷新",
              });
            } else {
              t({
                success: false,
                message: e?.message || "清除失败",
                fallback: true,
              });
            }
          },
        );
      } else {
        const e = "clear_cache_" + Date.now();
        const a = (i) => {
          if (
            i.data &&
            i.data.type === "CLEAR_CACHE_RESPONSE" &&
            i.data.messageId === e
          ) {
            window.removeEventListener("message", a);
            if (i.data.success) {
              t({
                success: true,
                message: i.data.message || "缓存已清除，插件配置已刷新",
                method: "postMessage",
              });
            } else {
              t({
                success: false,
                message: i.data.message || "清除失败",
                method: "postMessage",
              });
            }
          }
        };
        window.addEventListener("message", a);
        window.postMessage(
          {
            type: "CLEAR_CACHE_AND_REFRESH",
            messageId: e,
          },
          "*",
        );
        setTimeout(() => {
          window.removeEventListener("message", a);
          t({
            success: false,
            message: "清除缓存请求超时",
            timeout: true,
          });
        }, 3000);
      }
    });
  }
  static async clearCache(t = "config") {
    return new Promise((e) => {
      if (
        window.chrome &&
        window.chrome.runtime &&
        window.chrome.runtime.sendMessage
      ) {
        chrome.runtime.sendMessage(
          {
            type: "clear_cache",
            cacheType: t,
          },
          (t) => {
            if (chrome.runtime.lastError) {
              e({
                success: false,
                message: chrome.runtime.lastError.message,
              });
            } else {
              e(
                t || {
                  success: true,
                },
              );
            }
          },
        );
      } else {
        const a = "clear_cache_type_" + Date.now();
        const i = (t) => {
          if (
            t.data &&
            t.data.type === "CLEAR_CACHE_TYPE_RESPONSE" &&
            t.data.messageId === a
          ) {
            window.removeEventListener("message", i);
            e(t.data);
          }
        };
        window.addEventListener("message", i);
        window.postMessage(
          {
            type: "CLEAR_CACHE_TYPE",
            messageId: a,
            cacheType: t,
          },
          "*",
        );
        setTimeout(() => {
          window.removeEventListener("message", i);
          e({
            success: false,
            message: "超时",
            timeout: true,
          });
        }, 3000);
      }
    });
  }
  static async callChromeAPI(t) {
    const { api: e, params: a = [], options: i = {} } = t;
    if (!e || typeof e !== "string") {
      throw new Error("API 路径不能为空");
    }
    if (!Array.isArray(a)) {
      throw new Error("params 必须是数组");
    }
    if (!i.bypassWhitelist && !this._isAPIWhitelisted(e)) {
      throw new Error(
        `API "${e}" 不在白名单中，如需使用请添加到白名单或设置 bypassWhitelist: true`,
      );
    }
    return await this.sendMessage("chrome_api_call", {
      api: e,
      params: a,
      options: i,
    });
  }
  static async batchCallChromeAPI(t) {
    if (!Array.isArray(t)) {
      throw new Error("calls 必须是数组");
    }
    return await this.sendMessage("chrome_api_batch_call", {
      calls: t,
    });
  }
  static _isAPIWhitelisted(t) {
    const e = [
      "tabs.query",
      "tabs.get",
      "tabs.getCurrent",
      "tabs.create",
      "tabs.update",
      "tabs.remove",
      "tabs.reload",
      "tabs.sendMessage",
      "storage.local.get",
      "storage.local.set",
      "storage.local.remove",
      "storage.local.clear",
      "storage.local.getBytesInUse",
      "storage.sync.get",
      "storage.sync.set",
      "storage.sync.remove",
      "storage.sync.clear",
      "storage.sync.getBytesInUse",
      "cookies.get",
      "cookies.getAll",
      "cookies.set",
      "cookies.remove",
      "runtime.sendMessage",
      "runtime.getManifest",
      "runtime.getURL",
      "runtime.getPlatformInfo",
      "runtime.reload",
      "scripting.executeScript",
      "scripting.insertCSS",
      "scripting.removeCSS",
      "webRequest.onBeforeSendHeaders",
      "webRequest.onHeadersReceived",
      "declarativeNetRequest.updateDynamicRules",
      "declarativeNetRequest.getDynamicRules",
      "declarativeNetRequest.getEnabledRulesets",
      "windows.getCurrent",
      "windows.getAll",
      "windows.create",
      "windows.update",
      "bookmarks.get",
      "bookmarks.getChildren",
      "bookmarks.create",
      "bookmarks.remove",
      "history.search",
      "history.getVisits",
      "history.addUrl",
      "history.deleteUrl",
      "downloads.download",
      "downloads.search",
      "downloads.cancel",
      "downloads.pause",
      "downloads.resume",
      "notifications.create",
      "notifications.update",
      "notifications.clear",
      "contextMenus.create",
      "contextMenus.update",
      "contextMenus.remove",
      "alarms.create",
      "alarms.get",
      "alarms.getAll",
      "alarms.clear",
      "alarms.clearAll",
    ];
    return e.includes(t);
  }
  static addToWhitelist(t) {}
  static async queryTabs(t = {}) {
    const e = await this.callChromeAPI({
      api: "tabs.query",
      params: [t],
    });
    if (e.success) {
      return e.data;
    } else {
      return [];
    }
  }
  static async getCurrentTab() {
    const t = await this.queryTabs({
      active: true,
      currentWindow: true,
    });
    if (t && t.length > 0) {
      return t[0];
    } else {
      return null;
    }
  }
  static async createTab(t) {
    const e = await this.callChromeAPI({
      api: "tabs.create",
      params: [t],
    });
    if (e.success) {
      return e.data;
    } else {
      return null;
    }
  }
  static async sendMessageToTab(t, e) {
    return await this.callChromeAPI({
      api: "tabs.sendMessage",
      params: [t, e],
    });
  }
  static async executeScriptInWorld(t) {
    const { tabId: e, func: a, args: i = [], world: n = "ISOLATED" } = t;
    return await this.callChromeAPI({
      api: "scripting.executeScript",
      params: [
        {
          target: {
            tabId: e,
          },
          world: n,
          func: a,
          args: i,
        },
      ],
      options: {
        world: n,
      },
    });
  }
  static async insertCSSInWorld(t) {
    const { tabId: e, css: a, world: i = "ISOLATED" } = t;
    return await this.callChromeAPI({
      api: "scripting.insertCSS",
      params: [
        {
          target: {
            tabId: e,
          },
          css: a,
          origin: i === "MAIN" ? "USER" : "AUTHOR",
        },
      ],
      options: {
        world: i,
      },
    });
  }
  static async getManifest() {
    return await this.callChromeAPI({
      api: "runtime.getManifest",
      params: [],
    });
  }
  static async getPlatformInfo() {
    return await this.callChromeAPI({
      api: "runtime.getPlatformInfo",
      params: [],
    });
  }
  static async createNotification(t, e) {
    return await this.callChromeAPI({
      api: "notifications.create",
      params: [t, e],
    });
  }
  static async downloadFile(t) {
    return await this.callChromeAPI({
      api: "downloads.download",
      params: [t],
    });
  }
  static async downloadFileAsDataURL(t) {
    try {
      const e =
        typeof t === "string"
          ? {
              url: t,
            }
          : t;
      if (!e.url || typeof e.url !== "string") {
        return null;
      }
      const a = await this.sendMessage("Browser_axios_blob", {
        config: e,
      });
      if (a && a.success) {
        return a.data;
      } else {
        return null;
      }
    } catch (e) {
      return null;
    }
  }
  static async downloadFileAsBlob(t) {
    try {
      const e = await this.downloadFileAsDataURL(t);
      if (!e) {
        return null;
      }
      const a = e.split(",");
      const i = a[0].match(/:(.*?);/)[1];
      const n = atob(a[1]);
      const o = new Uint8Array(n.length);
      for (let t = 0; t < n.length; t++) {
        o[t] = n.charCodeAt(t);
      }
      return new Blob([o], {
        type: i,
      });
    } catch (e) {
      return null;
    }
  }
  static async downloadMultipleFilesAsDataURL(t, e = {}) {
    const { concurrency: a = 3, onProgress: i } = e;
    const n = [];
    let o = 0;
    for (let r = 0; r < t.length; r += a) {
      const e = t.slice(r, r + a);
      const s = await Promise.all(
        e.map(async (e) => {
          const a = typeof e === "string" ? e : e.url;
          const n = await this.downloadFileAsDataURL(e);
          o++;
          if (i) {
            i(o, t.length);
          }
          return {
            url: a,
            dataUrl: n,
            success: n !== null,
          };
        }),
      );
      n.push(...s);
    }
    return n;
  }
}
exports.default = i;
if (typeof window !== "undefined") {
  window.PluginAPI = i;
}

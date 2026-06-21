require("./4114.js");
require("./6573.js");
require("./8100.js");
require("./7936.js");
require("./7467.js");
require("./4732.js");
require("./9577.js");
require("./4979.js");
class r {
  static waitForBridge() {
    return new Promise((e) => {
      if (window.chrome && window.chrome.runtime) {
        e();
        return;
      }
      let t = 0;
      const n = 100;
      const r = setInterval(() => {
        t++;
        if ((window.chrome && window.chrome.runtime) || t >= n) {
          clearInterval(r);
          e();
        }
      }, 100);
    });
  }
  static async sendMessage(e, t = {}, n = 15000) {
    await this.waitForBridge();
    return new Promise((r, i) => {
      if (!window.chrome || !window.chrome.runtime) {
        i(new Error("Chrome 扩展环境不可用"));
        return;
      }
      const s = {
        cmd: e,
        type: e,
        ...t,
      };
      const a = setTimeout(() => {
        i(new Error(`[PluginAPI] sendMessage 超时(${n}ms): ${e}`));
      }, n);
      try {
        chrome.runtime.sendMessage(s, (e) => {
          clearTimeout(a);
          if (chrome.runtime.lastError) {
            i(new Error(chrome.runtime.lastError.message));
          } else {
            r(e);
          }
        });
      } catch (o) {
        clearTimeout(a);
        i(o);
      }
    });
  }
  static async get(e, t = {}, n = {}) {
    return await this.sendMessage("fetch", {
      url: e,
      method: "GET",
      params: t,
      ...n,
    });
  }
  static async post(e, t, n = {}) {
    return await this.sendMessage("fetch", {
      url: e,
      method: "POST",
      data: t,
      ...n,
    });
  }
  static async fetch(e, t = {}) {
    return await this.sendMessage("fetch", {
      url: e,
      ...t,
    });
  }
  static async request(e, t = {}) {
    return await this.fetch(e, t);
  }
  static async fetchWithRetry(e, t = {}, n = 3) {
    return await this.sendMessage("fetch", {
      url: e,
      retries: n,
      ...t,
    });
  }
  static async fetchWithTimeout(e, t = {}, n = 10000) {
    return await this.sendMessage("fetch", {
      url: e,
      timeout: n,
      ...t,
    });
  }
  static async downloadFile(e, t = {}) {
    return await this.sendMessage("fetch", {
      url: e,
      method: "GET",
      ...t,
    });
  }
  static async fetchWithHeaders(e, t = {}) {
    const {
      customHeaders: n = {},
      method: r = "GET",
      data: i,
      credentials: s = "include",
      ...a
    } = t;
    const o = {};
    for (const [l, c] of Object.entries(n)) {
      o[`kdcm-header-${l.toLowerCase()}`] = c;
    }
    return await this.sendMessage("fetchWithHeaders", {
      url: e,
      method: r,
      headers: o,
      data: i,
      credentials: s,
      ...a,
    });
  }
  static async setSession(e, t) {
    return await this.sendMessage("sessionStorage", {
      action: "set",
      key: e,
      value: t,
    });
  }
  static async getSession(e, t = null) {
    return await this.sendMessage("sessionStorage", {
      action: "get",
      key: e,
      defaultValue: t,
    });
  }
  static async setMultipleSession(e = {}) {
    return await this.sendMessage("sessionStorage", {
      action: "setMultiple",
      items: e,
    });
  }
  static async getMultipleSession(e = []) {
    return await this.sendMessage("sessionStorage", {
      action: "getMultiple",
      keys: e,
    });
  }
  static async removeSession(e) {
    return await this.sendMessage("sessionStorage", {
      action: "remove",
      key: e,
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
  static async setSessionWithExpiry(e, t, n = 30) {
    return await this.sendMessage("sessionStorage", {
      action: "setWithExpiry",
      key: e,
      value: t,
      expiryMinutes: n,
    });
  }
  static async getSessionWithExpiry(e) {
    return await this.sendMessage("sessionStorage", {
      action: "getWithExpiry",
      key: e,
    });
  }
  static async getCookies(e) {
    return await this.sendMessage("cookie", {
      action: "getAll",
      domain: e,
    });
  }
  static async getCookieString(e) {
    return await this.sendMessage("cookie", {
      action: "getString",
      domain: e,
    });
  }
  static async getCookie(e, t) {
    return await this.sendMessage("cookie", {
      action: "get",
      domain: e,
      name: t,
    });
  }
  static async setCookie(e) {
    return await this.sendMessage("cookie", {
      action: "set",
      details: e,
    });
  }
  static async removeCookie(e, t) {
    return await this.sendMessage("cookie", {
      action: "remove",
      url: e,
      name: t,
    });
  }
  static async removeAllCookies(e) {
    return await this.sendMessage("cookie", {
      action: "removeAll",
      domain: e,
    });
  }
  static async setBatchCookies(e) {
    return await this.sendMessage("cookie", {
      action: "setBatch",
      cookieList: e,
    });
  }
  static onCookieChanged(e) {
    if (!window.chrome || !window.chrome.cookies) {
      return () => {};
    }
    const t = (t) => {
      e(t);
    };
    chrome.cookies.onChanged.addListener(t);
    return () => {
      chrome.cookies.onChanged.removeListener(t);
    };
  }
  static async injectToAllFrames(e, t, n = {}) {
    return await this.sendMessage("iframe", {
      action: "injectToAllFrames",
      tabId: e,
      code: t,
      options: n,
    });
  }
  static async injectToFrame(e, t, n, r = {}) {
    return await this.sendMessage("iframe", {
      action: "injectToFrame",
      tabId: e,
      frameId: t,
      code: n,
      options: r,
    });
  }
  static async injectStyleToAllFrames(e, t, n = {}) {
    return await this.sendMessage("iframe", {
      action: "injectStyleToAllFrames",
      tabId: e,
      css: t,
      options: n,
    });
  }
  static async getAllFrames(e) {
    return await this.sendMessage("iframe", {
      action: "getAllFrames",
      tabId: e,
    });
  }
  static async findFrameByUrl(e, t) {
    return await this.sendMessage("iframe", {
      action: "findFrameByUrl",
      tabId: e,
      urlPattern: t,
    });
  }
  static async sendMessageToFrame(e, t, n) {
    return await this.sendMessage("iframe", {
      action: "sendMessageToFrame",
      tabId: e,
      frameId: t,
      message: n,
    });
  }
  static async injectToPageAndFrames(e, t, n = {}) {
    return await this.sendMessage("iframe", {
      action: "injectToPageAndFrames",
      tabId: e,
      code: t,
      options: n,
    });
  }
  static fileToBase64(e) {
    return new Promise((t, n) => {
      const r = new FileReader();
      r.onload = () => t(r.result);
      r.onerror = n;
      r.readAsDataURL(e);
    });
  }
  static async uploadFile(e, t, n = "file", r = {}) {
    const i = await this.fileToBase64(t);
    return await this.sendMessage("fileUpload", {
      action: "uploadSingle",
      url: e,
      file: {
        base64: i,
        name: t.name,
        type: t.type,
        size: t.size,
      },
      fieldName: n,
      extraData: r,
    });
  }
  static async uploadMultipleFiles(e, t, n = "files", r = {}) {
    const i = await Promise.all(
      t.map(async (e) => ({
        base64: await this.fileToBase64(e),
        name: e.name,
        type: e.type,
        size: e.size,
      })),
    );
    return await this.sendMessage("fileUpload", {
      action: "uploadMultiple",
      url: e,
      files: i,
      fieldName: n,
      extraData: r,
    });
  }
  static async uploadLargeFile(e, t, n = 1048576) {
    const r = await this.fileToBase64(t);
    return await this.sendMessage("fileUpload", {
      action: "uploadLarge",
      url: e,
      file: {
        base64: r,
        name: t.name,
        type: t.type,
        size: t.size,
      },
      chunkSize: n,
    });
  }
  static async validateFile(e, t = {}) {
    const n = await this.fileToBase64(e);
    return await this.sendMessage("fileUpload", {
      action: "validate",
      file: {
        base64: n,
        name: e.name,
        type: e.type,
        size: e.size,
      },
      options: t,
    });
  }
  static async base64ToFile(e, t, n = null) {
    return await this.sendMessage("fileUpload", {
      action: "base64ToFile",
      base64: e,
      filename: t,
      mimeType: n,
    });
  }
  static async setStorage(e, t) {
    return await this.sendMessage("set_storage", {
      [e]: t,
    });
  }
  static async getStorage(e) {
    return await this.sendMessage("get_storage", {
      data: e,
    });
  }
  static async getAllStorage() {
    return await this.sendMessage("get_storage", {
      data: null,
    });
  }
  static async removeStorage(e) {
    return await this.sendMessage("storage", {
      action: "remove",
      keys: e,
    });
  }
  static async clearStorage() {
    return await this.sendMessage("storage", {
      action: "clear",
    });
  }
  static async setChromeStorage(e, t, n = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "set",
      storageType: n,
      key: e,
      value: t,
    });
  }
  static async getChromeStorage(e, t = null, n = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "get",
      storageType: n,
      key: e,
      defaultValue: t,
    });
  }
  static async setMultipleChromeStorage(e, t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "setMultiple",
      storageType: t,
      items: e,
    });
  }
  static async getMultipleChromeStorage(e, t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getMultiple",
      storageType: t,
      keys: e,
    });
  }
  static async getAllChromeStorage(e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getAll",
      storageType: e,
    });
  }
  static async removeChromeStorage(e, t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "remove",
      storageType: t,
      keys: Array.isArray(e) ? e : [e],
    });
  }
  static async clearChromeStorage(e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "clear",
      storageType: e,
    });
  }
  static async getAllChromeStorageKeys(e = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getAllKeys",
      storageType: e,
    });
  }
  static async getChromeStorageBytesInUse(e = null, t = "sync") {
    return await this.sendMessage("chromeStorage", {
      action: "getBytesInUse",
      storageType: t,
      keys: e,
    });
  }
  static async setIndexedDB(e, t, n = null) {
    return await this.sendMessage("indexeddb_set", {
      data: {
        key: e,
        value: t,
        expireMinutes: n,
      },
    });
  }
  static async getIndexedDB(e) {
    return await this.sendMessage("indexeddb_get", {
      data: {
        key: e,
      },
    });
  }
  static async removeIndexedDB(e) {
    return await this.sendMessage("indexeddb_remove", {
      data: {
        key: e,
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
  static async setMultipleIndexedDB(e) {
    return await this.sendMessage("indexeddb_setMultiple", {
      data: e,
    });
  }
  static async clearCacheAndRefresh() {
    return new Promise((e) => {
      if (
        window.chrome &&
        window.chrome.runtime &&
        window.chrome.runtime.sendMessage
      ) {
        chrome.runtime.sendMessage(
          {
            type: "clear_cache_and_refresh",
          },
          (t) => {
            if (chrome.runtime.lastError) {
              e({
                success: false,
                message: chrome.runtime.lastError.message,
                fallback: true,
              });
            } else if (t && t.success) {
              e({
                success: true,
                message: t.message || "缓存已清除，插件配置已刷新",
              });
            } else {
              e({
                success: false,
                message: t?.message || "清除失败",
                fallback: true,
              });
            }
          },
        );
      } else {
        const t = "clear_cache_" + Date.now();
        const n = (r) => {
          if (
            r.data &&
            r.data.type === "CLEAR_CACHE_RESPONSE" &&
            r.data.messageId === t
          ) {
            window.removeEventListener("message", n);
            if (r.data.success) {
              e({
                success: true,
                message: r.data.message || "缓存已清除，插件配置已刷新",
                method: "postMessage",
              });
            } else {
              e({
                success: false,
                message: r.data.message || "清除失败",
                method: "postMessage",
              });
            }
          }
        };
        window.addEventListener("message", n);
        window.postMessage(
          {
            type: "CLEAR_CACHE_AND_REFRESH",
            messageId: t,
          },
          "*",
        );
        setTimeout(() => {
          window.removeEventListener("message", n);
          e({
            success: false,
            message: "清除缓存请求超时",
            timeout: true,
          });
        }, 3000);
      }
    });
  }
  static async clearCache(e = "config") {
    return new Promise((t) => {
      if (
        window.chrome &&
        window.chrome.runtime &&
        window.chrome.runtime.sendMessage
      ) {
        chrome.runtime.sendMessage(
          {
            type: "clear_cache",
            cacheType: e,
          },
          (e) => {
            if (chrome.runtime.lastError) {
              t({
                success: false,
                message: chrome.runtime.lastError.message,
              });
            } else {
              t(
                e || {
                  success: true,
                },
              );
            }
          },
        );
      } else {
        const n = "clear_cache_type_" + Date.now();
        const r = (e) => {
          if (
            e.data &&
            e.data.type === "CLEAR_CACHE_TYPE_RESPONSE" &&
            e.data.messageId === n
          ) {
            window.removeEventListener("message", r);
            t(e.data);
          }
        };
        window.addEventListener("message", r);
        window.postMessage(
          {
            type: "CLEAR_CACHE_TYPE",
            messageId: n,
            cacheType: e,
          },
          "*",
        );
        setTimeout(() => {
          window.removeEventListener("message", r);
          t({
            success: false,
            message: "超时",
            timeout: true,
          });
        }, 3000);
      }
    });
  }
  static async callChromeAPI(e) {
    const { api: t, params: n = [], options: r = {} } = e;
    if (!t || typeof t !== "string") {
      throw new Error("API 路径不能为空");
    }
    if (!Array.isArray(n)) {
      throw new Error("params 必须是数组");
    }
    if (!r.bypassWhitelist && !this._isAPIWhitelisted(t)) {
      throw new Error(
        `API "${t}" 不在白名单中，如需使用请添加到白名单或设置 bypassWhitelist: true`,
      );
    }
    return await this.sendMessage("chrome_api_call", {
      api: t,
      params: n,
      options: r,
    });
  }
  static async batchCallChromeAPI(e) {
    if (!Array.isArray(e)) {
      throw new Error("calls 必须是数组");
    }
    return await this.sendMessage("chrome_api_batch_call", {
      calls: e,
    });
  }
  static _isAPIWhitelisted(e) {
    const t = [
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
    return t.includes(e);
  }
  static addToWhitelist(e) {}
  static async queryTabs(e = {}) {
    const t = await this.callChromeAPI({
      api: "tabs.query",
      params: [e],
    });
    if (t.success) {
      return t.data;
    } else {
      return [];
    }
  }
  static async getCurrentTab() {
    const e = await this.queryTabs({
      active: true,
      currentWindow: true,
    });
    if (e && e.length > 0) {
      return e[0];
    } else {
      return null;
    }
  }
  static async createTab(e) {
    const t = await this.callChromeAPI({
      api: "tabs.create",
      params: [e],
    });
    if (t.success) {
      return t.data;
    } else {
      return null;
    }
  }
  static async sendMessageToTab(e, t) {
    return await this.callChromeAPI({
      api: "tabs.sendMessage",
      params: [e, t],
    });
  }
  static async executeScriptInWorld(e) {
    const { tabId: t, func: n, args: r = [], world: i = "ISOLATED" } = e;
    return await this.callChromeAPI({
      api: "scripting.executeScript",
      params: [
        {
          target: {
            tabId: t,
          },
          world: i,
          func: n,
          args: r,
        },
      ],
      options: {
        world: i,
      },
    });
  }
  static async insertCSSInWorld(e) {
    const { tabId: t, css: n, world: r = "ISOLATED" } = e;
    return await this.callChromeAPI({
      api: "scripting.insertCSS",
      params: [
        {
          target: {
            tabId: t,
          },
          css: n,
          origin: r === "MAIN" ? "USER" : "AUTHOR",
        },
      ],
      options: {
        world: r,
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
  static async createNotification(e, t) {
    return await this.callChromeAPI({
      api: "notifications.create",
      params: [e, t],
    });
  }
  static async downloadFile(e) {
    return await this.callChromeAPI({
      api: "downloads.download",
      params: [e],
    });
  }
  static async downloadFileAsDataURL(e) {
    try {
      const t =
        typeof e === "string"
          ? {
              url: e,
            }
          : e;
      if (!t.url || typeof t.url !== "string") {
        return null;
      }
      const n = await this.sendMessage("Browser_axios_blob", {
        config: t,
      });
      if (n && n.success) {
        return n.data;
      } else {
        return null;
      }
    } catch (t) {
      return null;
    }
  }
  static async downloadFileAsBlob(e) {
    try {
      const t = await this.downloadFileAsDataURL(e);
      if (!t) {
        return null;
      }
      const n = t.split(",");
      const r = n[0].match(/:(.*?);/)[1];
      const i = atob(n[1]);
      const s = new Uint8Array(i.length);
      for (let e = 0; e < i.length; e++) {
        s[e] = i.charCodeAt(e);
      }
      return new Blob([s], {
        type: r,
      });
    } catch (t) {
      return null;
    }
  }
  static async downloadMultipleFilesAsDataURL(e, t = {}) {
    const { concurrency: n = 3, onProgress: r } = t;
    const i = [];
    let s = 0;
    for (let a = 0; a < e.length; a += n) {
      const t = e.slice(a, a + n);
      const o = await Promise.all(
        t.map(async (t) => {
          const n = typeof t === "string" ? t : t.url;
          const i = await this.downloadFileAsDataURL(t);
          s++;
          if (r) {
            r(s, e.length);
          }
          return {
            url: n,
            dataUrl: i,
            success: i !== null,
          };
        }),
      );
      i.push(...o);
    }
    return i;
  }
}
exports.default = r;
if (typeof window !== "undefined") {
  window.PluginAPI = r;
}

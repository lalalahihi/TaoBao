var i = require("./8287.js");
class a {
  constructor() {
    this.manifestVersion = this._getManifestVersion();
  }
  _getManifestVersion() {
    if (
      typeof window.__PLUGIN_MANIFEST_VERSION__ !== "undefined" &&
      window.__PLUGIN_MANIFEST_VERSION__ === 3
    ) {
      return 3;
    } else {
      return 2;
    }
  }
  async setInterceptor(t) {
    const { id: e, urlPattern: s, headers: i, enabled: a = true } = t;
    if (e && s && i) {
      if (typeof i !== "object" || Object.keys(i).length === 0) {
        return {
          success: false,
          error: "headers 必须是非空对象",
        };
      } else if (this.manifestVersion === 2) {
        return await this._setInterceptorV2(t);
      } else {
        return await this._setInterceptorV3(t);
      }
    } else {
      return {
        success: false,
        error: "参数不完整: 需要 id, urlPattern, headers",
      };
    }
  }
  async _setInterceptorV2(t) {
    const { id: e, urlPattern: s, headers: a } = t;
    const o = this._generateV2InterceptCode(e, s, a);
    return new Promise((t) => {
      (0, i.zJ)({
        type: "run_in_background",
        data: [o],
        fun: (s) => {
          if (s && !s.error) {
            t({
              success: true,
              id: e,
            });
          } else {
            t({
              success: false,
              error: s?.error || "未知错误",
            });
          }
        },
      });
    });
  }
  async _setInterceptorV3(t) {
    const e = await this.hasInterceptor(t.id);
    if (e) {
      return {
        success: true,
        id: t.id,
        alreadyExists: true,
        message: "拦截器已存在,跳过设置",
      };
    } else {
      return new Promise((e) => {
        (0, i.zJ)({
          type: "set_request_header_interceptor",
          data: t,
          fun: (t) => {
            const s = t.result;
            if (s && s.success) {
              e(s);
            } else {
              e({
                success: false,
                error: s?.error || "未知错误",
              });
            }
          },
        });
      });
    }
  }
  _generateV2InterceptCode(t, e, s) {
    const i = JSON.stringify(s);
    return `\n(function() {\n  const interceptorId = '${t}';\n  const urlPattern = '${e}';\n  const headers = ${i};\n  \n  // 检查是否已存在同名拦截器\n  if (window.__interceptors && window.__interceptors[interceptorId]) {\n    console.log('[V2 拦截器] 拦截器已存在,跳过: ' + interceptorId);\n    return;\n  }\n  \n  // 初始化拦截器存储\n  if (!window.__interceptors) {\n    window.__interceptors = {};\n  }\n  \n  // 注册拦截器\n  const listener = function(details) {\n    if (details.url.indexOf(urlPattern) === -1) {\n      return;\n    }\n    \n    console.log('[V2 拦截器 ' + interceptorId + '] 拦截请求:', details.url);\n    \n    let modified = false;\n    const requestHeaders = details.requestHeaders || [];\n    \n    // 修改或添加请求头\n    for (const headerName in headers) {\n      const headerValue = headers[headerName];\n      let found = false;\n      \n      for (let i = 0; i < requestHeaders.length; i++) {\n        if (requestHeaders[i].name.toLowerCase() === headerName.toLowerCase()) {\n          requestHeaders[i].value = headerValue;\n          found = true;\n          modified = true;\n          break;\n        }\n      }\n      \n      if (!found) {\n        requestHeaders.push({\n          name: headerName,\n          value: headerValue\n        });\n        modified = true;\n      }\n    }\n    \n    if (modified) {\n      return { requestHeaders: requestHeaders };\n    }\n  };\n  \n  chrome.webRequest.onBeforeSendHeaders.addListener(\n    listener,\n    { urls: ["<all_urls>"] },\n    ["blocking", "requestHeaders", "extraHeaders"]\n  );\n  \n  // 保存拦截器引用\n  window.__interceptors[interceptorId] = {\n    listener: listener,\n    urlPattern: urlPattern,\n    headers: headers\n  };\n  \n  console.log('[V2 拦截器] ✅ 已注册: ' + interceptorId);\n})();\n    `.trim();
  }
  async removeInterceptor(t) {
    if (t) {
      if (this.manifestVersion === 2) {
        return await this._removeInterceptorV2(t);
      } else {
        return await this._removeInterceptorV3(t);
      }
    } else {
      return {
        success: false,
        error: "缺少拦截器ID",
      };
    }
  }
  async _removeInterceptorV2(t) {
    const e =
      `\n(function() {\n  const interceptorId = '${t}';\n  \n  if (window.__interceptors && window.__interceptors[interceptorId]) {\n    const interceptor = window.__interceptors[interceptorId];\n    chrome.webRequest.onBeforeSendHeaders.removeListener(interceptor.listener);\n    delete window.__interceptors[interceptorId];\n    console.log('[V2 拦截器] ✅ 已移除: ' + interceptorId);\n  } else {\n    console.warn('[V2 拦截器] 拦截器不存在: ' + interceptorId);\n  }\n})();\n    `.trim();
    return new Promise((s) => {
      (0, i.zJ)({
        type: "run_in_background",
        data: [e],
        fun: (e) => {
          if (e && !e.error) {
            s({
              success: true,
              id: t,
            });
          } else {
            s({
              success: false,
              error: e?.error || "未知错误",
            });
          }
        },
      });
    });
  }
  async _removeInterceptorV3(t) {
    return new Promise((e) => {
      (0, i.zJ)({
        type: "remove_request_header_interceptor",
        data: {
          id: t,
        },
        fun: (t) => {
          const s = t.result;
          if (s && s.success) {
            e(s);
          } else {
            e({
              success: false,
              error: s?.error || "未知错误",
            });
          }
        },
      });
    });
  }
  async updateInterceptor(t, e) {
    if (this.manifestVersion === 2) {
      await this.removeInterceptor(t);
      return await this.setInterceptor({
        id: t,
        ...e,
      });
    } else {
      return new Promise((s) => {
        (0, i.zJ)({
          type: "update_request_header_interceptor",
          data: {
            id: t,
            updates: e,
          },
          fun: (t) => {
            const e = t.result;
            if (e && e.success) {
              s(e);
            } else {
              s({
                success: false,
                error: e?.error || "未知错误",
              });
            }
          },
        });
      });
    }
  }
  async toggleInterceptor(t, e) {
    if (this.manifestVersion === 2) {
      if (e) {
        return {
          success: false,
          error: "V2 不支持启用操作",
        };
      } else {
        return await this.removeInterceptor(t);
      }
    } else {
      return new Promise((s) => {
        (0, i.zJ)({
          type: "toggle_request_header_interceptor",
          data: {
            id: t,
            enabled: e,
          },
          fun: (t) => {
            const e = t.result;
            if (e && e.success) {
              s(e);
            } else {
              s({
                success: false,
                error: e?.error || "未知错误",
              });
            }
          },
        });
      });
    }
  }
  async listInterceptors() {
    if (this.manifestVersion === 2) {
      return [];
    } else {
      return new Promise((t) => {
        (0, i.zJ)({
          type: "list_request_header_interceptors",
          data: {},
          fun: (e) => {
            const s = e.result;
            if (s && s.success) {
              t(s.interceptors || []);
            } else {
              t([]);
            }
          },
        });
      });
    }
  }
  async hasInterceptor(t) {
    return (
      this.manifestVersion !== 2 &&
      new Promise((e) => {
        (0, i.zJ)({
          type: "has_request_header_interceptor",
          data: {
            id: t,
          },
          fun: (t) => {
            const s = t.result;
            if (s && s.success) {
              e(s.exists || false);
            } else {
              e(false);
            }
          },
        });
      })
    );
  }
  async clearAll() {
    if (this.manifestVersion === 2) {
      return {
        success: false,
        error: "V2 不支持批量清空",
      };
    } else {
      return new Promise((t) => {
        (0, i.zJ)({
          type: "clear_all_request_header_interceptors",
          data: {},
          fun: (e) => {
            const s = e.result;
            if (s && s.success) {
              t(s);
            } else {
              t({
                success: false,
                error: s?.error || "未知错误",
              });
            }
          },
        });
      });
    }
  }
}
exports.A = new a();

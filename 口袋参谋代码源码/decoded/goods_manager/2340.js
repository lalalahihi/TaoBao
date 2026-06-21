require.d(exports, {
  Se: function () {
    return u;
  },
});
require("./4603.js");
require("./7566.js");
require("./8721.js");
require("./2543.js");
function r() {
  return (
    typeof window !== "undefined" &&
    window.location &&
    (window.location.hostname.includes("jd.com") ||
      window.location.hostname.includes("360buy.com"))
  );
}
function i(e) {
  return e && e.appid && e.functionId && e.client && e.clientVersion;
}
function s(e, t = 10000) {
  return new Promise((n, r) => {
    const i = "jdResult_" + Date.now();
    const s = "jd-injector-" + Date.now();
    const a = () => {
      document.removeEventListener(i, o);
      const e = document.getElementById(s);
      if (e) {
        e.remove();
      }
    };
    const o = (e) => {
      a();
      n(e.detail);
    };
    document.addEventListener(i, o);
    const l = e.replace(/\$\{eventName\}/g, i);
    const c = document.createElement("script");
    c.id = s;
    c.textContent = l;
    document.head.appendChild(c);
    setTimeout(() => {
      a();
      r(new Error("代码执行超时"));
    }, t);
  });
}
async function a(e, t = {}) {
  const { timeout: n = 10000, validateParams: a = true } = t;
  try {
    if (!r()) {
      throw new Error("当前环境不是京东页面");
    }
    if (a && !i(e)) {
      throw new Error("参数验证失败");
    }
    const t = {
      appid: e.appid,
      functionId: e.functionId,
      client: e.client,
      clientVersion: e.clientVersion,
      t: e.t || Date.now(),
      body: e.body || "",
    };
    const o = `\n      (async function() {\n        try {\n          if (typeof window.PSign?.sign !== 'function') {\n            document.dispatchEvent(new CustomEvent('\${eventName}', {\n              detail: { error: 'PSign不可用' }\n            }));\n            return;\n          }\n          \n          if (typeof window.SHA256 !== 'function') {\n            document.dispatchEvent(new CustomEvent('\${eventName}', {\n              detail: { error: 'SHA256不可用' }\n            }));\n            return;\n          }\n          \n          // 关键：先对body进行SHA256哈希，然后再签名\n          const signParams = ${JSON.stringify(t)};\n          signParams.body = window.SHA256(signParams.body).toString();\n          \n          const result = await window.PSign.sign(signParams);\n          \n          if (!result?.h5st) {\n            document.dispatchEvent(new CustomEvent('\${eventName}', {\n              detail: { error: '签名生成失败' }\n            }));\n            return;\n          }\n          \n          document.dispatchEvent(new CustomEvent('\${eventName}', {\n            detail: { success: true, h5st: result.h5st }\n          }));\n        } catch (error) {\n          document.dispatchEvent(new CustomEvent('\${eventName}', {\n            detail: { error: error.message || '签名异常' }\n          }));\n        }\n      })();\n    `;
    const l = await s(o, n);
    if (l.error) {
      throw new Error(l.error);
    }
    if (!l.success || !l.h5st) {
      throw new Error("签名生成失败");
    }
    return l.h5st;
  } catch (o) {
    throw new Error(`H5ST签名失败: ${o.message}`);
  }
}
function o() {
  try {
    if (typeof document === "undefined") {
      return "";
    }
    const e = document.cookie.split(";");
    for (let t of e) {
      const [e, n] = t.trim().split("=");
      if (e === "__jda") {
        return decodeURIComponent(n || "");
      }
    }
    return "";
  } catch (e) {
    return "";
  }
}
function l(e = {}) {
  const { timeout: t = 10000 } = e;
  try {
    if (!r()) {
      return null;
    }
    const e = "jdJsTokenSync_" + Date.now();
    const n = "jstoken-sync-" + Date.now();
    const i = `\n      (function() {\n        try {\n          if (typeof window.getJsToken !== 'function') {\n            document.dispatchEvent(new CustomEvent('${e}', {\n              detail: { \n                success: false, \n                error: 'getJsToken不可用',\n                jsToken: '',\n                fp: ''\n              }\n            }));\n            return;\n          }\n          \n          window.getJsToken(function(e) {\n            if (!e) {\n              document.dispatchEvent(new CustomEvent('${e}', {\n                detail: { \n                  success: false, \n                  error: '获取结果为空',\n                  jsToken: '',\n                  fp: ''\n                }\n              }));\n              return;\n            }\n            \n            document.dispatchEvent(new CustomEvent('${e}', {\n              detail: { \n                success: true, \n                jsToken: e.jsToken || '',\n                fp: e.fp || '',\n                rawResult: e\n              }\n            }));\n          });\n        } catch (error) {\n          document.dispatchEvent(new CustomEvent('${e}', {\n            detail: { \n              success: false, \n              error: error.message || '执行异常',\n              jsToken: '',\n              fp: ''\n            }\n          }));\n        }\n      })();\n    `;
    let s = null;
    let a = false;
    const o = (t) => {
      s = t.detail;
      a = true;
      document.removeEventListener(e, o);
    };
    document.addEventListener(e, o);
    const l = document.createElement("script");
    l.id = n;
    l.textContent = i;
    document.head.appendChild(l);
    const c = Date.now();
    while (!a && Date.now() - c < t) {
      const e = Date.now();
      while (Date.now() - e < 50);
    }
    const u = document.getElementById(n);
    if (u) {
      u.remove();
    }
    document.removeEventListener(e, o);
    if (a && s.success) {
      return {
        success: true,
        jsToken: s.jsToken || "",
        fp: s.fp || "",
        rawResult: s.rawResult,
      };
    } else {
      return null;
    }
  } catch (n) {
    return null;
  }
}
function c(e, t = {}) {
  const { timeout: n = 10000 } = t;
  try {
    if (!r()) {
      e({
        success: false,
        error: "当前环境不是京东页面",
        jsToken: "",
        fp: "",
      });
      return;
    }
    const t =
      "\n      (function() {\n        try {\n          if (typeof window.getJsToken !== 'function') {\n            document.dispatchEvent(new CustomEvent('${eventName}', {\n              detail: { \n                success: false, \n                error: 'getJsToken不可用',\n                jsToken: '',\n                fp: ''\n              }\n            }));\n            return;\n          }\n          \n          window.getJsToken(function(e) {\n            if (!e) {\n              document.dispatchEvent(new CustomEvent('${eventName}', {\n                detail: { \n                  success: false, \n                  error: '获取结果为空',\n                  jsToken: '',\n                  fp: ''\n                }\n              }));\n              return;\n            }\n            \n            document.dispatchEvent(new CustomEvent('${eventName}', {\n              detail: { \n                success: true, \n                jsToken: e.jsToken || '',\n                fp: e.fp || '',\n                rawResult: e\n              }\n            }));\n          });\n        } catch (error) {\n          document.dispatchEvent(new CustomEvent('${eventName}', {\n            detail: { \n              success: false, \n              error: error.message || '执行异常',\n              jsToken: '',\n              fp: ''\n            }\n          }));\n        }\n      })();\n    ";
    s(t, n)
      .then((t) => {
        t.success;
        e(t);
      })
      .catch((t) => {
        e({
          success: false,
          error: t.message,
          jsToken: "",
          fp: "",
        });
      });
  } catch (i) {
    e({
      success: false,
      error: i.message,
      jsToken: "",
      fp: "",
    });
  }
}
async function u(e) {
  const {
    appid: t,
    functionId: n,
    client: r = "pc",
    clientVersion: i = "1.0.0",
    route: s = "",
    contenType: c = "application/json, text/plain, */*",
    body: u = {},
    extraParams: d = {},
    headers: p = {},
    options: h = {},
    success: f,
    error: m,
  } = e;
  const {
    needUuid: g = true,
    needEidToken: y = true,
    needH5st: _ = true,
    timeout: w = 15000,
  } = h;
  try {
    if (!t || !n) {
      throw new Error("appid和functionId为必需参数");
    }
    const e = Date.now();
    const h = JSON.stringify(u);
    const v = {
      appid: t,
      functionId: n,
      client: r,
      clientVersion: i,
      t: e,
      body: h,
    };
    let k = "";
    let S = "";
    let x = "";
    if (g) {
      k = o();
    }
    if (y) {
      try {
        const e = await l();
        if (e && e.success) {
          S = e.jsToken || "";
        }
      } catch (b) {}
    }
    if (_) {
      try {
        x = await a(v);
      } catch (b) {}
    }
    let C = new URLSearchParams();
    C =
      n == "mGetsByColor"
        ? new URLSearchParams({
            functionId: n,
            appid: t,
            client: r,
            clientVersion: i,
            t: e.toString(),
            body: h,
            ...d,
          })
        : new URLSearchParams({
            appid: t,
            functionId: n,
            client: r,
            clientVersion: i,
            t: e.toString(),
            body: h,
            ...d,
          });
    if (g && k) {
      C.set("uuid", k);
    }
    if (y && S) {
      C.set("x-api-eid-token", S);
    }
    if (_ && x) {
      C.set("h5st", x);
    }
    C.set("loginType", "3");
    let E = "https://api.m.jd.com";
    if (s && s.trim()) {
      const e = s.trim().replace(/^\/+/, "").replace(/\/+$/, "");
      if (e) {
        E += `/${e}`;
      }
    }
    const I = `${E}?${C.toString()}`;
    return new Promise((e, t) => {
      let n = "json";
      if (c && c.includes("text/plain")) {
        n = "text";
      }
      let r = "";
      try {
        const e = window.location.href;
        const t = e.match(/item\.jd\.com\/(\d+)\.html/);
        if (t && t[1]) {
          r = t[1];
        }
      } catch (b) {}
      const i = {
        "x-rp-client": "h5_1.0.0",
      };
      if (r) {
        i["x-referer-page"] = `https://item.jd.com/${r}.html`;
      }
      const s = {
        ...i,
        ...p,
      };
      $.ajax({
        url: I,
        type: "GET",
        dataType: n,
        xhrFields: {
          withCredentials: true,
        },
        headers: s,
        timeout: w,
        contentType: c,
        success: (t) => {
          try {
            if (typeof t === "string") {
              if (t.includes("callback(")) {
                const e = t.replace(/^[^(]*\(/, "").replace(/\)$/, "");
                t = JSON.parse(e);
              } else {
                t = JSON.parse(t);
              }
            } else if (typeof t !== "object" || t === null) {
              t = {
                data: t,
              };
            }
          } catch (n) {
            if (typeof t === "string") {
              t = {
                rawData: t,
                parseError: n.message,
              };
            }
          }
          if (typeof f === "function") {
            try {
              f(t);
            } catch (r) {}
          }
          e(t);
        },
        error: (e, n, r) => {
          const i = `京东API请求失败: ${n} - ${r}`;
          if (typeof m === "function") {
            try {
              m(e, n, r);
            } catch (s) {}
          }
          t(new Error(i));
        },
      });
    });
  } catch (b) {
    const e = `京东API请求配置失败: ${b.message}`;
    if (typeof m === "function") {
      try {
        m(null, "config_error", b.message);
      } catch (v) {}
    }
    throw new Error(e);
  }
}
function d(e, t, n, r, i = {}) {
  return u({
    appid: e,
    functionId: t,
    body: n,
    success: r,
    options: i,
  });
}
exports.Ay = {
  getH5st: a,
  getJsToken: c,
  getJsTokenSync: l,
  getUuId: o,
  checkJdEnvironment: r,
  validateSignParams: i,
  requestJdApi: u,
  jdApiRequest: d,
};

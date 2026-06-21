require.d(exports, {
  apiGet: function () {
    return A;
  },
  apiPost: function () {
    return x;
  },
  apiPostEncrypt: function () {
    return z;
  },
  apiPostJson: function () {
    return v;
  },
  extractRootDomain: function () {
    return k;
  },
  getQueryParam: function () {
    return r;
  },
});
require("./4603.js");
require("./7566.js");
require("./8721.js");
import * as i from "./6806.js";
const n = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
const o = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
function r(t, e) {
  e ||= window.location.href;
  t = t.replace(/[\[\]]/g, "\\$&");
  var a = new RegExp("[?&]" + t + "(=([^&#]*)|&|#|$)");
  var i = a.exec(e);
  if (i) {
    if (i[2]) {
      return decodeURIComponent(i[2].replace(/\+/g, " "));
    } else {
      return "";
    }
  } else {
    return null;
  }
}
async function s() {
  try {
    const t = await (0, i.getUserToken)();
    return t || "";
  } catch (t) {
    return "";
  }
}
function c() {
  return (
    window.localStorage.getItem("cj-tools-plugin-token") ||
    (window.AppConfig && window.AppConfig.toolsPluginToken) ||
    ""
  );
}
function d() {
  try {
    return true;
  } catch (t) {
    return false;
  }
}
function l() {
  try {
    localStorage.setItem("cj-csp-" + location.hostname, "1");
  } catch (t) {}
}
function p() {
  if (window.vm_new && window.vm_new.$loading) {
    return window.vm_new.$loading({
      background: "rgba(0,0,0,0.1)",
    });
  } else {
    return null;
  }
}
function u(t) {
  if (n && n.error) {
    n.error(t || "服务器开小差了,请稍候再查！");
  } else {
    alert(t || "服务器开小差了,请稍候再查！");
  }
}
function m() {
  if (!window._isLoginInProgress && !window._isLoginDialogOpen) {
    if (window._tokenCache) {
      if (window._tokenCache.expires === 0) {
        setTimeout(() => {
          if (!window._tokenCache || !window._tokenCache.token) {
            g();
          }
        }, 500);
        return;
      }
      if (window._tokenCache.token) {
        return;
      }
    }
    g();
  }
}
function g() {
  try {
    Promise.resolve()
      .then(require.bind(require, 6806))
      .then((e) => {
        const { showApiLoginDialog: a } = e;
        if (a) {
          a("登录已失效，请重新登录");
        } else {
          t();
        }
      })
      .catch((e) => {
        t();
      });
  } catch (e) {
    t();
  }
  function t() {
    if (o && o.alert) {
      o.alert("登录已失效，请重新登录", "提示", {
        type: "warning",
        confirmButtonText: "确定",
      });
    } else {
      alert("登录已失效，请重新登录");
    }
  }
}
function f(t) {
  if (window.vm_new && window.vm_new.openBlock) {
    window.vm_new.openBlock(t);
  } else if (o && o.alert) {
    o.alert("请完成滑块验证", "提示", {
      type: "warning",
    });
  } else {
    alert("请完成滑块验证");
  }
}
function h(t, e, a, i, n, o) {
  if (!a && e) {
    e.close();
  }
  let r = null;
  if (t && t.success && t.data) {
    r = t.data;
  } else if (t) {
    r = t;
  }
  if (r) {
    if (r.code === 102 || r.code === 101) {
      m();
      return;
    }
    if (r.code === 55555) {
      f(r.data);
      return;
    }
    if (i) {
      i(r);
    }
  } else if (typeof n === "function") {
    n(new Error("PluginAPI返回数据为空"));
  } else {
    u("请求失败");
  }
}
function b(t, e, a, i, n) {
  if (!a && e) {
    e.close();
  }
  if (typeof i === "function") {
    i(t);
  } else {
    u("请求失败");
  }
}
function x(t, e = {}, i, n = false, o, r = {}) {
  let g = "";
  if (!n) {
    g = p();
  }
  s()
    .then((s) => {
      r["tools-plugin-token"] = c();
      r["user-token"] = s;
      let p =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let x = t.indexOf("http") !== -1 ? t : p + t;
      function v() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((a) => {
            const s = a.default;
            const c = Object.keys(e || {})
              .map(
                (t) => encodeURIComponent(t) + "=" + encodeURIComponent(e[t]),
              )
              .join("&");
            s.fetch(x, {
              method: "post",
              data: c,
              headers: {
                ...r,
                "Content-Type": "application/x-www-form-urlencoded",
              },
            })
              .then((e) => {
                if (
                  e &&
                  e.data &&
                  (e.data.code === 102 || e.data.code === 101) &&
                  t.includes("/plugin/api/feature/track")
                ) {
                  if (!n && g) {
                    g.close();
                  }
                  if (i) {
                    i(e.data);
                  }
                  return;
                }
                h(e, g, n, i, o, "apiPost");
              })
              .catch((t) => {
                b(t, g, n, o, "apiPost");
              });
          })
          .catch((t) => {
            if (!n && g) {
              g.close();
            }
            if (typeof o === "function") {
              o(t);
            } else {
              u("请求失败");
            }
          });
      }
      if (d()) {
        v();
      } else {
        $.ajax({
          type: "post",
          dataType: "json",
          data: e,
          url: x,
          headers: r,
          success: function (e) {
            if (!n && g) {
              g.close();
            }
            if (e.code === 102 || e.code === 101) {
              if (t.includes("/plugin/api/feature/track")) {
                if (i) {
                  i(e);
                }
                return;
              } else {
                m();
                return;
              }
            }
            if (e.code !== 55555) {
              if (i) {
                i(e);
              }
            } else {
              f(e.data);
            }
          },
          error: function (t) {
            const e =
              t &&
              (t.statusText === "error" ||
                t.status === 0 ||
                (t.responseText &&
                  t.responseText.includes("Content Security Policy")));
            if (e) {
              l();
              v();
            } else {
              if (!n && g) {
                g.close();
              }
              if (typeof o === "function") {
                o(t);
              } else {
                u(t && t.statusText);
              }
            }
          },
        });
      }
    })
    .catch((t) => {
      if (!n && g) {
        g.close();
      }
      if (typeof o === "function") {
        o(t);
      } else {
        u("获取登录信息失败");
      }
    });
}
function v(t, e = {}, i, n = false, o, r = {}) {
  let g = "";
  if (!n) {
    g = p();
  }
  s()
    .then((s) => {
      r["tools-plugin-token"] = c();
      r["user-token"] = s;
      r["Content-Type"] = "application/json";
      let p =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let x = t.indexOf("http") !== -1 ? t : p + t;
      function v() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((a) => {
            const s = a.default;
            s.post(x, e, {
              headers: r,
            })
              .then((e) => {
                if (
                  e &&
                  e.data &&
                  (e.data.code === 102 || e.data.code === 101) &&
                  t.includes("/plugin/api/feature/track")
                ) {
                  if (!n && g) {
                    g.close();
                  }
                  if (i) {
                    i(e.data);
                  }
                  return;
                }
                h(e, g, n, i, o, "apiPostJson");
              })
              .catch((t) => {
                b(t, g, n, o, "apiPostJson");
              });
          })
          .catch((t) => {
            if (!n && g) {
              g.close();
            }
            if (typeof o === "function") {
              o(t);
            } else {
              u("请求失败");
            }
          });
      }
      if (d()) {
        v();
      } else {
        $.ajax({
          type: "post",
          dataType: "json",
          contentType: "application/json",
          data: JSON.stringify(e),
          url: x,
          headers: r,
          success: function (e) {
            if (!n && g) {
              g.close();
            }
            if (e.code === 102 || e.code === 101) {
              if (t.includes("/plugin/api/feature/track")) {
                if (i) {
                  i(e);
                }
                return;
              } else {
                m();
                return;
              }
            }
            if (e.code !== 55555) {
              if (i) {
                i(e);
              }
            } else {
              f(e.data);
            }
          },
          error: function (t) {
            const e =
              t &&
              (t.statusText === "error" ||
                t.status === 0 ||
                (t.responseText &&
                  t.responseText.includes("Content Security Policy")));
            if (e) {
              l();
              v();
            } else {
              if (!n && g) {
                g.close();
              }
              if (typeof o === "function") {
                o(t);
              } else {
                u(t && t.statusText);
              }
            }
          },
        });
      }
    })
    .catch((t) => {
      if (!n && g) {
        g.close();
      }
      if (typeof o === "function") {
        o(t);
      } else {
        u("获取登录信息失败");
      }
    });
}
let y = null;
async function w() {
  if (!y) {
    const t = await Promise.resolve().then(require.bind(require, 9264));
    y = t.default;
  }
  return y;
}
function k(t) {
  try {
    const e = t || window.location.href;
    const a = new URL(e).hostname;
    const i = a.split(".");
    if (i.length < 2) {
      return "";
    } else {
      return "." + i.slice(-2).join(".");
    }
  } catch (e) {
    return "";
  }
}
async function _(t) {
  if (window.cookieToolsTb) {
    return window.cookieToolsTb;
  }
  const e = t || k();
  if (!e) {
    return "";
  }
  try {
    const t = await w();
    const a = await t.getCookieString(e);
    if (a && a.success && a.data) {
      return a.data;
    } else {
      return "";
    }
  } catch (a) {
    return "";
  }
}
function C(t) {
  let e = 5381;
  for (let a = 0; a < t.length; a++) {
    e = ((e << 5) + e) ^ t.charCodeAt(a);
    e >>>= 0;
  }
  return e.toString(16).padStart(8, "0");
}
async function S(t) {
  try {
    const e = await w();
    const a = await e.getChromeStorage(t, null, "local");
    if (a && a.success && a.data) {
      return a.data;
    } else {
      return null;
    }
  } catch (e) {
    return null;
  }
}
async function T(t, e) {
  try {
    const a = await w();
    await a.setChromeStorage(t, e, "local");
  } catch (a) {}
}
function I(t, e) {
  if (!t) {
    return "";
  }
  const a = t.split(";");
  for (let i = 0; i < a.length; i++) {
    const t = a[i].trim();
    const n = t.indexOf("=");
    if (n === -1) {
      continue;
    }
    const o = t.substring(0, n).trim();
    if (o === e) {
      return t.substring(n + 1).trim();
    }
  }
  return "";
}
async function z(t = 10001, e = "/plugin/api/core/event/push", i) {
  let n;
  try {
    const t = await Promise.resolve().then(require.bind(require, 6806));
    n = await Promise.resolve(t.isLoggedIn());
    if (!n) {
      return;
    }
  } catch (E) {
    return;
  }
  const o = i || k();
  const r = await _(o);
  if (!r) {
    return;
  }
  const p = I(r, "unb");
  const u = p ? p.split("_")[0] : "";
  if (!u) {
    return;
  }
  const m = "cj_evt_" + C(u);
  const g = await S(m);
  if (g && g.ts) {
    const t = (Date.now() - Number(g.ts)) / 3600000;
    if (t <= 5) {
      return;
    }
  }
  const { aesEncrypt: f } = await Promise.resolve().then(
    require.bind(require, 4583),
  );
  const h = {
    code: t,
    data: r,
  };
  const b = f(JSON.stringify(h));
  if (!b) {
    return;
  }
  const x = await s();
  const v = {
    "tools-plugin-token": c(),
    "user-token": x,
    "Content-Type": "application/json",
  };
  const y =
    (window.AppConfig && window.AppConfig.apiHost) ||
    "https://safe.koudai89.com";
  const z = e.indexOf("http") !== -1 ? e : y + e;
  async function A() {
    const t = await w();
    const e = await t.fetch(z, {
      method: "post",
      data: b,
      headers: v,
    });
    if (e && e.data) {
      return e.data;
    } else {
      return e;
    }
  }
  function P() {
    return new Promise((t, e) => {
      $.ajax({
        type: "post",
        contentType: "application/json",
        dataType: "json",
        data: b,
        url: z,
        headers: v,
        success: (e) => {
          t(e);
        },
        error: (a) => {
          const i = a && (a.status === 0 || a.statusText === "error");
          if (i) {
            l();
            A().then(t).catch(e);
          } else {
            e(a);
          }
        },
      });
    });
  }
  try {
    let t;
    t = d() ? await A() : await P();
    if (t && t.code === 0) {
      await T(m, {
        ts: Date.now(),
      });
    }
  } catch (E) {}
}
function A(t, e = {}, i, n = false, o, r = {}) {
  let g = "";
  if (!n) {
    g = p();
  }
  s()
    .then((s) => {
      r["tools-plugin-token"] = c();
      r["user-token"] = s;
      let p =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let x = t.indexOf("http") !== -1 ? t : p + t;
      function v() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((t) => {
            const a = t.default;
            let s = x;
            if (e && Object.keys(e).length > 0) {
              const t = $.param(e);
              s += (s.includes("?") ? "&" : "?") + t;
            }
            a.get(
              s,
              {},
              {
                headers: r,
              },
            )
              .then((t) => {
                h(t, g, n, i, o, "apiGet");
              })
              .catch((t) => {
                b(t, g, n, o, "apiGet");
              });
          })
          .catch((t) => {
            if (!n && g) {
              g.close();
            }
            if (typeof o === "function") {
              o(t);
            } else {
              u("请求失败");
            }
          });
      }
      if (d()) {
        v();
      } else {
        $.ajax({
          type: "get",
          dataType: "json",
          data: e,
          url: x,
          headers: r,
          success: function (t) {
            if (!n && g) {
              g.close();
            }
            if (t.code !== 102 && t.code !== 101) {
              if (t.code !== 55555) {
                if (i) {
                  i(t);
                }
              } else {
                f(t.data);
              }
            } else {
              m();
            }
          },
          error: function (t) {
            const e =
              t &&
              (t.statusText === "error" ||
                t.status === 0 ||
                (t.responseText &&
                  t.responseText.includes("Content Security Policy")));
            if (e) {
              l();
              v();
            } else {
              if (!n && g) {
                g.close();
              }
              if (typeof o === "function") {
                o(t);
              } else {
                u(t && t.statusText);
              }
            }
          },
        });
      }
    })
    .catch((t) => {
      if (!n && g) {
        g.close();
      }
      if (typeof o === "function") {
        o(t);
      } else {
        u("获取登录信息失败");
      }
    });
}

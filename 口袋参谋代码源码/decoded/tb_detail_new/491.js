require.d(exports, {
  $P: function () {
    return _;
  },
  Vg: function () {
    return D;
  },
  apiPostJson: function () {
    return w;
  },
  uv: function () {
    return P;
  },
});
require("./4114.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var i = require("./898.js");
const a = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
const o = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
async function n() {
  try {
    const t = await (0, i.getUserToken)();
    return t || "";
  } catch (t) {
    return "";
  }
}
function r() {
  return (
    window.localStorage.getItem("cj-tools-plugin-token") ||
    (window.AppConfig && window.AppConfig.toolsPluginToken) ||
    ""
  );
}
function l() {
  try {
    return true;
  } catch (t) {
    return false;
  }
}
function c() {
  try {
    localStorage.setItem("cj-csp-" + location.hostname, "1");
  } catch (t) {}
}
function d() {
  if (window.vm_new && window.vm_new.$loading) {
    return window.vm_new.$loading({
      background: "rgba(0,0,0,0.1)",
    });
  } else {
    return null;
  }
}
function u(t) {
  if (a && a.error) {
    a.error(t || "服务器开小差了,请稍候再查！");
  } else {
    alert(t || "服务器开小差了,请稍候再查！");
  }
}
function p() {
  if (!window._isLoginInProgress && !window._isLoginDialogOpen) {
    if (window._tokenCache) {
      if (window._tokenCache.expires === 0) {
        setTimeout(() => {
          if (!window._tokenCache || !window._tokenCache.token) {
            h();
          }
        }, 500);
        return;
      }
      if (window._tokenCache.token) {
        return;
      }
    }
    h();
  }
}
function h() {
  try {
    Promise.resolve()
      .then(require.bind(require, 898))
      .then((e) => {
        const { showApiLoginDialog: s } = e;
        if (s) {
          s("登录已失效，请重新登录");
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
function g(t) {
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
function m(t, e, s, i, a, o) {
  if (!s && e) {
    e.close();
  }
  let n = null;
  if (t && t.success && t.data) {
    n = t.data;
  } else if (t) {
    n = t;
  }
  if (n) {
    if (n.code === 102 || n.code === 101) {
      p();
      return;
    }
    if (n.code === 55555) {
      g(n.data);
      return;
    }
    if (i) {
      i(n);
    }
  } else if (typeof a === "function") {
    a(new Error("PluginAPI返回数据为空"));
  } else {
    u("请求失败");
  }
}
function f(t, e, s, i, a) {
  if (!s && e) {
    e.close();
  }
  if (typeof i === "function") {
    i(t);
  } else {
    u("请求失败");
  }
}
function _(t, e = {}, i, a = false, o, h = {}) {
  let _ = "";
  if (!a) {
    _ = d();
  }
  n()
    .then((n) => {
      h["tools-plugin-token"] = r();
      h["user-token"] = n;
      let d =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let w = t.indexOf("http") !== -1 ? t : d + t;
      function y() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((s) => {
            const n = s.default;
            const r = Object.keys(e || {})
              .map(
                (t) => encodeURIComponent(t) + "=" + encodeURIComponent(e[t]),
              )
              .join("&");
            n.fetch(w, {
              method: "post",
              data: r,
              headers: {
                ...h,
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
                  if (!a && _) {
                    _.close();
                  }
                  if (i) {
                    i(e.data);
                  }
                  return;
                }
                m(e, _, a, i, o, "apiPost");
              })
              .catch((t) => {
                f(t, _, a, o, "apiPost");
              });
          })
          .catch((t) => {
            if (!a && _) {
              _.close();
            }
            if (typeof o === "function") {
              o(t);
            } else {
              u("请求失败");
            }
          });
      }
      if (l()) {
        y();
      } else {
        $.ajax({
          type: "post",
          dataType: "json",
          data: e,
          url: w,
          headers: h,
          success: function (e) {
            if (!a && _) {
              _.close();
            }
            if (e.code === 102 || e.code === 101) {
              if (t.includes("/plugin/api/feature/track")) {
                if (i) {
                  i(e);
                }
                return;
              } else {
                p();
                return;
              }
            }
            if (e.code !== 55555) {
              if (i) {
                i(e);
              }
            } else {
              g(e.data);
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
              c();
              y();
            } else {
              if (!a && _) {
                _.close();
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
      if (!a && _) {
        _.close();
      }
      if (typeof o === "function") {
        o(t);
      } else {
        u("获取登录信息失败");
      }
    });
}
function w(t, e = {}, i, a = false, o, h = {}) {
  let _ = "";
  if (!a) {
    _ = d();
  }
  n()
    .then((n) => {
      h["tools-plugin-token"] = r();
      h["user-token"] = n;
      h["Content-Type"] = "application/json";
      let d =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let w = t.indexOf("http") !== -1 ? t : d + t;
      function y() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((s) => {
            const n = s.default;
            n.post(w, e, {
              headers: h,
            })
              .then((e) => {
                if (
                  e &&
                  e.data &&
                  (e.data.code === 102 || e.data.code === 101) &&
                  t.includes("/plugin/api/feature/track")
                ) {
                  if (!a && _) {
                    _.close();
                  }
                  if (i) {
                    i(e.data);
                  }
                  return;
                }
                m(e, _, a, i, o, "apiPostJson");
              })
              .catch((t) => {
                f(t, _, a, o, "apiPostJson");
              });
          })
          .catch((t) => {
            if (!a && _) {
              _.close();
            }
            if (typeof o === "function") {
              o(t);
            } else {
              u("请求失败");
            }
          });
      }
      if (l()) {
        y();
      } else {
        $.ajax({
          type: "post",
          dataType: "json",
          contentType: "application/json",
          data: JSON.stringify(e),
          url: w,
          headers: h,
          success: function (e) {
            if (!a && _) {
              _.close();
            }
            if (e.code === 102 || e.code === 101) {
              if (t.includes("/plugin/api/feature/track")) {
                if (i) {
                  i(e);
                }
                return;
              } else {
                p();
                return;
              }
            }
            if (e.code !== 55555) {
              if (i) {
                i(e);
              }
            } else {
              g(e.data);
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
              c();
              y();
            } else {
              if (!a && _) {
                _.close();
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
      if (!a && _) {
        _.close();
      }
      if (typeof o === "function") {
        o(t);
      } else {
        u("获取登录信息失败");
      }
    });
}
let y = null;
async function b() {
  if (!y) {
    const t = await Promise.resolve().then(require.bind(require, 9264));
    y = t.default;
  }
  return y;
}
function v(t) {
  try {
    const e = t || window.location.href;
    const s = new URL(e).hostname;
    const i = s.split(".");
    if (i.length < 2) {
      return "";
    } else {
      return "." + i.slice(-2).join(".");
    }
  } catch (e) {
    return "";
  }
}
async function x(t) {
  if (window.cookieToolsTb) {
    return window.cookieToolsTb;
  }
  const e = t || v();
  if (!e) {
    return "";
  }
  try {
    const t = await b();
    const s = await t.getCookieString(e);
    if (s && s.success && s.data) {
      return s.data;
    } else {
      return "";
    }
  } catch (s) {
    return "";
  }
}
function C(t) {
  let e = 5381;
  for (let s = 0; s < t.length; s++) {
    e = ((e << 5) + e) ^ t.charCodeAt(s);
    e >>>= 0;
  }
  return e.toString(16).padStart(8, "0");
}
async function k(t) {
  try {
    const e = await b();
    const s = await e.getChromeStorage(t, null, "local");
    if (s && s.success && s.data) {
      return s.data;
    } else {
      return null;
    }
  } catch (e) {
    return null;
  }
}
async function S(t, e) {
  try {
    const s = await b();
    await s.setChromeStorage(t, e, "local");
  } catch (s) {}
}
function I(t, e) {
  if (!t) {
    return "";
  }
  const s = t.split(";");
  for (let i = 0; i < s.length; i++) {
    const t = s[i].trim();
    const a = t.indexOf("=");
    if (a === -1) {
      continue;
    }
    const o = t.substring(0, a).trim();
    if (o === e) {
      return t.substring(a + 1).trim();
    }
  }
  return "";
}
async function P(t = 10001, e = "/plugin/api/core/event/push", i) {
  let a;
  try {
    const t = await Promise.resolve().then(require.bind(require, 898));
    a = await Promise.resolve(t.isLoggedIn());
    if (!a) {
      return;
    }
  } catch (L) {
    return;
  }
  const o = i || v();
  const d = await x(o);
  if (!d) {
    return;
  }
  const u = I(d, "unb");
  const p = u ? u.split("_")[0] : "";
  if (!p) {
    return;
  }
  const h = "cj_evt_" + C(p);
  const g = await k(h);
  if (g && g.ts) {
    const t = (Date.now() - Number(g.ts)) / 3600000;
    if (t <= 5) {
      return;
    }
  }
  const { aesEncrypt: m } = await Promise.resolve().then(
    require.bind(require, 4583),
  );
  const f = {
    code: t,
    data: d,
  };
  const _ = m(JSON.stringify(f));
  if (!_) {
    return;
  }
  const w = await n();
  const y = {
    "tools-plugin-token": r(),
    "user-token": w,
    "Content-Type": "application/json",
  };
  const P =
    (window.AppConfig && window.AppConfig.apiHost) ||
    "https://safe.koudai89.com";
  const D = e.indexOf("http") !== -1 ? e : P + e;
  async function T() {
    const t = await b();
    const e = await t.fetch(D, {
      method: "post",
      data: _,
      headers: y,
    });
    if (e && e.data) {
      return e.data;
    } else {
      return e;
    }
  }
  function E() {
    return new Promise((t, e) => {
      $.ajax({
        type: "post",
        contentType: "application/json",
        dataType: "json",
        data: _,
        url: D,
        headers: y,
        success: (e) => {
          t(e);
        },
        error: (s) => {
          const i = s && (s.status === 0 || s.statusText === "error");
          if (i) {
            c();
            T().then(t).catch(e);
          } else {
            e(s);
          }
        },
      });
    });
  }
  try {
    let t;
    t = l() ? await T() : await E();
    if (t && t.code === 0) {
      await S(h, {
        ts: Date.now(),
      });
    }
  } catch (L) {}
}
function D(t, e = {}, i, a = false, o, h = {}) {
  let _ = "";
  if (!a) {
    _ = d();
  }
  n()
    .then((n) => {
      h["tools-plugin-token"] = r();
      h["user-token"] = n;
      let d =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let w = t.indexOf("http") !== -1 ? t : d + t;
      function y() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((t) => {
            const s = t.default;
            let n = w;
            if (e && Object.keys(e).length > 0) {
              const t = $.param(e);
              n += (n.includes("?") ? "&" : "?") + t;
            }
            s.get(
              n,
              {},
              {
                headers: h,
              },
            )
              .then((t) => {
                m(t, _, a, i, o, "apiGet");
              })
              .catch((t) => {
                f(t, _, a, o, "apiGet");
              });
          })
          .catch((t) => {
            if (!a && _) {
              _.close();
            }
            if (typeof o === "function") {
              o(t);
            } else {
              u("请求失败");
            }
          });
      }
      if (l()) {
        y();
      } else {
        $.ajax({
          type: "get",
          dataType: "json",
          data: e,
          url: w,
          headers: h,
          success: function (t) {
            if (!a && _) {
              _.close();
            }
            if (t.code !== 102 && t.code !== 101) {
              if (t.code !== 55555) {
                if (i) {
                  i(t);
                }
              } else {
                g(t.data);
              }
            } else {
              p();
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
              c();
              y();
            } else {
              if (!a && _) {
                _.close();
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
      if (!a && _) {
        _.close();
      }
      if (typeof o === "function") {
        o(t);
      } else {
        u("获取登录信息失败");
      }
    });
}

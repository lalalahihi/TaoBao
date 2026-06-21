require.d(exports, {
  apiGet: function () {
    return O;
  },
  apiPost: function () {
    return _;
  },
  apiPostEncrypt: function () {
    return T;
  },
  apiPostJson: function () {
    return w;
  },
  apiSafePost: function () {
    return A;
  },
  extractRootDomain: function () {
    return k;
  },
  getQueryParam: function () {
    return a;
  },
});
require("./4114.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
import * as r from "./898.js";
const i = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
const s = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
function a(e, t) {
  t ||= window.location.href;
  e = e.replace(/[\[\]]/g, "\\$&");
  var n = new RegExp("[?&]" + e + "(=([^&#]*)|&|#|$)");
  var r = n.exec(t);
  if (r) {
    if (r[2]) {
      return decodeURIComponent(r[2].replace(/\+/g, " "));
    } else {
      return "";
    }
  } else {
    return null;
  }
}
async function o() {
  try {
    const e = await (0, r.getUserToken)();
    return e || "";
  } catch (e) {
    return "";
  }
}
function l() {
  return (
    window.localStorage.getItem("cj-tools-plugin-token") ||
    (window.AppConfig && window.AppConfig.toolsPluginToken) ||
    ""
  );
}
function c() {
  try {
    return true;
  } catch (e) {
    return false;
  }
}
function u() {
  try {
    localStorage.setItem("cj-csp-" + location.hostname, "1");
  } catch (e) {}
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
function p(e) {
  if (i && i.error) {
    i.error(e || "服务器开小差了,请稍候再查！");
  } else {
    alert(e || "服务器开小差了,请稍候再查！");
  }
}
function h() {
  if (!window._isLoginInProgress && !window._isLoginDialogOpen) {
    if (window._tokenCache) {
      if (window._tokenCache.expires === 0) {
        setTimeout(() => {
          if (!window._tokenCache || !window._tokenCache.token) {
            f();
          }
        }, 500);
        return;
      }
      if (window._tokenCache.token) {
        return;
      }
    }
    f();
  }
}
function f() {
  try {
    Promise.resolve()
      .then(require.bind(require, 898))
      .then((t) => {
        const { showApiLoginDialog: n } = t;
        if (n) {
          n("登录已失效，请重新登录");
        } else {
          e();
        }
      })
      .catch((t) => {
        e();
      });
  } catch (t) {
    e();
  }
  function e() {
    if (s && s.alert) {
      s.alert("登录已失效，请重新登录", "提示", {
        type: "warning",
        confirmButtonText: "确定",
      });
    } else {
      alert("登录已失效，请重新登录");
    }
  }
}
function m(e) {
  if (window.vm_new && window.vm_new.openBlock) {
    window.vm_new.openBlock(e);
  } else if (s && s.alert) {
    s.alert("请完成滑块验证", "提示", {
      type: "warning",
    });
  } else {
    alert("请完成滑块验证");
  }
}
function g(e, t, n, r, i, s) {
  if (!n && t) {
    t.close();
  }
  let a = null;
  if (e && e.success && e.data) {
    a = e.data;
  } else if (e) {
    a = e;
  }
  if (a) {
    if (a.code === 102 || a.code === 101) {
      h();
      return;
    }
    if (a.code === 55555) {
      m(a.data);
      return;
    }
    if (r) {
      r(a);
    }
  } else if (typeof i === "function") {
    i(new Error("PluginAPI返回数据为空"));
  } else {
    p("请求失败");
  }
}
function y(e, t, n, r, i) {
  if (!n && t) {
    t.close();
  }
  if (typeof r === "function") {
    r(e);
  } else {
    p("请求失败");
  }
}
function _(e, t = {}, r, i = false, s, a = {}) {
  let f = "";
  if (!i) {
    f = d();
  }
  o()
    .then((o) => {
      a["tools-plugin-token"] = l();
      a["user-token"] = o;
      let d =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let _ = e.indexOf("http") !== -1 ? e : d + e;
      function w() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((n) => {
            const o = n.default;
            const l = Object.keys(t || {})
              .map(
                (e) => encodeURIComponent(e) + "=" + encodeURIComponent(t[e]),
              )
              .join("&");
            o.fetch(_, {
              method: "post",
              data: l,
              headers: {
                ...a,
                "Content-Type": "application/x-www-form-urlencoded",
              },
            })
              .then((t) => {
                if (
                  t &&
                  t.data &&
                  (t.data.code === 102 || t.data.code === 101) &&
                  e.includes("/plugin/api/feature/track")
                ) {
                  if (!i && f) {
                    f.close();
                  }
                  if (r) {
                    r(t.data);
                  }
                  return;
                }
                g(t, f, i, r, s, "apiPost");
              })
              .catch((e) => {
                y(e, f, i, s, "apiPost");
              });
          })
          .catch((e) => {
            if (!i && f) {
              f.close();
            }
            if (typeof s === "function") {
              s(e);
            } else {
              p("请求失败");
            }
          });
      }
      if (c()) {
        w();
      } else {
        $.ajax({
          type: "post",
          dataType: "json",
          data: t,
          url: _,
          headers: a,
          success: function (t) {
            if (!i && f) {
              f.close();
            }
            if (t.code === 102 || t.code === 101) {
              if (e.includes("/plugin/api/feature/track")) {
                if (r) {
                  r(t);
                }
                return;
              } else {
                h();
                return;
              }
            }
            if (t.code !== 55555) {
              if (r) {
                r(t);
              }
            } else {
              m(t.data);
            }
          },
          error: function (e) {
            const t =
              e &&
              (e.statusText === "error" ||
                e.status === 0 ||
                (e.responseText &&
                  e.responseText.includes("Content Security Policy")));
            if (t) {
              u();
              w();
            } else {
              if (!i && f) {
                f.close();
              }
              if (typeof s === "function") {
                s(e);
              } else {
                p(e && e.statusText);
              }
            }
          },
        });
      }
    })
    .catch((e) => {
      if (!i && f) {
        f.close();
      }
      if (typeof s === "function") {
        s(e);
      } else {
        p("获取登录信息失败");
      }
    });
}
function w(e, t = {}, r, i = false, s, a = {}) {
  let f = "";
  if (!i) {
    f = d();
  }
  o()
    .then((o) => {
      a["tools-plugin-token"] = l();
      a["user-token"] = o;
      a["Content-Type"] = "application/json";
      let d =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let _ = e.indexOf("http") !== -1 ? e : d + e;
      function w() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((n) => {
            const o = n.default;
            o.post(_, t, {
              headers: a,
            })
              .then((t) => {
                if (
                  t &&
                  t.data &&
                  (t.data.code === 102 || t.data.code === 101) &&
                  e.includes("/plugin/api/feature/track")
                ) {
                  if (!i && f) {
                    f.close();
                  }
                  if (r) {
                    r(t.data);
                  }
                  return;
                }
                g(t, f, i, r, s, "apiPostJson");
              })
              .catch((e) => {
                y(e, f, i, s, "apiPostJson");
              });
          })
          .catch((e) => {
            if (!i && f) {
              f.close();
            }
            if (typeof s === "function") {
              s(e);
            } else {
              p("请求失败");
            }
          });
      }
      if (c()) {
        w();
      } else {
        $.ajax({
          type: "post",
          dataType: "json",
          contentType: "application/json",
          data: JSON.stringify(t),
          url: _,
          headers: a,
          success: function (t) {
            if (!i && f) {
              f.close();
            }
            if (t.code === 102 || t.code === 101) {
              if (e.includes("/plugin/api/feature/track")) {
                if (r) {
                  r(t);
                }
                return;
              } else {
                h();
                return;
              }
            }
            if (t.code !== 55555) {
              if (r) {
                r(t);
              }
            } else {
              m(t.data);
            }
          },
          error: function (e) {
            const t =
              e &&
              (e.statusText === "error" ||
                e.status === 0 ||
                (e.responseText &&
                  e.responseText.includes("Content Security Policy")));
            if (t) {
              u();
              w();
            } else {
              if (!i && f) {
                f.close();
              }
              if (typeof s === "function") {
                s(e);
              } else {
                p(e && e.statusText);
              }
            }
          },
        });
      }
    })
    .catch((e) => {
      if (!i && f) {
        f.close();
      }
      if (typeof s === "function") {
        s(e);
      } else {
        p("获取登录信息失败");
      }
    });
}
let b = null;
async function v() {
  if (!b) {
    const e = await Promise.resolve().then(require.bind(require, 9264));
    b = e.default;
  }
  return b;
}
function k(e) {
  try {
    const t = e || window.location.href;
    const n = new URL(t).hostname;
    const r = n.split(".");
    if (r.length < 2) {
      return "";
    } else {
      return "." + r.slice(-2).join(".");
    }
  } catch (t) {
    return "";
  }
}
async function S(e) {
  if (window.cookieToolsTb) {
    return window.cookieToolsTb;
  }
  const t = e || k();
  if (!t) {
    return "";
  }
  try {
    const e = await v();
    const n = await e.getCookieString(t);
    if (n && n.success && n.data) {
      return n.data;
    } else {
      return "";
    }
  } catch (n) {
    return "";
  }
}
function x(e) {
  let t = 5381;
  for (let n = 0; n < e.length; n++) {
    t = ((t << 5) + t) ^ e.charCodeAt(n);
    t >>>= 0;
  }
  return t.toString(16).padStart(8, "0");
}
async function C(e) {
  try {
    const t = await v();
    const n = await t.getChromeStorage(e, null, "local");
    if (n && n.success && n.data) {
      return n.data;
    } else {
      return null;
    }
  } catch (t) {
    return null;
  }
}
async function E(e, t) {
  try {
    const n = await v();
    await n.setChromeStorage(e, t, "local");
  } catch (n) {}
}
function I(e, t) {
  if (!e) {
    return "";
  }
  const n = e.split(";");
  for (let r = 0; r < n.length; r++) {
    const e = n[r].trim();
    const i = e.indexOf("=");
    if (i === -1) {
      continue;
    }
    const s = e.substring(0, i).trim();
    if (s === t) {
      return e.substring(i + 1).trim();
    }
  }
  return "";
}
async function T(e = 10001, t = "/plugin/api/core/event/push", r) {
  let i;
  try {
    const e = await Promise.resolve().then(require.bind(require, 898));
    i = await Promise.resolve(e.isLoggedIn());
    if (!i) {
      return;
    }
  } catch (D) {
    return;
  }
  const s = r || k();
  const a = await S(s);
  if (!a) {
    return;
  }
  const d = I(a, "unb");
  const p = d ? d.split("_")[0] : "";
  if (!p) {
    return;
  }
  const h = "cj_evt_" + x(p);
  const f = await C(h);
  if (f && f.ts) {
    const e = (Date.now() - Number(f.ts)) / 3600000;
    if (e <= 5) {
      return;
    }
  }
  const { aesEncrypt: m } = await Promise.resolve().then(
    require.bind(require, 4583),
  );
  const g = {
    code: e,
    data: a,
  };
  const y = m(JSON.stringify(g));
  if (!y) {
    return;
  }
  const _ = await o();
  const w = {
    "tools-plugin-token": l(),
    "user-token": _,
    "Content-Type": "application/json",
  };
  const b =
    (window.AppConfig && window.AppConfig.apiHost) ||
    "https://safe.koudai89.com";
  const T = t.indexOf("http") !== -1 ? t : b + t;
  async function A() {
    const e = await v();
    const t = await e.fetch(T, {
      method: "post",
      data: y,
      headers: w,
    });
    if (t && t.data) {
      return t.data;
    } else {
      return t;
    }
  }
  function P() {
    return new Promise((e, t) => {
      $.ajax({
        type: "post",
        contentType: "application/json",
        dataType: "json",
        data: y,
        url: T,
        headers: w,
        success: (t) => {
          e(t);
        },
        error: (n) => {
          const r = n && (n.status === 0 || n.statusText === "error");
          if (r) {
            u();
            A().then(e).catch(t);
          } else {
            t(n);
          }
        },
      });
    });
  }
  try {
    let e;
    e = c() ? await A() : await P();
    if (e && e.code === 0) {
      await E(h, {
        ts: Date.now(),
      });
    }
  } catch (D) {}
}
function A(e, t = {}, r, i = {}) {
  const {
    encryptParams: s = false,
    encryptResponse: a = false,
    isload: f = false,
    error: _,
    headers: w = {},
  } = i;
  let b = "";
  if (!f) {
    b = d();
  }
  o()
    .then(async (i) => {
      if (!i) {
        if (!f && b) {
          b.close();
        }
        h();
        return;
      }
      try {
        const { body: d, signHeaders: v } = await P(i, t, s);
        const k = v["X-Plugin-Timestamp"];
        const S = {
          ...w,
          ...v,
          "tools-plugin-token": l(),
          "user-token": i,
          "Content-Type": "application/json",
        };
        let x =
          (window.AppConfig && window.AppConfig.apiHost) ||
          "https://safe.koudai89.com";
        let C = e.indexOf("http") !== -1 ? e : x + e;
        function E(e) {
          if (!f && b) {
            b.close();
          }
          if (e.code !== 102 && e.code !== 101) {
            if (e.code !== 55555) {
              if (a && e.code === 0 && e.data) {
                const t = D(e.data, k, i);
                if (t !== null) {
                  e = {
                    ...e,
                    data: t,
                  };
                }
              }
              if (r) {
                r(e);
              }
            } else {
              m(e.data);
            }
          } else {
            h();
          }
        }
        function I() {
          Promise.resolve()
            .then(require.bind(require, 9264))
            .then((e) => {
              const t = e.default;
              t.fetch(C, {
                method: "post",
                data: JSON.stringify(d),
                headers: S,
              })
                .then((e) => {
                  g(e, b, f, E, _, "apiSafePost");
                })
                .catch((e) => {
                  y(e, b, f, _, "apiSafePost");
                });
            })
            .catch((e) => {
              if (!f && b) {
                b.close();
              }
              if (typeof _ === "function") {
                _(e);
              } else {
                p("请求失败");
              }
            });
        }
        if (c()) {
          I();
          return;
        }
        $.ajax({
          type: "post",
          dataType: "json",
          contentType: "application/json",
          data: JSON.stringify(d),
          url: C,
          headers: S,
          success: function (e) {
            E(e);
          },
          error: function (e) {
            const t = e && (e.statusText === "error" || e.status === 0);
            if (t) {
              u();
              I();
            } else {
              if (!f && b) {
                b.close();
              }
              if (typeof _ === "function") {
                _(e);
              } else {
                p(e && e.statusText);
              }
            }
          },
        });
      } catch (o) {
        if (!f && b) {
          b.close();
        }
        if (typeof _ === "function") {
          _(o);
        } else {
          p("请求失败");
        }
      }
    })
    .catch((e) => {
      if (!f && b) {
        b.close();
      }
      if (typeof _ === "function") {
        _(e);
      } else {
        p("获取登录信息失败");
      }
    });
}
async function P(e, t, r) {
  const i = window.CryptoJS;
  if (!i) {
    throw new Error("CryptoJS 未加载，请确认 source/crypto-js.js 已注入");
  }
  const s = String(Date.now());
  const a = new Date().toISOString().substring(0, 10);
  const o = i.HmacSHA256(a + "cj_plugin_v1", e).toString();
  const l = Object.keys(t)
    .sort()
    .filter((e) => t[e] !== undefined && t[e] !== null);
  const c = l.map((e) => `${e}=${t[e]}`);
  c.push(`_ts=${s}`);
  const u = c.join("&");
  const d = i.HmacSHA256(u, o).toString();
  const p = {
    "X-Plugin-Timestamp": s,
    "X-Plugin-Sign": d,
  };
  if (r) {
    const { aesEncrypt: e } = await Promise.resolve().then(
      require.bind(require, 4583),
    );
    const r = e(JSON.stringify(t));
    if (!r) {
      throw new Error("AES 参数加密失败");
    }
    return {
      body: {
        _enc: r,
      },
      signHeaders: p,
    };
  }
  return {
    body: {
      ...t,
    },
    signHeaders: p,
  };
}
function D(e, t, n) {
  try {
    const r = window.CryptoJS;
    if (!r) {
      return null;
    }
    const i = r.HmacSHA256("cj_resp_key_" + t, n).toString();
    const s = r.HmacSHA256("cj_resp_iv_" + t, n).toString();
    const a = i.substring(0, 16);
    const o = s.substring(0, 16);
    const l = r.enc.Utf8.parse(a);
    const c = r.enc.Utf8.parse(o);
    const u = r.AES.decrypt(e, l, {
      iv: c,
      mode: r.mode.CBC,
      padding: r.pad.Pkcs7,
    });
    const d = u.toString(r.enc.Utf8);
    if (d) {
      return JSON.parse(d);
    } else {
      return null;
    }
  } catch (r) {
    return null;
  }
}
function M(e) {
  if (!e || typeof e !== "object" || Array.isArray(e)) {
    return "";
  }
  const t = [];
  for (const n of Object.keys(e)) {
    const r = e[n];
    if (r === undefined || r === null) {
      continue;
    }
    const i = encodeURIComponent(n);
    if (Array.isArray(r)) {
      for (const e of r) {
        if (e !== undefined && e !== null) {
          t.push(`${i}=${encodeURIComponent(String(e))}`);
        }
      }
    } else if (typeof r === "object") {
      t.push(`${i}=${encodeURIComponent(JSON.stringify(r))}`);
    } else {
      t.push(`${i}=${encodeURIComponent(String(r))}`);
    }
  }
  return t.join("&");
}
function O(e, t = {}, r, i = false, s, a = {}) {
  let f = "";
  if (!i) {
    f = d();
  }
  o()
    .then((o) => {
      a["tools-plugin-token"] = l();
      a["user-token"] = o;
      let d =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let _ = e.indexOf("http") !== -1 ? e : d + e;
      function w() {
        Promise.resolve()
          .then(require.bind(require, 9264))
          .then((e) => {
            const n = e.default;
            let o = _;
            const l = M(t);
            if (l) {
              o += (o.includes("?") ? "&" : "?") + l;
            }
            n.get(
              o,
              {},
              {
                headers: a,
              },
            )
              .then((e) => {
                g(e, f, i, r, s, "apiGet");
              })
              .catch((e) => {
                y(e, f, i, s, "apiGet");
              });
          })
          .catch((e) => {
            if (!i && f) {
              f.close();
            }
            if (typeof s === "function") {
              s(e);
            } else {
              p("请求失败");
            }
          });
      }
      if (c()) {
        w();
      } else {
        $.ajax({
          type: "get",
          dataType: "json",
          data: t,
          url: _,
          headers: a,
          success: function (e) {
            if (!i && f) {
              f.close();
            }
            if (e.code !== 102 && e.code !== 101) {
              if (e.code !== 55555) {
                if (r) {
                  r(e);
                }
              } else {
                m(e.data);
              }
            } else {
              h();
            }
          },
          error: function (e) {
            const t =
              e &&
              (e.statusText === "error" ||
                e.status === 0 ||
                (e.responseText &&
                  e.responseText.includes("Content Security Policy")));
            if (t) {
              u();
              w();
            } else {
              if (!i && f) {
                f.close();
              }
              if (typeof s === "function") {
                s(e);
              } else {
                p(e && e.statusText);
              }
            }
          },
        });
      }
    })
    .catch((e) => {
      if (!i && f) {
        f.close();
      }
      if (typeof s === "function") {
        s(e);
      } else {
        p("获取登录信息失败");
      }
    });
}

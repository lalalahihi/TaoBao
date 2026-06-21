require.d(exports, {
  ML: function () {
    return D;
  },
  V1: function () {
    return F;
  },
  fc: function () {
    return k;
  },
});
let r = {
  cookieStr: "",
  cookies: {},
  lastUpdate: 0,
  updatePromise: null,
};
let i = "";
let s = false;
function a(e = "taobao") {
  if (r.updatePromise) {
    return r.updatePromise;
  }
  const t = e === "1688" ? "https://www.1688.com" : "https://www.taobao.com";
  r.updatePromise = new Promise(async (e) => {
    try {
      const { default: i } = await Promise.resolve().then(
        require.bind(require, 9264),
      );
      const s = await i.getCookieString(t);
      if (s && s.success && s.data && typeof s.data === "string") {
        const t = s.data;
        r.cookieStr = t;
        const n = {};
        const i = r.cookieStr.split(";");
        for (let e = 0; e < i.length; e++) {
          if (i[e] && i[e].indexOf("=") !== -1) {
            const t = i[e].split("=");
            const r = t[0].trim();
            const s = t[1].trim();
            n[r] = s;
          }
        }
        r.cookies = n;
        r.lastUpdate = Date.now();
        n.x5sec;
        n._m_h5_tk;
        r.updatePromise = null;
        e(r.cookies);
      } else {
        const t = document.cookie;
        if (t) {
          const n = {};
          const i = t.split(";");
          for (let e = 0; e < i.length; e++) {
            if (i[e] && i[e].indexOf("=") !== -1) {
              const t = i[e].split("=");
              const r = t[0].trim();
              const s = t[1].trim();
              n[r] = s;
            }
          }
          r.cookies = n;
          r.lastUpdate = Date.now();
          r.updatePromise = null;
          e(r.cookies);
        } else if (localStorage.cookie_tools_tb) {
          const t = {};
          const n = localStorage.cookie_tools_tb.split(";");
          for (let e = 0; e < n.length; e++) {
            if (n[e] && n[e].indexOf("=") !== -1) {
              const r = n[e].split("=");
              t[r[0].trim()] = r[1].trim();
            }
          }
          r.cookies = t;
          r.lastUpdate = Date.now();
          r.updatePromise = null;
          e(r.cookies);
        } else {
          r.updatePromise = null;
          e({});
        }
      }
    } catch (i) {
      r.updatePromise = null;
      e({});
    }
  });
  return r.updatePromise;
}
async function o(e, t = "taobao") {
  if (e === "x5sec") {
    return await c(e, t);
  }
  await d(t);
  if (Date.now() - r.lastUpdate > 5000) {
    await a(t);
  }
  const n = r.cookies[e] || "";
  if (e === "x5sec") {
    const e = n && n.length > 0 && n !== "undefined" && n !== "null";
    if (e) {
      return n;
    } else {
      return "";
    }
  }
  return n;
}
function l(e = "taobao") {
  r.lastUpdate = 0;
  return a(e);
}
async function c(e, t = "taobao") {
  const r =
    t === "1688" ? "https://h5api.m.1688.com" : "https://h5api.m.taobao.com";
  try {
    const { default: t } = await Promise.resolve().then(
      require.bind(require, 9264),
    );
    const i = await t.getCookieString(r);
    let s = "";
    if (i && i.success && i.data && typeof i.data === "string") {
      const t = i.data;
      const n = t.split(";");
      for (let r = 0; r < n.length; r++) {
        if (n[r] && n[r].indexOf("=") !== -1) {
          const t = n[r].split("=");
          const i = t[0].trim();
          const a = t[1].trim();
          if (i === e) {
            s = a;
            break;
          }
        }
      }
    }
    if (e === "x5sec") {
      const e = s && s.length > 0 && s !== "undefined" && s !== "null";
      if (e) {
        return s;
      } else {
        return "";
      }
    }
    return s;
  } catch (i) {
    return "";
  }
}
function u(
  e = "_m_h5_tk",
  t = "https://www.taobao.com",
  s = "taobao",
  a = true,
) {
  return new Promise((s) => {
    Promise.resolve()
      .then(require.bind(require, 9264))
      .then(({ default: n }) => {
        n.getCookie(t, e)
          .then((t) => {
            if (t && t.success && t.data) {
              const n = t.data;
              if (n && n.value) {
                const t = n.value;
                i = t;
                r.cookies[e] = t;
                r.lastUpdate = Date.now();
                s(t);
              } else {
                s("");
              }
            } else {
              s("");
            }
          })
          .catch((e) => {
            s("");
          });
      })
      .catch((e) => {
        s("");
      });
  });
}
function d(e = "taobao") {
  if (s || typeof window === "undefined") {
    return Promise.resolve(r.cookies || {});
  } else {
    s = true;
    r.cookies ||= {};
    return a(e).catch((e) => r.cookies || {});
  }
}
function p(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const r = e.charCodeAt(n);
    t = (t << 5) - t + r;
    t |= 0;
  }
  return t.toString();
}
function h(e) {
  return (
    !!e &&
    typeof e === "string" &&
    (!!e.includes("bixi.alicdn.com") ||
      !!e.includes("pureDenyWait=") ||
      !!e.includes("action=deny"))
  );
}
function f(e) {
  return (
    !!e &&
    typeof e === "string" &&
    (e.includes("bixi.alicdn.com") || e.includes("pureDenyWait="))
  );
}
function m(e) {
  if (!e) {
    return "";
  }
  const t =
    e.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    e.match(/"url"\s*:\s*"([^"]+)"/) ||
    e.match(/https?:\\\/\\\/bixi\.alicdn\.com[^"']+/) ||
    e.match(/https?:\/\/bixi\.alicdn\.com[^"'\s\\]+/);
  if (!t) {
    return "";
  }
  const n = t[1] || t[0];
  return n.replace(/\\\//g, "/");
}
function g(e, t) {
  return {
    state: false,
    msg: t || "账号已被风控系统拦截，请稍后重试",
    code: "ACCOUNT_BLOCKED",
    data: {
      type: "account_blocked",
      url: e || "",
    },
  };
}
let y = null;
let _ = null;
let w = null;
const b = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
function v() {
  if (document.getElementById("slider-modal-styles")) {
    return;
  }
  const e = document.createElement("style");
  e.id = "slider-modal-styles";
  e.textContent =
    "\n    .cj-slider-modal-overlay {\n      position: fixed;\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      background-color: rgba(0, 0, 0, 0.5);\n      z-index: 99999;\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      animation: fadeIn 0.3s ease-out;\n    }\n\n    .cj-slider-modal {\n      background: white;\n      border-radius: 8px;\n      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\n      width: 90%;\n      max-width: 420px;\n      height: 80%;\n      max-height: 620px;\n      display: flex;\n      flex-direction: column;\n      animation: slideUp 0.3s ease-out;\n    }\n\n    .cj-slider-modal-header {\n      padding: 16px 20px;\n      border-bottom: 1px solid #e8e8e8;\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n    }\n\n    .cj-slider-modal-title {\n      font-size: 16px;\n      font-weight: 500;\n      color: #333;\n      margin: 0;\n    }\n\n    .cj-slider-modal-close {\n      width: 32px;\n      height: 32px;\n      border: none;\n      background: none;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      border-radius: 4px;\n      transition: background-color 0.2s;\n    }\n\n    .cj-slider-modal-close:hover {\n      background-color: #f5f5f5;\n    }\n\n    .cj-slider-modal-close svg {\n      width: 20px;\n      height: 20px;\n    }\n\n    .cj-slider-modal-content {\n      flex: 1;\n      padding: 12px;\n      position: relative;\n      overflow: hidden;\n    }\n\n    .cj-slider-modal-iframe {\n      width: 100%;\n      height: 100%;\n      border: none;\n      border-radius: 4px;\n    }\n\n    .cj-slider-modal-loading {\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      transform: translate(-50%, -50%);\n      text-align: center;\n      color: #666;\n    }\n\n    .cj-slider-modal-footer {\n      padding: 12px 20px;\n      border-top: 1px solid #e8e8e8;\n      text-align: center;\n      font-size: 14px;\n      color: #666;\n    }\n\n    @keyframes fadeIn {\n      from { opacity: 0; }\n      to { opacity: 1; }\n    }\n\n    @keyframes slideUp {\n      from {\n        opacity: 0;\n        transform: translateY(20px);\n      }\n      to {\n        opacity: 1;\n        transform: translateY(0);\n      }\n    }\n  ";
  document.head.appendChild(e);
}
function k(e, t, n = null, r = null, i = null, s = "taobao") {
  if (h(e)) {
    if (typeof r === "function") {
      r();
    } else if (t && typeof t.callbackFn === "function") {
      t.callbackFn(g(e, "被挤爆啦，请稍后重试"));
    }
    return;
  }
  w = r;
  const a = i;
  v();
  if (y) {
    S();
  }
  if (_) {
    clearInterval(_);
  }
  const o = `\n    <div class="cj-slider-modal-overlay" id="cj-slider-modal-overlay">\n      <div class="cj-slider-modal">\n        <div class="cj-slider-modal-header">\n          <h3 class="cj-slider-modal-title">安全验证</h3>\n          <button class="cj-slider-modal-close" id="cj-slider-modal-close">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n              <path d="M18 6L6 18M6 6l12 12"></path>\n            </svg>\n          </button>\n        </div>\n        <div class="cj-slider-modal-content">\n          <div class="cj-slider-modal-loading">正在加载验证页面...</div>\n          <iframe class="cj-slider-modal-iframe" id="cj-slider-iframe" src="${e}"></iframe>\n        </div>\n        <div class="cj-slider-modal-footer">\n          系统检测到异常，请手动验证滑块\n        </div>\n      </div>\n    </div>\n  `;
  const l = document.createElement("div");
  l.innerHTML = o;
  document.body.appendChild(l);
  y = l.firstElementChild;
  const u = document.getElementById("cj-slider-modal-close");
  const d = document.getElementById("cj-slider-modal-overlay");
  const p = document.getElementById("cj-slider-iframe");
  u.addEventListener("click", () => {
    S(true);
  });
  d.addEventListener("dblclick", () => {
    clearInterval(_);
    S();
    if (b && b.success) {
      b.success("滑块验证窗口已强制关闭，可手动重新发送请求");
    }
  });
  d.addEventListener("click", (e) => {
    if (e.target === d) {
      S(true);
    }
  });
  p.addEventListener("load", () => {
    const e = y.querySelector(".cj-slider-modal-loading");
    if (e) {
      e.style.display = "none";
    }
  });
  let f = 0;
  const m = 120;
  const k = () => {
    if (_) {
      clearInterval(_);
      _ = null;
    }
  };
  window.addEventListener("beforeunload", k, {
    once: true,
  });
  _ = setInterval(async () => {
    f++;
    if (f >= m) {
      clearInterval(_);
      S();
      if (b && b.error) {
        b.error("滑块验证超时，请重试");
      }
      return;
    }
    try {
      const e = await c("x5sec", s);
      let r = false;
      if (!n && e) {
        r = true;
      } else if (n && e && n !== e) {
        r = true;
      } else if (e && f > 10) {
        const t = document.cookie.match(/x5sec=([^;]+)/)?.[1];
        if ((t && t === e) || f > 20) {
          r = true;
        }
      }
      if (r) {
        clearInterval(_);
        S();
        await new Promise((e) => setTimeout(e, 500));
        if (b && b.success) {
          b.success("滑块验证成功，等待2秒后重新请求...");
        }
        if (t && a) {
          setTimeout(() => {
            if (typeof a === "function") {
              a(t);
            }
          }, 2000);
        }
      }
    } catch (e) {}
  }, 1000);
}
function S(e = false) {
  if (_) {
    clearInterval(_);
    _ = null;
  }
  if (y) {
    y.style.animation = "fadeIn 0.3s ease-out reverse";
    setTimeout(() => {
      if (y && y.parentElement) {
        y.parentElement.remove();
      }
      y = null;
    }, 300);
  }
  if (e && w) {
    try {
      w();
    } catch (t) {}
  }
  w = null;
}
if (window.ELEMENT) {
  window.ELEMENT.Message;
} else if (window.ElementUI) {
  window.ElementUI.Message;
}
const x = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
function C(e, t, n = null) {
  if (!x) {
    const r = confirm(
      "登录已失效！\\n\\n您的淘宝登录状态已过期，需要重新登录。\\n\\n点击确定前往登录页面，取消继续尝试请求。",
    );
    if (r) {
      window.open(e, "_blank");
    } else if (t && n) {
      setTimeout(() => {
        n(t);
      }, 100);
    }
    return;
  }
  E();
  const r =
    '\n    <div style="text-align: center; padding: 10px;">\n      <div style="font-size: 56px; margin-bottom: 16px; color: #ff7875;">🔑</div>\n      <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: #ff7875;">\n        登录已失效\n      </div>\n      <div style="font-size: 13px; color: #999; margin-bottom: 20px;">\n        Login session has expired\n      </div>\n      <div style="font-size: 14px; color: #333; margin-bottom: 20px; line-height: 1.6;">\n        您的淘宝登录状态已过期，需要重新登录才能继续使用插件功能。\n      </div>\n      <div style="background: linear-gradient(135deg, #fff8f6, #ffebe8); border: 1px solid #ffccc7; border-radius: 8px; padding: 16px; margin-bottom: 20px;">\n        <div style="font-size: 14px; font-weight: 600; color: #ff7875; margin-bottom: 12px; display: flex; align-items: center;">\n          <span style="margin-right: 6px;">⚡</span> 快速操作\n        </div>\n        <div style="font-size: 13px; color: #555; line-height: 1.8;">\n          请选择以下操作之一：\n        </div>\n        <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #666; font-size: 13px; line-height: 2; text-align: left;">\n          <li><strong style="color: #ff7875;">前往登录</strong>：打开新窗口进行淘宝登录</li>\n          <li><strong style="color: #ff7875;">继续请求</strong>：尝试重新发送当前请求</li>\n        </ul>\n      </div>\n    </div>\n  ';
  x({
    title: "登录状态提醒",
    message: r,
    dangerouslyUseHTMLString: true,
    showCancelButton: true,
    confirmButtonText: "前往登录",
    cancelButtonText: "继续请求",
    confirmButtonClass: "cj-login-confirm-btn",
    cancelButtonClass: "cj-login-retry-btn",
    customClass: "cj-login-expired-messagebox",
    center: true,
    roundButton: false,
    type: "warning",
    showClose: true,
    closeOnClickModal: false,
    closeOnPressEscape: true,
    beforeClose: (r, i, s) => {
      if (r === "confirm") {
        window.open(e, "_blank");
      } else if (r === "cancel" && t && n) {
        setTimeout(() => {
          n(t);
        }, 500);
      }
      s();
    },
  })
    .then(() => {})
    .catch((e) => {});
}
function E() {
  if (document.getElementById("cj-login-expired-styles")) {
    return;
  }
  const e = document.createElement("style");
  e.id = "cj-login-expired-styles";
  e.textContent =
    "\n    /* ElementUI MessageBox 自定义样式 - 登录失效主题 */\n    .cj-login-expired-messagebox {\n      border-radius: 12px !important;\n      box-shadow: 0 8px 32px rgba(255, 120, 117, 0.15) !important;\n      border: 1px solid #ffccc7 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__header {\n      background: linear-gradient(135deg, #ff7875, #ff9c9a) !important;\n      color: white !important;\n      padding: 20px 24px 16px 24px !important;\n      border-radius: 12px 12px 0 0 !important;\n      border-bottom: none !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__title {\n      color: white !important;\n      font-weight: 600 !important;\n      font-size: 16px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn {\n      top: 15px !important;\n      right: 20px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn .el-message-box__close {\n      color: rgba(255, 255, 255, 0.8) !important;\n      font-size: 18px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn:hover .el-message-box__close {\n      color: white !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__content {\n      padding: 24px !important;\n      color: #333 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__message {\n      margin: 0 !important;\n      color: #333 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__btns {\n      padding: 16px 24px 24px 24px !important;\n      text-align: center !important;\n    }\n\n    /* 前往登录按钮样式 */\n    .cj-login-expired-messagebox .cj-login-confirm-btn {\n      background: linear-gradient(135deg, #ff7875, #ff9c9a) !important;\n      border: none !important;\n      color: white !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-left: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-login-expired-messagebox .cj-login-confirm-btn:hover {\n      background: linear-gradient(135deg, #ff5c59, #ff8380) !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 6px 16px rgba(255, 120, 117, 0.3) !important;\n    }\n\n    /* 继续请求按钮样式 */\n    .cj-login-expired-messagebox .cj-login-retry-btn {\n      background: #fff8f6 !important;\n      border: 1px solid #ffccc7 !important;\n      color: #ff7875 !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-right: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-login-expired-messagebox .cj-login-retry-btn:hover {\n      background: #ffebe8 !important;\n      border-color: #ff7875 !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 4px 12px rgba(255, 120, 117, 0.15) !important;\n    }\n\n    /* 警告图标隐藏，我们使用自定义emoji */\n    .cj-login-expired-messagebox .el-message-box__status {\n      display: none !important;\n    }\n  ";
  document.head.appendChild(e);
}
const I = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
function T(e) {
  return (t) => {
    const n = t || e;
    const r = {
      api: n.api,
      v: n.version,
      data: n.requestData,
      callback: n.callbackFn,
      platform: n.platform,
    };
    if (n.errorCallback) {
      r.isErr = n.errorCallback;
    }
    const i =
      n.extraAjaxOptions && typeof n.extraAjaxOptions === "object"
        ? n.extraAjaxOptions
        : {};
    D({
      ...r,
      ...i,
    });
  };
}
function A(e, t, n) {
  if (!f(e)) {
    return false;
  }
  const r = m(e);
  P(t, r, n);
  return true;
}
function P(e, t, n) {
  if (typeof e === "function") {
    e(g(t, n));
  }
}
function D(e, t, n, r, i = false, s = "2.7.5", a, l = "taobao") {
  let c;
  let d;
  let p;
  let h;
  let f;
  let m = {};
  let g = false;
  let y = s;
  let _ = "GET";
  let w = false;
  let b = "";
  let v = false;
  let k = {};
  let S = true;
  if (typeof e === "string") {
    c = e;
    d = t;
    p = n;
    h = r;
    f = i;
    y = s || "2.6.2";
    if (arguments.length >= 8 && arguments[7]) {
      l = arguments[7];
    }
    _ = "GET";
    w = false;
    v = false;
    S = true;
  } else {
    c = e.api;
    d = e.v;
    p = e.data;
    h = e.callback || r;
    f = e.isErr || false;
    g = e._isRetry || false;
    y = e.jsv || "2.6.2";
    if (e.platform) {
      l = e.platform;
    }
    _ = (e.method || "GET").toUpperCase();
    w = e.jsonp === true;
    v = e.useFetch === true;
    k = e.customHeaders || {};
    S = e.useCurrentPageCookie !== false;
    m = e.urlParams || {};
  }
  if (!c || !d || !p || !h) {
    if (I && I.error) {
      I.error("请求参数错误");
    }
    return;
  }
  const x = l || "taobao";
  const C =
    x === "1688"
      ? "h5api.m.1688.com"
      : x === "tmall"
        ? "h5api.m.tmall.com"
        : "h5api.m.taobao.com";
  const E =
    x === "1688"
      ? "https://www.1688.com"
      : x === "tmall"
        ? "https://www.tmall.com"
        : "https://www.taobao.com";
  function T(e, t) {
    const n = e.split("_")[0];
    const r = "12574478";
    const i = new Date().getTime() + "";
    const s = JSON.stringify(p);
    let a = n + "&" + i + "&" + r + "&" + s;
    const o = window.CryptoJS.MD5(window.CryptoJS.enc.Utf8.parse(a)).toString();
    const l = encodeURIComponent(s);
    let u = `https://${C}/h5/${c}/${d}/?jsv=${y}&api=${c}&v=${d}&appKey=${r}&t=${i}&sign=${o}&preventFallback=true`;
    let S = null;
    if (w) {
      b = "mtopjsonp" + Date.now() + "_" + Math.floor(Math.random() * 10000);
      u += "&type=jsonp&dataType=jsonp";
      u += `&data=${l}`;
    } else if (_ === "POST") {
      S = `data=${l}`;
    } else {
      u += `&data=${l}`;
    }
    Object.keys(m).forEach((e) => {
      if (m[e] !== undefined && m[e] !== null) {
        u += `&${e}=${encodeURIComponent(m[e])}`;
      }
    });
    if (v) {
      M(u, _, S, k, h, x, c, d, p, f, g);
      return;
    }
    const E = window.$ || window.jQuery;
    if (!E) {
      if (typeof h === "function") {
        h({
          state: false,
          msg: "jQuery未加载",
        });
      }
      return;
    }
    let I;
    if (w) {
      const e = {
        jsonp: true,
        jsv: y,
      };
      O(u, b, h, x, c, d, p, f, g, e);
    } else {
      I = {
        url: u,
        type: _,
        dataType: "text",
        xhrFields: {
          withCredentials: true,
        },
        success: function (e) {
          L(e, h, x, c, d, p, f, g);
        },
        error: function (e, t, n) {
          if (typeof h === "function") {
            h({
              state: false,
              msg: "网络请求失败: " + (n || t),
              error: {
                status: e.status,
                statusText: e.statusText,
                responseText: e.responseText,
              },
            });
          }
        },
      };
      if (!w && _ === "POST" && S) {
        I.data = S;
        I.contentType = "application/x-www-form-urlencoded; charset=UTF-8";
      }
      E.ajax(I);
    }
  }
  u("_m_h5_tk", E, x, S)
    .then((e) => {
      e ||= "";
      o("x5sec", x)
        .then((t) => {
          if (t) {
            t.length;
          }
          T(e, t);
        })
        .catch(() => {
          T(e);
        });
    })
    .catch((e) => {
      if (typeof h === "function") {
        h({
          state: false,
          msg: "获取Token失败",
          error: e,
        });
      }
    });
}
function M(e, t, r, i, s, a, o, l, c, u, d) {
  Promise.resolve()
    .then(require.bind(require, 9264))
    .then(({ default: n }) => {
      const p = {
        method: t,
        credentials: "include",
      };
      if (i && Object.keys(i).length > 0) {
        p.customHeaders = i;
      }
      if (t === "POST" && r) {
        p.body = r;
        p.headers = {
          "Content-Type": "application/x-www-form-urlencoded",
        };
      }
      n.fetchWithHeaders(e, p)
        .then((e) => {
          if (!e || !e.data) {
            if (typeof s === "function") {
              s({
                state: false,
                msg: "响应数据为空",
              });
            }
            return;
          }
          let t = e.data;
          if (typeof t !== "string") {
            t = JSON.stringify(t);
          }
          try {
            let e = null;
            try {
              e = JSON.parse(t);
            } catch (n) {
              const r =
                /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(\s*(\{.*\})\s*\)\s*;?\s*$/;
              const i = t.trim().match(r);
              if (i) {
                e = JSON.parse(i[1]);
              }
            }
            if (!e) {
              if (typeof s === "function") {
                s({
                  state: false,
                  msg: "无法解析响应数据",
                });
              }
              return;
            }
            if (e.ret && e.ret[0]) {
              if (e.ret[0] === "SUCCESS::调用成功") {
                e.state = true;
                if (typeof s === "function") {
                  s(e);
                }
              } else {
                e.state = false;
                e.msg = e.ret[0];
                R(e, a, o, l, c, s, u, d, undefined);
              }
            } else {
              e.state = false;
              e.msg = "未知错误";
              if (typeof s === "function") {
                s(e);
              }
            }
          } catch (r) {
            if (typeof s === "function") {
              s({
                state: false,
                msg: "处理响应数据失败: " + r.message,
              });
            }
          }
        })
        .catch((e) => {
          if (typeof s === "function") {
            s({
              state: false,
              msg: "fetch 请求失败: " + e.message,
            });
          }
        });
    })
    .catch((e) => {
      if (typeof s === "function") {
        s({
          state: false,
          msg: "导入 PluginAPI 失败",
        });
      }
    });
}
function O(e, t, n, r, i, s, a, o, l, c) {
  e += `&callback=${t}`;
  const u = "jsonp_response_" + t;
  let d = false;
  let p = null;
  const h = function (e) {
    if (e.data && e.data.type === u && !d) {
      d = true;
      if (p) {
        clearTimeout(p);
        p = null;
      }
      window.removeEventListener("message", h);
      const t = e.data.data;
      if (t) {
        if (t.ret && t.ret[0]) {
          if (t.ret[0] === "SUCCESS::调用成功") {
            t.state = true;
            n(t);
          } else {
            t.state = false;
            t.msg = t.ret[0];
            R(t, r, i, s, a, n, o, l, c);
          }
        } else {
          t.state = false;
          t.msg = "未知错误";
          n(t);
        }
      } else {
        n({
          state: false,
          msg: "JSONP响应为空",
        });
      }
    }
  };
  window.addEventListener("message", h);
  const f = document.createElement("script");
  f.textContent = `\n    (function() {\n      window['${t}'] = function(data) {\n        console.log('页面JSONP回调触发:', data);\n        window.postMessage({\n          type: '${u}',\n          data: data\n        }, '*');\n        setTimeout(function() {\n          delete window['${t}'];\n        }, 100);\n      };\n\n      var script = document.createElement('script');\n      script.type = 'text/javascript';\n      script.async = true;\n      script.src = '${e}';\n      script.id = 'jsonp_script_${t}';\n\n      script.onload = function() {\n        setTimeout(function() {\n          var scriptEl = document.getElementById('jsonp_script_${t}');\n          if (scriptEl && scriptEl.parentNode) {\n            scriptEl.parentNode.removeChild(scriptEl);\n          }\n        }, 500);\n      };\n\n      script.onerror = function() {\n        console.error('JSONP脚本加载失败');\n        window.postMessage({\n          type: '${u}',\n          data: { state: false, msg: 'JSONP脚本加载失败' }\n        }, '*');\n        delete window['${t}'];\n        var scriptEl = document.getElementById('jsonp_script_${t}');\n        if (scriptEl && scriptEl.parentNode) {\n          scriptEl.parentNode.removeChild(scriptEl);\n        }\n      };\n\n      document.head.appendChild(script);\n\n      setTimeout(function() {\n        if (window['${t}']) {\n          console.error('JSONP请求超时');\n          window.postMessage({\n            type: '${u}',\n            data: { state: false, msg: 'JSONP请求超时' }\n          }, '*');\n          delete window['${t}'];\n          var scriptEl = document.getElementById('jsonp_script_${t}');\n          if (scriptEl && scriptEl.parentNode) {\n            scriptEl.parentNode.removeChild(scriptEl);\n          }\n        }\n      }, 10000);\n    })();\n  `;
  document.head.appendChild(f);
  setTimeout(() => {
    if (f.parentNode) {
      f.parentNode.removeChild(f);
    }
  }, 100);
  p = setTimeout(() => {
    if (!d) {
      d = true;
      window.removeEventListener("message", h);
      n({
        state: false,
        msg: "JSONP请求超时",
      });
    }
  }, 11000);
}
function L(e, t, n, r, i, s, a, o) {
  try {
    let d = null;
    const p = /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(\s*(\{.*\})\s*\)\s*;?\s*$/;
    const h = e.trim().match(p);
    if (h) {
      const e = h[1];
      if (e.includes("滑块验证") || e.includes("punish")) {
        if (A(e, t, "被挤爆啦，请稍后重试")) {
          return;
        }
        N(e, n, r, i, s, t, a);
        return;
      }
      try {
        d = JSON.parse(e);
      } catch (l) {
        const t = e.replace(/使用后不支持/g, '""');
        try {
          d = JSON.parse(t);
        } catch (c) {
          throw l;
        }
      }
    } else {
      try {
        d = JSON.parse(e);
      } catch (u) {
        if (e.includes("?") && e.includes("isSec=1")) {
          q(e, n, r, i, s, t, a);
          return;
        }
        if (
          e.includes("<!DOCTYPE") ||
          e.includes("<html") ||
          e.includes("滑块验证") ||
          e.includes("punish")
        ) {
          if (A(e, t, "被挤爆啦，请稍后重试")) {
            return;
          }
          j(e, n, r, i, s, t, a);
          return;
        }
        throw u;
      }
    }
    if (!d) {
      throw new Error("无法解析响应数据");
    }
    if (d.ret && d.ret.length && d.ret[0] === "SUCCESS::调用成功") {
      d.state = true;
      t(d);
    } else {
      d.state = false;
      d.msg = d.ret ? d.ret[0] : "调用失败";
      R(d, n, r, i, s, t, a, o, undefined);
    }
  } catch (u) {
    if (typeof t === "function") {
      t({
        state: false,
        msg: "解析API响应失败: " + u.message,
        error: u,
      });
    }
  }
}
function R(e, t, n, r, i, s, a, o, u) {
  const d = u && typeof u === "object" ? u : {};
  if (e.data && h(e.data.url)) {
    P(s, e.data.url, e.msg || "被挤爆啦，请稍后重试");
  } else {
    if (e.ret && e.ret[0] && e.ret[0].includes("FAIL_SYS_SESSION_EXPIRED")) {
      const e =
        t === "1688"
          ? "https://www.1688.com/winport/memberlogin.html"
          : "https://i.taobao.com/my_itaobao";
      const o = {
        api: n,
        version: r,
        requestData: i,
        callbackFn: s,
        errorCallback: a,
        platform: t,
        extraAjaxOptions: d,
      };
      C(e, o, T(o));
      if (typeof s === "function") {
        s({
          state: false,
          msg: "Session已过期，请重新登录",
          code: "SESSION_EXPIRED",
          data: {
            type: "session_expired",
            url: e,
            suggestion: '请点击"前往登录"按钮重新登录淘宝账号',
          },
        });
      }
      return;
    }
    if (
      !o &&
      e.ret &&
      e.ret[0] &&
      (e.ret[0].includes("FAIL_SYS_ILLEGAL_ACCESS") ||
        e.ret[0].includes("FAIL_SYS_TOKEN_EMPTY"))
    ) {
      if (I && I.info) {
        I.info("Token已过期，正在刷新并重试...");
      }
      l(t)
        .then(() => {
          setTimeout(() => {
            D({
              api: n,
              v: r,
              data: i,
              callback: s,
              isErr: a,
              platform: t,
              _isRetry: true,
              ...d,
            });
          }, 500);
        })
        .catch((t) => {
          if (I && I.error) {
            I.error("Token刷新失败，请刷新页面重试");
          }
          s(e);
        });
      return;
    }
    if (a) {
      s(e);
    } else if (e.data && e.data.url) {
      if (
        e.ret &&
        e.ret[0] &&
        (e.ret[0].includes("FAIL_SYS_USER_VALIDATE") ||
          e.ret[0].includes("被挤爆啦"))
      ) {
        if (
          e.ret &&
          e.ret[0] &&
          e.ret[0].includes("RGV587_ERROR::SM::") &&
          e.data &&
          e.data.url &&
          e.data.url.includes("login.taobao.com")
        ) {
          C(e.data.url, {
            api: n,
            version: r,
            requestData: i,
            callbackFn: s,
            errorCallback: a,
            extraAjaxOptions: d,
          });
          if (typeof s === "function") {
            s({
              state: false,
              msg: "登录已失效，请重新登录",
              code: "LOGIN_EXPIRED",
              data: {
                type: "login_expired",
                url: e.data.url,
                suggestion: '请点击"前往登录"按钮重新登录淘宝账号',
              },
            });
          }
          return;
        }
        const o = {
          api: n,
          version: r,
          requestData: i,
          callbackFn: s,
          errorCallback: a,
          platform: t,
          extraAjaxOptions: d,
        };
        c("x5sec", t)
          .then((n) => {
            const r = () => {
              if (o.callbackFn) {
                o.callbackFn({
                  state: false,
                  msg: "用户取消滑块验证",
                  code: "USER_CANCELLED",
                });
              }
            };
            k(e.data.url, o, n, r, T(o), t);
          })
          .catch((n) => {
            const r = () => {
              if (o.callbackFn) {
                o.callbackFn({
                  state: false,
                  msg: "用户取消滑块验证",
                  code: "USER_CANCELLED",
                });
              }
            };
            k(e.data.url, o, null, r, T(o), t);
          });
      } else if (h(e.data.url)) {
        P(s, e.data.url, e.msg || "被挤爆啦，请稍后重试");
      } else {
        window.open(e.data.url);
      }
    } else {
      s(e);
    }
  }
}
function N(e, t, n, r, i, s, a) {
  const o =
    e.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    e.match(/src=['"](https:\/\/[^'"]+)['"]/);
  const l =
    t === "1688"
      ? "https://sec.1688.com/query.htm"
      : "https://sec.taobao.com/query.htm";
  const u = o ? o[1] : l;
  if (h(u) || f(e)) {
    P(s, u || m(e), "被挤爆啦，请稍后重试");
    return;
  }
  const d = {
    api: n,
    version: r,
    requestData: i,
    callbackFn: s,
    errorCallback: a,
    platform: t,
  };
  c("x5sec", t)
    .then((e) => {
      const n = () => {
        if (d.callbackFn) {
          d.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      k(u, d, e, n, T(d), t);
    })
    .catch((e) => {
      const n = () => {
        if (d.callbackFn) {
          d.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      k(u, d, null, n, T(d), t);
    });
}
function q(e, t, n, r, i, s, a) {
  const o = {
    api: n,
    version: r,
    requestData: i,
    callbackFn: s,
    errorCallback: a,
    platform: t,
  };
  c("x5sec", t)
    .then((e) => {
      const n =
        t === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const r = () => {
        if (o.callbackFn) {
          o.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      k(n, o, e, r, T(o), t);
    })
    .catch((e) => {
      const n =
        t === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const r = () => {
        if (o.callbackFn) {
          o.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      k(n, o, null, r, T(o), t);
    });
}
function j(e, t, n, r, i, s, a) {
  const o =
    e.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    e.match(/action=['"](https:\/\/[^'"]+)['"]/) ||
    e.match(/src=['"](https:\/\/sec\.taobao\.com[^'"]+)['"]/);
  const l = {
    api: n,
    version: r,
    requestData: i,
    callbackFn: s,
    errorCallback: a,
    platform: t,
  };
  const u =
    t === "1688"
      ? "https://sec.1688.com/query.htm"
      : "https://sec.taobao.com/query.htm";
  const d = o ? o[1] : u;
  if (h(d) || f(e)) {
    P(s, d || m(e), "被挤爆啦，请稍后重试");
  } else {
    c("x5sec", t)
      .then((e) => {
        const n = () => {
          if (l.callbackFn) {
            l.callbackFn({
              state: false,
              msg: "用户取消滑块验证",
              code: "USER_CANCELLED",
            });
          }
        };
        k(d, l, e, n, T(l), t);
      })
      .catch((e) => {
        const n = () => {
          if (l.callbackFn) {
            l.callbackFn({
              state: false,
              msg: "用户取消滑块验证",
              code: "USER_CANCELLED",
            });
          }
        };
        k(d, l, null, n, T(l), t);
      });
  }
}
function F(e) {
  if (e && e.requestUrl && e.fun) {
    Promise.resolve()
      .then(require.bind(require, 9264))
      .then(({ default: t }) => {
        t.fetch(e.requestUrl, {
          method: "GET",
          credentials: "include",
        })
          .then((t) => {
            if (t && t.data) {
              e.fun({
                result: t.data,
              });
            } else {
              e.fun({
                error: "响应数据为空",
              });
            }
          })
          .catch((t) => {
            e.fun({
              error: t.message || "请求失败",
            });
          });
      })
      .catch((t) => {
        e.fun({
          error: "导入 PluginAPI 失败",
        });
      });
  }
}
window.funObj = window.funObj || {};
if (
  typeof window !== "undefined" &&
  !window.__COOKIE_CHANGE_LISTENER_REGISTERED
) {
  window.__COOKIE_CHANGE_LISTENER_REGISTERED = true;
  window.addEventListener("message", function (e) {
    if (
      e.data.source === "kdcm_extension_v3" &&
      e.data.cmd === "cookie_change" &&
      e.data.type === 9001
    ) {
      const t = e.data.data;
      const n = t.cookie;
      const i = t.removed;
      if (!n || i || !n.value) {
        return;
      }
      r.cookies ||= {};
      r.cookies[n.name] = n.value;
      r.lastUpdate = Date.now();
      if (n.name === "_m_h5_tk") {
        window.cookieToolsTbH5 = n.value;
      }
      if (
        (n.name === "_m_h5_tk" || n.name === "_m_h5_tk_enc") &&
        !i &&
        n.value
      ) {
        if (n.domain.indexOf("tmall.com") > 0) {
          const e = {
            domain: ".taobao.com",
            url: "https://www.taobao.com",
            value: n.value,
            httpOnly: n.httpOnly,
            name: n.name,
            path: n.path,
            sameSite: "unspecified",
          };
          const t = [
            {
              detail: e,
            },
          ];
          const r = p(JSON.stringify(e));
          window._lastSetCookieHash ||= {};
          if (window._lastSetCookieHash[r] !== n.value) {
            window._lastSetCookieHash[r] = n.value;
            window.postMessage(
              {
                type: "setCookies",
                data: {
                  cookieData: t,
                },
                messageId: "setCookies_" + Date.now(),
                source: "kdcm_page",
              },
              "*",
            );
          }
        }
        if (n.domain.indexOf("taobao.com") > -1) {
          const e = {
            domain: ".tmall.com",
            url: "https://www.tmall.com",
            value: n.value,
            httpOnly: n.httpOnly,
            name: n.name,
            path: n.path,
            sameSite: "unspecified",
          };
          const t = p(JSON.stringify(e));
          window._lastSetCookieHash ||= {};
          if (window._lastSetCookieHash[t] !== n.value) {
            window._lastSetCookieHash[t] = n.value;
            window.postMessage(
              {
                type: "setCookies",
                data: {
                  cookieData: [
                    {
                      detail: e,
                    },
                  ],
                },
                messageId: "setCookies_" + Date.now(),
                source: "kdcm_page",
              },
              "*",
            );
          }
        }
        const e = {
          domain: n.domain,
          url: "https://www" + n.domain,
          value: n.value,
          httpOnly: n.httpOnly,
          name: n.name,
          path: n.path,
          sameSite: "unspecified",
        };
        const t = [
          {
            detail: e,
          },
        ];
        const r = p(JSON.stringify(e));
        window._lastSetCookieHash ||= {};
        if (window._lastSetCookieHash[r] === n.value) {
          return;
        }
        window._lastSetCookieHash[r] = n.value;
        window.postMessage(
          {
            type: "setCookies",
            data: {
              cookieData: t,
            },
            messageId: "setCookies_" + Date.now(),
            source: "kdcm_page",
          },
          "*",
        );
      }
    }
  });
}

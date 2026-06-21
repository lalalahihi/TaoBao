require.d(exports, {
  AjaxH5: function () {
    return M;
  },
  MygetCookie: function () {
    return s;
  },
  MygetCookieAsync: function () {
    return c;
  },
  addMethod: function () {
    return A;
  },
  closeAccountBlockedModal: function () {
    return S;
  },
  cookieCache: function () {
    return i;
  },
  cookieToolsTbH5: function () {
    return n;
  },
  default: function () {
    return W;
  },
  getBaxiaTokens: function () {
    return F;
  },
  getBaxiaTokensAsync: function () {
    return B;
  },
  getCachedBaxiaTokens: function () {
    return V;
  },
  getHttpData: function () {
    return N;
  },
  getHttpDataPromise: function () {
    return U;
  },
  getSimpleCookie: function () {
    return l;
  },
  get_m_h5_tk: function () {
    return p;
  },
  initCookieCache: function () {
    return g;
  },
  initializeTaobaoToken: function () {
    return u;
  },
  isInitialized: function () {
    return o;
  },
  lazyInitCookieCache: function () {
    return m;
  },
  openSliderVerificationWindow: function () {
    return y;
  },
  refreshCookieCache: function () {
    return d;
  },
  showAccountBlockedModal: function () {
    return _;
  },
  showLoginExpiredModal: function () {
    return T;
  },
  simpleHash: function () {
    return z;
  },
});
let i = {
  cookieStr: "",
  cookies: {},
  lastUpdate: 0,
  updatePromise: null,
};
let n = "";
let o = false;
function r(t = "taobao") {
  if (i.updatePromise) {
    return i.updatePromise;
  }
  const e = t === "1688" ? "https://www.1688.com" : "https://www.taobao.com";
  i.updatePromise = new Promise(async (t) => {
    try {
      const { default: n } = await Promise.resolve().then(
        require.bind(require, 9264),
      );
      const o = await n.getCookieString(e);
      if (o && o.success && o.data && typeof o.data === "string") {
        const e = o.data;
        i.cookieStr = e;
        const a = {};
        const n = i.cookieStr.split(";");
        for (let t = 0; t < n.length; t++) {
          if (n[t] && n[t].indexOf("=") !== -1) {
            const e = n[t].split("=");
            const i = e[0].trim();
            const o = e[1].trim();
            a[i] = o;
          }
        }
        i.cookies = a;
        i.lastUpdate = Date.now();
        a.x5sec;
        a._m_h5_tk;
        i.updatePromise = null;
        t(i.cookies);
      } else {
        const e = document.cookie;
        if (e) {
          const a = {};
          const n = e.split(";");
          for (let t = 0; t < n.length; t++) {
            if (n[t] && n[t].indexOf("=") !== -1) {
              const e = n[t].split("=");
              const i = e[0].trim();
              const o = e[1].trim();
              a[i] = o;
            }
          }
          i.cookies = a;
          i.lastUpdate = Date.now();
          i.updatePromise = null;
          t(i.cookies);
        } else if (localStorage.cookie_tools_tb) {
          const e = {};
          const a = localStorage.cookie_tools_tb.split(";");
          for (let t = 0; t < a.length; t++) {
            if (a[t] && a[t].indexOf("=") !== -1) {
              const i = a[t].split("=");
              e[i[0].trim()] = i[1].trim();
            }
          }
          i.cookies = e;
          i.lastUpdate = Date.now();
          i.updatePromise = null;
          t(i.cookies);
        } else {
          i.updatePromise = null;
          t({});
        }
      }
    } catch (n) {
      i.updatePromise = null;
      t({});
    }
  });
  return i.updatePromise;
}
function s(t) {
  if (!o) {
    m();
  }
  if (Date.now() - i.lastUpdate > 5000) {
    r();
  }
  return i.cookies[t] || "";
}
async function c(t, e = "taobao") {
  if (t === "x5sec") {
    return await l(t, e);
  }
  await m(e);
  if (Date.now() - i.lastUpdate > 5000) {
    await r(e);
  }
  const a = i.cookies[t] || "";
  if (t === "x5sec") {
    const t = a && a.length > 0 && a !== "undefined" && a !== "null";
    if (t) {
      return a;
    } else {
      return "";
    }
  }
  return a;
}
function d(t = "taobao") {
  i.lastUpdate = 0;
  return r(t);
}
async function l(t, e = "taobao") {
  const i =
    e === "1688" ? "https://h5api.m.1688.com" : "https://h5api.m.taobao.com";
  try {
    const { default: e } = await Promise.resolve().then(
      require.bind(require, 9264),
    );
    const n = await e.getCookieString(i);
    let o = "";
    if (n && n.success && n.data && typeof n.data === "string") {
      const e = n.data;
      const a = e.split(";");
      for (let i = 0; i < a.length; i++) {
        if (a[i] && a[i].indexOf("=") !== -1) {
          const e = a[i].split("=");
          const n = e[0].trim();
          const r = e[1].trim();
          if (n === t) {
            o = r;
            break;
          }
        }
      }
    }
    if (t === "x5sec") {
      const t = o && o.length > 0 && o !== "undefined" && o !== "null";
      if (t) {
        return o;
      } else {
        return "";
      }
    }
    return o;
  } catch (n) {
    return "";
  }
}
function p(
  t = "_m_h5_tk",
  e = "https://www.taobao.com",
  o = "taobao",
  r = true,
) {
  return new Promise((o) => {
    Promise.resolve()
      .then(require.bind(require, 9264))
      .then(({ default: a }) => {
        a.getCookie(e, t)
          .then((e) => {
            if (e && e.success && e.data) {
              const a = e.data;
              if (a && a.value) {
                const e = a.value;
                n = e;
                i.cookies[t] = e;
                i.lastUpdate = Date.now();
                o(e);
              } else {
                o("");
              }
            } else {
              o("");
            }
          })
          .catch((t) => {
            o("");
          });
      })
      .catch((t) => {
        o("");
      });
  });
}
function u(t = "taobao") {
  return new Promise((e) => {
    const a = t === "1688" ? "h5api.m.1688.com" : "h5api.m.taobao.com";
    const i = `https://${a}/h5/mtop.common.getTimestamp/1.0/?jsv=2.6.2&appKey=12574478&t=${Date.now()}&sign=&api=mtop.common.getTimestamp&v=1.0&type=originaljson&dataType=json`;
    if (window.PluginAPI && window.PluginAPI.fetch) {
      window.PluginAPI.fetch(i, {
        method: "GET",
        credentials: "include",
      })
        .then((t) => {
          setTimeout(() => {
            e();
          }, 500);
        })
        .catch((t) => {
          e();
        });
    } else {
      fetch(i, {
        method: "GET",
        credentials: "include",
      })
        .then(() => {
          setTimeout(() => {
            e();
          }, 500);
        })
        .catch((t) => {
          e();
        });
    }
  });
}
function m(t = "taobao") {
  if (o || typeof window === "undefined") {
    return Promise.resolve(i.cookies || {});
  } else {
    o = true;
    i.cookies ||= {};
    return r(t).catch((t) => i.cookies || {});
  }
}
function g() {
  r();
}
let f = null;
let h = null;
let b = null;
const x = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
function v() {
  if (document.getElementById("slider-modal-styles")) {
    return;
  }
  const t = document.createElement("style");
  t.id = "slider-modal-styles";
  t.textContent =
    "\n    .cj-slider-modal-overlay {\n      position: fixed;\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      background-color: rgba(0, 0, 0, 0.5);\n      z-index: 99999;\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      animation: fadeIn 0.3s ease-out;\n    }\n\n    .cj-slider-modal {\n      background: white;\n      border-radius: 8px;\n      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\n      width: 90%;\n      max-width: 420px;\n      height: 80%;\n      max-height: 620px;\n      display: flex;\n      flex-direction: column;\n      animation: slideUp 0.3s ease-out;\n    }\n\n    .cj-slider-modal-header {\n      padding: 16px 20px;\n      border-bottom: 1px solid #e8e8e8;\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n    }\n\n    .cj-slider-modal-title {\n      font-size: 16px;\n      font-weight: 500;\n      color: #333;\n      margin: 0;\n    }\n\n    .cj-slider-modal-close {\n      width: 32px;\n      height: 32px;\n      border: none;\n      background: none;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      border-radius: 4px;\n      transition: background-color 0.2s;\n    }\n\n    .cj-slider-modal-close:hover {\n      background-color: #f5f5f5;\n    }\n\n    .cj-slider-modal-close svg {\n      width: 20px;\n      height: 20px;\n    }\n\n    .cj-slider-modal-content {\n      flex: 1;\n      padding: 12px;\n      position: relative;\n      overflow: hidden;\n    }\n\n    .cj-slider-modal-iframe {\n      width: 100%;\n      height: 100%;\n      border: none;\n      border-radius: 4px;\n    }\n\n    .cj-slider-modal-loading {\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      transform: translate(-50%, -50%);\n      text-align: center;\n      color: #666;\n    }\n\n    .cj-slider-modal-footer {\n      padding: 12px 20px;\n      border-top: 1px solid #e8e8e8;\n      text-align: center;\n      font-size: 14px;\n      color: #666;\n    }\n\n    @keyframes fadeIn {\n      from { opacity: 0; }\n      to { opacity: 1; }\n    }\n\n    @keyframes slideUp {\n      from {\n        opacity: 0;\n        transform: translateY(20px);\n      }\n      to {\n        opacity: 1;\n        transform: translateY(0);\n      }\n    }\n  ";
  document.head.appendChild(t);
}
function y(t, e, a = null, i = null, n = null, o = "taobao") {
  b = i;
  const r = n;
  v();
  if (f) {
    w();
  }
  if (h) {
    clearInterval(h);
  }
  const s = `\n    <div class="cj-slider-modal-overlay" id="cj-slider-modal-overlay">\n      <div class="cj-slider-modal">\n        <div class="cj-slider-modal-header">\n          <h3 class="cj-slider-modal-title">安全验证</h3>\n          <button class="cj-slider-modal-close" id="cj-slider-modal-close">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n              <path d="M18 6L6 18M6 6l12 12"></path>\n            </svg>\n          </button>\n        </div>\n        <div class="cj-slider-modal-content">\n          <div class="cj-slider-modal-loading">正在加载验证页面...</div>\n          <iframe class="cj-slider-modal-iframe" id="cj-slider-iframe" src="${t}"></iframe>\n        </div>\n        <div class="cj-slider-modal-footer">\n          系统检测到异常，请手动验证滑块\n        </div>\n      </div>\n    </div>\n  `;
  const c = document.createElement("div");
  c.innerHTML = s;
  document.body.appendChild(c);
  f = c.firstElementChild;
  const d = document.getElementById("cj-slider-modal-close");
  const p = document.getElementById("cj-slider-modal-overlay");
  const u = document.getElementById("cj-slider-iframe");
  d.addEventListener("click", () => {
    w(true);
  });
  p.addEventListener("dblclick", () => {
    clearInterval(h);
    w();
    if (x && x.success) {
      x.success("滑块验证窗口已强制关闭，可手动重新发送请求");
    }
  });
  p.addEventListener("click", (t) => {
    if (t.target === p) {
      w(true);
    }
  });
  u.addEventListener("load", () => {
    const t = f.querySelector(".cj-slider-modal-loading");
    if (t) {
      t.style.display = "none";
    }
  });
  let m = 0;
  const g = 120;
  const y = () => {
    if (h) {
      clearInterval(h);
      h = null;
    }
  };
  window.addEventListener("beforeunload", y, {
    once: true,
  });
  h = setInterval(async () => {
    m++;
    if (m >= g) {
      clearInterval(h);
      w();
      if (x && x.error) {
        x.error("滑块验证超时，请重试");
      }
      return;
    }
    try {
      const t = await l("x5sec", o);
      let i = false;
      if (!a && t) {
        i = true;
      } else if (a && t && a !== t) {
        i = true;
      } else if (t && m > 10) {
        const e = document.cookie.match(/x5sec=([^;]+)/)?.[1];
        if ((e && e === t) || m > 20) {
          i = true;
        }
      }
      if (i) {
        clearInterval(h);
        w();
        await new Promise((t) => setTimeout(t, 500));
        if (x && x.success) {
          x.success("滑块验证成功，等待2秒后重新请求...");
        }
        if (e && r) {
          setTimeout(() => {
            if (typeof r === "function") {
              r(e);
            }
          }, 2000);
        }
      }
    } catch (t) {}
  }, 1000);
}
function w(t = false) {
  if (h) {
    clearInterval(h);
    h = null;
  }
  if (f) {
    f.style.animation = "fadeIn 0.3s ease-out reverse";
    setTimeout(() => {
      if (f && f.parentElement) {
        f.parentElement.remove();
      }
      f = null;
    }, 300);
  }
  if (t && b) {
    try {
      b();
    } catch (e) {}
  }
  b = null;
}
if (window.ELEMENT) {
  window.ELEMENT.Message;
} else if (window.ElementUI) {
  window.ElementUI.Message;
}
const k = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
function _(t) {
  if (!k) {
    const e = confirm(
      "账号已被风控系统拦截！\\n\\n建议解决方案：\\n1. 切换其他淘宝账号登录\\n2. 退出当前账号重新登录\\n3. 稍后重试\\n\\n点击确定查看拦截页面，取消关闭此提示。",
    );
    if (e && t) {
      window.open(t, "_blank");
    }
    return;
  }
  C();
  const e =
    '\n    <div style="text-align: center; padding: 10px;">\n      <div style="font-size: 56px; margin-bottom: 16px; color: #FF6B35;">🚨</div>\n      <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: #FF6B35;">\n        账号已被风控系统拦截\n      </div>\n      <div style="font-size: 13px; color: #999; margin-bottom: 20px;">\n        Account has been blocked by risk control system\n      </div>\n      <div style="font-size: 14px; color: #333; margin-bottom: 20px; line-height: 1.6;">\n        您的淘宝账号已被系统检测为异常行为，暂时无法正常使用插件功能。\n      </div>\n      <div style="background: linear-gradient(135deg, #f8f9ff, #f0f2ff); border: 1px solid #e1e6ff; border-radius: 8px; padding: 16px; margin-bottom: 20px; text-align: left;">\n        <div style="font-size: 14px; font-weight: 600; color: #4f5ade; margin-bottom: 12px; display: flex; align-items: center;">\n          <span style="margin-right: 6px;">🛠️</span> 建议解决方案\n        </div>\n        <ul style="margin: 0; padding-left: 20px; color: #555; font-size: 13px; line-height: 2;">\n          <li style="margin-bottom: 6px;"><strong style="color: #4f5ade;">切换账号</strong>：尝试使用其他正常的淘宝账号登录</li>\n          <li style="margin-bottom: 6px;"><strong style="color: #4f5ade;">重新登录</strong>：退出当前账号，清除浏览器缓存后重新登录</li>\n          <li style="margin-bottom: 6px;"><strong style="color: #4f5ade;">稍后重试</strong>：等待一段时间后再次尝试访问</li>\n        </ul>\n      </div>\n    </div>\n  ';
  k({
    title: "风控系统警告",
    message: e,
    dangerouslyUseHTMLString: true,
    showCancelButton: true,
    confirmButtonText: "我知道了",
    cancelButtonText: "查看拦截页面",
    confirmButtonClass: "cj-confirm-btn",
    cancelButtonClass: "cj-cancel-btn",
    customClass: "cj-account-blocked-messagebox",
    center: true,
    roundButton: false,
    type: "warning",
    showClose: true,
    closeOnClickModal: false,
    closeOnPressEscape: true,
    beforeClose: (e, a, i) => {
      if (e === "cancel" && t) {
        window.open(t, "_blank");
      }
      i();
    },
  })
    .then(() => {})
    .catch((t) => {});
}
function C() {
  if (document.getElementById("cj-account-blocked-styles")) {
    return;
  }
  const t = document.createElement("style");
  t.id = "cj-account-blocked-styles";
  t.textContent =
    "\n    /* ElementUI MessageBox 自定义样式 - 匹配插件色调 */\n    .cj-account-blocked-messagebox {\n      border-radius: 12px !important;\n      box-shadow: 0 8px 32px rgba(79, 90, 222, 0.15) !important;\n      border: 1px solid #e1e6ff !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__header {\n      background: linear-gradient(135deg, #4f5ade, #6366f1) !important;\n      color: white !important;\n      padding: 20px 24px 16px 24px !important;\n      border-radius: 12px 12px 0 0 !important;\n      border-bottom: none !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__title {\n      color: white !important;\n      font-weight: 600 !important;\n      font-size: 16px !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__headerbtn {\n      top: 15px !important;\n      right: 20px !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__headerbtn .el-message-box__close {\n      color: rgba(255, 255, 255, 0.8) !important;\n      font-size: 18px !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__headerbtn:hover .el-message-box__close {\n      color: white !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__content {\n      padding: 24px !important;\n      color: #333 !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__message {\n      margin: 0 !important;\n      color: #333 !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__btns {\n      padding: 16px 24px 24px 24px !important;\n      text-align: center !important;\n    }\n\n    /* 确认按钮样式 */\n    .cj-account-blocked-messagebox .cj-confirm-btn {\n      background: linear-gradient(135deg, #4f5ade, #6366f1) !important;\n      border: none !important;\n      color: white !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-left: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-account-blocked-messagebox .cj-confirm-btn:hover {\n      background: linear-gradient(135deg, #3b48db, #4f46e5) !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 6px 16px rgba(79, 90, 222, 0.3) !important;\n    }\n\n    /* 取消按钮样式 */\n    .cj-account-blocked-messagebox .cj-cancel-btn {\n      background: #f8f9fa !important;\n      border: 1px solid #e1e6ff !important;\n      color: #4f5ade !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-right: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-account-blocked-messagebox .cj-cancel-btn:hover {\n      background: #e1e6ff !important;\n      border-color: #4f5ade !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 4px 12px rgba(79, 90, 222, 0.15) !important;\n    }\n\n    /* 警告图标隐藏，我们使用自定义emoji */\n    .cj-account-blocked-messagebox .el-message-box__status {\n      display: none !important;\n    }\n  ";
  document.head.appendChild(t);
}
function S() {}
function T(t, e, a = null) {
  if (!k) {
    const i = confirm(
      "登录已失效！\\n\\n您的淘宝登录状态已过期，需要重新登录。\\n\\n点击确定前往登录页面，取消继续尝试请求。",
    );
    if (i) {
      window.open(t, "_blank");
    } else if (e && a) {
      setTimeout(() => {
        a(e);
      }, 100);
    }
    return;
  }
  I();
  const i =
    '\n    <div style="text-align: center; padding: 10px;">\n      <div style="font-size: 56px; margin-bottom: 16px; color: #ff7875;">🔑</div>\n      <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: #ff7875;">\n        登录已失效\n      </div>\n      <div style="font-size: 13px; color: #999; margin-bottom: 20px;">\n        Login session has expired\n      </div>\n      <div style="font-size: 14px; color: #333; margin-bottom: 20px; line-height: 1.6;">\n        您的淘宝登录状态已过期，需要重新登录才能继续使用插件功能。\n      </div>\n      <div style="background: linear-gradient(135deg, #fff8f6, #ffebe8); border: 1px solid #ffccc7; border-radius: 8px; padding: 16px; margin-bottom: 20px;">\n        <div style="font-size: 14px; font-weight: 600; color: #ff7875; margin-bottom: 12px; display: flex; align-items: center;">\n          <span style="margin-right: 6px;">⚡</span> 快速操作\n        </div>\n        <div style="font-size: 13px; color: #555; line-height: 1.8;">\n          请选择以下操作之一：\n        </div>\n        <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #666; font-size: 13px; line-height: 2; text-align: left;">\n          <li><strong style="color: #ff7875;">前往登录</strong>：打开新窗口进行淘宝登录</li>\n          <li><strong style="color: #ff7875;">继续请求</strong>：尝试重新发送当前请求</li>\n        </ul>\n      </div>\n    </div>\n  ';
  k({
    title: "登录状态提醒",
    message: i,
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
    beforeClose: (i, n, o) => {
      if (i === "confirm") {
        window.open(t, "_blank");
      } else if (i === "cancel" && e && a) {
        setTimeout(() => {
          a(e);
        }, 500);
      }
      o();
    },
  })
    .then(() => {})
    .catch((t) => {});
}
function I() {
  if (document.getElementById("cj-login-expired-styles")) {
    return;
  }
  const t = document.createElement("style");
  t.id = "cj-login-expired-styles";
  t.textContent =
    "\n    /* ElementUI MessageBox 自定义样式 - 登录失效主题 */\n    .cj-login-expired-messagebox {\n      border-radius: 12px !important;\n      box-shadow: 0 8px 32px rgba(255, 120, 117, 0.15) !important;\n      border: 1px solid #ffccc7 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__header {\n      background: linear-gradient(135deg, #ff7875, #ff9c9a) !important;\n      color: white !important;\n      padding: 20px 24px 16px 24px !important;\n      border-radius: 12px 12px 0 0 !important;\n      border-bottom: none !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__title {\n      color: white !important;\n      font-weight: 600 !important;\n      font-size: 16px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn {\n      top: 15px !important;\n      right: 20px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn .el-message-box__close {\n      color: rgba(255, 255, 255, 0.8) !important;\n      font-size: 18px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn:hover .el-message-box__close {\n      color: white !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__content {\n      padding: 24px !important;\n      color: #333 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__message {\n      margin: 0 !important;\n      color: #333 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__btns {\n      padding: 16px 24px 24px 24px !important;\n      text-align: center !important;\n    }\n\n    /* 前往登录按钮样式 */\n    .cj-login-expired-messagebox .cj-login-confirm-btn {\n      background: linear-gradient(135deg, #ff7875, #ff9c9a) !important;\n      border: none !important;\n      color: white !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-left: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-login-expired-messagebox .cj-login-confirm-btn:hover {\n      background: linear-gradient(135deg, #ff5c59, #ff8380) !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 6px 16px rgba(255, 120, 117, 0.3) !important;\n    }\n\n    /* 继续请求按钮样式 */\n    .cj-login-expired-messagebox .cj-login-retry-btn {\n      background: #fff8f6 !important;\n      border: 1px solid #ffccc7 !important;\n      color: #ff7875 !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-right: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-login-expired-messagebox .cj-login-retry-btn:hover {\n      background: #ffebe8 !important;\n      border-color: #ff7875 !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 4px 12px rgba(255, 120, 117, 0.15) !important;\n    }\n\n    /* 警告图标隐藏，我们使用自定义emoji */\n    .cj-login-expired-messagebox .el-message-box__status {\n      display: none !important;\n    }\n  ";
  document.head.appendChild(t);
}
function z(t) {
  let e = 0;
  for (let a = 0; a < t.length; a++) {
    const i = t.charCodeAt(a);
    e = (e << 5) - e + i;
    e |= 0;
  }
  return e.toString();
}
function A(t) {
  localStorage.removeItem(t);
  const e = document.createElement("script");
  e.className = "dsgj-callback";
  e.textContent = `window['${t}'] = function (r) {localStorage['${t}'] = JSON.stringify(r || null)}`;
  document.body.appendChild(e);
  e.remove();
  return new Promise((e) => {
    const a = setInterval(() => {
      const i = localStorage.getItem(t);
      if (i) {
        clearInterval(a);
        localStorage.removeItem(t);
        e(JSON.parse(i));
      }
    }, 77);
    setTimeout(() => {
      clearInterval(a);
      e(null);
    }, 3000);
  });
}
const P = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
function E(t) {
  return (t) => {
    M({
      api: t.api,
      v: t.version,
      data: t.requestData,
      callback: t.callbackFn,
      platform: t.platform,
    });
  };
}
function M(t, e, a, i, n = false, o = "2.7.5", r, s = "taobao") {
  let d;
  let l;
  let u;
  let m;
  let g;
  let f = {};
  let h = false;
  let b = o;
  let x = "GET";
  let v = false;
  let y = "";
  let w = false;
  let k = {};
  let _ = true;
  if (typeof t === "string") {
    d = t;
    l = e;
    u = a;
    m = i;
    g = n;
    b = o || "2.6.2";
    if (arguments.length >= 8 && arguments[7]) {
      s = arguments[7];
    }
    x = "GET";
    v = false;
    w = false;
    _ = true;
  } else {
    d = t.api;
    l = t.v;
    u = t.data;
    m = t.callback || i;
    g = t.isErr || false;
    h = t._isRetry || false;
    b = t.jsv || "2.6.2";
    if (t.platform) {
      s = t.platform;
    }
    x = (t.method || "GET").toUpperCase();
    v = t.jsonp === true;
    w = t.useFetch === true;
    k = t.customHeaders || {};
    _ = t.useCurrentPageCookie !== false;
    f = t.urlParams || {};
  }
  if (!d || !l || !u || !m) {
    if (P && P.error) {
      P.error("请求参数错误");
    }
    return;
  }
  const C = s || "taobao";
  const S = C === "1688" ? "h5api.m.1688.com" : "h5api.m.taobao.com";
  const T = C === "1688" ? "https://www.1688.com" : "https://www.taobao.com";
  function I(t, e) {
    const a = t.split("_")[0];
    const i = "12574478";
    const n = new Date().getTime() + "";
    const o = JSON.stringify(u);
    let r = a + "&" + n + "&" + i + "&" + o;
    const s = window.CryptoJS.MD5(window.CryptoJS.enc.Utf8.parse(r)).toString();
    const c = encodeURIComponent(o);
    let p = `https://${S}/h5/${d}/${l}/?jsv=${b}&api=${d}&v=${l}&appKey=${i}&t=${n}&sign=${s}&preventFallback=true`;
    let _ = null;
    if (v) {
      y = "mtopjsonp" + Date.now() + "_" + Math.floor(Math.random() * 10000);
      p += "&type=jsonp&dataType=jsonp";
      p += `&data=${c}`;
    } else if (x === "POST") {
      _ = `data=${c}`;
    } else {
      p += `&data=${c}`;
    }
    Object.keys(f).forEach((t) => {
      if (f[t] !== undefined && f[t] !== null) {
        p += `&${t}=${encodeURIComponent(f[t])}`;
      }
    });
    if (w) {
      $(p, x, _, k, m);
      return;
    }
    const T = window.$ || window.jQuery;
    if (!T) {
      if (typeof m === "function") {
        m({
          state: false,
          msg: "jQuery未加载",
        });
      }
      return;
    }
    let I;
    if (v) {
      j(p, y, m, C, d, l, u, g);
    } else {
      I = {
        url: p,
        type: x,
        dataType: "text",
        xhrFields: {
          withCredentials: true,
        },
        success: function (t) {
          O(t, m, C, d, l, u, g, h);
        },
        error: function (t, e, a) {
          if (typeof m === "function") {
            m({
              state: false,
              msg: "网络请求失败: " + (a || e),
              error: {
                status: t.status,
                statusText: t.statusText,
                responseText: t.responseText,
              },
            });
          }
        },
      };
      if (!v && x === "POST" && _) {
        I.data = _;
        I.contentType = "application/x-www-form-urlencoded; charset=UTF-8";
      }
      T.ajax(I);
    }
  }
  p("_m_h5_tk", T, C, _)
    .then((t) => {
      t ||= "";
      c("x5sec", C)
        .then((e) => {
          if (e) {
            e.length;
          }
          I(t, e);
        })
        .catch(() => {
          I(t);
        });
    })
    .catch((t) => {
      if (typeof m === "function") {
        m({
          state: false,
          msg: "获取Token失败",
          error: t,
        });
      }
    });
}
function $(t, e, i, n, o) {
  Promise.resolve()
    .then(require.bind(require, 9264))
    .then(({ default: a }) => {
      const r = {
        method: e,
        credentials: "include",
      };
      if (n && Object.keys(n).length > 0) {
        r.customHeaders = n;
      }
      if (e === "POST" && i) {
        r.body = i;
        r.headers = {
          "Content-Type": "application/x-www-form-urlencoded",
        };
      }
      a.fetchWithHeaders(t, r)
        .then((t) => {
          if (!t || !t.data) {
            if (typeof o === "function") {
              o({
                state: false,
                msg: "响应数据为空",
              });
            }
            return;
          }
          let e = t.data;
          if (typeof e !== "string") {
            e = JSON.stringify(e);
          }
          try {
            let t = null;
            try {
              t = JSON.parse(e);
            } catch (a) {
              const i =
                /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(\s*(\{.*\})\s*\)\s*;?\s*$/;
              const n = e.trim().match(i);
              if (n) {
                t = JSON.parse(n[1]);
              }
            }
            if (!t) {
              if (typeof o === "function") {
                o({
                  state: false,
                  msg: "无法解析响应数据",
                });
              }
              return;
            }
            if (t.ret && t.ret[0]) {
              if (t.ret[0] === "SUCCESS::调用成功") {
                t.state = true;
                if (typeof o === "function") {
                  o(t);
                }
              } else {
                t.state = false;
                t.msg = t.ret[0];
                if (typeof o === "function") {
                  o(t);
                }
              }
            } else {
              t.state = false;
              t.msg = "未知错误";
              if (typeof o === "function") {
                o(t);
              }
            }
          } catch (i) {
            if (typeof o === "function") {
              o({
                state: false,
                msg: "处理响应数据失败: " + i.message,
              });
            }
          }
        })
        .catch((t) => {
          if (typeof o === "function") {
            o({
              state: false,
              msg: "fetch 请求失败: " + t.message,
            });
          }
        });
    })
    .catch((t) => {
      if (typeof o === "function") {
        o({
          state: false,
          msg: "导入 PluginAPI 失败",
        });
      }
    });
}
function j(t, e, a, i, n, o, r, s) {
  t += `&callback=${e}`;
  const c = "jsonp_response_" + e;
  let d = false;
  let l = null;
  const p = function (t) {
    if (t.data && t.data.type === c && !d) {
      d = true;
      if (l) {
        clearTimeout(l);
        l = null;
      }
      window.removeEventListener("message", p);
      const e = t.data.data;
      if (e) {
        if (e.ret && e.ret[0]) {
          if (e.ret[0] === "SUCCESS::调用成功") {
            e.state = true;
            a(e);
          } else {
            e.state = false;
            e.msg = e.ret[0];
            a(e);
          }
        } else {
          e.state = false;
          e.msg = "未知错误";
          a(e);
        }
      } else {
        a({
          state: false,
          msg: "JSONP响应为空",
        });
      }
    }
  };
  window.addEventListener("message", p);
  const u = document.createElement("script");
  u.textContent = `\n    (function() {\n      window['${e}'] = function(data) {\n        console.log('页面JSONP回调触发:', data);\n        window.postMessage({\n          type: '${c}',\n          data: data\n        }, '*');\n        setTimeout(function() {\n          delete window['${e}'];\n        }, 100);\n      };\n\n      var script = document.createElement('script');\n      script.type = 'text/javascript';\n      script.async = true;\n      script.src = '${t}';\n      script.id = 'jsonp_script_${e}';\n\n      script.onload = function() {\n        setTimeout(function() {\n          var scriptEl = document.getElementById('jsonp_script_${e}');\n          if (scriptEl && scriptEl.parentNode) {\n            scriptEl.parentNode.removeChild(scriptEl);\n          }\n        }, 500);\n      };\n\n      script.onerror = function() {\n        console.error('JSONP脚本加载失败');\n        window.postMessage({\n          type: '${c}',\n          data: { state: false, msg: 'JSONP脚本加载失败' }\n        }, '*');\n        delete window['${e}'];\n        var scriptEl = document.getElementById('jsonp_script_${e}');\n        if (scriptEl && scriptEl.parentNode) {\n          scriptEl.parentNode.removeChild(scriptEl);\n        }\n      };\n\n      document.head.appendChild(script);\n\n      setTimeout(function() {\n        if (window['${e}']) {\n          console.error('JSONP请求超时');\n          window.postMessage({\n            type: '${c}',\n            data: { state: false, msg: 'JSONP请求超时' }\n          }, '*');\n          delete window['${e}'];\n          var scriptEl = document.getElementById('jsonp_script_${e}');\n          if (scriptEl && scriptEl.parentNode) {\n            scriptEl.parentNode.removeChild(scriptEl);\n          }\n        }\n      }, 10000);\n    })();\n  `;
  document.head.appendChild(u);
  setTimeout(() => {
    if (u.parentNode) {
      u.parentNode.removeChild(u);
    }
  }, 100);
  l = setTimeout(() => {
    if (!d) {
      d = true;
      window.removeEventListener("message", p);
      a({
        state: false,
        msg: "JSONP请求超时",
      });
    }
  }, 11000);
}
function O(t, e, a, i, n, o, r, s) {
  try {
    let p = null;
    const u = /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(\s*(\{.*\})\s*\)\s*;?\s*$/;
    const m = t.trim().match(u);
    if (m) {
      const t = m[1];
      if (t.includes("滑块验证") || t.includes("punish")) {
        D(t, a, i, n, o, e, r);
        return;
      }
      try {
        p = JSON.parse(t);
      } catch (c) {
        const e = t.replace(/使用后不支持/g, '""');
        try {
          p = JSON.parse(e);
        } catch (d) {
          throw c;
        }
      }
    } else {
      try {
        p = JSON.parse(t);
      } catch (l) {
        if (t.includes("?") && t.includes("isSec=1")) {
          R(t, a, i, n, o, e, r);
          return;
        }
        if (
          t.includes("<!DOCTYPE") ||
          t.includes("<html") ||
          t.includes("滑块验证") ||
          t.includes("punish")
        ) {
          q(t, a, i, n, o, e, r);
          return;
        }
        throw l;
      }
    }
    if (!p) {
      throw new Error("无法解析响应数据");
    }
    if (p.ret && p.ret.length && p.ret[0] === "SUCCESS::调用成功") {
      p.state = true;
      e(p);
    } else {
      p.state = false;
      p.msg = p.ret ? p.ret[0] : "调用失败";
      L(p, a, i, n, o, e, r, s);
    }
  } catch (l) {
    if (typeof e === "function") {
      e({
        state: false,
        msg: "解析API响应失败: " + l.message,
        error: l,
      });
    }
  }
}
function L(t, e, a, i, n, o, r, s) {
  if (t.ret && t.ret[0] && t.ret[0].includes("FAIL_SYS_SESSION_EXPIRED")) {
    const t =
      e === "1688"
        ? "https://www.1688.com/winport/memberlogin.html"
        : "https://i.taobao.com/my_itaobao";
    const s = {
      api: a,
      version: i,
      requestData: n,
      callbackFn: o,
      errorCallback: r,
      platform: e,
    };
    T(t, s, E(s));
    if (typeof o === "function") {
      o({
        state: false,
        msg: "Session已过期，请重新登录",
        code: "SESSION_EXPIRED",
        data: {
          type: "session_expired",
          url: t,
          suggestion: '请点击"前往登录"按钮重新登录淘宝账号',
        },
      });
    }
    return;
  }
  if (
    !s &&
    t.ret &&
    t.ret[0] &&
    (t.ret[0].includes("FAIL_SYS_ILLEGAL_ACCESS") ||
      t.ret[0].includes("FAIL_SYS_TOKEN_EMPTY"))
  ) {
    if (P && P.info) {
      P.info("Token已过期，正在刷新并重试...");
    }
    d(e)
      .then(() => {
        setTimeout(() => {
          M({
            api: a,
            v: i,
            data: n,
            callback: o,
            isErr: r,
            platform: e,
            _isRetry: true,
          });
        }, 500);
      })
      .catch((e) => {
        if (P && P.error) {
          P.error("Token刷新失败，请刷新页面重试");
        }
        o(t);
      });
    return;
  }
  if (r) {
    o(t);
  } else if (t.data && t.data.url) {
    if (
      t.ret &&
      t.ret[0] &&
      (t.ret[0].includes("FAIL_SYS_USER_VALIDATE") ||
        t.ret[0].includes("被挤爆啦"))
    ) {
      if (t.data.url && t.data.url.includes("bixi.alicdn.com")) {
        _(t.data.url);
        if (typeof o === "function") {
          o({
            state: false,
            msg: "账号已被风控系统拦截，建议切换账号或退出重新登录",
            code: "ACCOUNT_BLOCKED",
            data: {
              type: "account_blocked",
              url: t.data.url,
              suggestion:
                "请尝试：1.切换其他淘宝账号 2.退出当前账号重新登录 3.稍后再试",
            },
          });
        }
        return;
      }
      if (
        t.ret &&
        t.ret[0] &&
        t.ret[0].includes("RGV587_ERROR::SM::") &&
        t.data &&
        t.data.url &&
        t.data.url.includes("login.taobao.com")
      ) {
        T(t.data.url, {
          api: a,
          version: i,
          requestData: n,
          callbackFn: o,
          errorCallback: r,
        });
        if (typeof o === "function") {
          o({
            state: false,
            msg: "登录已失效，请重新登录",
            code: "LOGIN_EXPIRED",
            data: {
              type: "login_expired",
              url: t.data.url,
              suggestion: '请点击"前往登录"按钮重新登录淘宝账号',
            },
          });
        }
        return;
      }
      const s = {
        api: a,
        version: i,
        requestData: n,
        callbackFn: o,
        errorCallback: r,
        platform: e,
      };
      l("x5sec", e)
        .then((a) => {
          const i = () => {
            if (s.callbackFn) {
              s.callbackFn({
                state: false,
                msg: "用户取消滑块验证",
                code: "USER_CANCELLED",
              });
            }
          };
          y(t.data.url, s, a, i, E(s), e);
        })
        .catch((a) => {
          const i = () => {
            if (s.callbackFn) {
              s.callbackFn({
                state: false,
                msg: "用户取消滑块验证",
                code: "USER_CANCELLED",
              });
            }
          };
          y(t.data.url, s, null, i, E(s), e);
        });
    } else {
      window.open(t.data.url);
    }
  } else {
    o(t);
  }
}
function D(t, e, a, i, n, o, r) {
  const s =
    t.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    t.match(/src=['"](https:\/\/[^'"]+)['"]/);
  const c =
    e === "1688"
      ? "https://sec.1688.com/query.htm"
      : "https://sec.taobao.com/query.htm";
  const d = s ? s[1] : c;
  const p = {
    api: a,
    version: i,
    requestData: n,
    callbackFn: o,
    errorCallback: r,
    platform: e,
  };
  l("x5sec", e)
    .then((t) => {
      const a = () => {
        if (p.callbackFn) {
          p.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      y(d, p, t, a, E(p), e);
    })
    .catch((t) => {
      const a = () => {
        if (p.callbackFn) {
          p.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      y(d, p, null, a, E(p), e);
    });
}
function R(t, e, a, i, n, o, r) {
  const s = {
    api: a,
    version: i,
    requestData: n,
    callbackFn: o,
    errorCallback: r,
    platform: e,
  };
  l("x5sec", e)
    .then((t) => {
      const a =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = () => {
        if (s.callbackFn) {
          s.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      y(a, s, t, i, E(s), e);
    })
    .catch((t) => {
      const a =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = () => {
        if (s.callbackFn) {
          s.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      y(a, s, null, i, E(s), e);
    });
}
function q(t, e, a, i, n, o, r) {
  const s =
    t.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    t.match(/action=['"](https:\/\/[^'"]+)['"]/) ||
    t.match(/src=['"](https:\/\/sec\.taobao\.com[^'"]+)['"]/);
  const c = {
    api: a,
    version: i,
    requestData: n,
    callbackFn: o,
    errorCallback: r,
    platform: e,
  };
  l("x5sec", e)
    .then((t) => {
      const a =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = s ? s[1] : a;
      const n = () => {
        if (c.callbackFn) {
          c.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      y(i, c, t, n, E(c), e);
    })
    .catch((t) => {
      const a =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = s ? s[1] : a;
      const n = () => {
        if (c.callbackFn) {
          c.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      y(i, c, null, n, E(c), e);
    });
}
function N(t) {
  if (t && t.requestUrl && t.fun) {
    Promise.resolve()
      .then(require.bind(require, 9264))
      .then(({ default: e }) => {
        e.fetch(t.requestUrl, {
          method: "GET",
          credentials: "include",
        })
          .then((e) => {
            if (e && e.data) {
              t.fun({
                result: e.data,
              });
            } else {
              t.fun({
                error: "响应数据为空",
              });
            }
          })
          .catch((e) => {
            t.fun({
              error: e.message || "请求失败",
            });
          });
      })
      .catch((e) => {
        t.fun({
          error: "导入 PluginAPI 失败",
        });
      });
  }
}
function U(t) {
  return new Promise((e, a) => {
    const i = t.requestUrl || t.url;
    if (i) {
      N({
        requestUrl: i,
        fun: (t) => {
          if (t && t.result) {
            e(t);
          } else if (t && t.error) {
            a(new Error(t.error));
          } else {
            a(new Error("获取数据失败"));
          }
        },
      });
    } else {
      a(new Error("缺少请求URL参数（url 或 requestUrl）"));
    }
  });
}
function F() {
  const t = {};
  try {
    if (!window.__baxia__) {
      return t;
    }
    if (
      window.__baxia__.getFYModule &&
      window.__baxia__.getFYModule.getUidToken
    ) {
      try {
        t.umidToken = window.__baxia__.getFYModule.getUidToken();
      } catch (e) {}
    }
    if (window.__baxia__.etModule && window.__baxia__.etModule.getETToken) {
      try {
        t.etToken = window.__baxia__.etModule.getETToken(
          window.location.href,
          {},
        );
      } catch (e) {}
    }
    if (
      window.__baxia__.postFYModule &&
      window.__baxia__.postFYModule.getFYToken
    ) {
      try {
        t.postUA = window.__baxia__.postFYModule.getFYToken(
          window.location.href,
        );
      } catch (e) {}
    }
    if (
      window.__baxia__.getFYModule &&
      window.__baxia__.getFYModule.getFYToken
    ) {
      try {
        t.getUA = window.__baxia__.getFYModule.getFYToken(window.location.href);
      } catch (e) {}
    }
    try {
      localStorage.setItem("kd_bxToken", JSON.stringify(t));
    } catch (e) {}
    return t;
  } catch (a) {
    return t;
  }
}
function B() {
  return new Promise((t) => {
    const e =
      "kd_bxToken_" +
      Date.now() +
      "_" +
      Math.random().toString(36).substr(2, 9);
    const a = document.createElement("script");
    a.setAttribute("type", "text/javascript");
    a.innerHTML = `\n      (function() {\n        function getBaxiaTokens() {\n          const result = {};\n          console.log('[页面脚本] 开始获取 Baxia Tokens...');\n\n          try {\n            if (!window.__baxia__) {\n              console.warn('[页面脚本] window.__baxia__ 不存在');\n              return result;\n            }\n\n            if (window.__baxia__.getFYModule && window.__baxia__.getFYModule.getUidToken) {\n              try {\n                result.umidToken = window.__baxia__.getFYModule.getUidToken();\n                console.log('[页面脚本] umidToken:', result.umidToken ? '获取成功' : '获取失败');\n              } catch (e) {\n                console.warn('[页面脚本] 获取 umidToken 失败:', e);\n              }\n            }\n\n            if (window.__baxia__.etModule && window.__baxia__.etModule.getETToken) {\n              try {\n                result.etToken = window.__baxia__.etModule.getETToken(window.location.href, {});\n                console.log('[页面脚本] etToken:', result.etToken ? '获取成功' : '获取失败');\n              } catch (e) {\n                console.warn('[页面脚本] 获取 etToken 失败:', e);\n              }\n            }\n\n            if (window.__baxia__.postFYModule && window.__baxia__.postFYModule.getFYToken) {\n              try {\n                result.postUA = window.__baxia__.postFYModule.getFYToken(window.location.href);\n                console.log('[页面脚本] postUA:', result.postUA ? '获取成功' : '获取失败');\n              } catch (e) {\n                console.warn('[页面脚本] 获取 postUA 失败:', e);\n              }\n            }\n\n            if (window.__baxia__.getFYModule && window.__baxia__.getFYModule.getFYToken) {\n              try {\n                result.getUA = window.__baxia__.getFYModule.getFYToken(window.location.href);\n                console.log('[页面脚本] getUA:', result.getUA ? '获取成功' : '获取失败');\n              } catch (e) {\n                console.warn('[页面脚本] 获取 getUA 失败:', e);\n              }\n            }\n\n            console.log('[页面脚本] 获取完成');\n            return result;\n\n          } catch (error) {\n            console.error('[页面脚本] 获取 Baxia Tokens 时发生错误:', error);\n            return result;\n          }\n        }\n\n        const tokens = getBaxiaTokens();\n        localStorage.setItem('${e}', JSON.stringify(tokens));\n      })();\n    `;
    document.body.appendChild(a);
    document.body.removeChild(a);
    setTimeout(() => {
      try {
        const a = localStorage.getItem(e);
        if (a) {
          const i = JSON.parse(a);
          localStorage.removeItem(e);
          localStorage.setItem("kd_bxToken", JSON.stringify(i));
          t(i);
        } else {
          t({});
        }
      } catch (a) {
        t({});
      }
    }, 100);
  });
}
function V() {
  try {
    const t = localStorage.getItem("kd_bxToken");
    if (t) {
      const e = JSON.parse(t);
      return e;
    }
  } catch (t) {}
  return {};
}
window.funObj = window.funObj || {};
var W = {
  MygetCookie: s,
  MygetCookieAsync: c,
  refreshCookieCache: d,
  initCookieCache: g,
  AjaxH5: M,
  getHttpData: N,
  getHttpDataPromise: U,
  addMethod: A,
  get_m_h5_tk: p,
  getBaxiaTokens: F,
  getBaxiaTokensAsync: B,
  getCachedBaxiaTokens: V,
  openSliderVerificationWindow: y,
};
if (
  typeof window !== "undefined" &&
  !window.__COOKIE_CHANGE_LISTENER_REGISTERED
) {
  window.__COOKIE_CHANGE_LISTENER_REGISTERED = true;
  window.addEventListener("message", function (t) {
    if (
      t.data.source === "kdcm_extension_v3" &&
      t.data.cmd === "cookie_change" &&
      t.data.type === 9001
    ) {
      const e = t.data.data;
      const a = e.cookie;
      const n = e.removed;
      if (!a || n || !a.value) {
        return;
      }
      i.cookies ||= {};
      i.cookies[a.name] = a.value;
      i.lastUpdate = Date.now();
      if (a.name === "_m_h5_tk") {
        window.cookieToolsTbH5 = a.value;
      }
      if (
        (a.name === "_m_h5_tk" || a.name === "_m_h5_tk_enc") &&
        !n &&
        a.value
      ) {
        if (a.domain.indexOf("tmall.com") > 0) {
          const t = {
            domain: ".taobao.com",
            url: "https://www.taobao.com",
            value: a.value,
            httpOnly: a.httpOnly,
            name: a.name,
            path: a.path,
            sameSite: "unspecified",
          };
          const e = [
            {
              detail: t,
            },
          ];
          const i = z(JSON.stringify(t));
          window._lastSetCookieHash ||= {};
          if (window._lastSetCookieHash[i] !== a.value) {
            window._lastSetCookieHash[i] = a.value;
            window.postMessage(
              {
                type: "setCookies",
                data: {
                  cookieData: e,
                },
                messageId: "setCookies_" + Date.now(),
                source: "kdcm_page",
              },
              "*",
            );
          }
        }
        const t = {
          domain: a.domain,
          url: "https://www" + a.domain,
          value: a.value,
          httpOnly: a.httpOnly,
          name: a.name,
          path: a.path,
          sameSite: "unspecified",
        };
        const e = [
          {
            detail: t,
          },
        ];
        const i = z(JSON.stringify(t));
        window._lastSetCookieHash ||= {};
        if (window._lastSetCookieHash[i] === a.value) {
          return;
        }
        window._lastSetCookieHash[i] = a.value;
        window.postMessage(
          {
            type: "setCookies",
            data: {
              cookieData: e,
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

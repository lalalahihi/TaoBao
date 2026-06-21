require.d(exports, {
  ML: function () {
    return P;
  },
  V1: function () {
    return O;
  },
});
let i = {
  cookieStr: "",
  cookies: {},
  lastUpdate: 0,
  updatePromise: null,
};
let a = "";
let o = false;
function n(t = "taobao") {
  if (i.updatePromise) {
    return i.updatePromise;
  }
  const e = t === "1688" ? "https://www.1688.com" : "https://www.taobao.com";
  i.updatePromise = new Promise(async (t) => {
    try {
      const { default: a } = await Promise.resolve().then(
        require.bind(require, 9264),
      );
      const o = await a.getCookieString(e);
      if (o && o.success && o.data && typeof o.data === "string") {
        const e = o.data;
        i.cookieStr = e;
        const s = {};
        const a = i.cookieStr.split(";");
        for (let t = 0; t < a.length; t++) {
          if (a[t] && a[t].indexOf("=") !== -1) {
            const e = a[t].split("=");
            const i = e[0].trim();
            const o = e[1].trim();
            s[i] = o;
          }
        }
        i.cookies = s;
        i.lastUpdate = Date.now();
        s.x5sec;
        s._m_h5_tk;
        i.updatePromise = null;
        t(i.cookies);
      } else {
        const e = document.cookie;
        if (e) {
          const s = {};
          const a = e.split(";");
          for (let t = 0; t < a.length; t++) {
            if (a[t] && a[t].indexOf("=") !== -1) {
              const e = a[t].split("=");
              const i = e[0].trim();
              const o = e[1].trim();
              s[i] = o;
            }
          }
          i.cookies = s;
          i.lastUpdate = Date.now();
          i.updatePromise = null;
          t(i.cookies);
        } else if (localStorage.cookie_tools_tb) {
          const e = {};
          const s = localStorage.cookie_tools_tb.split(";");
          for (let t = 0; t < s.length; t++) {
            if (s[t] && s[t].indexOf("=") !== -1) {
              const i = s[t].split("=");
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
    } catch (a) {
      i.updatePromise = null;
      t({});
    }
  });
  return i.updatePromise;
}
async function r(t, e = "taobao") {
  if (t === "x5sec") {
    return await c(t, e);
  }
  await u(e);
  if (Date.now() - i.lastUpdate > 5000) {
    await n(e);
  }
  const s = i.cookies[t] || "";
  if (t === "x5sec") {
    const t = s && s.length > 0 && s !== "undefined" && s !== "null";
    if (t) {
      return s;
    } else {
      return "";
    }
  }
  return s;
}
function l(t = "taobao") {
  i.lastUpdate = 0;
  return n(t);
}
async function c(t, e = "taobao") {
  const i =
    e === "1688" ? "https://h5api.m.1688.com" : "https://h5api.m.taobao.com";
  try {
    const { default: e } = await Promise.resolve().then(
      require.bind(require, 9264),
    );
    const a = await e.getCookieString(i);
    let o = "";
    if (a && a.success && a.data && typeof a.data === "string") {
      const e = a.data;
      const s = e.split(";");
      for (let i = 0; i < s.length; i++) {
        if (s[i] && s[i].indexOf("=") !== -1) {
          const e = s[i].split("=");
          const a = e[0].trim();
          const n = e[1].trim();
          if (a === t) {
            o = n;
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
  } catch (a) {
    return "";
  }
}
function d(
  t = "_m_h5_tk",
  e = "https://www.taobao.com",
  o = "taobao",
  n = true,
) {
  return new Promise((o) => {
    Promise.resolve()
      .then(require.bind(require, 9264))
      .then(({ default: s }) => {
        s.getCookie(e, t)
          .then((e) => {
            if (e && e.success && e.data) {
              const s = e.data;
              if (s && s.value) {
                const e = s.value;
                a = e;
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
  if (o || typeof window === "undefined") {
    return Promise.resolve(i.cookies || {});
  } else {
    o = true;
    i.cookies ||= {};
    return n(t).catch((t) => i.cookies || {});
  }
}
let p = null;
let h = null;
let g = null;
const m = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
function f() {
  if (document.getElementById("slider-modal-styles")) {
    return;
  }
  const t = document.createElement("style");
  t.id = "slider-modal-styles";
  t.textContent =
    "\n    .cj-slider-modal-overlay {\n      position: fixed;\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n      background-color: rgba(0, 0, 0, 0.5);\n      z-index: 99999;\n      display: flex;\n      justify-content: center;\n      align-items: center;\n      animation: fadeIn 0.3s ease-out;\n    }\n\n    .cj-slider-modal {\n      background: white;\n      border-radius: 8px;\n      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\n      width: 90%;\n      max-width: 420px;\n      height: 80%;\n      max-height: 620px;\n      display: flex;\n      flex-direction: column;\n      animation: slideUp 0.3s ease-out;\n    }\n\n    .cj-slider-modal-header {\n      padding: 16px 20px;\n      border-bottom: 1px solid #e8e8e8;\n      display: flex;\n      justify-content: space-between;\n      align-items: center;\n    }\n\n    .cj-slider-modal-title {\n      font-size: 16px;\n      font-weight: 500;\n      color: #333;\n      margin: 0;\n    }\n\n    .cj-slider-modal-close {\n      width: 32px;\n      height: 32px;\n      border: none;\n      background: none;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      border-radius: 4px;\n      transition: background-color 0.2s;\n    }\n\n    .cj-slider-modal-close:hover {\n      background-color: #f5f5f5;\n    }\n\n    .cj-slider-modal-close svg {\n      width: 20px;\n      height: 20px;\n    }\n\n    .cj-slider-modal-content {\n      flex: 1;\n      padding: 12px;\n      position: relative;\n      overflow: hidden;\n    }\n\n    .cj-slider-modal-iframe {\n      width: 100%;\n      height: 100%;\n      border: none;\n      border-radius: 4px;\n    }\n\n    .cj-slider-modal-loading {\n      position: absolute;\n      top: 50%;\n      left: 50%;\n      transform: translate(-50%, -50%);\n      text-align: center;\n      color: #666;\n    }\n\n    .cj-slider-modal-footer {\n      padding: 12px 20px;\n      border-top: 1px solid #e8e8e8;\n      text-align: center;\n      font-size: 14px;\n      color: #666;\n    }\n\n    @keyframes fadeIn {\n      from { opacity: 0; }\n      to { opacity: 1; }\n    }\n\n    @keyframes slideUp {\n      from {\n        opacity: 0;\n        transform: translateY(20px);\n      }\n      to {\n        opacity: 1;\n        transform: translateY(0);\n      }\n    }\n  ";
  document.head.appendChild(t);
}
function _(t, e, s = null, i = null, a = null, o = "taobao") {
  g = i;
  const n = a;
  f();
  if (p) {
    w();
  }
  if (h) {
    clearInterval(h);
  }
  const r = `\n    <div class="cj-slider-modal-overlay" id="cj-slider-modal-overlay">\n      <div class="cj-slider-modal">\n        <div class="cj-slider-modal-header">\n          <h3 class="cj-slider-modal-title">安全验证</h3>\n          <button class="cj-slider-modal-close" id="cj-slider-modal-close">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n              <path d="M18 6L6 18M6 6l12 12"></path>\n            </svg>\n          </button>\n        </div>\n        <div class="cj-slider-modal-content">\n          <div class="cj-slider-modal-loading">正在加载验证页面...</div>\n          <iframe class="cj-slider-modal-iframe" id="cj-slider-iframe" src="${t}"></iframe>\n        </div>\n        <div class="cj-slider-modal-footer">\n          系统检测到异常，请手动验证滑块\n        </div>\n      </div>\n    </div>\n  `;
  const l = document.createElement("div");
  l.innerHTML = r;
  document.body.appendChild(l);
  p = l.firstElementChild;
  const d = document.getElementById("cj-slider-modal-close");
  const u = document.getElementById("cj-slider-modal-overlay");
  const _ = document.getElementById("cj-slider-iframe");
  d.addEventListener("click", () => {
    w(true);
  });
  u.addEventListener("dblclick", () => {
    clearInterval(h);
    w();
    if (m && m.success) {
      m.success("滑块验证窗口已强制关闭，可手动重新发送请求");
    }
  });
  u.addEventListener("click", (t) => {
    if (t.target === u) {
      w(true);
    }
  });
  _.addEventListener("load", () => {
    const t = p.querySelector(".cj-slider-modal-loading");
    if (t) {
      t.style.display = "none";
    }
  });
  let y = 0;
  const b = 120;
  const v = () => {
    if (h) {
      clearInterval(h);
      h = null;
    }
  };
  window.addEventListener("beforeunload", v, {
    once: true,
  });
  h = setInterval(async () => {
    y++;
    if (y >= b) {
      clearInterval(h);
      w();
      if (m && m.error) {
        m.error("滑块验证超时，请重试");
      }
      return;
    }
    try {
      const t = await c("x5sec", o);
      let i = false;
      if (!s && t) {
        i = true;
      } else if (s && t && s !== t) {
        i = true;
      } else if (t && y > 10) {
        const e = document.cookie.match(/x5sec=([^;]+)/)?.[1];
        if ((e && e === t) || y > 20) {
          i = true;
        }
      }
      if (i) {
        clearInterval(h);
        w();
        await new Promise((t) => setTimeout(t, 500));
        if (m && m.success) {
          m.success("滑块验证成功，等待2秒后重新请求...");
        }
        if (e && n) {
          setTimeout(() => {
            if (typeof n === "function") {
              n(e);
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
  if (p) {
    p.style.animation = "fadeIn 0.3s ease-out reverse";
    setTimeout(() => {
      if (p && p.parentElement) {
        p.parentElement.remove();
      }
      p = null;
    }, 300);
  }
  if (t && g) {
    try {
      g();
    } catch (e) {}
  }
  g = null;
}
if (window.ELEMENT) {
  window.ELEMENT.Message;
} else if (window.ElementUI) {
  window.ElementUI.Message;
}
const y = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
function b(t) {
  if (!y) {
    const e = confirm(
      "账号已被风控系统拦截！\\n\\n建议解决方案：\\n1. 切换其他淘宝账号登录\\n2. 退出当前账号重新登录\\n3. 稍后重试\\n\\n点击确定查看拦截页面，取消关闭此提示。",
    );
    if (e && t) {
      window.open(t, "_blank");
    }
    return;
  }
  v();
  const e =
    '\n    <div style="text-align: center; padding: 10px;">\n      <div style="font-size: 56px; margin-bottom: 16px; color: #FF6B35;">🚨</div>\n      <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: #FF6B35;">\n        账号已被风控系统拦截\n      </div>\n      <div style="font-size: 13px; color: #999; margin-bottom: 20px;">\n        Account has been blocked by risk control system\n      </div>\n      <div style="font-size: 14px; color: #333; margin-bottom: 20px; line-height: 1.6;">\n        您的淘宝账号已被系统检测为异常行为，暂时无法正常使用插件功能。\n      </div>\n      <div style="background: linear-gradient(135deg, #f8f9ff, #f0f2ff); border: 1px solid #e1e6ff; border-radius: 8px; padding: 16px; margin-bottom: 20px; text-align: left;">\n        <div style="font-size: 14px; font-weight: 600; color: #4f5ade; margin-bottom: 12px; display: flex; align-items: center;">\n          <span style="margin-right: 6px;">🛠️</span> 建议解决方案\n        </div>\n        <ul style="margin: 0; padding-left: 20px; color: #555; font-size: 13px; line-height: 2;">\n          <li style="margin-bottom: 6px;"><strong style="color: #4f5ade;">切换账号</strong>：尝试使用其他正常的淘宝账号登录</li>\n          <li style="margin-bottom: 6px;"><strong style="color: #4f5ade;">重新登录</strong>：退出当前账号，清除浏览器缓存后重新登录</li>\n          <li style="margin-bottom: 6px;"><strong style="color: #4f5ade;">稍后重试</strong>：等待一段时间后再次尝试访问</li>\n        </ul>\n      </div>\n    </div>\n  ';
  y({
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
    beforeClose: (e, s, i) => {
      if (e === "cancel" && t) {
        window.open(t, "_blank");
      }
      i();
    },
  })
    .then(() => {})
    .catch((t) => {});
}
function v() {
  if (document.getElementById("cj-account-blocked-styles")) {
    return;
  }
  const t = document.createElement("style");
  t.id = "cj-account-blocked-styles";
  t.textContent =
    "\n    /* ElementUI MessageBox 自定义样式 - 匹配插件色调 */\n    .cj-account-blocked-messagebox {\n      border-radius: 12px !important;\n      box-shadow: 0 8px 32px rgba(79, 90, 222, 0.15) !important;\n      border: 1px solid #e1e6ff !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__header {\n      background: linear-gradient(135deg, #4f5ade, #6366f1) !important;\n      color: white !important;\n      padding: 20px 24px 16px 24px !important;\n      border-radius: 12px 12px 0 0 !important;\n      border-bottom: none !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__title {\n      color: white !important;\n      font-weight: 600 !important;\n      font-size: 16px !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__headerbtn {\n      top: 15px !important;\n      right: 20px !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__headerbtn .el-message-box__close {\n      color: rgba(255, 255, 255, 0.8) !important;\n      font-size: 18px !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__headerbtn:hover .el-message-box__close {\n      color: white !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__content {\n      padding: 24px !important;\n      color: #333 !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__message {\n      margin: 0 !important;\n      color: #333 !important;\n    }\n\n    .cj-account-blocked-messagebox .el-message-box__btns {\n      padding: 16px 24px 24px 24px !important;\n      text-align: center !important;\n    }\n\n    /* 确认按钮样式 */\n    .cj-account-blocked-messagebox .cj-confirm-btn {\n      background: linear-gradient(135deg, #4f5ade, #6366f1) !important;\n      border: none !important;\n      color: white !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-left: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-account-blocked-messagebox .cj-confirm-btn:hover {\n      background: linear-gradient(135deg, #3b48db, #4f46e5) !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 6px 16px rgba(79, 90, 222, 0.3) !important;\n    }\n\n    /* 取消按钮样式 */\n    .cj-account-blocked-messagebox .cj-cancel-btn {\n      background: #f8f9fa !important;\n      border: 1px solid #e1e6ff !important;\n      color: #4f5ade !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-right: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-account-blocked-messagebox .cj-cancel-btn:hover {\n      background: #e1e6ff !important;\n      border-color: #4f5ade !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 4px 12px rgba(79, 90, 222, 0.15) !important;\n    }\n\n    /* 警告图标隐藏，我们使用自定义emoji */\n    .cj-account-blocked-messagebox .el-message-box__status {\n      display: none !important;\n    }\n  ";
  document.head.appendChild(t);
}
function x(t, e, s = null) {
  if (!y) {
    const i = confirm(
      "登录已失效！\\n\\n您的淘宝登录状态已过期，需要重新登录。\\n\\n点击确定前往登录页面，取消继续尝试请求。",
    );
    if (i) {
      window.open(t, "_blank");
    } else if (e && s) {
      setTimeout(() => {
        s(e);
      }, 100);
    }
    return;
  }
  C();
  const i =
    '\n    <div style="text-align: center; padding: 10px;">\n      <div style="font-size: 56px; margin-bottom: 16px; color: #ff7875;">🔑</div>\n      <div style="font-size: 18px; font-weight: 600; margin-bottom: 8px; color: #ff7875;">\n        登录已失效\n      </div>\n      <div style="font-size: 13px; color: #999; margin-bottom: 20px;">\n        Login session has expired\n      </div>\n      <div style="font-size: 14px; color: #333; margin-bottom: 20px; line-height: 1.6;">\n        您的淘宝登录状态已过期，需要重新登录才能继续使用插件功能。\n      </div>\n      <div style="background: linear-gradient(135deg, #fff8f6, #ffebe8); border: 1px solid #ffccc7; border-radius: 8px; padding: 16px; margin-bottom: 20px;">\n        <div style="font-size: 14px; font-weight: 600; color: #ff7875; margin-bottom: 12px; display: flex; align-items: center;">\n          <span style="margin-right: 6px;">⚡</span> 快速操作\n        </div>\n        <div style="font-size: 13px; color: #555; line-height: 1.8;">\n          请选择以下操作之一：\n        </div>\n        <ul style="margin: 8px 0 0 0; padding-left: 20px; color: #666; font-size: 13px; line-height: 2; text-align: left;">\n          <li><strong style="color: #ff7875;">前往登录</strong>：打开新窗口进行淘宝登录</li>\n          <li><strong style="color: #ff7875;">继续请求</strong>：尝试重新发送当前请求</li>\n        </ul>\n      </div>\n    </div>\n  ';
  y({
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
    beforeClose: (i, a, o) => {
      if (i === "confirm") {
        window.open(t, "_blank");
      } else if (i === "cancel" && e && s) {
        setTimeout(() => {
          s(e);
        }, 500);
      }
      o();
    },
  })
    .then(() => {})
    .catch((t) => {});
}
function C() {
  if (document.getElementById("cj-login-expired-styles")) {
    return;
  }
  const t = document.createElement("style");
  t.id = "cj-login-expired-styles";
  t.textContent =
    "\n    /* ElementUI MessageBox 自定义样式 - 登录失效主题 */\n    .cj-login-expired-messagebox {\n      border-radius: 12px !important;\n      box-shadow: 0 8px 32px rgba(255, 120, 117, 0.15) !important;\n      border: 1px solid #ffccc7 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__header {\n      background: linear-gradient(135deg, #ff7875, #ff9c9a) !important;\n      color: white !important;\n      padding: 20px 24px 16px 24px !important;\n      border-radius: 12px 12px 0 0 !important;\n      border-bottom: none !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__title {\n      color: white !important;\n      font-weight: 600 !important;\n      font-size: 16px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn {\n      top: 15px !important;\n      right: 20px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn .el-message-box__close {\n      color: rgba(255, 255, 255, 0.8) !important;\n      font-size: 18px !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__headerbtn:hover .el-message-box__close {\n      color: white !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__content {\n      padding: 24px !important;\n      color: #333 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__message {\n      margin: 0 !important;\n      color: #333 !important;\n    }\n\n    .cj-login-expired-messagebox .el-message-box__btns {\n      padding: 16px 24px 24px 24px !important;\n      text-align: center !important;\n    }\n\n    /* 前往登录按钮样式 */\n    .cj-login-expired-messagebox .cj-login-confirm-btn {\n      background: linear-gradient(135deg, #ff7875, #ff9c9a) !important;\n      border: none !important;\n      color: white !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-left: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-login-expired-messagebox .cj-login-confirm-btn:hover {\n      background: linear-gradient(135deg, #ff5c59, #ff8380) !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 6px 16px rgba(255, 120, 117, 0.3) !important;\n    }\n\n    /* 继续请求按钮样式 */\n    .cj-login-expired-messagebox .cj-login-retry-btn {\n      background: #fff8f6 !important;\n      border: 1px solid #ffccc7 !important;\n      color: #ff7875 !important;\n      padding: 10px 24px !important;\n      border-radius: 6px !important;\n      font-weight: 500 !important;\n      margin-right: 12px !important;\n      transition: all 0.3s ease !important;\n    }\n\n    .cj-login-expired-messagebox .cj-login-retry-btn:hover {\n      background: #ffebe8 !important;\n      border-color: #ff7875 !important;\n      transform: translateY(-1px) !important;\n      box-shadow: 0 4px 12px rgba(255, 120, 117, 0.15) !important;\n    }\n\n    /* 警告图标隐藏，我们使用自定义emoji */\n    .cj-login-expired-messagebox .el-message-box__status {\n      display: none !important;\n    }\n  ";
  document.head.appendChild(t);
}
function k(t) {
  let e = 0;
  for (let s = 0; s < t.length; s++) {
    const i = t.charCodeAt(s);
    e = (e << 5) - e + i;
    e |= 0;
  }
  return e.toString();
}
const S = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
function I(t) {
  return (t) => {
    P({
      api: t.api,
      v: t.version,
      data: t.requestData,
      callback: t.callbackFn,
      platform: t.platform,
    });
  };
}
function P(t, e, s, i, a = false, o = "2.7.5", n, l = "taobao") {
  let c;
  let u;
  let p;
  let h;
  let g;
  let m = {};
  let f = false;
  let _ = o;
  let w = "GET";
  let y = false;
  let b = "";
  let v = false;
  let x = {};
  let C = true;
  if (typeof t === "string") {
    c = t;
    u = e;
    p = s;
    h = i;
    g = a;
    _ = o || "2.6.2";
    if (arguments.length >= 8 && arguments[7]) {
      l = arguments[7];
    }
    w = "GET";
    y = false;
    v = false;
    C = true;
  } else {
    c = t.api;
    u = t.v;
    p = t.data;
    h = t.callback || i;
    g = t.isErr || false;
    f = t._isRetry || false;
    _ = t.jsv || "2.6.2";
    if (t.platform) {
      l = t.platform;
    }
    w = (t.method || "GET").toUpperCase();
    y = t.jsonp === true;
    v = t.useFetch === true;
    x = t.customHeaders || {};
    C = t.useCurrentPageCookie !== false;
    m = t.urlParams || {};
  }
  if (!c || !u || !p || !h) {
    if (S && S.error) {
      S.error("请求参数错误");
    }
    return;
  }
  const k = l || "taobao";
  const I =
    k === "1688"
      ? "h5api.m.1688.com"
      : k === "tmall"
        ? "h5api.m.tmall.com"
        : "h5api.m.taobao.com";
  const P =
    k === "1688"
      ? "https://www.1688.com"
      : k === "tmall"
        ? "https://www.tmall.com"
        : "https://www.taobao.com";
  function L(t, e) {
    const s = t.split("_")[0];
    const i = "12574478";
    const a = new Date().getTime() + "";
    const o = JSON.stringify(p);
    let n = s + "&" + a + "&" + i + "&" + o;
    const r = window.CryptoJS.MD5(window.CryptoJS.enc.Utf8.parse(n)).toString();
    const l = encodeURIComponent(o);
    let d = `https://${I}/h5/${c}/${u}/?jsv=${_}&api=${c}&v=${u}&appKey=${i}&t=${a}&sign=${r}&preventFallback=true`;
    let C = null;
    if (y) {
      b = "mtopjsonp" + Date.now() + "_" + Math.floor(Math.random() * 10000);
      d += "&type=jsonp&dataType=jsonp";
      d += `&data=${l}`;
    } else if (w === "POST") {
      C = `data=${l}`;
    } else {
      d += `&data=${l}`;
    }
    Object.keys(m).forEach((t) => {
      if (m[t] !== undefined && m[t] !== null) {
        d += `&${t}=${encodeURIComponent(m[t])}`;
      }
    });
    if (v) {
      D(d, w, C, x, h);
      return;
    }
    const S = window.$ || window.jQuery;
    if (!S) {
      if (typeof h === "function") {
        h({
          state: false,
          msg: "jQuery未加载",
        });
      }
      return;
    }
    let P;
    if (y) {
      T(d, b, h, k, c, u, p, g);
    } else {
      P = {
        url: d,
        type: w,
        dataType: "text",
        xhrFields: {
          withCredentials: true,
        },
        success: function (t) {
          E(t, h, k, c, u, p, g, f);
        },
        error: function (t, e, s) {
          if (typeof h === "function") {
            h({
              state: false,
              msg: "网络请求失败: " + (s || e),
              error: {
                status: t.status,
                statusText: t.statusText,
                responseText: t.responseText,
              },
            });
          }
        },
      };
      if (!y && w === "POST" && C) {
        P.data = C;
        P.contentType = "application/x-www-form-urlencoded; charset=UTF-8";
      }
      S.ajax(P);
    }
  }
  d("_m_h5_tk", P, k, C)
    .then((t) => {
      t ||= "";
      r("x5sec", k)
        .then((e) => {
          if (e) {
            e.length;
          }
          L(t, e);
        })
        .catch(() => {
          L(t);
        });
    })
    .catch((t) => {
      if (typeof h === "function") {
        h({
          state: false,
          msg: "获取Token失败",
          error: t,
        });
      }
    });
}
function D(t, e, i, a, o) {
  Promise.resolve()
    .then(require.bind(require, 9264))
    .then(({ default: s }) => {
      const n = {
        method: e,
        credentials: "include",
      };
      if (a && Object.keys(a).length > 0) {
        n.customHeaders = a;
      }
      if (e === "POST" && i) {
        n.body = i;
        n.headers = {
          "Content-Type": "application/x-www-form-urlencoded",
        };
      }
      s.fetchWithHeaders(t, n)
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
            } catch (s) {
              const i =
                /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(\s*(\{.*\})\s*\)\s*;?\s*$/;
              const a = e.trim().match(i);
              if (a) {
                t = JSON.parse(a[1]);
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
function T(t, e, s, i, a, o, n, r) {
  t += `&callback=${e}`;
  const l = "jsonp_response_" + e;
  let c = false;
  let d = null;
  const u = function (t) {
    if (t.data && t.data.type === l && !c) {
      c = true;
      if (d) {
        clearTimeout(d);
        d = null;
      }
      window.removeEventListener("message", u);
      const e = t.data.data;
      if (e) {
        if (e.ret && e.ret[0]) {
          if (e.ret[0] === "SUCCESS::调用成功") {
            e.state = true;
            s(e);
          } else {
            e.state = false;
            e.msg = e.ret[0];
            s(e);
          }
        } else {
          e.state = false;
          e.msg = "未知错误";
          s(e);
        }
      } else {
        s({
          state: false,
          msg: "JSONP响应为空",
        });
      }
    }
  };
  window.addEventListener("message", u);
  const p = document.createElement("script");
  p.textContent = `\n    (function() {\n      window['${e}'] = function(data) {\n        console.log('页面JSONP回调触发:', data);\n        window.postMessage({\n          type: '${l}',\n          data: data\n        }, '*');\n        setTimeout(function() {\n          delete window['${e}'];\n        }, 100);\n      };\n\n      var script = document.createElement('script');\n      script.type = 'text/javascript';\n      script.async = true;\n      script.src = '${t}';\n      script.id = 'jsonp_script_${e}';\n\n      script.onload = function() {\n        setTimeout(function() {\n          var scriptEl = document.getElementById('jsonp_script_${e}');\n          if (scriptEl && scriptEl.parentNode) {\n            scriptEl.parentNode.removeChild(scriptEl);\n          }\n        }, 500);\n      };\n\n      script.onerror = function() {\n        console.error('JSONP脚本加载失败');\n        window.postMessage({\n          type: '${l}',\n          data: { state: false, msg: 'JSONP脚本加载失败' }\n        }, '*');\n        delete window['${e}'];\n        var scriptEl = document.getElementById('jsonp_script_${e}');\n        if (scriptEl && scriptEl.parentNode) {\n          scriptEl.parentNode.removeChild(scriptEl);\n        }\n      };\n\n      document.head.appendChild(script);\n\n      setTimeout(function() {\n        if (window['${e}']) {\n          console.error('JSONP请求超时');\n          window.postMessage({\n            type: '${l}',\n            data: { state: false, msg: 'JSONP请求超时' }\n          }, '*');\n          delete window['${e}'];\n          var scriptEl = document.getElementById('jsonp_script_${e}');\n          if (scriptEl && scriptEl.parentNode) {\n            scriptEl.parentNode.removeChild(scriptEl);\n          }\n        }\n      }, 10000);\n    })();\n  `;
  document.head.appendChild(p);
  setTimeout(() => {
    if (p.parentNode) {
      p.parentNode.removeChild(p);
    }
  }, 100);
  d = setTimeout(() => {
    if (!c) {
      c = true;
      window.removeEventListener("message", u);
      s({
        state: false,
        msg: "JSONP请求超时",
      });
    }
  }, 11000);
}
function E(t, e, s, i, a, o, n, r) {
  try {
    let u = null;
    const p = /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(\s*(\{.*\})\s*\)\s*;?\s*$/;
    const h = t.trim().match(p);
    if (h) {
      const t = h[1];
      if (t.includes("滑块验证") || t.includes("punish")) {
        $(t, s, i, a, o, e, n);
        return;
      }
      try {
        u = JSON.parse(t);
      } catch (l) {
        const e = t.replace(/使用后不支持/g, '""');
        try {
          u = JSON.parse(e);
        } catch (c) {
          throw l;
        }
      }
    } else {
      try {
        u = JSON.parse(t);
      } catch (d) {
        if (t.includes("?") && t.includes("isSec=1")) {
          A(t, s, i, a, o, e, n);
          return;
        }
        if (
          t.includes("<!DOCTYPE") ||
          t.includes("<html") ||
          t.includes("滑块验证") ||
          t.includes("punish")
        ) {
          M(t, s, i, a, o, e, n);
          return;
        }
        throw d;
      }
    }
    if (!u) {
      throw new Error("无法解析响应数据");
    }
    if (u.ret && u.ret.length && u.ret[0] === "SUCCESS::调用成功") {
      u.state = true;
      e(u);
    } else {
      u.state = false;
      u.msg = u.ret ? u.ret[0] : "调用失败";
      L(u, s, i, a, o, e, n, r);
    }
  } catch (d) {
    if (typeof e === "function") {
      e({
        state: false,
        msg: "解析API响应失败: " + d.message,
        error: d,
      });
    }
  }
}
function L(t, e, s, i, a, o, n, r) {
  if (t.ret && t.ret[0] && t.ret[0].includes("FAIL_SYS_SESSION_EXPIRED")) {
    const t =
      e === "1688"
        ? "https://www.1688.com/winport/memberlogin.html"
        : "https://i.taobao.com/my_itaobao";
    const r = {
      api: s,
      version: i,
      requestData: a,
      callbackFn: o,
      errorCallback: n,
      platform: e,
    };
    x(t, r, I(r));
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
    !r &&
    t.ret &&
    t.ret[0] &&
    (t.ret[0].includes("FAIL_SYS_ILLEGAL_ACCESS") ||
      t.ret[0].includes("FAIL_SYS_TOKEN_EMPTY"))
  ) {
    if (S && S.info) {
      S.info("Token已过期，正在刷新并重试...");
    }
    l(e)
      .then(() => {
        setTimeout(() => {
          P({
            api: s,
            v: i,
            data: a,
            callback: o,
            isErr: n,
            platform: e,
            _isRetry: true,
          });
        }, 500);
      })
      .catch((e) => {
        if (S && S.error) {
          S.error("Token刷新失败，请刷新页面重试");
        }
        o(t);
      });
    return;
  }
  if (n) {
    o(t);
  } else if (t.data && t.data.url) {
    if (
      t.ret &&
      t.ret[0] &&
      (t.ret[0].includes("FAIL_SYS_USER_VALIDATE") ||
        t.ret[0].includes("被挤爆啦"))
    ) {
      if (t.data.url && t.data.url.includes("bixi.alicdn.com")) {
        b(t.data.url);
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
        x(t.data.url, {
          api: s,
          version: i,
          requestData: a,
          callbackFn: o,
          errorCallback: n,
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
      const r = {
        api: s,
        version: i,
        requestData: a,
        callbackFn: o,
        errorCallback: n,
        platform: e,
      };
      c("x5sec", e)
        .then((s) => {
          const i = () => {
            if (r.callbackFn) {
              r.callbackFn({
                state: false,
                msg: "用户取消滑块验证",
                code: "USER_CANCELLED",
              });
            }
          };
          _(t.data.url, r, s, i, I(r), e);
        })
        .catch((s) => {
          const i = () => {
            if (r.callbackFn) {
              r.callbackFn({
                state: false,
                msg: "用户取消滑块验证",
                code: "USER_CANCELLED",
              });
            }
          };
          _(t.data.url, r, null, i, I(r), e);
        });
    } else {
      window.open(t.data.url);
    }
  } else {
    o(t);
  }
}
function $(t, e, s, i, a, o, n) {
  const r =
    t.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    t.match(/src=['"](https:\/\/[^'"]+)['"]/);
  const l =
    e === "1688"
      ? "https://sec.1688.com/query.htm"
      : "https://sec.taobao.com/query.htm";
  const d = r ? r[1] : l;
  const u = {
    api: s,
    version: i,
    requestData: a,
    callbackFn: o,
    errorCallback: n,
    platform: e,
  };
  c("x5sec", e)
    .then((t) => {
      const s = () => {
        if (u.callbackFn) {
          u.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      _(d, u, t, s, I(u), e);
    })
    .catch((t) => {
      const s = () => {
        if (u.callbackFn) {
          u.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      _(d, u, null, s, I(u), e);
    });
}
function A(t, e, s, i, a, o, n) {
  const r = {
    api: s,
    version: i,
    requestData: a,
    callbackFn: o,
    errorCallback: n,
    platform: e,
  };
  c("x5sec", e)
    .then((t) => {
      const s =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = () => {
        if (r.callbackFn) {
          r.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      _(s, r, t, i, I(r), e);
    })
    .catch((t) => {
      const s =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = () => {
        if (r.callbackFn) {
          r.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      _(s, r, null, i, I(r), e);
    });
}
function M(t, e, s, i, a, o, n) {
  const r =
    t.match(/url['"]\s*:\s*['"]([^'"]+)['"]/) ||
    t.match(/action=['"](https:\/\/[^'"]+)['"]/) ||
    t.match(/src=['"](https:\/\/sec\.taobao\.com[^'"]+)['"]/);
  const l = {
    api: s,
    version: i,
    requestData: a,
    callbackFn: o,
    errorCallback: n,
    platform: e,
  };
  c("x5sec", e)
    .then((t) => {
      const s =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = r ? r[1] : s;
      const a = () => {
        if (l.callbackFn) {
          l.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      _(i, l, t, a, I(l), e);
    })
    .catch((t) => {
      const s =
        e === "1688"
          ? "https://sec.1688.com/query.htm"
          : "https://sec.taobao.com/query.htm";
      const i = r ? r[1] : s;
      const a = () => {
        if (l.callbackFn) {
          l.callbackFn({
            state: false,
            msg: "用户取消滑块验证",
            code: "USER_CANCELLED",
          });
        }
      };
      _(i, l, null, a, I(l), e);
    });
}
function O(t) {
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
window.funObj = window.funObj || {};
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
      const s = e.cookie;
      const a = e.removed;
      if (!s || a || !s.value) {
        return;
      }
      i.cookies ||= {};
      i.cookies[s.name] = s.value;
      i.lastUpdate = Date.now();
      if (s.name === "_m_h5_tk") {
        window.cookieToolsTbH5 = s.value;
      }
      if (
        (s.name === "_m_h5_tk" || s.name === "_m_h5_tk_enc") &&
        !a &&
        s.value
      ) {
        if (s.domain.indexOf("tmall.com") > 0) {
          const t = {
            domain: ".taobao.com",
            url: "https://www.taobao.com",
            value: s.value,
            httpOnly: s.httpOnly,
            name: s.name,
            path: s.path,
            sameSite: "unspecified",
          };
          const e = [
            {
              detail: t,
            },
          ];
          const i = k(JSON.stringify(t));
          window._lastSetCookieHash ||= {};
          if (window._lastSetCookieHash[i] !== s.value) {
            window._lastSetCookieHash[i] = s.value;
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
        if (s.domain.indexOf("taobao.com") > -1) {
          const t = {
            domain: ".tmall.com",
            url: "https://www.tmall.com",
            value: s.value,
            httpOnly: s.httpOnly,
            name: s.name,
            path: s.path,
            sameSite: "unspecified",
          };
          const e = k(JSON.stringify(t));
          window._lastSetCookieHash ||= {};
          if (window._lastSetCookieHash[e] !== s.value) {
            window._lastSetCookieHash[e] = s.value;
            window.postMessage(
              {
                type: "setCookies",
                data: {
                  cookieData: [
                    {
                      detail: t,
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
        const t = {
          domain: s.domain,
          url: "https://www" + s.domain,
          value: s.value,
          httpOnly: s.httpOnly,
          name: s.name,
          path: s.path,
          sameSite: "unspecified",
        };
        const e = [
          {
            detail: t,
          },
        ];
        const i = k(JSON.stringify(t));
        window._lastSetCookieHash ||= {};
        if (window._lastSetCookieHash[i] === s.value) {
          return;
        }
        window._lastSetCookieHash[i] = s.value;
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

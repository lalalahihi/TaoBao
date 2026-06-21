require.d(exports, {
  zJ: function () {
    return r;
  },
});
require("./4603.js");
require("./7566.js");
require("./8721.js");
function r(e) {
  if (!e || !e.type) {
    return;
  }
  const t = Date.now() + "" + Math.floor(Math.random() * 99 + 1);
  if (e.fun && typeof e.fun === "function") {
    window.funObj[t] = e.fun;
  }
  const n = {
    type: e.type,
    funId: t,
    data: e.data,
  };
  if (
    typeof chrome !== "undefined" &&
    chrome.runtime &&
    chrome.runtime.sendMessage
  ) {
    chrome.runtime.sendMessage(n, (e) => {
      if (chrome.runtime.lastError) {
        n.result = {
          success: false,
          error:
            chrome.runtime.lastError.message ||
            `Runtime error: ${chrome.runtime.lastError}`,
        };
      } else {
        n.result = e;
      }
      if (n && n.data && n.data.funId && window.funObj[n.data.funId]) {
        window.funObj[n.data.funId](n);
        setTimeout(() => {
          delete window.funObj[n.data.funId];
        }, 500);
      } else if (n.funId && window.funObj[n.funId]) {
        window.funObj[n.funId](n);
        setTimeout(() => {
          delete window.funObj[n.funId];
        }, 500);
      }
    });
  } else if (e.fun) {
    setTimeout(() => {
      e.fun({
        result: {
          error: "不在 Chrome 扩展环境中",
        },
      });
    }, 100);
  }
}
window.funObj = window.funObj || {};

require.d(exports, {
  zJ: function () {
    return i;
  },
});
require("./4603.js");
require("./7566.js");
require("./8721.js");
function i(t) {
  if (!t || !t.type) {
    return;
  }
  const e = Date.now() + "" + Math.floor(Math.random() * 99 + 1);
  if (t.fun && typeof t.fun === "function") {
    window.funObj[e] = t.fun;
  }
  const a = {
    type: t.type,
    funId: e,
    data: t.data,
  };
  if (
    typeof chrome !== "undefined" &&
    chrome.runtime &&
    chrome.runtime.sendMessage
  ) {
    chrome.runtime.sendMessage(a, (t) => {
      if (chrome.runtime.lastError) {
        a.result = {
          success: false,
          error:
            chrome.runtime.lastError.message ||
            `Runtime error: ${chrome.runtime.lastError}`,
        };
      } else {
        a.result = t;
      }
      if (a && a.data && a.data.funId && window.funObj[a.data.funId]) {
        window.funObj[a.data.funId](a);
        setTimeout(() => {
          delete window.funObj[a.data.funId];
        }, 500);
      } else if (a.funId && window.funObj[a.funId]) {
        window.funObj[a.funId](a);
        setTimeout(() => {
          delete window.funObj[a.funId];
        }, 500);
      }
    });
  } else if (t.fun) {
    setTimeout(() => {
      t.fun({
        result: {
          error: "不在 Chrome 扩展环境中",
        },
      });
    }, 100);
  }
}
window.funObj = window.funObj || {};

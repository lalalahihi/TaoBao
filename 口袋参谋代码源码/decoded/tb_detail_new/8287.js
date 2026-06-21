require.d(exports, {
  C: function () {
    return a;
  },
  Zc: function () {
    return o;
  },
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
  const s = {
    type: t.type,
    funId: e,
    data: t.data,
  };
  if (
    typeof chrome !== "undefined" &&
    chrome.runtime &&
    chrome.runtime.sendMessage
  ) {
    chrome.runtime.sendMessage(s, (t) => {
      if (chrome.runtime.lastError) {
        s.result = {
          success: false,
          error:
            chrome.runtime.lastError.message ||
            `Runtime error: ${chrome.runtime.lastError}`,
        };
      } else {
        s.result = t;
      }
      if (s && s.data && s.data.funId && window.funObj[s.data.funId]) {
        window.funObj[s.data.funId](s);
        setTimeout(() => {
          delete window.funObj[s.data.funId];
        }, 500);
      } else if (s.funId && window.funObj[s.funId]) {
        window.funObj[s.funId](s);
        setTimeout(() => {
          delete window.funObj[s.funId];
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
function a(t, e) {
  if (!t) {
    if (e && e.$message) {
      e.$message.warning("没有可复制的内容");
    }
    return;
  }
  const s = document.createElement("textarea");
  s.value = t;
  document.body.appendChild(s);
  s.select();
  try {
    document.execCommand("Copy");
    if (e && e.$message) {
      e.$message({
        message: "复制成功",
        type: "success",
      });
    }
  } catch (i) {
    if (e && e.$message) {
      e.$message.error("复制失败，请手动复制");
    }
  }
  s.remove();
}
function o(t, e, s, i, a = true) {
  for (let l = 0; l < t.length; l++) {
    s.forEach((e) => {
      if (e.indexOf(".") !== -1) {
        const s = e.split(".");
        let i = "";
        if (s.length === 2) {
          i = t[l][s[0]] && t[l][s[0]][s[1]] ? t[l][s[0]][s[1]] : "";
        } else if (s.length === 3) {
          i =
            t[l][s[0]] && t[l][s[0]][s[1]] && t[l][s[0]][s[1]][s[2]]
              ? t[l][s[0]][s[1]][s[2]]
              : "";
        } else if (s.length === 4) {
          i =
            t[l][s[0]] &&
            t[l][s[0]][s[1]] &&
            t[l][s[0]][s[1]][s[2]] &&
            t[l][s[0]][s[1]][s[2]][s[3]]
              ? t[l][s[0]][s[1]][s[2]][s[3]]
              : "";
        }
        t[l][e] = i;
      } else {
        t[l][e] ||= "";
      }
    });
  }
  let o = e.join("\t") + "\n";
  t.forEach((t) => {
    const e = s.map((e) => {
      const s = t[e];
      if (typeof s === "number" || /^\d+$/.test(s)) {
        return "\t" + s;
      } else {
        return s || "";
      }
    });
    o += e.join("\t") + "\n";
  });
  let n = i;
  if (a) {
    const t = new Date();
    const e = `${t.getFullYear()}-${(t.getMonth() + 1).toString().padStart(2, "0")}-${t.getDate().toString().padStart(2, "0")}`;
    n += "_" + e;
  }
  n += ".xls";
  const r = new Blob(["﻿" + o], {
    type: "application/vnd.ms-excel;charset=utf-8",
  });
  if (window.saveAs) {
    window.saveAs(r, n);
  } else {
    const t = URL.createObjectURL(r);
    const e = document.createElement("a");
    e.href = t;
    e.download = n;
    e.click();
    URL.revokeObjectURL(t);
  }
}
window.funObj = window.funObj || {};

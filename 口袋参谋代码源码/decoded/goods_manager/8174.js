require.d(exports, {
  gT: function () {
    return c;
  },
});
require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
let r = false;
let i = null;
let s = {
  timestamp: 0,
  result: false,
};
let a = new Set();
async function o(e = false) {
  const t = Date.now();
  if (!e && t - s.timestamp < 5000 && s.result) {
    return s.result;
  } else {
    return new Promise((e) => {
      const n = `pdd_check_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
      a.add(n);
      const r = document.createElement("script");
      r.textContent = `\n      (function() {\n        try {\n          const result = {\n            hasFunction: typeof window.getAntiContent === 'function',\n            hasFlag: window.__PDD_ANTICONTENT_INJECTED__ === true,\n            injectTime: window.__PDD_INJECT_TIME__ || null\n          }\n          localStorage.setItem('${n}', JSON.stringify(result))\n        } catch (error) {\n          localStorage.setItem('${n}', JSON.stringify({\n            hasFunction: false,\n            hasFlag: false,\n            error: error.message\n          }))\n        }\n      })()\n    `;
      document.body.appendChild(r);
      document.body.removeChild(r);
      setTimeout(() => {
        try {
          const r = localStorage.getItem(n);
          localStorage.removeItem(n);
          a.delete(n);
          if (r) {
            const n = JSON.parse(r);
            const i = n.hasFunction && n.hasFlag;
            s = {
              timestamp: t,
              result: i,
            };
            e(i);
          } else {
            s = {
              timestamp: t,
              result: false,
            };
            e(false);
          }
        } catch (r) {
          localStorage.removeItem(n);
          a.delete(n);
          s = {
            timestamp: t,
            result: false,
          };
          e(false);
        }
      }, 30);
    });
  }
}
async function l() {
  if (r && i) {
    return i;
  } else if (await o()) {
    return Promise.resolve(true);
  } else {
    i = new Promise(async (e) => {
      r = true;
      const t = `pdd_injection_result_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
      a.add(t);
      const n = `\n      (function() {\n        try {\n          // 避免重复注入\n          if (window.__PDD_ANTICONTENT_INJECTED__) {\n            localStorage.setItem('${t}', JSON.stringify({\n              success: true,\n              message: 'already_injected'\n            }))\n            return\n          }\n           \n          \n          // 等待webpackJsonp加载的函数\n          function waitForWebpack(callback, maxRetries = 100) {\n            let retries = 0\n            \n            function check() {\n              if (window.webpackJsonp && window.webpackJsonp.length > 0) {\n                callback()\n                return\n              }\n              \n              retries++\n              if (retries >= maxRetries) {\n                throw new Error('webpackJsonp加载超时')\n              }\n              \n              setTimeout(check, 50)\n            }\n            \n            check()\n          }\n          \n          // 主要破解逻辑\n          function initPDDAntiContent() {\n            // 从webpackJsonp中查找require函数\n            function findWebpackRequire() {\n              if (window.webpackJsonp && window.webpackJsonp.length > 0) {\n                for (let i = 0; i < window.webpackJsonp.length; i++) {\n                  let chunk = window.webpackJsonp[i]\n                  if (chunk && chunk.length >= 4 && typeof chunk[3] === 'function') {\n                    return chunk[3]\n                  }\n                }\n              }\n              return null\n            }\n            \n            // 获取webpack的require函数\n            let webpackRequire = findWebpackRequire()\n            \n            // 如果找不到，尝试其他方式\n            if (!webpackRequire) {\n              if (typeof __webpack_require__ !== 'undefined') {\n                webpackRequire = __webpack_require__\n              } else {\n                // 创建模拟require函数\n                webpackRequire = function(moduleId) { \n                  \n                  if (moduleId === 'fbeZ') {\n                    if (window.webpackJsonp) {\n                      for (let i = 0; i < window.webpackJsonp.length; i++) {\n                        let chunk = window.webpackJsonp[i]\n                        if (chunk && chunk[1] && chunk[1]['fbeZ']) { \n                          \n                          let module = { exports: {} }\n                          let exports = {}\n                          let require = function() { return {} }\n                          \n                          chunk[1]['fbeZ'](module, exports, require)\n                          \n                          return module.exports.default || module.exports\n                        }\n                      }\n                    }\n                  }\n                  \n                  console.warn('⚠️ 模块未找到:', moduleId)\n                  return {}\n                }\n              }\n            }\n            \n            // 设置window.sj\n            window.sj = webpackRequire \n            \n            // Anti-Content生成函数\n            function getAntiContent() {\n              try {\n                var anti = window.sj('fbeZ') \n                if (typeof anti !== 'function') {\n                  throw new Error('sj("fbeZ")没有返回构造函数')\n                }\n                \n                var res = new anti() \n                \n                var tm = new Date().getTime()\n                res.updateServerTime(tm) \n                \n                const result = res.messagePack() \n                return result\n              } catch (error) {\n                console.error('❌ getAntiContent失败:', error)\n                return null\n              }\n            }\n            \n            // 暴露到全局\n            window.getAntiContent = getAntiContent\n            window.__PDD_ANTICONTENT_INJECTED__ = true\n            window.__PDD_INJECT_TIME__ = Date.now() \n            \n            // 保存成功结果\n            localStorage.setItem('${t}', JSON.stringify({\n              success: true,\n              message: 'injection_complete'\n            }))\n          }\n          \n          // 等待依赖后初始化\n          waitForWebpack(initPDDAntiContent)\n          \n        } catch (error) {\n          console.error('[PDD] 注入过程发生错误:', error)\n          localStorage.setItem('${t}', JSON.stringify({\n            success: false,\n            error: error.message\n          }))\n        }\n      })()\n    `;
      const o = document.createElement("script");
      o.textContent = n;
      document.body.appendChild(o);
      document.body.removeChild(o);
      let l = 0;
      const c = 200;
      const u = () => {
        try {
          const n = localStorage.getItem(t);
          if (n) {
            const o = JSON.parse(n);
            localStorage.removeItem(t);
            a.delete(t);
            if (o.success) {
              s = {
                timestamp: Date.now(),
                result: true,
              };
              r = false;
              i = null;
              e(true);
            } else {
              r = false;
              i = null;
              e(false);
            }
            return;
          }
          l++;
          if (l >= c) {
            localStorage.removeItem(t);
            a.delete(t);
            r = false;
            i = null;
            e(false);
            return;
          }
          setTimeout(u, 50);
        } catch (n) {
          localStorage.removeItem(t);
          a.delete(t);
          r = false;
          i = null;
          e(false);
        }
      };
      setTimeout(u, 100);
    });
    return i;
  }
}
async function c(e = {}) {
  const { timeout: t = 10000, forceRefresh: n = false } = e;
  try {
    if (n) {
      window.__PDD_ANTICONTENT_INJECTED__ = false;
      window.getAntiContent = undefined;
    }
    if (!(await o())) {
      const e = await l();
      if (!e) {
        throw new Error("破解代码注入失败");
      }
    }
    return new Promise((e, n) => {
      const r = setTimeout(() => {
        n(new Error("获取Anti-Content超时"));
      }, t);
      const i = `pdd_anticontent_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
      a.add(i);
      const s = document.createElement("script");
      s.textContent = `\n        (function() {\n          try {\n            if (typeof window.getAntiContent === 'function') {\n              const result = window.getAntiContent()\n              localStorage.setItem('${i}', JSON.stringify({\n                success: true,\n                data: result\n              }))\n            } else {\n              localStorage.setItem('${i}', JSON.stringify({\n                success: false,\n                error: 'getAntiContent函数不存在'\n              }))\n            }\n          } catch (error) {\n            localStorage.setItem('${i}', JSON.stringify({\n              success: false,\n              error: error.message\n            }))\n          }\n        })()\n      `;
      document.body.appendChild(s);
      document.body.removeChild(s);
      let o = 0;
      const l = 40;
      const c = () => {
        try {
          const t = localStorage.getItem(i);
          if (t) {
            const s = JSON.parse(t);
            localStorage.removeItem(i);
            a.delete(i);
            clearTimeout(r);
            if (s.success && s.data) {
              const t = s.data;
              if (typeof t === "string" && t.length > 0) {
                e(t);
              } else {
                n(new Error("Anti-Content生成失败或为空"));
              }
            } else {
              n(new Error(s.error || "生成失败"));
            }
            return;
          }
          o++;
          if (o >= l) {
            localStorage.removeItem(i);
            a.delete(i);
            clearTimeout(r);
            n(new Error("获取结果超时"));
            return;
          }
          setTimeout(c, 50);
        } catch (t) {
          localStorage.removeItem(i);
          a.delete(i);
          clearTimeout(r);
          n(new Error(`检查结果时发生错误: ${t.message}`));
        }
      };
      setTimeout(c, 100);
    });
  } catch (r) {
    throw new Error(`获取PDD Anti-Content失败: ${r.message}`);
  }
}

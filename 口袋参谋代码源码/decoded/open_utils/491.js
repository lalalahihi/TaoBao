require.d(exports, {
  $P: function () {
    return g;
  },
  Hw: function () {
    return f;
  },
  Vg: function () {
    return m;
  },
});
var o = require("./6806.js");
const i = window.ELEMENT
  ? window.ELEMENT.Message
  : window.ElementUI
    ? window.ElementUI.Message
    : null;
const a = window.ELEMENT
  ? window.ELEMENT.MessageBox
  : window.ElementUI
    ? window.ElementUI.MessageBox
    : null;
async function r() {
  try {
    const t = await (0, o.getUserToken)();
    return t || "";
  } catch (t) {
    return "";
  }
}
function s() {
  return (
    window.localStorage.getItem("cj-tools-plugin-token") ||
    (window.AppConfig && window.AppConfig.toolsPluginToken) ||
    ""
  );
}
function c() {
  if (window.vm_new && window.vm_new.$loading) {
    return window.vm_new.$loading({
      background: "rgba(0,0,0,0.1)",
    });
  } else {
    return null;
  }
}
function d(t) {
  if (i && i.error) {
    i.error(t || "服务器开小差了,请稍候再查！");
  } else {
    alert(t || "服务器开小差了,请稍候再查！");
  }
}
function l() {
  if (!window._isLoginInProgress && !window._isLoginDialogOpen) {
    if (window._tokenCache) {
      if (window._tokenCache.expires === 0) {
        setTimeout(() => {
          if (!window._tokenCache || !window._tokenCache.token) {
            p();
          }
        }, 500);
        return;
      }
      if (window._tokenCache.token) {
        return;
      }
    }
    p();
  }
}
function p() {
  try {
    Promise.resolve()
      .then(require.bind(require, 6806))
      .then((e) => {
        const { showApiLoginDialog: n } = e;
        if (n) {
          n("登录已失效，请重新登录");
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
    if (a && a.alert) {
      a.alert("登录已失效，请重新登录", "提示", {
        type: "warning",
        confirmButtonText: "确定",
      });
    } else {
      alert("登录已失效，请重新登录");
    }
  }
}
function u(t) {
  if (window.vm_new && window.vm_new.openBlock) {
    window.vm_new.openBlock(t);
  } else if (a && a.alert) {
    a.alert("请完成滑块验证", "提示", {
      type: "warning",
    });
  } else {
    alert("请完成滑块验证");
  }
}
function g(t, e = {}, o, i = false, a, p = {}) {
  let g = "";
  if (!i) {
    g = c();
  }
  r()
    .then((r) => {
      p["tools-plugin-token"] = s();
      p["user-token"] = r;
      let c =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let f = t.indexOf("http") !== -1 ? t : c + t;
      $.ajax({
        type: "post",
        dataType: "json",
        data: e,
        url: f,
        headers: p,
        success: function (e) {
          if (!i && g) {
            g.close();
          }
          if (e.code === 102 || e.code === 101) {
            if (t.includes("/plugin/api/feature/track")) {
              if (o) {
                o(e);
              }
              return;
            } else {
              l();
              return;
            }
          }
          if (e.code !== 55555) {
            if (o) {
              o(e);
            }
          } else {
            u(e.data);
          }
        },
        error: function (t) {
          const r =
            t &&
            (t.statusText === "error" ||
              t.status === 0 ||
              (t.responseText &&
                t.responseText.includes("Content Security Policy")));
          if (r) {
            Promise.resolve()
              .then(require.bind(require, 9264))
              .then((t) => {
                const n = t.default;
                n.get(f, e, {
                  method: "POST",
                  headers: p,
                  body: e,
                })
                  .then((t) => {
                    if (!i && g) {
                      g.close();
                    }
                    let e = null;
                    if (t && t.success && t.data) {
                      e = t.data;
                    } else if (t) {
                      e = t;
                    }
                    if (e) {
                      if (e.code === 102 || e.code === 101) {
                        l();
                        return;
                      }
                      if (e.code === 55555) {
                        u(e.data);
                        return;
                      }
                      if (o) {
                        o(e);
                      }
                    } else if (typeof a === "function") {
                      a(new Error("PluginAPI返回数据为空"));
                    } else {
                      d("请求失败");
                    }
                  })
                  .catch((t) => {
                    if (!i && g) {
                      g.close();
                    }
                    if (typeof a === "function") {
                      a(t);
                    } else {
                      d("请求失败");
                    }
                  });
              })
              .catch((e) => {
                if (!i && g) {
                  g.close();
                }
                if (typeof a === "function") {
                  a(t);
                } else {
                  d(t && t.statusText);
                }
              });
          } else {
            if (!i && g) {
              g.close();
            }
            if (typeof a === "function") {
              a(t);
            } else {
              d(t && t.statusText);
            }
          }
        },
      });
    })
    .catch((t) => {
      if (!i && g) {
        g.close();
      }
      if (typeof a === "function") {
        a(t);
      } else {
        d("获取登录信息失败");
      }
    });
}
function f(t, e = {}, o, i = false, a, p = {}) {
  let g = "";
  if (!i) {
    g = c();
  }
  r()
    .then((r) => {
      p["tools-plugin-token"] = s();
      p["user-token"] = r;
      p["Content-Type"] = "application/json";
      let c =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let f = t.indexOf("http") !== -1 ? t : c + t;
      $.ajax({
        type: "post",
        dataType: "json",
        contentType: "application/json",
        data: JSON.stringify(e),
        url: f,
        headers: p,
        success: function (e) {
          if (!i && g) {
            g.close();
          }
          if (e.code === 102 || e.code === 101) {
            if (t.includes("/plugin/api/feature/track")) {
              if (o) {
                o(e);
              }
              return;
            } else {
              l();
              return;
            }
          }
          if (e.code !== 55555) {
            if (o) {
              o(e);
            }
          } else {
            u(e.data);
          }
        },
        error: function (t) {
          const r =
            t &&
            (t.statusText === "error" ||
              t.status === 0 ||
              (t.responseText &&
                t.responseText.includes("Content Security Policy")));
          if (r) {
            Promise.resolve()
              .then(require.bind(require, 9264))
              .then((t) => {
                const n = t.default;
                n.post(f, e, {
                  headers: p,
                })
                  .then((t) => {
                    if (!i && g) {
                      g.close();
                    }
                    let e = null;
                    if (t && t.success && t.data) {
                      e = t.data;
                    } else if (t) {
                      e = t;
                    }
                    if (e) {
                      if (e.code === 102 || e.code === 101) {
                        l();
                        return;
                      }
                      if (e.code === 55555) {
                        u(e.data);
                        return;
                      }
                      if (o) {
                        o(e);
                      }
                    } else if (typeof a === "function") {
                      a(new Error("PluginAPI返回数据为空"));
                    } else {
                      d("请求失败");
                    }
                  })
                  .catch((t) => {
                    if (!i && g) {
                      g.close();
                    }
                    if (typeof a === "function") {
                      a(t);
                    } else {
                      d("请求失败");
                    }
                  });
              })
              .catch((e) => {
                if (!i && g) {
                  g.close();
                }
                if (typeof a === "function") {
                  a(t);
                } else {
                  d(t && t.statusText);
                }
              });
          } else {
            if (!i && g) {
              g.close();
            }
            if (typeof a === "function") {
              a(t);
            } else {
              d(t && t.statusText);
            }
          }
        },
      });
    })
    .catch((t) => {
      if (!i && g) {
        g.close();
      }
      if (typeof a === "function") {
        a(t);
      } else {
        d("获取登录信息失败");
      }
    });
}
function m(t, e = {}, o, i = false, a, p = {}) {
  let g = "";
  if (!i) {
    g = c();
  }
  r()
    .then((r) => {
      p["tools-plugin-token"] = s();
      p["user-token"] = r;
      let c =
        (window.AppConfig && window.AppConfig.apiHost) ||
        "https://safe.koudai89.com";
      let f = t.indexOf("http") !== -1 ? t : c + t;
      $.ajax({
        type: "get",
        dataType: "json",
        data: e,
        url: f,
        headers: p,
        success: function (t) {
          if (!i && g) {
            g.close();
          }
          if (t.code !== 102 && t.code !== 101) {
            if (t.code !== 55555) {
              if (o) {
                o(t);
              }
            } else {
              u(t.data);
            }
          } else {
            l();
          }
        },
        error: function (t) {
          const r =
            t &&
            (t.statusText === "error" ||
              t.status === 0 ||
              (t.responseText &&
                t.responseText.includes("Content Security Policy")));
          if (r) {
            Promise.resolve()
              .then(require.bind(require, 9264))
              .then((t) => {
                const n = t.default;
                let r = f;
                if (e && Object.keys(e).length > 0) {
                  const t = $.param(e);
                  r += (r.includes("?") ? "&" : "?") + t;
                }
                n.get(
                  r,
                  {},
                  {
                    headers: p,
                  },
                )
                  .then((t) => {
                    if (!i && g) {
                      g.close();
                    }
                    let e = null;
                    if (t && t.success && t.data) {
                      e = t.data;
                    } else if (t) {
                      e = t;
                    }
                    if (e) {
                      if (e.code === 102 || e.code === 101) {
                        l();
                        return;
                      }
                      if (e.code === 55555) {
                        u(e.data);
                        return;
                      }
                      if (o) {
                        o(e);
                      }
                    } else if (typeof a === "function") {
                      a(new Error("PluginAPI返回数据为空"));
                    } else {
                      d("请求失败");
                    }
                  })
                  .catch((t) => {
                    if (!i && g) {
                      g.close();
                    }
                    if (typeof a === "function") {
                      a(t);
                    } else {
                      d("请求失败");
                    }
                  });
              })
              .catch((e) => {
                if (!i && g) {
                  g.close();
                }
                if (typeof a === "function") {
                  a(t);
                } else {
                  d(t && t.statusText);
                }
              });
          } else {
            if (!i && g) {
              g.close();
            }
            if (typeof a === "function") {
              a(t);
            } else {
              d(t && t.statusText);
            }
          }
        },
      });
    })
    .catch((t) => {
      if (!i && g) {
        g.close();
      }
      if (typeof a === "function") {
        a(t);
      } else {
        d("获取登录信息失败");
      }
    });
}

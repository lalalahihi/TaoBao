exports.__esModule = true;
exports.isInContainer =
  exports.getScrollContainer =
  exports.isScroll =
  exports.getStyle =
  exports.once =
  exports.off =
  exports.on =
    undefined;
var r =
  typeof Symbol === "function" && typeof Symbol.iterator === "symbol"
    ? function (e) {
        return typeof e;
      }
    : function (e) {
        if (
          e &&
          typeof Symbol === "function" &&
          e.constructor === Symbol &&
          e !== Symbol.prototype
        ) {
          return "symbol";
        } else {
          return typeof e;
        }
      };
exports.hasClass = m;
exports.addClass = g;
exports.removeClass = y;
exports.setStyle = w;
var i = require("./4932.js");
var s = a(i);
function a(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e,
    };
  }
}
var o = s.default.prototype.$isServer;
var l = /([\:\-\_]+(.))/g;
var c = /^moz([A-Z])/;
var u = o ? 0 : Number(document.documentMode);
function d(e) {
  return (e || "").replace(/^[\s\uFEFF]+|[\s\uFEFF]+$/g, "");
}
function p(e) {
  return e
    .replace(l, function (e, t, n, r) {
      if (r) {
        return n.toUpperCase();
      } else {
        return n;
      }
    })
    .replace(c, "Moz$1");
}
var h = (exports.on = (function () {
  if (!o && document.addEventListener) {
    return function (e, t, n) {
      if (e && t && n) {
        e.addEventListener(t, n, false);
      }
    };
  } else {
    return function (e, t, n) {
      if (e && t && n) {
        e.attachEvent("on" + t, n);
      }
    };
  }
})());
var f = (exports.off = (function () {
  if (!o && document.removeEventListener) {
    return function (e, t, n) {
      if (e && t) {
        e.removeEventListener(t, n, false);
      }
    };
  } else {
    return function (e, t, n) {
      if (e && t) {
        e.detachEvent("on" + t, n);
      }
    };
  }
})());
exports.once = function (e, t, n) {
  var r = function r() {
    if (n) {
      n.apply(this, arguments);
    }
    f(e, t, r);
  };
  h(e, t, r);
};
function m(e, t) {
  if (!e || !t) {
    return false;
  }
  if (t.indexOf(" ") !== -1) {
    throw new Error("className should not contain space.");
  }
  if (e.classList) {
    return e.classList.contains(t);
  } else {
    return (" " + e.className + " ").indexOf(" " + t + " ") > -1;
  }
}
function g(e, t) {
  if (e) {
    var n = e.className;
    var r = (t || "").split(" ");
    for (var i = 0, s = r.length; i < s; i++) {
      var a = r[i];
      if (a) {
        if (e.classList) {
          e.classList.add(a);
        } else if (!m(e, a)) {
          n += " " + a;
        }
      }
    }
    if (!e.classList) {
      e.setAttribute("class", n);
    }
  }
}
function y(e, t) {
  if (e && t) {
    var n = t.split(" ");
    var r = " " + e.className + " ";
    for (var i = 0, s = n.length; i < s; i++) {
      var a = n[i];
      if (a) {
        if (e.classList) {
          e.classList.remove(a);
        } else if (m(e, a)) {
          r = r.replace(" " + a + " ", " ");
        }
      }
    }
    if (!e.classList) {
      e.setAttribute("class", d(r));
    }
  }
}
var _ = (exports.getStyle =
  u < 9
    ? function (e, t) {
        if (!o) {
          if (!e || !t) {
            return null;
          }
          t = p(t);
          if (t === "float") {
            t = "styleFloat";
          }
          try {
            switch (t) {
              case "opacity":
                try {
                  return e.filters.item("alpha").opacity / 100;
                } catch (n) {
                  return 1;
                }
              default:
                if (e.style[t] || e.currentStyle) {
                  return e.currentStyle[t];
                } else {
                  return null;
                }
            }
          } catch (n) {
            return e.style[t];
          }
        }
      }
    : function (e, t) {
        if (!o) {
          if (!e || !t) {
            return null;
          }
          t = p(t);
          if (t === "float") {
            t = "cssFloat";
          }
          try {
            var n = document.defaultView.getComputedStyle(e, "");
            if (e.style[t] || n) {
              return n[t];
            } else {
              return null;
            }
          } catch (r) {
            return e.style[t];
          }
        }
      });
function w(e, t, n) {
  if (e && t) {
    if ((typeof t === "undefined" ? "undefined" : r(t)) === "object") {
      for (var i in t) {
        if (t.hasOwnProperty(i)) {
          w(e, i, t[i]);
        }
      }
    } else {
      t = p(t);
      if (t === "opacity" && u < 9) {
        e.style.filter = isNaN(n) ? "" : "alpha(opacity=" + n * 100 + ")";
      } else {
        e.style[t] = n;
      }
    }
  }
}
var b = (exports.isScroll = function (e, t) {
  if (!o) {
    var n = t !== null && t !== undefined;
    var r = _(e, n ? (t ? "overflow-y" : "overflow-x") : "overflow");
    return r.match(/(scroll|auto|overlay)/);
  }
});
exports.getScrollContainer = function (e, t) {
  if (!o) {
    var n = e;
    while (n) {
      if ([window, document, document.documentElement].includes(n)) {
        return window;
      }
      if (b(n, t)) {
        return n;
      }
      n = n.parentNode;
    }
    return n;
  }
};
exports.isInContainer = function (e, t) {
  if (o || !e || !t) {
    return false;
  }
  var n = e.getBoundingClientRect();
  var r = undefined;
  r = [window, document, document.documentElement, null, undefined].includes(t)
    ? {
        top: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
        left: 0,
      }
    : t.getBoundingClientRect();
  return (
    n.top < r.bottom && n.bottom > r.top && n.right > r.left && n.left < r.right
  );
};

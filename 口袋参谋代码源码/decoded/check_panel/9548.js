function i(t, e) {
  var a = [];
  var i = {};
  for (var n = 0; n < e.length; n++) {
    var o = e[n];
    var r = o[0];
    var s = o[1];
    var c = o[2];
    var d = o[3];
    var l = {
      id: t + ":" + n,
      css: s,
      media: c,
      sourceMap: d,
    };
    if (i[r]) {
      i[r].parts.push(l);
    } else {
      a.push(
        (i[r] = {
          id: r,
          parts: [l],
        }),
      );
    }
  }
  return a;
}
require.d(exports, {
  A: function () {
    return g;
  },
});
var n = typeof document !== "undefined";
if (typeof DEBUG !== "undefined" && DEBUG && !n) {
  throw new Error(
    "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
  );
}
var o = {};
var r = n && (document.head || document.getElementsByTagName("head")[0]);
var s = null;
var c = 0;
var d = false;
function l() {}
var p = null;
var u = "data-vue-ssr-id";
var m =
  typeof navigator !== "undefined" &&
  /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
function g(t, e, a, n) {
  d = a;
  p = n || {};
  var r = i(t, e);
  f(r);
  return function (e) {
    var a = [];
    for (var n = 0; n < r.length; n++) {
      var s = r[n];
      var c = o[s.id];
      c.refs--;
      a.push(c);
    }
    if (e) {
      r = i(t, e);
      f(r);
    } else {
      r = [];
    }
    for (n = 0; n < a.length; n++) {
      c = a[n];
      if (c.refs === 0) {
        for (var d = 0; d < c.parts.length; d++) {
          c.parts[d]();
        }
        delete o[c.id];
      }
    }
  };
}
function f(t) {
  for (var e = 0; e < t.length; e++) {
    var a = t[e];
    var i = o[a.id];
    if (i) {
      i.refs++;
      for (var n = 0; n < i.parts.length; n++) {
        i.parts[n](a.parts[n]);
      }
      for (; n < a.parts.length; n++) {
        i.parts.push(b(a.parts[n]));
      }
      if (i.parts.length > a.parts.length) {
        i.parts.length = a.parts.length;
      }
    } else {
      var r = [];
      for (n = 0; n < a.parts.length; n++) {
        r.push(b(a.parts[n]));
      }
      o[a.id] = {
        id: a.id,
        refs: 1,
        parts: r,
      };
    }
  }
}
function h() {
  var t = document.createElement("style");
  t.type = "text/css";
  r.appendChild(t);
  return t;
}
function b(t) {
  var e;
  var a;
  var i = document.querySelector("style[" + u + '~="' + t.id + '"]');
  if (i) {
    if (d) {
      return l;
    }
    i.parentNode.removeChild(i);
  }
  if (m) {
    var n = c++;
    i = s ||= h();
    e = v.bind(null, i, n, false);
    a = v.bind(null, i, n, true);
  } else {
    i = h();
    e = y.bind(null, i);
    a = function () {
      i.parentNode.removeChild(i);
    };
  }
  e(t);
  return function (i) {
    if (i) {
      if (
        i.css === t.css &&
        i.media === t.media &&
        i.sourceMap === t.sourceMap
      ) {
        return;
      }
      e((t = i));
    } else {
      a();
    }
  };
}
var x = (function () {
  var t = [];
  return function (e, a) {
    t[e] = a;
    return t.filter(Boolean).join("\n");
  };
})();
function v(t, e, a, i) {
  var n = a ? "" : i.css;
  if (t.styleSheet) {
    t.styleSheet.cssText = x(e, n);
  } else {
    var o = document.createTextNode(n);
    var r = t.childNodes;
    if (r[e]) {
      t.removeChild(r[e]);
    }
    if (r.length) {
      t.insertBefore(o, r[e]);
    } else {
      t.appendChild(o);
    }
  }
}
function y(t, e) {
  var a = e.css;
  var i = e.media;
  var n = e.sourceMap;
  if (i) {
    t.setAttribute("media", i);
  }
  if (p.ssrId) {
    t.setAttribute(u, e.id);
  }
  if (n) {
    a += "\n/*# sourceURL=" + n.sources[0] + " */";
    a +=
      "\n/*# sourceMappingURL=data:application/json;base64," +
      btoa(unescape(encodeURIComponent(JSON.stringify(n)))) +
      " */";
  }
  if (t.styleSheet) {
    t.styleSheet.cssText = a;
  } else {
    while (t.firstChild) {
      t.removeChild(t.firstChild);
    }
    t.appendChild(document.createTextNode(a));
  }
}

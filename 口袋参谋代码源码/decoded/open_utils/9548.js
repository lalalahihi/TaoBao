function o(t, e) {
  var n = [];
  var o = {};
  for (var i = 0; i < e.length; i++) {
    var a = e[i];
    var r = a[0];
    var s = a[1];
    var c = a[2];
    var d = a[3];
    var l = {
      id: t + ":" + i,
      css: s,
      media: c,
      sourceMap: d,
    };
    if (o[r]) {
      o[r].parts.push(l);
    } else {
      n.push(
        (o[r] = {
          id: r,
          parts: [l],
        }),
      );
    }
  }
  return n;
}
require.d(exports, {
  A: function () {
    return f;
  },
});
var i = typeof document !== "undefined";
if (typeof DEBUG !== "undefined" && DEBUG && !i) {
  throw new Error(
    "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
  );
}
var a = {};
var r = i && (document.head || document.getElementsByTagName("head")[0]);
var s = null;
var c = 0;
var d = false;
function l() {}
var p = null;
var u = "data-vue-ssr-id";
var g =
  typeof navigator !== "undefined" &&
  /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
function f(t, e, n, i) {
  d = n;
  p = i || {};
  var r = o(t, e);
  m(r);
  return function (e) {
    var n = [];
    for (var i = 0; i < r.length; i++) {
      var s = r[i];
      var c = a[s.id];
      c.refs--;
      n.push(c);
    }
    if (e) {
      r = o(t, e);
      m(r);
    } else {
      r = [];
    }
    for (i = 0; i < n.length; i++) {
      c = n[i];
      if (c.refs === 0) {
        for (var d = 0; d < c.parts.length; d++) {
          c.parts[d]();
        }
        delete a[c.id];
      }
    }
  };
}
function m(t) {
  for (var e = 0; e < t.length; e++) {
    var n = t[e];
    var o = a[n.id];
    if (o) {
      o.refs++;
      for (var i = 0; i < o.parts.length; i++) {
        o.parts[i](n.parts[i]);
      }
      for (; i < n.parts.length; i++) {
        o.parts.push(w(n.parts[i]));
      }
      if (o.parts.length > n.parts.length) {
        o.parts.length = n.parts.length;
      }
    } else {
      var r = [];
      for (i = 0; i < n.parts.length; i++) {
        r.push(w(n.parts[i]));
      }
      a[n.id] = {
        id: n.id,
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
function w(t) {
  var e;
  var n;
  var o = document.querySelector("style[" + u + '~="' + t.id + '"]');
  if (o) {
    if (d) {
      return l;
    }
    o.parentNode.removeChild(o);
  }
  if (g) {
    var i = c++;
    o = s ||= h();
    e = y.bind(null, o, i, false);
    n = y.bind(null, o, i, true);
  } else {
    o = h();
    e = v.bind(null, o);
    n = function () {
      o.parentNode.removeChild(o);
    };
  }
  e(t);
  return function (o) {
    if (o) {
      if (
        o.css === t.css &&
        o.media === t.media &&
        o.sourceMap === t.sourceMap
      ) {
        return;
      }
      e((t = o));
    } else {
      n();
    }
  };
}
var b = (function () {
  var t = [];
  return function (e, n) {
    t[e] = n;
    return t.filter(Boolean).join("\n");
  };
})();
function y(t, e, n, o) {
  var i = n ? "" : o.css;
  if (t.styleSheet) {
    t.styleSheet.cssText = b(e, i);
  } else {
    var a = document.createTextNode(i);
    var r = t.childNodes;
    if (r[e]) {
      t.removeChild(r[e]);
    }
    if (r.length) {
      t.insertBefore(a, r[e]);
    } else {
      t.appendChild(a);
    }
  }
}
function v(t, e) {
  var n = e.css;
  var o = e.media;
  var i = e.sourceMap;
  if (o) {
    t.setAttribute("media", o);
  }
  if (p.ssrId) {
    t.setAttribute(u, e.id);
  }
  if (i) {
    n += "\n/*# sourceURL=" + i.sources[0] + " */";
    n +=
      "\n/*# sourceMappingURL=data:application/json;base64," +
      btoa(unescape(encodeURIComponent(JSON.stringify(i)))) +
      " */";
  }
  if (t.styleSheet) {
    t.styleSheet.cssText = n;
  } else {
    while (t.firstChild) {
      t.removeChild(t.firstChild);
    }
    t.appendChild(document.createTextNode(n));
  }
}

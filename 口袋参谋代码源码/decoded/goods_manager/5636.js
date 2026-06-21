var r = require("./4576.js");
var i = require("./9504.js");
var s = require("./6706.js");
var a = require("./7696.js");
var o = require("./5169.js");
var l = require("./7394.js");
var c = require("./4483.js");
var u = require("./1548.js");
var d = r.structuredClone;
var p = r.ArrayBuffer;
var h = r.DataView;
var f = Math.min;
var m = p.prototype;
var g = h.prototype;
var y = i(m.slice);
var _ = s(m, "resizable", "get");
var w = s(m, "maxByteLength", "get");
var b = i(g.getInt8);
var v = i(g.setInt8);
module.exports =
  (u || c) &&
  function (e, t, n) {
    var r;
    var i = l(e);
    var s = t === undefined ? i : a(t);
    var m = !_ || !_(e);
    o(e);
    if (
      u &&
      ((e = d(e, {
        transfer: [e],
      })),
      i === s && (n || m))
    ) {
      return e;
    }
    if (i >= s && (!n || m)) {
      r = y(e, 0, s);
    } else {
      var g =
        n && !m && w
          ? {
              maxByteLength: w(e),
            }
          : undefined;
      r = new p(s, g);
      var k = new h(e);
      var S = new h(r);
      for (var x = f(s, i), C = 0; C < x; C++) {
        v(S, C, b(k, C));
      }
    }
    if (!u) {
      c(e);
    }
    return r;
  };

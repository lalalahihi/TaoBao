var i = require("./4576.js");
var a = require("./9504.js");
var o = require("./6706.js");
var n = require("./7696.js");
var r = require("./5169.js");
var l = require("./7394.js");
var c = require("./4483.js");
var d = require("./1548.js");
var u = i.structuredClone;
var p = i.ArrayBuffer;
var h = i.DataView;
var g = Math.min;
var m = p.prototype;
var f = h.prototype;
var _ = a(m.slice);
var w = o(m, "resizable", "get");
var y = o(m, "maxByteLength", "get");
var b = a(f.getInt8);
var v = a(f.setInt8);
module.exports =
  (d || c) &&
  function (t, e, s) {
    var i;
    var a = l(t);
    var o = e === undefined ? a : n(e);
    var m = !w || !w(t);
    r(t);
    if (
      d &&
      ((t = u(t, {
        transfer: [t],
      })),
      a === o && (s || m))
    ) {
      return t;
    }
    if (a >= o && (!s || m)) {
      i = _(t, 0, o);
    } else {
      var f =
        s && !m && y
          ? {
              maxByteLength: y(t),
            }
          : undefined;
      i = new p(o, f);
      var x = new h(t);
      var C = new h(i);
      for (var k = g(o, a), S = 0; S < k; S++) {
        v(C, S, b(x, S));
      }
    }
    if (!d) {
      c(t);
    }
    return i;
  };

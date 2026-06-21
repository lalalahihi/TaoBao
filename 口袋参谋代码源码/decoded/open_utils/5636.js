var o = require("./4576.js");
var i = require("./9504.js");
var a = require("./6706.js");
var r = require("./7696.js");
var s = require("./5169.js");
var c = require("./7394.js");
var d = require("./4483.js");
var l = require("./1548.js");
var p = o.structuredClone;
var u = o.ArrayBuffer;
var g = o.DataView;
var f = Math.min;
var m = u.prototype;
var h = g.prototype;
var w = i(m.slice);
var b = a(m, "resizable", "get");
var y = a(m, "maxByteLength", "get");
var v = i(h.getInt8);
var x = i(h.setInt8);
module.exports =
  (l || d) &&
  function (t, e, n) {
    var o;
    var i = c(t);
    var a = e === undefined ? i : r(e);
    var m = !b || !b(t);
    s(t);
    if (
      l &&
      ((t = p(t, {
        transfer: [t],
      })),
      i === a && (n || m))
    ) {
      return t;
    }
    if (i >= a && (!n || m)) {
      o = w(t, 0, a);
    } else {
      var h =
        n && !m && y
          ? {
              maxByteLength: y(t),
            }
          : undefined;
      o = new u(a, h);
      var C = new g(t);
      var k = new g(o);
      for (var _ = f(a, i), A = 0; A < _; A++) {
        x(k, A, v(C, A));
      }
    }
    if (!l) {
      d(t);
    }
    return o;
  };

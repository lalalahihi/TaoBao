var i = require("./4576.js");
var n = require("./9504.js");
var o = require("./6706.js");
var r = require("./7696.js");
var s = require("./5169.js");
var c = require("./7394.js");
var d = require("./4483.js");
var l = require("./1548.js");
var p = i.structuredClone;
var u = i.ArrayBuffer;
var m = i.DataView;
var g = Math.min;
var f = u.prototype;
var h = m.prototype;
var b = n(f.slice);
var x = o(f, "resizable", "get");
var v = o(f, "maxByteLength", "get");
var y = n(h.getInt8);
var w = n(h.setInt8);
module.exports =
  (l || d) &&
  function (t, e, a) {
    var i;
    var n = c(t);
    var o = e === undefined ? n : r(e);
    var f = !x || !x(t);
    s(t);
    if (
      l &&
      ((t = p(t, {
        transfer: [t],
      })),
      n === o && (a || f))
    ) {
      return t;
    }
    if (n >= o && (!a || f)) {
      i = b(t, 0, o);
    } else {
      var h =
        a && !f && v
          ? {
              maxByteLength: v(t),
            }
          : undefined;
      i = new u(o, h);
      var k = new m(t);
      var _ = new m(i);
      for (var C = g(o, n), S = 0; S < C; S++) {
        w(_, S, y(k, S));
      }
    }
    if (!l) {
      d(t);
    }
    return i;
  };

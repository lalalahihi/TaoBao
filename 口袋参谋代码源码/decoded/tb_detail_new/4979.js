var i = require("./6518.js");
var a = require("./4576.js");
var o = require("./7751.js");
var n = require("./6980.js");
var r = require("./4913.js").f;
var l = require("./9297.js");
var c = require("./679.js");
var d = require("./3167.js");
var u = require("./2603.js");
var p = require("./5002.js");
var h = require("./8574.js");
var g = require("./3724.js");
var m = require("./6395.js");
var f = "DOMException";
var _ = o("Error");
var w = o(f);
function y() {
  c(this, b);
  var t = arguments.length;
  var e = u(t < 1 ? undefined : arguments[0]);
  var s = u(t < 2 ? undefined : arguments[1], "Error");
  var i = new w(e, s);
  var a = new _(e);
  a.name = f;
  r(i, "stack", n(1, h(a.stack, 1)));
  d(i, this, y);
  return i;
}
var b = (y.prototype = w.prototype);
var v = "stack" in new _(f);
var x = "stack" in new w(1, 2);
var C = w && g && Object.getOwnPropertyDescriptor(a, f);
var k = !!C && (!C.writable || !C.configurable);
var S = v && !k && !x;
i(
  {
    global: true,
    constructor: true,
    forced: m || S,
  },
  {
    DOMException: S ? y : w,
  },
);
var I = o(f);
var P = I.prototype;
if (P.constructor !== I) {
  if (!m) {
    r(P, "constructor", n(1, I));
  }
  for (var D in p) {
    if (l(p, D)) {
      var T = p[D];
      var E = T.s;
      if (!l(I, E)) {
        r(I, E, n(6, T.c));
      }
    }
  }
}

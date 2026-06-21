var o = require("./6518.js");
var i = require("./4576.js");
var a = require("./7751.js");
var r = require("./6980.js");
var s = require("./4913.js").f;
var c = require("./9297.js");
var d = require("./679.js");
var l = require("./3167.js");
var p = require("./2603.js");
var u = require("./5002.js");
var g = require("./8574.js");
var f = require("./3724.js");
var m = require("./6395.js");
var h = "DOMException";
var w = a("Error");
var b = a(h);
function y() {
  d(this, v);
  var t = arguments.length;
  var e = p(t < 1 ? undefined : arguments[0]);
  var n = p(t < 2 ? undefined : arguments[1], "Error");
  var o = new b(e, n);
  var i = new w(e);
  i.name = h;
  s(o, "stack", r(1, g(i.stack, 1)));
  l(o, this, y);
  return o;
}
var v = (y.prototype = b.prototype);
var x = "stack" in new w(h);
var C = "stack" in new b(1, 2);
var k = b && f && Object.getOwnPropertyDescriptor(i, h);
var _ = !!k && (!k.writable || !k.configurable);
var A = x && !_ && !C;
o(
  {
    global: true,
    constructor: true,
    forced: m || A,
  },
  {
    DOMException: A ? y : b,
  },
);
var S = a(h);
var I = S.prototype;
if (I.constructor !== S) {
  if (!m) {
    s(I, "constructor", r(1, S));
  }
  for (var T in u) {
    if (c(u, T)) {
      var E = u[T];
      var L = E.s;
      if (!c(S, L)) {
        s(S, L, r(6, E.c));
      }
    }
  }
}

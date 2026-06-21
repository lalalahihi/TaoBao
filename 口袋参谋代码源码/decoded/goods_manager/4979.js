var r = require("./6518.js");
var i = require("./4576.js");
var s = require("./7751.js");
var a = require("./6980.js");
var o = require("./4913.js").f;
var l = require("./9297.js");
var c = require("./679.js");
var u = require("./3167.js");
var d = require("./2603.js");
var p = require("./5002.js");
var h = require("./8574.js");
var f = require("./3724.js");
var m = require("./6395.js");
var g = "DOMException";
var y = s("Error");
var _ = s(g);
function w() {
  c(this, b);
  var e = arguments.length;
  var t = d(e < 1 ? undefined : arguments[0]);
  var n = d(e < 2 ? undefined : arguments[1], "Error");
  var r = new _(t, n);
  var i = new y(t);
  i.name = g;
  o(r, "stack", a(1, h(i.stack, 1)));
  u(r, this, w);
  return r;
}
var b = (w.prototype = _.prototype);
var v = "stack" in new y(g);
var k = "stack" in new _(1, 2);
var S = _ && f && Object.getOwnPropertyDescriptor(i, g);
var x = !!S && (!S.writable || !S.configurable);
var C = v && !x && !k;
r(
  {
    global: true,
    constructor: true,
    forced: m || C,
  },
  {
    DOMException: C ? w : _,
  },
);
var E = s(g);
var I = E.prototype;
if (I.constructor !== E) {
  if (!m) {
    o(I, "constructor", a(1, E));
  }
  for (var T in p) {
    if (l(p, T)) {
      var A = p[T];
      var P = A.s;
      if (!l(E, P)) {
        o(E, P, a(6, A.c));
      }
    }
  }
}

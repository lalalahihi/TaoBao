var i = require("./6518.js");
var n = require("./4576.js");
var o = require("./7751.js");
var r = require("./6980.js");
var s = require("./4913.js").f;
var c = require("./9297.js");
var d = require("./679.js");
var l = require("./3167.js");
var p = require("./2603.js");
var u = require("./5002.js");
var m = require("./8574.js");
var g = require("./3724.js");
var f = require("./6395.js");
var h = "DOMException";
var b = o("Error");
var x = o(h);
function v() {
  d(this, y);
  var t = arguments.length;
  var e = p(t < 1 ? undefined : arguments[0]);
  var a = p(t < 2 ? undefined : arguments[1], "Error");
  var i = new x(e, a);
  var n = new b(e);
  n.name = h;
  s(i, "stack", r(1, m(n.stack, 1)));
  l(i, this, v);
  return i;
}
var y = (v.prototype = x.prototype);
var w = "stack" in new b(h);
var k = "stack" in new x(1, 2);
var _ = x && g && Object.getOwnPropertyDescriptor(n, h);
var C = !!_ && (!_.writable || !_.configurable);
var S = w && !C && !k;
i(
  {
    global: true,
    constructor: true,
    forced: f || S,
  },
  {
    DOMException: S ? v : x,
  },
);
var T = o(h);
var I = T.prototype;
if (I.constructor !== T) {
  if (!f) {
    s(I, "constructor", r(1, T));
  }
  for (var z in u) {
    if (c(u, z)) {
      var A = u[z];
      var P = A.s;
      if (!c(T, P)) {
        s(T, P, r(6, A.c));
      }
    }
  }
}

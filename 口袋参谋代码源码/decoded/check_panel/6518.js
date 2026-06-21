var i = require("./4576.js");
var n = require("./7347.js").f;
var o = require("./6699.js");
var r = require("./6840.js");
var s = require("./9433.js");
var c = require("./7740.js");
var d = require("./2796.js");
module.exports = function (t, e) {
  var a;
  var l;
  var p;
  var u;
  var m;
  var g;
  var f = t.target;
  var h = t.global;
  var b = t.stat;
  l = h ? i : b ? i[f] || s(f, {}) : i[f] && i[f].prototype;
  if (l) {
    for (p in e) {
      m = e[p];
      if (t.dontCallGetSet) {
        g = n(l, p);
        u = g && g.value;
      } else {
        u = l[p];
      }
      a = d(h ? p : f + (b ? "." : "#") + p, t.forced);
      if (!a && u !== undefined) {
        if (typeof m == typeof u) {
          continue;
        }
        c(m, u);
      }
      if (t.sham || (u && u.sham)) {
        o(m, "sham", true);
      }
      r(l, p, m, t);
    }
  }
};

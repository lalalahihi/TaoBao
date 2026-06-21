var i = require("./4576.js");
var a = require("./7347.js").f;
var o = require("./6699.js");
var n = require("./6840.js");
var r = require("./9433.js");
var l = require("./7740.js");
var c = require("./2796.js");
module.exports = function (t, e) {
  var s;
  var d;
  var u;
  var p;
  var h;
  var g;
  var m = t.target;
  var f = t.global;
  var _ = t.stat;
  d = f ? i : _ ? i[m] || r(m, {}) : i[m] && i[m].prototype;
  if (d) {
    for (u in e) {
      h = e[u];
      if (t.dontCallGetSet) {
        g = a(d, u);
        p = g && g.value;
      } else {
        p = d[u];
      }
      s = c(f ? u : m + (_ ? "." : "#") + u, t.forced);
      if (!s && p !== undefined) {
        if (typeof h == typeof p) {
          continue;
        }
        l(h, p);
      }
      if (t.sham || (p && p.sham)) {
        o(h, "sham", true);
      }
      n(d, u, h, t);
    }
  }
};

var o = require("./4576.js");
var i = require("./7347.js").f;
var a = require("./6699.js");
var r = require("./6840.js");
var s = require("./9433.js");
var c = require("./7740.js");
var d = require("./2796.js");
module.exports = function (t, e) {
  var n;
  var l;
  var p;
  var u;
  var g;
  var f;
  var m = t.target;
  var h = t.global;
  var w = t.stat;
  l = h ? o : w ? o[m] || s(m, {}) : o[m] && o[m].prototype;
  if (l) {
    for (p in e) {
      g = e[p];
      if (t.dontCallGetSet) {
        f = i(l, p);
        u = f && f.value;
      } else {
        u = l[p];
      }
      n = d(h ? p : m + (w ? "." : "#") + p, t.forced);
      if (!n && u !== undefined) {
        if (typeof g == typeof u) {
          continue;
        }
        c(g, u);
      }
      if (t.sham || (u && u.sham)) {
        a(g, "sham", true);
      }
      r(l, p, g, t);
    }
  }
};

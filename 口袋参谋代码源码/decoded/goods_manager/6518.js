var r = require("./4576.js");
var i = require("./7347.js").f;
var s = require("./6699.js");
var a = require("./6840.js");
var o = require("./9433.js");
var l = require("./7740.js");
var c = require("./2796.js");
module.exports = function (e, t) {
  var n;
  var u;
  var d;
  var p;
  var h;
  var f;
  var m = e.target;
  var g = e.global;
  var y = e.stat;
  u = g ? r : y ? r[m] || o(m, {}) : r[m] && r[m].prototype;
  if (u) {
    for (d in t) {
      h = t[d];
      if (e.dontCallGetSet) {
        f = i(u, d);
        p = f && f.value;
      } else {
        p = u[d];
      }
      n = c(g ? d : m + (y ? "." : "#") + d, e.forced);
      if (!n && p !== undefined) {
        if (typeof h == typeof p) {
          continue;
        }
        l(h, p);
      }
      if (e.sham || (p && p.sham)) {
        s(h, "sham", true);
      }
      a(u, d, h, e);
    }
  }
};

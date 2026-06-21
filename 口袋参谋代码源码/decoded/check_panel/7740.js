var i = require("./9297.js");
var n = require("./5031.js");
var o = require("./7347.js");
var r = require("./4913.js");
module.exports = function (t, e, a) {
  for (var s = n(e), c = r.f, d = o.f, l = 0; l < s.length; l++) {
    var p = s[l];
    if (!i(t, p) && (!a || !i(a, p))) {
      c(t, p, d(e, p));
    }
  }
};

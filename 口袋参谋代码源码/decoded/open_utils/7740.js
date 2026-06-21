var o = require("./9297.js");
var i = require("./5031.js");
var a = require("./7347.js");
var r = require("./4913.js");
module.exports = function (t, e, n) {
  for (var s = i(e), c = r.f, d = a.f, l = 0; l < s.length; l++) {
    var p = s[l];
    if (!o(t, p) && (!n || !o(n, p))) {
      c(t, p, d(e, p));
    }
  }
};

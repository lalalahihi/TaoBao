var i = require("./9297.js");
var a = require("./5031.js");
var o = require("./7347.js");
var n = require("./4913.js");
module.exports = function (t, e, s) {
  for (var r = a(e), l = n.f, c = o.f, d = 0; d < r.length; d++) {
    var u = r[d];
    if (!i(t, u) && (!s || !i(s, u))) {
      l(t, u, c(e, u));
    }
  }
};

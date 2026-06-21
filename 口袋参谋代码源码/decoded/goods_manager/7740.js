var r = require("./9297.js");
var i = require("./5031.js");
var s = require("./7347.js");
var a = require("./4913.js");
module.exports = function (e, t, n) {
  for (var o = i(t), l = a.f, c = s.f, u = 0; u < o.length; u++) {
    var d = o[u];
    if (!r(e, d) && (!n || !r(n, d))) {
      l(e, d, c(t, d));
    }
  }
};

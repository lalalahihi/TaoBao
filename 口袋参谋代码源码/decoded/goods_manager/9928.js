var r = require("./6198.js");
var i = require("./1291.js");
var s = RangeError;
module.exports = function (e, t, n, a) {
  var o = r(e);
  var l = i(n);
  var c = l < 0 ? o + l : l;
  if (c >= o || c < 0) {
    throw new s("Incorrect index");
  }
  var u = new t(o);
  for (var d = 0; d < o; d++) {
    u[d] = d === c ? a : e[d];
  }
  return u;
};

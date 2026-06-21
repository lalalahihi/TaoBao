var i = require("./6198.js");
var a = require("./1291.js");
var o = RangeError;
module.exports = function (t, e, s, n) {
  var r = i(t);
  var l = a(s);
  var c = l < 0 ? r + l : l;
  if (c >= r || c < 0) {
    throw new o("Incorrect index");
  }
  var d = new e(r);
  for (var u = 0; u < r; u++) {
    d[u] = u === c ? n : t[u];
  }
  return d;
};

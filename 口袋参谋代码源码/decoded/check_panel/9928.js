var i = require("./6198.js");
var n = require("./1291.js");
var o = RangeError;
module.exports = function (t, e, a, r) {
  var s = i(t);
  var c = n(a);
  var d = c < 0 ? s + c : c;
  if (d >= s || d < 0) {
    throw new o("Incorrect index");
  }
  var l = new e(s);
  for (var p = 0; p < s; p++) {
    l[p] = p === d ? r : t[p];
  }
  return l;
};

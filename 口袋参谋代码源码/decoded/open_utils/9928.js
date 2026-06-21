var o = require("./6198.js");
var i = require("./1291.js");
var a = RangeError;
module.exports = function (t, e, n, r) {
  var s = o(t);
  var c = i(n);
  var d = c < 0 ? s + c : c;
  if (d >= s || d < 0) {
    throw new a("Incorrect index");
  }
  var l = new e(s);
  for (var p = 0; p < s; p++) {
    l[p] = p === d ? r : t[p];
  }
  return l;
};

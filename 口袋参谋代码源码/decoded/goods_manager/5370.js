var r = require("./6198.js");
module.exports = function (e, t, n) {
  var i = 0;
  var s = arguments.length > 2 ? n : r(t);
  var a = new e(s);
  while (s > i) {
    a[i] = t[i++];
  }
  return a;
};

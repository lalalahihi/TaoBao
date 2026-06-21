var i = require("./6198.js");
module.exports = function (t, e) {
  for (var s = i(t), a = new e(s), o = 0; o < s; o++) {
    a[o] = t[s - o - 1];
  }
  return a;
};

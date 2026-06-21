var i = require("./6198.js");
module.exports = function (t, e) {
  for (var a = i(t), n = new e(a), o = 0; o < a; o++) {
    n[o] = t[a - o - 1];
  }
  return n;
};

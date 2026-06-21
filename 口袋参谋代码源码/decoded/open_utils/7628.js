var o = require("./6198.js");
module.exports = function (t, e) {
  for (var n = o(t), i = new e(n), a = 0; a < n; a++) {
    i[a] = t[n - a - 1];
  }
  return i;
};

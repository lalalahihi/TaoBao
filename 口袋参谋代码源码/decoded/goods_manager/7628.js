var r = require("./6198.js");
module.exports = function (e, t) {
  for (var n = r(e), i = new t(n), s = 0; s < n; s++) {
    i[s] = e[n - s - 1];
  }
  return i;
};

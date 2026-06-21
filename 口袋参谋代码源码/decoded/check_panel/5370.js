var i = require("./6198.js");
module.exports = function (t, e, a) {
  var n = 0;
  var o = arguments.length > 2 ? a : i(e);
  var r = new t(o);
  while (o > n) {
    r[n] = e[n++];
  }
  return r;
};

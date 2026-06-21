var o = require("./6198.js");
module.exports = function (t, e, n) {
  var i = 0;
  var a = arguments.length > 2 ? n : o(e);
  var r = new t(a);
  while (a > i) {
    r[i] = e[i++];
  }
  return r;
};

var i = require("./6198.js");
module.exports = function (t, e, s) {
  var a = 0;
  var o = arguments.length > 2 ? s : i(e);
  var n = new t(o);
  while (o > a) {
    n[a] = e[a++];
  }
  return n;
};

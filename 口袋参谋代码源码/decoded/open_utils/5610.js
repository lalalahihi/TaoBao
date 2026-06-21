var o = require("./1291.js");
var i = Math.max;
var a = Math.min;
module.exports = function (t, e) {
  var n = o(t);
  if (n < 0) {
    return i(n + e, 0);
  } else {
    return a(n, e);
  }
};

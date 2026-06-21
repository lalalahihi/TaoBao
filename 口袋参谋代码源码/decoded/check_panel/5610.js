var i = require("./1291.js");
var n = Math.max;
var o = Math.min;
module.exports = function (t, e) {
  var a = i(t);
  if (a < 0) {
    return n(a + e, 0);
  } else {
    return o(a, e);
  }
};

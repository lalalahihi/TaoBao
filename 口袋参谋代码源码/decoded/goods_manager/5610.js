var r = require("./1291.js");
var i = Math.max;
var s = Math.min;
module.exports = function (e, t) {
  var n = r(e);
  if (n < 0) {
    return i(n + t, 0);
  } else {
    return s(n, t);
  }
};

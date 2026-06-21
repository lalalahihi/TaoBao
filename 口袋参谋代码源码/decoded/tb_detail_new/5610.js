var i = require("./1291.js");
var a = Math.max;
var o = Math.min;
module.exports = function (t, e) {
  var s = i(t);
  if (s < 0) {
    return a(s + e, 0);
  } else {
    return o(s, e);
  }
};

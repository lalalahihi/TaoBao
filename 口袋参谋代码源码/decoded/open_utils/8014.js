var o = require("./1291.js");
var i = Math.min;
module.exports = function (t) {
  var e = o(t);
  if (e > 0) {
    return i(e, 9007199254740991);
  } else {
    return 0;
  }
};

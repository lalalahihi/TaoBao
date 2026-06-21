var i = require("./1291.js");
var a = Math.min;
module.exports = function (t) {
  var e = i(t);
  if (e > 0) {
    return a(e, 9007199254740991);
  } else {
    return 0;
  }
};

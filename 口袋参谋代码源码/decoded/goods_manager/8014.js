var r = require("./1291.js");
var i = Math.min;
module.exports = function (e) {
  var t = r(e);
  if (t > 0) {
    return i(t, 9007199254740991);
  } else {
    return 0;
  }
};

var i = require("./2777.js");
var n = require("./757.js");
module.exports = function (t) {
  var e = i(t, "string");
  if (n(e)) {
    return e;
  } else {
    return e + "";
  }
};

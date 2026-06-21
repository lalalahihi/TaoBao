var r = require("./2777.js");
var i = require("./757.js");
module.exports = function (e) {
  var t = r(e, "string");
  if (i(t)) {
    return t;
  } else {
    return t + "";
  }
};

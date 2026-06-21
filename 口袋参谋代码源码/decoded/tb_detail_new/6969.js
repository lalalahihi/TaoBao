var i = require("./2777.js");
var a = require("./757.js");
module.exports = function (t) {
  var e = i(t, "string");
  if (a(e)) {
    return e;
  } else {
    return e + "";
  }
};

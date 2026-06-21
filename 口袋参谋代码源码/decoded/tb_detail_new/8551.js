var i = require("./34.js");
var a = String;
var o = TypeError;
module.exports = function (t) {
  if (i(t)) {
    return t;
  }
  throw new o(a(t) + " is not an object");
};

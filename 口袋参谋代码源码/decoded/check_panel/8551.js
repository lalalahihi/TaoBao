var i = require("./34.js");
var n = String;
var o = TypeError;
module.exports = function (t) {
  if (i(t)) {
    return t;
  }
  throw new o(n(t) + " is not an object");
};

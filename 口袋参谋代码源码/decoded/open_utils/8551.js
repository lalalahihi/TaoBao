var o = require("./34.js");
var i = String;
var a = TypeError;
module.exports = function (t) {
  if (o(t)) {
    return t;
  }
  throw new a(i(t) + " is not an object");
};

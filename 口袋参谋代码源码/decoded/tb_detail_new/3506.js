var i = require("./3925.js");
var a = String;
var o = TypeError;
module.exports = function (t) {
  if (i(t)) {
    return t;
  }
  throw new o("Can't set " + a(t) + " as a prototype");
};

var i = require("./3925.js");
var n = String;
var o = TypeError;
module.exports = function (t) {
  if (i(t)) {
    return t;
  }
  throw new o("Can't set " + n(t) + " as a prototype");
};

var o = require("./3925.js");
var i = String;
var a = TypeError;
module.exports = function (t) {
  if (o(t)) {
    return t;
  }
  throw new a("Can't set " + i(t) + " as a prototype");
};

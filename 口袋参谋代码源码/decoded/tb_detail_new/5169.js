var i = require("./3238.js");
var a = TypeError;
module.exports = function (t) {
  if (i(t)) {
    throw new a("ArrayBuffer is detached");
  }
  return t;
};

var i = require("./3238.js");
var n = TypeError;
module.exports = function (t) {
  if (i(t)) {
    throw new n("ArrayBuffer is detached");
  }
  return t;
};

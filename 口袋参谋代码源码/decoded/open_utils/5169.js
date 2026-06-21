var o = require("./3238.js");
var i = TypeError;
module.exports = function (t) {
  if (o(t)) {
    throw new i("ArrayBuffer is detached");
  }
  return t;
};

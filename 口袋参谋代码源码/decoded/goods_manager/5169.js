var r = require("./3238.js");
var i = TypeError;
module.exports = function (e) {
  if (r(e)) {
    throw new i("ArrayBuffer is detached");
  }
  return e;
};

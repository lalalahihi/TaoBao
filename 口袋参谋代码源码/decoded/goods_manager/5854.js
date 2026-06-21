var r = require("./2777.js");
var i = TypeError;
module.exports = function (e) {
  var t = r(e, "number");
  if (typeof t == "number") {
    throw new i("Can't convert number to bigint");
  }
  return BigInt(t);
};

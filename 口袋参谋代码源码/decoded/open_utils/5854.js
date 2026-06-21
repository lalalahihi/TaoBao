var o = require("./2777.js");
var i = TypeError;
module.exports = function (t) {
  var e = o(t, "number");
  if (typeof e == "number") {
    throw new i("Can't convert number to bigint");
  }
  return BigInt(e);
};

var i = require("./2777.js");
var a = TypeError;
module.exports = function (t) {
  var e = i(t, "number");
  if (typeof e == "number") {
    throw new a("Can't convert number to bigint");
  }
  return BigInt(e);
};

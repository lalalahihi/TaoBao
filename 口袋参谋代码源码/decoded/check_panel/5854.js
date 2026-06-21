var i = require("./2777.js");
var n = TypeError;
module.exports = function (t) {
  var e = i(t, "number");
  if (typeof e == "number") {
    throw new n("Can't convert number to bigint");
  }
  return BigInt(e);
};

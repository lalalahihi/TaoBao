var e = TypeError;
var n = 9007199254740991;
module.exports = function (t) {
  if (t > n) {
    throw e("Maximum allowed index exceeded");
  }
  return t;
};

var e = TypeError;
var s = 9007199254740991;
module.exports = function (t) {
  if (t > s) {
    throw e("Maximum allowed index exceeded");
  }
  return t;
};

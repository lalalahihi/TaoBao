var e = TypeError;
var a = 9007199254740991;
module.exports = function (t) {
  if (t > a) {
    throw e("Maximum allowed index exceeded");
  }
  return t;
};

var t = TypeError;
var n = 9007199254740991;
module.exports = function (e) {
  if (e > n) {
    throw t("Maximum allowed index exceeded");
  }
  return e;
};

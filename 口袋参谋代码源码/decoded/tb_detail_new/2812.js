var e = TypeError;
module.exports = function (t, s) {
  if (t < s) {
    throw new e("Not enough arguments");
  }
  return t;
};

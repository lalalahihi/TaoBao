var e = TypeError;
module.exports = function (t, n) {
  if (t < n) {
    throw new e("Not enough arguments");
  }
  return t;
};

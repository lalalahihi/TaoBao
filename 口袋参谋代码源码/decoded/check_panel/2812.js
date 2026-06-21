var e = TypeError;
module.exports = function (t, a) {
  if (t < a) {
    throw new e("Not enough arguments");
  }
  return t;
};

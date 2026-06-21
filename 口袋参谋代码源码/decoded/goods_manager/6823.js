var t = String;
module.exports = function (e) {
  try {
    return t(e);
  } catch (n) {
    return "Object";
  }
};

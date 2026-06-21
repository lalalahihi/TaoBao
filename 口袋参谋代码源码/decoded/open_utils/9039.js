module.exports = function (t) {
  try {
    return !!t();
  } catch (e) {
    return true;
  }
};

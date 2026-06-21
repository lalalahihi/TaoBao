var r = require("./7751.js");
function i(e) {
  return {
    size: e,
    has: function () {
      return false;
    },
    keys: function () {
      return {
        next: function () {
          return {
            done: true,
          };
        },
      };
    },
  };
}
module.exports = function (e) {
  var t = r("Set");
  try {
    new t()[e](i(0));
    try {
      new t()[e](i(-1));
      return false;
    } catch (n) {
      return true;
    }
  } catch (s) {
    return false;
  }
};

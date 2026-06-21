var i = require("./7751.js");
function n(t) {
  return {
    size: t,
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
module.exports = function (t) {
  var e = i("Set");
  try {
    new e()[t](n(0));
    try {
      new e()[t](n(-1));
      return false;
    } catch (a) {
      return true;
    }
  } catch (o) {
    return false;
  }
};

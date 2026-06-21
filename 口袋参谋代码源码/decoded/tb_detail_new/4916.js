var i = require("./7751.js");
function a(t) {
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
    new e()[t](a(0));
    try {
      new e()[t](a(-1));
      return false;
    } catch (s) {
      return true;
    }
  } catch (o) {
    return false;
  }
};

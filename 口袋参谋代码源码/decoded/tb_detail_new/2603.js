var i = require("./655.js");
module.exports = function (t, e) {
  if (t === undefined) {
    if (arguments.length < 2) {
      return "";
    } else {
      return e;
    }
  } else {
    return i(t);
  }
};

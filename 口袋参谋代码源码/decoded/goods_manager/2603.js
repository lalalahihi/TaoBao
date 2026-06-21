var r = require("./655.js");
module.exports = function (e, t) {
  if (e === undefined) {
    if (arguments.length < 2) {
      return "";
    } else {
      return t;
    }
  } else {
    return r(e);
  }
};

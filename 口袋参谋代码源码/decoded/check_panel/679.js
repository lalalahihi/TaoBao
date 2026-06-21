var i = require("./1625.js");
var n = TypeError;
module.exports = function (t, e) {
  if (i(e, t)) {
    return t;
  }
  throw new n("Incorrect invocation");
};

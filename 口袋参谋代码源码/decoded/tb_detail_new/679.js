var i = require("./1625.js");
var a = TypeError;
module.exports = function (t, e) {
  if (i(e, t)) {
    return t;
  }
  throw new a("Incorrect invocation");
};

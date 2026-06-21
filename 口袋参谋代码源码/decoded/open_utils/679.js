var o = require("./1625.js");
var i = TypeError;
module.exports = function (t, e) {
  if (o(e, t)) {
    return t;
  }
  throw new i("Incorrect invocation");
};

var i = require("./4117.js");
var a = TypeError;
module.exports = function (t) {
  if (i(t)) {
    throw new a("Can't call method on " + t);
  }
  return t;
};

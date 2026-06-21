var i = require("./4117.js");
var n = TypeError;
module.exports = function (t) {
  if (i(t)) {
    throw new n("Can't call method on " + t);
  }
  return t;
};

var o = require("./4117.js");
var i = TypeError;
module.exports = function (t) {
  if (o(t)) {
    throw new i("Can't call method on " + t);
  }
  return t;
};

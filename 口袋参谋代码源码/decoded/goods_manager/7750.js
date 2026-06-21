var r = require("./4117.js");
var i = TypeError;
module.exports = function (e) {
  if (r(e)) {
    throw new i("Can't call method on " + e);
  }
  return e;
};

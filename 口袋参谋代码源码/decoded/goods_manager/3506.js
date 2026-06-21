var r = require("./3925.js");
var i = String;
var s = TypeError;
module.exports = function (e) {
  if (r(e)) {
    return e;
  }
  throw new s("Can't set " + i(e) + " as a prototype");
};

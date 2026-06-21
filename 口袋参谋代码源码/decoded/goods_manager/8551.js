var r = require("./34.js");
var i = String;
var s = TypeError;
module.exports = function (e) {
  if (r(e)) {
    return e;
  }
  throw new s(i(e) + " is not an object");
};

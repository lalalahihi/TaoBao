var r = require("./4901.js");
var i = require("./6823.js");
var s = TypeError;
module.exports = function (e) {
  if (r(e)) {
    return e;
  }
  throw new s(i(e) + " is not a function");
};

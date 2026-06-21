var i = require("./4901.js");
var a = require("./6823.js");
var o = TypeError;
module.exports = function (t) {
  if (i(t)) {
    return t;
  }
  throw new o(a(t) + " is not a function");
};

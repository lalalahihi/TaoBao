var o = require("./4901.js");
var i = require("./6823.js");
var a = TypeError;
module.exports = function (t) {
  if (o(t)) {
    return t;
  }
  throw new a(i(t) + " is not a function");
};

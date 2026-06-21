var i = require("./6955.js");
var n = String;
module.exports = function (t) {
  if (i(t) === "Symbol") {
    throw new TypeError("Cannot convert a Symbol value to a string");
  }
  return n(t);
};

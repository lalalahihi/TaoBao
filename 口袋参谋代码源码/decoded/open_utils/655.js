var o = require("./6955.js");
var i = String;
module.exports = function (t) {
  if (o(t) === "Symbol") {
    throw new TypeError("Cannot convert a Symbol value to a string");
  }
  return i(t);
};

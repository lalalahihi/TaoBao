var r = require("./6955.js");
var i = String;
module.exports = function (e) {
  if (r(e) === "Symbol") {
    throw new TypeError("Cannot convert a Symbol value to a string");
  }
  return i(e);
};

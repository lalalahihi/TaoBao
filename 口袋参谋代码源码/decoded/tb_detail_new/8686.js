var i = require("./3724.js");
var a = require("./9039.js");
module.exports =
  i &&
  a(function () {
    return (
      Object.defineProperty(function () {}, "prototype", {
        value: 42,
        writable: false,
      }).prototype !== 42
    );
  });

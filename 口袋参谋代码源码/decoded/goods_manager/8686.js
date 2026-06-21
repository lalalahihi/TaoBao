var r = require("./3724.js");
var i = require("./9039.js");
module.exports =
  r &&
  i(function () {
    return (
      Object.defineProperty(function () {}, "prototype", {
        value: 42,
        writable: false,
      }).prototype !== 42
    );
  });

var i = require("./3724.js");
var a = require("./9039.js");
var o = require("./4055.js");
module.exports =
  !i &&
  !a(function () {
    return (
      Object.defineProperty(o("div"), "a", {
        get: function () {
          return 7;
        },
      }).a !== 7
    );
  });

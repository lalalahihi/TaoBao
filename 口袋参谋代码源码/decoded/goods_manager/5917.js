var r = require("./3724.js");
var i = require("./9039.js");
var s = require("./4055.js");
module.exports =
  !r &&
  !i(function () {
    return (
      Object.defineProperty(s("div"), "a", {
        get: function () {
          return 7;
        },
      }).a !== 7
    );
  });

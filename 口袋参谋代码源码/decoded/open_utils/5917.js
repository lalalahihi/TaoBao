var o = require("./3724.js");
var i = require("./9039.js");
var a = require("./4055.js");
module.exports =
  !o &&
  !i(function () {
    return (
      Object.defineProperty(a("div"), "a", {
        get: function () {
          return 7;
        },
      }).a !== 7
    );
  });

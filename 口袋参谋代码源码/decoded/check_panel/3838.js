var i = require("./7080.js");
var n = require("./5170.js");
var o = require("./8469.js");
var r = require("./3789.js");
module.exports = function (t) {
  var e = i(this);
  var a = r(t);
  return (
    !(n(e) > a.size) &&
    o(
      e,
      function (t) {
        if (!a.includes(t)) {
          return false;
        }
      },
      true,
    ) !== false
  );
};

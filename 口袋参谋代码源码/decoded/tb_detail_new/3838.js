var i = require("./7080.js");
var a = require("./5170.js");
var o = require("./8469.js");
var n = require("./3789.js");
module.exports = function (t) {
  var e = i(this);
  var s = n(t);
  return (
    !(a(e) > s.size) &&
    o(
      e,
      function (t) {
        if (!s.includes(t)) {
          return false;
        }
      },
      true,
    ) !== false
  );
};

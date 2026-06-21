var r = require("./7080.js");
var i = require("./5170.js");
var s = require("./8469.js");
var a = require("./3789.js");
module.exports = function (e) {
  var t = r(this);
  var n = a(e);
  return (
    !(i(t) > n.size) &&
    s(
      t,
      function (e) {
        if (!n.includes(e)) {
          return false;
        }
      },
      true,
    ) !== false
  );
};

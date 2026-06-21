var i = require("./7080.js");
var a = require("./4402.js").has;
var o = require("./5170.js");
var n = require("./3789.js");
var r = require("./8469.js");
var l = require("./507.js");
var c = require("./9539.js");
module.exports = function (t) {
  var e = i(this);
  var s = n(t);
  if (o(e) <= s.size) {
    return (
      r(
        e,
        function (t) {
          if (s.includes(t)) {
            return false;
          }
        },
        true,
      ) !== false
    );
  }
  var d = s.getIterator();
  return (
    l(d, function (t) {
      if (a(e, t)) {
        return c(d, "normal", false);
      }
    }) !== false
  );
};

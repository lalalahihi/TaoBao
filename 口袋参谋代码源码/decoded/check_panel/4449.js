var i = require("./7080.js");
var n = require("./4402.js").has;
var o = require("./5170.js");
var r = require("./3789.js");
var s = require("./8469.js");
var c = require("./507.js");
var d = require("./9539.js");
module.exports = function (t) {
  var e = i(this);
  var a = r(t);
  if (o(e) <= a.size) {
    return (
      s(
        e,
        function (t) {
          if (a.includes(t)) {
            return false;
          }
        },
        true,
      ) !== false
    );
  }
  var l = a.getIterator();
  return (
    c(l, function (t) {
      if (n(e, t)) {
        return d(l, "normal", false);
      }
    }) !== false
  );
};

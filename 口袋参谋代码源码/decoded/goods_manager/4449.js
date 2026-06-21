var r = require("./7080.js");
var i = require("./4402.js").has;
var s = require("./5170.js");
var a = require("./3789.js");
var o = require("./8469.js");
var l = require("./507.js");
var c = require("./9539.js");
module.exports = function (e) {
  var t = r(this);
  var n = a(e);
  if (s(t) <= n.size) {
    return (
      o(
        t,
        function (e) {
          if (n.includes(e)) {
            return false;
          }
        },
        true,
      ) !== false
    );
  }
  var u = n.getIterator();
  return (
    l(u, function (e) {
      if (i(t, e)) {
        return c(u, "normal", false);
      }
    }) !== false
  );
};

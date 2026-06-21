var i = require("./7080.js");
var a = require("./4402.js").has;
var o = require("./5170.js");
var n = require("./3789.js");
var r = require("./507.js");
var l = require("./9539.js");
module.exports = function (t) {
  var e = i(this);
  var s = n(t);
  if (o(e) < s.size) {
    return false;
  }
  var c = s.getIterator();
  return (
    r(c, function (t) {
      if (!a(e, t)) {
        return l(c, "normal", false);
      }
    }) !== false
  );
};

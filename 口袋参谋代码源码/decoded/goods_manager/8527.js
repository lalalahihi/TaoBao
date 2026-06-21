var r = require("./7080.js");
var i = require("./4402.js").has;
var s = require("./5170.js");
var a = require("./3789.js");
var o = require("./507.js");
var l = require("./9539.js");
module.exports = function (e) {
  var t = r(this);
  var n = a(e);
  if (s(t) < n.size) {
    return false;
  }
  var c = n.getIterator();
  return (
    o(c, function (e) {
      if (!i(t, e)) {
        return l(c, "normal", false);
      }
    }) !== false
  );
};

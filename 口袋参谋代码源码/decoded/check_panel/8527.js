var i = require("./7080.js");
var n = require("./4402.js").has;
var o = require("./5170.js");
var r = require("./3789.js");
var s = require("./507.js");
var c = require("./9539.js");
module.exports = function (t) {
  var e = i(this);
  var a = r(t);
  if (o(e) < a.size) {
    return false;
  }
  var d = a.getIterator();
  return (
    s(d, function (t) {
      if (!n(e, t)) {
        return c(d, "normal", false);
      }
    }) !== false
  );
};

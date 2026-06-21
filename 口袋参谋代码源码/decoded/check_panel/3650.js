var i = require("./7080.js");
var n = require("./4402.js");
var o = require("./9286.js");
var r = require("./3789.js");
var s = require("./507.js");
var c = n.add;
var d = n.has;
var l = n.remove;
module.exports = function (t) {
  var e = i(this);
  var a = r(t).getIterator();
  var n = o(e);
  s(a, function (t) {
    if (d(e, t)) {
      l(n, t);
    } else {
      c(n, t);
    }
  });
  return n;
};

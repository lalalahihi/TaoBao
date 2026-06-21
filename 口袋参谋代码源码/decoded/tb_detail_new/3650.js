var i = require("./7080.js");
var a = require("./4402.js");
var o = require("./9286.js");
var n = require("./3789.js");
var r = require("./507.js");
var l = a.add;
var c = a.has;
var d = a.remove;
module.exports = function (t) {
  var e = i(this);
  var s = n(t).getIterator();
  var a = o(e);
  r(s, function (t) {
    if (c(e, t)) {
      d(a, t);
    } else {
      l(a, t);
    }
  });
  return a;
};

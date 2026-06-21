var i = require("./7080.js");
var a = require("./4402.js");
var o = require("./9286.js");
var n = require("./5170.js");
var r = require("./3789.js");
var l = require("./8469.js");
var c = require("./507.js");
var d = a.has;
var u = a.remove;
module.exports = function (t) {
  var e = i(this);
  var s = r(t);
  var a = o(e);
  if (n(e) <= s.size) {
    l(e, function (t) {
      if (s.includes(t)) {
        u(a, t);
      }
    });
  } else {
    c(s.getIterator(), function (t) {
      if (d(e, t)) {
        u(a, t);
      }
    });
  }
  return a;
};

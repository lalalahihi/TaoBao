var i = require("./7080.js");
var a = require("./4402.js");
var o = require("./5170.js");
var n = require("./3789.js");
var r = require("./8469.js");
var l = require("./507.js");
var c = a.Set;
var d = a.add;
var u = a.has;
module.exports = function (t) {
  var e = i(this);
  var s = n(t);
  var a = new c();
  if (o(e) > s.size) {
    l(s.getIterator(), function (t) {
      if (u(e, t)) {
        d(a, t);
      }
    });
  } else {
    r(e, function (t) {
      if (s.includes(t)) {
        d(a, t);
      }
    });
  }
  return a;
};

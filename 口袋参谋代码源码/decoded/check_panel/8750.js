var i = require("./7080.js");
var n = require("./4402.js");
var o = require("./5170.js");
var r = require("./3789.js");
var s = require("./8469.js");
var c = require("./507.js");
var d = n.Set;
var l = n.add;
var p = n.has;
module.exports = function (t) {
  var e = i(this);
  var a = r(t);
  var n = new d();
  if (o(e) > a.size) {
    c(a.getIterator(), function (t) {
      if (p(e, t)) {
        l(n, t);
      }
    });
  } else {
    s(e, function (t) {
      if (a.includes(t)) {
        l(n, t);
      }
    });
  }
  return n;
};

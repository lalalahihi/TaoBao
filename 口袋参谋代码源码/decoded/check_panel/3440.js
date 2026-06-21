var i = require("./7080.js");
var n = require("./4402.js");
var o = require("./9286.js");
var r = require("./5170.js");
var s = require("./3789.js");
var c = require("./8469.js");
var d = require("./507.js");
var l = n.has;
var p = n.remove;
module.exports = function (t) {
  var e = i(this);
  var a = s(t);
  var n = o(e);
  if (r(e) <= a.size) {
    c(e, function (t) {
      if (a.includes(t)) {
        p(n, t);
      }
    });
  } else {
    d(a.getIterator(), function (t) {
      if (l(e, t)) {
        p(n, t);
      }
    });
  }
  return n;
};

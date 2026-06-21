var r = require("./7080.js");
var i = require("./4402.js");
var s = require("./9286.js");
var a = require("./5170.js");
var o = require("./3789.js");
var l = require("./8469.js");
var c = require("./507.js");
var u = i.has;
var d = i.remove;
module.exports = function (e) {
  var t = r(this);
  var n = o(e);
  var i = s(t);
  if (a(t) <= n.size) {
    l(t, function (e) {
      if (n.includes(e)) {
        d(i, e);
      }
    });
  } else {
    c(n.getIterator(), function (e) {
      if (u(t, e)) {
        d(i, e);
      }
    });
  }
  return i;
};

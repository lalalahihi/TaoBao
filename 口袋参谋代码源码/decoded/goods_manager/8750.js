var r = require("./7080.js");
var i = require("./4402.js");
var s = require("./5170.js");
var a = require("./3789.js");
var o = require("./8469.js");
var l = require("./507.js");
var c = i.Set;
var u = i.add;
var d = i.has;
module.exports = function (e) {
  var t = r(this);
  var n = a(e);
  var i = new c();
  if (s(t) > n.size) {
    l(n.getIterator(), function (e) {
      if (d(t, e)) {
        u(i, e);
      }
    });
  } else {
    o(t, function (e) {
      if (n.includes(e)) {
        u(i, e);
      }
    });
  }
  return i;
};

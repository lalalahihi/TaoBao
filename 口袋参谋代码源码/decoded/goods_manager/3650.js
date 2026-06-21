var r = require("./7080.js");
var i = require("./4402.js");
var s = require("./9286.js");
var a = require("./3789.js");
var o = require("./507.js");
var l = i.add;
var c = i.has;
var u = i.remove;
module.exports = function (e) {
  var t = r(this);
  var n = a(e).getIterator();
  var i = s(t);
  o(n, function (e) {
    if (c(t, e)) {
      u(i, e);
    } else {
      l(i, e);
    }
  });
  return i;
};

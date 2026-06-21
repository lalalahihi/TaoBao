var i = require("./7080.js");
var a = require("./4402.js").add;
var o = require("./9286.js");
var n = require("./3789.js");
var r = require("./507.js");
module.exports = function (t) {
  var e = i(this);
  var s = n(t).getIterator();
  var l = o(e);
  r(s, function (t) {
    a(l, t);
  });
  return l;
};

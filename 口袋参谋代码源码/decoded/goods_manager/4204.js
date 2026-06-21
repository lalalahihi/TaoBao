var r = require("./7080.js");
var i = require("./4402.js").add;
var s = require("./9286.js");
var a = require("./3789.js");
var o = require("./507.js");
module.exports = function (e) {
  var t = r(this);
  var n = a(e).getIterator();
  var l = s(t);
  o(n, function (e) {
    i(l, e);
  });
  return l;
};

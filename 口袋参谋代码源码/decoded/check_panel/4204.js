var i = require("./7080.js");
var n = require("./4402.js").add;
var o = require("./9286.js");
var r = require("./3789.js");
var s = require("./507.js");
module.exports = function (t) {
  var e = i(this);
  var a = r(t).getIterator();
  var c = o(e);
  s(a, function (t) {
    n(c, t);
  });
  return c;
};

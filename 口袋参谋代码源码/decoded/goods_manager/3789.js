var r = require("./9306.js");
var i = require("./8551.js");
var s = require("./9565.js");
var a = require("./1291.js");
var o = require("./1767.js");
var l = "Invalid size";
var c = RangeError;
var u = TypeError;
var d = Math.max;
function p(e, t) {
  this.set = e;
  this.size = d(t, 0);
  this.has = r(e.has);
  this.keys = r(e.keys);
}
p.prototype = {
  getIterator: function () {
    return o(i(s(this.keys, this.set)));
  },
  includes: function (e) {
    return s(this.has, this.set, e);
  },
};
module.exports = function (e) {
  i(e);
  var t = +e.size;
  if (t !== t) {
    throw new u(l);
  }
  var n = a(t);
  if (n < 0) {
    throw new c(l);
  }
  return new p(e, n);
};

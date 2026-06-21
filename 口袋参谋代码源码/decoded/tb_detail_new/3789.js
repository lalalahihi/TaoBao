var i = require("./9306.js");
var a = require("./8551.js");
var o = require("./9565.js");
var n = require("./1291.js");
var r = require("./1767.js");
var l = "Invalid size";
var c = RangeError;
var d = TypeError;
var u = Math.max;
function p(t, e) {
  this.set = t;
  this.size = u(e, 0);
  this.has = i(t.has);
  this.keys = i(t.keys);
}
p.prototype = {
  getIterator: function () {
    return r(a(o(this.keys, this.set)));
  },
  includes: function (t) {
    return o(this.has, this.set, t);
  },
};
module.exports = function (t) {
  a(t);
  var e = +t.size;
  if (e !== e) {
    throw new d(l);
  }
  var s = n(e);
  if (s < 0) {
    throw new c(l);
  }
  return new p(t, s);
};

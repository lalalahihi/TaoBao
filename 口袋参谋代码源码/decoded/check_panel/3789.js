var i = require("./9306.js");
var n = require("./8551.js");
var o = require("./9565.js");
var r = require("./1291.js");
var s = require("./1767.js");
var c = "Invalid size";
var d = RangeError;
var l = TypeError;
var p = Math.max;
function u(t, e) {
  this.set = t;
  this.size = p(e, 0);
  this.has = i(t.has);
  this.keys = i(t.keys);
}
u.prototype = {
  getIterator: function () {
    return s(n(o(this.keys, this.set)));
  },
  includes: function (t) {
    return o(this.has, this.set, t);
  },
};
module.exports = function (t) {
  n(t);
  var e = +t.size;
  if (e !== e) {
    throw new l(c);
  }
  var a = r(e);
  if (a < 0) {
    throw new d(c);
  }
  return new u(t, a);
};

var r = require("./9297.js");
var i = require("./4901.js");
var s = require("./8981.js");
var a = require("./6119.js");
var o = require("./2211.js");
var l = a("IE_PROTO");
var c = Object;
var u = c.prototype;
module.exports = o
  ? c.getPrototypeOf
  : function (e) {
      var t = s(e);
      if (r(t, l)) {
        return t[l];
      }
      var n = t.constructor;
      if (i(n) && t instanceof n) {
        return n.prototype;
      } else if (t instanceof c) {
        return u;
      } else {
        return null;
      }
    };

var i = require("./9297.js");
var a = require("./4901.js");
var o = require("./8981.js");
var n = require("./6119.js");
var r = require("./2211.js");
var l = n("IE_PROTO");
var c = Object;
var d = c.prototype;
module.exports = r
  ? c.getPrototypeOf
  : function (t) {
      var e = o(t);
      if (i(e, l)) {
        return e[l];
      }
      var s = e.constructor;
      if (a(s) && e instanceof s) {
        return s.prototype;
      } else if (e instanceof c) {
        return d;
      } else {
        return null;
      }
    };

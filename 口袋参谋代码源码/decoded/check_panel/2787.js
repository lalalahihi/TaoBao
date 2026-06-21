var i = require("./9297.js");
var n = require("./4901.js");
var o = require("./8981.js");
var r = require("./6119.js");
var s = require("./2211.js");
var c = r("IE_PROTO");
var d = Object;
var l = d.prototype;
module.exports = s
  ? d.getPrototypeOf
  : function (t) {
      var e = o(t);
      if (i(e, c)) {
        return e[c];
      }
      var a = e.constructor;
      if (n(a) && e instanceof a) {
        return a.prototype;
      } else if (e instanceof d) {
        return l;
      } else {
        return null;
      }
    };

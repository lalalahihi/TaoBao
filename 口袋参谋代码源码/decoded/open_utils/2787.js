var o = require("./9297.js");
var i = require("./4901.js");
var a = require("./8981.js");
var r = require("./6119.js");
var s = require("./2211.js");
var c = r("IE_PROTO");
var d = Object;
var l = d.prototype;
module.exports = s
  ? d.getPrototypeOf
  : function (t) {
      var e = a(t);
      if (o(e, c)) {
        return e[c];
      }
      var n = e.constructor;
      if (i(n) && e instanceof n) {
        return n.prototype;
      } else if (e instanceof d) {
        return l;
      } else {
        return null;
      }
    };

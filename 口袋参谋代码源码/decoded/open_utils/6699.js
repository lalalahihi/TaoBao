var o = require("./3724.js");
var i = require("./4913.js");
var a = require("./6980.js");
module.exports = o
  ? function (t, e, n) {
      return i.f(t, e, a(1, n));
    }
  : function (t, e, n) {
      t[e] = n;
      return t;
    };

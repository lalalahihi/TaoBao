var r = require("./3724.js");
var i = require("./4913.js");
var s = require("./6980.js");
module.exports = r
  ? function (e, t, n) {
      return i.f(e, t, s(1, n));
    }
  : function (e, t, n) {
      e[t] = n;
      return e;
    };

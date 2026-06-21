var i = require("./3724.js");
var n = require("./4913.js");
var o = require("./6980.js");
module.exports = i
  ? function (t, e, a) {
      return n.f(t, e, o(1, a));
    }
  : function (t, e, a) {
      t[e] = a;
      return t;
    };

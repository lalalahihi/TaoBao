var i = require("./3724.js");
var a = require("./4913.js");
var o = require("./6980.js");
module.exports = i
  ? function (t, e, s) {
      return a.f(t, e, o(1, s));
    }
  : function (t, e, s) {
      t[e] = s;
      return t;
    };

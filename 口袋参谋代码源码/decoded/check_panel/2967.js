var i = require("./6706.js");
var n = require("./34.js");
var o = require("./7750.js");
var r = require("./3506.js");
module.exports =
  Object.setPrototypeOf ||
  ("__proto__" in {}
    ? (function () {
        var t;
        var e = false;
        var a = {};
        try {
          t = i(Object.prototype, "__proto__", "set");
          t(a, []);
          e = a instanceof Array;
        } catch (s) {}
        return function (a, i) {
          o(a);
          r(i);
          if (n(a)) {
            if (e) {
              t(a, i);
            } else {
              a.__proto__ = i;
            }
            return a;
          } else {
            return a;
          }
        };
      })()
    : undefined);

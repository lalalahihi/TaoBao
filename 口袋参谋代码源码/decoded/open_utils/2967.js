var o = require("./6706.js");
var i = require("./34.js");
var a = require("./7750.js");
var r = require("./3506.js");
module.exports =
  Object.setPrototypeOf ||
  ("__proto__" in {}
    ? (function () {
        var t;
        var e = false;
        var n = {};
        try {
          t = o(Object.prototype, "__proto__", "set");
          t(n, []);
          e = n instanceof Array;
        } catch (s) {}
        return function (n, o) {
          a(n);
          r(o);
          if (i(n)) {
            if (e) {
              t(n, o);
            } else {
              n.__proto__ = o;
            }
            return n;
          } else {
            return n;
          }
        };
      })()
    : undefined);

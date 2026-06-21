var r = require("./6706.js");
var i = require("./34.js");
var s = require("./7750.js");
var a = require("./3506.js");
module.exports =
  Object.setPrototypeOf ||
  ("__proto__" in {}
    ? (function () {
        var e;
        var t = false;
        var n = {};
        try {
          e = r(Object.prototype, "__proto__", "set");
          e(n, []);
          t = n instanceof Array;
        } catch (o) {}
        return function (n, r) {
          s(n);
          a(r);
          if (i(n)) {
            if (t) {
              e(n, r);
            } else {
              n.__proto__ = r;
            }
            return n;
          } else {
            return n;
          }
        };
      })()
    : undefined);

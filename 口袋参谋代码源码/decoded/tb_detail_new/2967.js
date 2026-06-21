var i = require("./6706.js");
var a = require("./34.js");
var o = require("./7750.js");
var n = require("./3506.js");
module.exports =
  Object.setPrototypeOf ||
  ("__proto__" in {}
    ? (function () {
        var t;
        var e = false;
        var s = {};
        try {
          t = i(Object.prototype, "__proto__", "set");
          t(s, []);
          e = s instanceof Array;
        } catch (r) {}
        return function (s, i) {
          o(s);
          n(i);
          if (a(s)) {
            if (e) {
              t(s, i);
            } else {
              s.__proto__ = i;
            }
            return s;
          } else {
            return s;
          }
        };
      })()
    : undefined);

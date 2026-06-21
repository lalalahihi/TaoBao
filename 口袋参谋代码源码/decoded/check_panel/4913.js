var i = require("./3724.js");
var n = require("./5917.js");
var o = require("./8686.js");
var r = require("./8551.js");
var s = require("./6969.js");
var c = TypeError;
var d = Object.defineProperty;
var l = Object.getOwnPropertyDescriptor;
var p = "enumerable";
var u = "configurable";
var m = "writable";
exports.f = i
  ? o
    ? function (t, e, a) {
        r(t);
        e = s(e);
        r(a);
        if (
          typeof t === "function" &&
          e === "prototype" &&
          "value" in a &&
          m in a &&
          !a[m]
        ) {
          var i = l(t, e);
          if (i && i[m]) {
            t[e] = a.value;
            a = {
              configurable: u in a ? a[u] : i[u],
              enumerable: p in a ? a[p] : i[p],
              writable: false,
            };
          }
        }
        return d(t, e, a);
      }
    : d
  : function (t, e, a) {
      r(t);
      e = s(e);
      r(a);
      if (n) {
        try {
          return d(t, e, a);
        } catch (i) {}
      }
      if ("get" in a || "set" in a) {
        throw new c("Accessors not supported");
      }
      if ("value" in a) {
        t[e] = a.value;
      }
      return t;
    };

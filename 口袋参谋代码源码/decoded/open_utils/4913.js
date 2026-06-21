var o = require("./3724.js");
var i = require("./5917.js");
var a = require("./8686.js");
var r = require("./8551.js");
var s = require("./6969.js");
var c = TypeError;
var d = Object.defineProperty;
var l = Object.getOwnPropertyDescriptor;
var p = "enumerable";
var u = "configurable";
var g = "writable";
exports.f = o
  ? a
    ? function (t, e, n) {
        r(t);
        e = s(e);
        r(n);
        if (
          typeof t === "function" &&
          e === "prototype" &&
          "value" in n &&
          g in n &&
          !n[g]
        ) {
          var o = l(t, e);
          if (o && o[g]) {
            t[e] = n.value;
            n = {
              configurable: u in n ? n[u] : o[u],
              enumerable: p in n ? n[p] : o[p],
              writable: false,
            };
          }
        }
        return d(t, e, n);
      }
    : d
  : function (t, e, n) {
      r(t);
      e = s(e);
      r(n);
      if (i) {
        try {
          return d(t, e, n);
        } catch (o) {}
      }
      if ("get" in n || "set" in n) {
        throw new c("Accessors not supported");
      }
      if ("value" in n) {
        t[e] = n.value;
      }
      return t;
    };

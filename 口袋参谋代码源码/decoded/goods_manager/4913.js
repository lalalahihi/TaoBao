var r = require("./3724.js");
var i = require("./5917.js");
var s = require("./8686.js");
var a = require("./8551.js");
var o = require("./6969.js");
var l = TypeError;
var c = Object.defineProperty;
var u = Object.getOwnPropertyDescriptor;
var d = "enumerable";
var p = "configurable";
var h = "writable";
exports.f = r
  ? s
    ? function (e, t, n) {
        a(e);
        t = o(t);
        a(n);
        if (
          typeof e === "function" &&
          t === "prototype" &&
          "value" in n &&
          h in n &&
          !n[h]
        ) {
          var r = u(e, t);
          if (r && r[h]) {
            e[t] = n.value;
            n = {
              configurable: p in n ? n[p] : r[p],
              enumerable: d in n ? n[d] : r[d],
              writable: false,
            };
          }
        }
        return c(e, t, n);
      }
    : c
  : function (e, t, n) {
      a(e);
      t = o(t);
      a(n);
      if (i) {
        try {
          return c(e, t, n);
        } catch (r) {}
      }
      if ("get" in n || "set" in n) {
        throw new l("Accessors not supported");
      }
      if ("value" in n) {
        e[t] = n.value;
      }
      return e;
    };

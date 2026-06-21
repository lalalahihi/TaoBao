var i = require("./3724.js");
var a = require("./5917.js");
var o = require("./8686.js");
var n = require("./8551.js");
var r = require("./6969.js");
var l = TypeError;
var c = Object.defineProperty;
var d = Object.getOwnPropertyDescriptor;
var u = "enumerable";
var p = "configurable";
var h = "writable";
exports.f = i
  ? o
    ? function (t, e, s) {
        n(t);
        e = r(e);
        n(s);
        if (
          typeof t === "function" &&
          e === "prototype" &&
          "value" in s &&
          h in s &&
          !s[h]
        ) {
          var i = d(t, e);
          if (i && i[h]) {
            t[e] = s.value;
            s = {
              configurable: p in s ? s[p] : i[p],
              enumerable: u in s ? s[u] : i[u],
              writable: false,
            };
          }
        }
        return c(t, e, s);
      }
    : c
  : function (t, e, s) {
      n(t);
      e = r(e);
      n(s);
      if (a) {
        try {
          return c(t, e, s);
        } catch (i) {}
      }
      if ("get" in s || "set" in s) {
        throw new l("Accessors not supported");
      }
      if ("value" in s) {
        t[e] = s.value;
      }
      return t;
    };

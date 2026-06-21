var r = require("./9504.js");
var i = require("./9039.js");
var s = require("./4901.js");
var a = require("./9297.js");
var o = require("./3724.js");
var l = require("./350.js").CONFIGURABLE;
var c = require("./3706.js");
var u = require("./1181.js");
var d = u.enforce;
var p = u.get;
var h = String;
var f = Object.defineProperty;
var m = r("".slice);
var g = r("".replace);
var y = r([].join);
var _ =
  o &&
  !i(function () {
    return (
      f(function () {}, "length", {
        value: 8,
      }).length !== 8
    );
  });
var w = String(String).split("String");
var b = (module.exports = function (e, t, n) {
  if (m(h(t), 0, 7) === "Symbol(") {
    t = "[" + g(h(t), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
  }
  if (n && n.getter) {
    t = "get " + t;
  }
  if (n && n.setter) {
    t = "set " + t;
  }
  if (!a(e, "name") || (l && e.name !== t)) {
    if (o) {
      f(e, "name", {
        value: t,
        configurable: true,
      });
    } else {
      e.name = t;
    }
  }
  if (_ && n && a(n, "arity") && e.length !== n.arity) {
    f(e, "length", {
      value: n.arity,
    });
  }
  try {
    if (n && a(n, "constructor") && n.constructor) {
      if (o) {
        f(e, "prototype", {
          writable: false,
        });
      }
    } else {
      e.prototype &&= undefined;
    }
  } catch (i) {}
  var r = d(e);
  if (!a(r, "source")) {
    r.source = y(w, typeof t == "string" ? t : "");
  }
  return e;
});
Function.prototype.toString = b(function () {
  return (s(this) && p(this).source) || c(this);
}, "toString");

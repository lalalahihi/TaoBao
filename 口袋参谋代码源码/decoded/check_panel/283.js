var i = require("./9504.js");
var n = require("./9039.js");
var o = require("./4901.js");
var r = require("./9297.js");
var s = require("./3724.js");
var c = require("./350.js").CONFIGURABLE;
var d = require("./3706.js");
var l = require("./1181.js");
var p = l.enforce;
var u = l.get;
var m = String;
var g = Object.defineProperty;
var f = i("".slice);
var h = i("".replace);
var b = i([].join);
var x =
  s &&
  !n(function () {
    return (
      g(function () {}, "length", {
        value: 8,
      }).length !== 8
    );
  });
var v = String(String).split("String");
var y = (module.exports = function (t, e, a) {
  if (f(m(e), 0, 7) === "Symbol(") {
    e = "[" + h(m(e), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
  }
  if (a && a.getter) {
    e = "get " + e;
  }
  if (a && a.setter) {
    e = "set " + e;
  }
  if (!r(t, "name") || (c && t.name !== e)) {
    if (s) {
      g(t, "name", {
        value: e,
        configurable: true,
      });
    } else {
      t.name = e;
    }
  }
  if (x && a && r(a, "arity") && t.length !== a.arity) {
    g(t, "length", {
      value: a.arity,
    });
  }
  try {
    if (a && r(a, "constructor") && a.constructor) {
      if (s) {
        g(t, "prototype", {
          writable: false,
        });
      }
    } else {
      t.prototype &&= undefined;
    }
  } catch (n) {}
  var i = p(t);
  if (!r(i, "source")) {
    i.source = b(v, typeof e == "string" ? e : "");
  }
  return t;
});
Function.prototype.toString = y(function () {
  return (o(this) && u(this).source) || d(this);
}, "toString");

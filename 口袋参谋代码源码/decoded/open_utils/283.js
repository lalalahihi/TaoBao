var o = require("./9504.js");
var i = require("./9039.js");
var a = require("./4901.js");
var r = require("./9297.js");
var s = require("./3724.js");
var c = require("./350.js").CONFIGURABLE;
var d = require("./3706.js");
var l = require("./1181.js");
var p = l.enforce;
var u = l.get;
var g = String;
var f = Object.defineProperty;
var m = o("".slice);
var h = o("".replace);
var w = o([].join);
var b =
  s &&
  !i(function () {
    return (
      f(function () {}, "length", {
        value: 8,
      }).length !== 8
    );
  });
var y = String(String).split("String");
var v = (module.exports = function (t, e, n) {
  if (m(g(e), 0, 7) === "Symbol(") {
    e = "[" + h(g(e), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
  }
  if (n && n.getter) {
    e = "get " + e;
  }
  if (n && n.setter) {
    e = "set " + e;
  }
  if (!r(t, "name") || (c && t.name !== e)) {
    if (s) {
      f(t, "name", {
        value: e,
        configurable: true,
      });
    } else {
      t.name = e;
    }
  }
  if (b && n && r(n, "arity") && t.length !== n.arity) {
    f(t, "length", {
      value: n.arity,
    });
  }
  try {
    if (n && r(n, "constructor") && n.constructor) {
      if (s) {
        f(t, "prototype", {
          writable: false,
        });
      }
    } else {
      t.prototype &&= undefined;
    }
  } catch (i) {}
  var o = p(t);
  if (!r(o, "source")) {
    o.source = w(y, typeof e == "string" ? e : "");
  }
  return t;
});
Function.prototype.toString = v(function () {
  return (a(this) && u(this).source) || d(this);
}, "toString");

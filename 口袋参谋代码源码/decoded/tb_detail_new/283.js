var i = require("./9504.js");
var a = require("./9039.js");
var o = require("./4901.js");
var n = require("./9297.js");
var r = require("./3724.js");
var l = require("./350.js").CONFIGURABLE;
var c = require("./3706.js");
var d = require("./1181.js");
var u = d.enforce;
var p = d.get;
var h = String;
var g = Object.defineProperty;
var m = i("".slice);
var f = i("".replace);
var _ = i([].join);
var w =
  r &&
  !a(function () {
    return (
      g(function () {}, "length", {
        value: 8,
      }).length !== 8
    );
  });
var y = String(String).split("String");
var b = (module.exports = function (t, e, s) {
  if (m(h(e), 0, 7) === "Symbol(") {
    e = "[" + f(h(e), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
  }
  if (s && s.getter) {
    e = "get " + e;
  }
  if (s && s.setter) {
    e = "set " + e;
  }
  if (!n(t, "name") || (l && t.name !== e)) {
    if (r) {
      g(t, "name", {
        value: e,
        configurable: true,
      });
    } else {
      t.name = e;
    }
  }
  if (w && s && n(s, "arity") && t.length !== s.arity) {
    g(t, "length", {
      value: s.arity,
    });
  }
  try {
    if (s && n(s, "constructor") && s.constructor) {
      if (r) {
        g(t, "prototype", {
          writable: false,
        });
      }
    } else {
      t.prototype &&= undefined;
    }
  } catch (a) {}
  var i = u(t);
  if (!n(i, "source")) {
    i.source = _(y, typeof e == "string" ? e : "");
  }
  return t;
});
Function.prototype.toString = b(function () {
  return (o(this) && p(this).source) || c(this);
}, "toString");

var o = require("./6840.js");
var i = require("./9504.js");
var a = require("./655.js");
var r = require("./2812.js");
var s = URLSearchParams;
var c = s.prototype;
var d = i(c.append);
var l = i(c.delete);
var p = i(c.forEach);
var u = i([].push);
var g = new s("a=1&a=2&b=3");
g.delete("a", 1);
g.delete("b", undefined);
if (g + "" !== "a=2") {
  o(
    c,
    "delete",
    function (t) {
      var e = arguments.length;
      var n = e < 2 ? undefined : arguments[1];
      if (e && n === undefined) {
        return l(this, t);
      }
      var o = [];
      p(this, function (t, e) {
        u(o, {
          key: e,
          value: t,
        });
      });
      r(e, 1);
      var i;
      var s = a(t);
      var c = a(n);
      var g = 0;
      var f = 0;
      var m = false;
      var h = o.length;
      while (g < h) {
        i = o[g++];
        if (m || i.key === s) {
          m = true;
          l(this, i.key);
        } else {
          f++;
        }
      }
      while (f < h) {
        i = o[f++];
        if (i.key !== s || i.value !== c) {
          d(this, i.key, i.value);
        }
      }
    },
    {
      enumerable: true,
      unsafe: true,
    },
  );
}

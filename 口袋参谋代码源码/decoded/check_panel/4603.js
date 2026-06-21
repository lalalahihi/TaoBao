var i = require("./6840.js");
var n = require("./9504.js");
var o = require("./655.js");
var r = require("./2812.js");
var s = URLSearchParams;
var c = s.prototype;
var d = n(c.append);
var l = n(c.delete);
var p = n(c.forEach);
var u = n([].push);
var m = new s("a=1&a=2&b=3");
m.delete("a", 1);
m.delete("b", undefined);
if (m + "" !== "a=2") {
  i(
    c,
    "delete",
    function (t) {
      var e = arguments.length;
      var a = e < 2 ? undefined : arguments[1];
      if (e && a === undefined) {
        return l(this, t);
      }
      var i = [];
      p(this, function (t, e) {
        u(i, {
          key: e,
          value: t,
        });
      });
      r(e, 1);
      var n;
      var s = o(t);
      var c = o(a);
      var m = 0;
      var g = 0;
      var f = false;
      var h = i.length;
      while (m < h) {
        n = i[m++];
        if (f || n.key === s) {
          f = true;
          l(this, n.key);
        } else {
          g++;
        }
      }
      while (g < h) {
        n = i[g++];
        if (n.key !== s || n.value !== c) {
          d(this, n.key, n.value);
        }
      }
    },
    {
      enumerable: true,
      unsafe: true,
    },
  );
}

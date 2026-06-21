var r = require("./6840.js");
var i = require("./9504.js");
var s = require("./655.js");
var a = require("./2812.js");
var o = URLSearchParams;
var l = o.prototype;
var c = i(l.append);
var u = i(l.delete);
var d = i(l.forEach);
var p = i([].push);
var h = new o("a=1&a=2&b=3");
h.delete("a", 1);
h.delete("b", undefined);
if (h + "" !== "a=2") {
  r(
    l,
    "delete",
    function (e) {
      var t = arguments.length;
      var n = t < 2 ? undefined : arguments[1];
      if (t && n === undefined) {
        return u(this, e);
      }
      var r = [];
      d(this, function (e, t) {
        p(r, {
          key: t,
          value: e,
        });
      });
      a(t, 1);
      var i;
      var o = s(e);
      var l = s(n);
      var h = 0;
      var f = 0;
      var m = false;
      var g = r.length;
      while (h < g) {
        i = r[h++];
        if (m || i.key === o) {
          m = true;
          u(this, i.key);
        } else {
          f++;
        }
      }
      while (f < g) {
        i = r[f++];
        if (i.key !== o || i.value !== l) {
          c(this, i.key, i.value);
        }
      }
    },
    {
      enumerable: true,
      unsafe: true,
    },
  );
}

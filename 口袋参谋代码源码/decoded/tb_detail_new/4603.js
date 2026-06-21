var i = require("./6840.js");
var a = require("./9504.js");
var o = require("./655.js");
var n = require("./2812.js");
var r = URLSearchParams;
var l = r.prototype;
var c = a(l.append);
var d = a(l.delete);
var u = a(l.forEach);
var p = a([].push);
var h = new r("a=1&a=2&b=3");
h.delete("a", 1);
h.delete("b", undefined);
if (h + "" !== "a=2") {
  i(
    l,
    "delete",
    function (t) {
      var e = arguments.length;
      var s = e < 2 ? undefined : arguments[1];
      if (e && s === undefined) {
        return d(this, t);
      }
      var i = [];
      u(this, function (t, e) {
        p(i, {
          key: e,
          value: t,
        });
      });
      n(e, 1);
      var a;
      var r = o(t);
      var l = o(s);
      var h = 0;
      var g = 0;
      var m = false;
      var f = i.length;
      while (h < f) {
        a = i[h++];
        if (m || a.key === r) {
          m = true;
          d(this, a.key);
        } else {
          g++;
        }
      }
      while (g < f) {
        a = i[g++];
        if (a.key !== r || a.value !== l) {
          c(this, a.key, a.value);
        }
      }
    },
    {
      enumerable: true,
      unsafe: true,
    },
  );
}

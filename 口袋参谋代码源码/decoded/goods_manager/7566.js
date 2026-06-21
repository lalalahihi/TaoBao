var r = require("./6840.js");
var i = require("./9504.js");
var s = require("./655.js");
var a = require("./2812.js");
var o = URLSearchParams;
var l = o.prototype;
var c = i(l.getAll);
var u = i(l.has);
var d = new o("a=1");
if (!!d.has("a", 2) || !d.has("a", undefined)) {
  r(
    l,
    "has",
    function (e) {
      var t = arguments.length;
      var n = t < 2 ? undefined : arguments[1];
      if (t && n === undefined) {
        return u(this, e);
      }
      var r = c(this, e);
      a(t, 1);
      var i = s(n);
      var o = 0;
      while (o < r.length) {
        if (r[o++] === i) {
          return true;
        }
      }
      return false;
    },
    {
      enumerable: true,
      unsafe: true,
    },
  );
}

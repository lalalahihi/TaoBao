var o = require("./6840.js");
var i = require("./9504.js");
var a = require("./655.js");
var r = require("./2812.js");
var s = URLSearchParams;
var c = s.prototype;
var d = i(c.getAll);
var l = i(c.has);
var p = new s("a=1");
if (!!p.has("a", 2) || !p.has("a", undefined)) {
  o(
    c,
    "has",
    function (t) {
      var e = arguments.length;
      var n = e < 2 ? undefined : arguments[1];
      if (e && n === undefined) {
        return l(this, t);
      }
      var o = d(this, t);
      r(e, 1);
      var i = a(n);
      var s = 0;
      while (s < o.length) {
        if (o[s++] === i) {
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

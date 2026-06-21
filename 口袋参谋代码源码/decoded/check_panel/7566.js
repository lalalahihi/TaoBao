var i = require("./6840.js");
var n = require("./9504.js");
var o = require("./655.js");
var r = require("./2812.js");
var s = URLSearchParams;
var c = s.prototype;
var d = n(c.getAll);
var l = n(c.has);
var p = new s("a=1");
if (!!p.has("a", 2) || !p.has("a", undefined)) {
  i(
    c,
    "has",
    function (t) {
      var e = arguments.length;
      var a = e < 2 ? undefined : arguments[1];
      if (e && a === undefined) {
        return l(this, t);
      }
      var i = d(this, t);
      r(e, 1);
      var n = o(a);
      var s = 0;
      while (s < i.length) {
        if (i[s++] === n) {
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

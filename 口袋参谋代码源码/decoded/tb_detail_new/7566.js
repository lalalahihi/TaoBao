var i = require("./6840.js");
var a = require("./9504.js");
var o = require("./655.js");
var n = require("./2812.js");
var r = URLSearchParams;
var l = r.prototype;
var c = a(l.getAll);
var d = a(l.has);
var u = new r("a=1");
if (!!u.has("a", 2) || !u.has("a", undefined)) {
  i(
    l,
    "has",
    function (t) {
      var e = arguments.length;
      var s = e < 2 ? undefined : arguments[1];
      if (e && s === undefined) {
        return d(this, t);
      }
      var i = c(this, t);
      n(e, 1);
      var a = o(s);
      var r = 0;
      while (r < i.length) {
        if (i[r++] === a) {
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

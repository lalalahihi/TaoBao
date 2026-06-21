var o = require("./3724.js");
var i = require("./9504.js");
var a = require("./2106.js");
var r = URLSearchParams.prototype;
var s = i(r.forEach);
if (o && !("size" in r)) {
  a(r, "size", {
    get: function () {
      var t = 0;
      s(this, function () {
        t++;
      });
      return t;
    },
    configurable: true,
    enumerable: true,
  });
}

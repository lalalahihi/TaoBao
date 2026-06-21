var i = require("./3724.js");
var a = require("./9504.js");
var o = require("./2106.js");
var n = URLSearchParams.prototype;
var r = a(n.forEach);
if (i && !("size" in n)) {
  o(n, "size", {
    get: function () {
      var t = 0;
      r(this, function () {
        t++;
      });
      return t;
    },
    configurable: true,
    enumerable: true,
  });
}

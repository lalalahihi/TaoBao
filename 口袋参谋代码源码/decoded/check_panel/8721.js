var i = require("./3724.js");
var n = require("./9504.js");
var o = require("./2106.js");
var r = URLSearchParams.prototype;
var s = n(r.forEach);
if (i && !("size" in r)) {
  o(r, "size", {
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

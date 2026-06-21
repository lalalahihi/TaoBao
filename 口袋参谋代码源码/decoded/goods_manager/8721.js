var r = require("./3724.js");
var i = require("./9504.js");
var s = require("./2106.js");
var a = URLSearchParams.prototype;
var o = i(a.forEach);
if (r && !("size" in a)) {
  s(a, "size", {
    get: function () {
      var e = 0;
      o(this, function () {
        e++;
      });
      return e;
    },
    configurable: true,
    enumerable: true,
  });
}

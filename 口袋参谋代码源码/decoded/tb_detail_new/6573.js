var i = require("./3724.js");
var a = require("./2106.js");
var o = require("./3238.js");
var n = ArrayBuffer.prototype;
if (i && !("detached" in n)) {
  a(n, "detached", {
    configurable: true,
    get: function () {
      return o(this);
    },
  });
}

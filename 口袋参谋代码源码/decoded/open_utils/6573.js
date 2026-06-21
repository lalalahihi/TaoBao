var o = require("./3724.js");
var i = require("./2106.js");
var a = require("./3238.js");
var r = ArrayBuffer.prototype;
if (o && !("detached" in r)) {
  i(r, "detached", {
    configurable: true,
    get: function () {
      return a(this);
    },
  });
}

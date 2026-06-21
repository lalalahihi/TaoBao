var i = require("./3724.js");
var n = require("./2106.js");
var o = require("./3238.js");
var r = ArrayBuffer.prototype;
if (i && !("detached" in r)) {
  n(r, "detached", {
    configurable: true,
    get: function () {
      return o(this);
    },
  });
}

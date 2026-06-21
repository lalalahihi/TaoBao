var r = require("./3724.js");
var i = require("./2106.js");
var s = require("./3238.js");
var a = ArrayBuffer.prototype;
if (r && !("detached" in a)) {
  i(a, "detached", {
    configurable: true,
    get: function () {
      return s(this);
    },
  });
}

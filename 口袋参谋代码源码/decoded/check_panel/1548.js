var i = require("./4576.js");
var n = require("./9039.js");
var o = require("./9519.js");
var r = require("./4215.js");
var s = i.structuredClone;
module.exports =
  !!s &&
  !n(function () {
    if (
      (r === "DENO" && o > 92) ||
      (r === "NODE" && o > 94) ||
      (r === "BROWSER" && o > 97)
    ) {
      return false;
    }
    var t = new ArrayBuffer(8);
    var e = s(t, {
      transfer: [t],
    });
    return t.byteLength !== 0 || e.byteLength !== 8;
  });

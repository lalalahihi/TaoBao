var o = require("./4576.js");
var i = require("./9039.js");
var a = require("./9519.js");
var r = require("./4215.js");
var s = o.structuredClone;
module.exports =
  !!s &&
  !i(function () {
    if (
      (r === "DENO" && a > 92) ||
      (r === "NODE" && a > 94) ||
      (r === "BROWSER" && a > 97)
    ) {
      return false;
    }
    var t = new ArrayBuffer(8);
    var e = s(t, {
      transfer: [t],
    });
    return t.byteLength !== 0 || e.byteLength !== 8;
  });

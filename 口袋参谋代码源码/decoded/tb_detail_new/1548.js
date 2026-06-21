var i = require("./4576.js");
var a = require("./9039.js");
var o = require("./9519.js");
var n = require("./4215.js");
var r = i.structuredClone;
module.exports =
  !!r &&
  !a(function () {
    if (
      (n === "DENO" && o > 92) ||
      (n === "NODE" && o > 94) ||
      (n === "BROWSER" && o > 97)
    ) {
      return false;
    }
    var t = new ArrayBuffer(8);
    var e = r(t, {
      transfer: [t],
    });
    return t.byteLength !== 0 || e.byteLength !== 8;
  });

var r = require("./4576.js");
var i = require("./9039.js");
var s = require("./9519.js");
var a = require("./4215.js");
var o = r.structuredClone;
module.exports =
  !!o &&
  !i(function () {
    if (
      (a === "DENO" && s > 92) ||
      (a === "NODE" && s > 94) ||
      (a === "BROWSER" && s > 97)
    ) {
      return false;
    }
    var e = new ArrayBuffer(8);
    var t = o(e, {
      transfer: [e],
    });
    return e.byteLength !== 0 || t.byteLength !== 8;
  });

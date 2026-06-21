var r = require("./4576.js");
var i = require("./6706.js");
var s = require("./2195.js");
var a = r.ArrayBuffer;
var o = r.TypeError;
module.exports =
  (a && i(a.prototype, "byteLength", "get")) ||
  function (e) {
    if (s(e) !== "ArrayBuffer") {
      throw new o("ArrayBuffer expected");
    }
    return e.byteLength;
  };

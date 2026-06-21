var o = require("./4576.js");
var i = require("./6706.js");
var a = require("./2195.js");
var r = o.ArrayBuffer;
var s = o.TypeError;
module.exports =
  (r && i(r.prototype, "byteLength", "get")) ||
  function (t) {
    if (a(t) !== "ArrayBuffer") {
      throw new s("ArrayBuffer expected");
    }
    return t.byteLength;
  };

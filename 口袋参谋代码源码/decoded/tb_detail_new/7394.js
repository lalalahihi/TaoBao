var i = require("./4576.js");
var a = require("./6706.js");
var o = require("./2195.js");
var n = i.ArrayBuffer;
var r = i.TypeError;
module.exports =
  (n && a(n.prototype, "byteLength", "get")) ||
  function (t) {
    if (o(t) !== "ArrayBuffer") {
      throw new r("ArrayBuffer expected");
    }
    return t.byteLength;
  };

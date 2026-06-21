var i = require("./4576.js");
var n = require("./6706.js");
var o = require("./2195.js");
var r = i.ArrayBuffer;
var s = i.TypeError;
module.exports =
  (r && n(r.prototype, "byteLength", "get")) ||
  function (t) {
    if (o(t) !== "ArrayBuffer") {
      throw new s("ArrayBuffer expected");
    }
    return t.byteLength;
  };

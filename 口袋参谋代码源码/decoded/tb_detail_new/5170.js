var i = require("./6706.js");
var a = require("./4402.js");
module.exports =
  i(a.proto, "size", "get") ||
  function (t) {
    return t.size;
  };

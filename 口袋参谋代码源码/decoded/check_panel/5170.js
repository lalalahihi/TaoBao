var i = require("./6706.js");
var n = require("./4402.js");
module.exports =
  i(n.proto, "size", "get") ||
  function (t) {
    return t.size;
  };

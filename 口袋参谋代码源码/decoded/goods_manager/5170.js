var r = require("./6706.js");
var i = require("./4402.js");
module.exports =
  r(i.proto, "size", "get") ||
  function (e) {
    return e.size;
  };

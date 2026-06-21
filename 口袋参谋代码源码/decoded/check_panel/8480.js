var i = require("./1828.js");
var n = require("./8727.js");
var o = n.concat("length", "prototype");
exports.f =
  Object.getOwnPropertyNames ||
  function (t) {
    return i(t, o);
  };

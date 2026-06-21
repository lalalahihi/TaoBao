var o = require("./1828.js");
var i = require("./8727.js");
var a = i.concat("length", "prototype");
exports.f =
  Object.getOwnPropertyNames ||
  function (t) {
    return o(t, a);
  };

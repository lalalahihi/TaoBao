var i = require("./1828.js");
var a = require("./8727.js");
var o = a.concat("length", "prototype");
exports.f =
  Object.getOwnPropertyNames ||
  function (t) {
    return i(t, o);
  };

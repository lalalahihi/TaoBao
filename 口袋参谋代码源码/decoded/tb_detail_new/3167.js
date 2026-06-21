var i = require("./4901.js");
var a = require("./34.js");
var o = require("./2967.js");
module.exports = function (t, e, s) {
  var n;
  var r;
  if (
    o &&
    i((n = e.constructor)) &&
    n !== s &&
    a((r = n.prototype)) &&
    r !== s.prototype
  ) {
    o(t, r);
  }
  return t;
};

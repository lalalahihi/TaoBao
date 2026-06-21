var o = require("./4901.js");
var i = require("./34.js");
var a = require("./2967.js");
module.exports = function (t, e, n) {
  var r;
  var s;
  if (
    a &&
    o((r = e.constructor)) &&
    r !== n &&
    i((s = r.prototype)) &&
    s !== n.prototype
  ) {
    a(t, s);
  }
  return t;
};

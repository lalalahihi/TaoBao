var r = require("./4901.js");
var i = require("./34.js");
var s = require("./2967.js");
module.exports = function (e, t, n) {
  var a;
  var o;
  if (
    s &&
    r((a = t.constructor)) &&
    a !== n &&
    i((o = a.prototype)) &&
    o !== n.prototype
  ) {
    s(e, o);
  }
  return e;
};

var i = require("./4901.js");
var n = require("./34.js");
var o = require("./2967.js");
module.exports = function (t, e, a) {
  var r;
  var s;
  if (
    o &&
    i((r = e.constructor)) &&
    r !== a &&
    n((s = r.prototype)) &&
    s !== a.prototype
  ) {
    o(t, s);
  }
  return t;
};

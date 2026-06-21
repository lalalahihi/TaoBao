var r = require("./9565.js");
var i = require("./4901.js");
var s = require("./34.js");
var a = TypeError;
module.exports = function (e, t) {
  var n;
  var o;
  if (t === "string" && i((n = e.toString)) && !s((o = r(n, e)))) {
    return o;
  }
  if (i((n = e.valueOf)) && !s((o = r(n, e)))) {
    return o;
  }
  if (t !== "string" && i((n = e.toString)) && !s((o = r(n, e)))) {
    return o;
  }
  throw new a("Can't convert object to primitive value");
};

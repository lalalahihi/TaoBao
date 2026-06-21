var o = require("./9565.js");
var i = require("./4901.js");
var a = require("./34.js");
var r = TypeError;
module.exports = function (t, e) {
  var n;
  var s;
  if (e === "string" && i((n = t.toString)) && !a((s = o(n, t)))) {
    return s;
  }
  if (i((n = t.valueOf)) && !a((s = o(n, t)))) {
    return s;
  }
  if (e !== "string" && i((n = t.toString)) && !a((s = o(n, t)))) {
    return s;
  }
  throw new r("Can't convert object to primitive value");
};

var i = require("./9565.js");
var n = require("./4901.js");
var o = require("./34.js");
var r = TypeError;
module.exports = function (t, e) {
  var a;
  var s;
  if (e === "string" && n((a = t.toString)) && !o((s = i(a, t)))) {
    return s;
  }
  if (n((a = t.valueOf)) && !o((s = i(a, t)))) {
    return s;
  }
  if (e !== "string" && n((a = t.toString)) && !o((s = i(a, t)))) {
    return s;
  }
  throw new r("Can't convert object to primitive value");
};

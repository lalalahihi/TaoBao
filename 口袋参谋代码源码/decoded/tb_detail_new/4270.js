var i = require("./9565.js");
var a = require("./4901.js");
var o = require("./34.js");
var n = TypeError;
module.exports = function (t, e) {
  var s;
  var r;
  if (e === "string" && a((s = t.toString)) && !o((r = i(s, t)))) {
    return r;
  }
  if (a((s = t.valueOf)) && !o((r = i(s, t)))) {
    return r;
  }
  if (e !== "string" && a((s = t.toString)) && !o((r = i(s, t)))) {
    return r;
  }
  throw new n("Can't convert object to primitive value");
};

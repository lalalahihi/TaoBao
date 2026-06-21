var o = require("./9565.js");
var i = require("./34.js");
var a = require("./757.js");
var r = require("./5966.js");
var s = require("./4270.js");
var c = require("./8227.js");
var d = TypeError;
var l = c("toPrimitive");
module.exports = function (t, e) {
  if (!i(t) || a(t)) {
    return t;
  }
  var n;
  var c = r(t, l);
  if (c) {
    if (e === undefined) {
      e = "default";
    }
    n = o(c, t, e);
    if (!i(n) || a(n)) {
      return n;
    }
    throw new d("Can't convert object to primitive value");
  }
  if (e === undefined) {
    e = "number";
  }
  return s(t, e);
};

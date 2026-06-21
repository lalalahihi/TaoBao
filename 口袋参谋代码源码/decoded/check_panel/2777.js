var i = require("./9565.js");
var n = require("./34.js");
var o = require("./757.js");
var r = require("./5966.js");
var s = require("./4270.js");
var c = require("./8227.js");
var d = TypeError;
var l = c("toPrimitive");
module.exports = function (t, e) {
  if (!n(t) || o(t)) {
    return t;
  }
  var a;
  var c = r(t, l);
  if (c) {
    if (e === undefined) {
      e = "default";
    }
    a = i(c, t, e);
    if (!n(a) || o(a)) {
      return a;
    }
    throw new d("Can't convert object to primitive value");
  }
  if (e === undefined) {
    e = "number";
  }
  return s(t, e);
};

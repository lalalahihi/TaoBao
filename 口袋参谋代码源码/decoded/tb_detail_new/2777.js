var i = require("./9565.js");
var a = require("./34.js");
var o = require("./757.js");
var n = require("./5966.js");
var r = require("./4270.js");
var l = require("./8227.js");
var c = TypeError;
var d = l("toPrimitive");
module.exports = function (t, e) {
  if (!a(t) || o(t)) {
    return t;
  }
  var s;
  var l = n(t, d);
  if (l) {
    if (e === undefined) {
      e = "default";
    }
    s = i(l, t, e);
    if (!a(s) || o(s)) {
      return s;
    }
    throw new c("Can't convert object to primitive value");
  }
  if (e === undefined) {
    e = "number";
  }
  return r(t, e);
};

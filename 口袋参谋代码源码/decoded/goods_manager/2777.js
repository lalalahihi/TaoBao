var r = require("./9565.js");
var i = require("./34.js");
var s = require("./757.js");
var a = require("./5966.js");
var o = require("./4270.js");
var l = require("./8227.js");
var c = TypeError;
var u = l("toPrimitive");
module.exports = function (e, t) {
  if (!i(e) || s(e)) {
    return e;
  }
  var n;
  var l = a(e, u);
  if (l) {
    if (t === undefined) {
      t = "default";
    }
    n = r(l, e, t);
    if (!i(n) || s(n)) {
      return n;
    }
    throw new c("Can't convert object to primitive value");
  }
  if (t === undefined) {
    t = "number";
  }
  return o(e, t);
};

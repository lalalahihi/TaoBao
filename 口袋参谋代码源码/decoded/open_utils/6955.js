var o = require("./2140.js");
var i = require("./4901.js");
var a = require("./2195.js");
var r = require("./8227.js");
var s = r("toStringTag");
var c = Object;
var d =
  a(
    (function () {
      return arguments;
    })(),
  ) === "Arguments";
function l(t, e) {
  try {
    return t[e];
  } catch (n) {}
}
module.exports = o
  ? a
  : function (t) {
      var e;
      var n;
      var o;
      if (t === undefined) {
        return "Undefined";
      } else if (t === null) {
        return "Null";
      } else if (typeof (n = l((e = c(t)), s)) == "string") {
        return n;
      } else if (d) {
        return a(e);
      } else if ((o = a(e)) === "Object" && i(e.callee)) {
        return "Arguments";
      } else {
        return o;
      }
    };

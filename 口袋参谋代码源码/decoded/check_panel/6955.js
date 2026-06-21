var i = require("./2140.js");
var n = require("./4901.js");
var o = require("./2195.js");
var r = require("./8227.js");
var s = r("toStringTag");
var c = Object;
var d =
  o(
    (function () {
      return arguments;
    })(),
  ) === "Arguments";
function l(t, e) {
  try {
    return t[e];
  } catch (a) {}
}
module.exports = i
  ? o
  : function (t) {
      var e;
      var a;
      var i;
      if (t === undefined) {
        return "Undefined";
      } else if (t === null) {
        return "Null";
      } else if (typeof (a = l((e = c(t)), s)) == "string") {
        return a;
      } else if (d) {
        return o(e);
      } else if ((i = o(e)) === "Object" && n(e.callee)) {
        return "Arguments";
      } else {
        return i;
      }
    };

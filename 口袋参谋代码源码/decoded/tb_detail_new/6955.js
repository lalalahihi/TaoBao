var i = require("./2140.js");
var a = require("./4901.js");
var o = require("./2195.js");
var n = require("./8227.js");
var r = n("toStringTag");
var l = Object;
var c =
  o(
    (function () {
      return arguments;
    })(),
  ) === "Arguments";
function d(t, e) {
  try {
    return t[e];
  } catch (s) {}
}
module.exports = i
  ? o
  : function (t) {
      var e;
      var s;
      var i;
      if (t === undefined) {
        return "Undefined";
      } else if (t === null) {
        return "Null";
      } else if (typeof (s = d((e = l(t)), r)) == "string") {
        return s;
      } else if (c) {
        return o(e);
      } else if ((i = o(e)) === "Object" && a(e.callee)) {
        return "Arguments";
      } else {
        return i;
      }
    };

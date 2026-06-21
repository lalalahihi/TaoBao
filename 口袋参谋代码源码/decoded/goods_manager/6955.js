var r = require("./2140.js");
var i = require("./4901.js");
var s = require("./2195.js");
var a = require("./8227.js");
var o = a("toStringTag");
var l = Object;
var c =
  s(
    (function () {
      return arguments;
    })(),
  ) === "Arguments";
function u(e, t) {
  try {
    return e[t];
  } catch (n) {}
}
module.exports = r
  ? s
  : function (e) {
      var t;
      var n;
      var r;
      if (e === undefined) {
        return "Undefined";
      } else if (e === null) {
        return "Null";
      } else if (typeof (n = u((t = l(e)), o)) == "string") {
        return n;
      } else if (c) {
        return s(t);
      } else if ((r = s(t)) === "Object" && i(t.callee)) {
        return "Arguments";
      } else {
        return r;
      }
    };

var i = require("./9039.js");
var n = require("./4901.js");
var o = /#|\.prototype\./;
function r(t, e) {
  var a = c[s(t)];
  return a === l || (a !== d && (n(e) ? i(e) : !!e));
}
var s = (r.normalize = function (t) {
  return String(t).replace(o, ".").toLowerCase();
});
var c = (r.data = {});
var d = (r.NATIVE = "N");
var l = (r.POLYFILL = "P");
module.exports = r;

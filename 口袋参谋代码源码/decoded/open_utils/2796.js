var o = require("./9039.js");
var i = require("./4901.js");
var a = /#|\.prototype\./;
function r(t, e) {
  var n = c[s(t)];
  return n === l || (n !== d && (i(e) ? o(e) : !!e));
}
var s = (r.normalize = function (t) {
  return String(t).replace(a, ".").toLowerCase();
});
var c = (r.data = {});
var d = (r.NATIVE = "N");
var l = (r.POLYFILL = "P");
module.exports = r;

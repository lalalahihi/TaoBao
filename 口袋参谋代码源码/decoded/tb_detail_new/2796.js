var i = require("./9039.js");
var a = require("./4901.js");
var o = /#|\.prototype\./;
function n(t, e) {
  var s = l[r(t)];
  return s === d || (s !== c && (a(e) ? i(e) : !!e));
}
var r = (n.normalize = function (t) {
  return String(t).replace(o, ".").toLowerCase();
});
var l = (n.data = {});
var c = (n.NATIVE = "N");
var d = (n.POLYFILL = "P");
module.exports = n;

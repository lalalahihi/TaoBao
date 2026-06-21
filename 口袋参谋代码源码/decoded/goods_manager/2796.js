var r = require("./9039.js");
var i = require("./4901.js");
var s = /#|\.prototype\./;
function a(e, t) {
  var n = l[o(e)];
  return n === u || (n !== c && (i(t) ? r(t) : !!t));
}
var o = (a.normalize = function (e) {
  return String(e).replace(s, ".").toLowerCase();
});
var l = (a.data = {});
var c = (a.NATIVE = "N");
var u = (a.POLYFILL = "P");
module.exports = a;

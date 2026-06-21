var r = require("./9504.js");
var i = Error;
var s = r("".replace);
var a = (function (e) {
  return String(new i(e).stack);
})("zxcasd");
var o = /\n\s*at [^:]*:[^\n]*/;
var l = o.test(a);
module.exports = function (e, t) {
  if (l && typeof e == "string" && !i.prepareStackTrace) {
    while (t--) {
      e = s(e, o, "");
    }
  }
  return e;
};

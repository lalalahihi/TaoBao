var o = require("./9504.js");
var i = Error;
var a = o("".replace);
var r = (function (t) {
  return String(new i(t).stack);
})("zxcasd");
var s = /\n\s*at [^:]*:[^\n]*/;
var c = s.test(r);
module.exports = function (t, e) {
  if (c && typeof t == "string" && !i.prepareStackTrace) {
    while (e--) {
      t = a(t, s, "");
    }
  }
  return t;
};

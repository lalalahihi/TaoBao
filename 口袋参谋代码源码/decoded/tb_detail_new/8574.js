var i = require("./9504.js");
var a = Error;
var o = i("".replace);
var n = (function (t) {
  return String(new a(t).stack);
})("zxcasd");
var r = /\n\s*at [^:]*:[^\n]*/;
var l = r.test(n);
module.exports = function (t, e) {
  if (l && typeof t == "string" && !a.prepareStackTrace) {
    while (e--) {
      t = o(t, r, "");
    }
  }
  return t;
};

var i = require("./9504.js");
var n = Error;
var o = i("".replace);
var r = (function (t) {
  return String(new n(t).stack);
})("zxcasd");
var s = /\n\s*at [^:]*:[^\n]*/;
var c = s.test(r);
module.exports = function (t, e) {
  if (c && typeof t == "string" && !n.prepareStackTrace) {
    while (e--) {
      t = o(t, s, "");
    }
  }
  return t;
};

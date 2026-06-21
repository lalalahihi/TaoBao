var o = require("./5397.js");
var i = require("./5610.js");
var a = require("./6198.js");
function r(t) {
  return function (e, n, r) {
    var s = o(e);
    var c = a(s);
    if (c === 0) {
      return !t && -1;
    }
    var d;
    var l = i(r, c);
    if (t && n !== n) {
      while (c > l) {
        d = s[l++];
        if (d !== d) {
          return true;
        }
      }
    } else {
      for (; c > l; l++) {
        if ((t || l in s) && s[l] === n) {
          return t || l || 0;
        }
      }
    }
    return !t && -1;
  };
}
module.exports = {
  includes: r(true),
  indexOf: r(false),
};

var i = require("./5397.js");
var n = require("./5610.js");
var o = require("./6198.js");
function r(t) {
  return function (e, a, r) {
    var s = i(e);
    var c = o(s);
    if (c === 0) {
      return !t && -1;
    }
    var d;
    var l = n(r, c);
    if (t && a !== a) {
      while (c > l) {
        d = s[l++];
        if (d !== d) {
          return true;
        }
      }
    } else {
      for (; c > l; l++) {
        if ((t || l in s) && s[l] === a) {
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

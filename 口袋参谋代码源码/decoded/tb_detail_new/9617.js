var i = require("./5397.js");
var a = require("./5610.js");
var o = require("./6198.js");
function n(t) {
  return function (e, s, n) {
    var r = i(e);
    var l = o(r);
    if (l === 0) {
      return !t && -1;
    }
    var c;
    var d = a(n, l);
    if (t && s !== s) {
      while (l > d) {
        c = r[d++];
        if (c !== c) {
          return true;
        }
      }
    } else {
      for (; l > d; d++) {
        if ((t || d in r) && r[d] === s) {
          return t || d || 0;
        }
      }
    }
    return !t && -1;
  };
}
module.exports = {
  includes: n(true),
  indexOf: n(false),
};

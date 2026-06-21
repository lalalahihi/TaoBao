var r = require("./5397.js");
var i = require("./5610.js");
var s = require("./6198.js");
function a(e) {
  return function (t, n, a) {
    var o = r(t);
    var l = s(o);
    if (l === 0) {
      return !e && -1;
    }
    var c;
    var u = i(a, l);
    if (e && n !== n) {
      while (l > u) {
        c = o[u++];
        if (c !== c) {
          return true;
        }
      }
    } else {
      for (; l > u; u++) {
        if ((e || u in o) && o[u] === n) {
          return e || u || 0;
        }
      }
    }
    return !e && -1;
  };
}
module.exports = {
  includes: a(true),
  indexOf: a(false),
};

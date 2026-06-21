var r = require("./9504.js");
var i = require("./9297.js");
var s = require("./5397.js");
var a = require("./9617.js").indexOf;
var o = require("./421.js");
var l = r([].push);
module.exports = function (e, t) {
  var n;
  var r = s(e);
  var c = 0;
  var u = [];
  for (n in r) {
    if (!i(o, n) && i(r, n)) {
      l(u, n);
    }
  }
  while (t.length > c) {
    if (i(r, (n = t[c++]))) {
      if (!~a(u, n)) {
        l(u, n);
      }
    }
  }
  return u;
};

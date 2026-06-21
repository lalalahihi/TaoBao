var o = require("./9504.js");
var i = require("./9297.js");
var a = require("./5397.js");
var r = require("./9617.js").indexOf;
var s = require("./421.js");
var c = o([].push);
module.exports = function (t, e) {
  var n;
  var o = a(t);
  var d = 0;
  var l = [];
  for (n in o) {
    if (!i(s, n) && i(o, n)) {
      c(l, n);
    }
  }
  while (e.length > d) {
    if (i(o, (n = e[d++]))) {
      if (!~r(l, n)) {
        c(l, n);
      }
    }
  }
  return l;
};

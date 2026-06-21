var i = require("./9504.js");
var n = require("./9297.js");
var o = require("./5397.js");
var r = require("./9617.js").indexOf;
var s = require("./421.js");
var c = i([].push);
module.exports = function (t, e) {
  var a;
  var i = o(t);
  var d = 0;
  var l = [];
  for (a in i) {
    if (!n(s, a) && n(i, a)) {
      c(l, a);
    }
  }
  while (e.length > d) {
    if (n(i, (a = e[d++]))) {
      if (!~r(l, a)) {
        c(l, a);
      }
    }
  }
  return l;
};

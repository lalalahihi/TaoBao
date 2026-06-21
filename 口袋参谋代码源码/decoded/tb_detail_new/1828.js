var i = require("./9504.js");
var a = require("./9297.js");
var o = require("./5397.js");
var n = require("./9617.js").indexOf;
var r = require("./421.js");
var l = i([].push);
module.exports = function (t, e) {
  var s;
  var i = o(t);
  var c = 0;
  var d = [];
  for (s in i) {
    if (!a(r, s) && a(i, s)) {
      l(d, s);
    }
  }
  while (e.length > c) {
    if (a(i, (s = e[c++]))) {
      if (!~n(d, s)) {
        l(d, s);
      }
    }
  }
  return d;
};

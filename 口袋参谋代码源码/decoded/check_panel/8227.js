var i = require("./4576.js");
var n = require("./5745.js");
var o = require("./9297.js");
var r = require("./3392.js");
var s = require("./4495.js");
var c = require("./7040.js");
var d = i.Symbol;
var l = n("wks");
var p = c ? d.for || d : (d && d.withoutSetter) || r;
module.exports = function (t) {
  if (!o(l, t)) {
    l[t] = s && o(d, t) ? d[t] : p("Symbol." + t);
  }
  return l[t];
};

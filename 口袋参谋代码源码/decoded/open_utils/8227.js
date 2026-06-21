var o = require("./4576.js");
var i = require("./5745.js");
var a = require("./9297.js");
var r = require("./3392.js");
var s = require("./4495.js");
var c = require("./7040.js");
var d = o.Symbol;
var l = i("wks");
var p = c ? d.for || d : (d && d.withoutSetter) || r;
module.exports = function (t) {
  if (!a(l, t)) {
    l[t] = s && a(d, t) ? d[t] : p("Symbol." + t);
  }
  return l[t];
};

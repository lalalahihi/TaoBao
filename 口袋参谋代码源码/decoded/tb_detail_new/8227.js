var i = require("./4576.js");
var a = require("./5745.js");
var o = require("./9297.js");
var n = require("./3392.js");
var r = require("./4495.js");
var l = require("./7040.js");
var c = i.Symbol;
var d = a("wks");
var u = l ? c.for || c : (c && c.withoutSetter) || n;
module.exports = function (t) {
  if (!o(d, t)) {
    d[t] = r && o(c, t) ? c[t] : u("Symbol." + t);
  }
  return d[t];
};

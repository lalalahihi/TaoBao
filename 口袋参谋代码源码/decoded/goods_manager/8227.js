var r = require("./4576.js");
var i = require("./5745.js");
var s = require("./9297.js");
var a = require("./3392.js");
var o = require("./4495.js");
var l = require("./7040.js");
var c = r.Symbol;
var u = i("wks");
var d = l ? c.for || c : (c && c.withoutSetter) || a;
module.exports = function (e) {
  if (!s(u, e)) {
    u[e] = o && s(c, e) ? c[e] : d("Symbol." + e);
  }
  return u[e];
};

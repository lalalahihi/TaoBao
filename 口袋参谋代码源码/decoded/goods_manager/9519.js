var r;
var i;
var s = require("./4576.js");
var a = require("./2839.js");
var o = s.process;
var l = s.Deno;
var c = (o && o.versions) || (l && l.version);
var u = c && c.v8;
if (u) {
  r = u.split(".");
  i = r[0] > 0 && r[0] < 4 ? 1 : +(r[0] + r[1]);
}
if (!i && a) {
  r = a.match(/Edge\/(\d+)/);
  if (!r || r[1] >= 74) {
    r = a.match(/Chrome\/(\d+)/);
    if (r) {
      i = +r[1];
    }
  }
}
module.exports = i;

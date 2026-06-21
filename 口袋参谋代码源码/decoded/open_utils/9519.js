var o;
var i;
var a = require("./4576.js");
var r = require("./2839.js");
var s = a.process;
var c = a.Deno;
var d = (s && s.versions) || (c && c.version);
var l = d && d.v8;
if (l) {
  o = l.split(".");
  i = o[0] > 0 && o[0] < 4 ? 1 : +(o[0] + o[1]);
}
if (!i && r) {
  o = r.match(/Edge\/(\d+)/);
  if (!o || o[1] >= 74) {
    o = r.match(/Chrome\/(\d+)/);
    if (o) {
      i = +o[1];
    }
  }
}
module.exports = i;

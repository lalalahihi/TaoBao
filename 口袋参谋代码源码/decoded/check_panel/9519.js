var i;
var n;
var o = require("./4576.js");
var r = require("./2839.js");
var s = o.process;
var c = o.Deno;
var d = (s && s.versions) || (c && c.version);
var l = d && d.v8;
if (l) {
  i = l.split(".");
  n = i[0] > 0 && i[0] < 4 ? 1 : +(i[0] + i[1]);
}
if (!n && r) {
  i = r.match(/Edge\/(\d+)/);
  if (!i || i[1] >= 74) {
    i = r.match(/Chrome\/(\d+)/);
    if (i) {
      n = +i[1];
    }
  }
}
module.exports = n;

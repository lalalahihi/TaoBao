var i;
var a;
var o = require("./4576.js");
var n = require("./2839.js");
var r = o.process;
var l = o.Deno;
var c = (r && r.versions) || (l && l.version);
var d = c && c.v8;
if (d) {
  i = d.split(".");
  a = i[0] > 0 && i[0] < 4 ? 1 : +(i[0] + i[1]);
}
if (!a && n) {
  i = n.match(/Edge\/(\d+)/);
  if (!i || i[1] >= 74) {
    i = n.match(/Chrome\/(\d+)/);
    if (i) {
      a = +i[1];
    }
  }
}
module.exports = a;

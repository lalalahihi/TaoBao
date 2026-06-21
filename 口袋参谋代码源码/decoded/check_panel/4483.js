var i;
var n;
var o;
var r;
var s = require("./4576.js");
var c = require("./9429.js");
var d = require("./1548.js");
var l = s.structuredClone;
var p = s.ArrayBuffer;
var u = s.MessageChannel;
var m = false;
if (d) {
  m = function (t) {
    l(t, {
      transfer: [t],
    });
  };
} else if (p) {
  try {
    if (!u) {
      i = c("worker_threads");
      if (i) {
        u = i.MessageChannel;
      }
    }
    if (u) {
      n = new u();
      o = new p(2);
      r = function (t) {
        n.port1.postMessage(null, [t]);
      };
      if (o.byteLength === 2) {
        r(o);
        if (o.byteLength === 0) {
          m = r;
        }
      }
    }
  } catch (g) {}
}
module.exports = m;

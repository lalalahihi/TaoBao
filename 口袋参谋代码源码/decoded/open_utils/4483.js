var o;
var i;
var a;
var r;
var s = require("./4576.js");
var c = require("./9429.js");
var d = require("./1548.js");
var l = s.structuredClone;
var p = s.ArrayBuffer;
var u = s.MessageChannel;
var g = false;
if (d) {
  g = function (t) {
    l(t, {
      transfer: [t],
    });
  };
} else if (p) {
  try {
    if (!u) {
      o = c("worker_threads");
      if (o) {
        u = o.MessageChannel;
      }
    }
    if (u) {
      i = new u();
      a = new p(2);
      r = function (t) {
        i.port1.postMessage(null, [t]);
      };
      if (a.byteLength === 2) {
        r(a);
        if (a.byteLength === 0) {
          g = r;
        }
      }
    }
  } catch (f) {}
}
module.exports = g;

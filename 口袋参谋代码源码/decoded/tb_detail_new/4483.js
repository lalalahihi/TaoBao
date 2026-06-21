var i;
var a;
var o;
var n;
var r = require("./4576.js");
var l = require("./9429.js");
var c = require("./1548.js");
var d = r.structuredClone;
var u = r.ArrayBuffer;
var p = r.MessageChannel;
var h = false;
if (c) {
  h = function (t) {
    d(t, {
      transfer: [t],
    });
  };
} else if (u) {
  try {
    if (!p) {
      i = l("worker_threads");
      if (i) {
        p = i.MessageChannel;
      }
    }
    if (p) {
      a = new p();
      o = new u(2);
      n = function (t) {
        a.port1.postMessage(null, [t]);
      };
      if (o.byteLength === 2) {
        n(o);
        if (o.byteLength === 0) {
          h = n;
        }
      }
    }
  } catch (g) {}
}
module.exports = h;

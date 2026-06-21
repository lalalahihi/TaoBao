var r;
var i;
var s;
var a;
var o = require("./4576.js");
var l = require("./9429.js");
var c = require("./1548.js");
var u = o.structuredClone;
var d = o.ArrayBuffer;
var p = o.MessageChannel;
var h = false;
if (c) {
  h = function (e) {
    u(e, {
      transfer: [e],
    });
  };
} else if (d) {
  try {
    if (!p) {
      r = l("worker_threads");
      if (r) {
        p = r.MessageChannel;
      }
    }
    if (p) {
      i = new p();
      s = new d(2);
      a = function (e) {
        i.port1.postMessage(null, [e]);
      };
      if (s.byteLength === 2) {
        a(s);
        if (s.byteLength === 0) {
          h = a;
        }
      }
    }
  } catch (f) {}
}
module.exports = h;

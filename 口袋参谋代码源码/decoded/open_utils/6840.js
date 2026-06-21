var o = require("./4901.js");
var i = require("./4913.js");
var a = require("./283.js");
var r = require("./9433.js");
module.exports = function (t, e, n, s) {
  s ||= {};
  var c = s.enumerable;
  var d = s.name !== undefined ? s.name : e;
  if (o(n)) {
    a(n, d, s);
  }
  if (s.global) {
    if (c) {
      t[e] = n;
    } else {
      r(e, n);
    }
  } else {
    try {
      if (s.unsafe) {
        if (t[e]) {
          c = true;
        }
      } else {
        delete t[e];
      }
    } catch (l) {}
    if (c) {
      t[e] = n;
    } else {
      i.f(t, e, {
        value: n,
        enumerable: false,
        configurable: !s.nonConfigurable,
        writable: !s.nonWritable,
      });
    }
  }
  return t;
};

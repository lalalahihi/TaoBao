var i = require("./4901.js");
var n = require("./4913.js");
var o = require("./283.js");
var r = require("./9433.js");
module.exports = function (t, e, a, s) {
  s ||= {};
  var c = s.enumerable;
  var d = s.name !== undefined ? s.name : e;
  if (i(a)) {
    o(a, d, s);
  }
  if (s.global) {
    if (c) {
      t[e] = a;
    } else {
      r(e, a);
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
      t[e] = a;
    } else {
      n.f(t, e, {
        value: a,
        enumerable: false,
        configurable: !s.nonConfigurable,
        writable: !s.nonWritable,
      });
    }
  }
  return t;
};

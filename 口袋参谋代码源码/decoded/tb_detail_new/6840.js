var i = require("./4901.js");
var a = require("./4913.js");
var o = require("./283.js");
var n = require("./9433.js");
module.exports = function (t, e, s, r) {
  r ||= {};
  var l = r.enumerable;
  var c = r.name !== undefined ? r.name : e;
  if (i(s)) {
    o(s, c, r);
  }
  if (r.global) {
    if (l) {
      t[e] = s;
    } else {
      n(e, s);
    }
  } else {
    try {
      if (r.unsafe) {
        if (t[e]) {
          l = true;
        }
      } else {
        delete t[e];
      }
    } catch (d) {}
    if (l) {
      t[e] = s;
    } else {
      a.f(t, e, {
        value: s,
        enumerable: false,
        configurable: !r.nonConfigurable,
        writable: !r.nonWritable,
      });
    }
  }
  return t;
};

var r = require("./4901.js");
var i = require("./4913.js");
var s = require("./283.js");
var a = require("./9433.js");
module.exports = function (e, t, n, o) {
  o ||= {};
  var l = o.enumerable;
  var c = o.name !== undefined ? o.name : t;
  if (r(n)) {
    s(n, c, o);
  }
  if (o.global) {
    if (l) {
      e[t] = n;
    } else {
      a(t, n);
    }
  } else {
    try {
      if (o.unsafe) {
        if (e[t]) {
          l = true;
        }
      } else {
        delete e[t];
      }
    } catch (u) {}
    if (l) {
      e[t] = n;
    } else {
      i.f(e, t, {
        value: n,
        enumerable: false,
        configurable: !o.nonConfigurable,
        writable: !o.nonWritable,
      });
    }
  }
  return e;
};

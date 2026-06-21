var o;
var i;
var a;
var r = require("./8622.js");
var s = require("./4576.js");
var c = require("./34.js");
var d = require("./6699.js");
var l = require("./9297.js");
var p = require("./7629.js");
var u = require("./6119.js");
var g = require("./421.js");
var f = "Object already initialized";
var m = s.TypeError;
var h = s.WeakMap;
function w(t) {
  if (a(t)) {
    return i(t);
  } else {
    return o(t, {});
  }
}
function b(t) {
  return function (e) {
    var n;
    if (!c(e) || (n = i(e)).type !== t) {
      throw new m("Incompatible receiver, " + t + " required");
    }
    return n;
  };
}
if (r || p.state) {
  var y = (p.state ||= new h());
  y.get = y.get;
  y.has = y.has;
  y.set = y.set;
  o = function (t, e) {
    if (y.has(t)) {
      throw new m(f);
    }
    e.facade = t;
    y.set(t, e);
    return e;
  };
  i = function (t) {
    return y.get(t) || {};
  };
  a = function (t) {
    return y.has(t);
  };
} else {
  var v = u("state");
  g[v] = true;
  o = function (t, e) {
    if (l(t, v)) {
      throw new m(f);
    }
    e.facade = t;
    d(t, v, e);
    return e;
  };
  i = function (t) {
    if (l(t, v)) {
      return t[v];
    } else {
      return {};
    }
  };
  a = function (t) {
    return l(t, v);
  };
}
module.exports = {
  set: o,
  get: i,
  has: a,
  enforce: w,
  getterFor: b,
};

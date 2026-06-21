var r;
var i;
var s;
var a = require("./8622.js");
var o = require("./4576.js");
var l = require("./34.js");
var c = require("./6699.js");
var u = require("./9297.js");
var d = require("./7629.js");
var p = require("./6119.js");
var h = require("./421.js");
var f = "Object already initialized";
var m = o.TypeError;
var g = o.WeakMap;
function y(e) {
  if (s(e)) {
    return i(e);
  } else {
    return r(e, {});
  }
}
function _(e) {
  return function (t) {
    var n;
    if (!l(t) || (n = i(t)).type !== e) {
      throw new m("Incompatible receiver, " + e + " required");
    }
    return n;
  };
}
if (a || d.state) {
  var w = (d.state ||= new g());
  w.get = w.get;
  w.has = w.has;
  w.set = w.set;
  r = function (e, t) {
    if (w.has(e)) {
      throw new m(f);
    }
    t.facade = e;
    w.set(e, t);
    return t;
  };
  i = function (e) {
    return w.get(e) || {};
  };
  s = function (e) {
    return w.has(e);
  };
} else {
  var b = p("state");
  h[b] = true;
  r = function (e, t) {
    if (u(e, b)) {
      throw new m(f);
    }
    t.facade = e;
    c(e, b, t);
    return t;
  };
  i = function (e) {
    if (u(e, b)) {
      return e[b];
    } else {
      return {};
    }
  };
  s = function (e) {
    return u(e, b);
  };
}
module.exports = {
  set: r,
  get: i,
  has: s,
  enforce: y,
  getterFor: _,
};

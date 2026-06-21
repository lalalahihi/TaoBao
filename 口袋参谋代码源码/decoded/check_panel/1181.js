var i;
var n;
var o;
var r = require("./8622.js");
var s = require("./4576.js");
var c = require("./34.js");
var d = require("./6699.js");
var l = require("./9297.js");
var p = require("./7629.js");
var u = require("./6119.js");
var m = require("./421.js");
var g = "Object already initialized";
var f = s.TypeError;
var h = s.WeakMap;
function b(t) {
  if (o(t)) {
    return n(t);
  } else {
    return i(t, {});
  }
}
function x(t) {
  return function (e) {
    var a;
    if (!c(e) || (a = n(e)).type !== t) {
      throw new f("Incompatible receiver, " + t + " required");
    }
    return a;
  };
}
if (r || p.state) {
  var v = (p.state ||= new h());
  v.get = v.get;
  v.has = v.has;
  v.set = v.set;
  i = function (t, e) {
    if (v.has(t)) {
      throw new f(g);
    }
    e.facade = t;
    v.set(t, e);
    return e;
  };
  n = function (t) {
    return v.get(t) || {};
  };
  o = function (t) {
    return v.has(t);
  };
} else {
  var y = u("state");
  m[y] = true;
  i = function (t, e) {
    if (l(t, y)) {
      throw new f(g);
    }
    e.facade = t;
    d(t, y, e);
    return e;
  };
  n = function (t) {
    if (l(t, y)) {
      return t[y];
    } else {
      return {};
    }
  };
  o = function (t) {
    return l(t, y);
  };
}
module.exports = {
  set: i,
  get: n,
  has: o,
  enforce: b,
  getterFor: x,
};

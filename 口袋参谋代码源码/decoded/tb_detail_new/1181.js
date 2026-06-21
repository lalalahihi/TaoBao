var i;
var a;
var o;
var n = require("./8622.js");
var r = require("./4576.js");
var l = require("./34.js");
var c = require("./6699.js");
var d = require("./9297.js");
var u = require("./7629.js");
var p = require("./6119.js");
var h = require("./421.js");
var g = "Object already initialized";
var m = r.TypeError;
var f = r.WeakMap;
function _(t) {
  if (o(t)) {
    return a(t);
  } else {
    return i(t, {});
  }
}
function w(t) {
  return function (e) {
    var s;
    if (!l(e) || (s = a(e)).type !== t) {
      throw new m("Incompatible receiver, " + t + " required");
    }
    return s;
  };
}
if (n || u.state) {
  var y = (u.state ||= new f());
  y.get = y.get;
  y.has = y.has;
  y.set = y.set;
  i = function (t, e) {
    if (y.has(t)) {
      throw new m(g);
    }
    e.facade = t;
    y.set(t, e);
    return e;
  };
  a = function (t) {
    return y.get(t) || {};
  };
  o = function (t) {
    return y.has(t);
  };
} else {
  var b = p("state");
  h[b] = true;
  i = function (t, e) {
    if (d(t, b)) {
      throw new m(g);
    }
    e.facade = t;
    c(t, b, e);
    return e;
  };
  a = function (t) {
    if (d(t, b)) {
      return t[b];
    } else {
      return {};
    }
  };
  o = function (t) {
    return d(t, b);
  };
}
module.exports = {
  set: i,
  get: a,
  has: o,
  enforce: _,
  getterFor: w,
};

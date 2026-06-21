var r;
var i;
var s;
var a = require("./7811.js");
var o = require("./3724.js");
var l = require("./4576.js");
var c = require("./4901.js");
var u = require("./34.js");
var d = require("./9297.js");
var p = require("./6955.js");
var h = require("./6823.js");
var f = require("./6699.js");
var m = require("./6840.js");
var g = require("./2106.js");
var y = require("./1625.js");
var _ = require("./2787.js");
var w = require("./2967.js");
var b = require("./8227.js");
var v = require("./3392.js");
var k = require("./1181.js");
var S = k.enforce;
var x = k.get;
var C = l.Int8Array;
var E = C && C.prototype;
var I = l.Uint8ClampedArray;
var T = I && I.prototype;
var A = C && _(C);
var P = E && _(E);
var D = Object.prototype;
var M = l.TypeError;
var O = b("toStringTag");
var L = v("TYPED_ARRAY_TAG");
var R = "TypedArrayConstructor";
var N = a && !!w && p(l.opera) !== "Opera";
var q = false;
var j = {
  Int8Array: 1,
  Uint8Array: 1,
  Uint8ClampedArray: 1,
  Int16Array: 2,
  Uint16Array: 2,
  Int32Array: 4,
  Uint32Array: 4,
  Float32Array: 4,
  Float64Array: 8,
};
var F = {
  BigInt64Array: 8,
  BigUint64Array: 8,
};
function U(e) {
  if (!u(e)) {
    return false;
  }
  var t = p(e);
  return t === "DataView" || d(j, t) || d(F, t);
}
function B(e) {
  var t = _(e);
  if (u(t)) {
    var n = x(t);
    if (n && d(n, R)) {
      return n[R];
    } else {
      return B(t);
    }
  }
}
function $(e) {
  if (!u(e)) {
    return false;
  }
  var t = p(e);
  return d(j, t) || d(F, t);
}
function V(e) {
  if ($(e)) {
    return e;
  }
  throw new M("Target is not a typed array");
}
function z(e) {
  if (c(e) && (!w || y(A, e))) {
    return e;
  }
  throw new M(h(e) + " is not a typed array constructor");
}
function W(e, t, n, r) {
  if (o) {
    if (n) {
      for (var i in j) {
        var s = l[i];
        if (s && d(s.prototype, e)) {
          try {
            delete s.prototype[e];
          } catch (a) {
            try {
              s.prototype[e] = t;
            } catch (c) {}
          }
        }
      }
    }
    if (!P[e] || !!n) {
      m(P, e, n ? t : (N && E[e]) || t, r);
    }
  }
}
function K(e, t, n) {
  var r;
  var i;
  if (o) {
    if (w) {
      if (n) {
        for (r in j) {
          i = l[r];
          if (i && d(i, e)) {
            try {
              delete i[e];
            } catch (s) {}
          }
        }
      }
      if (A[e] && !n) {
        return;
      }
      try {
        return m(A, e, n ? t : (N && A[e]) || t);
      } catch (s) {}
    }
    for (r in j) {
      i = l[r];
      if (!!i && (!i[e] || !!n)) {
        m(i, e, t);
      }
    }
  }
}
for (r in j) {
  i = l[r];
  s = i && i.prototype;
  if (s) {
    S(s)[R] = i;
  } else {
    N = false;
  }
}
for (r in F) {
  i = l[r];
  s = i && i.prototype;
  if (s) {
    S(s)[R] = i;
  }
}
if (
  (!N || !c(A) || A === Function.prototype) &&
  ((A = function () {
    throw new M("Incorrect invocation");
  }),
  N)
) {
  for (r in j) {
    if (l[r]) {
      w(l[r], A);
    }
  }
}
if ((!N || !P || P === D) && ((P = A.prototype), N)) {
  for (r in j) {
    if (l[r]) {
      w(l[r].prototype, P);
    }
  }
}
if (N && _(T) !== P) {
  w(T, P);
}
if (o && !d(P, O)) {
  q = true;
  g(P, O, {
    configurable: true,
    get: function () {
      if (u(this)) {
        return this[L];
      } else {
        return undefined;
      }
    },
  });
  for (r in j) {
    if (l[r]) {
      f(l[r], L, r);
    }
  }
}
module.exports = {
  NATIVE_ARRAY_BUFFER_VIEWS: N,
  TYPED_ARRAY_TAG: q && L,
  aTypedArray: V,
  aTypedArrayConstructor: z,
  exportTypedArrayMethod: W,
  exportTypedArrayStaticMethod: K,
  getTypedArrayConstructor: B,
  isView: U,
  isTypedArray: $,
  TypedArray: A,
  TypedArrayPrototype: P,
};

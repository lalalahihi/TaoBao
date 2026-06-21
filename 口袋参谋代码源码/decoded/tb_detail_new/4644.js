var i;
var a;
var o;
var n = require("./7811.js");
var r = require("./3724.js");
var l = require("./4576.js");
var c = require("./4901.js");
var d = require("./34.js");
var u = require("./9297.js");
var p = require("./6955.js");
var h = require("./6823.js");
var g = require("./6699.js");
var m = require("./6840.js");
var f = require("./2106.js");
var _ = require("./1625.js");
var w = require("./2787.js");
var y = require("./2967.js");
var b = require("./8227.js");
var v = require("./3392.js");
var x = require("./1181.js");
var C = x.enforce;
var k = x.get;
var S = l.Int8Array;
var I = S && S.prototype;
var P = l.Uint8ClampedArray;
var D = P && P.prototype;
var T = S && w(S);
var E = I && w(I);
var L = Object.prototype;
var $ = l.TypeError;
var A = b("toStringTag");
var M = v("TYPED_ARRAY_TAG");
var O = "TypedArrayConstructor";
var N = n && !!y && p(l.opera) !== "Opera";
var j = false;
var R = {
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
var U = {
  BigInt64Array: 8,
  BigUint64Array: 8,
};
function z(t) {
  if (!d(t)) {
    return false;
  }
  var e = p(t);
  return e === "DataView" || u(R, e) || u(U, e);
}
function F(t) {
  var e = w(t);
  if (d(e)) {
    var s = k(e);
    if (s && u(s, O)) {
      return s[O];
    } else {
      return F(e);
    }
  }
}
function B(t) {
  if (!d(t)) {
    return false;
  }
  var e = p(t);
  return u(R, e) || u(U, e);
}
function V(t) {
  if (B(t)) {
    return t;
  }
  throw new $("Target is not a typed array");
}
function W(t) {
  if (c(t) && (!y || _(T, t))) {
    return t;
  }
  throw new $(h(t) + " is not a typed array constructor");
}
function K(t, e, s, i) {
  if (r) {
    if (s) {
      for (var a in R) {
        var o = l[a];
        if (o && u(o.prototype, t)) {
          try {
            delete o.prototype[t];
          } catch (n) {
            try {
              o.prototype[t] = e;
            } catch (c) {}
          }
        }
      }
    }
    if (!E[t] || !!s) {
      m(E, t, s ? e : (N && I[t]) || e, i);
    }
  }
}
function q(t, e, s) {
  var i;
  var a;
  if (r) {
    if (y) {
      if (s) {
        for (i in R) {
          a = l[i];
          if (a && u(a, t)) {
            try {
              delete a[t];
            } catch (o) {}
          }
        }
      }
      if (T[t] && !s) {
        return;
      }
      try {
        return m(T, t, s ? e : (N && T[t]) || e);
      } catch (o) {}
    }
    for (i in R) {
      a = l[i];
      if (!!a && (!a[t] || !!s)) {
        m(a, t, e);
      }
    }
  }
}
for (i in R) {
  a = l[i];
  o = a && a.prototype;
  if (o) {
    C(o)[O] = a;
  } else {
    N = false;
  }
}
for (i in U) {
  a = l[i];
  o = a && a.prototype;
  if (o) {
    C(o)[O] = a;
  }
}
if (
  (!N || !c(T) || T === Function.prototype) &&
  ((T = function () {
    throw new $("Incorrect invocation");
  }),
  N)
) {
  for (i in R) {
    if (l[i]) {
      y(l[i], T);
    }
  }
}
if ((!N || !E || E === L) && ((E = T.prototype), N)) {
  for (i in R) {
    if (l[i]) {
      y(l[i].prototype, E);
    }
  }
}
if (N && w(D) !== E) {
  y(D, E);
}
if (r && !u(E, A)) {
  j = true;
  f(E, A, {
    configurable: true,
    get: function () {
      if (d(this)) {
        return this[M];
      } else {
        return undefined;
      }
    },
  });
  for (i in R) {
    if (l[i]) {
      g(l[i], M, i);
    }
  }
}
module.exports = {
  NATIVE_ARRAY_BUFFER_VIEWS: N,
  TYPED_ARRAY_TAG: j && M,
  aTypedArray: V,
  aTypedArrayConstructor: W,
  exportTypedArrayMethod: K,
  exportTypedArrayStaticMethod: q,
  getTypedArrayConstructor: F,
  isView: z,
  isTypedArray: B,
  TypedArray: T,
  TypedArrayPrototype: E,
};

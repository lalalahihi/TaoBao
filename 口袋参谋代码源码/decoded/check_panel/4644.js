var i;
var n;
var o;
var r = require("./7811.js");
var s = require("./3724.js");
var c = require("./4576.js");
var d = require("./4901.js");
var l = require("./34.js");
var p = require("./9297.js");
var u = require("./6955.js");
var m = require("./6823.js");
var g = require("./6699.js");
var f = require("./6840.js");
var h = require("./2106.js");
var b = require("./1625.js");
var x = require("./2787.js");
var v = require("./2967.js");
var y = require("./8227.js");
var w = require("./3392.js");
var k = require("./1181.js");
var _ = k.enforce;
var C = k.get;
var S = c.Int8Array;
var T = S && S.prototype;
var I = c.Uint8ClampedArray;
var z = I && I.prototype;
var A = S && x(S);
var P = T && x(T);
var E = Object.prototype;
var M = c.TypeError;
var $ = y("toStringTag");
var j = w("TYPED_ARRAY_TAG");
var O = "TypedArrayConstructor";
var L = r && !!v && u(c.opera) !== "Opera";
var D = false;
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
var q = {
  BigInt64Array: 8,
  BigUint64Array: 8,
};
function N(t) {
  if (!l(t)) {
    return false;
  }
  var e = u(t);
  return e === "DataView" || p(R, e) || p(q, e);
}
function U(t) {
  var e = x(t);
  if (l(e)) {
    var a = C(e);
    if (a && p(a, O)) {
      return a[O];
    } else {
      return U(e);
    }
  }
}
function F(t) {
  if (!l(t)) {
    return false;
  }
  var e = u(t);
  return p(R, e) || p(q, e);
}
function B(t) {
  if (F(t)) {
    return t;
  }
  throw new M("Target is not a typed array");
}
function V(t) {
  if (d(t) && (!v || b(A, t))) {
    return t;
  }
  throw new M(m(t) + " is not a typed array constructor");
}
function W(t, e, a, i) {
  if (s) {
    if (a) {
      for (var n in R) {
        var o = c[n];
        if (o && p(o.prototype, t)) {
          try {
            delete o.prototype[t];
          } catch (r) {
            try {
              o.prototype[t] = e;
            } catch (d) {}
          }
        }
      }
    }
    if (!P[t] || !!a) {
      f(P, t, a ? e : (L && T[t]) || e, i);
    }
  }
}
function H(t, e, a) {
  var i;
  var n;
  if (s) {
    if (v) {
      if (a) {
        for (i in R) {
          n = c[i];
          if (n && p(n, t)) {
            try {
              delete n[t];
            } catch (o) {}
          }
        }
      }
      if (A[t] && !a) {
        return;
      }
      try {
        return f(A, t, a ? e : (L && A[t]) || e);
      } catch (o) {}
    }
    for (i in R) {
      n = c[i];
      if (!!n && (!n[t] || !!a)) {
        f(n, t, e);
      }
    }
  }
}
for (i in R) {
  n = c[i];
  o = n && n.prototype;
  if (o) {
    _(o)[O] = n;
  } else {
    L = false;
  }
}
for (i in q) {
  n = c[i];
  o = n && n.prototype;
  if (o) {
    _(o)[O] = n;
  }
}
if (
  (!L || !d(A) || A === Function.prototype) &&
  ((A = function () {
    throw new M("Incorrect invocation");
  }),
  L)
) {
  for (i in R) {
    if (c[i]) {
      v(c[i], A);
    }
  }
}
if ((!L || !P || P === E) && ((P = A.prototype), L)) {
  for (i in R) {
    if (c[i]) {
      v(c[i].prototype, P);
    }
  }
}
if (L && x(z) !== P) {
  v(z, P);
}
if (s && !p(P, $)) {
  D = true;
  h(P, $, {
    configurable: true,
    get: function () {
      if (l(this)) {
        return this[j];
      } else {
        return undefined;
      }
    },
  });
  for (i in R) {
    if (c[i]) {
      g(c[i], j, i);
    }
  }
}
module.exports = {
  NATIVE_ARRAY_BUFFER_VIEWS: L,
  TYPED_ARRAY_TAG: D && j,
  aTypedArray: B,
  aTypedArrayConstructor: V,
  exportTypedArrayMethod: W,
  exportTypedArrayStaticMethod: H,
  getTypedArrayConstructor: U,
  isView: N,
  isTypedArray: F,
  TypedArray: A,
  TypedArrayPrototype: P,
};

var o;
var i;
var a;
var r = require("./7811.js");
var s = require("./3724.js");
var c = require("./4576.js");
var d = require("./4901.js");
var l = require("./34.js");
var p = require("./9297.js");
var u = require("./6955.js");
var g = require("./6823.js");
var f = require("./6699.js");
var m = require("./6840.js");
var h = require("./2106.js");
var w = require("./1625.js");
var b = require("./2787.js");
var y = require("./2967.js");
var v = require("./8227.js");
var x = require("./3392.js");
var C = require("./1181.js");
var k = C.enforce;
var _ = C.get;
var A = c.Int8Array;
var S = A && A.prototype;
var I = c.Uint8ClampedArray;
var T = I && I.prototype;
var E = A && b(A);
var L = S && b(S);
var P = Object.prototype;
var U = c.TypeError;
var $ = v("toStringTag");
var j = x("TYPED_ARRAY_TAG");
var M = "TypedArrayConstructor";
var N = r && !!y && u(c.opera) !== "Opera";
var O = false;
var V = {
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
var z = {
  BigInt64Array: 8,
  BigUint64Array: 8,
};
function R(t) {
  if (!l(t)) {
    return false;
  }
  var e = u(t);
  return e === "DataView" || p(V, e) || p(z, e);
}
function D(t) {
  var e = b(t);
  if (l(e)) {
    var n = _(e);
    if (n && p(n, M)) {
      return n[M];
    } else {
      return D(e);
    }
  }
}
function W(t) {
  if (!l(t)) {
    return false;
  }
  var e = u(t);
  return p(V, e) || p(z, e);
}
function B(t) {
  if (W(t)) {
    return t;
  }
  throw new U("Target is not a typed array");
}
function F(t) {
  if (d(t) && (!y || w(E, t))) {
    return t;
  }
  throw new U(g(t) + " is not a typed array constructor");
}
function q(t, e, n, o) {
  if (s) {
    if (n) {
      for (var i in V) {
        var a = c[i];
        if (a && p(a.prototype, t)) {
          try {
            delete a.prototype[t];
          } catch (r) {
            try {
              a.prototype[t] = e;
            } catch (d) {}
          }
        }
      }
    }
    if (!L[t] || !!n) {
      m(L, t, n ? e : (N && S[t]) || e, o);
    }
  }
}
function H(t, e, n) {
  var o;
  var i;
  if (s) {
    if (y) {
      if (n) {
        for (o in V) {
          i = c[o];
          if (i && p(i, t)) {
            try {
              delete i[t];
            } catch (a) {}
          }
        }
      }
      if (E[t] && !n) {
        return;
      }
      try {
        return m(E, t, n ? e : (N && E[t]) || e);
      } catch (a) {}
    }
    for (o in V) {
      i = c[o];
      if (!!i && (!i[t] || !!n)) {
        m(i, t, e);
      }
    }
  }
}
for (o in V) {
  i = c[o];
  a = i && i.prototype;
  if (a) {
    k(a)[M] = i;
  } else {
    N = false;
  }
}
for (o in z) {
  i = c[o];
  a = i && i.prototype;
  if (a) {
    k(a)[M] = i;
  }
}
if (
  (!N || !d(E) || E === Function.prototype) &&
  ((E = function () {
    throw new U("Incorrect invocation");
  }),
  N)
) {
  for (o in V) {
    if (c[o]) {
      y(c[o], E);
    }
  }
}
if ((!N || !L || L === P) && ((L = E.prototype), N)) {
  for (o in V) {
    if (c[o]) {
      y(c[o].prototype, L);
    }
  }
}
if (N && b(T) !== L) {
  y(T, L);
}
if (s && !p(L, $)) {
  O = true;
  h(L, $, {
    configurable: true,
    get: function () {
      if (l(this)) {
        return this[j];
      } else {
        return undefined;
      }
    },
  });
  for (o in V) {
    if (c[o]) {
      f(c[o], j, o);
    }
  }
}
module.exports = {
  NATIVE_ARRAY_BUFFER_VIEWS: N,
  TYPED_ARRAY_TAG: O && j,
  aTypedArray: B,
  aTypedArrayConstructor: F,
  exportTypedArrayMethod: q,
  exportTypedArrayStaticMethod: H,
  getTypedArrayConstructor: D,
  isView: R,
  isTypedArray: W,
  TypedArray: E,
  TypedArrayPrototype: L,
};

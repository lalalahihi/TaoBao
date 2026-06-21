require.d(exports, {
  Iu: function () {
    return a;
  },
  iR: function () {
    return d;
  },
});
require("./6573.js");
require("./8100.js");
require("./7936.js");
let r = null;
async function i() {
  if (r) {
    return r;
  }
  try {
    const e = await Promise.resolve().then(require.bind(require, 1353));
    r = e.default || e;
    return r;
  } catch (e) {
    throw new Error("SparkMD5 库加载失败，请检查文件是否存在");
  }
}
class s {
  static async calculateArrayBufferMD5(e) {
    if (!e || !(e instanceof ArrayBuffer)) {
      throw new Error("参数必须是 ArrayBuffer 类型");
    }
    try {
      const t = await i();
      return t.ArrayBuffer.hash(e);
    } catch (t) {
      throw t;
    }
  }
  static async calculateBlobMD5(e) {
    if (!e || !(e instanceof Blob)) {
      throw new Error("参数必须是 Blob 类型");
    }
    try {
      const t = await e.arrayBuffer();
      return this.calculateArrayBufferMD5(t);
    } catch (t) {
      throw t;
    }
  }
  static async calculateStringMD5(e) {
    if (typeof e !== "string") {
      throw new Error("参数必须是字符串类型");
    }
    try {
      const t = await i();
      return t.hash(e);
    } catch (t) {
      throw t;
    }
  }
  static async calculateLargeFileMD5(e, t = null, n = 2097152) {
    if (!e || !(e instanceof Blob)) {
      throw new Error("参数必须是 Blob 类型");
    }
    const r = await i();
    return new Promise((i, s) => {
      try {
        const o = new r.ArrayBuffer();
        const l = new FileReader();
        const c = Math.ceil(e.size / n);
        let u = 0;
        function d() {
          const t = u * n;
          const r = Math.min(t + n, e.size);
          l.readAsArrayBuffer(e.slice(t, r));
        }
        l.onload = (e) => {
          try {
            o.append(e.target.result);
            u++;
            if (t && typeof t === "function") {
              const e = Math.round((u / c) * 100);
              t(e);
            }
            if (u < c) {
              d();
            } else {
              const e = o.end();
              i(e);
            }
          } catch (n) {
            s(n);
          }
        };
        l.onerror = (e) => {
          s(e);
        };
        d();
      } catch (a) {
        s(a);
      }
    });
  }
  static async calculateFileMD5(e, t = {}) {
    const { onProgress: n = null, largeFileThreshold: r = 10485760 } = t;
    if (!e || !(e instanceof Blob)) {
      throw new Error("参数必须是 Blob 类型");
    }
    if (e.size < r) {
      return this.calculateBlobMD5(e);
    } else {
      return this.calculateLargeFileMD5(e, n);
    }
  }
}
const a = s.calculateArrayBufferMD5.bind(s);
s.calculateBlobMD5.bind(s);
s.calculateStringMD5.bind(s);
s.calculateLargeFileMD5.bind(s);
s.calculateFileMD5.bind(s);
require("./4114.js");
require("./7467.js");
require("./4732.js");
require("./9577.js");
var o;
var l = {};
(function (e) {
  function t(e, t, n) {
    if (e != null) {
      if (typeof e == "number") {
        this.fromNumber(e, t, n);
      } else if (t == null && typeof e != "string") {
        this.fromString(e, 256);
      } else {
        this.fromString(e, t);
      }
    }
  }
  function n() {
    return new t(null);
  }
  function r(e, t, n, r, i, s) {
    while (--s >= 0) {
      var a = t * this[e++] + n[r] + i;
      i = Math.floor(a / 67108864);
      n[r++] = a & 67108863;
    }
    return i;
  }
  function i(e, t, n, r, i, s) {
    var a = t & 32767;
    var o = t >> 15;
    for (; --s >= 0; ) {
      var l = this[e] & 32767;
      var c = this[e++] >> 15;
      var u = o * l + c * a;
      l = a * l + ((u & 32767) << 15) + n[r] + (i & 1073741823);
      i = (l >>> 30) + (u >>> 15) + o * c + (i >>> 30);
      n[r++] = l & 1073741823;
    }
    return i;
  }
  function s(e, t, n, r, i, s) {
    var a = t & 16383;
    var o = t >> 14;
    for (; --s >= 0; ) {
      var l = this[e] & 16383;
      var c = this[e++] >> 14;
      var u = o * l + c * a;
      l = a * l + ((u & 16383) << 14) + n[r] + i;
      i = (l >> 28) + (u >> 14) + o * c;
      n[r++] = l & 268435455;
    }
    return i;
  }
  function a(e) {
    return Tt.charAt(e);
  }
  function l(e, t) {
    var n = At[e.charCodeAt(t)];
    if (n == null) {
      return -1;
    } else {
      return n;
    }
  }
  function c(e) {
    for (var t = this.t - 1; t >= 0; --t) {
      e[t] = this[t];
    }
    e.t = this.t;
    e.s = this.s;
  }
  function u(e) {
    this.t = 1;
    this.s = e < 0 ? -1 : 0;
    if (e > 0) {
      this[0] = e;
    } else if (e < -1) {
      this[0] = e + DV;
    } else {
      this.t = 0;
    }
  }
  function d(e) {
    var t = n();
    t.fromInt(e);
    return t;
  }
  function p(e, n) {
    var r;
    if (n == 16) {
      r = 4;
    } else if (n == 8) {
      r = 3;
    } else if (n == 256) {
      r = 8;
    } else if (n == 2) {
      r = 1;
    } else if (n == 32) {
      r = 5;
    } else {
      if (n != 4) {
        this.fromRadix(e, n);
        return;
      }
      r = 2;
    }
    this.t = 0;
    this.s = 0;
    for (var i = e.length, s = false, a = 0; --i >= 0; ) {
      var o = r == 8 ? e[i] & 255 : l(e, i);
      if (o < 0) {
        if (e.charAt(i) == "-") {
          s = true;
        }
      } else {
        s = false;
        if (a == 0) {
          this[this.t++] = o;
        } else if (a + r > this.DB) {
          this[this.t - 1] |= (o & ((1 << (this.DB - a)) - 1)) << a;
          this[this.t++] = o >> (this.DB - a);
        } else {
          this[this.t - 1] |= o << a;
        }
        a += r;
        if (a >= this.DB) {
          a -= this.DB;
        }
      }
    }
    if (r == 8 && (e[0] & 128) != 0) {
      this.s = -1;
      if (a > 0) {
        this[this.t - 1] |= ((1 << (this.DB - a)) - 1) << a;
      }
    }
    this.clamp();
    if (s) {
      t.ZERO.subTo(this, this);
    }
  }
  function h() {
    for (var e = this.s & this.DM; this.t > 0 && this[this.t - 1] == e; ) {
      --this.t;
    }
  }
  function f(e) {
    if (this.s < 0) {
      return "-" + this.negate().toString(e);
    }
    var t;
    if (e == 16) {
      t = 4;
    } else if (e == 8) {
      t = 3;
    } else if (e == 2) {
      t = 1;
    } else if (e == 32) {
      t = 5;
    } else {
      if (e != 4) {
        return this.toRadix(e);
      }
      t = 2;
    }
    var n;
    var r = (1 << t) - 1;
    var i = false;
    var s = "";
    var o = this.t;
    var l = this.DB - ((o * this.DB) % t);
    if (o-- > 0) {
      for (
        l < this.DB && (n = this[o] >> l) > 0 && ((i = true), (s = a(n)));
        o >= 0;
      ) {
        if (t > l) {
          n = (this[o] & ((1 << l) - 1)) << (t - l);
          n |= this[--o] >> (l += this.DB - t);
        } else {
          n = (this[o] >> (l -= t)) & r;
          if (l <= 0) {
            l += this.DB;
            --o;
          }
        }
        if (n > 0) {
          i = true;
        }
        if (i) {
          s += a(n);
        }
      }
    }
    if (i) {
      return s;
    } else {
      return "0";
    }
  }
  function m() {
    var e = n();
    t.ZERO.subTo(this, e);
    return e;
  }
  function g() {
    if (this.s < 0) {
      return this.negate();
    } else {
      return this;
    }
  }
  function y(e) {
    var t = this.s - e.s;
    if (t != 0) {
      return t;
    }
    var n = this.t;
    t = n - e.t;
    if (t != 0) {
      if (this.s < 0) {
        return -t;
      } else {
        return t;
      }
    }
    while (--n >= 0) {
      if ((t = this[n] - e[n]) != 0) {
        return t;
      }
    }
    return 0;
  }
  function _(e) {
    var t;
    var n = 1;
    if ((t = e >>> 16) != 0) {
      e = t;
      n += 16;
    }
    if ((t = e >> 8) != 0) {
      e = t;
      n += 8;
    }
    if ((t = e >> 4) != 0) {
      e = t;
      n += 4;
    }
    if ((t = e >> 2) != 0) {
      e = t;
      n += 2;
    }
    if ((t = e >> 1) != 0) {
      e = t;
      n += 1;
    }
    return n;
  }
  function w() {
    if (this.t <= 0) {
      return 0;
    } else {
      return this.DB * (this.t - 1) + _(this[this.t - 1] ^ (this.s & this.DM));
    }
  }
  function b(e, t) {
    var n;
    for (n = this.t - 1; n >= 0; --n) {
      t[n + e] = this[n];
    }
    for (n = e - 1; n >= 0; --n) {
      t[n] = 0;
    }
    t.t = this.t + e;
    t.s = this.s;
  }
  function k(e, t) {
    for (var n = e; n < this.t; ++n) {
      t[n - e] = this[n];
    }
    t.t = Math.max(this.t - e, 0);
    t.s = this.s;
  }
  function S(e, t) {
    var n;
    var r = e % this.DB;
    var i = this.DB - r;
    var s = (1 << i) - 1;
    var a = Math.floor(e / this.DB);
    var o = (this.s << r) & this.DM;
    for (n = this.t - 1; n >= 0; --n) {
      t[n + a + 1] = (this[n] >> i) | o;
      o = (this[n] & s) << r;
    }
    for (n = a - 1; n >= 0; --n) {
      t[n] = 0;
    }
    t[a] = o;
    t.t = this.t + a + 1;
    t.s = this.s;
    t.clamp();
  }
  function x(e, t) {
    t.s = this.s;
    var n = Math.floor(e / this.DB);
    if (n >= this.t) {
      t.t = 0;
    } else {
      var r = e % this.DB;
      var i = this.DB - r;
      var s = (1 << r) - 1;
      t[0] = this[n] >> r;
      for (var a = n + 1; a < this.t; ++a) {
        t[a - n - 1] |= (this[a] & s) << i;
        t[a - n] = this[a] >> r;
      }
      if (r > 0) {
        t[this.t - n - 1] |= (this.s & s) << i;
      }
      t.t = this.t - n;
      t.clamp();
    }
  }
  function C(e, t) {
    for (var n = 0, r = 0, i = Math.min(e.t, this.t); i > n; ) {
      r += this[n] - e[n];
      t[n++] = r & this.DM;
      r >>= this.DB;
    }
    if (e.t < this.t) {
      for (r -= e.s; n < this.t; ) {
        r += this[n];
        t[n++] = r & this.DM;
        r >>= this.DB;
      }
      r += this.s;
    } else {
      for (r += this.s; n < e.t; ) {
        r -= e[n];
        t[n++] = r & this.DM;
        r >>= this.DB;
      }
      r -= e.s;
    }
    t.s = r < 0 ? -1 : 0;
    if (r < -1) {
      t[n++] = this.DV + r;
    } else if (r > 0) {
      t[n++] = r;
    }
    t.t = n;
    t.clamp();
  }
  function E(e, n) {
    var r = this.abs();
    var i = e.abs();
    var s = r.t;
    for (n.t = s + i.t; --s >= 0; ) {
      n[s] = 0;
    }
    for (s = 0; s < i.t; ++s) {
      n[s + r.t] = r.am(0, i[s], n, s, 0, r.t);
    }
    n.s = 0;
    n.clamp();
    if (this.s != e.s) {
      t.ZERO.subTo(n, n);
    }
  }
  function I(e) {
    var t = this.abs();
    for (var n = (e.t = t.t * 2); --n >= 0; ) {
      e[n] = 0;
    }
    for (n = 0; n < t.t - 1; ++n) {
      var r = t.am(n, t[n], e, n * 2, 0, 1);
      if (
        (e[n + t.t] += t.am(n + 1, t[n] * 2, e, n * 2 + 1, r, t.t - n - 1)) >=
        t.DV
      ) {
        e[n + t.t] -= t.DV;
        e[n + t.t + 1] = 1;
      }
    }
    if (e.t > 0) {
      e[e.t - 1] += t.am(n, t[n], e, n * 2, 0, 1);
    }
    e.s = 0;
    e.clamp();
  }
  function T(e, r, i) {
    var s = e.abs();
    if (!(s.t <= 0)) {
      var a = this.abs();
      if (a.t < s.t) {
        if (r != null) {
          r.fromInt(0);
        }
        if (i != null) {
          this.copyTo(i);
        }
        return;
      }
      if (i == null) {
        i = n();
      }
      var o = n();
      var l = this.s;
      var c = e.s;
      var u = this.DB - _(s[s.t - 1]);
      if (u > 0) {
        s.lShiftTo(u, o);
        a.lShiftTo(u, i);
      } else {
        s.copyTo(o);
        a.copyTo(i);
      }
      var d = o.t;
      var p = o[d - 1];
      if (p != 0) {
        var h = p * (1 << this.F1) + (d > 1 ? o[d - 2] >> this.F2 : 0);
        var f = this.FV / h;
        var m = (1 << this.F1) / h;
        var g = 1 << this.F2;
        var y = i.t;
        var w = y - d;
        var b = r == null ? n() : r;
        o.dlShiftTo(w, b);
        if (i.compareTo(b) >= 0) {
          i[i.t++] = 1;
          i.subTo(b, i);
        }
        t.ONE.dlShiftTo(d, b);
        b.subTo(o, o);
        while (o.t < d) {
          o[o.t++] = 0;
        }
        while (--w >= 0) {
          var v =
            i[--y] == p ? this.DM : Math.floor(i[y] * f + (i[y - 1] + g) * m);
          if ((i[y] += o.am(0, v, i, w, 0, d)) < v) {
            o.dlShiftTo(w, b);
            i.subTo(b, i);
            while (i[y] < --v) {
              i.subTo(b, i);
            }
          }
        }
        if (r != null) {
          i.drShiftTo(d, r);
          if (l != c) {
            t.ZERO.subTo(r, r);
          }
        }
        i.t = d;
        i.clamp();
        if (u > 0) {
          i.rShiftTo(u, i);
        }
        if (l < 0) {
          t.ZERO.subTo(i, i);
        }
      }
    }
  }
  function A(e) {
    var r = n();
    this.abs().divRemTo(e, null, r);
    if (this.s < 0 && r.compareTo(t.ZERO) > 0) {
      e.subTo(r, r);
    }
    return r;
  }
  function P(e) {
    this.m = e;
  }
  function D(e) {
    if (e.s < 0 || e.compareTo(this.m) >= 0) {
      return e.mod(this.m);
    } else {
      return e;
    }
  }
  function M(e) {
    return e;
  }
  function O(e) {
    e.divRemTo(this.m, null, e);
  }
  function L(e, t, n) {
    e.multiplyTo(t, n);
    this.reduce(n);
  }
  function R(e, t) {
    e.squareTo(t);
    this.reduce(t);
  }
  function N() {
    if (this.t < 1) {
      return 0;
    }
    var e = this[0];
    if ((e & 1) == 0) {
      return 0;
    }
    var t = e & 3;
    t = (t * (2 - (e & 15) * t)) & 15;
    t = (t * (2 - (e & 255) * t)) & 255;
    t = (t * (2 - (((e & 65535) * t) & 65535))) & 65535;
    t = (t * (2 - ((e * t) % this.DV))) % this.DV;
    if (t > 0) {
      return this.DV - t;
    } else {
      return -t;
    }
  }
  function q(e) {
    this.m = e;
    this.mp = e.invDigit();
    this.mpl = this.mp & 32767;
    this.mph = this.mp >> 15;
    this.um = (1 << (e.DB - 15)) - 1;
    this.mt2 = e.t * 2;
  }
  function j(e) {
    var r = n();
    e.abs().dlShiftTo(this.m.t, r);
    r.divRemTo(this.m, null, r);
    if (e.s < 0 && r.compareTo(t.ZERO) > 0) {
      this.m.subTo(r, r);
    }
    return r;
  }
  function F(e) {
    var t = n();
    e.copyTo(t);
    this.reduce(t);
    return t;
  }
  function U(e) {
    while (e.t <= this.mt2) {
      e[e.t++] = 0;
    }
    for (var t = 0; t < this.m.t; ++t) {
      var n = e[t] & 32767;
      var r =
        (n * this.mpl +
          (((n * this.mph + (e[t] >> 15) * this.mpl) & this.um) << 15)) &
        e.DM;
      n = t + this.m.t;
      e[n] += this.m.am(0, r, e, t, 0, this.m.t);
      while (e[n] >= e.DV) {
        e[n] -= e.DV;
        e[++n]++;
      }
    }
    e.clamp();
    e.drShiftTo(this.m.t, e);
    if (e.compareTo(this.m) >= 0) {
      e.subTo(this.m, e);
    }
  }
  function B(e, t) {
    e.squareTo(t);
    this.reduce(t);
  }
  function $(e, t, n) {
    e.multiplyTo(t, n);
    this.reduce(n);
  }
  function V() {
    return (this.t > 0 ? this[0] & 1 : this.s) == 0;
  }
  function z(e, r) {
    if (e > 4294967295 || e < 1) {
      return t.ONE;
    }
    var i = n();
    var s = n();
    var a = r.convert(this);
    var o = _(e) - 1;
    for (a.copyTo(i); --o >= 0; ) {
      r.sqrTo(i, s);
      if ((e & (1 << o)) > 0) {
        r.mulTo(s, a, i);
      } else {
        var l = i;
        i = s;
        s = l;
      }
    }
    return r.revert(i);
  }
  function W(e, t) {
    var n;
    n = e < 256 || t.isEven() ? new P(t) : new q(t);
    return this.exp(e, n);
  }
  function K() {
    var e = n();
    this.copyTo(e);
    return e;
  }
  function H() {
    if (this.s < 0) {
      if (this.t == 1) {
        return this[0] - this.DV;
      }
      if (this.t == 0) {
        return -1;
      }
    } else {
      if (this.t == 1) {
        return this[0];
      }
      if (this.t == 0) {
        return 0;
      }
    }
    return ((this[1] & ((1 << (32 - this.DB)) - 1)) << this.DB) | this[0];
  }
  function J() {
    if (this.t == 0) {
      return this.s;
    } else {
      return (this[0] << 24) >> 24;
    }
  }
  function G() {
    if (this.t == 0) {
      return this.s;
    } else {
      return (this[0] << 16) >> 16;
    }
  }
  function X(e) {
    return Math.floor((Math.LN2 * this.DB) / Math.log(e));
  }
  function Y() {
    if (this.s < 0) {
      return -1;
    } else if (this.t <= 0 || (this.t == 1 && this[0] <= 0)) {
      return 0;
    } else {
      return 1;
    }
  }
  function Q(e) {
    if (e == null) {
      e = 10;
    }
    if (this.signum() == 0 || e < 2 || e > 36) {
      return "0";
    }
    var t = this.chunkSize(e);
    var r = Math.pow(e, t);
    var i = d(r);
    var s = n();
    var a = n();
    var o = "";
    for (this.divRemTo(i, s, a); s.signum() > 0; ) {
      o = (r + a.intValue()).toString(e).substr(1) + o;
      s.divRemTo(i, s, a);
    }
    return a.intValue().toString(e) + o;
  }
  function Z(e, n) {
    this.fromInt(0);
    if (n == null) {
      n = 10;
    }
    var r = this.chunkSize(n);
    var i = Math.pow(n, r);
    var s = false;
    var a = 0;
    var o = 0;
    for (var c = 0; c < e.length; ++c) {
      var u = l(e, c);
      if (u < 0) {
        if (e.charAt(c) == "-" && this.signum() == 0) {
          s = true;
        }
      } else {
        o = n * o + u;
        if (++a >= r) {
          this.dMultiply(i);
          this.dAddOffset(o, 0);
          a = 0;
          o = 0;
        }
      }
    }
    if (a > 0) {
      this.dMultiply(Math.pow(n, a));
      this.dAddOffset(o, 0);
    }
    if (s) {
      t.ZERO.subTo(this, this);
    }
  }
  function ee(e, n, r) {
    if (typeof n == "number") {
      if (e < 2) {
        this.fromInt(1);
      } else {
        this.fromNumber(e, r);
        if (!this.testBit(e - 1)) {
          this.bitwiseTo(t.ONE.shiftLeft(e - 1), le, this);
        }
        if (this.isEven()) {
          this.dAddOffset(1, 0);
        }
        while (!this.isProbablePrime(n)) {
          this.dAddOffset(2, 0);
          if (this.bitLength() > e) {
            this.subTo(t.ONE.shiftLeft(e - 1), this);
          }
        }
      }
    } else {
      var i = new Array();
      var s = e & 7;
      i.length = 1 + (e >> 3);
      n.nextBytes(i);
      if (s > 0) {
        i[0] &= (1 << s) - 1;
      } else {
        i[0] = 0;
      }
      this.fromString(i, 256);
    }
  }
  function te() {
    var e = this.t;
    var t = new Array();
    t[0] = this.s;
    var n;
    var r = this.DB - ((e * this.DB) % 8);
    var i = 0;
    if (e-- > 0) {
      for (
        r < this.DB &&
        (n = this[e] >> r) != (this.s & this.DM) >> r &&
        (t[i++] = n | (this.s << (this.DB - r)));
        e >= 0;
      ) {
        if (r < 8) {
          n = (this[e] & ((1 << r) - 1)) << (8 - r);
          n |= this[--e] >> (r += this.DB - 8);
        } else {
          n = (this[e] >> (r -= 8)) & 255;
          if (r <= 0) {
            r += this.DB;
            --e;
          }
        }
        if ((n & 128) != 0) {
          n |= -256;
        }
        if (i == 0 && (this.s & 128) != (n & 128)) {
          ++i;
        }
        if (i > 0 || n != this.s) {
          t[i++] = n;
        }
      }
    }
    return t;
  }
  function ne(e) {
    return this.compareTo(e) == 0;
  }
  function re(e) {
    if (this.compareTo(e) < 0) {
      return this;
    } else {
      return e;
    }
  }
  function ie(e) {
    if (this.compareTo(e) > 0) {
      return this;
    } else {
      return e;
    }
  }
  function se(e, t, n) {
    var r;
    var i;
    var s = Math.min(e.t, this.t);
    for (r = 0; s > r; ++r) {
      n[r] = t(this[r], e[r]);
    }
    if (e.t < this.t) {
      i = e.s & this.DM;
      r = s;
      for (; r < this.t; ++r) {
        n[r] = t(this[r], i);
      }
      n.t = this.t;
    } else {
      i = this.s & this.DM;
      r = s;
      for (; r < e.t; ++r) {
        n[r] = t(i, e[r]);
      }
      n.t = e.t;
    }
    n.s = t(this.s, e.s);
    n.clamp();
  }
  function ae(e, t) {
    return e & t;
  }
  function oe(e) {
    var t = n();
    this.bitwiseTo(e, ae, t);
    return t;
  }
  function le(e, t) {
    return e | t;
  }
  function ce(e) {
    var t = n();
    this.bitwiseTo(e, le, t);
    return t;
  }
  function ue(e, t) {
    return e ^ t;
  }
  function de(e) {
    var t = n();
    this.bitwiseTo(e, ue, t);
    return t;
  }
  function pe(e, t) {
    return e & ~t;
  }
  function he(e) {
    var t = n();
    this.bitwiseTo(e, pe, t);
    return t;
  }
  function fe() {
    var e = n();
    for (var t = 0; t < this.t; ++t) {
      e[t] = this.DM & ~this[t];
    }
    e.t = this.t;
    e.s = ~this.s;
    return e;
  }
  function me(e) {
    var t = n();
    if (e < 0) {
      this.rShiftTo(-e, t);
    } else {
      this.lShiftTo(e, t);
    }
    return t;
  }
  function ge(e) {
    var t = n();
    if (e < 0) {
      this.lShiftTo(-e, t);
    } else {
      this.rShiftTo(e, t);
    }
    return t;
  }
  function ye(e) {
    if (e == 0) {
      return -1;
    }
    var t = 0;
    if ((e & 65535) == 0) {
      e >>= 16;
      t += 16;
    }
    if ((e & 255) == 0) {
      e >>= 8;
      t += 8;
    }
    if ((e & 15) == 0) {
      e >>= 4;
      t += 4;
    }
    if ((e & 3) == 0) {
      e >>= 2;
      t += 2;
    }
    if ((e & 1) == 0) {
      ++t;
    }
    return t;
  }
  function _e() {
    for (var e = 0; e < this.t; ++e) {
      if (this[e] != 0) {
        return e * this.DB + ye(this[e]);
      }
    }
    if (this.s < 0) {
      return this.t * this.DB;
    } else {
      return -1;
    }
  }
  function we(e) {
    var t = 0;
    for (; e != 0; ) {
      e &= e - 1;
      ++t;
    }
    return t;
  }
  function be() {
    var e = 0;
    var t = this.s & this.DM;
    for (var n = 0; n < this.t; ++n) {
      e += we(this[n] ^ t);
    }
    return e;
  }
  function ve(e) {
    var t = Math.floor(e / this.DB);
    if (t >= this.t) {
      return this.s != 0;
    } else {
      return (this[t] & (1 << (e % this.DB))) != 0;
    }
  }
  function ke(e, n) {
    var r = t.ONE.shiftLeft(e);
    this.bitwiseTo(r, n, r);
    return r;
  }
  function Se(e) {
    return this.changeBit(e, le);
  }
  function xe(e) {
    return this.changeBit(e, pe);
  }
  function Ce(e) {
    return this.changeBit(e, ue);
  }
  function Ee(e, t) {
    for (var n = 0, r = 0, i = Math.min(e.t, this.t); i > n; ) {
      r += this[n] + e[n];
      t[n++] = r & this.DM;
      r >>= this.DB;
    }
    if (e.t < this.t) {
      for (r += e.s; n < this.t; ) {
        r += this[n];
        t[n++] = r & this.DM;
        r >>= this.DB;
      }
      r += this.s;
    } else {
      for (r += this.s; n < e.t; ) {
        r += e[n];
        t[n++] = r & this.DM;
        r >>= this.DB;
      }
      r += e.s;
    }
    t.s = r < 0 ? -1 : 0;
    if (r > 0) {
      t[n++] = r;
    } else if (r < -1) {
      t[n++] = this.DV + r;
    }
    t.t = n;
    t.clamp();
  }
  function Ie(e) {
    var t = n();
    this.addTo(e, t);
    return t;
  }
  function Te(e) {
    var t = n();
    this.subTo(e, t);
    return t;
  }
  function Ae(e) {
    var t = n();
    this.multiplyTo(e, t);
    return t;
  }
  function Pe() {
    var e = n();
    this.squareTo(e);
    return e;
  }
  function De(e) {
    var t = n();
    this.divRemTo(e, t, null);
    return t;
  }
  function Me(e) {
    var t = n();
    this.divRemTo(e, null, t);
    return t;
  }
  function Oe(e) {
    var t = n();
    var r = n();
    this.divRemTo(e, t, r);
    return new Array(t, r);
  }
  function Le(e) {
    this[this.t] = this.am(0, e - 1, this, 0, 0, this.t);
    ++this.t;
    this.clamp();
  }
  function Re(e, t) {
    if (e != 0) {
      while (this.t <= t) {
        this[this.t++] = 0;
      }
      for (this[t] += e; this[t] >= this.DV; ) {
        this[t] -= this.DV;
        if (++t >= this.t) {
          this[this.t++] = 0;
        }
        ++this[t];
      }
    }
  }
  function Ne() {}
  function qe(e) {
    return e;
  }
  function je(e, t, n) {
    e.multiplyTo(t, n);
  }
  function Fe(e, t) {
    e.squareTo(t);
  }
  function Ue(e) {
    return this.exp(e, new Ne());
  }
  function Be(e, t, n) {
    var r;
    var i = Math.min(this.t + e.t, t);
    n.s = 0;
    n.t = i;
    while (i > 0) {
      n[--i] = 0;
    }
    for (r = n.t - this.t; r > i; ++i) {
      n[i + this.t] = this.am(0, e[i], n, i, 0, this.t);
    }
    for (r = Math.min(e.t, t); r > i; ++i) {
      this.am(0, e[i], n, i, 0, t - i);
    }
    n.clamp();
  }
  function $e(e, t, n) {
    --t;
    var r = (n.t = this.t + e.t - t);
    for (n.s = 0; --r >= 0; ) {
      n[r] = 0;
    }
    for (r = Math.max(t - this.t, 0); r < e.t; ++r) {
      n[this.t + r - t] = this.am(t - r, e[r], n, 0, 0, this.t + r - t);
    }
    n.clamp();
    n.drShiftTo(1, n);
  }
  function Ve(e) {
    this.r2 = n();
    this.q3 = n();
    t.ONE.dlShiftTo(e.t * 2, this.r2);
    this.mu = this.r2.divide(e);
    this.m = e;
  }
  function ze(e) {
    if (e.s < 0 || e.t > this.m.t * 2) {
      return e.mod(this.m);
    }
    if (e.compareTo(this.m) < 0) {
      return e;
    }
    var t = n();
    e.copyTo(t);
    this.reduce(t);
    return t;
  }
  function We(e) {
    return e;
  }
  function Ke(e) {
    e.drShiftTo(this.m.t - 1, this.r2);
    if (e.t > this.m.t + 1) {
      e.t = this.m.t + 1;
      e.clamp();
    }
    this.mu.multiplyUpperTo(this.r2, this.m.t + 1, this.q3);
    this.m.multiplyLowerTo(this.q3, this.m.t + 1, this.r2);
    while (e.compareTo(this.r2) < 0) {
      e.dAddOffset(1, this.m.t + 1);
    }
    for (e.subTo(this.r2, e); e.compareTo(this.m) >= 0; ) {
      e.subTo(this.m, e);
    }
  }
  function He(e, t) {
    e.squareTo(t);
    this.reduce(t);
  }
  function Je(e, t, n) {
    e.multiplyTo(t, n);
    this.reduce(n);
  }
  function Ge(e, t) {
    var r;
    var i;
    var s = e.bitLength();
    var a = d(1);
    if (s <= 0) {
      return a;
    }
    r = s < 18 ? 1 : s < 48 ? 3 : s < 144 ? 4 : s < 768 ? 5 : 6;
    i = s < 8 ? new P(t) : t.isEven() ? new Ve(t) : new q(t);
    var o = new Array();
    var l = 3;
    var c = r - 1;
    var u = (1 << r) - 1;
    o[1] = i.convert(this);
    if (r > 1) {
      var p = n();
      for (i.sqrTo(o[1], p); u >= l; ) {
        o[l] = n();
        i.mulTo(p, o[l - 2], o[l]);
        l += 2;
      }
    }
    var h;
    var f;
    var m = e.t - 1;
    var g = true;
    var y = n();
    for (s = _(e[m]) - 1; m >= 0; ) {
      if (s >= c) {
        h = (e[m] >> (s - c)) & u;
      } else {
        h = (e[m] & ((1 << (s + 1)) - 1)) << (c - s);
        if (m > 0) {
          h |= e[m - 1] >> (this.DB + s - c);
        }
      }
      l = r;
      while ((h & 1) == 0) {
        h >>= 1;
        --l;
      }
      if ((s -= l) < 0) {
        s += this.DB;
        --m;
      }
      if (g) {
        o[h].copyTo(a);
        g = false;
      } else {
        while (l > 1) {
          i.sqrTo(a, y);
          i.sqrTo(y, a);
          l -= 2;
        }
        if (l > 0) {
          i.sqrTo(a, y);
        } else {
          f = a;
          a = y;
          y = f;
        }
        i.mulTo(y, o[h], a);
      }
      while (m >= 0 && (e[m] & (1 << s)) == 0) {
        i.sqrTo(a, y);
        f = a;
        a = y;
        y = f;
        if (--s < 0) {
          s = this.DB - 1;
          --m;
        }
      }
    }
    return i.revert(a);
  }
  function Xe(e) {
    var t = this.s < 0 ? this.negate() : this.clone();
    var n = e.s < 0 ? e.negate() : e.clone();
    if (t.compareTo(n) < 0) {
      var r = t;
      t = n;
      n = r;
    }
    var i = t.getLowestSetBit();
    var s = n.getLowestSetBit();
    if (s < 0) {
      return t;
    }
    if (s > i) {
      s = i;
    }
    if (s > 0) {
      t.rShiftTo(s, t);
      n.rShiftTo(s, n);
    }
    while (t.signum() > 0) {
      if ((i = t.getLowestSetBit()) > 0) {
        t.rShiftTo(i, t);
      }
      if ((i = n.getLowestSetBit()) > 0) {
        n.rShiftTo(i, n);
      }
      if (t.compareTo(n) >= 0) {
        t.subTo(n, t);
        t.rShiftTo(1, t);
      } else {
        n.subTo(t, n);
        n.rShiftTo(1, n);
      }
    }
    if (s > 0) {
      n.lShiftTo(s, n);
    }
    return n;
  }
  function Ye(e) {
    if (e <= 0) {
      return 0;
    }
    var t = this.DV % e;
    var n = this.s < 0 ? e - 1 : 0;
    if (this.t > 0) {
      if (t == 0) {
        n = this[0] % e;
      } else {
        for (var r = this.t - 1; r >= 0; --r) {
          n = (t * n + this[r]) % e;
        }
      }
    }
    return n;
  }
  function Qe(e) {
    var n = e.isEven();
    if ((this.isEven() && n) || e.signum() == 0) {
      return t.ZERO;
    }
    for (
      var r = e.clone(),
        i = this.clone(),
        s = d(1),
        a = d(0),
        o = d(0),
        l = d(1);
      r.signum() != 0;
    ) {
      while (r.isEven()) {
        r.rShiftTo(1, r);
        if (n) {
          if (!s.isEven() || !a.isEven()) {
            s.addTo(this, s);
            a.subTo(e, a);
          }
          s.rShiftTo(1, s);
        } else if (!a.isEven()) {
          a.subTo(e, a);
        }
        a.rShiftTo(1, a);
      }
      while (i.isEven()) {
        i.rShiftTo(1, i);
        if (n) {
          if (!o.isEven() || !l.isEven()) {
            o.addTo(this, o);
            l.subTo(e, l);
          }
          o.rShiftTo(1, o);
        } else if (!l.isEven()) {
          l.subTo(e, l);
        }
        l.rShiftTo(1, l);
      }
      if (r.compareTo(i) >= 0) {
        r.subTo(i, r);
        if (n) {
          s.subTo(o, s);
        }
        a.subTo(l, a);
      } else {
        i.subTo(r, i);
        if (n) {
          o.subTo(s, o);
        }
        l.subTo(a, l);
      }
    }
    if (i.compareTo(t.ONE) != 0) {
      return t.ZERO;
    } else if (l.compareTo(e) >= 0) {
      return l.subtract(e);
    } else if (l.signum() < 0) {
      l.addTo(e, l);
      if (l.signum() < 0) {
        return l.add(e);
      } else {
        return l;
      }
    } else {
      return l;
    }
  }
  function Ze(e) {
    var t;
    var n = this.abs();
    if (n.t == 1 && n[0] <= Pt[Pt.length - 1]) {
      for (t = 0; t < Pt.length; ++t) {
        if (n[0] == Pt[t]) {
          return true;
        }
      }
      return false;
    }
    if (n.isEven()) {
      return false;
    }
    for (t = 1; t < Pt.length; ) {
      for (var r = Pt[t], i = t + 1; i < Pt.length && Dt > r; ) {
        r *= Pt[i++];
      }
      for (r = n.modInt(r); i > t; ) {
        if (r % Pt[t++] == 0) {
          return false;
        }
      }
    }
    return n.millerRabin(e);
  }
  function et(e) {
    var r = this.subtract(t.ONE);
    var i = r.getLowestSetBit();
    if (i <= 0) {
      return false;
    }
    var s = r.shiftRight(i);
    e = (e + 1) >> 1;
    if (e > Pt.length) {
      e = Pt.length;
    }
    var a = n();
    for (var o = 0; e > o; ++o) {
      a.fromInt(Pt[Math.floor(Math.random() * Pt.length)]);
      var l = a.modPow(s, this);
      if (l.compareTo(t.ONE) != 0 && l.compareTo(r) != 0) {
        for (var c = 1; c++ < i && l.compareTo(r) != 0; ) {
          l = l.modPowInt(2, this);
          if (l.compareTo(t.ONE) == 0) {
            return false;
          }
        }
        if (l.compareTo(r) != 0) {
          return false;
        }
      }
    }
    return true;
  }
  function tt() {
    this.i = 0;
    this.j = 0;
    this.S = new Array();
  }
  function nt(e) {
    var t;
    var n;
    var r;
    for (t = 0; t < 256; ++t) {
      this.S[t] = t;
    }
    n = 0;
    t = 0;
    for (; t < 256; ++t) {
      n = (n + this.S[t] + e[t % e.length]) & 255;
      r = this.S[t];
      this.S[t] = this.S[n];
      this.S[n] = r;
    }
    this.i = 0;
    this.j = 0;
  }
  function rt() {
    var e;
    this.i = (this.i + 1) & 255;
    this.j = (this.j + this.S[this.i]) & 255;
    e = this.S[this.i];
    this.S[this.i] = this.S[this.j];
    this.S[this.j] = e;
    return this.S[(e + this.S[this.i]) & 255];
  }
  function it() {
    return new tt();
  }
  function st() {
    if (Mt == null) {
      for (Mt = it(); Rt > Lt; ) {
        var e = Math.floor(Math.random() * 65536);
        Ot[Lt++] = e & 255;
      }
      Mt.init(Ot);
      Lt = 0;
      for (; Lt < Ot.length; ++Lt) {
        Ot[Lt] = 0;
      }
      Lt = 0;
    }
    return Mt.next();
  }
  function at(e) {
    var t;
    for (t = 0; t < e.length; ++t) {
      e[t] = st();
    }
  }
  function ot() {}
  function lt(e, n) {
    return new t(e, n);
  }
  function ct(e, n) {
    if (n < e.length + 11) {
      return null;
    }
    var r = new Array();
    for (var i = e.length - 1; i >= 0 && n > 0; ) {
      var s = e.charCodeAt(i--);
      if (s < 128) {
        r[--n] = s;
      } else if (s > 127 && s < 2048) {
        r[--n] = (s & 63) | 128;
        r[--n] = (s >> 6) | 192;
      } else {
        r[--n] = (s & 63) | 128;
        r[--n] = ((s >> 6) & 63) | 128;
        r[--n] = (s >> 12) | 224;
      }
    }
    r[--n] = 0;
    var a = new ot();
    var o = new Array();
    for (; n > 2; ) {
      for (o[0] = 0; o[0] == 0; ) {
        a.nextBytes(o);
      }
      r[--n] = o[0];
    }
    r[--n] = 2;
    r[--n] = 0;
    return new t(r);
  }
  function ut() {
    this.n = null;
    this.e = 0;
    this.d = null;
    this.p = null;
    this.q = null;
    this.dmp1 = null;
    this.dmq1 = null;
    this.coeff = null;
  }
  function dt(e, t) {
    if (e != null && t != null && e.length > 0 && t.length > 0) {
      this.n = lt(e, 16);
      this.e = parseInt(t, 16);
    }
  }
  function pt(e) {
    return e.modPowInt(this.e, this.n);
  }
  function ht(e) {
    var t = ct(e, (this.n.bitLength() + 7) >> 3);
    if (t == null) {
      return null;
    }
    var n = this.doPublic(t);
    if (n == null) {
      return null;
    }
    var r = n.toString(16);
    if ((r.length & 1) == 0) {
      return r;
    } else {
      return "0" + r;
    }
  }
  function ft(e, t) {
    for (var n = e.toByteArray(), r = 0; r < n.length && n[r] == 0; ) {
      ++r;
    }
    if (n.length - r != t - 1 || n[r] != 2) {
      return null;
    }
    for (++r; n[r] != 0; ) {
      if (++r >= n.length) {
        return null;
      }
    }
    for (var i = ""; ++r < n.length; ) {
      var s = n[r] & 255;
      if (s < 128) {
        i += String.fromCharCode(s);
      } else if (s > 191 && s < 224) {
        i += String.fromCharCode(((s & 31) << 6) | (n[r + 1] & 63));
        ++r;
      } else {
        i += String.fromCharCode(
          ((s & 15) << 12) | ((n[r + 1] & 63) << 6) | (n[r + 2] & 63),
        );
        r += 2;
      }
    }
    return i;
  }
  function mt(e, t, n) {
    if (e != null && t != null && e.length > 0 && t.length > 0) {
      this.n = lt(e, 16);
      this.e = parseInt(t, 16);
      this.d = lt(n, 16);
    }
  }
  function gt(e, t, n, r, i, s, a, o) {
    if (e != null && t != null && e.length > 0 && t.length > 0) {
      this.n = lt(e, 16);
      this.e = parseInt(t, 16);
      this.d = lt(n, 16);
      this.p = lt(r, 16);
      this.q = lt(i, 16);
      this.dmp1 = lt(s, 16);
      this.dmq1 = lt(a, 16);
      this.coeff = lt(o, 16);
    }
  }
  function yt(e, n) {
    var r = new ot();
    var i = e >> 1;
    this.e = parseInt(n, 16);
    var s = new t(n, 16);
    for (;;) {
      while (
        ((this.p = new t(e - i, 1, r)),
        this.p.subtract(t.ONE).gcd(s).compareTo(t.ONE) != 0 ||
          !this.p.isProbablePrime(10))
      );
      while (
        ((this.q = new t(i, 1, r)),
        this.q.subtract(t.ONE).gcd(s).compareTo(t.ONE) != 0 ||
          !this.q.isProbablePrime(10))
      );
      if (this.p.compareTo(this.q) <= 0) {
        var a = this.p;
        this.p = this.q;
        this.q = a;
      }
      var o = this.p.subtract(t.ONE);
      var l = this.q.subtract(t.ONE);
      var c = o.multiply(l);
      if (c.gcd(s).compareTo(t.ONE) == 0) {
        this.n = this.p.multiply(this.q);
        this.d = s.modInverse(c);
        this.dmp1 = this.d.mod(o);
        this.dmq1 = this.d.mod(l);
        this.coeff = this.q.modInverse(this.p);
        break;
      }
    }
  }
  function _t(e) {
    if (this.p == null || this.q == null) {
      return e.modPow(this.d, this.n);
    }
    for (
      var t = e.mod(this.p).modPow(this.dmp1, this.p),
        n = e.mod(this.q).modPow(this.dmq1, this.q);
      t.compareTo(n) < 0;
    ) {
      t = t.add(this.p);
    }
    return t
      .subtract(n)
      .multiply(this.coeff)
      .mod(this.p)
      .multiply(this.q)
      .add(n);
  }
  function wt(e) {
    var t = lt(e, 16);
    var n = this.doPrivate(t);
    if (n == null) {
      return null;
    } else {
      return ft(n, (this.n.bitLength() + 7) >> 3);
    }
  }
  function bt(e) {
    var t;
    var n;
    var r = "";
    for (t = 0; t + 3 <= e.length; t += 3) {
      n = parseInt(e.substring(t, t + 3), 16);
      r += Ft.charAt(n >> 6) + Ft.charAt(n & 63);
    }
    for (
      t + 1 == e.length
        ? ((n = parseInt(e.substring(t, t + 1), 16)), (r += Ft.charAt(n << 2)))
        : t + 2 == e.length &&
          ((n = parseInt(e.substring(t, t + 2), 16)),
          (r += Ft.charAt(n >> 2) + Ft.charAt((n & 3) << 4)));
      (r.length & 3) > 0;
    ) {
      r += Ut;
    }
    return r;
  }
  function vt(e) {
    var t;
    var n;
    var r = "";
    var i = 0;
    for (t = 0; t < e.length && e.charAt(t) != Ut; ++t) {
      v = Ft.indexOf(e.charAt(t));
      if (!(v < 0)) {
        if (i == 0) {
          r += a(v >> 2);
          n = v & 3;
          i = 1;
        } else if (i == 1) {
          r += a((n << 2) | (v >> 4));
          n = v & 15;
          i = 2;
        } else if (i == 2) {
          r += a(n);
          r += a(v >> 2);
          n = v & 3;
          i = 3;
        } else {
          r += a((n << 2) | (v >> 4));
          r += a(v & 15);
          i = 0;
        }
      }
    }
    if (i == 1) {
      r += a(n << 2);
    }
    return r;
  }
  var kt;
  var St = 244837814094590;
  var xt = (St & 16777215) == 15715070;
  if (xt && navigator.appName == "Microsoft Internet Explorer") {
    t.prototype.am = i;
    kt = 30;
  } else if (xt && navigator.appName != "Netscape") {
    t.prototype.am = r;
    kt = 26;
  } else {
    t.prototype.am = s;
    kt = 28;
  }
  t.prototype.DB = kt;
  t.prototype.DM = (1 << kt) - 1;
  t.prototype.DV = 1 << kt;
  var Ct = 52;
  t.prototype.FV = Math.pow(2, Ct);
  t.prototype.F1 = Ct - kt;
  t.prototype.F2 = kt * 2 - Ct;
  var Et;
  var It;
  var Tt = "0123456789abcdefghijklmnopqrstuvwxyz";
  var At = new Array();
  Et = "0".charCodeAt(0);
  It = 0;
  for (; It <= 9; ++It) {
    At[Et++] = It;
  }
  Et = "a".charCodeAt(0);
  It = 10;
  for (; It < 36; ++It) {
    At[Et++] = It;
  }
  Et = "A".charCodeAt(0);
  It = 10;
  for (; It < 36; ++It) {
    At[Et++] = It;
  }
  P.prototype.convert = D;
  P.prototype.revert = M;
  P.prototype.reduce = O;
  P.prototype.mulTo = L;
  P.prototype.sqrTo = R;
  q.prototype.convert = j;
  q.prototype.revert = F;
  q.prototype.reduce = U;
  q.prototype.mulTo = $;
  q.prototype.sqrTo = B;
  t.prototype.copyTo = c;
  t.prototype.fromInt = u;
  t.prototype.fromString = p;
  t.prototype.clamp = h;
  t.prototype.dlShiftTo = b;
  t.prototype.drShiftTo = k;
  t.prototype.lShiftTo = S;
  t.prototype.rShiftTo = x;
  t.prototype.subTo = C;
  t.prototype.multiplyTo = E;
  t.prototype.squareTo = I;
  t.prototype.divRemTo = T;
  t.prototype.invDigit = N;
  t.prototype.isEven = V;
  t.prototype.exp = z;
  t.prototype.toString = f;
  t.prototype.negate = m;
  t.prototype.abs = g;
  t.prototype.compareTo = y;
  t.prototype.bitLength = w;
  t.prototype.mod = A;
  t.prototype.modPowInt = W;
  t.ZERO = d(0);
  t.ONE = d(1);
  Ne.prototype.convert = qe;
  Ne.prototype.revert = qe;
  Ne.prototype.mulTo = je;
  Ne.prototype.sqrTo = Fe;
  Ve.prototype.convert = ze;
  Ve.prototype.revert = We;
  Ve.prototype.reduce = Ke;
  Ve.prototype.mulTo = Je;
  Ve.prototype.sqrTo = He;
  var Pt = [
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71,
    73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151,
    157, 163, 167, 173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229, 233,
    239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317,
    331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419,
    421, 431, 433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503,
    509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607,
    613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677, 683, 691, 701,
    709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811,
    821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911,
    919, 929, 937, 941, 947, 953, 967, 971, 977, 983, 991, 997,
  ];
  var Dt = 67108864 / Pt[Pt.length - 1];
  t.prototype.chunkSize = X;
  t.prototype.toRadix = Q;
  t.prototype.fromRadix = Z;
  t.prototype.fromNumber = ee;
  t.prototype.bitwiseTo = se;
  t.prototype.changeBit = ke;
  t.prototype.addTo = Ee;
  t.prototype.dMultiply = Le;
  t.prototype.dAddOffset = Re;
  t.prototype.multiplyLowerTo = Be;
  t.prototype.multiplyUpperTo = $e;
  t.prototype.modInt = Ye;
  t.prototype.millerRabin = et;
  t.prototype.clone = K;
  t.prototype.intValue = H;
  t.prototype.byteValue = J;
  t.prototype.shortValue = G;
  t.prototype.signum = Y;
  t.prototype.toByteArray = te;
  t.prototype.equals = ne;
  t.prototype.min = re;
  t.prototype.max = ie;
  t.prototype.and = oe;
  t.prototype.or = ce;
  t.prototype.xor = de;
  t.prototype.andNot = he;
  t.prototype.not = fe;
  t.prototype.shiftLeft = me;
  t.prototype.shiftRight = ge;
  t.prototype.getLowestSetBit = _e;
  t.prototype.bitCount = be;
  t.prototype.testBit = ve;
  t.prototype.setBit = Se;
  t.prototype.clearBit = xe;
  t.prototype.flipBit = Ce;
  t.prototype.add = Ie;
  t.prototype.subtract = Te;
  t.prototype.multiply = Ae;
  t.prototype.divide = De;
  t.prototype.remainder = Me;
  t.prototype.divideAndRemainder = Oe;
  t.prototype.modPow = Ge;
  t.prototype.modInverse = Qe;
  t.prototype.pow = Ue;
  t.prototype.gcd = Xe;
  t.prototype.isProbablePrime = Ze;
  t.prototype.square = Pe;
  tt.prototype.init = nt;
  tt.prototype.next = rt;
  var Mt;
  var Ot;
  var Lt;
  var Rt = 256;
  if (Ot == null) {
    var Nt;
    Ot = new Array();
    Lt = 0;
    if (window.crypto && window.crypto.getRandomValues) {
      var qt = new Uint32Array(256);
      window.crypto.getRandomValues(qt);
      Nt = 0;
      for (; Nt < qt.length; ++Nt) {
        Ot[Lt++] = qt[Nt] & 255;
      }
    }
    function jt(e) {
      this.count = this.count || 0;
      if (this.count >= 256 || Lt >= Rt) {
        if (window.removeEventListener) {
          window.removeEventListener("mousemove", jt);
        } else if (window.detachEvent) {
          window.detachEvent("onmousemove", jt);
        }
      } else {
        this.count += 1;
        var t = e.x + e.y;
        Ot[Lt++] = t & 255;
      }
    }
    if (window.addEventListener) {
      window.addEventListener("mousemove", jt);
    } else if (window.attachEvent) {
      window.attachEvent("onmousemove", jt);
    }
  }
  ot.prototype.nextBytes = at;
  ut.prototype.doPublic = pt;
  ut.prototype.setPublic = dt;
  ut.prototype.encrypt = ht;
  ut.prototype.doPrivate = _t;
  ut.prototype.setPrivate = mt;
  ut.prototype.setPrivateEx = gt;
  ut.prototype.generate = yt;
  ut.prototype.decrypt = wt;
  (function () {
    function e(e, r, i) {
      var s = new ot();
      var a = e >> 1;
      this.e = parseInt(r, 16);
      var o = new t(r, 16);
      var l = this;
      function c() {
        function r() {
          if (l.p.compareTo(l.q) <= 0) {
            var e = l.p;
            l.p = l.q;
            l.q = e;
          }
          var n = l.p.subtract(t.ONE);
          var r = l.q.subtract(t.ONE);
          var s = n.multiply(r);
          if (s.gcd(o).compareTo(t.ONE) == 0) {
            l.n = l.p.multiply(l.q);
            l.d = o.modInverse(s);
            l.dmp1 = l.d.mod(n);
            l.dmq1 = l.d.mod(r);
            l.coeff = l.q.modInverse(l.p);
            setTimeout(function () {
              i();
            }, 0);
          } else {
            setTimeout(c, 0);
          }
        }
        function u() {
          l.q = n();
          l.q.fromNumberAsync(a, 1, s, function () {
            l.q.subtract(t.ONE).gcda(o, function (e) {
              if (e.compareTo(t.ONE) == 0 && l.q.isProbablePrime(10)) {
                setTimeout(r, 0);
              } else {
                setTimeout(u, 0);
              }
            });
          });
        }
        function d() {
          l.p = n();
          l.p.fromNumberAsync(e - a, 1, s, function () {
            l.p.subtract(t.ONE).gcda(o, function (e) {
              if (e.compareTo(t.ONE) == 0 && l.p.isProbablePrime(10)) {
                setTimeout(u, 0);
              } else {
                setTimeout(d, 0);
              }
            });
          });
        }
        setTimeout(d, 0);
      }
      setTimeout(c, 0);
    }
    ut.prototype.generateAsync = e;
    function r(e, t) {
      var n = this.s < 0 ? this.negate() : this.clone();
      var r = e.s < 0 ? e.negate() : e.clone();
      if (n.compareTo(r) < 0) {
        var i = n;
        n = r;
        r = i;
      }
      var s = n.getLowestSetBit();
      var a = r.getLowestSetBit();
      if (a < 0) {
        t(n);
      } else {
        if (a > s) {
          a = s;
        }
        if (a > 0) {
          n.rShiftTo(a, n);
          r.rShiftTo(a, r);
        }
        function o() {
          if ((s = n.getLowestSetBit()) > 0) {
            n.rShiftTo(s, n);
          }
          if ((s = r.getLowestSetBit()) > 0) {
            r.rShiftTo(s, r);
          }
          if (n.compareTo(r) >= 0) {
            n.subTo(r, n);
            n.rShiftTo(1, n);
          } else {
            r.subTo(n, r);
            r.rShiftTo(1, r);
          }
          if (n.signum() > 0) {
            setTimeout(o, 0);
          } else {
            if (a > 0) {
              r.lShiftTo(a, r);
            }
            setTimeout(function () {
              t(r);
            }, 0);
          }
        }
        setTimeout(o, 10);
      }
    }
    t.prototype.gcda = r;
    function i(e, n, r, i) {
      if (typeof n == "number") {
        if (e < 2) {
          this.fromInt(1);
        } else {
          this.fromNumber(e, r);
          if (!this.testBit(e - 1)) {
            this.bitwiseTo(t.ONE.shiftLeft(e - 1), le, this);
          }
          if (this.isEven()) {
            this.dAddOffset(1, 0);
          }
          var s = this;
          function a() {
            s.dAddOffset(2, 0);
            if (s.bitLength() > e) {
              s.subTo(t.ONE.shiftLeft(e - 1), s);
            }
            if (s.isProbablePrime(n)) {
              setTimeout(function () {
                i();
              }, 0);
            } else {
              setTimeout(a, 0);
            }
          }
          setTimeout(a, 0);
        }
      } else {
        var o = new Array();
        var l = e & 7;
        o.length = 1 + (e >> 3);
        n.nextBytes(o);
        if (l > 0) {
          o[0] &= (1 << l) - 1;
        } else {
          o[0] = 0;
        }
        this.fromString(o, 256);
      }
    }
    t.prototype.fromNumberAsync = i;
  })();
  var Ft = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var Ut = "=";
  var Bt = Bt || {};
  Bt.env = Bt.env || {};
  var $t = Bt;
  var Vt = Object.prototype;
  var zt = "[object Function]";
  var Wt = ["toString", "valueOf"];
  Bt.env.parseUA = function (e) {
    var t;
    function n(e) {
      var t = 0;
      return parseFloat(
        e.replace(/\./g, function () {
          if (t++ == 1) {
            return "";
          } else {
            return ".";
          }
        }),
      );
    }
    var r = navigator;
    var i = {
      ie: 0,
      opera: 0,
      gecko: 0,
      webkit: 0,
      chrome: 0,
      mobile: null,
      air: 0,
      ipad: 0,
      iphone: 0,
      ipod: 0,
      ios: null,
      android: 0,
      webos: 0,
      caja: r && r.cajaVersion,
      secure: false,
      os: null,
    };
    var s = e || (navigator && navigator.userAgent);
    var a = window && window.location;
    var o = a && a.href;
    i.secure = o && o.toLowerCase().indexOf("https") === 0;
    if (s) {
      if (/windows|win32/i.test(s)) {
        i.os = "windows";
      } else if (/macintosh/i.test(s)) {
        i.os = "macintosh";
      } else if (/rhino/i.test(s)) {
        i.os = "rhino";
      }
      if (/KHTML/.test(s)) {
        i.webkit = 1;
      }
      t = s.match(/AppleWebKit\/([^\s]*)/);
      if (t && t[1]) {
        i.webkit = n(t[1]);
        if (/ Mobile\//.test(s)) {
          i.mobile = "Apple";
          t = s.match(/OS ([^\s]*)/);
          if (t && t[1]) {
            t = n(t[1].replace("_", "."));
          }
          i.ios = t;
          i.ipad = i.ipod = i.iphone = 0;
          t = s.match(/iPad|iPod|iPhone/);
          if (t && t[0]) {
            i[t[0].toLowerCase()] = i.ios;
          }
        } else {
          t = s.match(/NokiaN[^\/]*|Android \d\.\d|webOS\/\d\.\d/);
          if (t) {
            i.mobile = t[0];
          }
          if (/webOS/.test(s)) {
            i.mobile = "WebOS";
            t = s.match(/webOS\/([^\s]*);/);
            if (t && t[1]) {
              i.webos = n(t[1]);
            }
          }
          if (/ Android/.test(s)) {
            i.mobile = "Android";
            t = s.match(/Android ([^\s]*);/);
            if (t && t[1]) {
              i.android = n(t[1]);
            }
          }
        }
        t = s.match(/Chrome\/([^\s]*)/);
        if (t && t[1]) {
          i.chrome = n(t[1]);
        } else {
          t = s.match(/AdobeAIR\/([^\s]*)/);
          if (t) {
            i.air = t[0];
          }
        }
      }
      if (!i.webkit) {
        t = s.match(/Opera[\s\/]([^\s]*)/);
        if (t && t[1]) {
          i.opera = n(t[1]);
          t = s.match(/Version\/([^\s]*)/);
          if (t && t[1]) {
            i.opera = n(t[1]);
          }
          t = s.match(/Opera Mini[^;]*/);
          if (t) {
            i.mobile = t[0];
          }
        } else {
          t = s.match(/MSIE\s([^;]*)/);
          if (t && t[1]) {
            i.ie = n(t[1]);
          } else {
            t = s.match(/Gecko\/([^\s]*)/);
            if (t) {
              i.gecko = 1;
              t = s.match(/rv:([^\s\)]*)/);
              if (t && t[1]) {
                i.gecko = n(t[1]);
              }
            }
          }
        }
      }
    }
    return i;
  };
  Bt.env.ua = Bt.env.parseUA();
  Bt.isFunction = function (e) {
    return typeof e == "function" || Vt.toString.apply(e) === zt;
  };
  Bt._IEEnumFix = Bt.env.ua.ie
    ? function (e, t) {
        var n;
        var r;
        var i;
        for (n = 0; n < Wt.length; n += 1) {
          r = Wt[n];
          i = t[r];
          if ($t.isFunction(i) && i != Vt[r]) {
            e[r] = i;
          }
        }
      }
    : function () {};
  Bt.extend = function (e, t, n) {
    if (!t || !e) {
      throw new Error(
        "extend failed, please check that all dependencies are included.",
      );
    }
    var r;
    function i() {}
    i.prototype = t.prototype;
    e.prototype = new i();
    e.prototype.constructor = e;
    e.superclass = t.prototype;
    if (t.prototype.constructor == Vt.constructor) {
      t.prototype.constructor = t;
    }
    if (n) {
      for (r in n) {
        if ($t.hasOwnProperty(n, r)) {
          e.prototype[r] = n[r];
        }
      }
      $t._IEEnumFix(e.prototype, n);
    }
  };
  if (typeof o == "undefined" || !o) {
    o = {};
  }
  if (typeof o.asn1 == "undefined" || !o.asn1) {
    o.asn1 = {};
  }
  o.asn1.ASN1Util = new (function () {
    this.integerToByteHex = function (e) {
      var t = e.toString(16);
      if (t.length % 2 == 1) {
        t = "0" + t;
      }
      return t;
    };
    this.bigIntToMinTwosComplementsHex = function (e) {
      var n = e.toString(16);
      if (n.substr(0, 1) != "-") {
        if (n.length % 2 == 1) {
          n = "0" + n;
        } else if (!n.match(/^[0-7]/)) {
          n = "00" + n;
        }
      } else {
        var r = n.substr(1);
        var i = r.length;
        if (i % 2 == 1) {
          i += 1;
        } else if (!n.match(/^[0-7]/)) {
          i += 2;
        }
        var s = "";
        for (var a = 0; i > a; a++) {
          s += "f";
        }
        var o = new t(s, 16);
        var l = o.xor(e).add(t.ONE);
        n = l.toString(16).replace(/^-/, "");
      }
      return n;
    };
    this.getPEMStringFromHex = function (e, t) {
      var n = CryptoJS.enc.Hex.parse(e);
      var r = CryptoJS.enc.Base64.stringify(n);
      var i = r.replace(/(.{64})/g, "$1\r\n");
      i = i.replace(/\r\n$/, "");
      return (
        "-----BEGIN " + t + "-----\r\n" + i + "\r\n-----END " + t + "-----\r\n"
      );
    };
  })();
  o.asn1.ASN1Object = function () {
    var e = "";
    this.getLengthHexFromValue = function () {
      if (typeof this.hV == "undefined" || this.hV == null) {
        throw "this.hV is null or undefined.";
      }
      if (this.hV.length % 2 == 1) {
        throw "value hex must be even length: n=" + e.length + ",v=" + this.hV;
      }
      var t = this.hV.length / 2;
      var n = t.toString(16);
      if (n.length % 2 == 1) {
        n = "0" + n;
      }
      if (t < 128) {
        return n;
      }
      var r = n.length / 2;
      if (r > 15) {
        throw "ASN.1 length too long to represent by 8x: n = " + t.toString(16);
      }
      var i = 128 + r;
      return i.toString(16) + n;
    };
    this.getEncodedHex = function () {
      if (this.hTLV == null || this.isModified) {
        this.hV = this.getFreshValueHex();
        this.hL = this.getLengthHexFromValue();
        this.hTLV = this.hT + this.hL + this.hV;
        this.isModified = false;
      }
      return this.hTLV;
    };
    this.getValueHex = function () {
      this.getEncodedHex();
      return this.hV;
    };
    this.getFreshValueHex = function () {
      return "";
    };
  };
  o.asn1.DERAbstractString = function (e) {
    o.asn1.DERAbstractString.superclass.constructor.call(this);
    this.getString = function () {
      return this.s;
    };
    this.setString = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.s = e;
      this.hV = stohex(this.s);
    };
    this.setStringHex = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.s = null;
      this.hV = e;
    };
    this.getFreshValueHex = function () {
      return this.hV;
    };
    if (typeof e != "undefined") {
      if (typeof e.str != "undefined") {
        this.setString(e.str);
      } else if (typeof e.hex != "undefined") {
        this.setStringHex(e.hex);
      }
    }
  };
  Bt.extend(o.asn1.DERAbstractString, o.asn1.ASN1Object);
  o.asn1.DERAbstractTime = function () {
    o.asn1.DERAbstractTime.superclass.constructor.call(this);
    this.localDateToUTC = function (e) {
      utc = e.getTime() + e.getTimezoneOffset() * 60000;
      var t = new Date(utc);
      return t;
    };
    this.formatDate = function (e, t) {
      var n = this.zeroPadding;
      var r = this.localDateToUTC(e);
      var i = String(r.getFullYear());
      if (t == "utc") {
        i = i.substr(2, 2);
      }
      var s = n(String(r.getMonth() + 1), 2);
      var a = n(String(r.getDate()), 2);
      var o = n(String(r.getHours()), 2);
      var l = n(String(r.getMinutes()), 2);
      var c = n(String(r.getSeconds()), 2);
      return i + s + a + o + l + c + "Z";
    };
    this.zeroPadding = function (e, t) {
      if (e.length >= t) {
        return e;
      } else {
        return new Array(t - e.length + 1).join("0") + e;
      }
    };
    this.getString = function () {
      return this.s;
    };
    this.setString = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.s = e;
      this.hV = stohex(this.s);
    };
    this.setByDateValue = function (e, t, n, r, i, s) {
      var a = new Date(Date.UTC(e, t - 1, n, r, i, s, 0));
      this.setByDate(a);
    };
    this.getFreshValueHex = function () {
      return this.hV;
    };
  };
  Bt.extend(o.asn1.DERAbstractTime, o.asn1.ASN1Object);
  o.asn1.DERAbstractStructured = function (e) {
    o.asn1.DERAbstractString.superclass.constructor.call(this);
    this.setByASN1ObjectArray = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.asn1Array = e;
    };
    this.appendASN1Object = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.asn1Array.push(e);
    };
    this.asn1Array = new Array();
    if (typeof e != "undefined" && typeof e.array != "undefined") {
      this.asn1Array = e.array;
    }
  };
  Bt.extend(o.asn1.DERAbstractStructured, o.asn1.ASN1Object);
  o.asn1.DERBoolean = function () {
    o.asn1.DERBoolean.superclass.constructor.call(this);
    this.hT = "01";
    this.hTLV = "0101ff";
  };
  Bt.extend(o.asn1.DERBoolean, o.asn1.ASN1Object);
  o.asn1.DERInteger = function (e) {
    o.asn1.DERInteger.superclass.constructor.call(this);
    this.hT = "02";
    this.setByBigInteger = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.hV = o.asn1.ASN1Util.bigIntToMinTwosComplementsHex(e);
    };
    this.setByInteger = function (e) {
      var n = new t(String(e), 10);
      this.setByBigInteger(n);
    };
    this.setValueHex = function (e) {
      this.hV = e;
    };
    this.getFreshValueHex = function () {
      return this.hV;
    };
    if (typeof e != "undefined") {
      if (typeof e.bigint != "undefined") {
        this.setByBigInteger(e.bigint);
      } else if (typeof e.int != "undefined") {
        this.setByInteger(e.int);
      } else if (typeof e.hex != "undefined") {
        this.setValueHex(e.hex);
      }
    }
  };
  Bt.extend(o.asn1.DERInteger, o.asn1.ASN1Object);
  o.asn1.DERBitString = function (e) {
    o.asn1.DERBitString.superclass.constructor.call(this);
    this.hT = "03";
    this.setHexValueIncludingUnusedBits = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.hV = e;
    };
    this.setUnusedBitsAndHexValue = function (e, t) {
      if (e < 0 || e > 7) {
        throw "unused bits shall be from 0 to 7: u = " + e;
      }
      var n = "0" + e;
      this.hTLV = null;
      this.isModified = true;
      this.hV = n + t;
    };
    this.setByBinaryString = function (e) {
      e = e.replace(/0+$/, "");
      var t = 8 - (e.length % 8);
      if (t == 8) {
        t = 0;
      }
      for (var n = 0; t >= n; n++) {
        e += "0";
      }
      var r = "";
      for (n = 0; n < e.length - 1; n += 8) {
        var i = e.substr(n, 8);
        var s = parseInt(i, 2).toString(16);
        if (s.length == 1) {
          s = "0" + s;
        }
        r += s;
      }
      this.hTLV = null;
      this.isModified = true;
      this.hV = "0" + t + r;
    };
    this.setByBooleanArray = function (e) {
      var t = "";
      for (var n = 0; n < e.length; n++) {
        t += e[n] == 1 ? "1" : "0";
      }
      this.setByBinaryString(t);
    };
    this.newFalseArray = function (e) {
      var t = new Array(e);
      for (var n = 0; e > n; n++) {
        t[n] = false;
      }
      return t;
    };
    this.getFreshValueHex = function () {
      return this.hV;
    };
    if (typeof e != "undefined") {
      if (typeof e.hex != "undefined") {
        this.setHexValueIncludingUnusedBits(e.hex);
      } else if (typeof e.bin != "undefined") {
        this.setByBinaryString(e.bin);
      } else if (typeof e.array != "undefined") {
        this.setByBooleanArray(e.array);
      }
    }
  };
  Bt.extend(o.asn1.DERBitString, o.asn1.ASN1Object);
  o.asn1.DEROctetString = function (e) {
    o.asn1.DEROctetString.superclass.constructor.call(this, e);
    this.hT = "04";
  };
  Bt.extend(o.asn1.DEROctetString, o.asn1.DERAbstractString);
  o.asn1.DERNull = function () {
    o.asn1.DERNull.superclass.constructor.call(this);
    this.hT = "05";
    this.hTLV = "0500";
  };
  Bt.extend(o.asn1.DERNull, o.asn1.ASN1Object);
  o.asn1.DERObjectIdentifier = function (e) {
    function n(e) {
      var t = e.toString(16);
      if (t.length == 1) {
        t = "0" + t;
      }
      return t;
    }
    function r(e) {
      var r = "";
      var i = new t(e, 10);
      var s = i.toString(2);
      var a = 7 - (s.length % 7);
      if (a == 7) {
        a = 0;
      }
      var o = "";
      for (var l = 0; a > l; l++) {
        o += "0";
      }
      s = o + s;
      for (l = 0; l < s.length - 1; l += 7) {
        var c = s.substr(l, 7);
        if (l != s.length - 7) {
          c = "1" + c;
        }
        r += n(parseInt(c, 2));
      }
      return r;
    }
    o.asn1.DERObjectIdentifier.superclass.constructor.call(this);
    this.hT = "06";
    this.setValueHex = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.s = null;
      this.hV = e;
    };
    this.setValueOidString = function (e) {
      if (!e.match(/^[0-9.]+$/)) {
        throw "malformed oid string: " + e;
      }
      var t = "";
      var i = e.split(".");
      var s = parseInt(i[0]) * 40 + parseInt(i[1]);
      t += n(s);
      i.splice(0, 2);
      for (var a = 0; a < i.length; a++) {
        t += r(i[a]);
      }
      this.hTLV = null;
      this.isModified = true;
      this.s = null;
      this.hV = t;
    };
    this.setValueName = function (e) {
      if (typeof o.asn1.x509.OID.name2oidList[e] == "undefined") {
        throw "DERObjectIdentifier oidName undefined: " + e;
      }
      var t = o.asn1.x509.OID.name2oidList[e];
      this.setValueOidString(t);
    };
    this.getFreshValueHex = function () {
      return this.hV;
    };
    if (typeof e != "undefined") {
      if (typeof e.oid != "undefined") {
        this.setValueOidString(e.oid);
      } else if (typeof e.hex != "undefined") {
        this.setValueHex(e.hex);
      } else if (typeof e.name != "undefined") {
        this.setValueName(e.name);
      }
    }
  };
  Bt.extend(o.asn1.DERObjectIdentifier, o.asn1.ASN1Object);
  o.asn1.DERUTF8String = function (e) {
    o.asn1.DERUTF8String.superclass.constructor.call(this, e);
    this.hT = "0c";
  };
  Bt.extend(o.asn1.DERUTF8String, o.asn1.DERAbstractString);
  o.asn1.DERNumericString = function (e) {
    o.asn1.DERNumericString.superclass.constructor.call(this, e);
    this.hT = "12";
  };
  Bt.extend(o.asn1.DERNumericString, o.asn1.DERAbstractString);
  o.asn1.DERPrintableString = function (e) {
    o.asn1.DERPrintableString.superclass.constructor.call(this, e);
    this.hT = "13";
  };
  Bt.extend(o.asn1.DERPrintableString, o.asn1.DERAbstractString);
  o.asn1.DERTeletexString = function (e) {
    o.asn1.DERTeletexString.superclass.constructor.call(this, e);
    this.hT = "14";
  };
  Bt.extend(o.asn1.DERTeletexString, o.asn1.DERAbstractString);
  o.asn1.DERIA5String = function (e) {
    o.asn1.DERIA5String.superclass.constructor.call(this, e);
    this.hT = "16";
  };
  Bt.extend(o.asn1.DERIA5String, o.asn1.DERAbstractString);
  o.asn1.DERUTCTime = function (e) {
    o.asn1.DERUTCTime.superclass.constructor.call(this, e);
    this.hT = "17";
    this.setByDate = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.date = e;
      this.s = this.formatDate(this.date, "utc");
      this.hV = stohex(this.s);
    };
    if (typeof e != "undefined") {
      if (typeof e.str != "undefined") {
        this.setString(e.str);
      } else if (typeof e.hex != "undefined") {
        this.setStringHex(e.hex);
      } else if (typeof e.date != "undefined") {
        this.setByDate(e.date);
      }
    }
  };
  Bt.extend(o.asn1.DERUTCTime, o.asn1.DERAbstractTime);
  o.asn1.DERGeneralizedTime = function (e) {
    o.asn1.DERGeneralizedTime.superclass.constructor.call(this, e);
    this.hT = "18";
    this.setByDate = function (e) {
      this.hTLV = null;
      this.isModified = true;
      this.date = e;
      this.s = this.formatDate(this.date, "gen");
      this.hV = stohex(this.s);
    };
    if (typeof e != "undefined") {
      if (typeof e.str != "undefined") {
        this.setString(e.str);
      } else if (typeof e.hex != "undefined") {
        this.setStringHex(e.hex);
      } else if (typeof e.date != "undefined") {
        this.setByDate(e.date);
      }
    }
  };
  Bt.extend(o.asn1.DERGeneralizedTime, o.asn1.DERAbstractTime);
  o.asn1.DERSequence = function (e) {
    o.asn1.DERSequence.superclass.constructor.call(this, e);
    this.hT = "30";
    this.getFreshValueHex = function () {
      var e = "";
      for (var t = 0; t < this.asn1Array.length; t++) {
        var n = this.asn1Array[t];
        e += n.getEncodedHex();
      }
      this.hV = e;
      return this.hV;
    };
  };
  Bt.extend(o.asn1.DERSequence, o.asn1.DERAbstractStructured);
  o.asn1.DERSet = function (e) {
    o.asn1.DERSet.superclass.constructor.call(this, e);
    this.hT = "31";
    this.getFreshValueHex = function () {
      var e = new Array();
      for (var t = 0; t < this.asn1Array.length; t++) {
        var n = this.asn1Array[t];
        e.push(n.getEncodedHex());
      }
      e.sort();
      this.hV = e.join("");
      return this.hV;
    };
  };
  Bt.extend(o.asn1.DERSet, o.asn1.DERAbstractStructured);
  o.asn1.DERTaggedObject = function (e) {
    o.asn1.DERTaggedObject.superclass.constructor.call(this);
    this.hT = "a0";
    this.hV = "";
    this.isExplicit = true;
    this.asn1Object = null;
    this.setASN1Object = function (e, t, n) {
      this.hT = t;
      this.isExplicit = e;
      this.asn1Object = n;
      if (this.isExplicit) {
        this.hV = this.asn1Object.getEncodedHex();
        this.hTLV = null;
        this.isModified = true;
      } else {
        this.hV = null;
        this.hTLV = n.getEncodedHex();
        this.hTLV = this.hTLV.replace(/^../, t);
        this.isModified = false;
      }
    };
    this.getFreshValueHex = function () {
      return this.hV;
    };
    if (typeof e != "undefined") {
      if (typeof e.tag != "undefined") {
        this.hT = e.tag;
      }
      if (typeof e.explicit != "undefined") {
        this.isExplicit = e.explicit;
      }
      if (typeof e.obj != "undefined") {
        this.asn1Object = e.obj;
        this.setASN1Object(this.isExplicit, this.hT, this.asn1Object);
      }
    }
  };
  Bt.extend(o.asn1.DERTaggedObject, o.asn1.ASN1Object);
  (function (e) {
    var t;
    var n = {
      decode: function (n) {
        var r;
        if (t === e) {
          var i = "0123456789ABCDEF";
          var s = " \f\n\r\t\xA0\u2028\u2029";
          t = [];
          r = 0;
          for (; r < 16; ++r) {
            t[i.charAt(r)] = r;
          }
          i = i.toLowerCase();
          r = 10;
          for (; r < 16; ++r) {
            t[i.charAt(r)] = r;
          }
          for (r = 0; r < s.length; ++r) {
            t[s.charAt(r)] = -1;
          }
        }
        var a = [];
        var o = 0;
        var l = 0;
        for (r = 0; r < n.length; ++r) {
          var c = n.charAt(r);
          if (c == "=") {
            break;
          }
          c = t[c];
          if (c != -1) {
            if (c === e) {
              throw "Illegal character at offset " + r;
            }
            o |= c;
            if (++l >= 2) {
              a[a.length] = o;
              o = 0;
              l = 0;
            } else {
              o <<= 4;
            }
          }
        }
        if (l) {
          throw "Hex encoding incomplete: 4 bits missing";
        }
        return a;
      },
    };
    window.Hex = n;
  })();
  (function (e) {
    var t;
    var n = {
      decode: function (n) {
        var r;
        if (t === e) {
          var i =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
          var s = "= \f\n\r\t\xA0\u2028\u2029";
          t = [];
          r = 0;
          for (; r < 64; ++r) {
            t[i.charAt(r)] = r;
          }
          for (r = 0; r < s.length; ++r) {
            t[s.charAt(r)] = -1;
          }
        }
        var a = [];
        var o = 0;
        var l = 0;
        for (r = 0; r < n.length; ++r) {
          var c = n.charAt(r);
          if (c == "=") {
            break;
          }
          c = t[c];
          if (c != -1) {
            if (c === e) {
              throw "Illegal character at offset " + r;
            }
            o |= c;
            if (++l >= 4) {
              a[a.length] = o >> 16;
              a[a.length] = (o >> 8) & 255;
              a[a.length] = o & 255;
              o = 0;
              l = 0;
            } else {
              o <<= 6;
            }
          }
        }
        switch (l) {
          case 1:
            throw "Base64 encoding incomplete: at least 2 bits missing";
          case 2:
            a[a.length] = o >> 10;
            break;
          case 3:
            a[a.length] = o >> 16;
            a[a.length] = (o >> 8) & 255;
        }
        return a;
      },
      re: /-----BEGIN [^-]+-----([A-Za-z0-9+\/=\s]+)-----END [^-]+-----|begin-base64[^\n]+\n([A-Za-z0-9+\/=\s]+)====/,
      unarmor: function (e) {
        var t = n.re.exec(e);
        if (t) {
          if (t[1]) {
            e = t[1];
          } else {
            if (!t[2]) {
              throw "RegExp out of sync";
            }
            e = t[2];
          }
        }
        return n.decode(e);
      },
    };
    window.Base64 = n;
  })();
  (function (e) {
    function t(e, n) {
      if (e instanceof t) {
        this.enc = e.enc;
        this.pos = e.pos;
      } else {
        this.enc = e;
        this.pos = n;
      }
    }
    function n(e, t, n, r, i) {
      this.stream = e;
      this.header = t;
      this.length = n;
      this.tag = r;
      this.sub = i;
    }
    var r = 100;
    var i = "…";
    var s = {
      tag: function (e, t) {
        var n = document.createElement(e);
        n.className = t;
        return n;
      },
      text: function (e) {
        return document.createTextNode(e);
      },
    };
    t.prototype.get = function (t) {
      if (t === e) {
        t = this.pos++;
      }
      if (t >= this.enc.length) {
        throw (
          "Requesting byte offset " +
          t +
          " on a stream of length " +
          this.enc.length
        );
      }
      return this.enc[t];
    };
    t.prototype.hexDigits = "0123456789ABCDEF";
    t.prototype.hexByte = function (e) {
      return (
        this.hexDigits.charAt((e >> 4) & 15) + this.hexDigits.charAt(e & 15)
      );
    };
    t.prototype.hexDump = function (e, t, n) {
      var r = "";
      for (var i = e; t > i; ++i) {
        r += this.hexByte(this.get(i));
        if (n !== true) {
          switch (i & 15) {
            case 7:
              r += "  ";
              break;
            case 15:
              r += "\n";
              break;
            default:
              r += " ";
          }
        }
      }
      return r;
    };
    t.prototype.parseStringISO = function (e, t) {
      var n = "";
      for (var r = e; t > r; ++r) {
        n += String.fromCharCode(this.get(r));
      }
      return n;
    };
    t.prototype.parseStringUTF = function (e, t) {
      var n = "";
      for (var r = e; t > r; ) {
        var i = this.get(r++);
        n += String.fromCharCode(
          i < 128
            ? i
            : i > 191 && i < 224
              ? ((i & 31) << 6) | (this.get(r++) & 63)
              : ((i & 15) << 12) |
                ((this.get(r++) & 63) << 6) |
                (this.get(r++) & 63),
        );
      }
      return n;
    };
    t.prototype.parseStringBMP = function (e, t) {
      var n = "";
      for (var r = e; t > r; r += 2) {
        var i = this.get(r);
        var s = this.get(r + 1);
        n += String.fromCharCode((i << 8) + s);
      }
      return n;
    };
    t.prototype.reTime =
      /^((?:1[89]|2\d)?\d\d)(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])([01]\d|2[0-3])(?:([0-5]\d)(?:([0-5]\d)(?:[.,](\d{1,3}))?)?)?(Z|[-+](?:[0]\d|1[0-2])([0-5]\d)?)?$/;
    t.prototype.parseTime = function (e, t) {
      var n = this.parseStringISO(e, t);
      var r = this.reTime.exec(n);
      if (r) {
        n = r[1] + "-" + r[2] + "-" + r[3] + " " + r[4];
        if (r[5]) {
          n += ":" + r[5];
          if (r[6]) {
            n += ":" + r[6];
            if (r[7]) {
              n += "." + r[7];
            }
          }
        }
        if (r[8]) {
          n += " UTC";
          if (r[8] != "Z") {
            n += r[8];
            if (r[9]) {
              n += ":" + r[9];
            }
          }
        }
        return n;
      } else {
        return "Unrecognized time: " + n;
      }
    };
    t.prototype.parseInteger = function (e, t) {
      var n = t - e;
      if (n > 4) {
        n <<= 3;
        var r = this.get(e);
        if (r === 0) {
          n -= 8;
        } else {
          while (r < 128) {
            r <<= 1;
            --n;
          }
        }
        return "(" + n + " bit)";
      }
      var i = 0;
      for (var s = e; t > s; ++s) {
        i = (i << 8) | this.get(s);
      }
      return i;
    };
    t.prototype.parseBitString = function (e, t) {
      var n = this.get(e);
      var r = ((t - e - 1) << 3) - n;
      var i = "(" + r + " bit)";
      if (r <= 20) {
        var s = n;
        i += " ";
        for (var a = t - 1; a > e; --a) {
          var o = this.get(a);
          for (var l = s; l < 8; ++l) {
            i += (o >> l) & 1 ? "1" : "0";
          }
          s = 0;
        }
      }
      return i;
    };
    t.prototype.parseOctetString = function (e, t) {
      var n = t - e;
      var s = "(" + n + " byte) ";
      if (n > r) {
        t = e + r;
      }
      for (var a = e; t > a; ++a) {
        s += this.hexByte(this.get(a));
      }
      if (n > r) {
        s += i;
      }
      return s;
    };
    t.prototype.parseOID = function (e, t) {
      var n = "";
      var r = 0;
      var i = 0;
      for (var s = e; t > s; ++s) {
        var a = this.get(s);
        r = (r << 7) | (a & 127);
        i += 7;
        if (!(a & 128)) {
          if (n === "") {
            var o = r < 80 ? (r < 40 ? 0 : 1) : 2;
            n = o + "." + (r - o * 40);
          } else {
            n += "." + (i >= 31 ? "bigint" : r);
          }
          r = i = 0;
        }
      }
      return n;
    };
    n.prototype.typeName = function () {
      if (this.tag === e) {
        return "unknown";
      }
      var t = this.tag >> 6;
      this.tag;
      var n = this.tag & 31;
      switch (t) {
        case 0:
          switch (n) {
            case 0:
              return "EOC";
            case 1:
              return "BOOLEAN";
            case 2:
              return "INTEGER";
            case 3:
              return "BIT_STRING";
            case 4:
              return "OCTET_STRING";
            case 5:
              return "NULL";
            case 6:
              return "OBJECT_IDENTIFIER";
            case 7:
              return "ObjectDescriptor";
            case 8:
              return "EXTERNAL";
            case 9:
              return "REAL";
            case 10:
              return "ENUMERATED";
            case 11:
              return "EMBEDDED_PDV";
            case 12:
              return "UTF8String";
            case 16:
              return "SEQUENCE";
            case 17:
              return "SET";
            case 18:
              return "NumericString";
            case 19:
              return "PrintableString";
            case 20:
              return "TeletexString";
            case 21:
              return "VideotexString";
            case 22:
              return "IA5String";
            case 23:
              return "UTCTime";
            case 24:
              return "GeneralizedTime";
            case 25:
              return "GraphicString";
            case 26:
              return "VisibleString";
            case 27:
              return "GeneralString";
            case 28:
              return "UniversalString";
            case 30:
              return "BMPString";
            default:
              return "Universal_" + n.toString(16);
          }
        case 1:
          return "Application_" + n.toString(16);
        case 2:
          return "[" + n + "]";
        case 3:
          return "Private_" + n.toString(16);
      }
    };
    n.prototype.reSeemsASCII = /^[ -~]+$/;
    n.prototype.content = function () {
      if (this.tag === e) {
        return null;
      }
      var t = this.tag >> 6;
      var n = this.tag & 31;
      var s = this.posContent();
      var a = Math.abs(this.length);
      if (t !== 0) {
        if (this.sub !== null) {
          return "(" + this.sub.length + " elem)";
        }
        var o = this.stream.parseStringISO(s, s + Math.min(a, r));
        if (this.reSeemsASCII.test(o)) {
          return o.substring(0, r * 2) + (o.length > r * 2 ? i : "");
        } else {
          return this.stream.parseOctetString(s, s + a);
        }
      }
      switch (n) {
        case 1:
          if (this.stream.get(s) === 0) {
            return "false";
          } else {
            return "true";
          }
        case 2:
          return this.stream.parseInteger(s, s + a);
        case 3:
          if (this.sub) {
            return "(" + this.sub.length + " elem)";
          } else {
            return this.stream.parseBitString(s, s + a);
          }
        case 4:
          if (this.sub) {
            return "(" + this.sub.length + " elem)";
          } else {
            return this.stream.parseOctetString(s, s + a);
          }
        case 6:
          return this.stream.parseOID(s, s + a);
        case 16:
        case 17:
          return "(" + this.sub.length + " elem)";
        case 12:
          return this.stream.parseStringUTF(s, s + a);
        case 18:
        case 19:
        case 20:
        case 21:
        case 22:
        case 26:
          return this.stream.parseStringISO(s, s + a);
        case 30:
          return this.stream.parseStringBMP(s, s + a);
        case 23:
        case 24:
          return this.stream.parseTime(s, s + a);
      }
      return null;
    };
    n.prototype.toString = function () {
      return (
        this.typeName() +
        "@" +
        this.stream.pos +
        "[header:" +
        this.header +
        ",length:" +
        this.length +
        ",sub:" +
        (this.sub === null ? "null" : this.sub.length) +
        "]"
      );
    };
    n.prototype.print = function (t) {
      if (t === e) {
        t = "";
      }
      document.writeln(t + this);
      if (this.sub !== null) {
        t += "  ";
        for (var n = 0, r = this.sub.length; r > n; ++n) {
          this.sub[n].print(t);
        }
      }
    };
    n.prototype.toPrettyString = function (t) {
      if (t === e) {
        t = "";
      }
      var n = t + this.typeName() + " @" + this.stream.pos;
      if (this.length >= 0) {
        n += "+";
      }
      n += this.length;
      if (this.tag & 32) {
        n += " (constructed)";
      } else if ((this.tag == 3 || this.tag == 4) && this.sub !== null) {
        n += " (encapsulates)";
      }
      n += "\n";
      if (this.sub !== null) {
        t += "  ";
        for (var r = 0, i = this.sub.length; i > r; ++r) {
          n += this.sub[r].toPrettyString(t);
        }
      }
      return n;
    };
    n.prototype.toDOM = function () {
      var e = s.tag("div", "node");
      e.asn1 = this;
      var t = s.tag("div", "head");
      var n = this.typeName().replace(/_/g, " ");
      t.innerHTML = n;
      var r = this.content();
      if (r !== null) {
        r = String(r).replace(/</g, "&lt;");
        var i = s.tag("span", "preview");
        i.appendChild(s.text(r));
        t.appendChild(i);
      }
      e.appendChild(t);
      this.node = e;
      this.head = t;
      var a = s.tag("div", "value");
      n = "Offset: " + this.stream.pos + "<br/>";
      n += "Length: " + this.header + "+";
      n += this.length >= 0 ? this.length : -this.length + " (undefined)";
      if (this.tag & 32) {
        n += "<br/>(constructed)";
      } else if ((this.tag == 3 || this.tag == 4) && this.sub !== null) {
        n += "<br/>(encapsulates)";
      }
      if (
        r !== null &&
        ((n += "<br/>Value:<br/><b>" + r + "</b>"),
        typeof oids == "object" && this.tag == 6)
      ) {
        var o = oids[r];
        if (o) {
          if (o.d) {
            n += "<br/>" + o.d;
          }
          if (o.c) {
            n += "<br/>" + o.c;
          }
          if (o.w) {
            n += "<br/>(warning!)";
          }
        }
      }
      a.innerHTML = n;
      e.appendChild(a);
      var l = s.tag("div", "sub");
      if (this.sub !== null) {
        for (var c = 0, u = this.sub.length; u > c; ++c) {
          l.appendChild(this.sub[c].toDOM());
        }
      }
      e.appendChild(l);
      t.onclick = function () {
        e.className =
          e.className == "node collapsed" ? "node" : "node collapsed";
      };
      return e;
    };
    n.prototype.posStart = function () {
      return this.stream.pos;
    };
    n.prototype.posContent = function () {
      return this.stream.pos + this.header;
    };
    n.prototype.posEnd = function () {
      return this.stream.pos + this.header + Math.abs(this.length);
    };
    n.prototype.fakeHover = function (e) {
      this.node.className += " hover";
      if (e) {
        this.head.className += " hover";
      }
    };
    n.prototype.fakeOut = function (e) {
      var t = / ?hover/;
      this.node.className = this.node.className.replace(t, "");
      if (e) {
        this.head.className = this.head.className.replace(t, "");
      }
    };
    n.prototype.toHexDOM_sub = function (e, t, n, r, i) {
      if (!(r >= i)) {
        var a = s.tag("span", t);
        a.appendChild(s.text(n.hexDump(r, i)));
        e.appendChild(a);
      }
    };
    n.prototype.toHexDOM = function (t) {
      var n = s.tag("span", "hex");
      if (t === e) {
        t = n;
      }
      this.head.hexNode = n;
      this.head.onmouseover = function () {
        this.hexNode.className = "hexCurrent";
      };
      this.head.onmouseout = function () {
        this.hexNode.className = "hex";
      };
      n.asn1 = this;
      n.onmouseover = function () {
        var e = !t.selected;
        if (e) {
          t.selected = this.asn1;
          this.className = "hexCurrent";
        }
        this.asn1.fakeHover(e);
      };
      n.onmouseout = function () {
        var e = t.selected == this.asn1;
        this.asn1.fakeOut(e);
        if (e) {
          t.selected = null;
          this.className = "hex";
        }
      };
      this.toHexDOM_sub(
        n,
        "tag",
        this.stream,
        this.posStart(),
        this.posStart() + 1,
      );
      this.toHexDOM_sub(
        n,
        this.length >= 0 ? "dlen" : "ulen",
        this.stream,
        this.posStart() + 1,
        this.posContent(),
      );
      if (this.sub === null) {
        n.appendChild(
          s.text(this.stream.hexDump(this.posContent(), this.posEnd())),
        );
      } else if (this.sub.length > 0) {
        var r = this.sub[0];
        var i = this.sub[this.sub.length - 1];
        this.toHexDOM_sub(
          n,
          "intro",
          this.stream,
          this.posContent(),
          r.posStart(),
        );
        for (var a = 0, o = this.sub.length; o > a; ++a) {
          n.appendChild(this.sub[a].toHexDOM(t));
        }
        this.toHexDOM_sub(n, "outro", this.stream, i.posEnd(), this.posEnd());
      }
      return n;
    };
    n.prototype.toHexString = function () {
      return this.stream.hexDump(this.posStart(), this.posEnd(), true);
    };
    n.decodeLength = function (e) {
      var t = e.get();
      var n = t & 127;
      if (n == t) {
        return n;
      }
      if (n > 3) {
        throw "Length over 24 bits not supported at position " + (e.pos - 1);
      }
      if (n === 0) {
        return -1;
      }
      t = 0;
      for (var r = 0; n > r; ++r) {
        t = (t << 8) | e.get();
      }
      return t;
    };
    n.hasContent = function (e, r, i) {
      if (e & 32) {
        return true;
      }
      if (e < 3 || e > 4) {
        return false;
      }
      var s = new t(i);
      if (e == 3) {
        s.get();
      }
      var a = s.get();
      if ((a >> 6) & 1) {
        return false;
      }
      try {
        var o = n.decodeLength(s);
        return s.pos - i.pos + o == r;
      } catch (l) {
        return false;
      }
    };
    n.decode = function (e) {
      if (!(e instanceof t)) {
        e = new t(e, 0);
      }
      var r = new t(e);
      var i = e.get();
      var s = n.decodeLength(e);
      var a = e.pos - r.pos;
      var o = null;
      if (n.hasContent(i, s, e)) {
        var l = e.pos;
        if (i == 3) {
          e.get();
        }
        o = [];
        if (s >= 0) {
          for (var c = l + s; e.pos < c; ) {
            o[o.length] = n.decode(e);
          }
          if (e.pos != c) {
            throw (
              "Content size is not correct for container starting at offset " +
              l
            );
          }
        } else {
          try {
            while (true) {
              var u = n.decode(e);
              if (u.tag === 0) {
                break;
              }
              o[o.length] = u;
            }
            s = l - e.pos;
          } catch (d) {
            throw "Exception while decoding undefined length content: " + d;
          }
        }
      } else {
        e.pos += s;
      }
      return new n(r, a, s, i, o);
    };
    n.test = function () {
      var e = [
        {
          value: [39],
          expected: 39,
        },
        {
          value: [129, 201],
          expected: 201,
        },
        {
          value: [131, 254, 220, 186],
          expected: 16702650,
        },
      ];
      for (var r = 0, i = e.length; i > r; ++r) {
        var s = new t(e[r].value, 0);
        var a = n.decodeLength(s);
        if (a != e[r].expected) {
          document.write(
            "In test[" + r + "] expected " + e[r].expected + " got " + a + "\n",
          );
        }
      }
    };
    window.ASN1 = n;
  })();
  ASN1.prototype.getHexStringValue = function () {
    var e = this.toHexString();
    var t = this.header * 2;
    var n = this.length * 2;
    return e.substr(t, n);
  };
  ut.prototype.parseKey = function (e) {
    try {
      var t = 0;
      var n = 0;
      var r = /^\s*(?:[0-9A-Fa-f][0-9A-Fa-f]\s*)+$/;
      var i = r.test(e) ? Hex.decode(e) : Base64.unarmor(e);
      var s = ASN1.decode(i);
      if (s.sub.length === 3) {
        s = s.sub[2].sub[0];
      }
      if (s.sub.length === 9) {
        t = s.sub[1].getHexStringValue();
        this.n = lt(t, 16);
        n = s.sub[2].getHexStringValue();
        this.e = parseInt(n, 16);
        var a = s.sub[3].getHexStringValue();
        this.d = lt(a, 16);
        var o = s.sub[4].getHexStringValue();
        this.p = lt(o, 16);
        var l = s.sub[5].getHexStringValue();
        this.q = lt(l, 16);
        var c = s.sub[6].getHexStringValue();
        this.dmp1 = lt(c, 16);
        var u = s.sub[7].getHexStringValue();
        this.dmq1 = lt(u, 16);
        var d = s.sub[8].getHexStringValue();
        this.coeff = lt(d, 16);
      } else {
        if (s.sub.length !== 2) {
          return false;
        }
        var p = s.sub[1];
        var h = p.sub[0];
        t = h.sub[0].getHexStringValue();
        this.n = lt(t, 16);
        n = h.sub[1].getHexStringValue();
        this.e = parseInt(n, 16);
      }
      return true;
    } catch (f) {
      return false;
    }
  };
  ut.prototype.getPrivateBaseKey = function () {
    var e = {
      array: [
        new o.asn1.DERInteger({
          int: 0,
        }),
        new o.asn1.DERInteger({
          bigint: this.n,
        }),
        new o.asn1.DERInteger({
          int: this.e,
        }),
        new o.asn1.DERInteger({
          bigint: this.d,
        }),
        new o.asn1.DERInteger({
          bigint: this.p,
        }),
        new o.asn1.DERInteger({
          bigint: this.q,
        }),
        new o.asn1.DERInteger({
          bigint: this.dmp1,
        }),
        new o.asn1.DERInteger({
          bigint: this.dmq1,
        }),
        new o.asn1.DERInteger({
          bigint: this.coeff,
        }),
      ],
    };
    var t = new o.asn1.DERSequence(e);
    return t.getEncodedHex();
  };
  ut.prototype.getPrivateBaseKeyB64 = function () {
    return bt(this.getPrivateBaseKey());
  };
  ut.prototype.getPublicBaseKey = function () {
    var e = {
      array: [
        new o.asn1.DERObjectIdentifier({
          oid: "1.2.840.113549.1.1.1",
        }),
        new o.asn1.DERNull(),
      ],
    };
    var t = new o.asn1.DERSequence(e);
    e = {
      array: [
        new o.asn1.DERInteger({
          bigint: this.n,
        }),
        new o.asn1.DERInteger({
          int: this.e,
        }),
      ],
    };
    var n = new o.asn1.DERSequence(e);
    e = {
      hex: "00" + n.getEncodedHex(),
    };
    var r = new o.asn1.DERBitString(e);
    e = {
      array: [t, r],
    };
    var i = new o.asn1.DERSequence(e);
    return i.getEncodedHex();
  };
  ut.prototype.getPublicBaseKeyB64 = function () {
    return bt(this.getPublicBaseKey());
  };
  ut.prototype.wordwrap = function (e, t) {
    t = t || 64;
    if (!e) {
      return e;
    }
    var n = "(.{1," + t + "})( +|$\n?)|(.{1," + t + "})";
    return e.match(RegExp(n, "g")).join("\n");
  };
  ut.prototype.getPrivateKey = function () {
    var e = "-----BEGIN RSA PRIVATE KEY-----\n";
    e += this.wordwrap(this.getPrivateBaseKeyB64()) + "\n";
    return e + "-----END RSA PRIVATE KEY-----";
  };
  ut.prototype.getPublicKey = function () {
    var e = "-----BEGIN PUBLIC KEY-----\n";
    e += this.wordwrap(this.getPublicBaseKeyB64()) + "\n";
    return e + "-----END PUBLIC KEY-----";
  };
  ut.prototype.hasPublicKeyProperty = function (e) {
    e = e || {};
    return e.hasOwnProperty("n") && e.hasOwnProperty("e");
  };
  ut.prototype.hasPrivateKeyProperty = function (e) {
    e = e || {};
    return (
      e.hasOwnProperty("n") &&
      e.hasOwnProperty("e") &&
      e.hasOwnProperty("d") &&
      e.hasOwnProperty("p") &&
      e.hasOwnProperty("q") &&
      e.hasOwnProperty("dmp1") &&
      e.hasOwnProperty("dmq1") &&
      e.hasOwnProperty("coeff")
    );
  };
  ut.prototype.parsePropertiesFrom = function (e) {
    this.n = e.n;
    this.e = e.e;
    if (e.hasOwnProperty("d")) {
      this.d = e.d;
      this.p = e.p;
      this.q = e.q;
      this.dmp1 = e.dmp1;
      this.dmq1 = e.dmq1;
      this.coeff = e.coeff;
    }
  };
  function Kt(e) {
    ut.call(this);
    if (e) {
      if (typeof e == "string") {
        this.parseKey(e);
      } else if (
        this.hasPrivateKeyProperty(e) ||
        this.hasPublicKeyProperty(e)
      ) {
        this.parsePropertiesFrom(e);
      }
    }
  }
  Kt.prototype = new ut();
  Kt.prototype.constructor = Kt;
  function Ht(e) {
    e = e || {};
    this.default_key_size = parseInt(e.default_key_size) || 1024;
    this.default_public_exponent = e.default_public_exponent || "010001";
    this.log = e.log || false;
    this.key = null;
  }
  Ht.prototype.setKey = function (e) {
    if (this.log) {
      this.key;
    }
    this.key = new Kt(e);
  };
  Ht.prototype.setPrivateKey = function (e) {
    this.setKey(e);
  };
  Ht.prototype.setPublicKey = function (e) {
    this.setKey(e);
  };
  Ht.prototype.decrypt = function (e) {
    try {
      return this.getKey().decrypt(vt(e));
    } catch (t) {
      return false;
    }
  };
  Ht.prototype.encrypt = function (e) {
    try {
      return bt(this.getKey().encrypt(e));
    } catch (t) {
      return false;
    }
  };
  Ht.prototype.getKey = function (e) {
    if (!this.key) {
      this.key = new Kt();
      if (e && {}.toString.call(e) === "[object Function]") {
        this.key.generateAsync(
          this.default_key_size,
          this.default_public_exponent,
          e,
        );
        return;
      }
      this.key.generate(this.default_key_size, this.default_public_exponent);
    }
    return this.key;
  };
  Ht.prototype.getPrivateKey = function () {
    return this.getKey().getPrivateKey();
  };
  Ht.prototype.getPrivateKeyB64 = function () {
    return this.getKey().getPrivateBaseKeyB64();
  };
  Ht.prototype.getPublicKey = function () {
    return this.getKey().getPublicKey();
  };
  Ht.prototype.getPublicKeyB64 = function () {
    return this.getKey().getPublicBaseKeyB64();
  };
  e.JSEncrypt = Ht;
})(l);
l.JSEncrypt;
var c = l.JSEncrypt || window.JSEncrypt;
class u {
  static encryptWithPublicKey(e, t) {
    if (!e) {
      throw new Error("加密数据不能为空");
    }
    if (!t) {
      throw new Error("公钥不能为空");
    }
    try {
      const n = new c();
      n.setPublicKey(t);
      const r = typeof e === "object" ? JSON.stringify(e) : String(e);
      const i = n.encrypt(r);
      return i || null;
    } catch (n) {
      throw n;
    }
  }
  static decryptWithPrivateKey(e, t, n = false) {
    if (!e) {
      throw new Error("加密数据不能为空");
    }
    if (!t) {
      throw new Error("私钥不能为空");
    }
    try {
      const i = new c();
      i.setPrivateKey(t);
      const s = i.decrypt(e);
      if (!s) {
        return null;
      }
      if (n) {
        try {
          return JSON.parse(s);
        } catch (r) {
          return s;
        }
      }
      return s;
    } catch (i) {
      throw i;
    }
  }
  static signWithPrivateKey(e, t) {
    if (!e) {
      throw new Error("签名数据不能为空");
    }
    if (!t) {
      throw new Error("私钥不能为空");
    }
    try {
      const n = new c();
      n.setPrivateKey(t);
      const r = typeof e === "object" ? JSON.stringify(e) : String(e);
      const i = n.sign(r, (e) => e, "sha256");
      return i || null;
    } catch (n) {
      throw n;
    }
  }
  static verifyWithPublicKey(e, t, n) {
    if (!e) {
      throw new Error("验证数据不能为空");
    }
    if (!t) {
      throw new Error("签名不能为空");
    }
    if (!n) {
      throw new Error("公钥不能为空");
    }
    try {
      const r = new c();
      r.setPublicKey(n);
      const i = typeof e === "object" ? JSON.stringify(e) : String(e);
      return r.verify(i, t, (e) => e);
    } catch (r) {
      return false;
    }
  }
  static generateKeyPair(e = 2048) {
    try {
      const t = new c({
        default_key_size: e,
      });
      const n = t.getKey();
      return {
        publicKey: n.getPublicKey(),
        privateKey: n.getPrivateKey(),
      };
    } catch (t) {
      throw t;
    }
  }
  static createInstance(e = {}) {
    const { publicKey: t, privateKey: n } = e;
    const r = new c();
    if (t) {
      r.setPublicKey(t);
    }
    if (n) {
      r.setPrivateKey(n);
    }
    return r;
  }
}
const d = u.encryptWithPublicKey.bind(u);
u.decryptWithPrivateKey.bind(u);
u.signWithPrivateKey.bind(u);
u.verifyWithPublicKey.bind(u);
u.generateKeyPair.bind(u);
u.createInstance.bind(u);

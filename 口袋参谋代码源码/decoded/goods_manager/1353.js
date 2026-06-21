require("./4114.js");
require("./6573.js");
require("./8100.js");
require("./7936.js");
require("./7467.js");
require("./4732.js");
require("./9577.js");
(function (t) {
  if (typeof exports === "object") {
    module.exports = t();
  } else if (typeof define === "function" && require.amdO) {
    define(t);
  } else {
    var r;
    try {
      r = window;
    } catch (i) {
      r = self;
    }
    r.SparkMD5 = t();
  }
})(function (e) {
  var t = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
  ];
  function n(e, t) {
    var n = e[0];
    var r = e[1];
    var i = e[2];
    var s = e[3];
    n += (((r & i) | (~r & s)) + t[0] - 680876936) | 0;
    n = (((n << 7) | (n >>> 25)) + r) | 0;
    s += (((n & r) | (~n & i)) + t[1] - 389564586) | 0;
    s = (((s << 12) | (s >>> 20)) + n) | 0;
    i += (((s & n) | (~s & r)) + t[2] + 606105819) | 0;
    i = (((i << 17) | (i >>> 15)) + s) | 0;
    r += (((i & s) | (~i & n)) + t[3] - 1044525330) | 0;
    r = (((r << 22) | (r >>> 10)) + i) | 0;
    n += (((r & i) | (~r & s)) + t[4] - 176418897) | 0;
    n = (((n << 7) | (n >>> 25)) + r) | 0;
    s += (((n & r) | (~n & i)) + t[5] + 1200080426) | 0;
    s = (((s << 12) | (s >>> 20)) + n) | 0;
    i += (((s & n) | (~s & r)) + t[6] - 1473231341) | 0;
    i = (((i << 17) | (i >>> 15)) + s) | 0;
    r += (((i & s) | (~i & n)) + t[7] - 45705983) | 0;
    r = (((r << 22) | (r >>> 10)) + i) | 0;
    n += (((r & i) | (~r & s)) + t[8] + 1770035416) | 0;
    n = (((n << 7) | (n >>> 25)) + r) | 0;
    s += (((n & r) | (~n & i)) + t[9] - 1958414417) | 0;
    s = (((s << 12) | (s >>> 20)) + n) | 0;
    i += (((s & n) | (~s & r)) + t[10] - 42063) | 0;
    i = (((i << 17) | (i >>> 15)) + s) | 0;
    r += (((i & s) | (~i & n)) + t[11] - 1990404162) | 0;
    r = (((r << 22) | (r >>> 10)) + i) | 0;
    n += (((r & i) | (~r & s)) + t[12] + 1804603682) | 0;
    n = (((n << 7) | (n >>> 25)) + r) | 0;
    s += (((n & r) | (~n & i)) + t[13] - 40341101) | 0;
    s = (((s << 12) | (s >>> 20)) + n) | 0;
    i += (((s & n) | (~s & r)) + t[14] - 1502002290) | 0;
    i = (((i << 17) | (i >>> 15)) + s) | 0;
    r += (((i & s) | (~i & n)) + t[15] + 1236535329) | 0;
    r = (((r << 22) | (r >>> 10)) + i) | 0;
    n += (((r & s) | (i & ~s)) + t[1] - 165796510) | 0;
    n = (((n << 5) | (n >>> 27)) + r) | 0;
    s += (((n & i) | (r & ~i)) + t[6] - 1069501632) | 0;
    s = (((s << 9) | (s >>> 23)) + n) | 0;
    i += (((s & r) | (n & ~r)) + t[11] + 643717713) | 0;
    i = (((i << 14) | (i >>> 18)) + s) | 0;
    r += (((i & n) | (s & ~n)) + t[0] - 373897302) | 0;
    r = (((r << 20) | (r >>> 12)) + i) | 0;
    n += (((r & s) | (i & ~s)) + t[5] - 701558691) | 0;
    n = (((n << 5) | (n >>> 27)) + r) | 0;
    s += (((n & i) | (r & ~i)) + t[10] + 38016083) | 0;
    s = (((s << 9) | (s >>> 23)) + n) | 0;
    i += (((s & r) | (n & ~r)) + t[15] - 660478335) | 0;
    i = (((i << 14) | (i >>> 18)) + s) | 0;
    r += (((i & n) | (s & ~n)) + t[4] - 405537848) | 0;
    r = (((r << 20) | (r >>> 12)) + i) | 0;
    n += (((r & s) | (i & ~s)) + t[9] + 568446438) | 0;
    n = (((n << 5) | (n >>> 27)) + r) | 0;
    s += (((n & i) | (r & ~i)) + t[14] - 1019803690) | 0;
    s = (((s << 9) | (s >>> 23)) + n) | 0;
    i += (((s & r) | (n & ~r)) + t[3] - 187363961) | 0;
    i = (((i << 14) | (i >>> 18)) + s) | 0;
    r += (((i & n) | (s & ~n)) + t[8] + 1163531501) | 0;
    r = (((r << 20) | (r >>> 12)) + i) | 0;
    n += (((r & s) | (i & ~s)) + t[13] - 1444681467) | 0;
    n = (((n << 5) | (n >>> 27)) + r) | 0;
    s += (((n & i) | (r & ~i)) + t[2] - 51403784) | 0;
    s = (((s << 9) | (s >>> 23)) + n) | 0;
    i += (((s & r) | (n & ~r)) + t[7] + 1735328473) | 0;
    i = (((i << 14) | (i >>> 18)) + s) | 0;
    r += (((i & n) | (s & ~n)) + t[12] - 1926607734) | 0;
    r = (((r << 20) | (r >>> 12)) + i) | 0;
    n += ((r ^ i ^ s) + t[5] - 378558) | 0;
    n = (((n << 4) | (n >>> 28)) + r) | 0;
    s += ((n ^ r ^ i) + t[8] - 2022574463) | 0;
    s = (((s << 11) | (s >>> 21)) + n) | 0;
    i += ((s ^ n ^ r) + t[11] + 1839030562) | 0;
    i = (((i << 16) | (i >>> 16)) + s) | 0;
    r += ((i ^ s ^ n) + t[14] - 35309556) | 0;
    r = (((r << 23) | (r >>> 9)) + i) | 0;
    n += ((r ^ i ^ s) + t[1] - 1530992060) | 0;
    n = (((n << 4) | (n >>> 28)) + r) | 0;
    s += ((n ^ r ^ i) + t[4] + 1272893353) | 0;
    s = (((s << 11) | (s >>> 21)) + n) | 0;
    i += ((s ^ n ^ r) + t[7] - 155497632) | 0;
    i = (((i << 16) | (i >>> 16)) + s) | 0;
    r += ((i ^ s ^ n) + t[10] - 1094730640) | 0;
    r = (((r << 23) | (r >>> 9)) + i) | 0;
    n += ((r ^ i ^ s) + t[13] + 681279174) | 0;
    n = (((n << 4) | (n >>> 28)) + r) | 0;
    s += ((n ^ r ^ i) + t[0] - 358537222) | 0;
    s = (((s << 11) | (s >>> 21)) + n) | 0;
    i += ((s ^ n ^ r) + t[3] - 722521979) | 0;
    i = (((i << 16) | (i >>> 16)) + s) | 0;
    r += ((i ^ s ^ n) + t[6] + 76029189) | 0;
    r = (((r << 23) | (r >>> 9)) + i) | 0;
    n += ((r ^ i ^ s) + t[9] - 640364487) | 0;
    n = (((n << 4) | (n >>> 28)) + r) | 0;
    s += ((n ^ r ^ i) + t[12] - 421815835) | 0;
    s = (((s << 11) | (s >>> 21)) + n) | 0;
    i += ((s ^ n ^ r) + t[15] + 530742520) | 0;
    i = (((i << 16) | (i >>> 16)) + s) | 0;
    r += ((i ^ s ^ n) + t[2] - 995338651) | 0;
    r = (((r << 23) | (r >>> 9)) + i) | 0;
    n += ((i ^ (r | ~s)) + t[0] - 198630844) | 0;
    n = (((n << 6) | (n >>> 26)) + r) | 0;
    s += ((r ^ (n | ~i)) + t[7] + 1126891415) | 0;
    s = (((s << 10) | (s >>> 22)) + n) | 0;
    i += ((n ^ (s | ~r)) + t[14] - 1416354905) | 0;
    i = (((i << 15) | (i >>> 17)) + s) | 0;
    r += ((s ^ (i | ~n)) + t[5] - 57434055) | 0;
    r = (((r << 21) | (r >>> 11)) + i) | 0;
    n += ((i ^ (r | ~s)) + t[12] + 1700485571) | 0;
    n = (((n << 6) | (n >>> 26)) + r) | 0;
    s += ((r ^ (n | ~i)) + t[3] - 1894986606) | 0;
    s = (((s << 10) | (s >>> 22)) + n) | 0;
    i += ((n ^ (s | ~r)) + t[10] - 1051523) | 0;
    i = (((i << 15) | (i >>> 17)) + s) | 0;
    r += ((s ^ (i | ~n)) + t[1] - 2054922799) | 0;
    r = (((r << 21) | (r >>> 11)) + i) | 0;
    n += ((i ^ (r | ~s)) + t[8] + 1873313359) | 0;
    n = (((n << 6) | (n >>> 26)) + r) | 0;
    s += ((r ^ (n | ~i)) + t[15] - 30611744) | 0;
    s = (((s << 10) | (s >>> 22)) + n) | 0;
    i += ((n ^ (s | ~r)) + t[6] - 1560198380) | 0;
    i = (((i << 15) | (i >>> 17)) + s) | 0;
    r += ((s ^ (i | ~n)) + t[13] + 1309151649) | 0;
    r = (((r << 21) | (r >>> 11)) + i) | 0;
    n += ((i ^ (r | ~s)) + t[4] - 145523070) | 0;
    n = (((n << 6) | (n >>> 26)) + r) | 0;
    s += ((r ^ (n | ~i)) + t[11] - 1120210379) | 0;
    s = (((s << 10) | (s >>> 22)) + n) | 0;
    i += ((n ^ (s | ~r)) + t[2] + 718787259) | 0;
    i = (((i << 15) | (i >>> 17)) + s) | 0;
    r += ((s ^ (i | ~n)) + t[9] - 343485551) | 0;
    r = (((r << 21) | (r >>> 11)) + i) | 0;
    e[0] = (n + e[0]) | 0;
    e[1] = (r + e[1]) | 0;
    e[2] = (i + e[2]) | 0;
    e[3] = (s + e[3]) | 0;
  }
  function r(e) {
    var t;
    var n = [];
    for (t = 0; t < 64; t += 4) {
      n[t >> 2] =
        e.charCodeAt(t) +
        (e.charCodeAt(t + 1) << 8) +
        (e.charCodeAt(t + 2) << 16) +
        (e.charCodeAt(t + 3) << 24);
    }
    return n;
  }
  function i(e) {
    var t;
    var n = [];
    for (t = 0; t < 64; t += 4) {
      n[t >> 2] = e[t] + (e[t + 1] << 8) + (e[t + 2] << 16) + (e[t + 3] << 24);
    }
    return n;
  }
  function s(e) {
    var t;
    var i;
    var s;
    var a;
    var o;
    var l;
    var c = e.length;
    var u = [1732584193, -271733879, -1732584194, 271733878];
    for (t = 64; t <= c; t += 64) {
      n(u, r(e.substring(t - 64, t)));
    }
    e = e.substring(t - 64);
    i = e.length;
    s = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    t = 0;
    for (; t < i; t += 1) {
      s[t >> 2] |= e.charCodeAt(t) << ((t % 4) << 3);
    }
    s[t >> 2] |= 128 << ((t % 4) << 3);
    if (t > 55) {
      n(u, s);
      t = 0;
      for (; t < 16; t += 1) {
        s[t] = 0;
      }
    }
    a = c * 8;
    a = a.toString(16).match(/(.*?)(.{0,8})$/);
    o = parseInt(a[2], 16);
    l = parseInt(a[1], 16) || 0;
    s[14] = o;
    s[15] = l;
    n(u, s);
    return u;
  }
  function a(e) {
    var t;
    var r;
    var s;
    var a;
    var o;
    var l;
    var c = e.length;
    var u = [1732584193, -271733879, -1732584194, 271733878];
    for (t = 64; t <= c; t += 64) {
      n(u, i(e.subarray(t - 64, t)));
    }
    e = t - 64 < c ? e.subarray(t - 64) : new Uint8Array(0);
    r = e.length;
    s = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    t = 0;
    for (; t < r; t += 1) {
      s[t >> 2] |= e[t] << ((t % 4) << 3);
    }
    s[t >> 2] |= 128 << ((t % 4) << 3);
    if (t > 55) {
      n(u, s);
      t = 0;
      for (; t < 16; t += 1) {
        s[t] = 0;
      }
    }
    a = c * 8;
    a = a.toString(16).match(/(.*?)(.{0,8})$/);
    o = parseInt(a[2], 16);
    l = parseInt(a[1], 16) || 0;
    s[14] = o;
    s[15] = l;
    n(u, s);
    return u;
  }
  function o(e) {
    var n;
    var r = "";
    for (n = 0; n < 4; n += 1) {
      r += t[(e >> (n * 8 + 4)) & 15] + t[(e >> (n * 8)) & 15];
    }
    return r;
  }
  function l(e) {
    var t;
    for (t = 0; t < e.length; t += 1) {
      e[t] = o(e[t]);
    }
    return e.join("");
  }
  function c(e) {
    if (/[\u0080-\uFFFF]/.test(e)) {
      e = unescape(encodeURIComponent(e));
    }
    return e;
  }
  function u(e, t) {
    var n;
    var r = e.length;
    var i = new ArrayBuffer(r);
    var s = new Uint8Array(i);
    for (n = 0; n < r; n += 1) {
      s[n] = e.charCodeAt(n);
    }
    if (t) {
      return s;
    } else {
      return i;
    }
  }
  function d(e) {
    return String.fromCharCode.apply(null, new Uint8Array(e));
  }
  function p(e, t, n) {
    var r = new Uint8Array(e.byteLength + t.byteLength);
    r.set(new Uint8Array(e));
    r.set(new Uint8Array(t), e.byteLength);
    if (n) {
      return r;
    } else {
      return r.buffer;
    }
  }
  function h(e) {
    var t;
    var n = [];
    var r = e.length;
    for (t = 0; t < r - 1; t += 2) {
      n.push(parseInt(e.substr(t, 2), 16));
    }
    return String.fromCharCode.apply(String, n);
  }
  function f() {
    this.reset();
  }
  if (l(s("hello")) !== "5d41402abc4b2a76b9719d911017c592") {
    (function (e, t) {
      var n = (e & 65535) + (t & 65535);
      var r = (e >> 16) + (t >> 16) + (n >> 16);
      return (r << 16) | (n & 65535);
    });
  }
  if (typeof ArrayBuffer !== "undefined" && !ArrayBuffer.prototype.slice) {
    (function () {
      function t(e, t) {
        e = e | 0 || 0;
        if (e < 0) {
          return Math.max(e + t, 0);
        } else {
          return Math.min(e, t);
        }
      }
      ArrayBuffer.prototype.slice = function (n, r) {
        var i;
        var s;
        var a;
        var o;
        var l = this.byteLength;
        var c = t(n, l);
        var u = l;
        if (r !== e) {
          u = t(r, l);
        }
        if (c > u) {
          return new ArrayBuffer(0);
        } else {
          i = u - c;
          s = new ArrayBuffer(i);
          a = new Uint8Array(s);
          o = new Uint8Array(this, c, i);
          a.set(o);
          return s;
        }
      };
    })();
  }
  f.prototype.append = function (e) {
    this.appendBinary(c(e));
    return this;
  };
  f.prototype.appendBinary = function (e) {
    this._buff += e;
    this._length += e.length;
    var t;
    var i = this._buff.length;
    for (t = 64; t <= i; t += 64) {
      n(this._hash, r(this._buff.substring(t - 64, t)));
    }
    this._buff = this._buff.substring(t - 64);
    return this;
  };
  f.prototype.end = function (e) {
    var t;
    var n;
    var r = this._buff;
    var i = r.length;
    var s = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (t = 0; t < i; t += 1) {
      s[t >> 2] |= r.charCodeAt(t) << ((t % 4) << 3);
    }
    this._finish(s, i);
    n = l(this._hash);
    if (e) {
      n = h(n);
    }
    this.reset();
    return n;
  };
  f.prototype.reset = function () {
    this._buff = "";
    this._length = 0;
    this._hash = [1732584193, -271733879, -1732584194, 271733878];
    return this;
  };
  f.prototype.getState = function () {
    return {
      buff: this._buff,
      length: this._length,
      hash: this._hash.slice(),
    };
  };
  f.prototype.setState = function (e) {
    this._buff = e.buff;
    this._length = e.length;
    this._hash = e.hash;
    return this;
  };
  f.prototype.destroy = function () {
    delete this._hash;
    delete this._buff;
    delete this._length;
  };
  f.prototype._finish = function (e, t) {
    var r;
    var i;
    var s;
    var a = t;
    e[a >> 2] |= 128 << ((a % 4) << 3);
    if (a > 55) {
      n(this._hash, e);
      a = 0;
      for (; a < 16; a += 1) {
        e[a] = 0;
      }
    }
    r = this._length * 8;
    r = r.toString(16).match(/(.*?)(.{0,8})$/);
    i = parseInt(r[2], 16);
    s = parseInt(r[1], 16) || 0;
    e[14] = i;
    e[15] = s;
    n(this._hash, e);
  };
  f.hash = function (e, t) {
    return f.hashBinary(c(e), t);
  };
  f.hashBinary = function (e, t) {
    var n = s(e);
    var r = l(n);
    if (t) {
      return h(r);
    } else {
      return r;
    }
  };
  f.ArrayBuffer = function () {
    this.reset();
  };
  f.ArrayBuffer.prototype.append = function (e) {
    var t;
    var r = p(this._buff.buffer, e, true);
    var s = r.length;
    this._length += e.byteLength;
    t = 64;
    for (; t <= s; t += 64) {
      n(this._hash, i(r.subarray(t - 64, t)));
    }
    this._buff =
      t - 64 < s ? new Uint8Array(r.buffer.slice(t - 64)) : new Uint8Array(0);
    return this;
  };
  f.ArrayBuffer.prototype.end = function (e) {
    var t;
    var n;
    var r = this._buff;
    var i = r.length;
    var s = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (t = 0; t < i; t += 1) {
      s[t >> 2] |= r[t] << ((t % 4) << 3);
    }
    this._finish(s, i);
    n = l(this._hash);
    if (e) {
      n = h(n);
    }
    this.reset();
    return n;
  };
  f.ArrayBuffer.prototype.reset = function () {
    this._buff = new Uint8Array(0);
    this._length = 0;
    this._hash = [1732584193, -271733879, -1732584194, 271733878];
    return this;
  };
  f.ArrayBuffer.prototype.getState = function () {
    var e = f.prototype.getState.call(this);
    e.buff = d(e.buff);
    return e;
  };
  f.ArrayBuffer.prototype.setState = function (e) {
    e.buff = u(e.buff, true);
    return f.prototype.setState.call(this, e);
  };
  f.ArrayBuffer.prototype.destroy = f.prototype.destroy;
  f.ArrayBuffer.prototype._finish = f.prototype._finish;
  f.ArrayBuffer.hash = function (e, t) {
    var n = a(new Uint8Array(e));
    var r = l(n);
    if (t) {
      return h(r);
    } else {
      return r;
    }
  };
  return f;
});
exports.default = SparkMD5;

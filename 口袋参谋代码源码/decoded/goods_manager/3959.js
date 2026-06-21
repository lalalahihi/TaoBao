require.d(exports, {
  CFB: function () {
    return Ze;
  },
  SSF: function () {
    return He;
  },
  parse_xlscfb: function () {
    return hy;
  },
  parse_zip: function () {
    return z_;
  },
  read: function () {
    return rw;
  },
  readFile: function () {
    return iw;
  },
  readFileSync: function () {
    return iw;
  },
  set_cptable: function () {
    return w;
  },
  set_fs: function () {
    return tt;
  },
  stream: function () {
    return zw;
  },
  utils: function () {
    return Fw;
  },
  version: function () {
    return Ww;
  },
  write: function () {
    return fw;
  },
  writeFile: function () {
    return gw;
  },
  writeFileAsync: function () {
    return _w;
  },
  writeFileSync: function () {
    return gw;
  },
  writeFileXLSX: function () {
    return yw;
  },
  writeXLSX: function () {
    return hw;
  },
});
/*! xlsx.js (C) 2013-present SheetJS -- http://sheetjs.com */
var r = {
  version: "0.18.5",
};
var i = 1200;
var s = 1252;
var a = [
  874, 932, 936, 949, 950, 1250, 1251, 1252, 1253, 1254, 1255, 1256, 1257, 1258,
  10000,
];
var o = {
  0: 1252,
  1: 65001,
  2: 65001,
  77: 10000,
  128: 932,
  129: 949,
  130: 1361,
  134: 936,
  136: 950,
  161: 1253,
  162: 1254,
  163: 1258,
  177: 1255,
  178: 1256,
  186: 1257,
  204: 1251,
  222: 874,
  238: 1250,
  255: 1252,
  69: 6969,
};
function l(e) {
  if (a.indexOf(e) != -1) {
    s = o[0] = e;
  }
}
function c() {
  l(1252);
}
function u(e) {
  i = e;
  l(e);
}
function d() {
  u(1200);
  c();
}
function p(e) {
  var t = [];
  for (var n = 0, r = e.length; n < r; ++n) {
    t[n] = e.charCodeAt(n);
  }
  return t;
}
function h(e) {
  var t = [];
  for (var n = 0; n < e.length >> 1; ++n) {
    t[n] = String.fromCharCode(
      e.charCodeAt(n * 2) + (e.charCodeAt(n * 2 + 1) << 8),
    );
  }
  return t.join("");
}
function f(e) {
  var t = [];
  for (var n = 0; n < e.length >> 1; ++n) {
    t[n] = String.fromCharCode(
      e.charCodeAt(n * 2 + 1) + (e.charCodeAt(n * 2) << 8),
    );
  }
  return t.join("");
}
var m;
function g(e) {
  var t = e.charCodeAt(0);
  var n = e.charCodeAt(1);
  if (t == 255 && n == 254) {
    return h(e.slice(2));
  } else if (t == 254 && n == 255) {
    return f(e.slice(2));
  } else if (t == 65279) {
    return e.slice(1);
  } else {
    return e;
  }
}
function y(e) {
  return String.fromCharCode(e);
}
function _(e) {
  return String.fromCharCode(e);
}
function w(e) {
  m = e;
  u = function (e) {
    i = e;
    l(e);
  };
  g = function (e) {
    if (e.charCodeAt(0) === 255 && e.charCodeAt(1) === 254) {
      return m.utils.decode(1200, p(e.slice(2)));
    } else {
      return e;
    }
  };
  y = function (e) {
    if (i === 1200) {
      return String.fromCharCode(e);
    } else {
      return m.utils.decode(i, [e & 255, e >> 8])[0];
    }
  };
  _ = function (e) {
    return m.utils.decode(s, [e])[0];
  };
  nr();
}
var b = null;
var v = true;
var k = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function S(e) {
  var t = "";
  var n = 0;
  var r = 0;
  var i = 0;
  var s = 0;
  var a = 0;
  var o = 0;
  var l = 0;
  for (var c = 0; c < e.length; ) {
    n = e.charCodeAt(c++);
    s = n >> 2;
    r = e.charCodeAt(c++);
    a = ((n & 3) << 4) | (r >> 4);
    i = e.charCodeAt(c++);
    o = ((r & 15) << 2) | (i >> 6);
    l = i & 63;
    if (isNaN(r)) {
      o = l = 64;
    } else if (isNaN(i)) {
      l = 64;
    }
    t += k.charAt(s) + k.charAt(a) + k.charAt(o) + k.charAt(l);
  }
  return t;
}
function x(e) {
  var t = "";
  var n = 0;
  var r = 0;
  var i = 0;
  var s = 0;
  var a = 0;
  var o = 0;
  var l = 0;
  e = e.replace(/[^\w\+\/\=]/g, "");
  for (var c = 0; c < e.length; ) {
    s = k.indexOf(e.charAt(c++));
    a = k.indexOf(e.charAt(c++));
    n = (s << 2) | (a >> 4);
    t += String.fromCharCode(n);
    o = k.indexOf(e.charAt(c++));
    r = ((a & 15) << 4) | (o >> 2);
    if (o !== 64) {
      t += String.fromCharCode(r);
    }
    l = k.indexOf(e.charAt(c++));
    i = ((o & 3) << 6) | l;
    if (l !== 64) {
      t += String.fromCharCode(i);
    }
  }
  return t;
}
var C = (function () {
  return (
    typeof Buffer !== "undefined" &&
    typeof process !== "undefined" &&
    typeof process.versions !== "undefined" &&
    !!process.versions.node
  );
})();
var E = (function () {
  if (typeof Buffer !== "undefined") {
    var e = !Buffer.from;
    if (!e) {
      try {
        Buffer.from("foo", "utf8");
      } catch (t) {
        e = true;
      }
    }
    if (e) {
      return function (e, t) {
        if (t) {
          return new Buffer(e, t);
        } else {
          return new Buffer(e);
        }
      };
    } else {
      return Buffer.from.bind(Buffer);
    }
  }
  return function () {};
})();
function I(e) {
  if (C) {
    if (Buffer.alloc) {
      return Buffer.alloc(e);
    } else {
      return new Buffer(e);
    }
  } else if (typeof Uint8Array != "undefined") {
    return new Uint8Array(e);
  } else {
    return new Array(e);
  }
}
function T(e) {
  if (C) {
    if (Buffer.allocUnsafe) {
      return Buffer.allocUnsafe(e);
    } else {
      return new Buffer(e);
    }
  } else if (typeof Uint8Array != "undefined") {
    return new Uint8Array(e);
  } else {
    return new Array(e);
  }
}
function A(e) {
  if (C) {
    return E(e, "binary");
  } else {
    return e.split("").map(function (e) {
      return e.charCodeAt(0) & 255;
    });
  }
}
function P(e) {
  if (typeof ArrayBuffer === "undefined") {
    return A(e);
  }
  var t = new ArrayBuffer(e.length);
  var n = new Uint8Array(t);
  for (var r = 0; r != e.length; ++r) {
    n[r] = e.charCodeAt(r) & 255;
  }
  return t;
}
function D(e) {
  if (Array.isArray(e)) {
    return e
      .map(function (e) {
        return String.fromCharCode(e);
      })
      .join("");
  }
  var t = [];
  for (var n = 0; n < e.length; ++n) {
    t[n] = String.fromCharCode(e[n]);
  }
  return t.join("");
}
function M(e) {
  if (typeof Uint8Array === "undefined") {
    throw new Error("Unsupported");
  }
  return new Uint8Array(e);
}
function O(e) {
  if (typeof ArrayBuffer == "undefined") {
    throw new Error("Unsupported");
  }
  if (e instanceof ArrayBuffer) {
    return O(new Uint8Array(e));
  }
  var t = new Array(e.length);
  for (var n = 0; n < e.length; ++n) {
    t[n] = e[n];
  }
  return t;
}
var L = C
  ? function (e) {
      return Buffer.concat(
        e.map(function (e) {
          if (Buffer.isBuffer(e)) {
            return e;
          } else {
            return E(e);
          }
        }),
      );
    }
  : function (e) {
      if (typeof Uint8Array !== "undefined") {
        var t = 0;
        var n = 0;
        for (t = 0; t < e.length; ++t) {
          n += e[t].length;
        }
        var r = new Uint8Array(n);
        var i = 0;
        t = 0;
        n = 0;
        for (; t < e.length; n += i, ++t) {
          i = e[t].length;
          if (e[t] instanceof Uint8Array) {
            r.set(e[t], n);
          } else {
            if (typeof e[t] == "string") {
              throw "wtf";
            }
            r.set(new Uint8Array(e[t]), n);
          }
        }
        return r;
      }
      return [].concat.apply(
        [],
        e.map(function (e) {
          if (Array.isArray(e)) {
            return e;
          } else {
            return [].slice.call(e);
          }
        }),
      );
    };
function R(e) {
  var t = [];
  var n = 0;
  var r = e.length + 250;
  var i = I(e.length + 255);
  for (var s = 0; s < e.length; ++s) {
    var a = e.charCodeAt(s);
    if (a < 128) {
      i[n++] = a;
    } else if (a < 2048) {
      i[n++] = ((a >> 6) & 31) | 192;
      i[n++] = (a & 63) | 128;
    } else if (a >= 55296 && a < 57344) {
      a = 64 + (a & 1023);
      var o = e.charCodeAt(++s) & 1023;
      i[n++] = ((a >> 8) & 7) | 240;
      i[n++] = ((a >> 2) & 63) | 128;
      i[n++] = ((o >> 6) & 15) | 128 | ((a & 3) << 4);
      i[n++] = (o & 63) | 128;
    } else {
      i[n++] = ((a >> 12) & 15) | 224;
      i[n++] = ((a >> 6) & 63) | 128;
      i[n++] = (a & 63) | 128;
    }
    if (n > r) {
      t.push(i.slice(0, n));
      n = 0;
      i = I(65535);
      r = 65530;
    }
  }
  t.push(i.slice(0, n));
  return L(t);
}
var N = /\u0000/g;
var q = /[\u0001-\u0006]/g;
function j(e) {
  var t = "";
  var n = e.length - 1;
  while (n >= 0) {
    t += e.charAt(n--);
  }
  return t;
}
function F(e, t) {
  var n = "" + e;
  if (n.length >= t) {
    return n;
  } else {
    return St("0", t - n.length) + n;
  }
}
function U(e, t) {
  var n = "" + e;
  if (n.length >= t) {
    return n;
  } else {
    return St(" ", t - n.length) + n;
  }
}
function B(e, t) {
  var n = "" + e;
  if (n.length >= t) {
    return n;
  } else {
    return n + St(" ", t - n.length);
  }
}
function V(e, t) {
  var n = "" + Math.round(e);
  if (n.length >= t) {
    return n;
  } else {
    return St("0", t - n.length) + n;
  }
}
function z(e, t) {
  var n = "" + e;
  if (n.length >= t) {
    return n;
  } else {
    return St("0", t - n.length) + n;
  }
}
var W = Math.pow(2, 32);
function K(e, t) {
  if (e > W || e < -W) {
    return V(e, t);
  }
  var n = Math.round(e);
  return z(n, t);
}
function H(e, t) {
  t = t || 0;
  return (
    e.length >= 7 + t &&
    (e.charCodeAt(t) | 32) === 103 &&
    (e.charCodeAt(t + 1) | 32) === 101 &&
    (e.charCodeAt(t + 2) | 32) === 110 &&
    (e.charCodeAt(t + 3) | 32) === 101 &&
    (e.charCodeAt(t + 4) | 32) === 114 &&
    (e.charCodeAt(t + 5) | 32) === 97 &&
    (e.charCodeAt(t + 6) | 32) === 108
  );
}
var J = [
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
  ["Sat", "Saturday"],
];
var G = [
  ["J", "Jan", "January"],
  ["F", "Feb", "February"],
  ["M", "Mar", "March"],
  ["A", "Apr", "April"],
  ["M", "May", "May"],
  ["J", "Jun", "June"],
  ["J", "Jul", "July"],
  ["A", "Aug", "August"],
  ["S", "Sep", "September"],
  ["O", "Oct", "October"],
  ["N", "Nov", "November"],
  ["D", "Dec", "December"],
];
function X(e) {
  e ||= {};
  e[0] = "General";
  e[1] = "0";
  e[2] = "0.00";
  e[3] = "#,##0";
  e[4] = "#,##0.00";
  e[9] = "0%";
  e[10] = "0.00%";
  e[11] = "0.00E+00";
  e[12] = "# ?/?";
  e[13] = "# ??/??";
  e[14] = "m/d/yy";
  e[15] = "d-mmm-yy";
  e[16] = "d-mmm";
  e[17] = "mmm-yy";
  e[18] = "h:mm AM/PM";
  e[19] = "h:mm:ss AM/PM";
  e[20] = "h:mm";
  e[21] = "h:mm:ss";
  e[22] = "m/d/yy h:mm";
  e[37] = "#,##0 ;(#,##0)";
  e[38] = "#,##0 ;[Red](#,##0)";
  e[39] = "#,##0.00;(#,##0.00)";
  e[40] = "#,##0.00;[Red](#,##0.00)";
  e[45] = "mm:ss";
  e[46] = "[h]:mm:ss";
  e[47] = "mmss.0";
  e[48] = "##0.0E+0";
  e[49] = "@";
  e[56] = '"上午/下午 "hh"時"mm"分"ss"秒 "';
  return e;
}
var Y = {
  0: "General",
  1: "0",
  2: "0.00",
  3: "#,##0",
  4: "#,##0.00",
  9: "0%",
  10: "0.00%",
  11: "0.00E+00",
  12: "# ?/?",
  13: "# ??/??",
  14: "m/d/yy",
  15: "d-mmm-yy",
  16: "d-mmm",
  17: "mmm-yy",
  18: "h:mm AM/PM",
  19: "h:mm:ss AM/PM",
  20: "h:mm",
  21: "h:mm:ss",
  22: "m/d/yy h:mm",
  37: "#,##0 ;(#,##0)",
  38: "#,##0 ;[Red](#,##0)",
  39: "#,##0.00;(#,##0.00)",
  40: "#,##0.00;[Red](#,##0.00)",
  45: "mm:ss",
  46: "[h]:mm:ss",
  47: "mmss.0",
  48: "##0.0E+0",
  49: "@",
  56: '"上午/下午 "hh"時"mm"分"ss"秒 "',
};
var Q = {
  5: 37,
  6: 38,
  7: 39,
  8: 40,
  23: 0,
  24: 0,
  25: 0,
  26: 0,
  27: 14,
  28: 14,
  29: 14,
  30: 14,
  31: 14,
  50: 14,
  51: 14,
  52: 14,
  53: 14,
  54: 14,
  55: 14,
  56: 14,
  57: 14,
  58: 14,
  59: 1,
  60: 2,
  61: 3,
  62: 4,
  67: 9,
  68: 10,
  69: 12,
  70: 13,
  71: 14,
  72: 14,
  73: 15,
  74: 16,
  75: 17,
  76: 20,
  77: 21,
  78: 22,
  79: 45,
  80: 46,
  81: 47,
  82: 0,
};
var Z = {
  5: '"$"#,##0_);\\("$"#,##0\\)',
  63: '"$"#,##0_);\\("$"#,##0\\)',
  6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  41: '_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',
  42: '_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',
  43: '_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',
  44: '_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)',
};
function ee(e, t, n) {
  var r = e < 0 ? -1 : 1;
  var i = e * r;
  var s = 0;
  var a = 1;
  var o = 0;
  var l = 1;
  var c = 0;
  var u = 0;
  var d = Math.floor(i);
  while (c < t) {
    d = Math.floor(i);
    o = d * a + s;
    u = d * c + l;
    if (i - d < 5e-8) {
      break;
    }
    i = 1 / (i - d);
    s = a;
    a = o;
    l = c;
    c = u;
  }
  if (u > t) {
    if (c > t) {
      u = l;
      o = s;
    } else {
      u = c;
      o = a;
    }
  }
  if (!n) {
    return [0, r * o, u];
  }
  var p = Math.floor((r * o) / u);
  return [p, r * o - p * u, u];
}
function te(e, t, n) {
  if (e > 2958465 || e < 0) {
    return null;
  }
  var r = e | 0;
  var i = Math.floor((e - r) * 86400);
  var s = 0;
  var a = [];
  var o = {
    D: r,
    T: i,
    u: (e - r) * 86400 - i,
    y: 0,
    m: 0,
    d: 0,
    H: 0,
    M: 0,
    S: 0,
    q: 0,
  };
  if (Math.abs(o.u) < 0.000001) {
    o.u = 0;
  }
  if (t && t.date1904) {
    r += 1462;
  }
  if (o.u > 0.9999) {
    o.u = 0;
    if (++i == 86400) {
      o.T = i = 0;
      ++r;
      ++o.D;
    }
  }
  if (r === 60) {
    a = n ? [1317, 10, 29] : [1900, 2, 29];
    s = 3;
  } else if (r === 0) {
    a = n ? [1317, 8, 29] : [1900, 1, 0];
    s = 6;
  } else {
    if (r > 60) {
      --r;
    }
    var l = new Date(1900, 0, 1);
    l.setDate(l.getDate() + r - 1);
    a = [l.getFullYear(), l.getMonth() + 1, l.getDate()];
    s = l.getDay();
    if (r < 60) {
      s = (s + 6) % 7;
    }
    if (n) {
      s = pe(l, a);
    }
  }
  o.y = a[0];
  o.m = a[1];
  o.d = a[2];
  o.S = i % 60;
  i = Math.floor(i / 60);
  o.M = i % 60;
  i = Math.floor(i / 60);
  o.H = i;
  o.q = s;
  return o;
}
var ne = new Date(1899, 11, 31, 0, 0, 0);
var re = ne.getTime();
var ie = new Date(1900, 2, 1, 0, 0, 0);
function se(e, t) {
  var n = e.getTime();
  if (t) {
    n -= 126230400000;
  } else if (e >= ie) {
    n += 86400000;
  }
  return (
    (n - (re + (e.getTimezoneOffset() - ne.getTimezoneOffset()) * 60000)) /
    86400000
  );
}
function ae(e) {
  if (e.indexOf(".") == -1) {
    return e;
  } else {
    return e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
  }
}
function oe(e) {
  if (e.indexOf("E") == -1) {
    return e;
  } else {
    return e
      .replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E")
      .replace(/(E[+-])(\d)$/, "$10$2");
  }
}
function le(e) {
  var t = e < 0 ? 12 : 11;
  var n = ae(e.toFixed(12));
  if (n.length <= t) {
    return n;
  } else {
    n = e.toPrecision(10);
    if (n.length <= t) {
      return n;
    } else {
      return e.toExponential(5);
    }
  }
}
function ce(e) {
  var t = ae(e.toFixed(11));
  if (t.length > (e < 0 ? 12 : 11) || t === "0" || t === "-0") {
    return e.toPrecision(6);
  } else {
    return t;
  }
}
function ue(e) {
  var t;
  var n = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E);
  t =
    n >= -4 && n <= -1
      ? e.toPrecision(10 + n)
      : Math.abs(n) <= 9
        ? le(e)
        : n === 10
          ? e.toFixed(10).substr(0, 12)
          : ce(e);
  return ae(oe(t.toUpperCase()));
}
function de(e, t) {
  switch (typeof e) {
    case "string":
      return e;
    case "boolean":
      if (e) {
        return "TRUE";
      } else {
        return "FALSE";
      }
    case "number":
      if ((e | 0) === e) {
        return e.toString(10);
      } else {
        return ue(e);
      }
    case "undefined":
      return "";
    case "object":
      if (e == null) {
        return "";
      }
      if (e instanceof Date) {
        return Ve(14, se(e, t && t.date1904), t);
      }
  }
  throw new Error("unsupported value in General format: " + e);
}
function pe(e, t) {
  t[0] -= 581;
  var n = e.getDay();
  if (e < 60) {
    n = (n + 6) % 7;
  }
  return n;
}
function he(e, t, n, r) {
  var i;
  var s = "";
  var a = 0;
  var o = 0;
  var l = n.y;
  var c = 0;
  switch (e) {
    case 98:
      l = n.y + 543;
    case 121:
      switch (t.length) {
        case 1:
        case 2:
          i = l % 100;
          c = 2;
          break;
        default:
          i = l % 10000;
          c = 4;
          break;
      }
      break;
    case 109:
      switch (t.length) {
        case 1:
        case 2:
          i = n.m;
          c = t.length;
          break;
        case 3:
          return G[n.m - 1][1];
        case 5:
          return G[n.m - 1][0];
        default:
          return G[n.m - 1][2];
      }
      break;
    case 100:
      switch (t.length) {
        case 1:
        case 2:
          i = n.d;
          c = t.length;
          break;
        case 3:
          return J[n.q][0];
        default:
          return J[n.q][1];
      }
      break;
    case 104:
      switch (t.length) {
        case 1:
        case 2:
          i = 1 + ((n.H + 11) % 12);
          c = t.length;
          break;
        default:
          throw "bad hour format: " + t;
      }
      break;
    case 72:
      switch (t.length) {
        case 1:
        case 2:
          i = n.H;
          c = t.length;
          break;
        default:
          throw "bad hour format: " + t;
      }
      break;
    case 77:
      switch (t.length) {
        case 1:
        case 2:
          i = n.M;
          c = t.length;
          break;
        default:
          throw "bad minute format: " + t;
      }
      break;
    case 115:
      if (t != "s" && t != "ss" && t != ".0" && t != ".00" && t != ".000") {
        throw "bad second format: " + t;
      }
      if (n.u !== 0 || (t != "s" && t != "ss")) {
        o = r >= 2 ? (r === 3 ? 1000 : 100) : r === 1 ? 10 : 1;
        a = Math.round(o * (n.S + n.u));
        if (a >= o * 60) {
          a = 0;
        }
        if (t === "s") {
          if (a === 0) {
            return "0";
          } else {
            return "" + a / o;
          }
        } else {
          s = F(a, 2 + r);
          if (t === "ss") {
            return s.substr(0, 2);
          } else {
            return "." + s.substr(2, t.length - 1);
          }
        }
      } else {
        return F(n.S, t.length);
      }
    case 90:
      switch (t) {
        case "[h]":
        case "[hh]":
          i = n.D * 24 + n.H;
          break;
        case "[m]":
        case "[mm]":
          i = (n.D * 24 + n.H) * 60 + n.M;
          break;
        case "[s]":
        case "[ss]":
          i = ((n.D * 24 + n.H) * 60 + n.M) * 60 + Math.round(n.S + n.u);
          break;
        default:
          throw "bad abstime format: " + t;
      }
      c = t.length === 3 ? 1 : 2;
      break;
    case 101:
      i = l;
      c = 1;
      break;
  }
  var u = c > 0 ? F(i, c) : "";
  return u;
}
function fe(e) {
  var t = 3;
  if (e.length <= t) {
    return e;
  }
  for (var n = e.length % t, r = e.substr(0, n); n != e.length; n += t) {
    r += (r.length > 0 ? "," : "") + e.substr(n, t);
  }
  return r;
}
var me = /%/g;
function ge(e, t, n) {
  var r = t.replace(me, "");
  var i = t.length - r.length;
  return Re(e, r, n * Math.pow(10, i * 2)) + St("%", i);
}
function ye(e, t, n) {
  var r = t.length - 1;
  while (t.charCodeAt(r - 1) === 44) {
    --r;
  }
  return Re(e, t.substr(0, r), n / Math.pow(10, (t.length - r) * 3));
}
function _e(e, t) {
  var n;
  var r = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (t == 0) {
      return "0.0E+0";
    }
    if (t < 0) {
      return "-" + _e(e, -t);
    }
    var i = e.indexOf(".");
    if (i === -1) {
      i = e.indexOf("E");
    }
    var s = Math.floor(Math.log(t) * Math.LOG10E) % i;
    if (s < 0) {
      s += i;
    }
    n = (t / Math.pow(10, s)).toPrecision(r + 1 + ((i + s) % i));
    if (n.indexOf("e") === -1) {
      var a = Math.floor(Math.log(t) * Math.LOG10E);
      if (n.indexOf(".") === -1) {
        n = n.charAt(0) + "." + n.substr(1) + "E+" + (a - n.length + s);
      } else {
        n += "E+" + (a - s);
      }
      while (n.substr(0, 2) === "0.") {
        n = n.charAt(0) + n.substr(2, i) + "." + n.substr(2 + i);
        n = n.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
      }
      n = n.replace(/\+-/, "-");
    }
    n = n.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function (e, t, n, r) {
      return t + n + r.substr(0, (i + s) % i) + "." + r.substr(s) + "E";
    });
  } else {
    n = t.toExponential(r);
  }
  if (e.match(/E\+00$/) && n.match(/e[+-]\d$/)) {
    n = n.substr(0, n.length - 1) + "0" + n.charAt(n.length - 1);
  }
  if (e.match(/E\-/) && n.match(/e\+/)) {
    n = n.replace(/e\+/, "e");
  }
  return n.replace("e", "E");
}
var we = /# (\?+)( ?)\/( ?)(\d+)/;
function be(e, t, n) {
  var r = parseInt(e[4], 10);
  var i = Math.round(t * r);
  var s = Math.floor(i / r);
  var a = i - s * r;
  var o = r;
  return (
    n +
    (s === 0 ? "" : "" + s) +
    " " +
    (a === 0
      ? St(" ", e[1].length + 1 + e[4].length)
      : U(a, e[1].length) + e[2] + "/" + e[3] + F(o, e[4].length))
  );
}
function ve(e, t, n) {
  return n + (t === 0 ? "" : "" + t) + St(" ", e[1].length + 2 + e[4].length);
}
var ke = /^#*0*\.([0#]+)/;
var Se = /\).*[0#]/;
var xe = /\(###\) ###\\?-####/;
function Ce(e) {
  var t;
  var n = "";
  for (var r = 0; r != e.length; ++r) {
    switch ((t = e.charCodeAt(r))) {
      case 35:
        break;
      case 63:
        n += " ";
        break;
      case 48:
        n += "0";
        break;
      default:
        n += String.fromCharCode(t);
    }
  }
  return n;
}
function Ee(e, t) {
  var n = Math.pow(10, t);
  return "" + Math.round(e * n) / n;
}
function Ie(e, t) {
  var n = e - Math.floor(e);
  var r = Math.pow(10, t);
  if (t < ("" + Math.round(n * r)).length) {
    return 0;
  } else {
    return Math.round(n * r);
  }
}
function Te(e, t) {
  if (t < ("" + Math.round((e - Math.floor(e)) * Math.pow(10, t))).length) {
    return 1;
  } else {
    return 0;
  }
}
function Ae(e) {
  if (e < 2147483647 && e > -2147483648) {
    return "" + (e >= 0 ? e | 0 : (e - 1) | 0);
  } else {
    return "" + Math.floor(e);
  }
}
function Pe(e, t, n) {
  if (e.charCodeAt(0) === 40 && !t.match(Se)) {
    var r = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    if (n >= 0) {
      return Pe("n", r, n);
    } else {
      return "(" + Pe("n", r, -n) + ")";
    }
  }
  if (t.charCodeAt(t.length - 1) === 44) {
    return ye(e, t, n);
  }
  if (t.indexOf("%") !== -1) {
    return ge(e, t, n);
  }
  if (t.indexOf("E") !== -1) {
    return _e(t, n);
  }
  if (t.charCodeAt(0) === 36) {
    return "$" + Pe(e, t.substr(t.charAt(1) == " " ? 2 : 1), n);
  }
  var i;
  var s;
  var a;
  var o;
  var l = Math.abs(n);
  var c = n < 0 ? "-" : "";
  if (t.match(/^00+$/)) {
    return c + K(l, t.length);
  }
  if (t.match(/^[#?]+$/)) {
    i = K(n, 0);
    if (i === "0") {
      i = "";
    }
    if (i.length > t.length) {
      return i;
    } else {
      return Ce(t.substr(0, t.length - i.length)) + i;
    }
  }
  if ((s = t.match(we))) {
    return be(s, l, c);
  }
  if (t.match(/^#+0+$/)) {
    return c + K(l, t.length - t.indexOf("0"));
  }
  if ((s = t.match(ke))) {
    i = Ee(n, s[1].length)
      .replace(/^([^\.]+)$/, "$1." + Ce(s[1]))
      .replace(/\.$/, "." + Ce(s[1]))
      .replace(/\.(\d*)$/, function (e, t) {
        return "." + t + St("0", Ce(s[1]).length - t.length);
      });
    if (t.indexOf("0.") !== -1) {
      return i;
    } else {
      return i.replace(/^0\./, ".");
    }
  }
  t = t.replace(/^#+([0.])/, "$1");
  if ((s = t.match(/^(0*)\.(#*)$/))) {
    return (
      c +
      Ee(l, s[2].length)
        .replace(/\.(\d*[1-9])0*$/, ".$1")
        .replace(/^(-?\d*)$/, "$1.")
        .replace(/^0\./, s[1].length ? "0." : ".")
    );
  }
  if ((s = t.match(/^#{1,3},##0(\.?)$/))) {
    return c + fe(K(l, 0));
  }
  if ((s = t.match(/^#,##0\.([#0]*0)$/))) {
    if (n < 0) {
      return "-" + Pe(e, t, -n);
    } else {
      return (
        fe("" + (Math.floor(n) + Te(n, s[1].length))) +
        "." +
        F(Ie(n, s[1].length), s[1].length)
      );
    }
  }
  if ((s = t.match(/^#,#*,#0/))) {
    return Pe(e, t.replace(/^#,#*,/, ""), n);
  }
  if ((s = t.match(/^([0#]+)(\\?-([0#]+))+$/))) {
    i = j(Pe(e, t.replace(/[\\-]/g, ""), n));
    a = 0;
    return j(
      j(t.replace(/\\/g, "")).replace(/[0#]/g, function (e) {
        if (a < i.length) {
          return i.charAt(a++);
        } else if (e === "0") {
          return "0";
        } else {
          return "";
        }
      }),
    );
  }
  if (t.match(xe)) {
    i = Pe(e, "##########", n);
    return "(" + i.substr(0, 3) + ") " + i.substr(3, 3) + "-" + i.substr(6);
  }
  var u = "";
  if ((s = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))) {
    a = Math.min(s[4].length, 7);
    o = ee(l, Math.pow(10, a) - 1, false);
    i = "" + c;
    u = Re("n", s[1], o[1]);
    if (u.charAt(u.length - 1) == " ") {
      u = u.substr(0, u.length - 1) + "0";
    }
    i += u + s[2] + "/" + s[3];
    u = B(o[2], a);
    if (u.length < s[4].length) {
      u = Ce(s[4].substr(s[4].length - u.length)) + u;
    }
    i += u;
    return i;
  }
  if ((s = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))) {
    a = Math.min(Math.max(s[1].length, s[4].length), 7);
    o = ee(l, Math.pow(10, a) - 1, true);
    return (
      c +
      (o[0] || (o[1] ? "" : "0")) +
      " " +
      (o[1]
        ? U(o[1], a) + s[2] + "/" + s[3] + B(o[2], a)
        : St(" ", a * 2 + 1 + s[2].length + s[3].length))
    );
  }
  if ((s = t.match(/^[#0?]+$/))) {
    i = K(n, 0);
    if (t.length <= i.length) {
      return i;
    } else {
      return Ce(t.substr(0, t.length - i.length)) + i;
    }
  }
  if ((s = t.match(/^([#0?]+)\.([#0]+)$/))) {
    i = "" + n.toFixed(Math.min(s[2].length, 10)).replace(/([^0])0+$/, "$1");
    a = i.indexOf(".");
    var d = t.indexOf(".") - a;
    var p = t.length - i.length - d;
    return Ce(t.substr(0, d) + i + t.substr(t.length - p));
  }
  if ((s = t.match(/^00,000\.([#0]*0)$/))) {
    a = Ie(n, s[1].length);
    if (n < 0) {
      return "-" + Pe(e, t, -n);
    } else {
      return (
        fe(Ae(n))
          .replace(/^\d,\d{3}$/, "0$&")
          .replace(/^\d*$/, function (e) {
            return "00," + (e.length < 3 ? F(0, 3 - e.length) : "") + e;
          }) +
        "." +
        F(a, s[1].length)
      );
    }
  }
  switch (t) {
    case "###,##0.00":
      return Pe(e, "#,##0.00", n);
    case "###,###":
    case "##,###":
    case "#,###":
      var h = fe(K(l, 0));
      if (h !== "0") {
        return c + h;
      } else {
        return "";
      }
    case "###,###.00":
      return Pe(e, "###,##0.00", n).replace(/^0\./, ".");
    case "#,###.00":
      return Pe(e, "#,##0.00", n).replace(/^0\./, ".");
    default:
  }
  throw new Error("unsupported format |" + t + "|");
}
function De(e, t, n) {
  var r = t.length - 1;
  while (t.charCodeAt(r - 1) === 44) {
    --r;
  }
  return Re(e, t.substr(0, r), n / Math.pow(10, (t.length - r) * 3));
}
function Me(e, t, n) {
  var r = t.replace(me, "");
  var i = t.length - r.length;
  return Re(e, r, n * Math.pow(10, i * 2)) + St("%", i);
}
function Oe(e, t) {
  var n;
  var r = e.indexOf("E") - e.indexOf(".") - 1;
  if (e.match(/^#+0.0E\+0$/)) {
    if (t == 0) {
      return "0.0E+0";
    }
    if (t < 0) {
      return "-" + Oe(e, -t);
    }
    var i = e.indexOf(".");
    if (i === -1) {
      i = e.indexOf("E");
    }
    var s = Math.floor(Math.log(t) * Math.LOG10E) % i;
    if (s < 0) {
      s += i;
    }
    n = (t / Math.pow(10, s)).toPrecision(r + 1 + ((i + s) % i));
    if (!n.match(/[Ee]/)) {
      var a = Math.floor(Math.log(t) * Math.LOG10E);
      if (n.indexOf(".") === -1) {
        n = n.charAt(0) + "." + n.substr(1) + "E+" + (a - n.length + s);
      } else {
        n += "E+" + (a - s);
      }
      n = n.replace(/\+-/, "-");
    }
    n = n.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function (e, t, n, r) {
      return t + n + r.substr(0, (i + s) % i) + "." + r.substr(s) + "E";
    });
  } else {
    n = t.toExponential(r);
  }
  if (e.match(/E\+00$/) && n.match(/e[+-]\d$/)) {
    n = n.substr(0, n.length - 1) + "0" + n.charAt(n.length - 1);
  }
  if (e.match(/E\-/) && n.match(/e\+/)) {
    n = n.replace(/e\+/, "e");
  }
  return n.replace("e", "E");
}
function Le(e, t, n) {
  if (e.charCodeAt(0) === 40 && !t.match(Se)) {
    var r = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
    if (n >= 0) {
      return Le("n", r, n);
    } else {
      return "(" + Le("n", r, -n) + ")";
    }
  }
  if (t.charCodeAt(t.length - 1) === 44) {
    return De(e, t, n);
  }
  if (t.indexOf("%") !== -1) {
    return Me(e, t, n);
  }
  if (t.indexOf("E") !== -1) {
    return Oe(t, n);
  }
  if (t.charCodeAt(0) === 36) {
    return "$" + Le(e, t.substr(t.charAt(1) == " " ? 2 : 1), n);
  }
  var i;
  var s;
  var a;
  var o;
  var l = Math.abs(n);
  var c = n < 0 ? "-" : "";
  if (t.match(/^00+$/)) {
    return c + F(l, t.length);
  }
  if (t.match(/^[#?]+$/)) {
    i = "" + n;
    if (n === 0) {
      i = "";
    }
    if (i.length > t.length) {
      return i;
    } else {
      return Ce(t.substr(0, t.length - i.length)) + i;
    }
  }
  if ((s = t.match(we))) {
    return ve(s, l, c);
  }
  if (t.match(/^#+0+$/)) {
    return c + F(l, t.length - t.indexOf("0"));
  }
  if ((s = t.match(ke))) {
    i = ("" + n)
      .replace(/^([^\.]+)$/, "$1." + Ce(s[1]))
      .replace(/\.$/, "." + Ce(s[1]));
    i = i.replace(/\.(\d*)$/, function (e, t) {
      return "." + t + St("0", Ce(s[1]).length - t.length);
    });
    if (t.indexOf("0.") !== -1) {
      return i;
    } else {
      return i.replace(/^0\./, ".");
    }
  }
  t = t.replace(/^#+([0.])/, "$1");
  if ((s = t.match(/^(0*)\.(#*)$/))) {
    return (
      c +
      ("" + l)
        .replace(/\.(\d*[1-9])0*$/, ".$1")
        .replace(/^(-?\d*)$/, "$1.")
        .replace(/^0\./, s[1].length ? "0." : ".")
    );
  }
  if ((s = t.match(/^#{1,3},##0(\.?)$/))) {
    return c + fe("" + l);
  }
  if ((s = t.match(/^#,##0\.([#0]*0)$/))) {
    if (n < 0) {
      return "-" + Le(e, t, -n);
    } else {
      return fe("" + n) + "." + St("0", s[1].length);
    }
  }
  if ((s = t.match(/^#,#*,#0/))) {
    return Le(e, t.replace(/^#,#*,/, ""), n);
  }
  if ((s = t.match(/^([0#]+)(\\?-([0#]+))+$/))) {
    i = j(Le(e, t.replace(/[\\-]/g, ""), n));
    a = 0;
    return j(
      j(t.replace(/\\/g, "")).replace(/[0#]/g, function (e) {
        if (a < i.length) {
          return i.charAt(a++);
        } else if (e === "0") {
          return "0";
        } else {
          return "";
        }
      }),
    );
  }
  if (t.match(xe)) {
    i = Le(e, "##########", n);
    return "(" + i.substr(0, 3) + ") " + i.substr(3, 3) + "-" + i.substr(6);
  }
  var u = "";
  if ((s = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))) {
    a = Math.min(s[4].length, 7);
    o = ee(l, Math.pow(10, a) - 1, false);
    i = "" + c;
    u = Re("n", s[1], o[1]);
    if (u.charAt(u.length - 1) == " ") {
      u = u.substr(0, u.length - 1) + "0";
    }
    i += u + s[2] + "/" + s[3];
    u = B(o[2], a);
    if (u.length < s[4].length) {
      u = Ce(s[4].substr(s[4].length - u.length)) + u;
    }
    i += u;
    return i;
  }
  if ((s = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))) {
    a = Math.min(Math.max(s[1].length, s[4].length), 7);
    o = ee(l, Math.pow(10, a) - 1, true);
    return (
      c +
      (o[0] || (o[1] ? "" : "0")) +
      " " +
      (o[1]
        ? U(o[1], a) + s[2] + "/" + s[3] + B(o[2], a)
        : St(" ", a * 2 + 1 + s[2].length + s[3].length))
    );
  }
  if ((s = t.match(/^[#0?]+$/))) {
    i = "" + n;
    if (t.length <= i.length) {
      return i;
    } else {
      return Ce(t.substr(0, t.length - i.length)) + i;
    }
  }
  if ((s = t.match(/^([#0]+)\.([#0]+)$/))) {
    i = "" + n.toFixed(Math.min(s[2].length, 10)).replace(/([^0])0+$/, "$1");
    a = i.indexOf(".");
    var d = t.indexOf(".") - a;
    var p = t.length - i.length - d;
    return Ce(t.substr(0, d) + i + t.substr(t.length - p));
  }
  if ((s = t.match(/^00,000\.([#0]*0)$/))) {
    if (n < 0) {
      return "-" + Le(e, t, -n);
    } else {
      return (
        fe("" + n)
          .replace(/^\d,\d{3}$/, "0$&")
          .replace(/^\d*$/, function (e) {
            return "00," + (e.length < 3 ? F(0, 3 - e.length) : "") + e;
          }) +
        "." +
        F(0, s[1].length)
      );
    }
  }
  switch (t) {
    case "###,###":
    case "##,###":
    case "#,###":
      var h = fe("" + l);
      if (h !== "0") {
        return c + h;
      } else {
        return "";
      }
    default:
      if (t.match(/\.[0#?]*$/)) {
        return (
          Le(e, t.slice(0, t.lastIndexOf(".")), n) +
          Ce(t.slice(t.lastIndexOf(".")))
        );
      }
  }
  throw new Error("unsupported format |" + t + "|");
}
function Re(e, t, n) {
  if ((n | 0) === n) {
    return Le(e, t, n);
  } else {
    return Pe(e, t, n);
  }
}
function Ne(e) {
  var t = [];
  var n = false;
  for (var r = 0, i = 0; r < e.length; ++r) {
    switch (e.charCodeAt(r)) {
      case 34:
        n = !n;
        break;
      case 95:
      case 42:
      case 92:
        ++r;
        break;
      case 59:
        t[t.length] = e.substr(i, r - i);
        i = r + 1;
    }
  }
  t[t.length] = e.substr(i);
  if (n === true) {
    throw new Error("Format |" + e + "| unterminated string ");
  }
  return t;
}
var qe = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function je(e) {
  var t = 0;
  var n = "";
  var r = "";
  while (t < e.length) {
    switch ((n = e.charAt(t))) {
      case "G":
        if (H(e, t)) {
          t += 6;
        }
        t++;
        break;
      case '"':
        while (e.charCodeAt(++t) !== 34 && t < e.length);
        ++t;
        break;
      case "\\":
        t += 2;
        break;
      case "_":
        t += 2;
        break;
      case "@":
        ++t;
        break;
      case "B":
      case "b":
        if (e.charAt(t + 1) === "1" || e.charAt(t + 1) === "2") {
          return true;
        }
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        return true;
      case "A":
      case "a":
      case "上":
        if (e.substr(t, 3).toUpperCase() === "A/P") {
          return true;
        }
        if (e.substr(t, 5).toUpperCase() === "AM/PM") {
          return true;
        }
        if (e.substr(t, 5).toUpperCase() === "上午/下午") {
          return true;
        }
        ++t;
        break;
      case "[":
        r = n;
        while (e.charAt(t++) !== "]" && t < e.length) {
          r += e.charAt(t);
        }
        if (r.match(qe)) {
          return true;
        }
        break;
      case ".":
      case "0":
      case "#":
        while (
          t < e.length &&
          ("0#?.,E+-%".indexOf((n = e.charAt(++t))) > -1 ||
            (n == "\\" &&
              e.charAt(t + 1) == "-" &&
              "0#".indexOf(e.charAt(t + 2)) > -1))
        );
        break;
      case "?":
        while (e.charAt(++t) === n);
        break;
      case "*":
        ++t;
        if (e.charAt(t) == " " || e.charAt(t) == "*") {
          ++t;
        }
        break;
      case "(":
      case ")":
        ++t;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        while (t < e.length && "0123456789".indexOf(e.charAt(++t)) > -1);
        break;
      case " ":
        ++t;
        break;
      default:
        ++t;
        break;
    }
  }
  return false;
}
function Fe(e, t, n, r) {
  var i;
  var s;
  var a;
  var o = [];
  var l = "";
  var c = 0;
  var u = "";
  var d = "t";
  var p = "H";
  while (c < e.length) {
    switch ((u = e.charAt(c))) {
      case "G":
        if (!H(e, c)) {
          throw new Error("unrecognized character " + u + " in " + e);
        }
        o[o.length] = {
          t: "G",
          v: "General",
        };
        c += 7;
        break;
      case '"':
        for (l = ""; (a = e.charCodeAt(++c)) !== 34 && c < e.length; ) {
          l += String.fromCharCode(a);
        }
        o[o.length] = {
          t: "t",
          v: l,
        };
        ++c;
        break;
      case "\\":
        var h = e.charAt(++c);
        var f = h === "(" || h === ")" ? h : "t";
        o[o.length] = {
          t: f,
          v: h,
        };
        ++c;
        break;
      case "_":
        o[o.length] = {
          t: "t",
          v: " ",
        };
        c += 2;
        break;
      case "@":
        o[o.length] = {
          t: "T",
          v: t,
        };
        ++c;
        break;
      case "B":
      case "b":
        if (e.charAt(c + 1) === "1" || e.charAt(c + 1) === "2") {
          if (
            i == null &&
            ((i = te(t, n, e.charAt(c + 1) === "2")), i == null)
          ) {
            return "";
          }
          o[o.length] = {
            t: "X",
            v: e.substr(c, 2),
          };
          d = u;
          c += 2;
          break;
        }
      case "M":
      case "D":
      case "Y":
      case "H":
      case "S":
      case "E":
        u = u.toLowerCase();
      case "m":
      case "d":
      case "y":
      case "h":
      case "s":
      case "e":
      case "g":
        if (t < 0) {
          return "";
        }
        if (i == null && ((i = te(t, n)), i == null)) {
          return "";
        }
        l = u;
        while (++c < e.length && e.charAt(c).toLowerCase() === u) {
          l += u;
        }
        if (u === "m" && d.toLowerCase() === "h") {
          u = "M";
        }
        if (u === "h") {
          u = p;
        }
        o[o.length] = {
          t: u,
          v: l,
        };
        d = u;
        break;
      case "A":
      case "a":
      case "上":
        var m = {
          t: u,
          v: u,
        };
        if (i == null) {
          i = te(t, n);
        }
        if (e.substr(c, 3).toUpperCase() === "A/P") {
          if (i != null) {
            m.v = i.H >= 12 ? "P" : "A";
          }
          m.t = "T";
          p = "h";
          c += 3;
        } else if (e.substr(c, 5).toUpperCase() === "AM/PM") {
          if (i != null) {
            m.v = i.H >= 12 ? "PM" : "AM";
          }
          m.t = "T";
          c += 5;
          p = "h";
        } else if (e.substr(c, 5).toUpperCase() === "上午/下午") {
          if (i != null) {
            m.v = i.H >= 12 ? "下午" : "上午";
          }
          m.t = "T";
          c += 5;
          p = "h";
        } else {
          m.t = "t";
          ++c;
        }
        if (i == null && m.t === "T") {
          return "";
        }
        o[o.length] = m;
        d = u;
        break;
      case "[":
        l = u;
        while (e.charAt(c++) !== "]" && c < e.length) {
          l += e.charAt(c);
        }
        if (l.slice(-1) !== "]") {
          throw 'unterminated "[" block: |' + l + "|";
        }
        if (l.match(qe)) {
          if (i == null && ((i = te(t, n)), i == null)) {
            return "";
          }
          o[o.length] = {
            t: "Z",
            v: l.toLowerCase(),
          };
          d = l.charAt(1);
        } else if (l.indexOf("$") > -1) {
          l = (l.match(/\$([^-\[\]]*)/) || [])[1] || "$";
          if (!je(e)) {
            o[o.length] = {
              t: "t",
              v: l,
            };
          }
        }
        break;
      case ".":
        if (i != null) {
          l = u;
          while (++c < e.length && (u = e.charAt(c)) === "0") {
            l += u;
          }
          o[o.length] = {
            t: "s",
            v: l,
          };
          break;
        }
      case "0":
      case "#":
        l = u;
        while (++c < e.length && "0#?.,E+-%".indexOf((u = e.charAt(c))) > -1) {
          l += u;
        }
        o[o.length] = {
          t: "n",
          v: l,
        };
        break;
      case "?":
        l = u;
        while (e.charAt(++c) === u) {
          l += u;
        }
        o[o.length] = {
          t: u,
          v: l,
        };
        d = u;
        break;
      case "*":
        ++c;
        if (e.charAt(c) == " " || e.charAt(c) == "*") {
          ++c;
        }
        break;
      case "(":
      case ")":
        o[o.length] = {
          t: r === 1 ? "t" : u,
          v: u,
        };
        ++c;
        break;
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        l = u;
        while (c < e.length && "0123456789".indexOf(e.charAt(++c)) > -1) {
          l += e.charAt(c);
        }
        o[o.length] = {
          t: "D",
          v: l,
        };
        break;
      case " ":
        o[o.length] = {
          t: u,
          v: u,
        };
        ++c;
        break;
      case "$":
        o[o.length] = {
          t: "t",
          v: "$",
        };
        ++c;
        break;
      default:
        if (",$-+/():!^&'~{}<>=€acfijklopqrtuvwxzP".indexOf(u) === -1) {
          throw new Error("unrecognized character " + u + " in " + e);
        }
        o[o.length] = {
          t: "t",
          v: u,
        };
        ++c;
        break;
    }
  }
  var g;
  var y = 0;
  var _ = 0;
  c = o.length - 1;
  d = "t";
  for (; c >= 0; --c) {
    switch (o[c].t) {
      case "h":
      case "H":
        o[c].t = p;
        d = "h";
        if (y < 1) {
          y = 1;
        }
        break;
      case "s":
        if ((g = o[c].v.match(/\.0+$/))) {
          _ = Math.max(_, g[0].length - 1);
        }
        if (y < 3) {
          y = 3;
        }
      case "d":
      case "y":
      case "M":
      case "e":
        d = o[c].t;
        break;
      case "m":
        if (d === "s") {
          o[c].t = "M";
          if (y < 2) {
            y = 2;
          }
        }
        break;
      case "X":
        break;
      case "Z":
        if (y < 1 && o[c].v.match(/[Hh]/)) {
          y = 1;
        }
        if (y < 2 && o[c].v.match(/[Mm]/)) {
          y = 2;
        }
        if (y < 3 && o[c].v.match(/[Ss]/)) {
          y = 3;
        }
    }
  }
  switch (y) {
    case 0:
      break;
    case 1:
      if (i.u >= 0.5) {
        i.u = 0;
        ++i.S;
      }
      if (i.S >= 60) {
        i.S = 0;
        ++i.M;
      }
      if (i.M >= 60) {
        i.M = 0;
        ++i.H;
      }
      break;
    case 2:
      if (i.u >= 0.5) {
        i.u = 0;
        ++i.S;
      }
      if (i.S >= 60) {
        i.S = 0;
        ++i.M;
      }
      break;
  }
  var w;
  var b = "";
  for (c = 0; c < o.length; ++c) {
    switch (o[c].t) {
      case "t":
      case "T":
      case " ":
      case "D":
        break;
      case "X":
        o[c].v = "";
        o[c].t = ";";
        break;
      case "d":
      case "m":
      case "y":
      case "h":
      case "H":
      case "M":
      case "s":
      case "e":
      case "b":
      case "Z":
        o[c].v = he(o[c].t.charCodeAt(0), o[c].v, i, _);
        o[c].t = "t";
        break;
      case "n":
      case "?":
        w = c + 1;
        while (
          o[w] != null &&
          ((u = o[w].t) === "?" ||
            u === "D" ||
            ((u === " " || u === "t") &&
              o[w + 1] != null &&
              (o[w + 1].t === "?" ||
                (o[w + 1].t === "t" && o[w + 1].v === "/"))) ||
            (o[c].t === "(" && (u === " " || u === "n" || u === ")")) ||
            (u === "t" &&
              (o[w].v === "/" ||
                (o[w].v === " " && o[w + 1] != null && o[w + 1].t == "?"))))
        ) {
          o[c].v += o[w].v;
          o[w] = {
            v: "",
            t: ";",
          };
          ++w;
        }
        b += o[c].v;
        c = w - 1;
        break;
      case "G":
        o[c].t = "t";
        o[c].v = de(t, n);
        break;
    }
  }
  var v;
  var k;
  var S = "";
  if (b.length > 0) {
    if (b.charCodeAt(0) == 40) {
      v = t < 0 && b.charCodeAt(0) === 45 ? -t : t;
      k = Re("n", b, v);
    } else {
      v = t < 0 && r > 1 ? -t : t;
      k = Re("n", b, v);
      if (v < 0 && o[0] && o[0].t == "t") {
        k = k.substr(1);
        o[0].v = "-" + o[0].v;
      }
    }
    w = k.length - 1;
    var x = o.length;
    for (c = 0; c < o.length; ++c) {
      if (o[c] != null && o[c].t != "t" && o[c].v.indexOf(".") > -1) {
        x = c;
        break;
      }
    }
    var C = o.length;
    if (x === o.length && k.indexOf("E") === -1) {
      for (c = o.length - 1; c >= 0; --c) {
        if (o[c] != null && "n?".indexOf(o[c].t) !== -1) {
          if (w >= o[c].v.length - 1) {
            w -= o[c].v.length;
            o[c].v = k.substr(w + 1, o[c].v.length);
          } else if (w < 0) {
            o[c].v = "";
          } else {
            o[c].v = k.substr(0, w + 1);
            w = -1;
          }
          o[c].t = "t";
          C = c;
        }
      }
      if (w >= 0 && C < o.length) {
        o[C].v = k.substr(0, w + 1) + o[C].v;
      }
    } else if (x !== o.length && k.indexOf("E") === -1) {
      w = k.indexOf(".") - 1;
      c = x;
      for (; c >= 0; --c) {
        if (o[c] != null && "n?".indexOf(o[c].t) !== -1) {
          s =
            o[c].v.indexOf(".") > -1 && c === x
              ? o[c].v.indexOf(".") - 1
              : o[c].v.length - 1;
          S = o[c].v.substr(s + 1);
          for (; s >= 0; --s) {
            if (
              w >= 0 &&
              (o[c].v.charAt(s) === "0" || o[c].v.charAt(s) === "#")
            ) {
              S = k.charAt(w--) + S;
            }
          }
          o[c].v = S;
          o[c].t = "t";
          C = c;
        }
      }
      if (w >= 0 && C < o.length) {
        o[C].v = k.substr(0, w + 1) + o[C].v;
      }
      w = k.indexOf(".") + 1;
      c = x;
      for (; c < o.length; ++c) {
        if (o[c] != null && ("n?(".indexOf(o[c].t) !== -1 || c === x)) {
          s = o[c].v.indexOf(".") > -1 && c === x ? o[c].v.indexOf(".") + 1 : 0;
          S = o[c].v.substr(0, s);
          for (; s < o[c].v.length; ++s) {
            if (w < k.length) {
              S += k.charAt(w++);
            }
          }
          o[c].v = S;
          o[c].t = "t";
          C = c;
        }
      }
    }
  }
  for (c = 0; c < o.length; ++c) {
    if (o[c] != null && "n?".indexOf(o[c].t) > -1) {
      v = r > 1 && t < 0 && c > 0 && o[c - 1].v === "-" ? -t : t;
      o[c].v = Re(o[c].t, o[c].v, v);
      o[c].t = "t";
    }
  }
  var E = "";
  for (c = 0; c !== o.length; ++c) {
    if (o[c] != null) {
      E += o[c].v;
    }
  }
  return E;
}
var Ue = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function Be(e, t) {
  if (t == null) {
    return false;
  }
  var n = parseFloat(t[2]);
  switch (t[1]) {
    case "=":
      if (e == n) {
        return true;
      }
      break;
    case ">":
      if (e > n) {
        return true;
      }
      break;
    case "<":
      if (e < n) {
        return true;
      }
      break;
    case "<>":
      if (e != n) {
        return true;
      }
      break;
    case ">=":
      if (e >= n) {
        return true;
      }
      break;
    case "<=":
      if (e <= n) {
        return true;
      }
      break;
  }
  return false;
}
function $e(e, t) {
  var n = Ne(e);
  var r = n.length;
  var i = n[r - 1].indexOf("@");
  if (r < 4 && i > -1) {
    --r;
  }
  if (n.length > 4) {
    throw new Error("cannot find right format for |" + n.join("|") + "|");
  }
  if (typeof t !== "number") {
    return [4, n.length === 4 || i > -1 ? n[n.length - 1] : "@"];
  }
  switch (n.length) {
    case 1:
      n =
        i > -1
          ? ["General", "General", "General", n[0]]
          : [n[0], n[0], n[0], "@"];
      break;
    case 2:
      n = i > -1 ? [n[0], n[0], n[0], n[1]] : [n[0], n[1], n[0], "@"];
      break;
    case 3:
      n = i > -1 ? [n[0], n[1], n[0], n[2]] : [n[0], n[1], n[2], "@"];
      break;
    case 4:
      break;
  }
  var s = t > 0 ? n[0] : t < 0 ? n[1] : n[2];
  if (n[0].indexOf("[") === -1 && n[1].indexOf("[") === -1) {
    return [r, s];
  }
  if (n[0].match(/\[[=<>]/) != null || n[1].match(/\[[=<>]/) != null) {
    var a = n[0].match(Ue);
    var o = n[1].match(Ue);
    if (Be(t, a)) {
      return [r, n[0]];
    } else if (Be(t, o)) {
      return [r, n[1]];
    } else {
      return [r, n[a != null && o != null ? 2 : 1]];
    }
  }
  return [r, s];
}
function Ve(e, t, n) {
  if (n == null) {
    n = {};
  }
  var r = "";
  switch (typeof e) {
    case "string":
      r = e == "m/d/yy" && n.dateNF ? n.dateNF : e;
      break;
    case "number":
      r = e == 14 && n.dateNF ? n.dateNF : (n.table ?? Y)[e];
      if (r == null) {
        r = (n.table && n.table[Q[e]]) || Y[Q[e]];
      }
      if (r == null) {
        r = Z[e] || "General";
      }
      break;
  }
  if (H(r, 0)) {
    return de(t, n);
  }
  if (t instanceof Date) {
    t = se(t, n.date1904);
  }
  var i = $e(r, t);
  if (H(i[1])) {
    return de(t, n);
  }
  if (t === true) {
    t = "TRUE";
  } else if (t === false) {
    t = "FALSE";
  } else if (t === "" || t == null) {
    return "";
  }
  return Fe(i[1], t, n, i[0]);
}
function ze(e, t) {
  if (typeof t != "number") {
    t = +t || -1;
    for (var n = 0; n < 392; ++n) {
      if (Y[n] != undefined) {
        if (Y[n] == e) {
          t = n;
          break;
        }
      } else if (t < 0) {
        t = n;
      }
    }
    if (t < 0) {
      t = 391;
    }
  }
  Y[t] = e;
  return t;
}
function We(e) {
  for (var t = 0; t != 392; ++t) {
    if (e[t] !== undefined) {
      ze(e[t], t);
    }
  }
}
function Ke() {
  Y = X();
}
var He = {
  format: Ve,
  load: ze,
  _table: Y,
  load_table: We,
  parse_date_code: te,
  is_date: je,
  get_table: function () {
    return (He._table = Y);
  },
};
var Je = {
  5: '"$"#,##0_);\\("$"#,##0\\)',
  6: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  7: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  8: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  23: "General",
  24: "General",
  25: "General",
  26: "General",
  27: "m/d/yy",
  28: "m/d/yy",
  29: "m/d/yy",
  30: "m/d/yy",
  31: "m/d/yy",
  32: "h:mm:ss",
  33: "h:mm:ss",
  34: "h:mm:ss",
  35: "h:mm:ss",
  36: "m/d/yy",
  41: '_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)',
  42: '_("$"* #,##0_);_("$"* (#,##0);_("$"* "-"_);_(@_)',
  43: '_(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_)',
  44: '_("$"* #,##0.00_);_("$"* (#,##0.00);_("$"* "-"??_);_(@_)',
  50: "m/d/yy",
  51: "m/d/yy",
  52: "m/d/yy",
  53: "m/d/yy",
  54: "m/d/yy",
  55: "m/d/yy",
  56: "m/d/yy",
  57: "m/d/yy",
  58: "m/d/yy",
  59: "0",
  60: "0.00",
  61: "#,##0",
  62: "#,##0.00",
  63: '"$"#,##0_);\\("$"#,##0\\)',
  64: '"$"#,##0_);[Red]\\("$"#,##0\\)',
  65: '"$"#,##0.00_);\\("$"#,##0.00\\)',
  66: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
  67: "0%",
  68: "0.00%",
  69: "# ?/?",
  70: "# ??/??",
  71: "m/d/yy",
  72: "m/d/yy",
  73: "d-mmm-yy",
  74: "d-mmm",
  75: "mmm-yy",
  76: "h:mm",
  77: "h:mm:ss",
  78: "m/d/yy h:mm",
  79: "mm:ss",
  80: "[h]:mm:ss",
  81: "mmss.0",
};
var Ge = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function Xe(e) {
  var t = typeof e == "number" ? Y[e] : e;
  t = t.replace(Ge, "(\\d+)");
  return new RegExp("^" + t + "$");
}
function Ye(e, t, n) {
  var r = -1;
  var i = -1;
  var s = -1;
  var a = -1;
  var o = -1;
  var l = -1;
  (t.match(Ge) || []).forEach(function (e, t) {
    var c = parseInt(n[t + 1], 10);
    switch (e.toLowerCase().charAt(0)) {
      case "y":
        r = c;
        break;
      case "d":
        s = c;
        break;
      case "h":
        a = c;
        break;
      case "s":
        l = c;
        break;
      case "m":
        if (a >= 0) {
          o = c;
        } else {
          i = c;
        }
        break;
    }
  });
  if (l >= 0 && o == -1 && i >= 0) {
    o = i;
    i = -1;
  }
  var c =
    ("" + (r >= 0 ? r : new Date().getFullYear())).slice(-4) +
    "-" +
    ("00" + (i >= 1 ? i : 1)).slice(-2) +
    "-" +
    ("00" + (s >= 1 ? s : 1)).slice(-2);
  if (c.length == 7) {
    c = "0" + c;
  }
  if (c.length == 8) {
    c = "20" + c;
  }
  var u =
    ("00" + (a >= 0 ? a : 0)).slice(-2) +
    ":" +
    ("00" + (o >= 0 ? o : 0)).slice(-2) +
    ":" +
    ("00" + (l >= 0 ? l : 0)).slice(-2);
  if (a == -1 && o == -1 && l == -1) {
    return c;
  } else if (r == -1 && i == -1 && s == -1) {
    return u;
  } else {
    return c + "T" + u;
  }
}
var Qe = (function () {
  var e = {};
  function t() {
    var e = 0;
    var t = new Array(256);
    for (var n = 0; n != 256; ++n) {
      e = n;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      e = e & 1 ? (e >>> 1) ^ -306674912 : e >>> 1;
      t[n] = e;
    }
    if (typeof Int32Array !== "undefined") {
      return new Int32Array(t);
    } else {
      return t;
    }
  }
  e.version = "1.2.0";
  var n = t();
  function r(e) {
    var t = 0;
    var n = 0;
    var r = 0;
    var i =
      typeof Int32Array !== "undefined"
        ? new Int32Array(4096)
        : new Array(4096);
    for (r = 0; r != 256; ++r) {
      i[r] = e[r];
    }
    for (r = 0; r != 256; ++r) {
      n = e[r];
      t = 256 + r;
      for (; t < 4096; t += 256) {
        n = i[t] = (n >>> 8) ^ e[n & 255];
      }
    }
    var s = [];
    for (r = 1; r != 16; ++r) {
      s[r - 1] =
        typeof Int32Array !== "undefined"
          ? i.subarray(r * 256, r * 256 + 256)
          : i.slice(r * 256, r * 256 + 256);
    }
    return s;
  }
  var i = r(n);
  var s = i[0];
  var a = i[1];
  var o = i[2];
  var l = i[3];
  var c = i[4];
  var u = i[5];
  var d = i[6];
  var p = i[7];
  var h = i[8];
  var f = i[9];
  var m = i[10];
  var g = i[11];
  var y = i[12];
  var _ = i[13];
  var w = i[14];
  function b(e, t) {
    var r = ~t;
    for (var i = 0, s = e.length; i < s; ) {
      r = (r >>> 8) ^ n[(r ^ e.charCodeAt(i++)) & 255];
    }
    return ~r;
  }
  function v(e, t) {
    var r = ~t;
    for (var i = e.length - 15, b = 0; b < i; ) {
      r =
        w[e[b++] ^ (r & 255)] ^
        _[e[b++] ^ ((r >> 8) & 255)] ^
        y[e[b++] ^ ((r >> 16) & 255)] ^
        g[e[b++] ^ (r >>> 24)] ^
        m[e[b++]] ^
        f[e[b++]] ^
        h[e[b++]] ^
        p[e[b++]] ^
        d[e[b++]] ^
        u[e[b++]] ^
        c[e[b++]] ^
        l[e[b++]] ^
        o[e[b++]] ^
        a[e[b++]] ^
        s[e[b++]] ^
        n[e[b++]];
    }
    i += 15;
    while (b < i) {
      r = (r >>> 8) ^ n[(r ^ e[b++]) & 255];
    }
    return ~r;
  }
  function k(e, t) {
    for (var r = ~t, i = 0, s = e.length, a = 0, o = 0; i < s; ) {
      a = e.charCodeAt(i++);
      if (a < 128) {
        r = (r >>> 8) ^ n[(r ^ a) & 255];
      } else if (a < 2048) {
        r = (r >>> 8) ^ n[(r ^ (((a >> 6) & 31) | 192)) & 255];
        r = (r >>> 8) ^ n[(r ^ ((a & 63) | 128)) & 255];
      } else if (a >= 55296 && a < 57344) {
        a = 64 + (a & 1023);
        o = e.charCodeAt(i++) & 1023;
        r = (r >>> 8) ^ n[(r ^ (((a >> 8) & 7) | 240)) & 255];
        r = (r >>> 8) ^ n[(r ^ (((a >> 2) & 63) | 128)) & 255];
        r = (r >>> 8) ^ n[(r ^ (((o >> 6) & 15) | 128 | ((a & 3) << 4))) & 255];
        r = (r >>> 8) ^ n[(r ^ ((o & 63) | 128)) & 255];
      } else {
        r = (r >>> 8) ^ n[(r ^ (((a >> 12) & 15) | 224)) & 255];
        r = (r >>> 8) ^ n[(r ^ (((a >> 6) & 63) | 128)) & 255];
        r = (r >>> 8) ^ n[(r ^ ((a & 63) | 128)) & 255];
      }
    }
    return ~r;
  }
  e.table = n;
  e.bstr = b;
  e.buf = v;
  e.str = k;
  return e;
})();
var Ze = (function () {
  var e;
  var t = {};
  function n(e, t) {
    var n = e.split("/");
    var r = t.split("/");
    for (var i = 0, s = 0, a = Math.min(n.length, r.length); i < a; ++i) {
      if ((s = n[i].length - r[i].length)) {
        return s;
      }
      if (n[i] != r[i]) {
        if (n[i] < r[i]) {
          return -1;
        } else {
          return 1;
        }
      }
    }
    return n.length - r.length;
  }
  function r(e) {
    if (e.charAt(e.length - 1) == "/") {
      if (e.slice(0, -1).indexOf("/") === -1) {
        return e;
      } else {
        return r(e.slice(0, -1));
      }
    }
    var t = e.lastIndexOf("/");
    if (t === -1) {
      return e;
    } else {
      return e.slice(0, t + 1);
    }
  }
  function i(e) {
    if (e.charAt(e.length - 1) == "/") {
      return i(e.slice(0, -1));
    }
    var t = e.lastIndexOf("/");
    if (t === -1) {
      return e;
    } else {
      return e.slice(t + 1);
    }
  }
  function s(e, t) {
    if (typeof t === "string") {
      t = new Date(t);
    }
    var n = t.getHours();
    n = (n << 6) | t.getMinutes();
    n = (n << 5) | (t.getSeconds() >>> 1);
    e.write_shift(2, n);
    var r = t.getFullYear() - 1980;
    r = (r << 4) | (t.getMonth() + 1);
    r = (r << 5) | t.getDate();
    e.write_shift(2, r);
  }
  function a(e) {
    var t = e.read_shift(2) & 65535;
    var n = e.read_shift(2) & 65535;
    var r = new Date();
    var i = n & 31;
    n >>>= 5;
    var s = n & 15;
    n >>>= 4;
    r.setMilliseconds(0);
    r.setFullYear(n + 1980);
    r.setMonth(s - 1);
    r.setDate(i);
    var a = t & 31;
    t >>>= 5;
    var o = t & 63;
    t >>>= 6;
    r.setHours(t);
    r.setMinutes(o);
    r.setSeconds(a << 1);
    return r;
  }
  function o(e) {
    mr(e, 0);
    var t = {};
    var n = 0;
    while (e.l <= e.length - 4) {
      var r = e.read_shift(2);
      var i = e.read_shift(2);
      var s = e.l + i;
      var a = {};
      switch (r) {
        case 21589:
          n = e.read_shift(1);
          if (n & 1) {
            a.mtime = e.read_shift(4);
          }
          if (i > 5) {
            if (n & 2) {
              a.atime = e.read_shift(4);
            }
            if (n & 4) {
              a.ctime = e.read_shift(4);
            }
          }
          if (a.mtime) {
            a.mt = new Date(a.mtime * 1000);
          }
          break;
      }
      e.l = s;
      t[r] = a;
    }
    return t;
  }
  function l() {
    return (e ||= {});
  }
  function c(e, t) {
    if (e[0] == 80 && e[1] == 75) {
      return De(e, t);
    }
    if ((e[0] | 32) == 109 && (e[1] | 32) == 105) {
      return Ue(e, t);
    }
    if (e.length < 512) {
      throw new Error("CFB file size " + e.length + " < 512");
    }
    var n = 3;
    var r = 512;
    var i = 0;
    var s = 0;
    var a = 0;
    var o = 0;
    var l = 0;
    var c = [];
    var f = e.slice(0, 512);
    mr(f, 0);
    var g = u(f);
    n = g[0];
    switch (n) {
      case 3:
        r = 512;
        break;
      case 4:
        r = 4096;
        break;
      case 0:
        if (g[1] == 0) {
          return De(e, t);
        }
      default:
        throw new Error("Major Version: Expected 3 or 4 saw " + n);
    }
    if (r !== 512) {
      f = e.slice(0, r);
      mr(f, 28);
    }
    var w = e.slice(0, r);
    d(f, n);
    var b = f.read_shift(4, "i");
    if (n === 3 && b !== 0) {
      throw new Error("# Directory Sectors: Expected 0 saw " + b);
    }
    f.l += 4;
    a = f.read_shift(4, "i");
    f.l += 4;
    f.chk("00100000", "Mini Stream Cutoff Size: ");
    o = f.read_shift(4, "i");
    i = f.read_shift(4, "i");
    l = f.read_shift(4, "i");
    s = f.read_shift(4, "i");
    var v = -1;
    for (var k = 0; k < 109; ++k) {
      v = f.read_shift(4, "i");
      if (v < 0) {
        break;
      }
      c[k] = v;
    }
    var S = p(e, r);
    m(l, s, S, r, c);
    var x = y(S, a, c, r);
    x[a].name = "!Directory";
    if (i > 0 && o !== F) {
      x[o].name = "!MiniFAT";
    }
    x[c[0]].name = "!FAT";
    x.fat_addrs = c;
    x.ssz = r;
    var C = {};
    var E = [];
    var I = [];
    var T = [];
    _(a, x, S, E, i, C, I, o);
    h(I, T, E);
    E.shift();
    var A = {
      FileIndex: I,
      FullPaths: T,
    };
    if (t && t.raw) {
      A.raw = {
        header: w,
        sectors: S,
      };
    }
    return A;
  }
  function u(e) {
    if (e[e.l] == 80 && e[e.l + 1] == 75) {
      return [0, 0];
    }
    e.chk(U, "Header Signature: ");
    e.l += 16;
    var t = e.read_shift(2, "u");
    return [e.read_shift(2, "u"), t];
  }
  function d(e, t) {
    var n = 9;
    e.l += 2;
    switch ((n = e.read_shift(2))) {
      case 9:
        if (t != 3) {
          throw new Error("Sector Shift: Expected 9 saw " + n);
        }
        break;
      case 12:
        if (t != 4) {
          throw new Error("Sector Shift: Expected 12 saw " + n);
        }
        break;
      default:
        throw new Error("Sector Shift: Expected 9 or 12 saw " + n);
    }
    e.chk("0600", "Mini Sector Shift: ");
    e.chk("000000000000", "Reserved: ");
  }
  function p(e, t) {
    for (var n = Math.ceil(e.length / t) - 1, r = [], i = 1; i < n; ++i) {
      r[i - 1] = e.slice(i * t, (i + 1) * t);
    }
    r[n - 1] = e.slice(n * t);
    return r;
  }
  function h(e, t, n) {
    for (
      var r = 0, i = 0, s = 0, a = 0, o = 0, l = n.length, c = [], u = [];
      r < l;
      ++r
    ) {
      c[r] = u[r] = r;
      t[r] = n[r];
    }
    for (; o < u.length; ++o) {
      r = u[o];
      i = e[r].L;
      s = e[r].R;
      a = e[r].C;
      if (c[r] === r) {
        if (i !== -1 && c[i] !== i) {
          c[r] = c[i];
        }
        if (s !== -1 && c[s] !== s) {
          c[r] = c[s];
        }
      }
      if (a !== -1) {
        c[a] = r;
      }
      if (i !== -1 && r != c[r]) {
        c[i] = c[r];
        if (u.lastIndexOf(i) < o) {
          u.push(i);
        }
      }
      if (s !== -1 && r != c[r]) {
        c[s] = c[r];
        if (u.lastIndexOf(s) < o) {
          u.push(s);
        }
      }
    }
    for (r = 1; r < l; ++r) {
      if (c[r] === r) {
        if (s !== -1 && c[s] !== s) {
          c[r] = c[s];
        } else if (i !== -1 && c[i] !== i) {
          c[r] = c[i];
        }
      }
    }
    for (r = 1; r < l; ++r) {
      if (e[r].type !== 0) {
        o = r;
        if (o != c[o]) {
          do {
            o = c[o];
            t[r] = t[o] + "/" + t[r];
          } while (o !== 0 && c[o] !== -1 && o != c[o]);
        }
        c[r] = -1;
      }
    }
    t[0] += "/";
    r = 1;
    for (; r < l; ++r) {
      if (e[r].type !== 2) {
        t[r] += "/";
      }
    }
  }
  function f(e, t, n) {
    var r = e.start;
    var i = e.size;
    var s = [];
    var a = r;
    while (n && i > 0 && a >= 0) {
      s.push(t.slice(a * j, a * j + j));
      i -= j;
      a = or(n, a * 4);
    }
    if (s.length === 0) {
      return yr(0);
    } else {
      return L(s).slice(0, e.size);
    }
  }
  function m(e, t, n, r, i) {
    var s = F;
    if (e === F) {
      if (t !== 0) {
        throw new Error("DIFAT chain shorter than expected");
      }
    } else if (e !== -1) {
      var a = n[e];
      var o = (r >>> 2) - 1;
      if (!a) {
        return;
      }
      for (var l = 0; l < o; ++l) {
        if ((s = or(a, l * 4)) === F) {
          break;
        }
        i.push(s);
      }
      m(or(a, r - 4), t - 1, n, r, i);
    }
  }
  function g(e, t, n, r, i) {
    var s = [];
    var a = [];
    i ||= [];
    var o = r - 1;
    var l = 0;
    var c = 0;
    for (l = t; l >= 0; ) {
      i[l] = true;
      s[s.length] = l;
      a.push(e[l]);
      var u = n[Math.floor((l * 4) / r)];
      c = (l * 4) & o;
      if (r < 4 + c) {
        throw new Error("FAT boundary crossed: " + l + " 4 " + r);
      }
      if (!e[u]) {
        break;
      }
      l = or(e[u], c);
    }
    return {
      nodes: s,
      data: Nn([a]),
    };
  }
  function y(e, t, n, r) {
    var i = e.length;
    var s = [];
    var a = [];
    var o = [];
    var l = [];
    var c = r - 1;
    var u = 0;
    var d = 0;
    var p = 0;
    var h = 0;
    for (u = 0; u < i; ++u) {
      o = [];
      p = u + t;
      if (p >= i) {
        p -= i;
      }
      if (!a[p]) {
        l = [];
        var f = [];
        for (d = p; d >= 0; ) {
          f[d] = true;
          a[d] = true;
          o[o.length] = d;
          l.push(e[d]);
          var m = n[Math.floor((d * 4) / r)];
          h = (d * 4) & c;
          if (r < 4 + h) {
            throw new Error("FAT boundary crossed: " + d + " 4 " + r);
          }
          if (!e[m]) {
            break;
          }
          d = or(e[m], h);
          if (f[d]) {
            break;
          }
        }
        s[p] = {
          nodes: o,
          data: Nn([l]),
        };
      }
    }
    return s;
  }
  function _(e, t, n, r, i, s, a, o) {
    var l;
    var c = 0;
    var u = r.length ? 2 : 0;
    for (var d = t[e].data, p = 0, h = 0; p < d.length; p += 128) {
      var m = d.slice(p, p + 128);
      mr(m, 64);
      h = m.read_shift(2);
      l = jn(m, 0, h - u);
      r.push(l);
      var y = {
        name: l,
        type: m.read_shift(1),
        color: m.read_shift(1),
        L: m.read_shift(4, "i"),
        R: m.read_shift(4, "i"),
        C: m.read_shift(4, "i"),
        clsid: m.read_shift(16),
        state: m.read_shift(4, "i"),
        start: 0,
        size: 0,
      };
      var _ =
        m.read_shift(2) + m.read_shift(2) + m.read_shift(2) + m.read_shift(2);
      if (_ !== 0) {
        y.ct = w(m, m.l - 8);
      }
      var b =
        m.read_shift(2) + m.read_shift(2) + m.read_shift(2) + m.read_shift(2);
      if (b !== 0) {
        y.mt = w(m, m.l - 8);
      }
      y.start = m.read_shift(4, "i");
      y.size = m.read_shift(4, "i");
      if (y.size < 0 && y.start < 0) {
        y.size = y.type = 0;
        y.start = F;
        y.name = "";
      }
      if (y.type === 5) {
        c = y.start;
        if (i > 0 && c !== F) {
          t[c].name = "!StreamData";
        }
      } else if (y.size >= 4096) {
        y.storage = "fat";
        if (t[y.start] === undefined) {
          t[y.start] = g(n, y.start, t.fat_addrs, t.ssz);
        }
        t[y.start].name = y.name;
        y.content = t[y.start].data.slice(0, y.size);
      } else {
        y.storage = "minifat";
        if (y.size < 0) {
          y.size = 0;
        } else if (c !== F && y.start !== F && t[c]) {
          y.content = f(y, t[c].data, (t[o] || {}).data);
        }
      }
      if (y.content) {
        mr(y.content, 0);
      }
      s[l] = y;
      a.push(y);
    }
  }
  function w(e, t) {
    return new Date(
      ((ar(e, t + 4) / 10000000) * Math.pow(2, 32) +
        ar(e, t) / 10000000 -
        11644473600) *
        1000,
    );
  }
  function b(t, n) {
    l();
    return c(e.readFileSync(t), n);
  }
  function v(e, t) {
    var n = t && t.type;
    if (!n) {
      if (C && Buffer.isBuffer(e)) {
        n = "buffer";
      }
    }
    switch (n || "base64") {
      case "file":
        return b(e, t);
      case "base64":
        return c(A(x(e)), t);
      case "binary":
        return c(A(e), t);
    }
    return c(e, t);
  }
  function k(e, t) {
    var n = t || {};
    var r = n.root || "Root Entry";
    e.FullPaths ||= [];
    e.FileIndex ||= [];
    if (e.FullPaths.length !== e.FileIndex.length) {
      throw new Error("inconsistent CFB structure");
    }
    if (e.FullPaths.length === 0) {
      e.FullPaths[0] = r + "/";
      e.FileIndex[0] = {
        name: r,
        type: 5,
      };
    }
    if (n.CLSID) {
      e.FileIndex[0].clsid = n.CLSID;
    }
    P(e);
  }
  function P(e) {
    var t = "Sh33tJ5";
    if (!Ze.find(e, "/" + t)) {
      var n = yr(4);
      n[0] = 55;
      n[1] = n[3] = 50;
      n[2] = 54;
      e.FileIndex.push({
        name: t,
        type: 2,
        content: n,
        size: 4,
        L: 69,
        R: 69,
        C: 69,
      });
      e.FullPaths.push(e.FullPaths[0] + t);
      D(e);
    }
  }
  function D(e, t) {
    k(e);
    var s = false;
    var a = false;
    for (var o = e.FullPaths.length - 1; o >= 0; --o) {
      var l = e.FileIndex[o];
      switch (l.type) {
        case 0:
          if (a) {
            s = true;
          } else {
            e.FileIndex.pop();
            e.FullPaths.pop();
          }
          break;
        case 1:
        case 2:
        case 5:
          a = true;
          if (isNaN(l.R * l.L * l.C)) {
            s = true;
          }
          if (l.R > -1 && l.L > -1 && l.R == l.L) {
            s = true;
          }
          break;
        default:
          s = true;
          break;
      }
    }
    if (s || t) {
      var c = new Date(1987, 1, 19);
      var u = 0;
      var d = Object.create ? Object.create(null) : {};
      var p = [];
      for (o = 0; o < e.FullPaths.length; ++o) {
        d[e.FullPaths[o]] = true;
        if (e.FileIndex[o].type !== 0) {
          p.push([e.FullPaths[o], e.FileIndex[o]]);
        }
      }
      for (o = 0; o < p.length; ++o) {
        var h = r(p[o][0]);
        a = d[h];
        if (!a) {
          p.push([
            h,
            {
              name: i(h).replace("/", ""),
              type: 1,
              clsid: $,
              ct: c,
              mt: c,
              content: null,
            },
          ]);
          d[h] = true;
        }
      }
      p.sort(function (e, t) {
        return n(e[0], t[0]);
      });
      e.FullPaths = [];
      e.FileIndex = [];
      o = 0;
      for (; o < p.length; ++o) {
        e.FullPaths[o] = p[o][0];
        e.FileIndex[o] = p[o][1];
      }
      for (o = 0; o < p.length; ++o) {
        var f = e.FileIndex[o];
        var m = e.FullPaths[o];
        f.name = i(m).replace("/", "");
        f.L = f.R = f.C = -(f.color = 1);
        f.size = f.content ? f.content.length : 0;
        f.start = 0;
        f.clsid = f.clsid || $;
        if (o === 0) {
          f.C = p.length > 1 ? 1 : -1;
          f.size = 0;
          f.type = 5;
        } else if (m.slice(-1) == "/") {
          for (u = o + 1; u < p.length; ++u) {
            if (r(e.FullPaths[u]) == m) {
              break;
            }
          }
          f.C = u >= p.length ? -1 : u;
          u = o + 1;
          for (; u < p.length; ++u) {
            if (r(e.FullPaths[u]) == r(m)) {
              break;
            }
          }
          f.R = u >= p.length ? -1 : u;
          f.type = 1;
        } else {
          if (r(e.FullPaths[o + 1] || "") == r(m)) {
            f.R = o + 1;
          }
          f.type = 2;
        }
      }
    }
  }
  function M(e, t) {
    var n = t || {};
    if (n.fileType == "mad") {
      return Be(e, n);
    }
    D(e);
    switch (n.fileType) {
      case "zip":
        return Oe(e, n);
    }
    var r = (function (e) {
      var t = 0;
      var n = 0;
      for (var r = 0; r < e.FileIndex.length; ++r) {
        var i = e.FileIndex[r];
        if (i.content) {
          var s = i.content.length;
          if (s > 0) {
            if (s < 4096) {
              t += (s + 63) >> 6;
            } else {
              n += (s + 511) >> 9;
            }
          }
        }
      }
      var a = (e.FullPaths.length + 3) >> 2;
      var o = (t + 7) >> 3;
      var l = (t + 127) >> 7;
      var c = o + n + a + l;
      var u = (c + 127) >> 7;
      var d = u <= 109 ? 0 : Math.ceil((u - 109) / 127);
      while ((c + u + d + 127) >> 7 > u) {
        d = ++u <= 109 ? 0 : Math.ceil((u - 109) / 127);
      }
      var p = [1, d, u, l, a, n, t, 0];
      e.FileIndex[0].size = t << 6;
      p[7] =
        (e.FileIndex[0].start = p[0] + p[1] + p[2] + p[3] + p[4] + p[5]) +
        ((p[6] + 7) >> 3);
      return p;
    })(e);
    var i = yr(r[7] << 9);
    var s = 0;
    var a = 0;
    for (s = 0; s < 8; ++s) {
      i.write_shift(1, B[s]);
    }
    for (s = 0; s < 8; ++s) {
      i.write_shift(2, 0);
    }
    i.write_shift(2, 62);
    i.write_shift(2, 3);
    i.write_shift(2, 65534);
    i.write_shift(2, 9);
    i.write_shift(2, 6);
    s = 0;
    for (; s < 3; ++s) {
      i.write_shift(2, 0);
    }
    i.write_shift(4, 0);
    i.write_shift(4, r[2]);
    i.write_shift(4, r[0] + r[1] + r[2] + r[3] - 1);
    i.write_shift(4, 0);
    i.write_shift(4, 4096);
    i.write_shift(4, r[3] ? r[0] + r[1] + r[2] - 1 : F);
    i.write_shift(4, r[3]);
    i.write_shift(-4, r[1] ? r[0] - 1 : F);
    i.write_shift(4, r[1]);
    s = 0;
    for (; s < 109; ++s) {
      i.write_shift(-4, s < r[2] ? r[1] + s : -1);
    }
    if (r[1]) {
      for (a = 0; a < r[1]; ++a) {
        for (; s < 236 + a * 127; ++s) {
          i.write_shift(-4, s < r[2] ? r[1] + s : -1);
        }
        i.write_shift(-4, a === r[1] - 1 ? F : a + 1);
      }
    }
    function o(e) {
      for (a += e; s < a - 1; ++s) {
        i.write_shift(-4, s + 1);
      }
      if (e) {
        ++s;
        i.write_shift(-4, F);
      }
    }
    a = s = 0;
    a += r[1];
    for (; s < a; ++s) {
      i.write_shift(-4, V.DIFSECT);
    }
    for (a += r[2]; s < a; ++s) {
      i.write_shift(-4, V.FATSECT);
    }
    o(r[3]);
    o(r[4]);
    for (var l = 0, c = 0, u = e.FileIndex[0]; l < e.FileIndex.length; ++l) {
      u = e.FileIndex[l];
      if (u.content) {
        c = u.content.length;
        if (!(c < 4096)) {
          u.start = a;
          o((c + 511) >> 9);
        }
      }
    }
    o((r[6] + 7) >> 3);
    while (i.l & 511) {
      i.write_shift(-4, V.ENDOFCHAIN);
    }
    a = s = 0;
    l = 0;
    for (; l < e.FileIndex.length; ++l) {
      u = e.FileIndex[l];
      if (u.content) {
        c = u.content.length;
        if (!!c && !(c >= 4096)) {
          u.start = a;
          o((c + 63) >> 6);
        }
      }
    }
    while (i.l & 511) {
      i.write_shift(-4, V.ENDOFCHAIN);
    }
    for (s = 0; s < r[4] << 2; ++s) {
      var d = e.FullPaths[s];
      if (d && d.length !== 0) {
        u = e.FileIndex[s];
        if (s === 0) {
          u.start = u.size ? u.start - 1 : F;
        }
        var p = (s === 0 && n.root) || u.name;
        c = (p.length + 1) * 2;
        i.write_shift(64, p, "utf16le");
        i.write_shift(2, c);
        i.write_shift(1, u.type);
        i.write_shift(1, u.color);
        i.write_shift(-4, u.L);
        i.write_shift(-4, u.R);
        i.write_shift(-4, u.C);
        if (u.clsid) {
          i.write_shift(16, u.clsid, "hex");
        } else {
          for (l = 0; l < 4; ++l) {
            i.write_shift(4, 0);
          }
        }
        i.write_shift(4, u.state || 0);
        i.write_shift(4, 0);
        i.write_shift(4, 0);
        i.write_shift(4, 0);
        i.write_shift(4, 0);
        i.write_shift(4, u.start);
        i.write_shift(4, u.size);
        i.write_shift(4, 0);
      } else {
        for (l = 0; l < 17; ++l) {
          i.write_shift(4, 0);
        }
        for (l = 0; l < 3; ++l) {
          i.write_shift(4, -1);
        }
        for (l = 0; l < 12; ++l) {
          i.write_shift(4, 0);
        }
      }
    }
    for (s = 1; s < e.FileIndex.length; ++s) {
      u = e.FileIndex[s];
      if (u.size >= 4096) {
        i.l = (u.start + 1) << 9;
        if (C && Buffer.isBuffer(u.content)) {
          u.content.copy(i, i.l, 0, u.size);
          i.l += (u.size + 511) & -512;
        } else {
          for (l = 0; l < u.size; ++l) {
            i.write_shift(1, u.content[l]);
          }
          for (; l & 511; ++l) {
            i.write_shift(1, 0);
          }
        }
      }
    }
    for (s = 1; s < e.FileIndex.length; ++s) {
      u = e.FileIndex[s];
      if (u.size > 0 && u.size < 4096) {
        if (C && Buffer.isBuffer(u.content)) {
          u.content.copy(i, i.l, 0, u.size);
          i.l += (u.size + 63) & -64;
        } else {
          for (l = 0; l < u.size; ++l) {
            i.write_shift(1, u.content[l]);
          }
          for (; l & 63; ++l) {
            i.write_shift(1, 0);
          }
        }
      }
    }
    if (C) {
      i.l = i.length;
    } else {
      while (i.l < i.length) {
        i.write_shift(1, 0);
      }
    }
    return i;
  }
  function O(e, t) {
    var n = e.FullPaths.map(function (e) {
      return e.toUpperCase();
    });
    var r = n.map(function (e) {
      var t = e.split("/");
      return t[t.length - (e.slice(-1) == "/" ? 2 : 1)];
    });
    var i = false;
    if (t.charCodeAt(0) === 47) {
      i = true;
      t = n[0].slice(0, -1) + t;
    } else {
      i = t.indexOf("/") !== -1;
    }
    var s = t.toUpperCase();
    var a = i === true ? n.indexOf(s) : r.indexOf(s);
    if (a !== -1) {
      return e.FileIndex[a];
    }
    var o = !s.match(q);
    s = s.replace(N, "");
    if (o) {
      s = s.replace(q, "!");
    }
    a = 0;
    for (; a < n.length; ++a) {
      if ((o ? n[a].replace(q, "!") : n[a]).replace(N, "") == s) {
        return e.FileIndex[a];
      }
      if ((o ? r[a].replace(q, "!") : r[a]).replace(N, "") == s) {
        return e.FileIndex[a];
      }
    }
    return null;
  }
  t.version = "1.2.1";
  var R;
  var j = 64;
  var F = -2;
  var U = "d0cf11e0a1b11ae1";
  var B = [208, 207, 17, 224, 161, 177, 26, 225];
  var $ = "00000000000000000000000000000000";
  var V = {
    MAXREGSECT: -6,
    DIFSECT: -4,
    FATSECT: -3,
    ENDOFCHAIN: F,
    FREESECT: -1,
    HEADER_SIGNATURE: U,
    HEADER_MINOR_VERSION: "3e00",
    MAXREGSID: -6,
    NOSTREAM: -1,
    HEADER_CLSID: $,
    EntryTypes: [
      "unknown",
      "storage",
      "stream",
      "lockbytes",
      "property",
      "root",
    ],
  };
  function z(t, n, r) {
    l();
    var i = M(t, r);
    e.writeFileSync(n, i);
  }
  function W(e) {
    var t = new Array(e.length);
    for (var n = 0; n < e.length; ++n) {
      t[n] = String.fromCharCode(e[n]);
    }
    return t.join("");
  }
  function K(t, n) {
    var r = M(t, n);
    switch ((n && n.type) || "buffer") {
      case "file":
        l();
        e.writeFileSync(n.filename, r);
        return r;
      case "binary":
        if (typeof r == "string") {
          return r;
        } else {
          return W(r);
        }
      case "base64":
        return S(typeof r == "string" ? r : W(r));
      case "buffer":
        if (C) {
          if (Buffer.isBuffer(r)) {
            return r;
          } else {
            return E(r);
          }
        }
      case "array":
        if (typeof r == "string") {
          return A(r);
        } else {
          return r;
        }
    }
    return r;
  }
  function H(e) {
    try {
      var t = e.InflateRaw;
      var n = new t();
      n._processChunk(new Uint8Array([3, 0]), n._finishFlushFlag);
      if (!n.bytesRead) {
        throw new Error("zlib does not expose bytesRead");
      }
      R = e;
    } catch (r) {
      console.error("cannot use native zlib: " + (r.message || r));
    }
  }
  function J(e, t) {
    if (!R) {
      return Ae(e, t);
    }
    var n = R.InflateRaw;
    var r = new n();
    var i = r._processChunk(e.slice(e.l), r._finishFlushFlag);
    e.l += r.bytesRead;
    return i;
  }
  function G(e) {
    if (R) {
      return R.deflateRawSync(e);
    } else {
      return ve(e);
    }
  }
  var X = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  var Y = [
    3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67,
    83, 99, 115, 131, 163, 195, 227, 258,
  ];
  var Q = [
    1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513,
    769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577,
  ];
  function Z(e) {
    var t =
      (((e << 1) | (e << 11)) & 139536) | (((e << 5) | (e << 15)) & 558144);
    return ((t >> 16) | (t >> 8) | t) & 255;
  }
  var ee = typeof Uint8Array !== "undefined";
  var te = ee ? new Uint8Array(256) : [];
  for (var ne = 0; ne < 256; ++ne) {
    te[ne] = Z(ne);
  }
  function re(e, t) {
    var n = te[e & 255];
    if (t <= 8) {
      return n >>> (8 - t);
    } else {
      n = (n << 8) | te[(e >> 8) & 255];
      if (t <= 16) {
        return n >>> (16 - t);
      } else {
        n = (n << 8) | te[(e >> 16) & 255];
        return n >>> (24 - t);
      }
    }
  }
  function ie(e, t) {
    var n = t & 7;
    var r = t >>> 3;
    return ((e[r] | (n <= 6 ? 0 : e[r + 1] << 8)) >>> n) & 3;
  }
  function se(e, t) {
    var n = t & 7;
    var r = t >>> 3;
    return ((e[r] | (n <= 5 ? 0 : e[r + 1] << 8)) >>> n) & 7;
  }
  function ae(e, t) {
    var n = t & 7;
    var r = t >>> 3;
    return ((e[r] | (n <= 4 ? 0 : e[r + 1] << 8)) >>> n) & 15;
  }
  function oe(e, t) {
    var n = t & 7;
    var r = t >>> 3;
    return ((e[r] | (n <= 3 ? 0 : e[r + 1] << 8)) >>> n) & 31;
  }
  function le(e, t) {
    var n = t & 7;
    var r = t >>> 3;
    return ((e[r] | (n <= 1 ? 0 : e[r + 1] << 8)) >>> n) & 127;
  }
  function ce(e, t, n) {
    var r = t & 7;
    var i = t >>> 3;
    var s = (1 << n) - 1;
    var a = e[i] >>> r;
    if (n < 8 - r) {
      return a & s;
    } else {
      a |= e[i + 1] << (8 - r);
      if (n < 16 - r) {
        return a & s;
      } else {
        a |= e[i + 2] << (16 - r);
        if (!(n < 24 - r)) {
          a |= e[i + 3] << (24 - r);
        }
        return a & s;
      }
    }
  }
  function ue(e, t, n) {
    var r = t & 7;
    var i = t >>> 3;
    if (r <= 5) {
      e[i] |= (n & 7) << r;
    } else {
      e[i] |= (n << r) & 255;
      e[i + 1] = (n & 7) >> (8 - r);
    }
    return t + 3;
  }
  function de(e, t, n) {
    var r = t & 7;
    var i = t >>> 3;
    n = (n & 1) << r;
    e[i] |= n;
    return t + 1;
  }
  function pe(e, t, n) {
    var r = t & 7;
    var i = t >>> 3;
    n <<= r;
    e[i] |= n & 255;
    n >>>= 8;
    e[i + 1] = n;
    return t + 8;
  }
  function he(e, t, n) {
    var r = t & 7;
    var i = t >>> 3;
    n <<= r;
    e[i] |= n & 255;
    n >>>= 8;
    e[i + 1] = n & 255;
    e[i + 2] = n >>> 8;
    return t + 16;
  }
  function fe(e, t) {
    var n = e.length;
    var r = n * 2 > t ? n * 2 : t + 5;
    var i = 0;
    if (n >= t) {
      return e;
    }
    if (C) {
      var s = T(r);
      if (e.copy) {
        e.copy(s);
      } else {
        for (; i < e.length; ++i) {
          s[i] = e[i];
        }
      }
      return s;
    }
    if (ee) {
      var a = new Uint8Array(r);
      if (a.set) {
        a.set(e);
      } else {
        for (; i < n; ++i) {
          a[i] = e[i];
        }
      }
      return a;
    }
    e.length = r;
    return e;
  }
  function me(e) {
    var t = new Array(e);
    for (var n = 0; n < e; ++n) {
      t[n] = 0;
    }
    return t;
  }
  function ge(e, t, n) {
    var r = 1;
    var i = 0;
    var s = 0;
    var a = 0;
    var o = 0;
    var l = e.length;
    var c = ee ? new Uint16Array(32) : me(32);
    for (s = 0; s < 32; ++s) {
      c[s] = 0;
    }
    for (s = l; s < n; ++s) {
      e[s] = 0;
    }
    l = e.length;
    var u = ee ? new Uint16Array(l) : me(l);
    for (s = 0; s < l; ++s) {
      c[(i = e[s])]++;
      if (r < i) {
        r = i;
      }
      u[s] = 0;
    }
    c[0] = 0;
    s = 1;
    for (; s <= r; ++s) {
      c[s + 16] = o = (o + c[s - 1]) << 1;
    }
    for (s = 0; s < l; ++s) {
      o = e[s];
      if (o != 0) {
        u[s] = c[o + 16]++;
      }
    }
    var d = 0;
    for (s = 0; s < l; ++s) {
      d = e[s];
      if (d != 0) {
        o = re(u[s], r) >> (r - d);
        a = (1 << (r + 4 - d)) - 1;
        for (; a >= 0; --a) {
          t[o | (a << d)] = (d & 15) | (s << 4);
        }
      }
    }
    return r;
  }
  var ye = ee ? new Uint16Array(512) : me(512);
  var _e = ee ? new Uint16Array(32) : me(32);
  if (!ee) {
    for (var we = 0; we < 512; ++we) {
      ye[we] = 0;
    }
    for (we = 0; we < 32; ++we) {
      _e[we] = 0;
    }
  }
  (function () {
    var e = [];
    for (var t = 0; t < 32; t++) {
      e.push(5);
    }
    ge(e, _e, 32);
    var n = [];
    for (t = 0; t <= 143; t++) {
      n.push(8);
    }
    for (; t <= 255; t++) {
      n.push(9);
    }
    for (; t <= 279; t++) {
      n.push(7);
    }
    for (; t <= 287; t++) {
      n.push(8);
    }
    ge(n, ye, 288);
  })();
  var be = (function () {
    var e = ee ? new Uint8Array(32768) : [];
    for (var t = 0, n = 0; t < Q.length - 1; ++t) {
      for (; n < Q[t + 1]; ++n) {
        e[n] = t;
      }
    }
    for (; n < 32768; ++n) {
      e[n] = 29;
    }
    var r = ee ? new Uint8Array(259) : [];
    t = 0;
    n = 0;
    for (; t < Y.length - 1; ++t) {
      for (; n < Y[t + 1]; ++n) {
        r[n] = t;
      }
    }
    function i(e, t) {
      var n = 0;
      while (n < e.length) {
        var r = Math.min(65535, e.length - n);
        var i = n + r == e.length;
        t.write_shift(1, +i);
        t.write_shift(2, r);
        t.write_shift(2, ~r & 65535);
        while (r-- > 0) {
          t[t.l++] = e[n++];
        }
      }
      return t.l;
    }
    function s(t, n) {
      var i = 0;
      var s = 0;
      var a = ee ? new Uint16Array(32768) : [];
      while (s < t.length) {
        var o = Math.min(65535, t.length - s);
        if (o < 10) {
          i = ue(n, i, +(s + o == t.length));
          if (i & 7) {
            i += 8 - (i & 7);
          }
          n.l = (i / 8) | 0;
          n.write_shift(2, o);
          n.write_shift(2, ~o & 65535);
          while (o-- > 0) {
            n[n.l++] = t[s++];
          }
          i = n.l * 8;
        } else {
          i = ue(n, i, +(s + o == t.length) + 2);
          var l = 0;
          while (o-- > 0) {
            var c = t[s];
            l = ((l << 5) ^ c) & 32767;
            var u = -1;
            var d = 0;
            if (
              (u = a[l]) &&
              ((u |= s & -32768), u > s && (u -= 32768), u < s)
            ) {
              while (t[u + d] == t[s + d] && d < 250) {
                ++d;
              }
            }
            if (d > 2) {
              c = r[d];
              if (c <= 22) {
                i = pe(n, i, te[c + 1] >> 1) - 1;
              } else {
                pe(n, i, 3);
                i += 5;
                pe(n, i, te[c - 23] >> 5);
                i += 3;
              }
              var p = c < 8 ? 0 : (c - 4) >> 2;
              if (p > 0) {
                he(n, i, d - Y[c]);
                i += p;
              }
              c = e[s - u];
              i = pe(n, i, te[c] >> 3);
              i -= 3;
              var h = c < 4 ? 0 : (c - 2) >> 1;
              if (h > 0) {
                he(n, i, s - u - Q[c]);
                i += h;
              }
              for (var f = 0; f < d; ++f) {
                a[l] = s & 32767;
                l = ((l << 5) ^ t[s]) & 32767;
                ++s;
              }
              o -= d - 1;
            } else {
              if (c <= 143) {
                c += 48;
              } else {
                i = de(n, i, 1);
              }
              i = pe(n, i, te[c]);
              a[l] = s & 32767;
              ++s;
            }
          }
          i = pe(n, i, 0) - 1;
        }
      }
      n.l = ((i + 7) / 8) | 0;
      return n.l;
    }
    return function (e, t) {
      if (e.length < 8) {
        return i(e, t);
      } else {
        return s(e, t);
      }
    };
  })();
  function ve(e) {
    var t = yr(50 + Math.floor(e.length * 1.1));
    var n = be(e, t);
    return t.slice(0, n);
  }
  var ke = ee ? new Uint16Array(32768) : me(32768);
  var Se = ee ? new Uint16Array(32768) : me(32768);
  var xe = ee ? new Uint16Array(128) : me(128);
  var Ce = 1;
  var Ee = 1;
  function Ie(e, t) {
    var n = oe(e, t) + 257;
    t += 5;
    var r = oe(e, t) + 1;
    t += 5;
    var i = ae(e, t) + 4;
    t += 4;
    var s = 0;
    var a = ee ? new Uint8Array(19) : me(19);
    var o = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    var l = 1;
    var c = ee ? new Uint8Array(8) : me(8);
    var u = ee ? new Uint8Array(8) : me(8);
    var d = a.length;
    for (var p = 0; p < i; ++p) {
      a[X[p]] = s = se(e, t);
      if (l < s) {
        l = s;
      }
      c[s]++;
      t += 3;
    }
    var h = 0;
    c[0] = 0;
    p = 1;
    for (; p <= l; ++p) {
      u[p] = h = (h + c[p - 1]) << 1;
    }
    for (p = 0; p < d; ++p) {
      if ((h = a[p]) != 0) {
        o[p] = u[h]++;
      }
    }
    var f = 0;
    for (p = 0; p < d; ++p) {
      f = a[p];
      if (f != 0) {
        h = te[o[p]] >> (8 - f);
        for (var m = (1 << (7 - f)) - 1; m >= 0; --m) {
          xe[h | (m << f)] = (f & 7) | (p << 3);
        }
      }
    }
    var g = [];
    for (l = 1; g.length < n + r; ) {
      h = xe[le(e, t)];
      t += h & 7;
      switch ((h >>>= 3)) {
        case 16:
          s = 3 + ie(e, t);
          t += 2;
          h = g[g.length - 1];
          while (s-- > 0) {
            g.push(h);
          }
          break;
        case 17:
          s = 3 + se(e, t);
          t += 3;
          while (s-- > 0) {
            g.push(0);
          }
          break;
        case 18:
          s = 11 + le(e, t);
          t += 7;
          while (s-- > 0) {
            g.push(0);
          }
          break;
        default:
          g.push(h);
          if (l < h) {
            l = h;
          }
          break;
      }
    }
    var y = g.slice(0, n);
    var _ = g.slice(n);
    for (p = n; p < 286; ++p) {
      y[p] = 0;
    }
    for (p = r; p < 30; ++p) {
      _[p] = 0;
    }
    Ce = ge(y, ke, 286);
    Ee = ge(_, Se, 30);
    return t;
  }
  function Te(e, t) {
    if (e[0] == 3 && !(e[1] & 3)) {
      return [I(t), 2];
    }
    var n = 0;
    var r = 0;
    var i = T(t || 262144);
    var s = 0;
    var a = i.length >>> 0;
    var o = 0;
    var l = 0;
    while ((r & 1) == 0) {
      r = se(e, n);
      n += 3;
      if (r >>> 1 != 0) {
        for (
          r >> 1 == 1
            ? ((o = 9), (l = 5))
            : ((n = Ie(e, n)), (o = Ce), (l = Ee));
          ;
        ) {
          if (!t && a < s + 32767) {
            i = fe(i, s + 32767);
            a = i.length;
          }
          var c = ce(e, n, o);
          var u = r >>> 1 == 1 ? ye[c] : ke[c];
          n += u & 15;
          u >>>= 4;
          if (((u >>> 8) & 255) === 0) {
            i[s++] = u;
          } else {
            if (u == 256) {
              break;
            }
            u -= 257;
            var d = u < 8 ? 0 : (u - 4) >> 2;
            if (d > 5) {
              d = 0;
            }
            var p = s + Y[u];
            if (d > 0) {
              p += ce(e, n, d);
              n += d;
            }
            c = ce(e, n, l);
            u = r >>> 1 == 1 ? _e[c] : Se[c];
            n += u & 15;
            u >>>= 4;
            var h = u < 4 ? 0 : (u - 2) >> 1;
            var f = Q[u];
            if (h > 0) {
              f += ce(e, n, h);
              n += h;
            }
            if (!t && a < p) {
              i = fe(i, p + 100);
              a = i.length;
            }
            while (s < p) {
              i[s] = i[s - f];
              ++s;
            }
          }
        }
      } else {
        if (n & 7) {
          n += 8 - (n & 7);
        }
        var m = e[n >>> 3] | (e[1 + (n >>> 3)] << 8);
        n += 32;
        if (m > 0) {
          if (!t && a < s + m) {
            i = fe(i, s + m);
            a = i.length;
          }
          while (m-- > 0) {
            i[s++] = e[n >>> 3];
            n += 8;
          }
        }
      }
    }
    if (t) {
      return [i, (n + 7) >>> 3];
    } else {
      return [i.slice(0, s), (n + 7) >>> 3];
    }
  }
  function Ae(e, t) {
    var n = e.slice(e.l || 0);
    var r = Te(n, t);
    e.l += r[1];
    return r[0];
  }
  function Pe(e, t) {
    if (!e) {
      throw new Error(t);
    }
    if (typeof console !== "undefined") {
      console.error(t);
    }
  }
  function De(e, t) {
    var n = e;
    mr(n, 0);
    var r = [];
    var i = [];
    var s = {
      FileIndex: r,
      FullPaths: i,
    };
    k(s, {
      root: t.root,
    });
    var a = n.length - 4;
    while (
      (n[a] != 80 || n[a + 1] != 75 || n[a + 2] != 5 || n[a + 3] != 6) &&
      a >= 0
    ) {
      --a;
    }
    n.l = a + 4;
    n.l += 4;
    var l = n.read_shift(2);
    n.l += 6;
    var c = n.read_shift(4);
    n.l = c;
    a = 0;
    for (; a < l; ++a) {
      n.l += 20;
      var u = n.read_shift(4);
      var d = n.read_shift(4);
      var p = n.read_shift(2);
      var h = n.read_shift(2);
      var f = n.read_shift(2);
      n.l += 8;
      var m = n.read_shift(4);
      var g = o(n.slice(n.l + p, n.l + p + h));
      n.l += p + h + f;
      var y = n.l;
      n.l = m + 4;
      Me(n, u, d, s, g);
      n.l = y;
    }
    return s;
  }
  function Me(e, t, n, r, i) {
    e.l += 2;
    var s = e.read_shift(2);
    var l = e.read_shift(2);
    var c = a(e);
    if (s & 8257) {
      throw new Error("Unsupported ZIP encryption");
    }
    var u = e.read_shift(4);
    var d = e.read_shift(4);
    var p = e.read_shift(4);
    for (
      var h = e.read_shift(2), f = e.read_shift(2), m = "", g = 0;
      g < h;
      ++g
    ) {
      m += String.fromCharCode(e[e.l++]);
    }
    if (f) {
      var y = o(e.slice(e.l, e.l + f));
      if ((y[21589] || {}).mt) {
        c = y[21589].mt;
      }
      if (((i || {})[21589] || {}).mt) {
        c = i[21589].mt;
      }
    }
    e.l += f;
    var _ = e.slice(e.l, e.l + d);
    switch (l) {
      case 8:
        _ = J(e, p);
        break;
      case 0:
        break;
      default:
        throw new Error("Unsupported ZIP Compression method " + l);
    }
    var w = false;
    if (s & 8) {
      u = e.read_shift(4);
      if (u == 134695760) {
        u = e.read_shift(4);
        w = true;
      }
      d = e.read_shift(4);
      p = e.read_shift(4);
    }
    if (d != t) {
      Pe(w, "Bad compressed size: " + t + " != " + d);
    }
    if (p != n) {
      Pe(w, "Bad uncompressed size: " + n + " != " + p);
    }
    Ve(r, m, _, {
      unsafe: true,
      mt: c,
    });
  }
  function Oe(e, t) {
    var n = t || {};
    var r = [];
    var i = [];
    var a = yr(1);
    var o = n.compression ? 8 : 0;
    var l = 0;
    var c = false;
    if (c) {
      l |= 8;
    }
    var u = 0;
    var d = 0;
    var p = 0;
    var h = 0;
    var f = e.FullPaths[0];
    var m = f;
    var g = e.FileIndex[0];
    var y = [];
    var _ = 0;
    for (u = 1; u < e.FullPaths.length; ++u) {
      m = e.FullPaths[u].slice(f.length);
      g = e.FileIndex[u];
      if (g.size && g.content && m != "Sh33tJ5") {
        var w = p;
        var b = yr(m.length);
        for (d = 0; d < m.length; ++d) {
          b.write_shift(1, m.charCodeAt(d) & 127);
        }
        b = b.slice(0, b.l);
        y[h] = Qe.buf(g.content, 0);
        var v = g.content;
        if (o == 8) {
          v = G(v);
        }
        a = yr(30);
        a.write_shift(4, 67324752);
        a.write_shift(2, 20);
        a.write_shift(2, l);
        a.write_shift(2, o);
        if (g.mt) {
          s(a, g.mt);
        } else {
          a.write_shift(4, 0);
        }
        a.write_shift(-4, l & 8 ? 0 : y[h]);
        a.write_shift(4, l & 8 ? 0 : v.length);
        a.write_shift(4, l & 8 ? 0 : g.content.length);
        a.write_shift(2, b.length);
        a.write_shift(2, 0);
        p += a.length;
        r.push(a);
        p += b.length;
        r.push(b);
        p += v.length;
        r.push(v);
        if (l & 8) {
          a = yr(12);
          a.write_shift(-4, y[h]);
          a.write_shift(4, v.length);
          a.write_shift(4, g.content.length);
          p += a.l;
          r.push(a);
        }
        a = yr(46);
        a.write_shift(4, 33639248);
        a.write_shift(2, 0);
        a.write_shift(2, 20);
        a.write_shift(2, l);
        a.write_shift(2, o);
        a.write_shift(4, 0);
        a.write_shift(-4, y[h]);
        a.write_shift(4, v.length);
        a.write_shift(4, g.content.length);
        a.write_shift(2, b.length);
        a.write_shift(2, 0);
        a.write_shift(2, 0);
        a.write_shift(2, 0);
        a.write_shift(2, 0);
        a.write_shift(4, 0);
        a.write_shift(4, w);
        _ += a.l;
        i.push(a);
        _ += b.length;
        i.push(b);
        ++h;
      }
    }
    a = yr(22);
    a.write_shift(4, 101010256);
    a.write_shift(2, 0);
    a.write_shift(2, 0);
    a.write_shift(2, h);
    a.write_shift(2, h);
    a.write_shift(4, _);
    a.write_shift(4, p);
    a.write_shift(2, 0);
    return L([L(r), L(i), a]);
  }
  var Le = {
    htm: "text/html",
    xml: "text/xml",
    gif: "image/gif",
    jpg: "image/jpeg",
    png: "image/png",
    mso: "application/x-mso",
    thmx: "application/vnd.ms-officetheme",
    sh33tj5: "application/octet-stream",
  };
  function Re(e, t) {
    if (e.ctype) {
      return e.ctype;
    }
    var n = e.name || "";
    var r = n.match(/\.([^\.]+)$/);
    if (
      (r && Le[r[1]]) ||
      (t && ((r = (n = t).match(/[\.\\]([^\.\\])+$/)), r && Le[r[1]]))
    ) {
      return Le[r[1]];
    } else {
      return "application/octet-stream";
    }
  }
  function Ne(e) {
    for (var t = S(e), n = [], r = 0; r < t.length; r += 76) {
      n.push(t.slice(r, r + 76));
    }
    return n.join("\r\n") + "\r\n";
  }
  function qe(e) {
    var t = e.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function (e) {
      var t = e.charCodeAt(0).toString(16).toUpperCase();
      return "=" + (t.length == 1 ? "0" + t : t);
    });
    t = t.replace(/ $/gm, "=20").replace(/\t$/gm, "=09");
    if (t.charAt(0) == "\n") {
      t = "=0D" + t.slice(1);
    }
    t = t
      .replace(/\r(?!\n)/gm, "=0D")
      .replace(/\n\n/gm, "\n=0A")
      .replace(/([^\r\n])\n/gm, "$1=0A");
    var n = [];
    for (var r = t.split("\r\n"), i = 0; i < r.length; ++i) {
      var s = r[i];
      if (s.length != 0) {
        for (var a = 0; a < s.length; ) {
          var o = 76;
          var l = s.slice(a, a + o);
          if (l.charAt(o - 1) == "=") {
            o--;
          } else if (l.charAt(o - 2) == "=") {
            o -= 2;
          } else if (l.charAt(o - 3) == "=") {
            o -= 3;
          }
          l = s.slice(a, a + o);
          a += o;
          if (a < s.length) {
            l += "=";
          }
          n.push(l);
        }
      } else {
        n.push("");
      }
    }
    return n.join("\r\n");
  }
  function je(e) {
    var t = [];
    for (var n = 0; n < e.length; ++n) {
      var r = e[n];
      while (n <= e.length && r.charAt(r.length - 1) == "=") {
        r = r.slice(0, r.length - 1) + e[++n];
      }
      t.push(r);
    }
    for (var i = 0; i < t.length; ++i) {
      t[i] = t[i].replace(/[=][0-9A-Fa-f]{2}/g, function (e) {
        return String.fromCharCode(parseInt(e.slice(1), 16));
      });
    }
    return A(t.join("\r\n"));
  }
  function Fe(e, t, n) {
    var r;
    var i = "";
    var s = "";
    var a = "";
    for (var o = 0; o < 10; ++o) {
      var l = t[o];
      if (!l || l.match(/^\s*$/)) {
        break;
      }
      var c = l.match(/^(.*?):\s*([^\s].*)$/);
      if (c) {
        switch (c[1].toLowerCase()) {
          case "content-location":
            i = c[2].trim();
            break;
          case "content-type":
            a = c[2].trim();
            break;
          case "content-transfer-encoding":
            s = c[2].trim();
            break;
        }
      }
    }
    ++o;
    switch (s.toLowerCase()) {
      case "base64":
        r = A(x(t.slice(o).join("")));
        break;
      case "quoted-printable":
        r = je(t.slice(o));
        break;
      default:
        throw new Error("Unsupported Content-Transfer-Encoding " + s);
    }
    var u = Ve(e, i.slice(n.length), r, {
      unsafe: true,
    });
    if (a) {
      u.ctype = a;
    }
  }
  function Ue(e, t) {
    if (W(e.slice(0, 13)).toLowerCase() != "mime-version:") {
      throw new Error("Unsupported MAD header");
    }
    var n = (t && t.root) || "";
    var r = (C && Buffer.isBuffer(e) ? e.toString("binary") : W(e)).split(
      "\r\n",
    );
    var i = 0;
    var s = "";
    for (i = 0; i < r.length; ++i) {
      s = r[i];
      if (
        /^Content-Location:/i.test(s) &&
        ((s = s.slice(s.indexOf("file"))),
        (n ||= s.slice(0, s.lastIndexOf("/") + 1)),
        s.slice(0, n.length) != n)
      ) {
        while (n.length > 0) {
          n = n.slice(0, n.length - 1);
          n = n.slice(0, n.lastIndexOf("/") + 1);
          if (s.slice(0, n.length) == n) {
            break;
          }
        }
      }
    }
    var a = (r[1] || "").match(/boundary="(.*?)"/);
    if (!a) {
      throw new Error("MAD cannot find boundary");
    }
    var o = "--" + (a[1] || "");
    var l = [];
    var c = [];
    var u = {
      FileIndex: l,
      FullPaths: c,
    };
    k(u);
    var d;
    var p = 0;
    for (i = 0; i < r.length; ++i) {
      var h = r[i];
      if (h === o || h === o + "--") {
        if (p++) {
          Fe(u, r.slice(d, i), n);
        }
        d = i;
      }
    }
    return u;
  }
  function Be(e, t) {
    var n = t || {};
    var r = n.boundary || "SheetJS";
    r = "------=" + r;
    var i = [
      "MIME-Version: 1.0",
      'Content-Type: multipart/related; boundary="' + r.slice(2) + '"',
      "",
      "",
      "",
    ];
    var s = e.FullPaths[0];
    var a = s;
    var o = e.FileIndex[0];
    for (var l = 1; l < e.FullPaths.length; ++l) {
      a = e.FullPaths[l].slice(s.length);
      o = e.FileIndex[l];
      if (o.size && o.content && a != "Sh33tJ5") {
        a = a
          .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function (e) {
            return "_x" + e.charCodeAt(0).toString(16) + "_";
          })
          .replace(/[\u0080-\uFFFF]/g, function (e) {
            return "_u" + e.charCodeAt(0).toString(16) + "_";
          });
        var c = o.content;
        var u = C && Buffer.isBuffer(c) ? c.toString("binary") : W(c);
        var d = 0;
        for (var p = Math.min(1024, u.length), h = 0, f = 0; f <= p; ++f) {
          if ((h = u.charCodeAt(f)) >= 32 && h < 128) {
            ++d;
          }
        }
        var m = d >= (p * 4) / 5;
        i.push(r);
        i.push("Content-Location: " + (n.root || "file:///C:/SheetJS/") + a);
        i.push(
          "Content-Transfer-Encoding: " + (m ? "quoted-printable" : "base64"),
        );
        i.push("Content-Type: " + Re(o, a));
        i.push("");
        i.push(m ? qe(u) : Ne(u));
      }
    }
    i.push(r + "--\r\n");
    return i.join("\r\n");
  }
  function $e(e) {
    var t = {};
    k(t, e);
    return t;
  }
  function Ve(e, t, n, r) {
    var s = r && r.unsafe;
    if (!s) {
      k(e);
    }
    var a = !s && Ze.find(e, t);
    if (!a) {
      var o = e.FullPaths[0];
      if (t.slice(0, o.length) == o) {
        o = t;
      } else {
        if (o.slice(-1) != "/") {
          o += "/";
        }
        o = (o + t).replace("//", "/");
      }
      a = {
        name: i(t),
        type: 2,
      };
      e.FileIndex.push(a);
      e.FullPaths.push(o);
      if (!s) {
        Ze.utils.cfb_gc(e);
      }
    }
    a.content = n;
    a.size = n ? n.length : 0;
    if (r) {
      if (r.CLSID) {
        a.clsid = r.CLSID;
      }
      if (r.mt) {
        a.mt = r.mt;
      }
      if (r.ct) {
        a.ct = r.ct;
      }
    }
    return a;
  }
  function ze(e, t) {
    k(e);
    var n = Ze.find(e, t);
    if (n) {
      for (var r = 0; r < e.FileIndex.length; ++r) {
        if (e.FileIndex[r] == n) {
          e.FileIndex.splice(r, 1);
          e.FullPaths.splice(r, 1);
          return true;
        }
      }
    }
    return false;
  }
  function We(e, t, n) {
    k(e);
    var r = Ze.find(e, t);
    if (r) {
      for (var s = 0; s < e.FileIndex.length; ++s) {
        if (e.FileIndex[s] == r) {
          e.FileIndex[s].name = i(n);
          e.FullPaths[s] = n;
          return true;
        }
      }
    }
    return false;
  }
  function Ke(e) {
    D(e, true);
  }
  t.find = O;
  t.read = v;
  t.parse = c;
  t.write = K;
  t.writeFile = z;
  t.utils = {
    cfb_new: $e,
    cfb_add: Ve,
    cfb_del: ze,
    cfb_mov: We,
    cfb_gc: Ke,
    ReadShift: cr,
    CheckField: fr,
    prep_blob: mr,
    bconcat: L,
    use_zlib: H,
    _deflateRaw: ve,
    _inflateRaw: Ae,
    consts: V,
  };
  return t;
})();
let et;
function tt(e) {
  et = e;
}
function nt(e) {
  if (typeof e === "string") {
    return P(e);
  } else if (Array.isArray(e)) {
    return M(e);
  } else {
    return e;
  }
}
function rt(e, t, n) {
  if (typeof et !== "undefined" && et.writeFileSync) {
    if (n) {
      return et.writeFileSync(e, t, n);
    } else {
      return et.writeFileSync(e, t);
    }
  }
  if (typeof Deno !== "undefined") {
    if (n && typeof t == "string") {
      switch (n) {
        case "utf8":
          t = new TextEncoder(n).encode(t);
          break;
        case "binary":
          t = P(t);
          break;
        default:
          throw new Error("Unsupported encoding " + n);
      }
    }
    return Deno.writeFileSync(e, t);
  }
  var r = n == "utf8" ? mn(t) : t;
  if (typeof IE_SaveFile !== "undefined") {
    return IE_SaveFile(r, e);
  }
  if (typeof Blob !== "undefined") {
    var i = new Blob([nt(r)], {
      type: "application/octet-stream",
    });
    if (typeof navigator !== "undefined" && navigator.msSaveBlob) {
      return navigator.msSaveBlob(i, e);
    }
    if (typeof saveAs !== "undefined") {
      return saveAs(i, e);
    }
    if (
      typeof URL !== "undefined" &&
      typeof document !== "undefined" &&
      document.createElement &&
      URL.createObjectURL
    ) {
      var s = URL.createObjectURL(i);
      if (
        typeof chrome === "object" &&
        typeof (chrome.downloads || {}).download == "function"
      ) {
        if (URL.revokeObjectURL && typeof setTimeout !== "undefined") {
          setTimeout(function () {
            URL.revokeObjectURL(s);
          }, 60000);
        }
        return chrome.downloads.download({
          url: s,
          filename: e,
          saveAs: true,
        });
      }
      var a = document.createElement("a");
      if (a.download != null) {
        a.download = e;
        a.href = s;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (URL.revokeObjectURL && typeof setTimeout !== "undefined") {
          setTimeout(function () {
            URL.revokeObjectURL(s);
          }, 60000);
        }
        return s;
      }
    }
  }
  if (
    typeof $ !== "undefined" &&
    typeof File !== "undefined" &&
    typeof Folder !== "undefined"
  ) {
    try {
      var o = File(e);
      o.open("w");
      o.encoding = "binary";
      if (Array.isArray(t)) {
        t = D(t);
      }
      o.write(t);
      o.close();
      return t;
    } catch (l) {
      if (!l.message || !l.message.match(/onstruct/)) {
        throw l;
      }
    }
  }
  throw new Error("cannot save file " + e);
}
function it(e) {
  if (typeof et !== "undefined") {
    return et.readFileSync(e);
  }
  if (typeof Deno !== "undefined") {
    return Deno.readFileSync(e);
  }
  if (
    typeof $ !== "undefined" &&
    typeof File !== "undefined" &&
    typeof Folder !== "undefined"
  ) {
    try {
      var t = File(e);
      t.open("r");
      t.encoding = "binary";
      var n = t.read();
      t.close();
      return n;
    } catch (r) {
      if (!r.message || !r.message.match(/onstruct/)) {
        throw r;
      }
    }
  }
  throw new Error("Cannot access file " + e);
}
function st(e) {
  for (var t = Object.keys(e), n = [], r = 0; r < t.length; ++r) {
    if (Object.prototype.hasOwnProperty.call(e, t[r])) {
      n.push(t[r]);
    }
  }
  return n;
}
function at(e, t) {
  var n = [];
  for (var r = st(e), i = 0; i !== r.length; ++i) {
    if (n[e[r[i]][t]] == null) {
      n[e[r[i]][t]] = r[i];
    }
  }
  return n;
}
function ot(e) {
  var t = [];
  for (var n = st(e), r = 0; r !== n.length; ++r) {
    t[e[n[r]]] = n[r];
  }
  return t;
}
function lt(e) {
  var t = [];
  for (var n = st(e), r = 0; r !== n.length; ++r) {
    t[e[n[r]]] = parseInt(n[r], 10);
  }
  return t;
}
function ct(e) {
  var t = [];
  for (var n = st(e), r = 0; r !== n.length; ++r) {
    if (t[e[n[r]]] == null) {
      t[e[n[r]]] = [];
    }
    t[e[n[r]]].push(n[r]);
  }
  return t;
}
var ut = new Date(1899, 11, 30, 0, 0, 0);
function dt(e, t) {
  var n = e.getTime();
  if (t) {
    n -= 126316800000;
  }
  var r =
    ut.getTime() + (e.getTimezoneOffset() - ut.getTimezoneOffset()) * 60000;
  return (n - r) / 86400000;
}
var pt = new Date();
var ht =
  ut.getTime() + (pt.getTimezoneOffset() - ut.getTimezoneOffset()) * 60000;
var ft = pt.getTimezoneOffset();
function mt(e) {
  var t = new Date();
  t.setTime(e * 24 * 60 * 60 * 1000 + ht);
  if (t.getTimezoneOffset() !== ft) {
    t.setTime(t.getTime() + (t.getTimezoneOffset() - ft) * 60000);
  }
  return t;
}
function gt(e) {
  var t = 0;
  var n = 0;
  var r = false;
  var i = e.match(
    /P([0-9\.]+Y)?([0-9\.]+M)?([0-9\.]+D)?T([0-9\.]+H)?([0-9\.]+M)?([0-9\.]+S)?/,
  );
  if (!i) {
    throw new Error("|" + e + "| is not an ISO8601 Duration");
  }
  for (var s = 1; s != i.length; ++s) {
    if (i[s]) {
      n = 1;
      if (s > 3) {
        r = true;
      }
      switch (i[s].slice(i[s].length - 1)) {
        case "Y":
          throw new Error(
            "Unsupported ISO Duration Field: " + i[s].slice(i[s].length - 1),
          );
        case "D":
          n *= 24;
        case "H":
          n *= 60;
        case "M":
          if (!r) {
            throw new Error("Unsupported ISO Duration Field: M");
          }
          n *= 60;
        case "S":
          break;
      }
      t += n * parseInt(i[s], 10);
    }
  }
  return t;
}
var yt = new Date("2017-02-19T19:06:09.000Z");
var _t = isNaN(yt.getFullYear()) ? new Date("2/19/17") : yt;
var wt = _t.getFullYear() == 2017;
function bt(e, t) {
  var n = new Date(e);
  if (wt) {
    if (t > 0) {
      n.setTime(n.getTime() + n.getTimezoneOffset() * 60 * 1000);
    } else if (t < 0) {
      n.setTime(n.getTime() - n.getTimezoneOffset() * 60 * 1000);
    }
    return n;
  }
  if (e instanceof Date) {
    return e;
  }
  if (_t.getFullYear() == 1917 && !isNaN(n.getFullYear())) {
    var r = n.getFullYear();
    if (!(e.indexOf("" + r) > -1)) {
      n.setFullYear(n.getFullYear() + 100);
    }
    return n;
  }
  var i = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"];
  var s = new Date(+i[0], +i[1] - 1, +i[2], +i[3] || 0, +i[4] || 0, +i[5] || 0);
  if (e.indexOf("Z") > -1) {
    s = new Date(s.getTime() - s.getTimezoneOffset() * 60 * 1000);
  }
  return s;
}
function vt(e, t) {
  if (C && Buffer.isBuffer(e)) {
    if (t) {
      if (e[0] == 255 && e[1] == 254) {
        return mn(e.slice(2).toString("utf16le"));
      }
      if (e[1] == 254 && e[2] == 255) {
        return mn(f(e.slice(2).toString("binary")));
      }
    }
    return e.toString("binary");
  }
  if (typeof TextDecoder !== "undefined") {
    try {
      if (t) {
        if (e[0] == 255 && e[1] == 254) {
          return mn(new TextDecoder("utf-16le").decode(e.slice(2)));
        }
        if (e[0] == 254 && e[1] == 255) {
          return mn(new TextDecoder("utf-16be").decode(e.slice(2)));
        }
      }
      var n = {
        "€": "",
        "‚": "",
        ƒ: "",
        "„": "",
        "…": "",
        "†": "",
        "‡": "",
        ˆ: "",
        "‰": "",
        Š: "",
        "‹": "",
        Œ: "",
        Ž: "",
        "‘": "",
        "’": "",
        "“": "",
        "”": "",
        "•": "",
        "–": "",
        "—": "",
        "˜": "",
        "™": "",
        š: "",
        "›": "",
        œ: "",
        ž: "",
        Ÿ: "",
      };
      if (Array.isArray(e)) {
        e = new Uint8Array(e);
      }
      return new TextDecoder("latin1")
        .decode(e)
        .replace(/[€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, function (e) {
          return n[e] || e;
        });
    } catch (s) {}
  }
  var r = [];
  for (var i = 0; i != e.length; ++i) {
    r.push(String.fromCharCode(e[i]));
  }
  return r.join("");
}
function kt(e) {
  if (typeof JSON != "undefined" && !Array.isArray(e)) {
    return JSON.parse(JSON.stringify(e));
  }
  if (typeof e != "object" || e == null) {
    return e;
  }
  if (e instanceof Date) {
    return new Date(e.getTime());
  }
  var t = {};
  for (var n in e) {
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      t[n] = kt(e[n]);
    }
  }
  return t;
}
function St(e, t) {
  var n = "";
  while (n.length < t) {
    n += e;
  }
  return n;
}
function xt(e) {
  var t = Number(e);
  if (!isNaN(t)) {
    if (isFinite(t)) {
      return t;
    } else {
      return NaN;
    }
  }
  if (!/\d/.test(e)) {
    return t;
  }
  var n = 1;
  var r = e
    .replace(/([\d]),([\d])/g, "$1$2")
    .replace(/[$]/g, "")
    .replace(/[%]/g, function () {
      n *= 100;
      return "";
    });
  if (isNaN((t = Number(r)))) {
    r = r.replace(/[(](.*)[)]/, function (e, t) {
      n = -n;
      return t;
    });
    if (isNaN((t = Number(r)))) {
      return t;
    } else {
      return t / n;
    }
  } else {
    return t / n;
  }
}
var Ct = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];
function Et(e) {
  var t = new Date(e);
  var n = new Date(NaN);
  var r = t.getYear();
  var i = t.getMonth();
  var s = t.getDate();
  if (isNaN(s)) {
    return n;
  }
  var a = e.toLowerCase();
  if (a.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
    a = a.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, "");
    if (a.length > 3 && Ct.indexOf(a) == -1) {
      return n;
    }
  } else if (a.match(/[a-z]/)) {
    return n;
  }
  if (r < 0 || r > 8099) {
    return n;
  } else if ((i > 0 || s > 1) && r != 101) {
    return t;
  } else if (e.match(/[^-0-9:,\/\\]/)) {
    return n;
  } else {
    return t;
  }
}
var It = (function () {
  var e = "abacaba".split(/(:?b)/i).length == 5;
  return function (t, n, r) {
    if (e || typeof n == "string") {
      return t.split(n);
    }
    for (var i = t.split(n), s = [i[0]], a = 1; a < i.length; ++a) {
      s.push(r);
      s.push(i[a]);
    }
    return s;
  };
})();
function Tt(e) {
  if (e) {
    if (e.content && e.type) {
      return vt(e.content, true);
    } else if (e.data) {
      return g(e.data);
    } else if (e.asNodeBuffer && C) {
      return g(e.asNodeBuffer().toString("binary"));
    } else if (e.asBinary) {
      return g(e.asBinary());
    } else if (e._data && e._data.getContent) {
      return g(vt(Array.prototype.slice.call(e._data.getContent(), 0)));
    } else {
      return null;
    }
  } else {
    return null;
  }
}
function At(e) {
  if (!e) {
    return null;
  }
  if (e.data) {
    return p(e.data);
  }
  if (e.asNodeBuffer && C) {
    return e.asNodeBuffer();
  }
  if (e._data && e._data.getContent) {
    var t = e._data.getContent();
    if (typeof t == "string") {
      return p(t);
    } else {
      return Array.prototype.slice.call(t);
    }
  }
  if (e.content && e.type) {
    return e.content;
  } else {
    return null;
  }
}
function Pt(e) {
  if (e && e.name.slice(-4) === ".bin") {
    return At(e);
  } else {
    return Tt(e);
  }
}
function Dt(e, t) {
  for (
    var n = e.FullPaths || st(e.files),
      r = t.toLowerCase().replace(/[\/]/g, "\\"),
      i = r.replace(/\\/g, "/"),
      s = 0;
    s < n.length;
    ++s
  ) {
    var a = n[s].replace(/^Root Entry[\/]/, "").toLowerCase();
    if (r == a || i == a) {
      if (e.files) {
        return e.files[n[s]];
      } else {
        return e.FileIndex[s];
      }
    }
  }
  return null;
}
function Mt(e, t) {
  var n = Dt(e, t);
  if (n == null) {
    throw new Error("Cannot find file " + t + " in zip");
  }
  return n;
}
function Ot(e, t, n) {
  if (!n) {
    return Pt(Mt(e, t));
  }
  if (!t) {
    return null;
  }
  try {
    return Ot(e, t);
  } catch (r) {
    return null;
  }
}
function Lt(e, t, n) {
  if (!n) {
    return Tt(Mt(e, t));
  }
  if (!t) {
    return null;
  }
  try {
    return Lt(e, t);
  } catch (r) {
    return null;
  }
}
function Rt(e, t, n) {
  if (!n) {
    return At(Mt(e, t));
  }
  if (!t) {
    return null;
  }
  try {
    return Rt(e, t);
  } catch (r) {
    return null;
  }
}
function Nt(e) {
  for (var t = e.FullPaths || st(e.files), n = [], r = 0; r < t.length; ++r) {
    if (t[r].slice(-1) != "/") {
      n.push(t[r].replace(/^Root Entry[\/]/, ""));
    }
  }
  return n.sort();
}
function qt(e, t, n) {
  if (e.FullPaths) {
    var r;
    if (typeof n == "string") {
      r = C ? E(n) : R(n);
      return Ze.utils.cfb_add(e, t, r);
    }
    Ze.utils.cfb_add(e, t, n);
  } else {
    e.file(t, n);
  }
}
function jt() {
  return Ze.utils.cfb_new();
}
function Ft(e, t) {
  switch (t.type) {
    case "base64":
      return Ze.read(e, {
        type: "base64",
      });
    case "binary":
      return Ze.read(e, {
        type: "binary",
      });
    case "buffer":
    case "array":
      return Ze.read(e, {
        type: "buffer",
      });
  }
  throw new Error("Unrecognized type " + t.type);
}
function Ut(e, t) {
  if (e.charAt(0) == "/") {
    return e.slice(1);
  }
  var n = t.split("/");
  if (t.slice(-1) != "/") {
    n.pop();
  }
  var r = e.split("/");
  while (r.length !== 0) {
    var i = r.shift();
    if (i === "..") {
      n.pop();
    } else if (i !== ".") {
      n.push(i);
    }
  }
  return n.join("/");
}
var Bt = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n';
var $t =
  /([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g;
var Vt =
  /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'">\s=]+))*\s*[\/\?]?>/gm;
var zt = /<[^>]*>/g;
var Wt = Bt.match(Vt) ? Vt : zt;
var Kt = /<\w*:/;
var Ht = /<(\/?)\w+:/;
function Jt(e, t, n) {
  var r = {};
  for (var i = 0, s = 0; i !== e.length; ++i) {
    if ((s = e.charCodeAt(i)) === 32 || s === 10 || s === 13) {
      break;
    }
  }
  if (!t) {
    r[0] = e.slice(0, i);
  }
  if (i === e.length) {
    return r;
  }
  var a = e.match($t);
  var o = 0;
  var l = "";
  var c = 0;
  var u = "";
  var d = "";
  var p = 1;
  if (a) {
    for (c = 0; c != a.length; ++c) {
      d = a[c];
      s = 0;
      for (; s != d.length; ++s) {
        if (d.charCodeAt(s) === 61) {
          break;
        }
      }
      u = d.slice(0, s).trim();
      while (d.charCodeAt(s + 1) == 32) {
        ++s;
      }
      p = (i = d.charCodeAt(s + 1)) == 34 || i == 39 ? 1 : 0;
      l = d.slice(s + 1 + p, d.length - p);
      o = 0;
      for (; o != u.length; ++o) {
        if (u.charCodeAt(o) === 58) {
          break;
        }
      }
      if (o === u.length) {
        if (u.indexOf("_") > 0) {
          u = u.slice(0, u.indexOf("_"));
        }
        r[u] = l;
        if (!n) {
          r[u.toLowerCase()] = l;
        }
      } else {
        var h =
          (o === 5 && u.slice(0, 5) === "xmlns" ? "xmlns" : "") +
          u.slice(o + 1);
        if (r[h] && u.slice(o - 3, o) == "ext") {
          continue;
        }
        r[h] = l;
        if (!n) {
          r[h.toLowerCase()] = l;
        }
      }
    }
  }
  return r;
}
function Gt(e) {
  return e.replace(Ht, "<$1");
}
var Xt = {
  "&quot;": '"',
  "&apos;": "'",
  "&gt;": ">",
  "&lt;": "<",
  "&amp;": "&",
};
var Yt = ot(Xt);
var Qt = (function () {
  var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/gi;
  var t = /_x([\da-fA-F]{4})_/gi;
  return function n(r) {
    var i = r + "";
    var s = i.indexOf("<![CDATA[");
    if (s == -1) {
      return i
        .replace(e, function (e, t) {
          return (
            Xt[e] ||
            String.fromCharCode(parseInt(t, e.indexOf("x") > -1 ? 16 : 10)) ||
            e
          );
        })
        .replace(t, function (e, t) {
          return String.fromCharCode(parseInt(t, 16));
        });
    }
    var a = i.indexOf("]]>");
    return n(i.slice(0, s)) + i.slice(s + 9, a) + n(i.slice(a + 3));
  };
})();
var Zt = /[&<>'"]/g;
var en = /[\u0000-\u0008\u000b-\u001f]/g;
function tn(e) {
  var t = e + "";
  return t
    .replace(Zt, function (e) {
      return Yt[e];
    })
    .replace(en, function (e) {
      return "_x" + ("000" + e.charCodeAt(0).toString(16)).slice(-4) + "_";
    });
}
function nn(e) {
  return tn(e).replace(/ /g, "_x0020_");
}
var rn = /[\u0000-\u001f]/g;
function sn(e) {
  var t = e + "";
  return t
    .replace(Zt, function (e) {
      return Yt[e];
    })
    .replace(/\n/g, "<br/>")
    .replace(rn, function (e) {
      return "&#x" + ("000" + e.charCodeAt(0).toString(16)).slice(-4) + ";";
    });
}
function an(e) {
  var t = e + "";
  return t
    .replace(Zt, function (e) {
      return Yt[e];
    })
    .replace(rn, function (e) {
      return "&#x" + e.charCodeAt(0).toString(16).toUpperCase() + ";";
    });
}
var on = (function () {
  var e = /&#(\d+);/g;
  function t(e, t) {
    return String.fromCharCode(parseInt(t, 10));
  }
  return function (n) {
    return n.replace(e, t);
  };
})();
function ln(e) {
  return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function cn(e) {
  switch (e) {
    case 1:
    case true:
    case "1":
    case "true":
    case "TRUE":
      return true;
    default:
      return false;
  }
}
function un(e) {
  var t = "";
  var n = 0;
  var r = 0;
  var i = 0;
  var s = 0;
  var a = 0;
  var o = 0;
  while (n < e.length) {
    r = e.charCodeAt(n++);
    if (r < 128) {
      t += String.fromCharCode(r);
    } else {
      i = e.charCodeAt(n++);
      if (r > 191 && r < 224) {
        a = (r & 31) << 6;
        a |= i & 63;
        t += String.fromCharCode(a);
      } else {
        s = e.charCodeAt(n++);
        if (r < 240) {
          t += String.fromCharCode(
            ((r & 15) << 12) | ((i & 63) << 6) | (s & 63),
          );
        } else {
          a = e.charCodeAt(n++);
          o =
            (((r & 7) << 18) | ((i & 63) << 12) | ((s & 63) << 6) | (a & 63)) -
            65536;
          t += String.fromCharCode(55296 + ((o >>> 10) & 1023));
          t += String.fromCharCode(56320 + (o & 1023));
        }
      }
    }
  }
  return t;
}
function dn(e) {
  var t;
  var n;
  var r;
  var i = I(e.length * 2);
  var s = 1;
  var a = 0;
  var o = 0;
  for (n = 0; n < e.length; n += s) {
    s = 1;
    if ((r = e.charCodeAt(n)) < 128) {
      t = r;
    } else if (r < 224) {
      t = (r & 31) * 64 + (e.charCodeAt(n + 1) & 63);
      s = 2;
    } else if (r < 240) {
      t =
        (r & 15) * 4096 +
        (e.charCodeAt(n + 1) & 63) * 64 +
        (e.charCodeAt(n + 2) & 63);
      s = 3;
    } else {
      s = 4;
      t =
        (r & 7) * 262144 +
        (e.charCodeAt(n + 1) & 63) * 4096 +
        (e.charCodeAt(n + 2) & 63) * 64 +
        (e.charCodeAt(n + 3) & 63);
      t -= 65536;
      o = 55296 + ((t >>> 10) & 1023);
      t = 56320 + (t & 1023);
    }
    if (o !== 0) {
      i[a++] = o & 255;
      i[a++] = o >>> 8;
      o = 0;
    }
    i[a++] = t % 256;
    i[a++] = t >>> 8;
  }
  return i.slice(0, a).toString("ucs2");
}
function pn(e) {
  return E(e, "binary").toString("utf8");
}
var hn = "foo bar bazâð£";
var fn = (C && ((pn(hn) == un(hn) && pn) || (dn(hn) == un(hn) && dn))) || un;
var mn = C
  ? function (e) {
      return E(e, "utf8").toString("binary");
    }
  : function (e) {
      var t = [];
      var n = 0;
      var r = 0;
      var i = 0;
      while (n < e.length) {
        r = e.charCodeAt(n++);
        switch (true) {
          case r < 128:
            t.push(String.fromCharCode(r));
            break;
          case r < 2048:
            t.push(String.fromCharCode(192 + (r >> 6)));
            t.push(String.fromCharCode(128 + (r & 63)));
            break;
          case r >= 55296 && r < 57344:
            r -= 55296;
            i = e.charCodeAt(n++) - 56320 + (r << 10);
            t.push(String.fromCharCode(240 + ((i >> 18) & 7)));
            t.push(String.fromCharCode(144 + ((i >> 12) & 63)));
            t.push(String.fromCharCode(128 + ((i >> 6) & 63)));
            t.push(String.fromCharCode(128 + (i & 63)));
            break;
          default:
            t.push(String.fromCharCode(224 + (r >> 12)));
            t.push(String.fromCharCode(128 + ((r >> 6) & 63)));
            t.push(String.fromCharCode(128 + (r & 63)));
        }
      }
      return t.join("");
    };
var gn = (function () {
  var e = {};
  return function (t, n) {
    var r = t + "|" + (n || "");
    if (e[r]) {
      return e[r];
    } else {
      return (e[r] = new RegExp(
        "<(?:\\w+:)?" +
          t +
          '(?: xml:space="preserve")?(?:[^>]*)>([\\s\\S]*?)</(?:\\w+:)?' +
          t +
          ">",
        n || "",
      ));
    }
  };
})();
var yn = (function () {
  var e = [
    ["nbsp", " "],
    ["middot", "·"],
    ["quot", '"'],
    ["apos", "'"],
    ["gt", ">"],
    ["lt", "<"],
    ["amp", "&"],
  ].map(function (e) {
    return [new RegExp("&" + e[0] + ";", "ig"), e[1]];
  });
  return function (t) {
    var n = t
      .replace(/^[\t\n\r ]+/, "")
      .replace(/[\t\n\r ]+$/, "")
      .replace(/>\s+/g, ">")
      .replace(/\s+</g, "<")
      .replace(/[\t\n\r ]+/g, " ")
      .replace(/<\s*[bB][rR]\s*\/?>/g, "\n")
      .replace(/<[^>]*>/g, "");
    for (var r = 0; r < e.length; ++r) {
      n = n.replace(e[r][0], e[r][1]);
    }
    return n;
  };
})();
var _n = (function () {
  var e = {};
  return function (t) {
    if (e[t] !== undefined) {
      return e[t];
    } else {
      return (e[t] = new RegExp(
        "<(?:vt:)?" + t + ">([\\s\\S]*?)</(?:vt:)?" + t + ">",
        "g",
      ));
    }
  };
})();
var wn = /<\/?(?:vt:)?variant>/g;
var bn = /<(?:vt:)([^>]*)>([\s\S]*)</;
function vn(e, t) {
  var n = Jt(e);
  var r = e.match(_n(n.baseType)) || [];
  var i = [];
  if (r.length != n.size) {
    if (t.WTF) {
      throw new Error("unexpected vector length " + r.length + " != " + n.size);
    }
    return i;
  }
  r.forEach(function (e) {
    var t = e.replace(wn, "").match(bn);
    if (t) {
      i.push({
        v: fn(t[2]),
        t: t[1],
      });
    }
  });
  return i;
}
var kn = /(^\s|\s$|\n)/;
function Sn(e, t) {
  return (
    "<" +
    e +
    (t.match(kn) ? ' xml:space="preserve"' : "") +
    ">" +
    t +
    "</" +
    e +
    ">"
  );
}
function xn(e) {
  return st(e)
    .map(function (t) {
      return " " + t + '="' + e[t] + '"';
    })
    .join("");
}
function Cn(e, t, n) {
  return (
    "<" +
    e +
    (n != null ? xn(n) : "") +
    (t != null
      ? (t.match(kn) ? ' xml:space="preserve"' : "") + ">" + t + "</" + e
      : "/") +
    ">"
  );
}
function En(e, t) {
  try {
    return e.toISOString().replace(/\.\d*/, "");
  } catch (n) {
    if (t) {
      throw n;
    }
  }
  return "";
}
function In(e, t) {
  switch (typeof e) {
    case "string":
      var n = Cn("vt:lpwstr", tn(e));
      if (t) {
        n = n.replace(/&quot;/g, "_x0022_");
      }
      return n;
    case "number":
      return Cn((e | 0) == e ? "vt:i4" : "vt:r8", tn(String(e)));
    case "boolean":
      return Cn("vt:bool", e ? "true" : "false");
  }
  if (e instanceof Date) {
    return Cn("vt:filetime", En(e));
  }
  throw new Error("Unable to serialize " + e);
}
function Tn(e) {
  if (C && Buffer.isBuffer(e)) {
    return e.toString("utf8");
  }
  if (typeof e === "string") {
    return e;
  }
  if (typeof Uint8Array !== "undefined" && e instanceof Uint8Array) {
    return fn(D(O(e)));
  }
  throw new Error("Bad input format: expected Buffer or string");
}
var An = /<(\/?)([^\s?><!\/:]*:|)([^\s?<>:\/]+)(?:[\s?:\/][^>]*)?>/gm;
var Pn = {
  CORE_PROPS:
    "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  CUST_PROPS:
    "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
  EXT_PROPS:
    "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
  CT: "http://schemas.openxmlformats.org/package/2006/content-types",
  RELS: "http://schemas.openxmlformats.org/package/2006/relationships",
  TCMNT:
    "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",
  dc: "http://purl.org/dc/elements/1.1/",
  dcterms: "http://purl.org/dc/terms/",
  dcmitype: "http://purl.org/dc/dcmitype/",
  mx: "http://schemas.microsoft.com/office/mac/excel/2008/main",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  sjs: "http://schemas.openxmlformats.org/package/2006/sheetjs/core-properties",
  vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
  xsd: "http://www.w3.org/2001/XMLSchema",
};
var Dn = [
  "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
  "http://purl.oclc.org/ooxml/spreadsheetml/main",
  "http://schemas.microsoft.com/office/excel/2006/main",
  "http://schemas.microsoft.com/office/excel/2006/2",
];
var Mn = {
  o: "urn:schemas-microsoft-com:office:office",
  x: "urn:schemas-microsoft-com:office:excel",
  ss: "urn:schemas-microsoft-com:office:spreadsheet",
  dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
  mv: "http://macVmlSchemaUri",
  v: "urn:schemas-microsoft-com:vml",
  html: "http://www.w3.org/TR/REC-html40",
};
function On(e, t) {
  var n = 1 - (e[t + 7] >>> 7) * 2;
  var r = ((e[t + 7] & 127) << 4) + ((e[t + 6] >>> 4) & 15);
  var i = e[t + 6] & 15;
  for (var s = 5; s >= 0; --s) {
    i = i * 256 + e[t + s];
  }
  if (r == 2047) {
    if (i == 0) {
      return n * Infinity;
    } else {
      return NaN;
    }
  } else {
    if (r == 0) {
      r = -1022;
    } else {
      r -= 1023;
      i += Math.pow(2, 52);
    }
    return n * Math.pow(2, r - 52) * i;
  }
}
function Ln(e, t, n) {
  var r = (t < 0 || 1 / t == -Infinity ? 1 : 0) << 7;
  var i = 0;
  var s = 0;
  var a = r ? -t : t;
  if (isFinite(a)) {
    if (a == 0) {
      i = s = 0;
    } else {
      i = Math.floor(Math.log(a) / Math.LN2);
      s = a * Math.pow(2, 52 - i);
      if (i <= -1023 && (!isFinite(s) || s < Math.pow(2, 52))) {
        i = -1022;
      } else {
        s -= Math.pow(2, 52);
        i += 1023;
      }
    }
  } else {
    i = 2047;
    s = isNaN(t) ? 26985 : 0;
  }
  for (var o = 0; o <= 5; ++o, s /= 256) {
    e[n + o] = s & 255;
  }
  e[n + 6] = ((i & 15) << 4) | (s & 15);
  e[n + 7] = (i >> 4) | r;
}
function Rn(e) {
  var t = [];
  var n = 10240;
  for (var r = 0; r < e[0].length; ++r) {
    if (e[0][r]) {
      for (var i = 0, s = e[0][r].length; i < s; i += n) {
        t.push.apply(t, e[0][r].slice(i, i + n));
      }
    }
  }
  return t;
}
var Nn = C
  ? function (e) {
      if (e[0].length > 0 && Buffer.isBuffer(e[0][0])) {
        return Buffer.concat(
          e[0].map(function (e) {
            if (Buffer.isBuffer(e)) {
              return e;
            } else {
              return E(e);
            }
          }),
        );
      } else {
        return Rn(e);
      }
    }
  : Rn;
function qn(e, t, n) {
  var r = [];
  for (var i = t; i < n; i += 2) {
    r.push(String.fromCharCode(ir(e, i)));
  }
  return r.join("").replace(N, "");
}
var jn = C
  ? function (e, t, n) {
      if (Buffer.isBuffer(e)) {
        return e.toString("utf16le", t, n).replace(N, "");
      } else {
        return qn(e, t, n);
      }
    }
  : qn;
function Fn(e, t, n) {
  var r = [];
  for (var i = t; i < t + n; ++i) {
    r.push(("0" + e[i].toString(16)).slice(-2));
  }
  return r.join("");
}
var Un = C
  ? function (e, t, n) {
      if (Buffer.isBuffer(e)) {
        return e.toString("hex", t, t + n);
      } else {
        return Fn(e, t, n);
      }
    }
  : Fn;
function Bn(e, t, n) {
  var r = [];
  for (var i = t; i < n; i++) {
    r.push(String.fromCharCode(rr(e, i)));
  }
  return r.join("");
}
var $n = C
  ? function (e, t, n) {
      if (Buffer.isBuffer(e)) {
        return e.toString("utf8", t, n);
      } else {
        return Bn(e, t, n);
      }
    }
  : Bn;
function Vn(e, t) {
  var n = ar(e, t);
  if (n > 0) {
    return $n(e, t + 4, t + 4 + n - 1);
  } else {
    return "";
  }
}
var zn = Vn;
function Wn(e, t) {
  var n = ar(e, t);
  if (n > 0) {
    return $n(e, t + 4, t + 4 + n - 1);
  } else {
    return "";
  }
}
var Kn = Wn;
function Hn(e, t) {
  var n = ar(e, t) * 2;
  if (n > 0) {
    return $n(e, t + 4, t + 4 + n - 1);
  } else {
    return "";
  }
}
var Jn = Hn;
function Gn(e, t) {
  var n = ar(e, t);
  if (n > 0) {
    return jn(e, t + 4, t + 4 + n);
  } else {
    return "";
  }
}
var Xn = Gn;
function Yn(e, t) {
  var n = ar(e, t);
  if (n > 0) {
    return $n(e, t + 4, t + 4 + n);
  } else {
    return "";
  }
}
var Qn = Yn;
function Zn(e, t) {
  return On(e, t);
}
var er = Zn;
function tr(e) {
  return (
    Array.isArray(e) ||
    (typeof Uint8Array !== "undefined" && e instanceof Uint8Array)
  );
}
function nr() {
  jn = function (e, t, n) {
    return m.utils.decode(1200, e.slice(t, n)).replace(N, "");
  };
  $n = function (e, t, n) {
    return m.utils.decode(65001, e.slice(t, n));
  };
  zn = function (e, t) {
    var n = ar(e, t);
    if (n > 0) {
      return m.utils.decode(s, e.slice(t + 4, t + 4 + n - 1));
    } else {
      return "";
    }
  };
  Kn = function (e, t) {
    var n = ar(e, t);
    if (n > 0) {
      return m.utils.decode(i, e.slice(t + 4, t + 4 + n - 1));
    } else {
      return "";
    }
  };
  Jn = function (e, t) {
    var n = ar(e, t) * 2;
    if (n > 0) {
      return m.utils.decode(1200, e.slice(t + 4, t + 4 + n - 1));
    } else {
      return "";
    }
  };
  Xn = function (e, t) {
    var n = ar(e, t);
    if (n > 0) {
      return m.utils.decode(1200, e.slice(t + 4, t + 4 + n));
    } else {
      return "";
    }
  };
  Qn = function (e, t) {
    var n = ar(e, t);
    if (n > 0) {
      return m.utils.decode(65001, e.slice(t + 4, t + 4 + n));
    } else {
      return "";
    }
  };
}
if (C) {
  zn = function (e, t) {
    if (!Buffer.isBuffer(e)) {
      return Vn(e, t);
    }
    var n = e.readUInt32LE(t);
    if (n > 0) {
      return e.toString("utf8", t + 4, t + 4 + n - 1);
    } else {
      return "";
    }
  };
  Kn = function (e, t) {
    if (!Buffer.isBuffer(e)) {
      return Wn(e, t);
    }
    var n = e.readUInt32LE(t);
    if (n > 0) {
      return e.toString("utf8", t + 4, t + 4 + n - 1);
    } else {
      return "";
    }
  };
  Jn = function (e, t) {
    if (!Buffer.isBuffer(e)) {
      return Hn(e, t);
    }
    var n = e.readUInt32LE(t) * 2;
    return e.toString("utf16le", t + 4, t + 4 + n - 1);
  };
  Xn = function (e, t) {
    if (!Buffer.isBuffer(e)) {
      return Gn(e, t);
    }
    var n = e.readUInt32LE(t);
    return e.toString("utf16le", t + 4, t + 4 + n);
  };
  Qn = function (e, t) {
    if (!Buffer.isBuffer(e)) {
      return Yn(e, t);
    }
    var n = e.readUInt32LE(t);
    return e.toString("utf8", t + 4, t + 4 + n);
  };
  er = function (e, t) {
    if (Buffer.isBuffer(e)) {
      return e.readDoubleLE(t);
    } else {
      return Zn(e, t);
    }
  };
  tr = function (e) {
    return (
      Buffer.isBuffer(e) ||
      Array.isArray(e) ||
      (typeof Uint8Array !== "undefined" && e instanceof Uint8Array)
    );
  };
}
if (typeof m !== "undefined") {
  nr();
}
function rr(e, t) {
  return e[t];
}
function ir(e, t) {
  return e[t + 1] * 256 + e[t];
}
function sr(e, t) {
  var n = e[t + 1] * 256 + e[t];
  if (n < 32768) {
    return n;
  } else {
    return (65535 - n + 1) * -1;
  }
}
function ar(e, t) {
  return e[t + 3] * 16777216 + (e[t + 2] << 16) + (e[t + 1] << 8) + e[t];
}
function or(e, t) {
  return (e[t + 3] << 24) | (e[t + 2] << 16) | (e[t + 1] << 8) | e[t];
}
function lr(e, t) {
  return (e[t] << 24) | (e[t + 1] << 16) | (e[t + 2] << 8) | e[t + 3];
}
function cr(e, t) {
  var n;
  var r;
  var s;
  var a;
  var o;
  var l;
  var c = "";
  var u = [];
  switch (t) {
    case "dbcs":
      l = this.l;
      if (C && Buffer.isBuffer(this)) {
        c = this.slice(this.l, this.l + e * 2).toString("utf16le");
      } else {
        for (o = 0; o < e; ++o) {
          c += String.fromCharCode(ir(this, l));
          l += 2;
        }
      }
      e *= 2;
      break;
    case "utf8":
      c = $n(this, this.l, this.l + e);
      break;
    case "utf16le":
      e *= 2;
      c = jn(this, this.l, this.l + e);
      break;
    case "wstr":
      if (typeof m === "undefined") {
        return cr.call(this, e, "dbcs");
      }
      c = m.utils.decode(i, this.slice(this.l, this.l + e * 2));
      e *= 2;
      break;
    case "lpstr-ansi":
      c = zn(this, this.l);
      e = 4 + ar(this, this.l);
      break;
    case "lpstr-cp":
      c = Kn(this, this.l);
      e = 4 + ar(this, this.l);
      break;
    case "lpwstr":
      c = Jn(this, this.l);
      e = 4 + ar(this, this.l) * 2;
      break;
    case "lpp4":
      e = 4 + ar(this, this.l);
      c = Xn(this, this.l);
      if (e & 2) {
        e += 2;
      }
      break;
    case "8lpp4":
      e = 4 + ar(this, this.l);
      c = Qn(this, this.l);
      if (e & 3) {
        e += 4 - (e & 3);
      }
      break;
    case "cstr":
      e = 0;
      c = "";
      while ((s = rr(this, this.l + e++)) !== 0) {
        u.push(y(s));
      }
      c = u.join("");
      break;
    case "_wstr":
      e = 0;
      c = "";
      while ((s = ir(this, this.l + e)) !== 0) {
        u.push(y(s));
        e += 2;
      }
      e += 2;
      c = u.join("");
      break;
    case "dbcs-cont":
      c = "";
      l = this.l;
      o = 0;
      for (; o < e; ++o) {
        if (this.lens && this.lens.indexOf(l) !== -1) {
          s = rr(this, l);
          this.l = l + 1;
          a = cr.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont");
          return u.join("") + a;
        }
        u.push(y(ir(this, l)));
        l += 2;
      }
      c = u.join("");
      e *= 2;
      break;
    case "cpstr":
      if (typeof m !== "undefined") {
        c = m.utils.decode(i, this.slice(this.l, this.l + e));
        break;
      }
    case "sbcs-cont":
      c = "";
      l = this.l;
      o = 0;
      for (; o != e; ++o) {
        if (this.lens && this.lens.indexOf(l) !== -1) {
          s = rr(this, l);
          this.l = l + 1;
          a = cr.call(this, e - o, s ? "dbcs-cont" : "sbcs-cont");
          return u.join("") + a;
        }
        u.push(y(rr(this, l)));
        l += 1;
      }
      c = u.join("");
      break;
    default:
      switch (e) {
        case 1:
          n = rr(this, this.l);
          this.l++;
          return n;
        case 2:
          n = (t === "i" ? sr : ir)(this, this.l);
          this.l += 2;
          return n;
        case 4:
        case -4:
          if (t === "i" || (this[this.l + 3] & 128) === 0) {
            n = (e > 0 ? or : lr)(this, this.l);
            this.l += 4;
            return n;
          } else {
            r = ar(this, this.l);
            this.l += 4;
            return r;
          }
        case 8:
        case -8:
          if (t === "f") {
            r =
              e == 8
                ? er(this, this.l)
                : er(
                    [
                      this[this.l + 7],
                      this[this.l + 6],
                      this[this.l + 5],
                      this[this.l + 4],
                      this[this.l + 3],
                      this[this.l + 2],
                      this[this.l + 1],
                      this[this.l + 0],
                    ],
                    0,
                  );
            this.l += 8;
            return r;
          }
          e = 8;
        case 16:
          c = Un(this, this.l, e);
          break;
      }
  }
  this.l += e;
  return c;
}
function ur(e, t, n) {
  e[n] = t & 255;
  e[n + 1] = (t >>> 8) & 255;
  e[n + 2] = (t >>> 16) & 255;
  e[n + 3] = (t >>> 24) & 255;
}
function dr(e, t, n) {
  e[n] = t & 255;
  e[n + 1] = (t >> 8) & 255;
  e[n + 2] = (t >> 16) & 255;
  e[n + 3] = (t >> 24) & 255;
}
function pr(e, t, n) {
  e[n] = t & 255;
  e[n + 1] = (t >>> 8) & 255;
}
function hr(e, t, n) {
  var r = 0;
  var i = 0;
  if (n === "dbcs") {
    for (i = 0; i != t.length; ++i) {
      pr(this, t.charCodeAt(i), this.l + i * 2);
    }
    r = t.length * 2;
  } else if (n === "sbcs") {
    if (typeof m !== "undefined" && s == 874) {
      for (i = 0; i != t.length; ++i) {
        var a = m.utils.encode(s, t.charAt(i));
        this[this.l + i] = a[0];
      }
    } else {
      t = t.replace(/[^\x00-\x7F]/g, "_");
      i = 0;
      for (; i != t.length; ++i) {
        this[this.l + i] = t.charCodeAt(i) & 255;
      }
    }
    r = t.length;
  } else {
    if (n === "hex") {
      for (; i < e; ++i) {
        this[this.l++] = parseInt(t.slice(i * 2, i * 2 + 2), 16) || 0;
      }
      return this;
    }
    if (n === "utf16le") {
      var o = Math.min(this.l + e, this.length);
      for (i = 0; i < Math.min(t.length, e); ++i) {
        var l = t.charCodeAt(i);
        this[this.l++] = l & 255;
        this[this.l++] = l >> 8;
      }
      while (this.l < o) {
        this[this.l++] = 0;
      }
      return this;
    }
    switch (e) {
      case 1:
        r = 1;
        this[this.l] = t & 255;
        break;
      case 2:
        r = 2;
        this[this.l] = t & 255;
        t >>>= 8;
        this[this.l + 1] = t & 255;
        break;
      case 3:
        r = 3;
        this[this.l] = t & 255;
        t >>>= 8;
        this[this.l + 1] = t & 255;
        t >>>= 8;
        this[this.l + 2] = t & 255;
        break;
      case 4:
        r = 4;
        ur(this, t, this.l);
        break;
      case 8:
        r = 8;
        if (n === "f") {
          Ln(this, t, this.l);
          break;
        }
      case 16:
        break;
      case -4:
        r = 4;
        dr(this, t, this.l);
        break;
    }
  }
  this.l += r;
  return this;
}
function fr(e, t) {
  var n = Un(this, this.l, e.length >> 1);
  if (n !== e) {
    throw new Error(t + "Expected " + e + " saw " + n);
  }
  this.l += e.length >> 1;
}
function mr(e, t) {
  e.l = t;
  e.read_shift = cr;
  e.chk = fr;
  e.write_shift = hr;
}
function gr(e, t) {
  e.l += t;
}
function yr(e) {
  var t = I(e);
  mr(t, 0);
  return t;
}
function _r(e, t, n) {
  if (e) {
    var r;
    var i;
    var s;
    mr(e, e.l || 0);
    var a = e.length;
    var o = 0;
    var l = 0;
    while (e.l < a) {
      o = e.read_shift(1);
      if (o & 128) {
        o = (o & 127) + ((e.read_shift(1) & 127) << 7);
      }
      var c = my[o] || my[65535];
      r = e.read_shift(1);
      s = r & 127;
      i = 1;
      for (; i < 4 && r & 128; ++i) {
        s += ((r = e.read_shift(1)) & 127) << (i * 7);
      }
      l = e.l + s;
      var u = c.f && c.f(e, s, n);
      e.l = l;
      if (t(u, c, o)) {
        return;
      }
    }
  }
}
function wr() {
  var e = [];
  var t = C ? 256 : 2048;
  function n(e) {
    var t = yr(e);
    mr(t, 0);
    return t;
  }
  var r = n(t);
  function i() {
    if (r) {
      if (r.length > r.l) {
        r = r.slice(0, r.l);
        r.l = r.length;
      }
      if (r.length > 0) {
        e.push(r);
      }
      r = null;
    }
  }
  function s(e) {
    if (r && e < r.length - r.l) {
      return r;
    } else {
      i();
      return (r = n(Math.max(e + 1, t)));
    }
  }
  function a() {
    i();
    return L(e);
  }
  function o(e) {
    i();
    r = e;
    if (r.l == null) {
      r.l = r.length;
    }
    s(t);
  }
  return {
    next: s,
    push: o,
    end: a,
    _bufs: e,
  };
}
function br(e, t, n, r) {
  var i;
  var s = +t;
  if (!isNaN(s)) {
    r ||= my[s].p || (n || []).length || 0;
    i = 1 + (s >= 128 ? 1 : 0) + 1;
    if (r >= 128) {
      ++i;
    }
    if (r >= 16384) {
      ++i;
    }
    if (r >= 2097152) {
      ++i;
    }
    var a = e.next(i);
    if (s <= 127) {
      a.write_shift(1, s);
    } else {
      a.write_shift(1, 128 + (s & 127));
      a.write_shift(1, s >> 7);
    }
    for (var o = 0; o != 4; ++o) {
      if (!(r >= 128)) {
        a.write_shift(1, r);
        break;
      }
      a.write_shift(1, 128 + (r & 127));
      r >>= 7;
    }
    if (r > 0 && tr(n)) {
      e.push(n);
    }
  }
}
function vr(e, t, n) {
  var r = kt(e);
  if (t.s) {
    if (r.cRel) {
      r.c += t.s.c;
    }
    if (r.rRel) {
      r.r += t.s.r;
    }
  } else {
    if (r.cRel) {
      r.c += t.c;
    }
    if (r.rRel) {
      r.r += t.r;
    }
  }
  if (!n || n.biff < 12) {
    while (r.c >= 256) {
      r.c -= 256;
    }
    while (r.r >= 65536) {
      r.r -= 65536;
    }
  }
  return r;
}
function kr(e, t, n) {
  var r = kt(e);
  r.s = vr(r.s, t.s, n);
  r.e = vr(r.e, t.s, n);
  return r;
}
function Sr(e, t) {
  if (e.cRel && e.c < 0) {
    e = kt(e);
    while (e.c < 0) {
      e.c += t > 8 ? 16384 : 256;
    }
  }
  if (e.rRel && e.r < 0) {
    e = kt(e);
    while (e.r < 0) {
      e.r += t > 8 ? 1048576 : t > 5 ? 65536 : 16384;
    }
  }
  var n = Rr(e);
  if (!e.cRel && e.cRel != null) {
    n = Dr(n);
  }
  if (!e.rRel && e.rRel != null) {
    n = Ir(n);
  }
  return n;
}
function xr(e, t) {
  if (
    e.s.r != 0 ||
    e.s.rRel ||
    e.e.r != (t.biff >= 12 ? 1048575 : t.biff >= 8 ? 65536 : 16384) ||
    e.e.rRel
  ) {
    if (
      e.s.c != 0 ||
      e.s.cRel ||
      e.e.c != (t.biff >= 12 ? 16383 : 255) ||
      e.e.cRel
    ) {
      return Sr(e.s, t.biff) + ":" + Sr(e.e, t.biff);
    } else {
      return (
        (e.s.rRel ? "" : "$") +
        Er(e.s.r) +
        ":" +
        (e.e.rRel ? "" : "$") +
        Er(e.e.r)
      );
    }
  } else {
    return (
      (e.s.cRel ? "" : "$") +
      Pr(e.s.c) +
      ":" +
      (e.e.cRel ? "" : "$") +
      Pr(e.e.c)
    );
  }
}
function Cr(e) {
  return parseInt(Tr(e), 10) - 1;
}
function Er(e) {
  return "" + (e + 1);
}
function Ir(e) {
  return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Tr(e) {
  return e.replace(/\$(\d+)$/, "$1");
}
function Ar(e) {
  for (var t = Mr(e), n = 0, r = 0; r !== t.length; ++r) {
    n = n * 26 + t.charCodeAt(r) - 64;
  }
  return n - 1;
}
function Pr(e) {
  if (e < 0) {
    throw new Error("invalid column " + e);
  }
  var t = "";
  for (++e; e; e = Math.floor((e - 1) / 26)) {
    t = String.fromCharCode(((e - 1) % 26) + 65) + t;
  }
  return t;
}
function Dr(e) {
  return e.replace(/^([A-Z])/, "$$$1");
}
function Mr(e) {
  return e.replace(/^\$([A-Z])/, "$1");
}
function Or(e) {
  return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function Lr(e) {
  var t = 0;
  var n = 0;
  for (var r = 0; r < e.length; ++r) {
    var i = e.charCodeAt(r);
    if (i >= 48 && i <= 57) {
      t = t * 10 + (i - 48);
    } else if (i >= 65 && i <= 90) {
      n = n * 26 + (i - 64);
    }
  }
  return {
    c: n - 1,
    r: t - 1,
  };
}
function Rr(e) {
  for (var t = e.c + 1, n = ""; t; t = ((t - 1) / 26) | 0) {
    n = String.fromCharCode(((t - 1) % 26) + 65) + n;
  }
  return n + (e.r + 1);
}
function Nr(e) {
  var t = e.indexOf(":");
  if (t == -1) {
    return {
      s: Lr(e),
      e: Lr(e),
    };
  } else {
    return {
      s: Lr(e.slice(0, t)),
      e: Lr(e.slice(t + 1)),
    };
  }
}
function qr(e, t) {
  if (typeof t === "undefined" || typeof t === "number") {
    return qr(e.s, e.e);
  } else {
    if (typeof e !== "string") {
      e = Rr(e);
    }
    if (typeof t !== "string") {
      t = Rr(t);
    }
    if (e == t) {
      return e;
    } else {
      return e + ":" + t;
    }
  }
}
function jr(e) {
  var t = {
    s: {
      c: 0,
      r: 0,
    },
    e: {
      c: 0,
      r: 0,
    },
  };
  var n = 0;
  var r = 0;
  var i = 0;
  var s = e.length;
  for (n = 0; r < s; ++r) {
    if ((i = e.charCodeAt(r) - 64) < 1 || i > 26) {
      break;
    }
    n = n * 26 + i;
  }
  t.s.c = --n;
  n = 0;
  for (; r < s; ++r) {
    if ((i = e.charCodeAt(r) - 48) < 0 || i > 9) {
      break;
    }
    n = n * 10 + i;
  }
  t.s.r = --n;
  if (r === s || i != 10) {
    t.e.c = t.s.c;
    t.e.r = t.s.r;
    return t;
  }
  ++r;
  n = 0;
  for (; r != s; ++r) {
    if ((i = e.charCodeAt(r) - 64) < 1 || i > 26) {
      break;
    }
    n = n * 26 + i;
  }
  t.e.c = --n;
  n = 0;
  for (; r != s; ++r) {
    if ((i = e.charCodeAt(r) - 48) < 0 || i > 9) {
      break;
    }
    n = n * 10 + i;
  }
  t.e.r = --n;
  return t;
}
function Fr(e, t) {
  var n = e.t == "d" && t instanceof Date;
  if (e.z != null) {
    try {
      return (e.w = Ve(e.z, n ? dt(t) : t));
    } catch (r) {}
  }
  try {
    return (e.w = Ve((e.XF || {}).numFmtId || (n ? 14 : 0), n ? dt(t) : t));
  } catch (r) {
    return "" + t;
  }
}
function Ur(e, t, n) {
  if (e == null || e.t == null || e.t == "z") {
    return "";
  } else if (e.w !== undefined) {
    return e.w;
  } else {
    if (e.t == "d" && !e.z && n && n.dateNF) {
      e.z = n.dateNF;
    }
    if (e.t == "e") {
      return Ki[e.v] || e.v;
    } else {
      return Fr(e, t == undefined ? e.v : t);
    }
  }
}
function Br(e, t) {
  var n = t && t.sheet ? t.sheet : "Sheet1";
  var r = {
    [n]: e,
  };
  return {
    SheetNames: [n],
    Sheets: r,
  };
}
function $r(e, t, n) {
  var r = n || {};
  var i = e ? Array.isArray(e) : r.dense;
  if (b != null && i == null) {
    i = b;
  }
  var s = e || (i ? [] : {});
  var a = 0;
  var o = 0;
  if (s && r.origin != null) {
    if (typeof r.origin == "number") {
      a = r.origin;
    } else {
      var l = typeof r.origin == "string" ? Lr(r.origin) : r.origin;
      a = l.r;
      o = l.c;
    }
    s["!ref"] ||= "A1:A1";
  }
  var c = {
    s: {
      c: 10000000,
      r: 10000000,
    },
    e: {
      c: 0,
      r: 0,
    },
  };
  if (s["!ref"]) {
    var u = jr(s["!ref"]);
    c.s.c = u.s.c;
    c.s.r = u.s.r;
    c.e.c = Math.max(c.e.c, u.e.c);
    c.e.r = Math.max(c.e.r, u.e.r);
    if (a == -1) {
      c.e.r = a = u.e.r + 1;
    }
  }
  for (var d = 0; d != t.length; ++d) {
    if (t[d]) {
      if (!Array.isArray(t[d])) {
        throw new Error("aoa_to_sheet expects an array of arrays");
      }
      for (var p = 0; p != t[d].length; ++p) {
        if (typeof t[d][p] !== "undefined") {
          var h = {
            v: t[d][p],
          };
          var f = a + d;
          var m = o + p;
          if (c.s.r > f) {
            c.s.r = f;
          }
          if (c.s.c > m) {
            c.s.c = m;
          }
          if (c.e.r < f) {
            c.e.r = f;
          }
          if (c.e.c < m) {
            c.e.c = m;
          }
          if (
            !t[d][p] ||
            typeof t[d][p] !== "object" ||
            Array.isArray(t[d][p]) ||
            t[d][p] instanceof Date
          ) {
            if (Array.isArray(h.v)) {
              h.f = t[d][p][1];
              h.v = h.v[0];
            }
            if (h.v === null) {
              if (h.f) {
                h.t = "n";
              } else if (r.nullError) {
                h.t = "e";
                h.v = 0;
              } else {
                if (!r.sheetStubs) {
                  continue;
                }
                h.t = "z";
              }
            } else if (typeof h.v === "number") {
              h.t = "n";
            } else if (typeof h.v === "boolean") {
              h.t = "b";
            } else if (h.v instanceof Date) {
              h.z = r.dateNF || Y[14];
              if (r.cellDates) {
                h.t = "d";
                h.w = Ve(h.z, dt(h.v));
              } else {
                h.t = "n";
                h.v = dt(h.v);
                h.w = Ve(h.z, h.v);
              }
            } else {
              h.t = "s";
            }
          } else {
            h = t[d][p];
          }
          if (i) {
            s[f] ||= [];
            if (s[f][m] && s[f][m].z) {
              h.z = s[f][m].z;
            }
            s[f][m] = h;
          } else {
            var g = Rr({
              c: m,
              r: f,
            });
            if (s[g] && s[g].z) {
              h.z = s[g].z;
            }
            s[g] = h;
          }
        }
      }
    }
  }
  if (c.s.c < 10000000) {
    s["!ref"] = qr(c);
  }
  return s;
}
function Vr(e, t) {
  return $r(null, e, t);
}
function zr(e) {
  return e.read_shift(4, "i");
}
function Wr(e, t) {
  t ||= yr(4);
  t.write_shift(4, e);
  return t;
}
function Kr(e) {
  var t = e.read_shift(4);
  if (t === 0) {
    return "";
  } else {
    return e.read_shift(t, "dbcs");
  }
}
function Hr(e, t) {
  var n = false;
  if (t == null) {
    n = true;
    t = yr(4 + e.length * 2);
  }
  t.write_shift(4, e.length);
  if (e.length > 0) {
    t.write_shift(0, e, "dbcs");
  }
  if (n) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function Jr(e) {
  return {
    ich: e.read_shift(2),
    ifnt: e.read_shift(2),
  };
}
function Gr(e, t) {
  t ||= yr(4);
  t.write_shift(2, e.ich || 0);
  t.write_shift(2, e.ifnt || 0);
  return t;
}
function Xr(e, t) {
  var n = e.l;
  var r = e.read_shift(1);
  var i = Kr(e);
  var s = [];
  var a = {
    t: i,
    h: i,
  };
  if ((r & 1) !== 0) {
    for (var o = e.read_shift(4), l = 0; l != o; ++l) {
      s.push(Jr(e));
    }
    a.r = s;
  } else {
    a.r = [
      {
        ich: 0,
        ifnt: 0,
      },
    ];
  }
  e.l = n + t;
  return a;
}
function Yr(e, t) {
  var n = false;
  if (t == null) {
    n = true;
    t = yr(15 + e.t.length * 4);
  }
  t.write_shift(1, 0);
  Hr(e.t, t);
  if (n) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
var Qr = Xr;
function Zr(e, t) {
  var n = false;
  if (t == null) {
    n = true;
    t = yr(23 + e.t.length * 4);
  }
  t.write_shift(1, 1);
  Hr(e.t, t);
  t.write_shift(4, 1);
  Gr(
    {
      ich: 0,
      ifnt: 0,
    },
    t,
  );
  if (n) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function ei(e) {
  var t = e.read_shift(4);
  var n = e.read_shift(2);
  n += e.read_shift(1) << 16;
  e.l++;
  return {
    c: t,
    iStyleRef: n,
  };
}
function ti(e, t) {
  if (t == null) {
    t = yr(8);
  }
  t.write_shift(-4, e.c);
  t.write_shift(3, e.iStyleRef || e.s);
  t.write_shift(1, 0);
  return t;
}
function ni(e) {
  var t = e.read_shift(2);
  t += e.read_shift(1) << 16;
  e.l++;
  return {
    c: -1,
    iStyleRef: t,
  };
}
function ri(e, t) {
  if (t == null) {
    t = yr(4);
  }
  t.write_shift(3, e.iStyleRef || e.s);
  t.write_shift(1, 0);
  return t;
}
var ii = Kr;
var si = Hr;
function ai(e) {
  var t = e.read_shift(4);
  if (t === 0 || t === 4294967295) {
    return "";
  } else {
    return e.read_shift(t, "dbcs");
  }
}
function oi(e, t) {
  var n = false;
  if (t == null) {
    n = true;
    t = yr(127);
  }
  t.write_shift(4, e.length > 0 ? e.length : 4294967295);
  if (e.length > 0) {
    t.write_shift(0, e, "dbcs");
  }
  if (n) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
var li = Kr;
var ci = ai;
var ui = oi;
function di(e) {
  var t = e.slice(e.l, e.l + 4);
  var n = t[0] & 1;
  var r = t[0] & 2;
  e.l += 4;
  var i =
    r === 0 ? er([0, 0, 0, 0, t[0] & 252, t[1], t[2], t[3]], 0) : or(t, 0) >> 2;
  if (n) {
    return i / 100;
  } else {
    return i;
  }
}
function pi(e, t) {
  if (t == null) {
    t = yr(4);
  }
  var n = 0;
  var r = 0;
  var i = e * 100;
  if (e == (e | 0) && e >= -536870912 && e < 536870912) {
    r = 1;
  } else if (i == (i | 0) && i >= -536870912 && i < 536870912) {
    r = 1;
    n = 1;
  }
  if (!r) {
    throw new Error("unsupported RkNumber " + e);
  }
  t.write_shift(-4, ((n ? i : e) << 2) + (n + 2));
}
function hi(e) {
  var t = {
    s: {},
    e: {},
  };
  t.s.r = e.read_shift(4);
  t.e.r = e.read_shift(4);
  t.s.c = e.read_shift(4);
  t.e.c = e.read_shift(4);
  return t;
}
function fi(e, t) {
  t ||= yr(16);
  t.write_shift(4, e.s.r);
  t.write_shift(4, e.e.r);
  t.write_shift(4, e.s.c);
  t.write_shift(4, e.e.c);
  return t;
}
var mi = hi;
var gi = fi;
function yi(e) {
  if (e.length - e.l < 8) {
    throw "XLS Xnum Buffer underflow";
  }
  return e.read_shift(8, "f");
}
function _i(e, t) {
  return (t || yr(8)).write_shift(8, e, "f");
}
function wi(e) {
  var t = {};
  var n = e.read_shift(1);
  var r = n >>> 1;
  var i = e.read_shift(1);
  var s = e.read_shift(2, "i");
  var a = e.read_shift(1);
  var o = e.read_shift(1);
  var l = e.read_shift(1);
  e.l++;
  switch (r) {
    case 0:
      t.auto = 1;
      break;
    case 1:
      t.index = i;
      var c = Wi[i];
      if (c) {
        t.rgb = wc(c);
      }
      break;
    case 2:
      t.rgb = wc([a, o, l]);
      break;
    case 3:
      t.theme = i;
      break;
  }
  if (s != 0) {
    t.tint = s > 0 ? s / 32767 : s / 32768;
  }
  return t;
}
function bi(e, t) {
  t ||= yr(8);
  if (!e || e.auto) {
    t.write_shift(4, 0);
    t.write_shift(4, 0);
    return t;
  }
  if (e.index != null) {
    t.write_shift(1, 2);
    t.write_shift(1, e.index);
  } else if (e.theme != null) {
    t.write_shift(1, 6);
    t.write_shift(1, e.theme);
  } else {
    t.write_shift(1, 5);
    t.write_shift(1, 0);
  }
  var n = e.tint || 0;
  if (n > 0) {
    n *= 32767;
  } else if (n < 0) {
    n *= 32768;
  }
  t.write_shift(2, n);
  if (e.rgb && e.theme == null) {
    var r = e.rgb || "FFFFFF";
    if (typeof r == "number") {
      r = ("000000" + r.toString(16)).slice(-6);
    }
    t.write_shift(1, parseInt(r.slice(0, 2), 16));
    t.write_shift(1, parseInt(r.slice(2, 4), 16));
    t.write_shift(1, parseInt(r.slice(4, 6), 16));
    t.write_shift(1, 255);
  } else {
    t.write_shift(2, 0);
    t.write_shift(1, 0);
    t.write_shift(1, 0);
  }
  return t;
}
function vi(e) {
  var t = e.read_shift(1);
  e.l++;
  var n = {
    fBold: t & 1,
    fItalic: t & 2,
    fUnderline: t & 4,
    fStrikeout: t & 8,
    fOutline: t & 16,
    fShadow: t & 32,
    fCondense: t & 64,
    fExtend: t & 128,
  };
  return n;
}
function ki(e, t) {
  t ||= yr(2);
  var n =
    (e.italic ? 2 : 0) |
    (e.strike ? 8 : 0) |
    (e.outline ? 16 : 0) |
    (e.shadow ? 32 : 0) |
    (e.condense ? 64 : 0) |
    (e.extend ? 128 : 0);
  t.write_shift(1, n);
  t.write_shift(1, 0);
  return t;
}
function Si(e, t) {
  var n = {
    2: "BITMAP",
    3: "METAFILEPICT",
    8: "DIB",
    14: "ENHMETAFILE",
  };
  var r = e.read_shift(4);
  switch (r) {
    case 0:
      return "";
    case 4294967295:
    case 4294967294:
      return n[e.read_shift(4)] || "";
  }
  if (r > 400) {
    throw new Error("Unsupported Clipboard: " + r.toString(16));
  }
  e.l -= 4;
  return e.read_shift(0, t == 1 ? "lpstr" : "lpwstr");
}
function xi(e) {
  return Si(e, 1);
}
function Ci(e) {
  return Si(e, 2);
}
var Ei = 2;
var Ii = 3;
var Ti = 11;
var Ai = 12;
var Pi = 19;
var Di = 64;
var Mi = 65;
var Oi = 71;
var Li = 4108;
var Ri = 4126;
var Ni = 80;
var qi = 81;
var ji = [Ni, qi];
var Fi = {
  1: {
    n: "CodePage",
    t: Ei,
  },
  2: {
    n: "Category",
    t: Ni,
  },
  3: {
    n: "PresentationFormat",
    t: Ni,
  },
  4: {
    n: "ByteCount",
    t: Ii,
  },
  5: {
    n: "LineCount",
    t: Ii,
  },
  6: {
    n: "ParagraphCount",
    t: Ii,
  },
  7: {
    n: "SlideCount",
    t: Ii,
  },
  8: {
    n: "NoteCount",
    t: Ii,
  },
  9: {
    n: "HiddenCount",
    t: Ii,
  },
  10: {
    n: "MultimediaClipCount",
    t: Ii,
  },
  11: {
    n: "ScaleCrop",
    t: Ti,
  },
  12: {
    n: "HeadingPairs",
    t: Li,
  },
  13: {
    n: "TitlesOfParts",
    t: Ri,
  },
  14: {
    n: "Manager",
    t: Ni,
  },
  15: {
    n: "Company",
    t: Ni,
  },
  16: {
    n: "LinksUpToDate",
    t: Ti,
  },
  17: {
    n: "CharacterCount",
    t: Ii,
  },
  19: {
    n: "SharedDoc",
    t: Ti,
  },
  22: {
    n: "HyperlinksChanged",
    t: Ti,
  },
  23: {
    n: "AppVersion",
    t: Ii,
    p: "version",
  },
  24: {
    n: "DigSig",
    t: Mi,
  },
  26: {
    n: "ContentType",
    t: Ni,
  },
  27: {
    n: "ContentStatus",
    t: Ni,
  },
  28: {
    n: "Language",
    t: Ni,
  },
  29: {
    n: "Version",
    t: Ni,
  },
  255: {},
  2147483648: {
    n: "Locale",
    t: Pi,
  },
  2147483651: {
    n: "Behavior",
    t: Pi,
  },
  1919054434: {},
};
var Ui = {
  1: {
    n: "CodePage",
    t: Ei,
  },
  2: {
    n: "Title",
    t: Ni,
  },
  3: {
    n: "Subject",
    t: Ni,
  },
  4: {
    n: "Author",
    t: Ni,
  },
  5: {
    n: "Keywords",
    t: Ni,
  },
  6: {
    n: "Comments",
    t: Ni,
  },
  7: {
    n: "Template",
    t: Ni,
  },
  8: {
    n: "LastAuthor",
    t: Ni,
  },
  9: {
    n: "RevNumber",
    t: Ni,
  },
  10: {
    n: "EditTime",
    t: Di,
  },
  11: {
    n: "LastPrinted",
    t: Di,
  },
  12: {
    n: "CreatedDate",
    t: Di,
  },
  13: {
    n: "ModifiedDate",
    t: Di,
  },
  14: {
    n: "PageCount",
    t: Ii,
  },
  15: {
    n: "WordCount",
    t: Ii,
  },
  16: {
    n: "CharCount",
    t: Ii,
  },
  17: {
    n: "Thumbnail",
    t: Oi,
  },
  18: {
    n: "Application",
    t: Ni,
  },
  19: {
    n: "DocSecurity",
    t: Ii,
  },
  255: {},
  2147483648: {
    n: "Locale",
    t: Pi,
  },
  2147483651: {
    n: "Behavior",
    t: Pi,
  },
  1919054434: {},
};
var Bi = {
  1: "US",
  2: "CA",
  3: "",
  7: "RU",
  20: "EG",
  30: "GR",
  31: "NL",
  32: "BE",
  33: "FR",
  34: "ES",
  36: "HU",
  39: "IT",
  41: "CH",
  43: "AT",
  44: "GB",
  45: "DK",
  46: "SE",
  47: "NO",
  48: "PL",
  49: "DE",
  52: "MX",
  55: "BR",
  61: "AU",
  64: "NZ",
  66: "TH",
  81: "JP",
  82: "KR",
  84: "VN",
  86: "CN",
  90: "TR",
  105: "JS",
  213: "DZ",
  216: "MA",
  218: "LY",
  351: "PT",
  354: "IS",
  358: "FI",
  420: "CZ",
  886: "TW",
  961: "LB",
  962: "JO",
  963: "SY",
  964: "IQ",
  965: "KW",
  966: "SA",
  971: "AE",
  972: "IL",
  974: "QA",
  981: "IR",
  65535: "US",
};
var $i = [
  null,
  "solid",
  "mediumGray",
  "darkGray",
  "lightGray",
  "darkHorizontal",
  "darkVertical",
  "darkDown",
  "darkUp",
  "darkGrid",
  "darkTrellis",
  "lightHorizontal",
  "lightVertical",
  "lightDown",
  "lightUp",
  "lightGrid",
  "lightTrellis",
  "gray125",
  "gray0625",
];
function Vi(e) {
  return e.map(function (e) {
    return [(e >> 16) & 255, (e >> 8) & 255, e & 255];
  });
}
var zi = Vi([
  0, 16777215, 16711680, 65280, 255, 16776960, 16711935, 65535, 0, 16777215,
  16711680, 65280, 255, 16776960, 16711935, 65535, 8388608, 32768, 128, 8421376,
  8388736, 32896, 12632256, 8421504, 10066431, 10040166, 16777164, 13434879,
  6684774, 16744576, 26316, 13421823, 128, 16711935, 16776960, 65535, 8388736,
  8388608, 32896, 255, 52479, 13434879, 13434828, 16777113, 10079487, 16751052,
  13408767, 16764057, 3368703, 3394764, 10079232, 16763904, 16750848, 16737792,
  6710937, 9868950, 13158, 3381606, 13056, 3355392, 10040064, 10040166, 3355545,
  3355443, 16777215, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
]);
var Wi = kt(zi);
var Ki = {
  0: "#NULL!",
  7: "#DIV/0!",
  15: "#VALUE!",
  23: "#REF!",
  29: "#NAME?",
  36: "#NUM!",
  42: "#N/A",
  43: "#GETTING_DATA",
  255: "#WTF?",
};
var Hi = {
  "#NULL!": 0,
  "#DIV/0!": 7,
  "#VALUE!": 15,
  "#REF!": 23,
  "#NAME?": 29,
  "#NUM!": 36,
  "#N/A": 42,
  "#GETTING_DATA": 43,
  "#WTF?": 255,
};
var Ji = {
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml":
    "workbooks",
  "application/vnd.ms-excel.sheet.macroEnabled.main+xml": "workbooks",
  "application/vnd.ms-excel.sheet.binary.macroEnabled.main": "workbooks",
  "application/vnd.ms-excel.addin.macroEnabled.main+xml": "workbooks",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml":
    "workbooks",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml":
    "sheets",
  "application/vnd.ms-excel.worksheet": "sheets",
  "application/vnd.ms-excel.binIndexWs": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml":
    "charts",
  "application/vnd.ms-excel.chartsheet": "charts",
  "application/vnd.ms-excel.macrosheet+xml": "macros",
  "application/vnd.ms-excel.macrosheet": "macros",
  "application/vnd.ms-excel.intlmacrosheet": "TODO",
  "application/vnd.ms-excel.binIndexMs": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml":
    "dialogs",
  "application/vnd.ms-excel.dialogsheet": "dialogs",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml":
    "strs",
  "application/vnd.ms-excel.sharedStrings": "strs",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml":
    "styles",
  "application/vnd.ms-excel.styles": "styles",
  "application/vnd.openxmlformats-package.core-properties+xml": "coreprops",
  "application/vnd.openxmlformats-officedocument.custom-properties+xml":
    "custprops",
  "application/vnd.openxmlformats-officedocument.extended-properties+xml":
    "extprops",
  "application/vnd.openxmlformats-officedocument.customXmlProperties+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty":
    "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml":
    "comments",
  "application/vnd.ms-excel.comments": "comments",
  "application/vnd.ms-excel.threadedcomments+xml": "threadedcomments",
  "application/vnd.ms-excel.person+xml": "people",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml":
    "metadata",
  "application/vnd.ms-excel.sheetMetadata": "metadata",
  "application/vnd.ms-excel.pivotTable": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": "TODO",
  "application/vnd.ms-office.chartcolorstyle+xml": "TODO",
  "application/vnd.ms-office.chartstyle+xml": "TODO",
  "application/vnd.ms-office.chartex+xml": "TODO",
  "application/vnd.ms-excel.calcChain": "calcchains",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml":
    "calcchains",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings":
    "TODO",
  "application/vnd.ms-office.activeX": "TODO",
  "application/vnd.ms-office.activeX+xml": "TODO",
  "application/vnd.ms-excel.attachedToolbars": "TODO",
  "application/vnd.ms-excel.connections": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml":
    "TODO",
  "application/vnd.ms-excel.externalLink": "links",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml":
    "links",
  "application/vnd.ms-excel.pivotCacheDefinition": "TODO",
  "application/vnd.ms-excel.pivotCacheRecords": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml":
    "TODO",
  "application/vnd.ms-excel.queryTable": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml":
    "TODO",
  "application/vnd.ms-excel.userNames": "TODO",
  "application/vnd.ms-excel.revisionHeaders": "TODO",
  "application/vnd.ms-excel.revisionLog": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml":
    "TODO",
  "application/vnd.ms-excel.tableSingleCells": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml":
    "TODO",
  "application/vnd.ms-excel.slicer": "TODO",
  "application/vnd.ms-excel.slicerCache": "TODO",
  "application/vnd.ms-excel.slicer+xml": "TODO",
  "application/vnd.ms-excel.slicerCache+xml": "TODO",
  "application/vnd.ms-excel.wsSortMap": "TODO",
  "application/vnd.ms-excel.table": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.theme+xml": "themes",
  "application/vnd.openxmlformats-officedocument.themeOverride+xml": "TODO",
  "application/vnd.ms-excel.Timeline+xml": "TODO",
  "application/vnd.ms-excel.TimelineCache+xml": "TODO",
  "application/vnd.ms-office.vbaProject": "vba",
  "application/vnd.ms-office.vbaProjectSignature": "TODO",
  "application/vnd.ms-office.volatileDependencies": "TODO",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml":
    "TODO",
  "application/vnd.ms-excel.controlproperties+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.model+data": "TODO",
  "application/vnd.ms-excel.Survey+xml": "TODO",
  "application/vnd.openxmlformats-officedocument.drawing+xml": "drawings",
  "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml":
    "TODO",
  "application/vnd.openxmlformats-officedocument.vmlDrawing": "TODO",
  "application/vnd.openxmlformats-package.relationships+xml": "rels",
  "application/vnd.openxmlformats-officedocument.oleObject": "TODO",
  "image/png": "TODO",
  sheet: "js",
};
var Gi = {
  workbooks: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml",
    xlsm: "application/vnd.ms-excel.sheet.macroEnabled.main+xml",
    xlsb: "application/vnd.ms-excel.sheet.binary.macroEnabled.main",
    xlam: "application/vnd.ms-excel.addin.macroEnabled.main+xml",
    xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml",
  },
  strs: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml",
    xlsb: "application/vnd.ms-excel.sharedStrings",
  },
  comments: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
    xlsb: "application/vnd.ms-excel.comments",
  },
  sheets: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
    xlsb: "application/vnd.ms-excel.worksheet",
  },
  charts: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml",
    xlsb: "application/vnd.ms-excel.chartsheet",
  },
  dialogs: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml",
    xlsb: "application/vnd.ms-excel.dialogsheet",
  },
  macros: {
    xlsx: "application/vnd.ms-excel.macrosheet+xml",
    xlsb: "application/vnd.ms-excel.macrosheet",
  },
  metadata: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml",
    xlsb: "application/vnd.ms-excel.sheetMetadata",
  },
  styles: {
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml",
    xlsb: "application/vnd.ms-excel.styles",
  },
};
function Xi() {
  return {
    workbooks: [],
    sheets: [],
    charts: [],
    dialogs: [],
    macros: [],
    rels: [],
    strs: [],
    comments: [],
    threadedcomments: [],
    links: [],
    coreprops: [],
    extprops: [],
    custprops: [],
    themes: [],
    styles: [],
    calcchains: [],
    vba: [],
    drawings: [],
    metadata: [],
    people: [],
    TODO: [],
    xmlns: "",
  };
}
function Yi(e) {
  var t = Xi();
  if (!e || !e.match) {
    return t;
  }
  var n = {};
  (e.match(Wt) || []).forEach(function (e) {
    var r = Jt(e);
    switch (r[0].replace(Kt, "<")) {
      case "<?xml":
        break;
      case "<Types":
        t.xmlns = r["xmlns" + (r[0].match(/<(\w+):/) || ["", ""])[1]];
        break;
      case "<Default":
        n[r.Extension] = r.ContentType;
        break;
      case "<Override":
        if (t[Ji[r.ContentType]] !== undefined) {
          t[Ji[r.ContentType]].push(r.PartName);
        }
        break;
    }
  });
  if (t.xmlns !== Pn.CT) {
    throw new Error("Unknown Namespace: " + t.xmlns);
  }
  t.calcchain = t.calcchains.length > 0 ? t.calcchains[0] : "";
  t.sst = t.strs.length > 0 ? t.strs[0] : "";
  t.style = t.styles.length > 0 ? t.styles[0] : "";
  t.defaults = n;
  delete t.calcchains;
  return t;
}
function Qi(e, t) {
  var n;
  var r = ct(Ji);
  var i = [];
  i[i.length] = Bt;
  i[i.length] = Cn("Types", null, {
    xmlns: Pn.CT,
    "xmlns:xsd": Pn.xsd,
    "xmlns:xsi": Pn.xsi,
  });
  i = i.concat(
    [
      ["xml", "application/xml"],
      ["bin", "application/vnd.ms-excel.sheet.binary.macroEnabled.main"],
      ["vml", "application/vnd.openxmlformats-officedocument.vmlDrawing"],
      ["data", "application/vnd.openxmlformats-officedocument.model+data"],
      ["bmp", "image/bmp"],
      ["png", "image/png"],
      ["gif", "image/gif"],
      ["emf", "image/x-emf"],
      ["wmf", "image/x-wmf"],
      ["jpg", "image/jpeg"],
      ["jpeg", "image/jpeg"],
      ["tif", "image/tiff"],
      ["tiff", "image/tiff"],
      ["pdf", "application/pdf"],
      ["rels", "application/vnd.openxmlformats-package.relationships+xml"],
    ].map(function (e) {
      return Cn("Default", null, {
        Extension: e[0],
        ContentType: e[1],
      });
    }),
  );
  function s(r) {
    if (e[r] && e[r].length > 0) {
      n = e[r][0];
      i[i.length] = Cn("Override", null, {
        PartName: (n[0] == "/" ? "" : "/") + n,
        ContentType: Gi[r][t.bookType] || Gi[r].xlsx,
      });
    }
  }
  function a(n) {
    (e[n] || []).forEach(function (e) {
      i[i.length] = Cn("Override", null, {
        PartName: (e[0] == "/" ? "" : "/") + e,
        ContentType: Gi[n][t.bookType] || Gi[n].xlsx,
      });
    });
  }
  function o(t) {
    (e[t] || []).forEach(function (e) {
      i[i.length] = Cn("Override", null, {
        PartName: (e[0] == "/" ? "" : "/") + e,
        ContentType: r[t][0],
      });
    });
  }
  s("workbooks");
  a("sheets");
  a("charts");
  o("themes");
  ["strs", "styles"].forEach(s);
  ["coreprops", "extprops", "custprops"].forEach(o);
  o("vba");
  o("comments");
  o("threadedcomments");
  o("drawings");
  a("metadata");
  o("people");
  if (i.length > 2) {
    i[i.length] = "</Types>";
    i[1] = i[1].replace("/>", ">");
  }
  return i.join("");
}
var Zi = {
  WB: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
  SHEET:
    "http://sheetjs.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
  HLINK:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
  VML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
  XPATH:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",
  XMISS:
    "http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",
  XLINK:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLink",
  CXML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml",
  CXMLP:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps",
  CMNT: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
  CORE_PROPS:
    "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
  EXT_PROPS:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
  CUST_PROPS:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
  SST: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
  STY: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
  THEME:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
  CHART:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart",
  CHARTEX: "http://schemas.microsoft.com/office/2014/relationships/chartEx",
  CS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet",
  WS: [
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet",
    "http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet",
  ],
  DS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/dialogsheet",
  MS: "http://schemas.microsoft.com/office/2006/relationships/xlMacrosheet",
  IMG: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
  DRAW: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
  XLMETA:
    "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",
  TCMNT:
    "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",
  PEOPLE: "http://schemas.microsoft.com/office/2017/10/relationships/person",
  VBA: "http://schemas.microsoft.com/office/2006/relationships/vbaProject",
};
function es(e) {
  var t = e.lastIndexOf("/");
  return e.slice(0, t + 1) + "_rels/" + e.slice(t + 1) + ".rels";
}
function ts(e, t) {
  var n = {
    "!id": {},
  };
  if (!e) {
    return n;
  }
  if (t.charAt(0) !== "/") {
    t = "/" + t;
  }
  var r = {};
  (e.match(Wt) || []).forEach(function (e) {
    var i = Jt(e);
    if (i[0] === "<Relationship") {
      var s = {
        Type: i.Type,
        Target: i.Target,
        Id: i.Id,
      };
      if (i.TargetMode) {
        s.TargetMode = i.TargetMode;
      }
      var a = i.TargetMode === "External" ? i.Target : Ut(i.Target, t);
      n[a] = s;
      r[i.Id] = s;
    }
  });
  n["!id"] = r;
  return n;
}
function ns(e) {
  var t = [
    Bt,
    Cn("Relationships", null, {
      xmlns: Pn.RELS,
    }),
  ];
  st(e["!id"]).forEach(function (n) {
    t[t.length] = Cn("Relationship", null, e["!id"][n]);
  });
  if (t.length > 2) {
    t[t.length] = "</Relationships>";
    t[1] = t[1].replace("/>", ">");
  }
  return t.join("");
}
function rs(e, t, n, r, i, s) {
  i ||= {};
  e["!id"] ||= {};
  e["!idx"] ||= 1;
  if (t < 0) {
    for (t = e["!idx"]; e["!id"]["rId" + t]; ++t);
  }
  e["!idx"] = t + 1;
  i.Id = "rId" + t;
  i.Type = r;
  i.Target = n;
  if (s) {
    i.TargetMode = s;
  } else if ([Zi.HLINK, Zi.XPATH, Zi.XMISS].indexOf(i.Type) > -1) {
    i.TargetMode = "External";
  }
  if (e["!id"][i.Id]) {
    throw new Error("Cannot rewrite rId " + t);
  }
  e["!id"][i.Id] = i;
  e[("/" + i.Target).replace("//", "/")] = i;
  return t;
}
var is = "application/vnd.oasis.opendocument.spreadsheet";
function ss(e, t) {
  var n;
  var r;
  var i = Tn(e);
  while ((n = An.exec(i))) {
    switch (n[3]) {
      case "manifest":
        break;
      case "file-entry":
        r = Jt(n[0], false);
        if (r.path == "/" && r.type !== is) {
          throw new Error("This OpenDocument is not a spreadsheet");
        }
        break;
      case "encryption-data":
      case "algorithm":
      case "start-key-generation":
      case "key-derivation":
        throw new Error("Unsupported ODS Encryption");
      default:
        if (t && t.WTF) {
          throw n;
        }
    }
  }
}
function as(e) {
  var t = [Bt];
  t.push(
    '<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2">\n',
  );
  t.push(
    '  <manifest:file-entry manifest:full-path="/" manifest:version="1.2" manifest:media-type="application/vnd.oasis.opendocument.spreadsheet"/>\n',
  );
  for (var n = 0; n < e.length; ++n) {
    t.push(
      '  <manifest:file-entry manifest:full-path="' +
        e[n][0] +
        '" manifest:media-type="' +
        e[n][1] +
        '"/>\n',
    );
  }
  t.push("</manifest:manifest>");
  return t.join("");
}
function os(e, t, n) {
  return [
    '  <rdf:Description rdf:about="' + e + '">\n',
    '    <rdf:type rdf:resource="http://docs.oasis-open.org/ns/office/1.2/meta/' +
      (n || "odf") +
      "#" +
      t +
      '"/>\n',
    "  </rdf:Description>\n",
  ].join("");
}
function ls(e, t) {
  return [
    '  <rdf:Description rdf:about="' + e + '">\n',
    '    <ns0:hasPart xmlns:ns0="http://docs.oasis-open.org/ns/office/1.2/meta/pkg#" rdf:resource="' +
      t +
      '"/>\n',
    "  </rdf:Description>\n",
  ].join("");
}
function cs(e) {
  var t = [Bt];
  t.push('<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n');
  for (var n = 0; n != e.length; ++n) {
    t.push(os(e[n][0], e[n][1]));
    t.push(ls("", e[n][0]));
  }
  t.push(os("", "Document", "pkg"));
  t.push("</rdf:RDF>");
  return t.join("");
}
function us() {
  return (
    '<office:document-meta xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:meta="urn:oasis:names:tc:opendocument:xmlns:meta:1.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.2"><office:meta><meta:generator>SheetJS ' +
    r.version +
    "</meta:generator></office:meta></office:document-meta>"
  );
}
var ds = [
  ["cp:category", "Category"],
  ["cp:contentStatus", "ContentStatus"],
  ["cp:keywords", "Keywords"],
  ["cp:lastModifiedBy", "LastAuthor"],
  ["cp:lastPrinted", "LastPrinted"],
  ["cp:revision", "RevNumber"],
  ["cp:version", "Version"],
  ["dc:creator", "Author"],
  ["dc:description", "Comments"],
  ["dc:identifier", "Identifier"],
  ["dc:language", "Language"],
  ["dc:subject", "Subject"],
  ["dc:title", "Title"],
  ["dcterms:created", "CreatedDate", "date"],
  ["dcterms:modified", "ModifiedDate", "date"],
];
var ps = (function () {
  var e = new Array(ds.length);
  for (var t = 0; t < ds.length; ++t) {
    var n = ds[t];
    var r =
      "(?:" +
      n[0].slice(0, n[0].indexOf(":")) +
      ":)" +
      n[0].slice(n[0].indexOf(":") + 1);
    e[t] = new RegExp("<" + r + "[^>]*>([\\s\\S]*?)</" + r + ">");
  }
  return e;
})();
function hs(e) {
  var t = {};
  e = fn(e);
  for (var n = 0; n < ds.length; ++n) {
    var r = ds[n];
    var i = e.match(ps[n]);
    if (i != null && i.length > 0) {
      t[r[1]] = Qt(i[1]);
    }
    if (r[2] === "date" && t[r[1]]) {
      t[r[1]] = bt(t[r[1]]);
    }
  }
  return t;
}
function fs(e, t, n, r, i) {
  if (i[e] == null && t != null && t !== "") {
    i[e] = t;
    t = tn(t);
    r[r.length] = n ? Cn(e, t, n) : Sn(e, t);
  }
}
function ms(e, t) {
  var n = t || {};
  var r = [
    Bt,
    Cn("cp:coreProperties", null, {
      "xmlns:cp": Pn.CORE_PROPS,
      "xmlns:dc": Pn.dc,
      "xmlns:dcterms": Pn.dcterms,
      "xmlns:dcmitype": Pn.dcmitype,
      "xmlns:xsi": Pn.xsi,
    }),
  ];
  var i = {};
  if (!e && !n.Props) {
    return r.join("");
  }
  if (e) {
    if (e.CreatedDate != null) {
      fs(
        "dcterms:created",
        typeof e.CreatedDate === "string"
          ? e.CreatedDate
          : En(e.CreatedDate, n.WTF),
        {
          "xsi:type": "dcterms:W3CDTF",
        },
        r,
        i,
      );
    }
    if (e.ModifiedDate != null) {
      fs(
        "dcterms:modified",
        typeof e.ModifiedDate === "string"
          ? e.ModifiedDate
          : En(e.ModifiedDate, n.WTF),
        {
          "xsi:type": "dcterms:W3CDTF",
        },
        r,
        i,
      );
    }
  }
  for (var s = 0; s != ds.length; ++s) {
    var a = ds[s];
    var o =
      n.Props && n.Props[a[1]] != null ? n.Props[a[1]] : e ? e[a[1]] : null;
    if (o === true) {
      o = "1";
    } else if (o === false) {
      o = "0";
    } else if (typeof o == "number") {
      o = String(o);
    }
    if (o != null) {
      fs(a[0], o, null, r, i);
    }
  }
  if (r.length > 2) {
    r[r.length] = "</cp:coreProperties>";
    r[1] = r[1].replace("/>", ">");
  }
  return r.join("");
}
var gs = [
  ["Application", "Application", "string"],
  ["AppVersion", "AppVersion", "string"],
  ["Company", "Company", "string"],
  ["DocSecurity", "DocSecurity", "string"],
  ["Manager", "Manager", "string"],
  ["HyperlinksChanged", "HyperlinksChanged", "bool"],
  ["SharedDoc", "SharedDoc", "bool"],
  ["LinksUpToDate", "LinksUpToDate", "bool"],
  ["ScaleCrop", "ScaleCrop", "bool"],
  ["HeadingPairs", "HeadingPairs", "raw"],
  ["TitlesOfParts", "TitlesOfParts", "raw"],
];
var ys = [
  "Worksheets",
  "SheetNames",
  "NamedRanges",
  "DefinedNames",
  "Chartsheets",
  "ChartNames",
];
function _s(e, t, n, r) {
  var i = [];
  if (typeof e == "string") {
    i = vn(e, r);
  } else {
    for (var s = 0; s < e.length; ++s) {
      i = i.concat(
        e[s].map(function (e) {
          return {
            v: e,
          };
        }),
      );
    }
  }
  var a =
    typeof t == "string"
      ? vn(t, r).map(function (e) {
          return e.v;
        })
      : t;
  var o = 0;
  var l = 0;
  if (a.length > 0) {
    for (var c = 0; c !== i.length; c += 2) {
      l = +i[c + 1].v;
      switch (i[c].v) {
        case "Worksheets":
        case "工作表":
        case "Листы":
        case "أوراق العمل":
        case "ワークシート":
        case "גליונות עבודה":
        case "Arbeitsblätter":
        case "Çalışma Sayfaları":
        case "Feuilles de calcul":
        case "Fogli di lavoro":
        case "Folhas de cálculo":
        case "Planilhas":
        case "Regneark":
        case "Hojas de cálculo":
        case "Werkbladen":
          n.Worksheets = l;
          n.SheetNames = a.slice(o, o + l);
          break;
        case "Named Ranges":
        case "Rangos con nombre":
        case "名前付き一覧":
        case "Benannte Bereiche":
        case "Navngivne områder":
          n.NamedRanges = l;
          n.DefinedNames = a.slice(o, o + l);
          break;
        case "Charts":
        case "Diagramme":
          n.Chartsheets = l;
          n.ChartNames = a.slice(o, o + l);
          break;
      }
      o += l;
    }
  }
}
function ws(e, t, n) {
  var r = {};
  t ||= {};
  e = fn(e);
  gs.forEach(function (n) {
    var i = (e.match(gn(n[0])) || [])[1];
    switch (n[2]) {
      case "string":
        if (i) {
          t[n[1]] = Qt(i);
        }
        break;
      case "bool":
        t[n[1]] = i === "true";
        break;
      case "raw":
        var s = e.match(
          new RegExp("<" + n[0] + "[^>]*>([\\s\\S]*?)</" + n[0] + ">"),
        );
        if (s && s.length > 0) {
          r[n[1]] = s[1];
        }
        break;
    }
  });
  if (r.HeadingPairs && r.TitlesOfParts) {
    _s(r.HeadingPairs, r.TitlesOfParts, t, n);
  }
  return t;
}
function bs(e) {
  var t = [];
  var n = Cn;
  e ||= {};
  e.Application = "SheetJS";
  t[t.length] = Bt;
  t[t.length] = Cn("Properties", null, {
    xmlns: Pn.EXT_PROPS,
    "xmlns:vt": Pn.vt,
  });
  gs.forEach(function (r) {
    if (e[r[1]] !== undefined) {
      var i;
      switch (r[2]) {
        case "string":
          i = tn(String(e[r[1]]));
          break;
        case "bool":
          i = e[r[1]] ? "true" : "false";
          break;
      }
      if (i !== undefined) {
        t[t.length] = n(r[0], i);
      }
    }
  });
  t[t.length] = n(
    "HeadingPairs",
    n(
      "vt:vector",
      n("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") +
        n("vt:variant", n("vt:i4", String(e.Worksheets))),
      {
        size: 2,
        baseType: "variant",
      },
    ),
  );
  t[t.length] = n(
    "TitlesOfParts",
    n(
      "vt:vector",
      e.SheetNames.map(function (e) {
        return "<vt:lpstr>" + tn(e) + "</vt:lpstr>";
      }).join(""),
      {
        size: e.Worksheets,
        baseType: "lpstr",
      },
    ),
  );
  if (t.length > 2) {
    t[t.length] = "</Properties>";
    t[1] = t[1].replace("/>", ">");
  }
  return t.join("");
}
var vs = /<[^>]+>[^<]*/g;
function ks(e, t) {
  var n = {};
  var r = "";
  var i = e.match(vs);
  if (i) {
    for (var s = 0; s != i.length; ++s) {
      var a = i[s];
      var o = Jt(a);
      switch (o[0]) {
        case "<?xml":
          break;
        case "<Properties":
          break;
        case "<property":
          r = Qt(o.name);
          break;
        case "</property>":
          r = null;
          break;
        default:
          if (a.indexOf("<vt:") === 0) {
            var l = a.split(">");
            var c = l[0].slice(4);
            var u = l[1];
            switch (c) {
              case "lpstr":
              case "bstr":
              case "lpwstr":
                n[r] = Qt(u);
                break;
              case "bool":
                n[r] = cn(u);
                break;
              case "i1":
              case "i2":
              case "i4":
              case "i8":
              case "int":
              case "uint":
                n[r] = parseInt(u, 10);
                break;
              case "r4":
              case "r8":
              case "decimal":
                n[r] = parseFloat(u);
                break;
              case "filetime":
              case "date":
                n[r] = bt(u);
                break;
              case "cy":
              case "error":
                n[r] = Qt(u);
                break;
              default:
                if (c.slice(-1) == "/") {
                  break;
                }
                if (t.WTF && typeof console !== "undefined") {
                  console.warn("Unexpected", a, c, l);
                }
            }
          } else if (a.slice(0, 2) === "</");
          else if (t.WTF) {
            throw new Error(a);
          }
      }
    }
  }
  return n;
}
function Ss(e) {
  var t = [
    Bt,
    Cn("Properties", null, {
      xmlns: Pn.CUST_PROPS,
      "xmlns:vt": Pn.vt,
    }),
  ];
  if (!e) {
    return t.join("");
  }
  var n = 1;
  st(e).forEach(function (r) {
    ++n;
    t[t.length] = Cn("property", In(e[r], true), {
      fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: n,
      name: tn(r),
    });
  });
  if (t.length > 2) {
    t[t.length] = "</Properties>";
    t[1] = t[1].replace("/>", ">");
  }
  return t.join("");
}
var xs;
var Cs = {
  Title: "Title",
  Subject: "Subject",
  Author: "Author",
  Keywords: "Keywords",
  Comments: "Description",
  LastAuthor: "LastAuthor",
  RevNumber: "Revision",
  Application: "AppName",
  LastPrinted: "LastPrinted",
  CreatedDate: "Created",
  ModifiedDate: "LastSaved",
  Category: "Category",
  Manager: "Manager",
  Company: "Company",
  AppVersion: "Version",
  ContentStatus: "ContentStatus",
  Identifier: "Identifier",
  Language: "Language",
};
function Es(e, t, n) {
  xs ||= ot(Cs);
  t = xs[t] || t;
  e[t] = n;
}
function Is(e, t) {
  var n = [];
  st(Cs)
    .map(function (e) {
      for (var t = 0; t < ds.length; ++t) {
        if (ds[t][1] == e) {
          return ds[t];
        }
      }
      for (t = 0; t < gs.length; ++t) {
        if (gs[t][1] == e) {
          return gs[t];
        }
      }
      throw e;
    })
    .forEach(function (r) {
      if (e[r[1]] != null) {
        var i = t && t.Props && t.Props[r[1]] != null ? t.Props[r[1]] : e[r[1]];
        switch (r[2]) {
          case "date":
            i = new Date(i).toISOString().replace(/\.\d*Z/, "Z");
            break;
        }
        if (typeof i == "number") {
          i = String(i);
        } else if (i === true || i === false) {
          i = i ? "1" : "0";
        } else if (i instanceof Date) {
          i = new Date(i).toISOString().replace(/\.\d*Z/, "");
        }
        n.push(Sn(Cs[r[1]] || r[1], i));
      }
    });
  return Cn("DocumentProperties", n.join(""), {
    xmlns: Mn.o,
  });
}
function Ts(e, t) {
  var n = ["Worksheets", "SheetNames"];
  var r = "CustomDocumentProperties";
  var i = [];
  if (e) {
    st(e).forEach(function (t) {
      if (Object.prototype.hasOwnProperty.call(e, t)) {
        for (var r = 0; r < ds.length; ++r) {
          if (t == ds[r][1]) {
            return;
          }
        }
        for (r = 0; r < gs.length; ++r) {
          if (t == gs[r][1]) {
            return;
          }
        }
        for (r = 0; r < n.length; ++r) {
          if (t == n[r]) {
            return;
          }
        }
        var s = e[t];
        var a = "string";
        if (typeof s == "number") {
          a = "float";
          s = String(s);
        } else if (s === true || s === false) {
          a = "boolean";
          s = s ? "1" : "0";
        } else {
          s = String(s);
        }
        i.push(
          Cn(nn(t), s, {
            "dt:dt": a,
          }),
        );
      }
    });
  }
  if (t) {
    st(t).forEach(function (n) {
      if (
        Object.prototype.hasOwnProperty.call(t, n) &&
        (!e || !Object.prototype.hasOwnProperty.call(e, n))
      ) {
        var r = t[n];
        var s = "string";
        if (typeof r == "number") {
          s = "float";
          r = String(r);
        } else if (r === true || r === false) {
          s = "boolean";
          r = r ? "1" : "0";
        } else if (r instanceof Date) {
          s = "dateTime.tz";
          r = r.toISOString();
        } else {
          r = String(r);
        }
        i.push(
          Cn(nn(n), r, {
            "dt:dt": s,
          }),
        );
      }
    });
  }
  return "<" + r + ' xmlns="' + Mn.o + '">' + i.join("") + "</" + r + ">";
}
function As(e) {
  var t = e.read_shift(4);
  var n = e.read_shift(4);
  return new Date(
    ((n / 10000000) * Math.pow(2, 32) + t / 10000000 - 11644473600) * 1000,
  )
    .toISOString()
    .replace(/\.000/, "");
}
function Ps(e) {
  var t = typeof e == "string" ? new Date(Date.parse(e)) : e;
  var n = t.getTime() / 1000 + 11644473600;
  var r = n % Math.pow(2, 32);
  var i = (n - r) / Math.pow(2, 32);
  r *= 10000000;
  i *= 10000000;
  var s = (r / Math.pow(2, 32)) | 0;
  if (s > 0) {
    r %= Math.pow(2, 32);
    i += s;
  }
  var a = yr(8);
  a.write_shift(4, r);
  a.write_shift(4, i);
  return a;
}
function Ds(e, t, n) {
  var r = e.l;
  var i = e.read_shift(0, "lpstr-cp");
  if (n) {
    while ((e.l - r) & 3) {
      ++e.l;
    }
  }
  return i;
}
function Ms(e, t, n) {
  var r = e.read_shift(0, "lpwstr");
  if (n) {
    e.l += (4 - ((r.length + 1) & 3)) & 3;
  }
  return r;
}
function Os(e, t, n) {
  if (t === 31) {
    return Ms(e);
  } else {
    return Ds(e, t, n);
  }
}
function Ls(e, t, n) {
  return Os(e, t, n === false ? 0 : 4);
}
function Rs(e, t) {
  if (!t) {
    throw new Error("VtUnalignedString must have positive length");
  }
  return Os(e, t, 0);
}
function Ns(e) {
  for (var t = e.read_shift(4), n = [], r = 0; r != t; ++r) {
    var i = e.l;
    n[r] = e.read_shift(0, "lpwstr").replace(N, "");
    if ((e.l - i) & 2) {
      e.l += 2;
    }
  }
  return n;
}
function qs(e) {
  for (var t = e.read_shift(4), n = [], r = 0; r != t; ++r) {
    n[r] = e.read_shift(0, "lpstr-cp").replace(N, "");
  }
  return n;
}
function js(e) {
  var t = e.l;
  var n = Vs(e, qi);
  if (e[e.l] == 0 && e[e.l + 1] == 0 && (e.l - t) & 2) {
    e.l += 2;
  }
  var r = Vs(e, Ii);
  return [n, r];
}
function Fs(e) {
  for (var t = e.read_shift(4), n = [], r = 0; r < t / 2; ++r) {
    n.push(js(e));
  }
  return n;
}
function Us(e, t) {
  for (var n = e.read_shift(4), r = {}, i = 0; i != n; ++i) {
    var s = e.read_shift(4);
    var a = e.read_shift(4);
    r[s] = e
      .read_shift(a, t === 1200 ? "utf16le" : "utf8")
      .replace(N, "")
      .replace(q, "!");
    if (t === 1200 && a % 2) {
      e.l += 2;
    }
  }
  if (e.l & 3) {
    e.l = (e.l >> 3) << 2;
  }
  return r;
}
function Bs(e) {
  var t = e.read_shift(4);
  var n = e.slice(e.l, e.l + t);
  e.l += t;
  if ((t & 3) > 0) {
    e.l += (4 - (t & 3)) & 3;
  }
  return n;
}
function $s(e) {
  var t = {};
  t.Size = e.read_shift(4);
  e.l += t.Size + 3 - ((t.Size - 1) % 4);
  return t;
}
function Vs(e, t, n) {
  var r;
  var i = e.read_shift(2);
  var s = n || {};
  e.l += 2;
  if (
    t !== Ai &&
    i !== t &&
    ji.indexOf(t) === -1 &&
    ((t & 65534) != 4126 || (i & 65534) != 4126)
  ) {
    throw new Error("Expected type " + t + " saw " + i);
  }
  switch (t === Ai ? i : t) {
    case 2:
      r = e.read_shift(2, "i");
      if (!s.raw) {
        e.l += 2;
      }
      return r;
    case 3:
      r = e.read_shift(4, "i");
      return r;
    case 11:
      return e.read_shift(4) !== 0;
    case 19:
      r = e.read_shift(4);
      return r;
    case 30:
      return Ds(e, i, 4).replace(N, "");
    case 31:
      return Ms(e);
    case 64:
      return As(e);
    case 65:
      return Bs(e);
    case 71:
      return $s(e);
    case 80:
      return Ls(e, i, !s.raw).replace(N, "");
    case 81:
      return Rs(e, i).replace(N, "");
    case 4108:
      return Fs(e);
    case 4126:
    case 4127:
      if (i == 4127) {
        return Ns(e);
      } else {
        return qs(e);
      }
    default:
      throw new Error("TypedPropertyValue unrecognized type " + t + " " + i);
  }
}
function zs(e, t) {
  var n = yr(4);
  var r = yr(4);
  n.write_shift(4, e == 80 ? 31 : e);
  switch (e) {
    case 3:
      r.write_shift(-4, t);
      break;
    case 5:
      r = yr(8);
      r.write_shift(8, t, "f");
      break;
    case 11:
      r.write_shift(4, t ? 1 : 0);
      break;
    case 64:
      r = Ps(t);
      break;
    case 31:
    case 80:
      r = yr(4 + (t.length + 1) * 2 + (t.length % 2 ? 0 : 2));
      r.write_shift(4, t.length + 1);
      r.write_shift(0, t, "dbcs");
      while (r.l != r.length) {
        r.write_shift(1, 0);
      }
      break;
    default:
      throw new Error("TypedPropertyValue unrecognized type " + e + " " + t);
  }
  return L([n, r]);
}
function Ws(e, t) {
  var n = e.l;
  var r = e.read_shift(4);
  var i = e.read_shift(4);
  var s = [];
  var a = 0;
  var o = 0;
  var l = -1;
  var c = {};
  for (a = 0; a != i; ++a) {
    var d = e.read_shift(4);
    var p = e.read_shift(4);
    s[a] = [d, p + n];
  }
  s.sort(function (e, t) {
    return e[1] - t[1];
  });
  var h = {};
  for (a = 0; a != i; ++a) {
    if (e.l !== s[a][1]) {
      var f = true;
      if (a > 0 && t) {
        switch (t[s[a - 1][0]].t) {
          case 2:
            if (e.l + 2 === s[a][1]) {
              e.l += 2;
              f = false;
            }
            break;
          case 80:
            if (e.l <= s[a][1]) {
              e.l = s[a][1];
              f = false;
            }
            break;
          case 4108:
            if (e.l <= s[a][1]) {
              e.l = s[a][1];
              f = false;
            }
            break;
        }
      }
      if ((!t || a == 0) && e.l <= s[a][1]) {
        f = false;
        e.l = s[a][1];
      }
      if (f) {
        throw new Error(
          "Read Error: Expected address " + s[a][1] + " at " + e.l + " :" + a,
        );
      }
    }
    if (t) {
      var m = t[s[a][0]];
      h[m.n] = Vs(e, m.t, {
        raw: true,
      });
      if (m.p === "version") {
        h[m.n] =
          String(h[m.n] >> 16) +
          "." +
          ("0000" + String(h[m.n] & 65535)).slice(-4);
      }
      if (m.n == "CodePage") {
        switch (h[m.n]) {
          case 0:
            h[m.n] = 1252;
          case 874:
          case 932:
          case 936:
          case 949:
          case 950:
          case 1250:
          case 1251:
          case 1253:
          case 1254:
          case 1255:
          case 1256:
          case 1257:
          case 1258:
          case 10000:
          case 1200:
          case 1201:
          case 1252:
          case 65000:
          case -536:
          case 65001:
          case -535:
            u((o = (h[m.n] >>> 0) & 65535));
            break;
          default:
            throw new Error("Unsupported CodePage: " + h[m.n]);
        }
      }
    } else if (s[a][0] === 1) {
      o = h.CodePage = Vs(e, Ei);
      u(o);
      if (l !== -1) {
        var g = e.l;
        e.l = s[l][1];
        c = Us(e, o);
        e.l = g;
      }
    } else if (s[a][0] === 0) {
      if (o === 0) {
        l = a;
        e.l = s[a + 1][1];
        continue;
      }
      c = Us(e, o);
    } else {
      var y;
      var _ = c[s[a][0]];
      switch (e[e.l]) {
        case 65:
          e.l += 4;
          y = Bs(e);
          break;
        case 30:
          e.l += 4;
          y = Ls(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 31:
          e.l += 4;
          y = Ls(e, e[e.l - 4]).replace(/\u0000+$/, "");
          break;
        case 3:
          e.l += 4;
          y = e.read_shift(4, "i");
          break;
        case 19:
          e.l += 4;
          y = e.read_shift(4);
          break;
        case 5:
          e.l += 4;
          y = e.read_shift(8, "f");
          break;
        case 11:
          e.l += 4;
          y = ea(e, 4);
          break;
        case 64:
          e.l += 4;
          y = bt(As(e));
          break;
        default:
          throw new Error("unparsed value: " + e[e.l]);
      }
      h[_] = y;
    }
  }
  e.l = n + r;
  return h;
}
var Ks = [
  "CodePage",
  "Thumbnail",
  "_PID_LINKBASE",
  "_PID_HLINKS",
  "SystemIdentifier",
  "FMTID",
];
function Hs(e) {
  switch (typeof e) {
    case "boolean":
      return 11;
    case "number":
      if ((e | 0) == e) {
        return 3;
      } else {
        return 5;
      }
    case "string":
      return 31;
    case "object":
      if (e instanceof Date) {
        return 64;
      }
      break;
  }
  return -1;
}
function Js(e, t, n) {
  var r = yr(8);
  var i = [];
  var s = [];
  var a = 8;
  var o = 0;
  var l = yr(8);
  var c = yr(8);
  l.write_shift(4, 2);
  l.write_shift(4, 1200);
  c.write_shift(4, 1);
  s.push(l);
  i.push(c);
  a += 8 + l.length;
  if (!t) {
    c = yr(8);
    c.write_shift(4, 0);
    i.unshift(c);
    var u = [yr(4)];
    u[0].write_shift(4, e.length);
    o = 0;
    for (; o < e.length; ++o) {
      var d = e[o][0];
      l = yr(8 + (d.length + 1) * 2 + (d.length % 2 ? 0 : 2));
      l.write_shift(4, o + 2);
      l.write_shift(4, d.length + 1);
      l.write_shift(0, d, "dbcs");
      while (l.l != l.length) {
        l.write_shift(1, 0);
      }
      u.push(l);
    }
    l = L(u);
    s.unshift(l);
    a += 8 + l.length;
  }
  for (o = 0; o < e.length; ++o) {
    if (
      (!t || t[e[o][0]]) &&
      !(Ks.indexOf(e[o][0]) > -1) &&
      !(ys.indexOf(e[o][0]) > -1) &&
      e[o][1] != null
    ) {
      var p = e[o][1];
      var h = 0;
      if (t) {
        h = +t[e[o][0]];
        var f = n[h];
        if (f.p == "version" && typeof p == "string") {
          var m = p.split(".");
          p = (+m[0] << 16) + (+m[1] || 0);
        }
        l = zs(f.t, p);
      } else {
        var g = Hs(p);
        if (g == -1) {
          g = 31;
          p = String(p);
        }
        l = zs(g, p);
      }
      s.push(l);
      c = yr(8);
      c.write_shift(4, t ? h : 2 + o);
      i.push(c);
      a += 8 + l.length;
    }
  }
  var y = (s.length + 1) * 8;
  for (o = 0; o < s.length; ++o) {
    i[o].write_shift(4, y);
    y += s[o].length;
  }
  r.write_shift(4, a);
  r.write_shift(4, s.length);
  return L([r].concat(i).concat(s));
}
function Gs(e, t, n) {
  var r = e.content;
  if (!r) {
    return {};
  }
  mr(r, 0);
  var i;
  var s;
  var a;
  var o;
  var l = 0;
  r.chk("feff", "Byte Order: ");
  r.read_shift(2);
  var c = r.read_shift(4);
  var u = r.read_shift(16);
  if (u !== Ze.utils.consts.HEADER_CLSID && u !== n) {
    throw new Error("Bad PropertySet CLSID " + u);
  }
  i = r.read_shift(4);
  if (i !== 1 && i !== 2) {
    throw new Error("Unrecognized #Sets: " + i);
  }
  s = r.read_shift(16);
  o = r.read_shift(4);
  if (i === 1 && o !== r.l) {
    throw new Error("Length mismatch: " + o + " !== " + r.l);
  }
  if (i === 2) {
    a = r.read_shift(16);
    l = r.read_shift(4);
  }
  var d;
  var p = Ws(r, t);
  var h = {
    SystemIdentifier: c,
  };
  for (var f in p) {
    h[f] = p[f];
  }
  h.FMTID = s;
  if (i === 1) {
    return h;
  }
  if (l - r.l == 2) {
    r.l += 2;
  }
  if (r.l !== l) {
    throw new Error("Length mismatch 2: " + r.l + " !== " + l);
  }
  try {
    d = Ws(r, null);
  } catch (m) {}
  for (f in d) {
    h[f] = d[f];
  }
  h.FMTID = [s, a];
  return h;
}
function Xs(e, t, n, r, i, s) {
  var a = yr(i ? 68 : 48);
  var o = [a];
  a.write_shift(2, 65534);
  a.write_shift(2, 0);
  a.write_shift(4, 842412599);
  a.write_shift(16, Ze.utils.consts.HEADER_CLSID, "hex");
  a.write_shift(4, i ? 2 : 1);
  a.write_shift(16, t, "hex");
  a.write_shift(4, i ? 68 : 48);
  var l = Js(e, n, r);
  o.push(l);
  if (i) {
    var c = Js(i, null, null);
    a.write_shift(16, s, "hex");
    a.write_shift(4, 68 + l.length);
    o.push(c);
  }
  return L(o);
}
function Ys(e, t) {
  e.read_shift(t);
  return null;
}
function Qs(e, t) {
  t ||= yr(e);
  for (var n = 0; n < e; ++n) {
    t.write_shift(1, 0);
  }
  return t;
}
function Zs(e, t, n) {
  var r = [];
  var i = e.l + t;
  while (e.l < i) {
    r.push(n(e, i - e.l));
  }
  if (i !== e.l) {
    throw new Error("Slurp error");
  }
  return r;
}
function ea(e, t) {
  return e.read_shift(t) === 1;
}
function ta(e, t) {
  t ||= yr(2);
  t.write_shift(2, +!!e);
  return t;
}
function na(e) {
  return e.read_shift(2, "u");
}
function ra(e, t) {
  t ||= yr(2);
  t.write_shift(2, e);
  return t;
}
function ia(e, t) {
  return Zs(e, t, na);
}
function sa(e) {
  var t = e.read_shift(1);
  var n = e.read_shift(1);
  if (n === 1) {
    return t;
  } else {
    return t === 1;
  }
}
function aa(e, t, n) {
  n ||= yr(2);
  n.write_shift(1, t == "e" ? +e : +!!e);
  n.write_shift(1, t == "e" ? 1 : 0);
  return n;
}
function oa(e, t, n) {
  var r = e.read_shift(n && n.biff >= 12 ? 2 : 1);
  var s = "sbcs-cont";
  var a = i;
  if (n && n.biff >= 8) {
    i = 1200;
  }
  if (n && n.biff != 8) {
    if (n.biff == 12) {
      s = "wstr";
    }
  } else {
    var o = e.read_shift(1);
    if (o) {
      s = "dbcs-cont";
    }
  }
  if (n.biff >= 2 && n.biff <= 5) {
    s = "cpstr";
  }
  var l = r ? e.read_shift(r, s) : "";
  i = a;
  return l;
}
function la(e) {
  var t = i;
  i = 1200;
  var n;
  var r = e.read_shift(2);
  var s = e.read_shift(1);
  var a = s & 4;
  var o = s & 8;
  var l = 1 + (s & 1);
  var c = 0;
  var u = {};
  if (o) {
    c = e.read_shift(2);
  }
  if (a) {
    n = e.read_shift(4);
  }
  var d = l == 2 ? "dbcs-cont" : "sbcs-cont";
  var p = r === 0 ? "" : e.read_shift(r, d);
  if (o) {
    e.l += c * 4;
  }
  if (a) {
    e.l += n;
  }
  u.t = p;
  if (!o) {
    u.raw = "<t>" + u.t + "</t>";
    u.r = u.t;
  }
  i = t;
  return u;
}
function ca(e) {
  var t = e.t || "";
  var n = 1;
  var r = yr(3 + (n > 1 ? 2 : 0));
  r.write_shift(2, t.length);
  r.write_shift(1, (n > 1 ? 8 : 0) | 1);
  if (n > 1) {
    r.write_shift(2, n);
  }
  var i = yr(t.length * 2);
  i.write_shift(t.length * 2, t, "utf16le");
  var s = [r, i];
  return L(s);
}
function ua(e, t, n) {
  var r;
  if (n) {
    if (n.biff >= 2 && n.biff <= 5) {
      return e.read_shift(t, "cpstr");
    }
    if (n.biff >= 12) {
      return e.read_shift(t, "dbcs-cont");
    }
  }
  var i = e.read_shift(1);
  r = i === 0 ? e.read_shift(t, "sbcs-cont") : e.read_shift(t, "dbcs-cont");
  return r;
}
function da(e, t, n) {
  var r = e.read_shift(n && n.biff == 2 ? 1 : 2);
  if (r === 0) {
    e.l++;
    return "";
  } else {
    return ua(e, r, n);
  }
}
function pa(e, t, n) {
  if (n.biff > 5) {
    return da(e, t, n);
  }
  var r = e.read_shift(1);
  if (r === 0) {
    e.l++;
    return "";
  } else {
    return e.read_shift(r, n.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
  }
}
function ha(e, t, n) {
  n ||= yr(3 + e.length * 2);
  n.write_shift(2, e.length);
  n.write_shift(1, 1);
  n.write_shift(31, e, "utf16le");
  return n;
}
function fa(e) {
  var t = e.read_shift(1);
  e.l++;
  var n = e.read_shift(2);
  e.l += 2;
  return [t, n];
}
function ma(e) {
  var t = e.read_shift(4);
  var n = e.l;
  var r = false;
  if (t > 24) {
    e.l += t - 24;
    if (e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763") {
      r = true;
    }
    e.l = n;
  }
  var i = e.read_shift((r ? t - 24 : t) >> 1, "utf16le").replace(N, "");
  if (r) {
    e.l += 24;
  }
  return i;
}
function ga(e) {
  var t = e.read_shift(2);
  var n = "";
  while (t-- > 0) {
    n += "../";
  }
  var r = e.read_shift(0, "lpstr-ansi");
  e.l += 2;
  if (e.read_shift(2) != 57005) {
    throw new Error("Bad FileMoniker");
  }
  var i = e.read_shift(4);
  if (i === 0) {
    return n + r.replace(/\\/g, "/");
  }
  var s = e.read_shift(4);
  if (e.read_shift(2) != 3) {
    throw new Error("Bad FileMoniker");
  }
  var a = e.read_shift(s >> 1, "utf16le").replace(N, "");
  return n + a;
}
function ya(e, t) {
  var n = e.read_shift(16);
  t -= 16;
  switch (n) {
    case "e0c9ea79f9bace118c8200aa004ba90b":
      return ma(e, t);
    case "0303000000000000c000000000000046":
      return ga(e, t);
    default:
      throw new Error("Unsupported Moniker " + n);
  }
}
function _a(e) {
  var t = e.read_shift(4);
  var n = t > 0 ? e.read_shift(t, "utf16le").replace(N, "") : "";
  return n;
}
function wa(e, t) {
  t ||= yr(6 + e.length * 2);
  t.write_shift(4, 1 + e.length);
  for (var n = 0; n < e.length; ++n) {
    t.write_shift(2, e.charCodeAt(n));
  }
  t.write_shift(2, 0);
  return t;
}
function ba(e, t) {
  var n = e.l + t;
  var r = e.read_shift(4);
  if (r !== 2) {
    throw new Error("Unrecognized streamVersion: " + r);
  }
  var i = e.read_shift(2);
  e.l += 2;
  var s;
  var a;
  var o;
  var l;
  var c;
  var u;
  var d = "";
  if (i & 16) {
    s = _a(e, n - e.l);
  }
  if (i & 128) {
    a = _a(e, n - e.l);
  }
  if ((i & 257) === 257) {
    o = _a(e, n - e.l);
  }
  if ((i & 257) === 1) {
    l = ya(e, n - e.l);
  }
  if (i & 8) {
    d = _a(e, n - e.l);
  }
  if (i & 32) {
    c = e.read_shift(16);
  }
  if (i & 64) {
    u = As(e);
  }
  e.l = n;
  var p = a || o || l || "";
  if (p && d) {
    p += "#" + d;
  }
  p ||= "#" + d;
  if (i & 2 && p.charAt(0) == "/" && p.charAt(1) != "/") {
    p = "file://" + p;
  }
  var h = {
    Target: p,
  };
  if (c) {
    h.guid = c;
  }
  if (u) {
    h.time = u;
  }
  if (s) {
    h.Tooltip = s;
  }
  return h;
}
function va(e) {
  var t = yr(512);
  var n = 0;
  var r = e.Target;
  if (r.slice(0, 7) == "file://") {
    r = r.slice(7);
  }
  var i = r.indexOf("#");
  var s = i > -1 ? 31 : 23;
  switch (r.charAt(0)) {
    case "#":
      s = 28;
      break;
    case ".":
      s &= -3;
      break;
  }
  t.write_shift(4, 2);
  t.write_shift(4, s);
  var a = [8, 6815827, 6619237, 4849780, 83];
  for (n = 0; n < a.length; ++n) {
    t.write_shift(4, a[n]);
  }
  if (s == 28) {
    r = r.slice(1);
    wa(r, t);
  } else if (s & 2) {
    a = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" ");
    n = 0;
    for (; n < a.length; ++n) {
      t.write_shift(1, parseInt(a[n], 16));
    }
    var o = i > -1 ? r.slice(0, i) : r;
    t.write_shift(4, (o.length + 1) * 2);
    n = 0;
    for (; n < o.length; ++n) {
      t.write_shift(2, o.charCodeAt(n));
    }
    t.write_shift(2, 0);
    if (s & 8) {
      wa(i > -1 ? r.slice(i + 1) : "", t);
    }
  } else {
    a = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" ");
    n = 0;
    for (; n < a.length; ++n) {
      t.write_shift(1, parseInt(a[n], 16));
    }
    var l = 0;
    while (
      r.slice(l * 3, l * 3 + 3) == "../" ||
      r.slice(l * 3, l * 3 + 3) == "..\\"
    ) {
      ++l;
    }
    t.write_shift(2, l);
    t.write_shift(4, r.length - l * 3 + 1);
    n = 0;
    for (; n < r.length - l * 3; ++n) {
      t.write_shift(1, r.charCodeAt(n + l * 3) & 255);
    }
    t.write_shift(1, 0);
    t.write_shift(2, 65535);
    t.write_shift(2, 57005);
    n = 0;
    for (; n < 6; ++n) {
      t.write_shift(4, 0);
    }
  }
  return t.slice(0, t.l);
}
function ka(e) {
  var t = e.read_shift(1);
  var n = e.read_shift(1);
  var r = e.read_shift(1);
  var i = e.read_shift(1);
  return [t, n, r, i];
}
function Sa(e, t) {
  var n = ka(e, t);
  n[3] = 0;
  return n;
}
function xa(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(2);
  return {
    r: t,
    c: n,
    ixfe: r,
  };
}
function Ca(e, t, n, r) {
  r ||= yr(6);
  r.write_shift(2, e);
  r.write_shift(2, t);
  r.write_shift(2, n || 0);
  return r;
}
function Ea(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  e.l += 8;
  return {
    type: t,
    flags: n,
  };
}
function Ia(e, t, n) {
  if (t === 0) {
    return "";
  } else {
    return pa(e, t, n);
  }
}
function Ta(e, t, n) {
  var r = n.biff > 8 ? 4 : 2;
  var i = e.read_shift(r);
  var s = e.read_shift(r, "i");
  var a = e.read_shift(r, "i");
  return [i, s, a];
}
function Aa(e) {
  var t = e.read_shift(2);
  var n = di(e);
  return [t, n];
}
function Pa(e, t, n) {
  e.l += 4;
  t -= 4;
  var r = e.l + t;
  var i = oa(e, t, n);
  var s = e.read_shift(2);
  r -= e.l;
  if (s !== r) {
    throw new Error("Malformed AddinUdf: padding = " + r + " != " + s);
  }
  e.l += s;
  return i;
}
function Da(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(2);
  var i = e.read_shift(2);
  return {
    s: {
      c: r,
      r: t,
    },
    e: {
      c: i,
      r: n,
    },
  };
}
function Ma(e, t) {
  t ||= yr(8);
  t.write_shift(2, e.s.r);
  t.write_shift(2, e.e.r);
  t.write_shift(2, e.s.c);
  t.write_shift(2, e.e.c);
  return t;
}
function Oa(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(1);
  var i = e.read_shift(1);
  return {
    s: {
      c: r,
      r: t,
    },
    e: {
      c: i,
      r: n,
    },
  };
}
var La = Oa;
function Ra(e) {
  e.l += 4;
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(2);
  e.l += 12;
  return [n, t, r];
}
function Na(e) {
  var t = {};
  e.l += 4;
  e.l += 16;
  t.fSharedNote = e.read_shift(2);
  e.l += 4;
  return t;
}
function qa(e) {
  var t = {};
  e.l += 4;
  e.cf = e.read_shift(2);
  return t;
}
function ja(e) {
  e.l += 2;
  e.l += e.read_shift(2);
}
var Fa = {
  0: ja,
  4: ja,
  5: ja,
  6: ja,
  7: qa,
  8: ja,
  9: ja,
  10: ja,
  11: ja,
  12: ja,
  13: Na,
  14: ja,
  15: ja,
  16: ja,
  17: ja,
  18: ja,
  19: ja,
  20: ja,
  21: Ra,
};
function Ua(e, t) {
  var n = e.l + t;
  var r = [];
  while (e.l < n) {
    var i = e.read_shift(2);
    e.l -= 2;
    try {
      r.push(Fa[i](e, n - e.l));
    } catch (s) {
      e.l = n;
      return r;
    }
  }
  if (e.l != n) {
    e.l = n;
  }
  return r;
}
function Ba(e, t) {
  var n = {
    BIFFVer: 0,
    dt: 0,
  };
  n.BIFFVer = e.read_shift(2);
  t -= 2;
  if (t >= 2) {
    n.dt = e.read_shift(2);
    e.l -= 2;
  }
  switch (n.BIFFVer) {
    case 1536:
    case 1280:
    case 1024:
    case 768:
    case 512:
    case 2:
    case 7:
      break;
    default:
      if (t > 6) {
        throw new Error("Unexpected BIFF Ver " + n.BIFFVer);
      }
  }
  e.read_shift(t);
  return n;
}
function $a(e, t, n) {
  var r = 1536;
  var i = 16;
  switch (n.bookType) {
    case "biff8":
      break;
    case "biff5":
      r = 1280;
      i = 8;
      break;
    case "biff4":
      r = 4;
      i = 6;
      break;
    case "biff3":
      r = 3;
      i = 6;
      break;
    case "biff2":
      r = 2;
      i = 4;
      break;
    case "xla":
      break;
    default:
      throw new Error("unsupported BIFF version");
  }
  var s = yr(i);
  s.write_shift(2, r);
  s.write_shift(2, t);
  if (i > 4) {
    s.write_shift(2, 29282);
  }
  if (i > 6) {
    s.write_shift(2, 1997);
  }
  if (i > 8) {
    s.write_shift(2, 49161);
    s.write_shift(2, 1);
    s.write_shift(2, 1798);
    s.write_shift(2, 0);
  }
  return s;
}
function Va(e, t) {
  if (t !== 0) {
    e.read_shift(2);
  }
  return 1200;
}
function za(e, t, n) {
  if (n.enc) {
    e.l += t;
    return "";
  }
  var r = e.l;
  var i = pa(e, 0, n);
  e.read_shift(t + r - e.l);
  return i;
}
function Wa(e, t) {
  var n = !t || t.biff == 8;
  var r = yr(n ? 112 : 54);
  r.write_shift(t.biff == 8 ? 2 : 1, 7);
  if (n) {
    r.write_shift(1, 0);
  }
  r.write_shift(4, 859007059);
  r.write_shift(4, (n ? 0 : 536870912) | 5458548);
  while (r.l < r.length) {
    r.write_shift(1, n ? 0 : 32);
  }
  return r;
}
function Ka(e, t, n) {
  var r = (n && n.biff == 8) || t == 2 ? e.read_shift(2) : ((e.l += t), 0);
  return {
    fDialog: r & 16,
    fBelow: r & 64,
    fRight: r & 128,
  };
}
function Ha(e, t, n) {
  var r = e.read_shift(4);
  var i = e.read_shift(1) & 3;
  var s = e.read_shift(1);
  switch (s) {
    case 0:
      s = "Worksheet";
      break;
    case 1:
      s = "Macrosheet";
      break;
    case 2:
      s = "Chartsheet";
      break;
    case 6:
      s = "VBAModule";
      break;
  }
  var a = oa(e, 0, n);
  if (a.length === 0) {
    a = "Sheet1";
  }
  return {
    pos: r,
    hs: i,
    dt: s,
    name: a,
  };
}
function Ja(e, t) {
  var n = !t || t.biff >= 8 ? 2 : 1;
  var r = yr(8 + n * e.name.length);
  r.write_shift(4, e.pos);
  r.write_shift(1, e.hs || 0);
  r.write_shift(1, e.dt);
  r.write_shift(1, e.name.length);
  if (t.biff >= 8) {
    r.write_shift(1, 1);
  }
  r.write_shift(n * e.name.length, e.name, t.biff < 8 ? "sbcs" : "utf16le");
  var i = r.slice(0, r.l);
  i.l = r.l;
  return i;
}
function Ga(e, t) {
  for (
    var n = e.l + t, r = e.read_shift(4), i = e.read_shift(4), s = [], a = 0;
    a != i && e.l < n;
    ++a
  ) {
    s.push(la(e));
  }
  s.Count = r;
  s.Unique = i;
  return s;
}
function Xa(e, t) {
  var n = yr(8);
  n.write_shift(4, e.Count);
  n.write_shift(4, e.Unique);
  var r = [];
  for (var i = 0; i < e.length; ++i) {
    r[i] = ca(e[i], t);
  }
  var s = L([n].concat(r));
  s.parts = [n.length].concat(
    r.map(function (e) {
      return e.length;
    }),
  );
  return s;
}
function Ya(e, t) {
  var n = {};
  n.dsst = e.read_shift(2);
  e.l += t - 2;
  return n;
}
function Qa(e) {
  var t = {};
  t.r = e.read_shift(2);
  t.c = e.read_shift(2);
  t.cnt = e.read_shift(2) - t.c;
  var n = e.read_shift(2);
  e.l += 4;
  var r = e.read_shift(1);
  e.l += 3;
  if (r & 7) {
    t.level = r & 7;
  }
  if (r & 32) {
    t.hidden = true;
  }
  if (r & 64) {
    t.hpt = n / 20;
  }
  return t;
}
function Za(e) {
  var t = Ea(e);
  if (t.type != 2211) {
    throw new Error("Invalid Future Record " + t.type);
  }
  var n = e.read_shift(4);
  return n !== 0;
}
function eo(e) {
  e.read_shift(2);
  return e.read_shift(4);
}
function to(e, t, n) {
  var r = 0;
  if (!n || n.biff != 2) {
    r = e.read_shift(2);
  }
  var i = e.read_shift(2);
  if (n && n.biff == 2) {
    r = 1 - (i >> 15);
    i &= 32767;
  }
  var s = {
    Unsynced: r & 1,
    DyZero: (r & 2) >> 1,
    ExAsc: (r & 4) >> 2,
    ExDsc: (r & 8) >> 3,
  };
  return [s, i];
}
function no(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(2);
  var i = e.read_shift(2);
  var s = e.read_shift(2);
  var a = e.read_shift(2);
  var o = e.read_shift(2);
  var l = e.read_shift(2);
  var c = e.read_shift(2);
  return {
    Pos: [t, n],
    Dim: [r, i],
    Flags: s,
    CurTab: a,
    FirstTab: o,
    Selected: l,
    TabRatio: c,
  };
}
function ro() {
  var e = yr(18);
  e.write_shift(2, 0);
  e.write_shift(2, 0);
  e.write_shift(2, 29280);
  e.write_shift(2, 17600);
  e.write_shift(2, 56);
  e.write_shift(2, 0);
  e.write_shift(2, 0);
  e.write_shift(2, 1);
  e.write_shift(2, 500);
  return e;
}
function io(e, t, n) {
  if (n && n.biff >= 2 && n.biff < 5) {
    return {};
  }
  var r = e.read_shift(2);
  return {
    RTL: r & 64,
  };
}
function so(e) {
  var t = yr(18);
  var n = 1718;
  if (e && e.RTL) {
    n |= 64;
  }
  t.write_shift(2, n);
  t.write_shift(4, 0);
  t.write_shift(4, 64);
  t.write_shift(4, 0);
  t.write_shift(4, 0);
  return t;
}
function ao() {}
function oo(e, t, n) {
  var r = {
    dyHeight: e.read_shift(2),
    fl: e.read_shift(2),
  };
  switch ((n && n.biff) || 8) {
    case 2:
      break;
    case 3:
    case 4:
      e.l += 2;
      break;
    default:
      e.l += 10;
      break;
  }
  r.name = oa(e, 0, n);
  return r;
}
function lo(e, t) {
  var n = e.name || "Arial";
  var r = t && t.biff == 5;
  var i = r ? 15 + n.length : 16 + n.length * 2;
  var s = yr(i);
  s.write_shift(2, (e.sz || 12) * 20);
  s.write_shift(4, 0);
  s.write_shift(2, 400);
  s.write_shift(4, 0);
  s.write_shift(2, 0);
  s.write_shift(1, n.length);
  if (!r) {
    s.write_shift(1, 1);
  }
  s.write_shift((r ? 1 : 2) * n.length, n, r ? "sbcs" : "utf16le");
  return s;
}
function co(e) {
  var t = xa(e);
  t.isst = e.read_shift(4);
  return t;
}
function uo(e, t, n, r) {
  var i = yr(10);
  Ca(e, t, r, i);
  i.write_shift(4, n);
  return i;
}
function po(e, t, n) {
  if (n.biffguess && n.biff == 2) {
    n.biff = 5;
  }
  var r = e.l + t;
  var i = xa(e, 6);
  if (n.biff == 2) {
    e.l++;
  }
  var s = da(e, r - e.l, n);
  i.val = s;
  return i;
}
function ho(e, t, n, r, i) {
  var s = !i || i.biff == 8;
  var a = yr(+s + 8 + (1 + s) * n.length);
  Ca(e, t, r, a);
  a.write_shift(2, n.length);
  if (s) {
    a.write_shift(1, 1);
  }
  a.write_shift((1 + s) * n.length, n, s ? "utf16le" : "sbcs");
  return a;
}
function fo(e, t, n) {
  var r = e.read_shift(2);
  var i = pa(e, 0, n);
  return [r, i];
}
function mo(e, t, n, r) {
  var i = n && n.biff == 5;
  r ||= yr(i ? 3 + t.length : 5 + t.length * 2);
  r.write_shift(2, e);
  r.write_shift(i ? 1 : 2, t.length);
  if (!i) {
    r.write_shift(1, 1);
  }
  r.write_shift((i ? 1 : 2) * t.length, t, i ? "sbcs" : "utf16le");
  var s = r.length > r.l ? r.slice(0, r.l) : r;
  if (s.l == null) {
    s.l = s.length;
  }
  return s;
}
var go = pa;
function yo(e, t, n) {
  var r = e.l + t;
  var i = n.biff != 8 && n.biff ? 2 : 4;
  var s = e.read_shift(i);
  var a = e.read_shift(i);
  var o = e.read_shift(2);
  var l = e.read_shift(2);
  e.l = r;
  return {
    s: {
      r: s,
      c: o,
    },
    e: {
      r: a,
      c: l,
    },
  };
}
function _o(e, t) {
  var n = t.biff != 8 && t.biff ? 2 : 4;
  var r = yr(n * 2 + 6);
  r.write_shift(n, e.s.r);
  r.write_shift(n, e.e.r + 1);
  r.write_shift(2, e.s.c);
  r.write_shift(2, e.e.c + 1);
  r.write_shift(2, 0);
  return r;
}
function wo(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = Aa(e);
  return {
    r: t,
    c: n,
    ixfe: r[0],
    rknum: r[1],
  };
}
function bo(e, t) {
  var n = e.l + t - 2;
  var r = e.read_shift(2);
  var i = e.read_shift(2);
  var s = [];
  while (e.l < n) {
    s.push(Aa(e));
  }
  if (e.l !== n) {
    throw new Error("MulRK read error");
  }
  var a = e.read_shift(2);
  if (s.length != a - i + 1) {
    throw new Error("MulRK length mismatch");
  }
  return {
    r: r,
    c: i,
    C: a,
    rkrec: s,
  };
}
function vo(e, t) {
  var n = e.l + t - 2;
  var r = e.read_shift(2);
  var i = e.read_shift(2);
  var s = [];
  while (e.l < n) {
    s.push(e.read_shift(2));
  }
  if (e.l !== n) {
    throw new Error("MulBlank read error");
  }
  var a = e.read_shift(2);
  if (s.length != a - i + 1) {
    throw new Error("MulBlank length mismatch");
  }
  return {
    r: r,
    c: i,
    C: a,
    ixfe: s,
  };
}
function ko(e, t, n, r) {
  var i = {};
  var s = e.read_shift(4);
  var a = e.read_shift(4);
  var o = e.read_shift(4);
  var l = e.read_shift(2);
  i.patternType = $i[o >> 26];
  if (r.cellStyles) {
    i.alc = s & 7;
    i.fWrap = (s >> 3) & 1;
    i.alcV = (s >> 4) & 7;
    i.fJustLast = (s >> 7) & 1;
    i.trot = (s >> 8) & 255;
    i.cIndent = (s >> 16) & 15;
    i.fShrinkToFit = (s >> 20) & 1;
    i.iReadOrder = (s >> 22) & 2;
    i.fAtrNum = (s >> 26) & 1;
    i.fAtrFnt = (s >> 27) & 1;
    i.fAtrAlc = (s >> 28) & 1;
    i.fAtrBdr = (s >> 29) & 1;
    i.fAtrPat = (s >> 30) & 1;
    i.fAtrProt = (s >> 31) & 1;
    i.dgLeft = a & 15;
    i.dgRight = (a >> 4) & 15;
    i.dgTop = (a >> 8) & 15;
    i.dgBottom = (a >> 12) & 15;
    i.icvLeft = (a >> 16) & 127;
    i.icvRight = (a >> 23) & 127;
    i.grbitDiag = (a >> 30) & 3;
    i.icvTop = o & 127;
    i.icvBottom = (o >> 7) & 127;
    i.icvDiag = (o >> 14) & 127;
    i.dgDiag = (o >> 21) & 15;
    i.icvFore = l & 127;
    i.icvBack = (l >> 7) & 127;
    i.fsxButton = (l >> 14) & 1;
    return i;
  } else {
    return i;
  }
}
function So(e, t, n) {
  var r = {};
  r.ifnt = e.read_shift(2);
  r.numFmtId = e.read_shift(2);
  r.flags = e.read_shift(2);
  r.fStyle = (r.flags >> 2) & 1;
  t -= 6;
  r.data = ko(e, t, r.fStyle, n);
  return r;
}
function xo(e, t, n, r) {
  var i = n && n.biff == 5;
  r ||= yr(i ? 16 : 20);
  r.write_shift(2, 0);
  if (e.style) {
    r.write_shift(2, e.numFmtId || 0);
    r.write_shift(2, 65524);
  } else {
    r.write_shift(2, e.numFmtId || 0);
    r.write_shift(2, t << 4);
  }
  var s = 0;
  if (e.numFmtId > 0 && i) {
    s |= 1024;
  }
  r.write_shift(4, s);
  r.write_shift(4, 0);
  if (!i) {
    r.write_shift(4, 0);
  }
  r.write_shift(2, 0);
  return r;
}
function Co(e) {
  e.l += 4;
  var t = [e.read_shift(2), e.read_shift(2)];
  if (t[0] !== 0) {
    t[0]--;
  }
  if (t[1] !== 0) {
    t[1]--;
  }
  if (t[0] > 7 || t[1] > 7) {
    throw new Error("Bad Gutters: " + t.join("|"));
  }
  return t;
}
function Eo(e) {
  var t = yr(8);
  t.write_shift(4, 0);
  t.write_shift(2, e[0] ? e[0] + 1 : 0);
  t.write_shift(2, e[1] ? e[1] + 1 : 0);
  return t;
}
function Io(e, t, n) {
  var r = xa(e, 6);
  if (n.biff == 2 || t == 9) {
    ++e.l;
  }
  var i = sa(e, 2);
  r.val = i;
  r.t = i === true || i === false ? "b" : "e";
  return r;
}
function To(e, t, n, r, i, s) {
  var a = yr(8);
  Ca(e, t, r, a);
  aa(n, s, a);
  return a;
}
function Ao(e, t, n) {
  if (n.biffguess && n.biff == 2) {
    n.biff = 5;
  }
  var r = xa(e, 6);
  var i = yi(e, 8);
  r.val = i;
  return r;
}
function Po(e, t, n, r) {
  var i = yr(14);
  Ca(e, t, r, i);
  _i(n, i);
  return i;
}
var Do = Ia;
function Mo(e, t, n) {
  var r = e.l + t;
  var i = e.read_shift(2);
  var s = e.read_shift(2);
  n.sbcch = s;
  if (s == 1025 || s == 14849) {
    return [s, i];
  }
  if (s < 1 || s > 255) {
    throw new Error("Unexpected SupBook type: " + s);
  }
  var a = ua(e, s);
  var o = [];
  while (r > e.l) {
    o.push(da(e));
  }
  return [s, i, a, o];
}
function Oo(e, t, n) {
  var r;
  var i = e.read_shift(2);
  var s = {
    fBuiltIn: i & 1,
    fWantAdvise: (i >>> 1) & 1,
    fWantPict: (i >>> 2) & 1,
    fOle: (i >>> 3) & 1,
    fOleLink: (i >>> 4) & 1,
    cf: (i >>> 5) & 1023,
    fIcon: (i >>> 15) & 1,
  };
  if (n.sbcch === 14849) {
    r = Pa(e, t - 2, n);
  }
  s.body = r || e.read_shift(t - 2);
  if (typeof r === "string") {
    s.Name = r;
  }
  return s;
}
var Lo = [
  "_xlnm.Consolidate_Area",
  "_xlnm.Auto_Open",
  "_xlnm.Auto_Close",
  "_xlnm.Extract",
  "_xlnm.Database",
  "_xlnm.Criteria",
  "_xlnm.Print_Area",
  "_xlnm.Print_Titles",
  "_xlnm.Recorder",
  "_xlnm.Data_Form",
  "_xlnm.Auto_Activate",
  "_xlnm.Auto_Deactivate",
  "_xlnm.Sheet_Title",
  "_xlnm._FilterDatabase",
];
function Ro(e, t, n) {
  var r = e.l + t;
  var i = e.read_shift(2);
  var s = e.read_shift(1);
  var a = e.read_shift(1);
  var o = e.read_shift(n && n.biff == 2 ? 1 : 2);
  var l = 0;
  if (!n || n.biff >= 5) {
    if (n.biff != 5) {
      e.l += 2;
    }
    l = e.read_shift(2);
    if (n.biff == 5) {
      e.l += 2;
    }
    e.l += 4;
  }
  var c = ua(e, a, n);
  if (i & 32) {
    c = Lo[c.charCodeAt(0)];
  }
  var u = r - e.l;
  if (n && n.biff == 2) {
    --u;
  }
  var d = r != e.l && o !== 0 && u > 0 ? dh(e, u, n, o) : [];
  return {
    chKey: s,
    Name: c,
    itab: l,
    rgce: d,
  };
}
function No(e, t, n) {
  if (n.biff < 8) {
    return qo(e, t, n);
  }
  var r = [];
  var i = e.l + t;
  var s = e.read_shift(n.biff > 8 ? 4 : 2);
  while (s-- !== 0) {
    r.push(Ta(e, n.biff > 8 ? 12 : 6, n));
  }
  if (e.l != i) {
    throw new Error("Bad ExternSheet: " + e.l + " != " + i);
  }
  return r;
}
function qo(e, t, n) {
  if (e[e.l + 1] == 3) {
    e[e.l]++;
  }
  var r = oa(e, t, n);
  if (r.charCodeAt(0) == 3) {
    return r.slice(1);
  } else {
    return r;
  }
}
function jo(e, t, n) {
  if (!(n.biff < 8)) {
    var r = e.read_shift(2);
    var i = e.read_shift(2);
    var s = ua(e, r, n);
    var a = ua(e, i, n);
    return [s, a];
  }
  e.l += t;
}
function Fo(e, t, n) {
  var r = Oa(e, 6);
  e.l++;
  var i = e.read_shift(1);
  t -= 8;
  return [ph(e, t, n), i, r];
}
function Uo(e, t, n) {
  var r = La(e, 6);
  switch (n.biff) {
    case 2:
      e.l++;
      t -= 7;
      break;
    case 3:
    case 4:
      e.l += 2;
      t -= 8;
      break;
    default:
      e.l += 6;
      t -= 12;
  }
  return [r, ch(e, t, n, r)];
}
function Bo(e) {
  var t = e.read_shift(4) !== 0;
  var n = e.read_shift(4) !== 0;
  var r = e.read_shift(4);
  return [t, n, r];
}
function $o(e, t, n) {
  if (!(n.biff < 8)) {
    var r = e.read_shift(2);
    var i = e.read_shift(2);
    var s = e.read_shift(2);
    var a = e.read_shift(2);
    var o = pa(e, 0, n);
    if (n.biff < 8) {
      e.read_shift(1);
    }
    return [
      {
        r: r,
        c: i,
      },
      o,
      a,
      s,
    ];
  }
}
function Vo(e, t, n) {
  return $o(e, t, n);
}
function zo(e, t) {
  var n = [];
  var r = e.read_shift(2);
  while (r--) {
    n.push(Da(e, t));
  }
  return n;
}
function Wo(e) {
  var t = yr(2 + e.length * 8);
  t.write_shift(2, e.length);
  for (var n = 0; n < e.length; ++n) {
    Ma(e[n], t);
  }
  return t;
}
function Ko(e, t, n) {
  if (n && n.biff < 8) {
    return Jo(e, t, n);
  }
  var r = Ra(e, 22);
  var i = Ua(e, t - 22, r[1]);
  return {
    cmo: r,
    ft: i,
  };
}
var Ho = {
  8: function (e, t) {
    var n = e.l + t;
    e.l += 10;
    var r = e.read_shift(2);
    e.l += 4;
    e.l += 2;
    e.l += 2;
    e.l += 2;
    e.l += 4;
    var i = e.read_shift(1);
    e.l += i;
    e.l = n;
    return {
      fmt: r,
    };
  },
};
function Jo(e, t, n) {
  e.l += 4;
  var r = e.read_shift(2);
  var i = e.read_shift(2);
  var s = e.read_shift(2);
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 2;
  e.l += 6;
  t -= 36;
  var a = [];
  a.push((Ho[r] || gr)(e, t, n));
  return {
    cmo: [i, r, s],
    ft: a,
  };
}
function Go(e, t, n) {
  var r = e.l;
  var i = "";
  try {
    e.l += 4;
    var s = (
      n.lastobj || {
        cmo: [0, 0],
      }
    ).cmo[1];
    if ([0, 5, 7, 11, 12, 14].indexOf(s) == -1) {
      e.l += 6;
    } else {
      fa(e, 6, n);
    }
    var a = e.read_shift(2);
    e.read_shift(2);
    na(e, 2);
    var o = e.read_shift(2);
    e.l += o;
    for (var l = 1; l < e.lens.length - 1; ++l) {
      if (e.l - r != e.lens[l]) {
        throw new Error("TxO: bad continue record");
      }
      var c = e[e.l];
      var u = ua(e, e.lens[l + 1] - e.lens[l] - 1);
      i += u;
      if (i.length >= (c ? a : a * 2)) {
        break;
      }
    }
    if (i.length !== a && i.length !== a * 2) {
      throw new Error("cchText: " + a + " != " + i.length);
    }
    e.l = r + t;
    return {
      t: i,
    };
  } catch (d) {
    e.l = r + t;
    return {
      t: i,
    };
  }
}
function Xo(e, t) {
  var n = Da(e, 8);
  e.l += 16;
  var r = ba(e, t - 24);
  return [n, r];
}
function Yo(e) {
  var t = yr(24);
  var n = Lr(e[0]);
  t.write_shift(2, n.r);
  t.write_shift(2, n.r);
  t.write_shift(2, n.c);
  t.write_shift(2, n.c);
  var r = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" ");
  for (var i = 0; i < 16; ++i) {
    t.write_shift(1, parseInt(r[i], 16));
  }
  return L([t, va(e[1])]);
}
function Qo(e, t) {
  e.read_shift(2);
  var n = Da(e, 8);
  var r = e.read_shift((t - 10) / 2, "dbcs-cont");
  r = r.replace(N, "");
  return [n, r];
}
function Zo(e) {
  var t = e[1].Tooltip;
  var n = yr(10 + (t.length + 1) * 2);
  n.write_shift(2, 2048);
  var r = Lr(e[0]);
  n.write_shift(2, r.r);
  n.write_shift(2, r.r);
  n.write_shift(2, r.c);
  n.write_shift(2, r.c);
  for (var i = 0; i < t.length; ++i) {
    n.write_shift(2, t.charCodeAt(i));
  }
  n.write_shift(2, 0);
  return n;
}
function el(e) {
  var t;
  var n = [0, 0];
  t = e.read_shift(2);
  n[0] = Bi[t] || t;
  t = e.read_shift(2);
  n[1] = Bi[t] || t;
  return n;
}
function tl(e) {
  e ||= yr(4);
  e.write_shift(2, 1);
  e.write_shift(2, 1);
  return e;
}
function nl(e) {
  var t = e.read_shift(2);
  var n = [];
  while (t-- > 0) {
    n.push(Sa(e, 8));
  }
  return n;
}
function rl(e) {
  var t = e.read_shift(2);
  var n = [];
  while (t-- > 0) {
    n.push(Sa(e, 8));
  }
  return n;
}
function il(e) {
  e.l += 2;
  var t = {
    cxfs: 0,
    crc: 0,
  };
  t.cxfs = e.read_shift(2);
  t.crc = e.read_shift(4);
  return t;
}
function sl(e, t, n) {
  if (!n.cellStyles) {
    return gr(e, t);
  }
  var r = n && n.biff >= 12 ? 4 : 2;
  var i = e.read_shift(r);
  var s = e.read_shift(r);
  var a = e.read_shift(r);
  var o = e.read_shift(r);
  var l = e.read_shift(2);
  if (r == 2) {
    e.l += 2;
  }
  var c = {
    s: i,
    e: s,
    w: a,
    ixfe: o,
    flags: l,
  };
  if (n.biff >= 5 || !n.biff) {
    c.level = (l >> 8) & 7;
  }
  return c;
}
function al(e, t) {
  var n = yr(12);
  n.write_shift(2, t);
  n.write_shift(2, t);
  n.write_shift(2, e.width * 256);
  n.write_shift(2, 0);
  var r = 0;
  if (e.hidden) {
    r |= 1;
  }
  n.write_shift(1, r);
  r = e.level || 0;
  n.write_shift(1, r);
  n.write_shift(2, 0);
  return n;
}
function ol(e, t) {
  var n = {};
  if (!(t < 32)) {
    e.l += 16;
    n.header = yi(e, 8);
    n.footer = yi(e, 8);
    e.l += 2;
  }
  return n;
}
function ll(e, t, n) {
  var r = {
    area: false,
  };
  if (n.biff != 5) {
    e.l += t;
    return r;
  }
  var i = e.read_shift(1);
  e.l += 3;
  if (i & 16) {
    r.area = true;
  }
  return r;
}
function cl(e) {
  var t = yr(e * 2);
  for (var n = 0; n < e; ++n) {
    t.write_shift(2, n + 1);
  }
  return t;
}
var ul = xa;
var dl = ia;
var pl = da;
function hl(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(4);
  var i = {
    fmt: t,
    env: n,
    len: r,
    data: e.slice(e.l, e.l + r),
  };
  e.l += r;
  return i;
}
function fl(e, t, n) {
  if (n.biffguess && n.biff == 5) {
    n.biff = 2;
  }
  var r = xa(e, 6);
  ++e.l;
  var i = pa(e, t - 7, n);
  r.t = "str";
  r.val = i;
  return r;
}
function ml(e) {
  var t = xa(e, 6);
  ++e.l;
  var n = yi(e, 8);
  t.t = "n";
  t.val = n;
  return t;
}
function gl(e, t, n) {
  var r = yr(15);
  wy(r, e, t);
  r.write_shift(8, n, "f");
  return r;
}
function yl(e) {
  var t = xa(e, 6);
  ++e.l;
  var n = e.read_shift(2);
  t.t = "n";
  t.val = n;
  return t;
}
function _l(e, t, n) {
  var r = yr(9);
  wy(r, e, t);
  r.write_shift(2, n);
  return r;
}
function wl(e) {
  var t = e.read_shift(1);
  if (t === 0) {
    e.l++;
    return "";
  } else {
    return e.read_shift(t, "sbcs-cont");
  }
}
function bl(e, t) {
  e.l += 6;
  e.l += 2;
  e.l += 1;
  e.l += 3;
  e.l += 1;
  e.l += t - 13;
}
function vl(e, t, n) {
  var r = e.l + t;
  var i = xa(e, 6);
  var s = e.read_shift(2);
  var a = ua(e, s, n);
  e.l = r;
  i.t = "str";
  i.val = a;
  return i;
}
var kl = [2, 3, 48, 49, 131, 139, 140, 245];
var Sl = (function () {
  var e = {
    1: 437,
    2: 850,
    3: 1252,
    4: 10000,
    100: 852,
    101: 866,
    102: 865,
    103: 861,
    104: 895,
    105: 620,
    106: 737,
    107: 857,
    120: 950,
    121: 949,
    122: 936,
    123: 932,
    124: 874,
    125: 1255,
    126: 1256,
    150: 10007,
    151: 10029,
    152: 10006,
    200: 1250,
    201: 1251,
    202: 1254,
    203: 1253,
    0: 20127,
    8: 865,
    9: 437,
    10: 850,
    11: 437,
    13: 437,
    14: 850,
    15: 437,
    16: 850,
    17: 437,
    18: 850,
    19: 932,
    20: 850,
    21: 437,
    22: 850,
    23: 865,
    24: 437,
    25: 437,
    26: 850,
    27: 437,
    28: 863,
    29: 850,
    31: 852,
    34: 852,
    35: 852,
    36: 860,
    37: 850,
    38: 866,
    55: 850,
    64: 852,
    77: 936,
    78: 949,
    79: 950,
    80: 874,
    87: 1252,
    88: 1252,
    89: 1252,
    108: 863,
    134: 737,
    135: 852,
    136: 857,
    204: 1257,
    255: 16969,
  };
  var t = ot({
    1: 437,
    2: 850,
    3: 1252,
    4: 10000,
    100: 852,
    101: 866,
    102: 865,
    103: 861,
    104: 895,
    105: 620,
    106: 737,
    107: 857,
    120: 950,
    121: 949,
    122: 936,
    123: 932,
    124: 874,
    125: 1255,
    126: 1256,
    150: 10007,
    151: 10029,
    152: 10006,
    200: 1250,
    201: 1251,
    202: 1254,
    203: 1253,
    0: 20127,
  });
  function n(t, n) {
    var r = [];
    var i = I(1);
    switch (n.type) {
      case "base64":
        i = A(x(t));
        break;
      case "binary":
        i = A(t);
        break;
      case "buffer":
      case "array":
        i = t;
        break;
    }
    mr(i, 0);
    var s = i.read_shift(1);
    var a = !!(s & 136);
    var o = false;
    var l = false;
    switch (s) {
      case 2:
        break;
      case 3:
        break;
      case 48:
        o = true;
        a = true;
        break;
      case 49:
        o = true;
        a = true;
        break;
      case 131:
        break;
      case 139:
        break;
      case 140:
        l = true;
        break;
      case 245:
        break;
      default:
        throw new Error("DBF Unsupported Version: " + s.toString(16));
    }
    var c = 0;
    var u = 521;
    if (s == 2) {
      c = i.read_shift(2);
    }
    i.l += 3;
    if (s != 2) {
      c = i.read_shift(4);
    }
    if (c > 1048576) {
      c = 1000000;
    }
    if (s != 2) {
      u = i.read_shift(2);
    }
    var d = i.read_shift(2);
    var p = n.codepage || 1252;
    if (s != 2) {
      i.l += 16;
      i.read_shift(1);
      if (i[i.l] !== 0) {
        p = e[i[i.l]];
      }
      i.l += 1;
      i.l += 2;
    }
    if (l) {
      i.l += 36;
    }
    var h = [];
    var f = {};
    var g = Math.min(i.length, s == 2 ? 521 : u - 10 - (o ? 264 : 0));
    var y = l ? 32 : 11;
    while (i.l < g && i[i.l] != 13) {
      f = {};
      f.name = m.utils
        .decode(p, i.slice(i.l, i.l + y))
        .replace(/[\u0000\r\n].*$/g, "");
      i.l += y;
      f.type = String.fromCharCode(i.read_shift(1));
      if (s != 2 && !l) {
        f.offset = i.read_shift(4);
      }
      f.len = i.read_shift(1);
      if (s == 2) {
        f.offset = i.read_shift(2);
      }
      f.dec = i.read_shift(1);
      if (f.name.length) {
        h.push(f);
      }
      if (s != 2) {
        i.l += l ? 13 : 14;
      }
      switch (f.type) {
        case "B":
          if ((!o || f.len != 8) && !!n.WTF) {
            console.log("Skipping " + f.name + ":" + f.type);
          }
          break;
        case "G":
        case "P":
          if (n.WTF) {
            console.log("Skipping " + f.name + ":" + f.type);
          }
          break;
        case "+":
        case "0":
        case "@":
        case "C":
        case "D":
        case "F":
        case "I":
        case "L":
        case "M":
        case "N":
        case "O":
        case "T":
        case "Y":
          break;
        default:
          throw new Error("Unknown Field Type: " + f.type);
      }
    }
    if (i[i.l] !== 13) {
      i.l = u - 1;
    }
    if (i.read_shift(1) !== 13) {
      throw new Error("DBF Terminator not found " + i.l + " " + i[i.l]);
    }
    i.l = u;
    var _ = 0;
    var w = 0;
    r[0] = [];
    w = 0;
    for (; w != h.length; ++w) {
      r[0][w] = h[w].name;
    }
    while (c-- > 0) {
      if (i[i.l] !== 42) {
        ++i.l;
        r[++_] = [];
        w = 0;
        w = 0;
        for (; w != h.length; ++w) {
          var b = i.slice(i.l, i.l + h[w].len);
          i.l += h[w].len;
          mr(b, 0);
          var v = m.utils.decode(p, b);
          switch (h[w].type) {
            case "C":
              if (v.trim().length) {
                r[_][w] = v.replace(/\s+$/, "");
              }
              break;
            case "D":
              if (v.length === 8) {
                r[_][w] = new Date(
                  +v.slice(0, 4),
                  +v.slice(4, 6) - 1,
                  +v.slice(6, 8),
                );
              } else {
                r[_][w] = v;
              }
              break;
            case "F":
              r[_][w] = parseFloat(v.trim());
              break;
            case "+":
            case "I":
              r[_][w] = l
                ? b.read_shift(-4, "i") ^ -2147483648
                : b.read_shift(4, "i");
              break;
            case "L":
              switch (v.trim().toUpperCase()) {
                case "Y":
                case "T":
                  r[_][w] = true;
                  break;
                case "N":
                case "F":
                  r[_][w] = false;
                  break;
                case "":
                case "?":
                  break;
                default:
                  throw new Error("DBF Unrecognized L:|" + v + "|");
              }
              break;
            case "M":
              if (!a) {
                throw new Error(
                  "DBF Unexpected MEMO for type " + s.toString(16),
                );
              }
              r[_][w] =
                "##MEMO##" + (l ? parseInt(v.trim(), 10) : b.read_shift(4));
              break;
            case "N":
              v = v.replace(/\u0000/g, "").trim();
              if (v && v != ".") {
                r[_][w] = +v || 0;
              }
              break;
            case "@":
              r[_][w] = new Date(b.read_shift(-8, "f") - 62135683200000);
              break;
            case "T":
              r[_][w] = new Date(
                (b.read_shift(4) - 2440588) * 86400000 + b.read_shift(4),
              );
              break;
            case "Y":
              r[_][w] =
                b.read_shift(4, "i") / 10000 +
                (b.read_shift(4, "i") / 10000) * Math.pow(2, 32);
              break;
            case "O":
              r[_][w] = -b.read_shift(-8, "f");
              break;
            case "B":
              if (o && h[w].len == 8) {
                r[_][w] = b.read_shift(8, "f");
                break;
              }
            case "G":
            case "P":
              b.l += h[w].len;
              break;
            case "0":
              if (h[w].name === "_NullFlags") {
                break;
              }
            default:
              throw new Error("DBF Unsupported data type " + h[w].type);
          }
        }
      } else {
        i.l += d;
      }
    }
    if (s != 2 && i.l < i.length && i[i.l++] != 26) {
      throw new Error(
        "DBF EOF Marker missing " +
          (i.l - 1) +
          " of " +
          i.length +
          " " +
          i[i.l - 1].toString(16),
      );
    }
    if (n && n.sheetRows) {
      r = r.slice(0, n.sheetRows);
    }
    n.DBF = h;
    return r;
  }
  function r(e, t) {
    var r = t || {};
    r.dateNF ||= "yyyymmdd";
    var i = Vr(n(e, r), r);
    i["!cols"] = r.DBF.map(function (e) {
      return {
        wch: e.len,
        DBF: e,
      };
    });
    delete r.DBF;
    return i;
  }
  function i(e, t) {
    try {
      return Br(r(e, t), t);
    } catch (n) {
      if (t && t.WTF) {
        throw n;
      }
    }
    return {
      SheetNames: [],
      Sheets: {},
    };
  }
  var a = {
    B: 8,
    C: 250,
    L: 1,
    D: 8,
    "?": 0,
    "": 0,
  };
  function o(e, n) {
    var r = n || {};
    if (+r.codepage >= 0) {
      u(+r.codepage);
    }
    if (r.type == "string") {
      throw new Error("Cannot write DBF to JS string");
    }
    var i = wr();
    var o = bw(e, {
      header: 1,
      raw: true,
      cellDates: true,
    });
    var l = o[0];
    var c = o.slice(1);
    var d = e["!cols"] || [];
    var p = 0;
    var h = 0;
    var f = 0;
    var m = 1;
    for (p = 0; p < l.length; ++p) {
      if (((d[p] || {}).DBF || {}).name) {
        l[p] = d[p].DBF.name;
        ++f;
      } else if (l[p] != null) {
        ++f;
        if (typeof l[p] === "number") {
          l[p] = l[p].toString(10);
        }
        if (typeof l[p] !== "string") {
          throw new Error(
            "DBF Invalid column name " + l[p] + " |" + typeof l[p] + "|",
          );
        }
        if (l.indexOf(l[p]) !== p) {
          for (h = 0; h < 1024; ++h) {
            if (l.indexOf(l[p] + "_" + h) == -1) {
              l[p] += "_" + h;
              break;
            }
          }
        }
      }
    }
    var g = jr(e["!ref"]);
    var y = [];
    var _ = [];
    var w = [];
    for (p = 0; p <= g.e.c - g.s.c; ++p) {
      var b = "";
      var v = "";
      var k = 0;
      var S = [];
      for (h = 0; h < c.length; ++h) {
        if (c[h][p] != null) {
          S.push(c[h][p]);
        }
      }
      if (S.length != 0 && l[p] != null) {
        for (h = 0; h < S.length; ++h) {
          switch (typeof S[h]) {
            case "number":
              v = "B";
              break;
            case "string":
              v = "C";
              break;
            case "boolean":
              v = "L";
              break;
            case "object":
              v = S[h] instanceof Date ? "D" : "C";
              break;
            default:
              v = "C";
          }
          k = Math.max(k, String(S[h]).length);
          b = b && b != v ? "C" : v;
        }
        if (k > 250) {
          k = 250;
        }
        v = ((d[p] || {}).DBF || {}).type;
        if (v == "C" && d[p].DBF.len > k) {
          k = d[p].DBF.len;
        }
        if (b == "B" && v == "N") {
          b = "N";
          w[p] = d[p].DBF.dec;
          k = d[p].DBF.len;
        }
        _[p] = b == "C" || v == "N" ? k : a[b] || 0;
        m += _[p];
        y[p] = b;
      } else {
        y[p] = "?";
      }
    }
    var x = i.next(32);
    x.write_shift(4, 318902576);
    x.write_shift(4, c.length);
    x.write_shift(2, 296 + f * 32);
    x.write_shift(2, m);
    p = 0;
    for (; p < 4; ++p) {
      x.write_shift(4, 0);
    }
    x.write_shift(4, (+t[s] || 3) << 8);
    p = 0;
    h = 0;
    for (; p < l.length; ++p) {
      if (l[p] != null) {
        var C = i.next(32);
        var E = (l[p].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
        C.write_shift(1, E, "sbcs");
        C.write_shift(1, y[p] == "?" ? "C" : y[p], "sbcs");
        C.write_shift(4, h);
        C.write_shift(1, _[p] || a[y[p]] || 0);
        C.write_shift(1, w[p] || 0);
        C.write_shift(1, 2);
        C.write_shift(4, 0);
        C.write_shift(1, 0);
        C.write_shift(4, 0);
        C.write_shift(4, 0);
        h += _[p] || a[y[p]] || 0;
      }
    }
    var I = i.next(264);
    I.write_shift(4, 13);
    p = 0;
    for (; p < 65; ++p) {
      I.write_shift(4, 0);
    }
    for (p = 0; p < c.length; ++p) {
      var T = i.next(m);
      T.write_shift(1, 0);
      h = 0;
      for (; h < l.length; ++h) {
        if (l[h] != null) {
          switch (y[h]) {
            case "L":
              T.write_shift(1, c[p][h] == null ? 63 : c[p][h] ? 84 : 70);
              break;
            case "B":
              T.write_shift(8, c[p][h] || 0, "f");
              break;
            case "N":
              var A = "0";
              if (typeof c[p][h] == "number") {
                A = c[p][h].toFixed(w[h] || 0);
              }
              f = 0;
              for (; f < _[h] - A.length; ++f) {
                T.write_shift(1, 32);
              }
              T.write_shift(1, A, "sbcs");
              break;
            case "D":
              if (c[p][h]) {
                T.write_shift(
                  4,
                  ("0000" + c[p][h].getFullYear()).slice(-4),
                  "sbcs",
                );
                T.write_shift(
                  2,
                  ("00" + (c[p][h].getMonth() + 1)).slice(-2),
                  "sbcs",
                );
                T.write_shift(2, ("00" + c[p][h].getDate()).slice(-2), "sbcs");
              } else {
                T.write_shift(8, "00000000", "sbcs");
              }
              break;
            case "C":
              var P = String(c[p][h] ?? "").slice(0, _[h]);
              T.write_shift(1, P, "sbcs");
              f = 0;
              for (; f < _[h] - P.length; ++f) {
                T.write_shift(1, 32);
              }
              break;
          }
        }
      }
    }
    i.next(1).write_shift(1, 26);
    return i.end();
  }
  return {
    to_workbook: i,
    to_sheet: r,
    from_sheet: o,
  };
})();
var xl = (function () {
  var e = {
    AA: "À",
    BA: "Á",
    CA: "Â",
    DA: 195,
    HA: "Ä",
    JA: 197,
    AE: "È",
    BE: "É",
    CE: "Ê",
    HE: "Ë",
    AI: "Ì",
    BI: "Í",
    CI: "Î",
    HI: "Ï",
    AO: "Ò",
    BO: "Ó",
    CO: "Ô",
    DO: 213,
    HO: "Ö",
    AU: "Ù",
    BU: "Ú",
    CU: "Û",
    HU: "Ü",
    Aa: "à",
    Ba: "á",
    Ca: "â",
    Da: 227,
    Ha: "ä",
    Ja: 229,
    Ae: "è",
    Be: "é",
    Ce: "ê",
    He: "ë",
    Ai: "ì",
    Bi: "í",
    Ci: "î",
    Hi: "ï",
    Ao: "ò",
    Bo: "ó",
    Co: "ô",
    Do: 245,
    Ho: "ö",
    Au: "ù",
    Bu: "ú",
    Cu: "û",
    Hu: "ü",
    KC: "Ç",
    Kc: "ç",
    q: "æ",
    z: "œ",
    a: "Æ",
    j: "Œ",
    DN: 209,
    Dn: 241,
    Hy: 255,
    S: 169,
    c: 170,
    R: 174,
    "B ": 180,
    0: 176,
    1: 177,
    2: 178,
    3: 179,
    5: 181,
    6: 182,
    7: 183,
    Q: 185,
    k: 186,
    b: 208,
    i: 216,
    l: 222,
    s: 240,
    y: 248,
    "!": 161,
    '"': 162,
    "#": 163,
    "(": 164,
    "%": 165,
    "'": 167,
    "H ": 168,
    "+": 171,
    ";": 187,
    "<": 188,
    "=": 189,
    ">": 190,
    "?": 191,
    "{": 223,
  };
  var t = new RegExp(
    "N(" +
      st(e)
        .join("|")
        .replace(/\|\|\|/, "|\\||")
        .replace(/([?()+])/g, "\\$1") +
      "|\\|)",
    "gm",
  );
  function n(t, n) {
    var r = e[n];
    if (typeof r == "number") {
      return _(r);
    } else {
      return r;
    }
  }
  function r(e, t, n) {
    var r = ((t.charCodeAt(0) - 32) << 4) | (n.charCodeAt(0) - 48);
    if (r == 59) {
      return e;
    } else {
      return _(r);
    }
  }
  function i(e, t) {
    switch (t.type) {
      case "base64":
        return s(x(e), t);
      case "binary":
        return s(e, t);
      case "buffer":
        return s(C && Buffer.isBuffer(e) ? e.toString("binary") : D(e), t);
      case "array":
        return s(vt(e), t);
    }
    throw new Error("Unrecognized type " + t.type);
  }
  function s(e, i) {
    var s;
    var a = e.split(/[\n\r]+/);
    var o = -1;
    var l = -1;
    var c = 0;
    var d = 0;
    var p = [];
    var h = [];
    var f = null;
    var g = {};
    var y = [];
    var _ = [];
    var w = [];
    var b = 0;
    for (+i.codepage >= 0 && u(+i.codepage); c !== a.length; ++c) {
      b = 0;
      var v;
      var k = a[c]
        .trim()
        .replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, r)
        .replace(t, n);
      var S = k
        .replace(/;;/g, "\0")
        .split(";")
        .map(function (e) {
          return e.replace(/\u0000/g, ";");
        });
      var x = S[0];
      if (k.length > 0) {
        switch (x) {
          case "ID":
            break;
          case "E":
            break;
          case "B":
            break;
          case "O":
            break;
          case "W":
            break;
          case "P":
            if (S[1].charAt(0) == "P") {
              h.push(k.slice(3).replace(/;;/g, ";"));
            }
            break;
          case "C":
            var C = false;
            var E = false;
            var I = false;
            var T = false;
            var A = -1;
            var P = -1;
            for (d = 1; d < S.length; ++d) {
              switch (S[d].charAt(0)) {
                case "A":
                  break;
                case "X":
                  l = parseInt(S[d].slice(1)) - 1;
                  E = true;
                  break;
                case "Y":
                  o = parseInt(S[d].slice(1)) - 1;
                  if (!E) {
                    l = 0;
                  }
                  s = p.length;
                  for (; s <= o; ++s) {
                    p[s] = [];
                  }
                  break;
                case "K":
                  v = S[d].slice(1);
                  if (v.charAt(0) === '"') {
                    v = v.slice(1, v.length - 1);
                  } else if (v === "TRUE") {
                    v = true;
                  } else if (v === "FALSE") {
                    v = false;
                  } else if (isNaN(xt(v))) {
                    if (!isNaN(Et(v).getDate())) {
                      v = bt(v);
                    }
                  } else {
                    v = xt(v);
                    if (f !== null && je(f)) {
                      v = mt(v);
                    }
                  }
                  if (
                    typeof m !== "undefined" &&
                    typeof v == "string" &&
                    (i || {}).type != "string" &&
                    (i || {}).codepage
                  ) {
                    v = m.utils.decode(i.codepage, v);
                  }
                  C = true;
                  break;
                case "E":
                  T = true;
                  var D = Id(S[d].slice(1), {
                    r: o,
                    c: l,
                  });
                  p[o][l] = [p[o][l], D];
                  break;
                case "S":
                  I = true;
                  p[o][l] = [p[o][l], "S5S"];
                  break;
                case "G":
                  break;
                case "R":
                  A = parseInt(S[d].slice(1)) - 1;
                  break;
                case "C":
                  P = parseInt(S[d].slice(1)) - 1;
                  break;
                default:
                  if (i && i.WTF) {
                    throw new Error("SYLK bad record " + k);
                  }
              }
            }
            if (C) {
              if (p[o][l] && p[o][l].length == 2) {
                p[o][l][0] = v;
              } else {
                p[o][l] = v;
              }
              f = null;
            }
            if (I) {
              if (T) {
                throw new Error("SYLK shared formula cannot have own formula");
              }
              var M = A > -1 && p[A][P];
              if (!M || !M[1]) {
                throw new Error("SYLK shared formula cannot find base");
              }
              p[o][l][1] = Pd(M[1], {
                r: o - A,
                c: l - P,
              });
            }
            break;
          case "F":
            var O = 0;
            for (d = 1; d < S.length; ++d) {
              switch (S[d].charAt(0)) {
                case "X":
                  l = parseInt(S[d].slice(1)) - 1;
                  ++O;
                  break;
                case "Y":
                  o = parseInt(S[d].slice(1)) - 1;
                  s = p.length;
                  for (; s <= o; ++s) {
                    p[s] = [];
                  }
                  break;
                case "M":
                  b = parseInt(S[d].slice(1)) / 20;
                  break;
                case "F":
                  break;
                case "G":
                  break;
                case "P":
                  f = h[parseInt(S[d].slice(1))];
                  break;
                case "S":
                  break;
                case "D":
                  break;
                case "N":
                  break;
                case "W":
                  w = S[d].slice(1).split(" ");
                  s = parseInt(w[0], 10);
                  for (; s <= parseInt(w[1], 10); ++s) {
                    b = parseInt(w[2], 10);
                    _[s - 1] =
                      b === 0
                        ? {
                            hidden: true,
                          }
                        : {
                            wch: b,
                          };
                    Mc(_[s - 1]);
                  }
                  break;
                case "C":
                  l = parseInt(S[d].slice(1)) - 1;
                  _[l] ||= {};
                  break;
                case "R":
                  o = parseInt(S[d].slice(1)) - 1;
                  y[o] ||= {};
                  if (b > 0) {
                    y[o].hpt = b;
                    y[o].hpx = Nc(b);
                  } else if (b === 0) {
                    y[o].hidden = true;
                  }
                  break;
                default:
                  if (i && i.WTF) {
                    throw new Error("SYLK bad record " + k);
                  }
              }
            }
            if (O < 1) {
              f = null;
            }
            break;
          default:
            if (i && i.WTF) {
              throw new Error("SYLK bad record " + k);
            }
        }
      }
    }
    if (y.length > 0) {
      g["!rows"] = y;
    }
    if (_.length > 0) {
      g["!cols"] = _;
    }
    if (i && i.sheetRows) {
      p = p.slice(0, i.sheetRows);
    }
    return [p, g];
  }
  function a(e, t) {
    var n = i(e, t);
    var r = n[0];
    var s = n[1];
    var a = Vr(r, t);
    st(s).forEach(function (e) {
      a[e] = s[e];
    });
    return a;
  }
  function o(e, t) {
    return Br(a(e, t), t);
  }
  function l(e, t, n, r) {
    var i = "C;Y" + (n + 1) + ";X" + (r + 1) + ";K";
    switch (e.t) {
      case "n":
        i += e.v || 0;
        if (e.f && !e.F) {
          i +=
            ";E" +
            Ad(e.f, {
              r: n,
              c: r,
            });
        }
        break;
      case "b":
        i += e.v ? "TRUE" : "FALSE";
        break;
      case "e":
        i += e.w || e.v;
        break;
      case "d":
        i += '"' + (e.w || e.v) + '"';
        break;
      case "s":
        i += '"' + e.v.replace(/"/g, "").replace(/;/g, ";;") + '"';
        break;
    }
    return i;
  }
  function c(e, t) {
    t.forEach(function (t, n) {
      var r = "F;W" + (n + 1) + " " + (n + 1) + " ";
      if (t.hidden) {
        r += "0";
      } else {
        if (typeof t.width == "number" && !t.wpx) {
          t.wpx = Ic(t.width);
        }
        if (typeof t.wpx == "number" && !t.wch) {
          t.wch = Tc(t.wpx);
        }
        if (typeof t.wch == "number") {
          r += Math.round(t.wch);
        }
      }
      if (r.charAt(r.length - 1) != " ") {
        e.push(r);
      }
    });
  }
  function d(e, t) {
    t.forEach(function (t, n) {
      var r = "F;";
      if (t.hidden) {
        r += "M0;";
      } else if (t.hpt) {
        r += "M" + t.hpt * 20 + ";";
      } else if (t.hpx) {
        r += "M" + Rc(t.hpx) * 20 + ";";
      }
      if (r.length > 2) {
        e.push(r + "R" + (n + 1));
      }
    });
  }
  function p(e, t) {
    var n;
    var r = ["ID;PWXL;N;E"];
    var i = [];
    var s = jr(e["!ref"]);
    var a = Array.isArray(e);
    var o = "\r\n";
    r.push("P;PGeneral");
    r.push("F;P0;DG0G8;M255");
    if (e["!cols"]) {
      c(r, e["!cols"]);
    }
    if (e["!rows"]) {
      d(r, e["!rows"]);
    }
    r.push(
      "B;Y" +
        (s.e.r - s.s.r + 1) +
        ";X" +
        (s.e.c - s.s.c + 1) +
        ";D" +
        [s.s.c, s.s.r, s.e.c, s.e.r].join(" "),
    );
    for (var u = s.s.r; u <= s.e.r; ++u) {
      for (var p = s.s.c; p <= s.e.c; ++p) {
        var h = Rr({
          r: u,
          c: p,
        });
        n = a ? (e[u] || [])[p] : e[h];
        if (n && (n.v != null || (n.f && !n.F))) {
          i.push(l(n, e, u, p, t));
        }
      }
    }
    return r.join(o) + o + i.join(o) + o + "E" + o;
  }
  e["|"] = 254;
  return {
    to_workbook: o,
    to_sheet: a,
    from_sheet: p,
  };
})();
var Cl = (function () {
  function e(e, n) {
    switch (n.type) {
      case "base64":
        return t(x(e), n);
      case "binary":
        return t(e, n);
      case "buffer":
        return t(C && Buffer.isBuffer(e) ? e.toString("binary") : D(e), n);
      case "array":
        return t(vt(e), n);
    }
    throw new Error("Unrecognized type " + n.type);
  }
  function t(e, t) {
    for (
      var n = e.split("\n"), r = -1, i = -1, s = 0, a = [];
      s !== n.length;
      ++s
    ) {
      if (n[s].trim() !== "BOT") {
        if (!(r < 0)) {
          var o = n[s].trim().split(",");
          var l = o[0];
          var c = o[1];
          ++s;
          var u = n[s] || "";
          while ((u.match(/["]/g) || []).length & 1 && s < n.length - 1) {
            u += "\n" + n[++s];
          }
          u = u.trim();
          switch (+l) {
            case -1:
              if (u === "BOT") {
                a[++r] = [];
                i = 0;
                continue;
              }
              if (u !== "EOD") {
                throw new Error("Unrecognized DIF special command " + u);
              }
              break;
            case 0:
              if (u === "TRUE") {
                a[r][i] = true;
              } else if (u === "FALSE") {
                a[r][i] = false;
              } else if (isNaN(xt(c))) {
                if (isNaN(Et(c).getDate())) {
                  a[r][i] = c;
                } else {
                  a[r][i] = bt(c);
                }
              } else {
                a[r][i] = xt(c);
              }
              ++i;
              break;
            case 1:
              u = u.slice(1, u.length - 1);
              u = u.replace(/""/g, '"');
              if (v && u && u.match(/^=".*"$/)) {
                u = u.slice(2, -1);
              }
              a[r][i++] = u !== "" ? u : null;
              break;
          }
          if (u === "EOD") {
            break;
          }
        }
      } else {
        a[++r] = [];
        i = 0;
      }
    }
    if (t && t.sheetRows) {
      a = a.slice(0, t.sheetRows);
    }
    return a;
  }
  function n(t, n) {
    return Vr(e(t, n), n);
  }
  function r(e, t) {
    return Br(n(e, t), t);
  }
  var i = (function () {
    function e(e, t, n, r, i) {
      e.push(t);
      e.push(n + "," + r);
      e.push('"' + i.replace(/"/g, '""') + '"');
    }
    function t(e, t, n, r) {
      e.push(t + "," + n);
      e.push(t == 1 ? '"' + r.replace(/"/g, '""') + '"' : r);
    }
    return function (n) {
      var r;
      var i = [];
      var s = jr(n["!ref"]);
      var a = Array.isArray(n);
      e(i, "TABLE", 0, 1, "sheetjs");
      e(i, "VECTORS", 0, s.e.r - s.s.r + 1, "");
      e(i, "TUPLES", 0, s.e.c - s.s.c + 1, "");
      e(i, "DATA", 0, 0, "");
      for (var o = s.s.r; o <= s.e.r; ++o) {
        t(i, -1, 0, "BOT");
        for (var l = s.s.c; l <= s.e.c; ++l) {
          var c = Rr({
            r: o,
            c: l,
          });
          r = a ? (n[o] || [])[l] : n[c];
          if (r) {
            switch (r.t) {
              case "n":
                var u = v ? r.w : r.v;
                if (!u && r.v != null) {
                  u = r.v;
                }
                if (u == null) {
                  if (v && r.f && !r.F) {
                    t(i, 1, 0, "=" + r.f);
                  } else {
                    t(i, 1, 0, "");
                  }
                } else {
                  t(i, 0, u, "V");
                }
                break;
              case "b":
                t(i, 0, r.v ? 1 : 0, r.v ? "TRUE" : "FALSE");
                break;
              case "s":
                t(i, 1, 0, !v || isNaN(r.v) ? r.v : '="' + r.v + '"');
                break;
              case "d":
                r.w ||= Ve(r.z || Y[14], dt(bt(r.v)));
                if (v) {
                  t(i, 0, r.w, "V");
                } else {
                  t(i, 1, 0, r.w);
                }
                break;
              default:
                t(i, 1, 0, "");
            }
          } else {
            t(i, 1, 0, "");
          }
        }
      }
      t(i, -1, 0, "EOD");
      var d = "\r\n";
      var p = i.join(d);
      return p;
    };
  })();
  return {
    to_workbook: r,
    to_sheet: n,
    from_sheet: i,
  };
})();
var El = (function () {
  function e(e) {
    return e.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, "\n");
  }
  function t(e) {
    return e.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
  }
  function n(t, n) {
    for (
      var r = t.split("\n"), i = -1, s = -1, a = 0, o = [];
      a !== r.length;
      ++a
    ) {
      var l = r[a].trim().split(":");
      if (l[0] === "cell") {
        var c = Lr(l[1]);
        if (o.length <= c.r) {
          for (i = o.length; i <= c.r; ++i) {
            o[i] ||= [];
          }
        }
        i = c.r;
        s = c.c;
        switch (l[2]) {
          case "t":
            o[i][s] = e(l[3]);
            break;
          case "v":
            o[i][s] = +l[3];
            break;
          case "vtf":
            var u = l[l.length - 1];
          case "vtc":
            switch (l[3]) {
              case "nl":
                o[i][s] = !!+l[4];
                break;
              default:
                o[i][s] = +l[4];
                break;
            }
            if (l[2] == "vtf") {
              o[i][s] = [o[i][s], u];
            }
        }
      }
    }
    if (n && n.sheetRows) {
      o = o.slice(0, n.sheetRows);
    }
    return o;
  }
  function r(e, t) {
    return Vr(n(e, t), t);
  }
  function i(e, t) {
    return Br(r(e, t), t);
  }
  var s = [
    "socialcalc:version:1.5",
    "MIME-Version: 1.0",
    "Content-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave",
  ].join("\n");
  var a =
    [
      "--SocialCalcSpreadsheetControlSave",
      "Content-type: text/plain; charset=UTF-8",
    ].join("\n") + "\n";
  var o = ["# SocialCalc Spreadsheet Control Save", "part:sheet"].join("\n");
  var l = "--SocialCalcSpreadsheetControlSave--";
  function c(e) {
    if (!e || !e["!ref"]) {
      return "";
    }
    var n;
    var r = [];
    var i = [];
    var s = "";
    for (
      var a = Nr(e["!ref"]), o = Array.isArray(e), l = a.s.r;
      l <= a.e.r;
      ++l
    ) {
      for (var c = a.s.c; c <= a.e.c; ++c) {
        s = Rr({
          r: l,
          c: c,
        });
        n = o ? (e[l] || [])[c] : e[s];
        if (n && n.v != null && n.t !== "z") {
          i = ["cell", s, "t"];
          switch (n.t) {
            case "s":
            case "str":
              i.push(t(n.v));
              break;
            case "n":
              if (n.f) {
                i[2] = "vtf";
                i[3] = "n";
                i[4] = n.v;
                i[5] = t(n.f);
              } else {
                i[2] = "v";
                i[3] = n.v;
              }
              break;
            case "b":
              i[2] = "vt" + (n.f ? "f" : "c");
              i[3] = "nl";
              i[4] = n.v ? "1" : "0";
              i[5] = t(n.f || (n.v ? "TRUE" : "FALSE"));
              break;
            case "d":
              var u = dt(bt(n.v));
              i[2] = "vtc";
              i[3] = "nd";
              i[4] = "" + u;
              i[5] = n.w || Ve(n.z || Y[14], u);
              break;
            case "e":
              continue;
          }
          r.push(i.join(":"));
        }
      }
    }
    r.push(
      "sheet:c:" + (a.e.c - a.s.c + 1) + ":r:" + (a.e.r - a.s.r + 1) + ":tvf:1",
    );
    r.push("valueformat:1:text-wiki");
    return r.join("\n");
  }
  function u(e) {
    return [s, a, o, a, c(e), l].join("\n");
  }
  return {
    to_workbook: i,
    to_sheet: r,
    from_sheet: u,
  };
})();
var Il = (function () {
  function e(e, t, n, r, i) {
    if (i.raw) {
      t[n][r] = e;
    } else if (e !== "") {
      if (e === "TRUE") {
        t[n][r] = true;
      } else if (e === "FALSE") {
        t[n][r] = false;
      } else if (isNaN(xt(e))) {
        if (isNaN(Et(e).getDate())) {
          t[n][r] = e;
        } else {
          t[n][r] = bt(e);
        }
      } else {
        t[n][r] = xt(e);
      }
    }
  }
  function t(t, n) {
    var r = n || {};
    var i = [];
    if (!t || t.length === 0) {
      return i;
    }
    var s = t.split(/[\r\n]/);
    var a = s.length - 1;
    while (a >= 0 && s[a].length === 0) {
      --a;
    }
    var o = 10;
    var l = 0;
    for (var c = 0; c <= a; ++c) {
      l = s[c].indexOf(" ");
      if (l == -1) {
        l = s[c].length;
      } else {
        l++;
      }
      o = Math.max(o, l);
    }
    for (c = 0; c <= a; ++c) {
      i[c] = [];
      var u = 0;
      e(s[c].slice(0, o).trim(), i, c, u, r);
      u = 1;
      for (; u <= (s[c].length - o) / 10 + 1; ++u) {
        e(s[c].slice(o + (u - 1) * 10, o + u * 10).trim(), i, c, u, r);
      }
    }
    if (r.sheetRows) {
      i = i.slice(0, r.sheetRows);
    }
    return i;
  }
  var n = {
    44: ",",
    9: "\t",
    59: ";",
    124: "|",
  };
  var r = {
    44: 3,
    9: 2,
    59: 1,
    124: 0,
  };
  function i(e) {
    var t = {};
    var i = false;
    for (var s = 0, a = 0; s < e.length; ++s) {
      if ((a = e.charCodeAt(s)) == 34) {
        i = !i;
      } else if (!i && a in n) {
        t[a] = (t[a] || 0) + 1;
      }
    }
    a = [];
    for (s in t) {
      if (Object.prototype.hasOwnProperty.call(t, s)) {
        a.push([t[s], s]);
      }
    }
    if (!a.length) {
      t = r;
      for (s in t) {
        if (Object.prototype.hasOwnProperty.call(t, s)) {
          a.push([t[s], s]);
        }
      }
    }
    a.sort(function (e, t) {
      return e[0] - t[0] || r[e[1]] - r[t[1]];
    });
    return n[a.pop()[1]] || 44;
  }
  function s(e, t) {
    var n = t || {};
    var r = "";
    if (b != null && n.dense == null) {
      n.dense = b;
    }
    var s = n.dense ? [] : {};
    var a = {
      s: {
        c: 0,
        r: 0,
      },
      e: {
        c: 0,
        r: 0,
      },
    };
    if (e.slice(0, 4) == "sep=") {
      if (e.charCodeAt(5) == 13 && e.charCodeAt(6) == 10) {
        r = e.charAt(4);
        e = e.slice(7);
      } else if (e.charCodeAt(5) == 13 || e.charCodeAt(5) == 10) {
        r = e.charAt(4);
        e = e.slice(6);
      } else {
        r = i(e.slice(0, 1024));
      }
    } else {
      r = n && n.FS ? n.FS : i(e.slice(0, 1024));
    }
    var o = 0;
    var l = 0;
    var c = 0;
    var u = 0;
    var d = 0;
    var p = r.charCodeAt(0);
    var h = false;
    var f = 0;
    var m = e.charCodeAt(0);
    e = e.replace(/\r\n/gm, "\n");
    var g = n.dateNF != null ? Xe(n.dateNF) : null;
    function y() {
      var t = e.slice(u, d);
      var r = {};
      if (t.charAt(0) == '"' && t.charAt(t.length - 1) == '"') {
        t = t.slice(1, -1).replace(/""/g, '"');
      }
      if (t.length === 0) {
        r.t = "z";
      } else if (n.raw) {
        r.t = "s";
        r.v = t;
      } else if (t.trim().length === 0) {
        r.t = "s";
        r.v = t;
      } else if (t.charCodeAt(0) == 61) {
        if (t.charCodeAt(1) == 34 && t.charCodeAt(t.length - 1) == 34) {
          r.t = "s";
          r.v = t.slice(2, -1).replace(/""/g, '"');
        } else if (Md(t)) {
          r.t = "n";
          r.f = t.slice(1);
        } else {
          r.t = "s";
          r.v = t;
        }
      } else if (t == "TRUE") {
        r.t = "b";
        r.v = true;
      } else if (t == "FALSE") {
        r.t = "b";
        r.v = false;
      } else if (isNaN((c = xt(t)))) {
        if (!isNaN(Et(t).getDate()) || (g && t.match(g))) {
          r.z = n.dateNF || Y[14];
          var i = 0;
          if (g && t.match(g)) {
            t = Ye(t, n.dateNF, t.match(g) || []);
            i = 1;
          }
          if (n.cellDates) {
            r.t = "d";
            r.v = bt(t, i);
          } else {
            r.t = "n";
            r.v = dt(bt(t, i));
          }
          if (n.cellText !== false) {
            r.w = Ve(r.z, r.v instanceof Date ? dt(r.v) : r.v);
          }
          if (!n.cellNF) {
            delete r.z;
          }
        } else {
          r.t = "s";
          r.v = t;
        }
      } else {
        r.t = "n";
        if (n.cellText !== false) {
          r.w = t;
        }
        r.v = c;
      }
      if (r.t != "z") {
        if (n.dense) {
          s[o] ||= [];
          s[o][l] = r;
        } else {
          s[
            Rr({
              c: l,
              r: o,
            })
          ] = r;
        }
      }
      u = d + 1;
      m = e.charCodeAt(u);
      if (a.e.c < l) {
        a.e.c = l;
      }
      if (a.e.r < o) {
        a.e.r = o;
      }
      if (f == p) {
        ++l;
      } else {
        l = 0;
        ++o;
        if (n.sheetRows && n.sheetRows <= o) {
          return true;
        }
      }
    }
    e: for (; d < e.length; ++d) {
      switch ((f = e.charCodeAt(d))) {
        case 34:
          if (m === 34) {
            h = !h;
          }
          break;
        case p:
        case 10:
        case 13:
          if (!h && y()) {
            break e;
          }
          break;
        default:
          break;
      }
    }
    if (d - u > 0) {
      y();
    }
    s["!ref"] = qr(a);
    return s;
  }
  function a(e, n) {
    if (n && n.PRN) {
      if (
        n.FS ||
        e.slice(0, 4) == "sep=" ||
        e.indexOf("\t") >= 0 ||
        e.indexOf(",") >= 0 ||
        e.indexOf(";") >= 0
      ) {
        return s(e, n);
      } else {
        return Vr(t(e, n), n);
      }
    } else {
      return s(e, n);
    }
  }
  function o(e, t) {
    var n = "";
    var r = t.type == "string" ? [0, 0, 0, 0] : G_(e, t);
    switch (t.type) {
      case "base64":
        n = x(e);
        break;
      case "binary":
        n = e;
        break;
      case "buffer":
        n =
          t.codepage == 65001
            ? e.toString("utf8")
            : t.codepage && typeof m !== "undefined"
              ? m.utils.decode(t.codepage, e)
              : C && Buffer.isBuffer(e)
                ? e.toString("binary")
                : D(e);
        break;
      case "array":
        n = vt(e);
        break;
      case "string":
        n = e;
        break;
      default:
        throw new Error("Unrecognized type " + t.type);
    }
    if (r[0] == 239 && r[1] == 187 && r[2] == 191) {
      n = fn(n.slice(3));
    } else if (
      t.type != "string" &&
      t.type != "buffer" &&
      t.codepage == 65001
    ) {
      n = fn(n);
    } else if (t.type == "binary" && typeof m !== "undefined" && t.codepage) {
      n = m.utils.decode(t.codepage, m.utils.encode(28591, n));
    }
    if (n.slice(0, 19) == "socialcalc:version:") {
      return El.to_sheet(t.type == "string" ? n : fn(n), t);
    } else {
      return a(n, t);
    }
  }
  function l(e, t) {
    return Br(o(e, t), t);
  }
  function c(e) {
    var t;
    var n = [];
    for (
      var r = jr(e["!ref"]), i = Array.isArray(e), s = r.s.r;
      s <= r.e.r;
      ++s
    ) {
      var a = [];
      for (var o = r.s.c; o <= r.e.c; ++o) {
        var l = Rr({
          r: s,
          c: o,
        });
        t = i ? (e[s] || [])[o] : e[l];
        if (t && t.v != null) {
          var c = (t.w || (Ur(t), t.w) || "").slice(0, 10);
          while (c.length < 10) {
            c += " ";
          }
          a.push(c + (o === 0 ? " " : ""));
        } else {
          a.push("          ");
        }
      }
      n.push(a.join(""));
    }
    return n.join("\n");
  }
  return {
    to_workbook: l,
    to_sheet: o,
    from_sheet: c,
  };
})();
function Tl(e, t) {
  var n = t || {};
  var r = !!n.WTF;
  n.WTF = true;
  try {
    var i = xl.to_workbook(e, n);
    n.WTF = r;
    return i;
  } catch (s) {
    n.WTF = r;
    if (!s.message.match(/SYLK bad record ID/) && r) {
      throw s;
    }
    return Il.to_workbook(e, t);
  }
}
var Al = (function () {
  function e(e, t, n) {
    if (e) {
      mr(e, e.l || 0);
      var r = n.Enum || U;
      while (e.l < e.length) {
        var i = e.read_shift(2);
        var s = r[i] || r[65535];
        var a = e.read_shift(2);
        var o = e.l + a;
        var l = s.f && s.f(e, a, n);
        e.l = o;
        if (t(l, s, i)) {
          return;
        }
      }
    }
  }
  function t(e, t) {
    switch (t.type) {
      case "base64":
        return n(A(x(e)), t);
      case "binary":
        return n(A(e), t);
      case "buffer":
      case "array":
        return n(e, t);
    }
    throw "Unsupported type " + t.type;
  }
  function n(t, n) {
    if (!t) {
      return t;
    }
    var r = n || {};
    if (b != null && r.dense == null) {
      r.dense = b;
    }
    var i = r.dense ? [] : {};
    var s = "Sheet1";
    var a = "";
    var o = 0;
    var l = {};
    var c = [];
    var u = [];
    var d = {
      s: {
        r: 0,
        c: 0,
      },
      e: {
        r: 0,
        c: 0,
      },
    };
    var p = r.sheetRows || 0;
    if (
      t[2] == 0 &&
      (t[3] == 8 || t[3] == 9) &&
      t.length >= 16 &&
      t[14] == 5 &&
      t[15] === 108
    ) {
      throw new Error("Unsupported Works 3 for Mac file");
    }
    if (t[2] == 2) {
      r.Enum = U;
      e(
        t,
        function (e, t, n) {
          switch (n) {
            case 0:
              r.vers = e;
              if (e >= 4096) {
                r.qpro = true;
              }
              break;
            case 6:
              d = e;
              break;
            case 204:
              if (e) {
                a = e;
              }
              break;
            case 222:
              a = e;
              break;
            case 15:
            case 51:
              if (!r.qpro) {
                e[1].v = e[1].v.slice(1);
              }
            case 13:
            case 14:
            case 16:
              if (
                n == 14 &&
                (e[2] & 112) == 112 &&
                (e[2] & 15) > 1 &&
                (e[2] & 15) < 15
              ) {
                e[1].z = r.dateNF || Y[14];
                if (r.cellDates) {
                  e[1].t = "d";
                  e[1].v = mt(e[1].v);
                }
              }
              if (r.qpro && e[3] > o) {
                i["!ref"] = qr(d);
                l[s] = i;
                c.push(s);
                i = r.dense ? [] : {};
                d = {
                  s: {
                    r: 0,
                    c: 0,
                  },
                  e: {
                    r: 0,
                    c: 0,
                  },
                };
                o = e[3];
                s = a || "Sheet" + (o + 1);
                a = "";
              }
              var u = r.dense ? (i[e[0].r] || [])[e[0].c] : i[Rr(e[0])];
              if (u) {
                u.t = e[1].t;
                u.v = e[1].v;
                if (e[1].z != null) {
                  u.z = e[1].z;
                }
                if (e[1].f != null) {
                  u.f = e[1].f;
                }
                break;
              }
              if (r.dense) {
                i[e[0].r] ||= [];
                i[e[0].r][e[0].c] = e[1];
              } else {
                i[Rr(e[0])] = e[1];
              }
              break;
            default:
          }
        },
        r,
      );
    } else {
      if (t[2] != 26 && t[2] != 14) {
        throw new Error("Unrecognized LOTUS BOF " + t[2]);
      }
      r.Enum = B;
      if (t[2] == 14) {
        r.qpro = true;
        t.l = 0;
      }
      e(
        t,
        function (e, t, n) {
          switch (n) {
            case 204:
              s = e;
              break;
            case 22:
              e[1].v = e[1].v.slice(1);
            case 23:
            case 24:
            case 25:
            case 37:
            case 39:
            case 40:
              if (e[3] > o) {
                i["!ref"] = qr(d);
                l[s] = i;
                c.push(s);
                i = r.dense ? [] : {};
                d = {
                  s: {
                    r: 0,
                    c: 0,
                  },
                  e: {
                    r: 0,
                    c: 0,
                  },
                };
                o = e[3];
                s = "Sheet" + (o + 1);
              }
              if (p > 0 && e[0].r >= p) {
                break;
              }
              if (r.dense) {
                i[e[0].r] ||= [];
                i[e[0].r][e[0].c] = e[1];
              } else {
                i[Rr(e[0])] = e[1];
              }
              if (d.e.c < e[0].c) {
                d.e.c = e[0].c;
              }
              if (d.e.r < e[0].r) {
                d.e.r = e[0].r;
              }
              break;
            case 27:
              if (e[14000]) {
                u[e[14000][0]] = e[14000][1];
              }
              break;
            case 1537:
              u[e[0]] = e[1];
              if (e[0] == o) {
                s = e[1];
              }
              break;
            default:
              break;
          }
        },
        r,
      );
    }
    i["!ref"] = qr(d);
    l[a || s] = i;
    c.push(a || s);
    if (!u.length) {
      return {
        SheetNames: c,
        Sheets: l,
      };
    }
    var h = {};
    var f = [];
    for (var m = 0; m < u.length; ++m) {
      if (l[c[m]]) {
        f.push(u[m] || c[m]);
        h[u[m]] = l[u[m]] || l[c[m]];
      } else {
        f.push(u[m]);
        h[u[m]] = {
          "!ref": "A1",
        };
      }
    }
    return {
      SheetNames: f,
      Sheets: h,
    };
  }
  function r(e, t) {
    var n = t || {};
    if (+n.codepage >= 0) {
      u(+n.codepage);
    }
    if (n.type == "string") {
      throw new Error("Cannot write WK1 to JS string");
    }
    var r = wr();
    var i = jr(e["!ref"]);
    var a = Array.isArray(e);
    var o = [];
    yy(r, 0, s(1030));
    yy(r, 6, l(i));
    for (var c = Math.min(i.e.r, 8191), d = i.s.r; d <= c; ++d) {
      var h = Er(d);
      for (var m = i.s.c; m <= i.e.c; ++m) {
        if (d === i.s.r) {
          o[m] = Pr(m);
        }
        var y = o[m] + h;
        var _ = a ? (e[d] || [])[m] : e[y];
        if (_ && _.t != "z") {
          if (_.t == "n") {
            if ((_.v | 0) == _.v && _.v >= -32768 && _.v <= 32767) {
              yy(r, 13, f(d, m, _.v));
            } else {
              yy(r, 14, g(d, m, _.v));
            }
          } else {
            var w = Ur(_);
            yy(r, 15, p(d, m, w.slice(0, 239)));
          }
        }
      }
    }
    yy(r, 1);
    return r.end();
  }
  function i(e, t) {
    var n = t || {};
    if (+n.codepage >= 0) {
      u(+n.codepage);
    }
    if (n.type == "string") {
      throw new Error("Cannot write WK3 to JS string");
    }
    var r = wr();
    yy(r, 0, a(e));
    for (var i = 0, s = 0; i < e.SheetNames.length; ++i) {
      if ((e.Sheets[e.SheetNames[i]] || {})["!ref"]) {
        yy(r, 27, F(e.SheetNames[i], s++));
      }
    }
    var o = 0;
    for (i = 0; i < e.SheetNames.length; ++i) {
      var l = e.Sheets[e.SheetNames[i]];
      if (l && l["!ref"]) {
        var c = jr(l["!ref"]);
        var d = Array.isArray(l);
        var p = [];
        for (var h = Math.min(c.e.r, 8191), f = c.s.r; f <= h; ++f) {
          var m = Er(f);
          for (var g = c.s.c; g <= c.e.c; ++g) {
            if (f === c.s.r) {
              p[g] = Pr(g);
            }
            var y = p[g] + m;
            var _ = d ? (l[f] || [])[g] : l[y];
            if (_ && _.t != "z") {
              if (_.t == "n") {
                yy(r, 23, P(f, g, o, _.v));
              } else {
                var w = Ur(_);
                yy(r, 22, E(f, g, o, w.slice(0, 239)));
              }
            }
          }
        }
        ++o;
      }
    }
    yy(r, 1);
    return r.end();
  }
  function s(e) {
    var t = yr(2);
    t.write_shift(2, e);
    return t;
  }
  function a(e) {
    var t = yr(26);
    t.write_shift(2, 4096);
    t.write_shift(2, 4);
    t.write_shift(4, 0);
    var n = 0;
    var r = 0;
    var i = 0;
    for (var s = 0; s < e.SheetNames.length; ++s) {
      var a = e.SheetNames[s];
      var o = e.Sheets[a];
      if (o && o["!ref"]) {
        ++i;
        var l = Nr(o["!ref"]);
        if (n < l.e.r) {
          n = l.e.r;
        }
        if (r < l.e.c) {
          r = l.e.c;
        }
      }
    }
    if (n > 8191) {
      n = 8191;
    }
    t.write_shift(2, n);
    t.write_shift(1, i);
    t.write_shift(1, r);
    t.write_shift(2, 0);
    t.write_shift(2, 0);
    t.write_shift(1, 1);
    t.write_shift(1, 2);
    t.write_shift(4, 0);
    t.write_shift(4, 0);
    return t;
  }
  function o(e, t, n) {
    var r = {
      s: {
        c: 0,
        r: 0,
      },
      e: {
        c: 0,
        r: 0,
      },
    };
    if (t == 8 && n.qpro) {
      r.s.c = e.read_shift(1);
      e.l++;
      r.s.r = e.read_shift(2);
      r.e.c = e.read_shift(1);
      e.l++;
      r.e.r = e.read_shift(2);
      return r;
    } else {
      r.s.c = e.read_shift(2);
      r.s.r = e.read_shift(2);
      if (t == 12 && n.qpro) {
        e.l += 2;
      }
      r.e.c = e.read_shift(2);
      r.e.r = e.read_shift(2);
      if (t == 12 && n.qpro) {
        e.l += 2;
      }
      if (r.s.c == 65535) {
        r.s.c = r.e.c = r.s.r = r.e.r = 0;
      }
      return r;
    }
  }
  function l(e) {
    var t = yr(8);
    t.write_shift(2, e.s.c);
    t.write_shift(2, e.s.r);
    t.write_shift(2, e.e.c);
    t.write_shift(2, e.e.r);
    return t;
  }
  function c(e, t, n) {
    var r = [
      {
        c: 0,
        r: 0,
      },
      {
        t: "n",
        v: 0,
      },
      0,
      0,
    ];
    if (n.qpro && n.vers != 20768) {
      r[0].c = e.read_shift(1);
      r[3] = e.read_shift(1);
      r[0].r = e.read_shift(2);
      e.l += 2;
    } else {
      r[2] = e.read_shift(1);
      r[0].c = e.read_shift(2);
      r[0].r = e.read_shift(2);
    }
    return r;
  }
  function d(e, t, n) {
    var r = e.l + t;
    var i = c(e, t, n);
    i[1].t = "s";
    if (n.vers == 20768) {
      e.l++;
      var s = e.read_shift(1);
      i[1].v = e.read_shift(s, "utf8");
      return i;
    }
    if (n.qpro) {
      e.l++;
    }
    i[1].v = e.read_shift(r - e.l, "cstr");
    return i;
  }
  function p(e, t, n) {
    var r = yr(7 + n.length);
    r.write_shift(1, 255);
    r.write_shift(2, t);
    r.write_shift(2, e);
    r.write_shift(1, 39);
    for (var i = 0; i < r.length; ++i) {
      var s = n.charCodeAt(i);
      r.write_shift(1, s >= 128 ? 95 : s);
    }
    r.write_shift(1, 0);
    return r;
  }
  function h(e, t, n) {
    var r = c(e, t, n);
    r[1].v = e.read_shift(2, "i");
    return r;
  }
  function f(e, t, n) {
    var r = yr(7);
    r.write_shift(1, 255);
    r.write_shift(2, t);
    r.write_shift(2, e);
    r.write_shift(2, n, "i");
    return r;
  }
  function m(e, t, n) {
    var r = c(e, t, n);
    r[1].v = e.read_shift(8, "f");
    return r;
  }
  function g(e, t, n) {
    var r = yr(13);
    r.write_shift(1, 255);
    r.write_shift(2, t);
    r.write_shift(2, e);
    r.write_shift(8, n, "f");
    return r;
  }
  function y(e, t, n) {
    var r = e.l + t;
    var i = c(e, t, n);
    i[1].v = e.read_shift(8, "f");
    if (n.qpro) {
      e.l = r;
    } else {
      var s = e.read_shift(2);
      k(e.slice(e.l, e.l + s), i);
      e.l += s;
    }
    return i;
  }
  function _(e, t, n) {
    var r = t & 32768;
    t &= -32769;
    t = (r ? e : 0) + (t >= 8192 ? t - 16384 : t);
    return (r ? "" : "$") + (n ? Pr(t) : Er(t));
  }
  var w = {
    51: ["FALSE", 0],
    52: ["TRUE", 0],
    70: ["LEN", 1],
    80: ["SUM", 69],
    81: ["AVERAGEA", 69],
    82: ["COUNTA", 69],
    83: ["MINA", 69],
    84: ["MAXA", 69],
    111: ["T", 1],
  };
  var v = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "+",
    "-",
    "*",
    "/",
    "^",
    "=",
    "<>",
    "<=",
    ">=",
    "<",
    ">",
    "",
    "",
    "",
    "",
    "&",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
  ];
  function k(e, t) {
    mr(e, 0);
    var n = [];
    var r = 0;
    var i = "";
    var s = "";
    var a = "";
    var o = "";
    while (e.l < e.length) {
      var l = e[e.l++];
      switch (l) {
        case 0:
          n.push(e.read_shift(8, "f"));
          break;
        case 1:
          s = _(t[0].c, e.read_shift(2), true);
          i = _(t[0].r, e.read_shift(2), false);
          n.push(s + i);
          break;
        case 2:
          var c = _(t[0].c, e.read_shift(2), true);
          var u = _(t[0].r, e.read_shift(2), false);
          s = _(t[0].c, e.read_shift(2), true);
          i = _(t[0].r, e.read_shift(2), false);
          n.push(c + u + ":" + s + i);
          break;
        case 3:
          if (e.l < e.length) {
            console.error("WK1 premature formula end");
            return;
          }
          break;
        case 4:
          n.push("(" + n.pop() + ")");
          break;
        case 5:
          n.push(e.read_shift(2));
          break;
        case 6:
          var d = "";
          while ((l = e[e.l++])) {
            d += String.fromCharCode(l);
          }
          n.push('"' + d.replace(/"/g, '""') + '"');
          break;
        case 8:
          n.push("-" + n.pop());
          break;
        case 23:
          n.push("+" + n.pop());
          break;
        case 22:
          n.push("NOT(" + n.pop() + ")");
          break;
        case 20:
        case 21:
          o = n.pop();
          a = n.pop();
          n.push(["AND", "OR"][l - 20] + "(" + a + "," + o + ")");
          break;
        default:
          if (l < 32 && v[l]) {
            o = n.pop();
            a = n.pop();
            n.push(a + v[l] + o);
          } else {
            if (!w[l]) {
              if (l <= 7) {
                return console.error("WK1 invalid opcode " + l.toString(16));
              } else if (l <= 24) {
                return console.error("WK1 unsupported op " + l.toString(16));
              } else if (l <= 30) {
                return console.error("WK1 invalid opcode " + l.toString(16));
              } else if (l <= 115) {
                return console.error(
                  "WK1 unsupported function opcode " + l.toString(16),
                );
              } else {
                return console.error(
                  "WK1 unrecognized opcode " + l.toString(16),
                );
              }
            }
            r = w[l][1];
            if (r == 69) {
              r = e[e.l++];
            }
            if (r > n.length) {
              console.error(
                "WK1 bad formula parse 0x" +
                  l.toString(16) +
                  ":|" +
                  n.join("|") +
                  "|",
              );
              return;
            }
            var p = n.slice(-r);
            n.length -= r;
            n.push(w[l][0] + "(" + p.join(",") + ")");
          }
      }
    }
    if (n.length == 1) {
      t[1].f = "" + n[0];
    } else {
      console.error("WK1 bad formula parse |" + n.join("|") + "|");
    }
  }
  function S(e) {
    var t = [
      {
        c: 0,
        r: 0,
      },
      {
        t: "n",
        v: 0,
      },
      0,
    ];
    t[0].r = e.read_shift(2);
    t[3] = e[e.l++];
    t[0].c = e[e.l++];
    return t;
  }
  function C(e, t) {
    var n = S(e, t);
    n[1].t = "s";
    n[1].v = e.read_shift(t - 4, "cstr");
    return n;
  }
  function E(e, t, n, r) {
    var i = yr(6 + r.length);
    i.write_shift(2, e);
    i.write_shift(1, n);
    i.write_shift(1, t);
    i.write_shift(1, 39);
    for (var s = 0; s < r.length; ++s) {
      var a = r.charCodeAt(s);
      i.write_shift(1, a >= 128 ? 95 : a);
    }
    i.write_shift(1, 0);
    return i;
  }
  function I(e, t) {
    var n = S(e, t);
    n[1].v = e.read_shift(2);
    var r = n[1].v >> 1;
    if (n[1].v & 1) {
      switch (r & 7) {
        case 0:
          r = (r >> 3) * 5000;
          break;
        case 1:
          r = (r >> 3) * 500;
          break;
        case 2:
          r = (r >> 3) / 20;
          break;
        case 3:
          r = (r >> 3) / 200;
          break;
        case 4:
          r = (r >> 3) / 2000;
          break;
        case 5:
          r = (r >> 3) / 20000;
          break;
        case 6:
          r = (r >> 3) / 16;
          break;
        case 7:
          r = (r >> 3) / 64;
          break;
      }
    }
    n[1].v = r;
    return n;
  }
  function T(e, t) {
    var n = S(e, t);
    var r = e.read_shift(4);
    var i = e.read_shift(4);
    var s = e.read_shift(2);
    if (s == 65535) {
      if (r === 0 && i === 3221225472) {
        n[1].t = "e";
        n[1].v = 15;
      } else if (r === 0 && i === 3489660928) {
        n[1].t = "e";
        n[1].v = 42;
      } else {
        n[1].v = 0;
      }
      return n;
    }
    var a = s & 32768;
    s = (s & 32767) - 16446;
    n[1].v = (1 - a * 2) * (i * Math.pow(2, s + 32) + r * Math.pow(2, s));
    return n;
  }
  function P(e, t, n, r) {
    var i = yr(14);
    i.write_shift(2, e);
    i.write_shift(1, n);
    i.write_shift(1, t);
    if (r == 0) {
      i.write_shift(4, 0);
      i.write_shift(4, 0);
      i.write_shift(2, 65535);
      return i;
    }
    var s = 0;
    var a = 0;
    var o = 0;
    var l = 0;
    if (r < 0) {
      s = 1;
      r = -r;
    }
    a = Math.log2(r) | 0;
    r /= Math.pow(2, a - 31);
    l = r >>> 0;
    if ((l & -2147483648) == 0) {
      r /= 2;
      ++a;
      l = r >>> 0;
    }
    r -= l;
    l |= 2147483648;
    l >>>= 0;
    r *= Math.pow(2, 32);
    o = r >>> 0;
    i.write_shift(4, o);
    i.write_shift(4, l);
    a += 16383 + (s ? 32768 : 0);
    i.write_shift(2, a);
    return i;
  }
  function D(e, t) {
    var n = T(e, 14);
    e.l += t - 14;
    return n;
  }
  function M(e, t) {
    var n = S(e, t);
    var r = e.read_shift(4);
    n[1].v = r >> 6;
    return n;
  }
  function O(e, t) {
    var n = S(e, t);
    var r = e.read_shift(8, "f");
    n[1].v = r;
    return n;
  }
  function L(e, t) {
    var n = O(e, 14);
    e.l += t - 10;
    return n;
  }
  function R(e, t) {
    if (e[e.l + t - 1] == 0) {
      return e.read_shift(t, "cstr");
    } else {
      return "";
    }
  }
  function N(e, t) {
    var n = e[e.l++];
    if (n > t - 1) {
      n = t - 1;
    }
    var r = "";
    while (r.length < n) {
      r += String.fromCharCode(e[e.l++]);
    }
    return r;
  }
  function q(e, t, n) {
    if (n.qpro && !(t < 21)) {
      var r = e.read_shift(1);
      e.l += 17;
      e.l += 1;
      e.l += 2;
      var i = e.read_shift(t - 21, "cstr");
      return [r, i];
    }
  }
  function j(e, t) {
    var n = {};
    var r = e.l + t;
    while (e.l < r) {
      var i = e.read_shift(2);
      if (i == 14000) {
        n[i] = [0, ""];
        n[i][0] = e.read_shift(2);
        while (e[e.l]) {
          n[i][1] += String.fromCharCode(e[e.l]);
          e.l++;
        }
        e.l++;
      }
    }
    return n;
  }
  function F(e, t) {
    var n = yr(5 + e.length);
    n.write_shift(2, 14000);
    n.write_shift(2, t);
    for (var r = 0; r < e.length; ++r) {
      var i = e.charCodeAt(r);
      n[n.l++] = i > 127 ? 95 : i;
    }
    n[n.l++] = 0;
    return n;
  }
  var U = {
    0: {
      n: "BOF",
      f: na,
    },
    1: {
      n: "EOF",
    },
    2: {
      n: "CALCMODE",
    },
    3: {
      n: "CALCORDER",
    },
    4: {
      n: "SPLIT",
    },
    5: {
      n: "SYNC",
    },
    6: {
      n: "RANGE",
      f: o,
    },
    7: {
      n: "WINDOW1",
    },
    8: {
      n: "COLW1",
    },
    9: {
      n: "WINTWO",
    },
    10: {
      n: "COLW2",
    },
    11: {
      n: "NAME",
    },
    12: {
      n: "BLANK",
    },
    13: {
      n: "INTEGER",
      f: h,
    },
    14: {
      n: "NUMBER",
      f: m,
    },
    15: {
      n: "LABEL",
      f: d,
    },
    16: {
      n: "FORMULA",
      f: y,
    },
    24: {
      n: "TABLE",
    },
    25: {
      n: "ORANGE",
    },
    26: {
      n: "PRANGE",
    },
    27: {
      n: "SRANGE",
    },
    28: {
      n: "FRANGE",
    },
    29: {
      n: "KRANGE1",
    },
    32: {
      n: "HRANGE",
    },
    35: {
      n: "KRANGE2",
    },
    36: {
      n: "PROTEC",
    },
    37: {
      n: "FOOTER",
    },
    38: {
      n: "HEADER",
    },
    39: {
      n: "SETUP",
    },
    40: {
      n: "MARGINS",
    },
    41: {
      n: "LABELFMT",
    },
    42: {
      n: "TITLES",
    },
    43: {
      n: "SHEETJS",
    },
    45: {
      n: "GRAPH",
    },
    46: {
      n: "NGRAPH",
    },
    47: {
      n: "CALCCOUNT",
    },
    48: {
      n: "UNFORMATTED",
    },
    49: {
      n: "CURSORW12",
    },
    50: {
      n: "WINDOW",
    },
    51: {
      n: "STRING",
      f: d,
    },
    55: {
      n: "PASSWORD",
    },
    56: {
      n: "LOCKED",
    },
    60: {
      n: "QUERY",
    },
    61: {
      n: "QUERYNAME",
    },
    62: {
      n: "PRINT",
    },
    63: {
      n: "PRINTNAME",
    },
    64: {
      n: "GRAPH2",
    },
    65: {
      n: "GRAPHNAME",
    },
    66: {
      n: "ZOOM",
    },
    67: {
      n: "SYMSPLIT",
    },
    68: {
      n: "NSROWS",
    },
    69: {
      n: "NSCOLS",
    },
    70: {
      n: "RULER",
    },
    71: {
      n: "NNAME",
    },
    72: {
      n: "ACOMM",
    },
    73: {
      n: "AMACRO",
    },
    74: {
      n: "PARSE",
    },
    102: {
      n: "PRANGES??",
    },
    103: {
      n: "RRANGES??",
    },
    104: {
      n: "FNAME??",
    },
    105: {
      n: "MRANGES??",
    },
    204: {
      n: "SHEETNAMECS",
      f: R,
    },
    222: {
      n: "SHEETNAMELP",
      f: N,
    },
    65535: {
      n: "",
    },
  };
  var B = {
    0: {
      n: "BOF",
    },
    1: {
      n: "EOF",
    },
    2: {
      n: "PASSWORD",
    },
    3: {
      n: "CALCSET",
    },
    4: {
      n: "WINDOWSET",
    },
    5: {
      n: "SHEETCELLPTR",
    },
    6: {
      n: "SHEETLAYOUT",
    },
    7: {
      n: "COLUMNWIDTH",
    },
    8: {
      n: "HIDDENCOLUMN",
    },
    9: {
      n: "USERRANGE",
    },
    10: {
      n: "SYSTEMRANGE",
    },
    11: {
      n: "ZEROFORCE",
    },
    12: {
      n: "SORTKEYDIR",
    },
    13: {
      n: "FILESEAL",
    },
    14: {
      n: "DATAFILLNUMS",
    },
    15: {
      n: "PRINTMAIN",
    },
    16: {
      n: "PRINTSTRING",
    },
    17: {
      n: "GRAPHMAIN",
    },
    18: {
      n: "GRAPHSTRING",
    },
    19: {
      n: "??",
    },
    20: {
      n: "ERRCELL",
    },
    21: {
      n: "NACELL",
    },
    22: {
      n: "LABEL16",
      f: C,
    },
    23: {
      n: "NUMBER17",
      f: T,
    },
    24: {
      n: "NUMBER18",
      f: I,
    },
    25: {
      n: "FORMULA19",
      f: D,
    },
    26: {
      n: "FORMULA1A",
    },
    27: {
      n: "XFORMAT",
      f: j,
    },
    28: {
      n: "DTLABELMISC",
    },
    29: {
      n: "DTLABELCELL",
    },
    30: {
      n: "GRAPHWINDOW",
    },
    31: {
      n: "CPA",
    },
    32: {
      n: "LPLAUTO",
    },
    33: {
      n: "QUERY",
    },
    34: {
      n: "HIDDENSHEET",
    },
    35: {
      n: "??",
    },
    37: {
      n: "NUMBER25",
      f: M,
    },
    38: {
      n: "??",
    },
    39: {
      n: "NUMBER27",
      f: O,
    },
    40: {
      n: "FORMULA28",
      f: L,
    },
    142: {
      n: "??",
    },
    147: {
      n: "??",
    },
    150: {
      n: "??",
    },
    151: {
      n: "??",
    },
    152: {
      n: "??",
    },
    153: {
      n: "??",
    },
    154: {
      n: "??",
    },
    155: {
      n: "??",
    },
    156: {
      n: "??",
    },
    163: {
      n: "??",
    },
    174: {
      n: "??",
    },
    175: {
      n: "??",
    },
    176: {
      n: "??",
    },
    177: {
      n: "??",
    },
    184: {
      n: "??",
    },
    185: {
      n: "??",
    },
    186: {
      n: "??",
    },
    187: {
      n: "??",
    },
    188: {
      n: "??",
    },
    195: {
      n: "??",
    },
    201: {
      n: "??",
    },
    204: {
      n: "SHEETNAMECS",
      f: R,
    },
    205: {
      n: "??",
    },
    206: {
      n: "??",
    },
    207: {
      n: "??",
    },
    208: {
      n: "??",
    },
    256: {
      n: "??",
    },
    259: {
      n: "??",
    },
    260: {
      n: "??",
    },
    261: {
      n: "??",
    },
    262: {
      n: "??",
    },
    263: {
      n: "??",
    },
    265: {
      n: "??",
    },
    266: {
      n: "??",
    },
    267: {
      n: "??",
    },
    268: {
      n: "??",
    },
    270: {
      n: "??",
    },
    271: {
      n: "??",
    },
    384: {
      n: "??",
    },
    389: {
      n: "??",
    },
    390: {
      n: "??",
    },
    393: {
      n: "??",
    },
    396: {
      n: "??",
    },
    512: {
      n: "??",
    },
    514: {
      n: "??",
    },
    513: {
      n: "??",
    },
    516: {
      n: "??",
    },
    517: {
      n: "??",
    },
    640: {
      n: "??",
    },
    641: {
      n: "??",
    },
    642: {
      n: "??",
    },
    643: {
      n: "??",
    },
    644: {
      n: "??",
    },
    645: {
      n: "??",
    },
    646: {
      n: "??",
    },
    647: {
      n: "??",
    },
    648: {
      n: "??",
    },
    658: {
      n: "??",
    },
    659: {
      n: "??",
    },
    660: {
      n: "??",
    },
    661: {
      n: "??",
    },
    662: {
      n: "??",
    },
    665: {
      n: "??",
    },
    666: {
      n: "??",
    },
    768: {
      n: "??",
    },
    772: {
      n: "??",
    },
    1537: {
      n: "SHEETINFOQP",
      f: q,
    },
    1600: {
      n: "??",
    },
    1602: {
      n: "??",
    },
    1793: {
      n: "??",
    },
    1794: {
      n: "??",
    },
    1795: {
      n: "??",
    },
    1796: {
      n: "??",
    },
    1920: {
      n: "??",
    },
    2048: {
      n: "??",
    },
    2049: {
      n: "??",
    },
    2052: {
      n: "??",
    },
    2688: {
      n: "??",
    },
    10998: {
      n: "??",
    },
    12849: {
      n: "??",
    },
    28233: {
      n: "??",
    },
    28484: {
      n: "??",
    },
    65535: {
      n: "",
    },
  };
  return {
    sheet_to_wk1: r,
    book_to_wk3: i,
    to_workbook: t,
  };
})();
function Pl(e) {
  var t = {};
  var n = e.match(Wt);
  var r = 0;
  var i = false;
  if (n) {
    for (; r != n.length; ++r) {
      var s = Jt(n[r]);
      switch (s[0].replace(/\w*:/g, "")) {
        case "<condense":
          break;
        case "<extend":
          break;
        case "<shadow":
          if (!s.val) {
            break;
          }
        case "<shadow>":
        case "<shadow/>":
          t.shadow = 1;
          break;
        case "</shadow>":
          break;
        case "<charset":
          if (s.val == "1") {
            break;
          }
          t.cp = o[parseInt(s.val, 10)];
          break;
        case "<outline":
          if (!s.val) {
            break;
          }
        case "<outline>":
        case "<outline/>":
          t.outline = 1;
          break;
        case "</outline>":
          break;
        case "<rFont":
          t.name = s.val;
          break;
        case "<sz":
          t.sz = s.val;
          break;
        case "<strike":
          if (!s.val) {
            break;
          }
        case "<strike>":
        case "<strike/>":
          t.strike = 1;
          break;
        case "</strike>":
          break;
        case "<u":
          if (!s.val) {
            break;
          }
          switch (s.val) {
            case "double":
              t.uval = "double";
              break;
            case "singleAccounting":
              t.uval = "single-accounting";
              break;
            case "doubleAccounting":
              t.uval = "double-accounting";
              break;
          }
        case "<u>":
        case "<u/>":
          t.u = 1;
          break;
        case "</u>":
          break;
        case "<b":
          if (s.val == "0") {
            break;
          }
        case "<b>":
        case "<b/>":
          t.b = 1;
          break;
        case "</b>":
          break;
        case "<i":
          if (s.val == "0") {
            break;
          }
        case "<i>":
        case "<i/>":
          t.i = 1;
          break;
        case "</i>":
          break;
        case "<color":
          if (s.rgb) {
            t.color = s.rgb.slice(2, 8);
          }
          break;
        case "<color>":
        case "<color/>":
        case "</color>":
          break;
        case "<family":
          t.family = s.val;
          break;
        case "<family>":
        case "<family/>":
        case "</family>":
          break;
        case "<vertAlign":
          t.valign = s.val;
          break;
        case "<vertAlign>":
        case "<vertAlign/>":
        case "</vertAlign>":
          break;
        case "<scheme":
          break;
        case "<scheme>":
        case "<scheme/>":
        case "</scheme>":
          break;
        case "<extLst":
        case "<extLst>":
        case "</extLst>":
          break;
        case "<ext":
          i = true;
          break;
        case "</ext>":
          i = false;
          break;
        default:
          if (s[0].charCodeAt(1) !== 47 && !i) {
            throw new Error("Unrecognized rich format " + s[0]);
          }
      }
    }
  }
  return t;
}
var Dl = (function () {
  var e = gn("t");
  var t = gn("rPr");
  function n(n) {
    var r = n.match(e);
    if (!r) {
      return {
        t: "s",
        v: "",
      };
    }
    var i = {
      t: "s",
      v: Qt(r[1]),
    };
    var s = n.match(t);
    if (s) {
      i.s = Pl(s[1]);
    }
    return i;
  }
  var r = /<(?:\w+:)?r>/g;
  var i = /<\/(?:\w+:)?r>/;
  return function (e) {
    return e
      .replace(r, "")
      .split(i)
      .map(n)
      .filter(function (e) {
        return e.v;
      });
  };
})();
var Ml = (function () {
  var e = /(\r\n|\n)/g;
  function t(e, t, n) {
    var r = [];
    if (e.u) {
      r.push("text-decoration: underline;");
    }
    if (e.uval) {
      r.push("text-underline-style:" + e.uval + ";");
    }
    if (e.sz) {
      r.push("font-size:" + e.sz + "pt;");
    }
    if (e.outline) {
      r.push("text-effect: outline;");
    }
    if (e.shadow) {
      r.push("text-shadow: auto;");
    }
    t.push('<span style="' + r.join("") + '">');
    if (e.b) {
      t.push("<b>");
      n.push("</b>");
    }
    if (e.i) {
      t.push("<i>");
      n.push("</i>");
    }
    if (e.strike) {
      t.push("<s>");
      n.push("</s>");
    }
    var i = e.valign || "";
    if (i == "superscript" || i == "super") {
      i = "sup";
    } else if (i == "subscript") {
      i = "sub";
    }
    if (i != "") {
      t.push("<" + i + ">");
      n.push("</" + i + ">");
    }
    n.push("</span>");
    return e;
  }
  function n(n) {
    var r = [[], n.v, []];
    if (n.v) {
      if (n.s) {
        t(n.s, r[0], r[2]);
      }
      return r[0].join("") + r[1].replace(e, "<br/>") + r[2].join("");
    } else {
      return "";
    }
  }
  return function (e) {
    return e.map(n).join("");
  };
})();
var Ol = /<(?:\w+:)?t[^>]*>([^<]*)<\/(?:\w+:)?t>/g;
var Ll = /<(?:\w+:)?r>/;
var Rl = /<(?:\w+:)?rPh.*?>([\s\S]*?)<\/(?:\w+:)?rPh>/g;
function Nl(e, t) {
  var n = !t || t.cellHTML;
  var r = {};
  if (e) {
    if (e.match(/^\s*<(?:\w+:)?t[^>]*>/)) {
      r.t = Qt(
        fn(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || ""),
      );
      r.r = fn(e);
      if (n) {
        r.h = sn(r.t);
      }
    } else if (e.match(Ll)) {
      r.r = fn(e);
      r.t = Qt(
        fn((e.replace(Rl, "").match(Ol) || []).join("").replace(Wt, "")),
      );
      if (n) {
        r.h = Ml(Dl(r.r));
      }
    }
    return r;
  } else {
    return {
      t: "",
    };
  }
}
var ql = /<(?:\w+:)?sst([^>]*)>([\s\S]*)<\/(?:\w+:)?sst>/;
var jl = /<(?:\w+:)?(?:si|sstItem)>/g;
var Fl = /<\/(?:\w+:)?(?:si|sstItem)>/;
function Ul(e, t) {
  var n = [];
  var r = "";
  if (!e) {
    return n;
  }
  var i = e.match(ql);
  if (i) {
    r = i[2].replace(jl, "").split(Fl);
    for (var s = 0; s != r.length; ++s) {
      var a = Nl(r[s].trim(), t);
      if (a != null) {
        n[n.length] = a;
      }
    }
    i = Jt(i[1]);
    n.Count = i.count;
    n.Unique = i.uniqueCount;
  }
  return n;
}
var Bl = /^\s|\s$|[\t\n\r]/;
function $l(e, t) {
  if (!t.bookSST) {
    return "";
  }
  var n = [Bt];
  n[n.length] = Cn("sst", null, {
    xmlns: Dn[0],
    count: e.Count,
    uniqueCount: e.Unique,
  });
  for (var r = 0; r != e.length; ++r) {
    if (e[r] != null) {
      var i = e[r];
      var s = "<si>";
      if (i.r) {
        s += i.r;
      } else {
        s += "<t";
        i.t ||= "";
        if (i.t.match(Bl)) {
          s += ' xml:space="preserve"';
        }
        s += ">" + tn(i.t) + "</t>";
      }
      s += "</si>";
      n[n.length] = s;
    }
  }
  if (n.length > 2) {
    n[n.length] = "</sst>";
    n[1] = n[1].replace("/>", ">");
  }
  return n.join("");
}
function Vl(e) {
  return [e.read_shift(4), e.read_shift(4)];
}
function zl(e, t) {
  var n = [];
  var r = false;
  _r(e, function (e, i, s) {
    switch (s) {
      case 159:
        n.Count = e[0];
        n.Unique = e[1];
        break;
      case 19:
        n.push(e);
        break;
      case 160:
        return true;
      case 35:
        r = true;
        break;
      case 36:
        r = false;
        break;
      default:
        i.T;
        if (!r || t.WTF) {
          throw new Error("Unexpected record 0x" + s.toString(16));
        }
    }
  });
  return n;
}
function Wl(e, t) {
  t ||= yr(8);
  t.write_shift(4, e.Count);
  t.write_shift(4, e.Unique);
  return t;
}
var Kl = Yr;
function Hl(e) {
  var t = wr();
  br(t, 159, Wl(e));
  for (var n = 0; n < e.length; ++n) {
    br(t, 19, Kl(e[n]));
  }
  br(t, 160);
  return t.end();
}
function Jl(e) {
  if (typeof m !== "undefined") {
    return m.utils.encode(s, e);
  }
  var t = [];
  for (var n = e.split(""), r = 0; r < n.length; ++r) {
    t[r] = n[r].charCodeAt(0);
  }
  return t;
}
function Gl(e, t) {
  var n = {};
  n.Major = e.read_shift(2);
  n.Minor = e.read_shift(2);
  if (t >= 4) {
    e.l += t - 4;
  }
  return n;
}
function Xl(e) {
  var t = {};
  t.id = e.read_shift(0, "lpp4");
  t.R = Gl(e, 4);
  t.U = Gl(e, 4);
  t.W = Gl(e, 4);
  return t;
}
function Yl(e) {
  var t = e.read_shift(4);
  var n = e.l + t - 4;
  var r = {};
  var i = e.read_shift(4);
  var s = [];
  while (i-- > 0) {
    s.push({
      t: e.read_shift(4),
      v: e.read_shift(0, "lpp4"),
    });
  }
  r.name = e.read_shift(0, "lpp4");
  r.comps = s;
  if (e.l != n) {
    throw new Error("Bad DataSpaceMapEntry: " + e.l + " != " + n);
  }
  return r;
}
function Ql(e) {
  var t = [];
  e.l += 4;
  var n = e.read_shift(4);
  while (n-- > 0) {
    t.push(Yl(e));
  }
  return t;
}
function Zl(e) {
  var t = [];
  e.l += 4;
  var n = e.read_shift(4);
  while (n-- > 0) {
    t.push(e.read_shift(0, "lpp4"));
  }
  return t;
}
function ec(e) {
  var t = {};
  e.read_shift(4);
  e.l += 4;
  t.id = e.read_shift(0, "lpp4");
  t.name = e.read_shift(0, "lpp4");
  t.R = Gl(e, 4);
  t.U = Gl(e, 4);
  t.W = Gl(e, 4);
  return t;
}
function tc(e) {
  var t = ec(e);
  t.ename = e.read_shift(0, "8lpp4");
  t.blksz = e.read_shift(4);
  t.cmode = e.read_shift(4);
  if (e.read_shift(4) != 4) {
    throw new Error("Bad !Primary record");
  }
  return t;
}
function nc(e, t) {
  var n = e.l + t;
  var r = {};
  r.Flags = e.read_shift(4) & 63;
  e.l += 4;
  r.AlgID = e.read_shift(4);
  var i = false;
  switch (r.AlgID) {
    case 26126:
    case 26127:
    case 26128:
      i = r.Flags == 36;
      break;
    case 26625:
      i = r.Flags == 4;
      break;
    case 0:
      i = r.Flags == 16 || r.Flags == 4 || r.Flags == 36;
      break;
    default:
      throw "Unrecognized encryption algorithm: " + r.AlgID;
  }
  if (!i) {
    throw new Error("Encryption Flags/AlgID mismatch");
  }
  r.AlgIDHash = e.read_shift(4);
  r.KeySize = e.read_shift(4);
  r.ProviderType = e.read_shift(4);
  e.l += 8;
  r.CSPName = e.read_shift((n - e.l) >> 1, "utf16le");
  e.l = n;
  return r;
}
function rc(e, t) {
  var n = {};
  var r = e.l + t;
  e.l += 4;
  n.Salt = e.slice(e.l, e.l + 16);
  e.l += 16;
  n.Verifier = e.slice(e.l, e.l + 16);
  e.l += 16;
  e.read_shift(4);
  n.VerifierHash = e.slice(e.l, r);
  e.l = r;
  return n;
}
function ic(e) {
  var t = Gl(e);
  switch (t.Minor) {
    case 2:
      return [t.Minor, sc(e, t)];
    case 3:
      return [t.Minor, ac(e, t)];
    case 4:
      return [t.Minor, oc(e, t)];
  }
  throw new Error("ECMA-376 Encrypted file unrecognized Version: " + t.Minor);
}
function sc(e) {
  var t = e.read_shift(4);
  if ((t & 63) != 36) {
    throw new Error("EncryptionInfo mismatch");
  }
  var n = e.read_shift(4);
  var r = nc(e, n);
  var i = rc(e, e.length - e.l);
  return {
    t: "Std",
    h: r,
    v: i,
  };
}
function ac() {
  throw new Error("File is password-protected: ECMA-376 Extensible");
}
function oc(e) {
  var t = [
    "saltSize",
    "blockSize",
    "keyBits",
    "hashSize",
    "cipherAlgorithm",
    "cipherChaining",
    "hashAlgorithm",
    "saltValue",
  ];
  e.l += 4;
  var n = e.read_shift(e.length - e.l, "utf8");
  var r = {};
  n.replace(Wt, function (e) {
    var n = Jt(e);
    switch (Gt(n[0])) {
      case "<?xml":
        break;
      case "<encryption":
      case "</encryption>":
        break;
      case "<keyData":
        t.forEach(function (e) {
          r[e] = n[e];
        });
        break;
      case "<dataIntegrity":
        r.encryptedHmacKey = n.encryptedHmacKey;
        r.encryptedHmacValue = n.encryptedHmacValue;
        break;
      case "<keyEncryptors>":
      case "<keyEncryptors":
        r.encs = [];
        break;
      case "</keyEncryptors>":
        break;
      case "<keyEncryptor":
        r.uri = n.uri;
        break;
      case "</keyEncryptor>":
        break;
      case "<encryptedKey":
        r.encs.push(n);
        break;
      default:
        throw n[0];
    }
  });
  return r;
}
function lc(e, t) {
  var n = {};
  var r = (n.EncryptionVersionInfo = Gl(e, 4));
  t -= 4;
  if (r.Minor != 2) {
    throw new Error("unrecognized minor version code: " + r.Minor);
  }
  if (r.Major > 4 || r.Major < 2) {
    throw new Error("unrecognized major version code: " + r.Major);
  }
  n.Flags = e.read_shift(4);
  t -= 4;
  var i = e.read_shift(4);
  t -= 4;
  n.EncryptionHeader = nc(e, i);
  t -= i;
  n.EncryptionVerifier = rc(e, t);
  return n;
}
function cc(e) {
  var t = {};
  var n = (t.EncryptionVersionInfo = Gl(e, 4));
  if (n.Major != 1 || n.Minor != 1) {
    throw "unrecognized version code " + n.Major + " : " + n.Minor;
  }
  t.Salt = e.read_shift(16);
  t.EncryptedVerifier = e.read_shift(16);
  t.EncryptedVerifierHash = e.read_shift(16);
  return t;
}
function uc(e) {
  var t;
  var n;
  var r;
  var i;
  var s;
  var a;
  var o = 0;
  var l = Jl(e);
  var c = l.length + 1;
  t = I(c);
  t[0] = l.length;
  n = 1;
  for (; n != c; ++n) {
    t[n] = l[n - 1];
  }
  for (n = c - 1; n >= 0; --n) {
    r = t[n];
    i = (o & 16384) === 0 ? 0 : 1;
    s = (o << 1) & 32767;
    a = i | s;
    o = a ^ r;
  }
  return o ^ 52811;
}
var dc = (function () {
  var e = [187, 255, 255, 186, 255, 255, 185, 128, 0, 190, 15, 0, 191, 15, 0];
  var t = [
    57840, 7439, 52380, 33984, 4364, 3600, 61902, 12606, 6258, 57657, 54287,
    34041, 10252, 43370, 20163,
  ];
  var n = [
    44796, 19929, 39858, 10053, 20106, 40212, 10761, 31585, 63170, 64933, 60267,
    50935, 40399, 11199, 17763, 35526, 1453, 2906, 5812, 11624, 23248, 885,
    1770, 3540, 7080, 14160, 28320, 56640, 55369, 41139, 20807, 41614, 21821,
    43642, 17621, 28485, 56970, 44341, 19019, 38038, 14605, 29210, 60195, 50791,
    40175, 10751, 21502, 43004, 24537, 18387, 36774, 3949, 7898, 15796, 31592,
    63184, 47201, 24803, 49606, 37805, 14203, 28406, 56812, 17824, 35648, 1697,
    3394, 6788, 13576, 27152, 43601, 17539, 35078, 557, 1114, 2228, 4456, 30388,
    60776, 51953, 34243, 7079, 14158, 28316, 14128, 28256, 56512, 43425, 17251,
    34502, 7597, 13105, 26210, 52420, 35241, 883, 1766, 3532, 4129, 8258, 16516,
    33032, 4657, 9314, 18628,
  ];
  function r(e) {
    return ((e / 2) | (e * 128)) & 255;
  }
  function i(e, t) {
    return r(e ^ t);
  }
  function s(e) {
    var r = t[e.length - 1];
    var i = 104;
    for (var s = e.length - 1; s >= 0; --s) {
      var a = e[s];
      for (var o = 0; o != 7; ++o) {
        if (a & 64) {
          r ^= n[i];
        }
        a *= 2;
        --i;
      }
    }
    return r;
  }
  return function (t) {
    var n;
    var r;
    var a;
    var o = Jl(t);
    var l = s(o);
    var c = o.length;
    var u = I(16);
    for (var d = 0; d != 16; ++d) {
      u[d] = 0;
    }
    if ((c & 1) === 1) {
      n = l >> 8;
      u[c] = i(e[0], n);
      --c;
      n = l & 255;
      r = o[o.length - 1];
      u[c] = i(r, n);
    }
    while (c > 0) {
      --c;
      n = l >> 8;
      u[c] = i(o[c], n);
      --c;
      n = l & 255;
      u[c] = i(o[c], n);
    }
    c = 15;
    a = 15 - o.length;
    while (a > 0) {
      n = l >> 8;
      u[c] = i(e[a], n);
      --c;
      --a;
      n = l & 255;
      u[c] = i(o[c], n);
      --c;
      --a;
    }
    return u;
  };
})();
function pc(e, t, n, r, i) {
  var s;
  var a;
  i ||= t;
  r ||= dc(e);
  s = 0;
  for (; s != t.length; ++s) {
    a = t[s];
    a ^= r[n];
    a = ((a >> 5) | (a << 3)) & 255;
    i[s] = a;
    ++n;
  }
  return [i, n, r];
}
function hc(e) {
  var t = 0;
  var n = dc(e);
  return function (e) {
    var r = pc("", e, t, n);
    t = r[1];
    return r[0];
  };
}
function fc(e, t, n, r) {
  var i = {
    key: na(e),
    verificationBytes: na(e),
  };
  if (n.password) {
    i.verifier = uc(n.password);
  }
  r.valid = i.verificationBytes === i.verifier;
  if (r.valid) {
    r.insitu = hc(n.password);
  }
  return i;
}
function mc(e, t, n) {
  var r = n || {};
  r.Info = e.read_shift(2);
  e.l -= 2;
  if (r.Info === 1) {
    r.Data = cc(e, t);
  } else {
    r.Data = lc(e, t);
  }
  return r;
}
function gc(e, t, n) {
  var r = {
    Type: n.biff >= 8 ? e.read_shift(2) : 0,
  };
  if (r.Type) {
    mc(e, t - 2, r);
  } else {
    fc(e, n.biff >= 8 ? t : t - 2, n, r);
  }
  return r;
}
var yc = (function () {
  function e(e, n) {
    switch (n.type) {
      case "base64":
        return t(x(e), n);
      case "binary":
        return t(e, n);
      case "buffer":
        return t(C && Buffer.isBuffer(e) ? e.toString("binary") : D(e), n);
      case "array":
        return t(vt(e), n);
    }
    throw new Error("Unrecognized type " + n.type);
  }
  function t(e, t) {
    var n = t || {};
    var r = n.dense ? [] : {};
    var i = e.match(/\\trowd.*?\\row\b/g);
    if (!i.length) {
      throw new Error("RTF missing table");
    }
    var s = {
      s: {
        c: 0,
        r: 0,
      },
      e: {
        c: 0,
        r: i.length - 1,
      },
    };
    i.forEach(function (e, t) {
      if (Array.isArray(r)) {
        r[t] = [];
      }
      var n;
      var i = /\\\w+\b/g;
      var a = 0;
      var o = -1;
      while ((n = i.exec(e))) {
        switch (n[0]) {
          case "\\cell":
            var l = e.slice(a, i.lastIndex - n[0].length);
            if (l[0] == " ") {
              l = l.slice(1);
            }
            ++o;
            if (l.length) {
              var c = {
                v: l,
                t: "s",
              };
              if (Array.isArray(r)) {
                r[t][o] = c;
              } else {
                r[
                  Rr({
                    r: t,
                    c: o,
                  })
                ] = c;
              }
            }
            break;
        }
        a = i.lastIndex;
      }
      if (o > s.e.c) {
        s.e.c = o;
      }
    });
    r["!ref"] = qr(s);
    return r;
  }
  function n(t, n) {
    return Br(e(t, n), n);
  }
  function r(e) {
    var t;
    var n = ["{\\rtf1\\ansi"];
    for (
      var r = jr(e["!ref"]), i = Array.isArray(e), s = r.s.r;
      s <= r.e.r;
      ++s
    ) {
      n.push("\\trowd\\trautofit1");
      for (var a = r.s.c; a <= r.e.c; ++a) {
        n.push("\\cellx" + (a + 1));
      }
      n.push("\\pard\\intbl");
      a = r.s.c;
      for (; a <= r.e.c; ++a) {
        var o = Rr({
          r: s,
          c: a,
        });
        t = i ? (e[s] || [])[a] : e[o];
        if (t && (t.v != null || (t.f && !t.F))) {
          n.push(" " + (t.w || (Ur(t), t.w)));
          n.push("\\cell");
        }
      }
      n.push("\\pard\\intbl\\row");
    }
    return n.join("") + "}";
  }
  return {
    to_workbook: n,
    to_sheet: e,
    from_sheet: r,
  };
})();
function _c(e) {
  var t = e.slice(e[0] === "#" ? 1 : 0).slice(0, 6);
  return [
    parseInt(t.slice(0, 2), 16),
    parseInt(t.slice(2, 4), 16),
    parseInt(t.slice(4, 6), 16),
  ];
}
function wc(e) {
  for (var t = 0, n = 1; t != 3; ++t) {
    n = n * 256 + (e[t] > 255 ? 255 : e[t] < 0 ? 0 : e[t]);
  }
  return n.toString(16).toUpperCase().slice(1);
}
function bc(e) {
  var t = e[0] / 255;
  var n = e[1] / 255;
  var r = e[2] / 255;
  var i = Math.max(t, n, r);
  var s = Math.min(t, n, r);
  var a = i - s;
  if (a === 0) {
    return [0, 0, t];
  }
  var o = 0;
  var l = 0;
  var c = i + s;
  l = a / (c > 1 ? 2 - c : c);
  switch (i) {
    case t:
      o = ((n - r) / a + 6) % 6;
      break;
    case n:
      o = (r - t) / a + 2;
      break;
    case r:
      o = (t - n) / a + 4;
      break;
  }
  return [o / 6, l, c / 2];
}
function vc(e) {
  var t;
  var n = e[0];
  var r = e[1];
  var i = e[2];
  var s = r * 2 * (i < 0.5 ? i : 1 - i);
  var a = i - s / 2;
  var o = [a, a, a];
  var l = n * 6;
  if (r !== 0) {
    switch (l | 0) {
      case 0:
      case 6:
        t = s * l;
        o[0] += s;
        o[1] += t;
        break;
      case 1:
        t = s * (2 - l);
        o[0] += t;
        o[1] += s;
        break;
      case 2:
        t = s * (l - 2);
        o[1] += s;
        o[2] += t;
        break;
      case 3:
        t = s * (4 - l);
        o[1] += t;
        o[2] += s;
        break;
      case 4:
        t = s * (l - 4);
        o[2] += s;
        o[0] += t;
        break;
      case 5:
        t = s * (6 - l);
        o[2] += t;
        o[0] += s;
        break;
    }
  }
  for (var c = 0; c != 3; ++c) {
    o[c] = Math.round(o[c] * 255);
  }
  return o;
}
function kc(e, t) {
  if (t === 0) {
    return e;
  }
  var n = bc(_c(e));
  n[2] = t < 0 ? n[2] * (1 + t) : 1 - (1 - n[2]) * (1 - t);
  return wc(vc(n));
}
var Sc = 6;
var xc = 15;
var Cc = 1;
var Ec = Sc;
function Ic(e) {
  return Math.floor((e + Math.round(128 / Ec) / 256) * Ec);
}
function Tc(e) {
  return Math.floor(((e - 5) / Ec) * 100 + 0.5) / 100;
}
function Ac(e) {
  return Math.round(((e * Ec + 5) / Ec) * 256) / 256;
}
function Pc(e) {
  return Ac(Tc(Ic(e)));
}
function Dc(e) {
  var t = Math.abs(e - Pc(e));
  var n = Ec;
  if (t > 0.005) {
    for (Ec = Cc; Ec < xc; ++Ec) {
      if (Math.abs(e - Pc(e)) <= t) {
        t = Math.abs(e - Pc(e));
        n = Ec;
      }
    }
  }
  Ec = n;
}
function Mc(e) {
  if (e.width) {
    e.wpx = Ic(e.width);
    e.wch = Tc(e.wpx);
    e.MDW = Ec;
  } else if (e.wpx) {
    e.wch = Tc(e.wpx);
    e.width = Ac(e.wch);
    e.MDW = Ec;
  } else if (typeof e.wch == "number") {
    e.width = Ac(e.wch);
    e.wpx = Ic(e.width);
    e.MDW = Ec;
  }
  if (e.customWidth) {
    delete e.customWidth;
  }
}
var Oc = 96;
var Lc = Oc;
function Rc(e) {
  return (e * 96) / Lc;
}
function Nc(e) {
  return (e * Lc) / 96;
}
var qc = {
  None: "none",
  Solid: "solid",
  Gray50: "mediumGray",
  Gray75: "darkGray",
  Gray25: "lightGray",
  HorzStripe: "darkHorizontal",
  VertStripe: "darkVertical",
  ReverseDiagStripe: "darkDown",
  DiagStripe: "darkUp",
  DiagCross: "darkGrid",
  ThickDiagCross: "darkTrellis",
  ThinHorzStripe: "lightHorizontal",
  ThinVertStripe: "lightVertical",
  ThinReverseDiagStripe: "lightDown",
  ThinHorzCross: "lightGrid",
};
function jc(e, t, n, r) {
  t.Borders = [];
  var i = {};
  var s = false;
  (e[0].match(Wt) || []).forEach(function (e) {
    var n = Jt(e);
    switch (Gt(n[0])) {
      case "<borders":
      case "<borders>":
      case "</borders>":
        break;
      case "<border":
      case "<border>":
      case "<border/>":
        i = {};
        if (n.diagonalUp) {
          i.diagonalUp = cn(n.diagonalUp);
        }
        if (n.diagonalDown) {
          i.diagonalDown = cn(n.diagonalDown);
        }
        t.Borders.push(i);
        break;
      case "</border>":
        break;
      case "<left/>":
        break;
      case "<left":
      case "<left>":
        break;
      case "</left>":
        break;
      case "<right/>":
        break;
      case "<right":
      case "<right>":
        break;
      case "</right>":
        break;
      case "<top/>":
        break;
      case "<top":
      case "<top>":
        break;
      case "</top>":
        break;
      case "<bottom/>":
        break;
      case "<bottom":
      case "<bottom>":
        break;
      case "</bottom>":
        break;
      case "<diagonal":
      case "<diagonal>":
      case "<diagonal/>":
        break;
      case "</diagonal>":
        break;
      case "<horizontal":
      case "<horizontal>":
      case "<horizontal/>":
        break;
      case "</horizontal>":
        break;
      case "<vertical":
      case "<vertical>":
      case "<vertical/>":
        break;
      case "</vertical>":
        break;
      case "<start":
      case "<start>":
      case "<start/>":
        break;
      case "</start>":
        break;
      case "<end":
      case "<end>":
      case "<end/>":
        break;
      case "</end>":
        break;
      case "<color":
      case "<color>":
        break;
      case "<color/>":
      case "</color>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        s = true;
        break;
      case "</ext>":
        s = false;
        break;
      default:
        if (r && r.WTF && !s) {
          throw new Error("unrecognized " + n[0] + " in borders");
        }
    }
  });
}
function Fc(e, t, n, r) {
  t.Fills = [];
  var i = {};
  var s = false;
  (e[0].match(Wt) || []).forEach(function (e) {
    var n = Jt(e);
    switch (Gt(n[0])) {
      case "<fills":
      case "<fills>":
      case "</fills>":
        break;
      case "<fill>":
      case "<fill":
      case "<fill/>":
        i = {};
        t.Fills.push(i);
        break;
      case "</fill>":
        break;
      case "<gradientFill>":
        break;
      case "<gradientFill":
      case "</gradientFill>":
        t.Fills.push(i);
        i = {};
        break;
      case "<patternFill":
      case "<patternFill>":
        if (n.patternType) {
          i.patternType = n.patternType;
        }
        break;
      case "<patternFill/>":
      case "</patternFill>":
        break;
      case "<bgColor":
        i.bgColor ||= {};
        if (n.indexed) {
          i.bgColor.indexed = parseInt(n.indexed, 10);
        }
        if (n.theme) {
          i.bgColor.theme = parseInt(n.theme, 10);
        }
        if (n.tint) {
          i.bgColor.tint = parseFloat(n.tint);
        }
        if (n.rgb) {
          i.bgColor.rgb = n.rgb.slice(-6);
        }
        break;
      case "<bgColor/>":
      case "</bgColor>":
        break;
      case "<fgColor":
        i.fgColor ||= {};
        if (n.theme) {
          i.fgColor.theme = parseInt(n.theme, 10);
        }
        if (n.tint) {
          i.fgColor.tint = parseFloat(n.tint);
        }
        if (n.rgb != null) {
          i.fgColor.rgb = n.rgb.slice(-6);
        }
        break;
      case "<fgColor/>":
      case "</fgColor>":
        break;
      case "<stop":
      case "<stop/>":
        break;
      case "</stop>":
        break;
      case "<color":
      case "<color/>":
        break;
      case "</color>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        s = true;
        break;
      case "</ext>":
        s = false;
        break;
      default:
        if (r && r.WTF && !s) {
          throw new Error("unrecognized " + n[0] + " in fills");
        }
    }
  });
}
function Uc(e, t, n, r) {
  t.Fonts = [];
  var i = {};
  var s = false;
  (e[0].match(Wt) || []).forEach(function (e) {
    var a = Jt(e);
    switch (Gt(a[0])) {
      case "<fonts":
      case "<fonts>":
      case "</fonts>":
        break;
      case "<font":
      case "<font>":
        break;
      case "</font>":
      case "<font/>":
        t.Fonts.push(i);
        i = {};
        break;
      case "<name":
        if (a.val) {
          i.name = fn(a.val);
        }
        break;
      case "<name/>":
      case "</name>":
        break;
      case "<b":
        i.bold = a.val ? cn(a.val) : 1;
        break;
      case "<b/>":
        i.bold = 1;
        break;
      case "<i":
        i.italic = a.val ? cn(a.val) : 1;
        break;
      case "<i/>":
        i.italic = 1;
        break;
      case "<u":
        switch (a.val) {
          case "none":
            i.underline = 0;
            break;
          case "single":
            i.underline = 1;
            break;
          case "double":
            i.underline = 2;
            break;
          case "singleAccounting":
            i.underline = 33;
            break;
          case "doubleAccounting":
            i.underline = 34;
            break;
        }
        break;
      case "<u/>":
        i.underline = 1;
        break;
      case "<strike":
        i.strike = a.val ? cn(a.val) : 1;
        break;
      case "<strike/>":
        i.strike = 1;
        break;
      case "<outline":
        i.outline = a.val ? cn(a.val) : 1;
        break;
      case "<outline/>":
        i.outline = 1;
        break;
      case "<shadow":
        i.shadow = a.val ? cn(a.val) : 1;
        break;
      case "<shadow/>":
        i.shadow = 1;
        break;
      case "<condense":
        i.condense = a.val ? cn(a.val) : 1;
        break;
      case "<condense/>":
        i.condense = 1;
        break;
      case "<extend":
        i.extend = a.val ? cn(a.val) : 1;
        break;
      case "<extend/>":
        i.extend = 1;
        break;
      case "<sz":
        if (a.val) {
          i.sz = +a.val;
        }
        break;
      case "<sz/>":
      case "</sz>":
        break;
      case "<vertAlign":
        if (a.val) {
          i.vertAlign = a.val;
        }
        break;
      case "<vertAlign/>":
      case "</vertAlign>":
        break;
      case "<family":
        if (a.val) {
          i.family = parseInt(a.val, 10);
        }
        break;
      case "<family/>":
      case "</family>":
        break;
      case "<scheme":
        if (a.val) {
          i.scheme = a.val;
        }
        break;
      case "<scheme/>":
      case "</scheme>":
        break;
      case "<charset":
        if (a.val == "1") {
          break;
        }
        a.codepage = o[parseInt(a.val, 10)];
        break;
      case "<color":
        i.color ||= {};
        if (a.auto) {
          i.color.auto = cn(a.auto);
        }
        if (a.rgb) {
          i.color.rgb = a.rgb.slice(-6);
        } else if (a.indexed) {
          i.color.index = parseInt(a.indexed, 10);
          var l = Wi[i.color.index];
          if (i.color.index == 81) {
            l = Wi[1];
          }
          l ||= Wi[1];
          i.color.rgb =
            l[0].toString(16) + l[1].toString(16) + l[2].toString(16);
        } else if (a.theme) {
          i.color.theme = parseInt(a.theme, 10);
          if (a.tint) {
            i.color.tint = parseFloat(a.tint);
          }
          if (a.theme && n.themeElements && n.themeElements.clrScheme) {
            i.color.rgb = kc(
              n.themeElements.clrScheme[i.color.theme].rgb,
              i.color.tint || 0,
            );
          }
        }
        break;
      case "<color/>":
      case "</color>":
        break;
      case "<AlternateContent":
        s = true;
        break;
      case "</AlternateContent>":
        s = false;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        s = true;
        break;
      case "</ext>":
        s = false;
        break;
      default:
        if (r && r.WTF && !s) {
          throw new Error("unrecognized " + a[0] + " in fonts");
        }
    }
  });
}
function Bc(e, t, n) {
  t.NumberFmt = [];
  for (var r = st(Y), i = 0; i < r.length; ++i) {
    t.NumberFmt[r[i]] = Y[r[i]];
  }
  var s = e[0].match(Wt);
  if (s) {
    for (i = 0; i < s.length; ++i) {
      var a = Jt(s[i]);
      switch (Gt(a[0])) {
        case "<numFmts":
        case "</numFmts>":
        case "<numFmts/>":
        case "<numFmts>":
          break;
        case "<numFmt":
          var o = Qt(fn(a.formatCode));
          var l = parseInt(a.numFmtId, 10);
          t.NumberFmt[l] = o;
          if (l > 0) {
            if (l > 392) {
              for (l = 392; l > 60; --l) {
                if (t.NumberFmt[l] == null) {
                  break;
                }
              }
              t.NumberFmt[l] = o;
            }
            ze(o, l);
          }
          break;
        case "</numFmt>":
          break;
        default:
          if (n.WTF) {
            throw new Error("unrecognized " + a[0] + " in numFmts");
          }
      }
    }
  }
}
function $c(e) {
  var t = ["<numFmts>"];
  [
    [5, 8],
    [23, 26],
    [41, 44],
    [50, 392],
  ].forEach(function (n) {
    for (var r = n[0]; r <= n[1]; ++r) {
      if (e[r] != null) {
        t[t.length] = Cn("numFmt", null, {
          numFmtId: r,
          formatCode: tn(e[r]),
        });
      }
    }
  });
  if (t.length === 1) {
    return "";
  } else {
    t[t.length] = "</numFmts>";
    t[0] = Cn("numFmts", null, {
      count: t.length - 2,
    }).replace("/>", ">");
    return t.join("");
  }
}
var Vc = ["numFmtId", "fillId", "fontId", "borderId", "xfId"];
var zc = [
  "applyAlignment",
  "applyBorder",
  "applyFill",
  "applyFont",
  "applyNumberFormat",
  "applyProtection",
  "pivotButton",
  "quotePrefix",
];
function Wc(e, t, n) {
  var r;
  t.CellXf = [];
  var i = false;
  (e[0].match(Wt) || []).forEach(function (e) {
    var s = Jt(e);
    var a = 0;
    switch (Gt(s[0])) {
      case "<cellXfs":
      case "<cellXfs>":
      case "<cellXfs/>":
      case "</cellXfs>":
        break;
      case "<xf":
      case "<xf/>":
        r = s;
        delete r[0];
        a = 0;
        for (; a < Vc.length; ++a) {
          r[Vc[a]] &&= parseInt(r[Vc[a]], 10);
        }
        for (a = 0; a < zc.length; ++a) {
          r[zc[a]] &&= cn(r[zc[a]]);
        }
        if (t.NumberFmt && r.numFmtId > 392) {
          for (a = 392; a > 60; --a) {
            if (t.NumberFmt[r.numFmtId] == t.NumberFmt[a]) {
              r.numFmtId = a;
              break;
            }
          }
        }
        t.CellXf.push(r);
        break;
      case "</xf>":
        break;
      case "<alignment":
      case "<alignment/>":
        var o = {};
        if (s.vertical) {
          o.vertical = s.vertical;
        }
        if (s.horizontal) {
          o.horizontal = s.horizontal;
        }
        if (s.textRotation != null) {
          o.textRotation = s.textRotation;
        }
        if (s.indent) {
          o.indent = s.indent;
        }
        if (s.wrapText) {
          o.wrapText = cn(s.wrapText);
        }
        r.alignment = o;
        break;
      case "</alignment>":
        break;
      case "<protection":
        break;
      case "</protection>":
      case "<protection/>":
        break;
      case "<AlternateContent":
        i = true;
        break;
      case "</AlternateContent>":
        i = false;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
        break;
      case "<ext":
        i = true;
        break;
      case "</ext>":
        i = false;
        break;
      default:
        if (n && n.WTF && !i) {
          throw new Error("unrecognized " + s[0] + " in cellXfs");
        }
    }
  });
}
function Kc(e) {
  var t = [];
  t[t.length] = Cn("cellXfs", null);
  e.forEach(function (e) {
    t[t.length] = Cn("xf", null, e);
  });
  t[t.length] = "</cellXfs>";
  if (t.length === 2) {
    return "";
  } else {
    t[0] = Cn("cellXfs", null, {
      count: t.length - 2,
    }).replace("/>", ">");
    return t.join("");
  }
}
var Hc = (function () {
  var e = /<(?:\w+:)?numFmts([^>]*)>[\S\s]*?<\/(?:\w+:)?numFmts>/;
  var t = /<(?:\w+:)?cellXfs([^>]*)>[\S\s]*?<\/(?:\w+:)?cellXfs>/;
  var n = /<(?:\w+:)?fills([^>]*)>[\S\s]*?<\/(?:\w+:)?fills>/;
  var r = /<(?:\w+:)?fonts([^>]*)>[\S\s]*?<\/(?:\w+:)?fonts>/;
  var i = /<(?:\w+:)?borders([^>]*)>[\S\s]*?<\/(?:\w+:)?borders>/;
  return function (s, a, o) {
    var l;
    var c = {};
    if (s) {
      s = s
        .replace(/<!--([\s\S]*?)-->/gm, "")
        .replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
      if ((l = s.match(e))) {
        Bc(l, c, o);
      }
      if ((l = s.match(r))) {
        Uc(l, c, a, o);
      }
      if ((l = s.match(n))) {
        Fc(l, c, a, o);
      }
      if ((l = s.match(i))) {
        jc(l, c, a, o);
      }
      if ((l = s.match(t))) {
        Wc(l, c, o);
      }
      return c;
    } else {
      return c;
    }
  };
})();
function Jc(e, t) {
  var n;
  var r = [
    Bt,
    Cn("styleSheet", null, {
      xmlns: Dn[0],
      "xmlns:vt": Pn.vt,
    }),
  ];
  if (e.SSF && (n = $c(e.SSF)) != null) {
    r[r.length] = n;
  }
  r[r.length] =
    '<fonts count="1"><font><sz val="12"/><color theme="1"/><name val="Calibri"/><family val="2"/><scheme val="minor"/></font></fonts>';
  r[r.length] =
    '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>';
  r[r.length] =
    '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>';
  r[r.length] =
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>';
  if ((n = Kc(t.cellXfs))) {
    r[r.length] = n;
  }
  r[r.length] =
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>';
  r[r.length] = '<dxfs count="0"/>';
  r[r.length] =
    '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleMedium4"/>';
  if (r.length > 2) {
    r[r.length] = "</styleSheet>";
    r[1] = r[1].replace("/>", ">");
  }
  return r.join("");
}
function Gc(e, t) {
  var n = e.read_shift(2);
  var r = Kr(e, t - 2);
  return [n, r];
}
function Xc(e, t, n) {
  n ||= yr(6 + t.length * 4);
  n.write_shift(2, e);
  Hr(t, n);
  var r = n.length > n.l ? n.slice(0, n.l) : n;
  if (n.l == null) {
    n.l = n.length;
  }
  return r;
}
function Yc(e, t, n) {
  var r = {};
  r.sz = e.read_shift(2) / 20;
  var i = vi(e, 2, n);
  if (i.fItalic) {
    r.italic = 1;
  }
  if (i.fCondense) {
    r.condense = 1;
  }
  if (i.fExtend) {
    r.extend = 1;
  }
  if (i.fShadow) {
    r.shadow = 1;
  }
  if (i.fOutline) {
    r.outline = 1;
  }
  if (i.fStrikeout) {
    r.strike = 1;
  }
  var s = e.read_shift(2);
  if (s === 700) {
    r.bold = 1;
  }
  switch (e.read_shift(2)) {
    case 1:
      r.vertAlign = "superscript";
      break;
    case 2:
      r.vertAlign = "subscript";
      break;
  }
  var a = e.read_shift(1);
  if (a != 0) {
    r.underline = a;
  }
  var o = e.read_shift(1);
  if (o > 0) {
    r.family = o;
  }
  var l = e.read_shift(1);
  if (l > 0) {
    r.charset = l;
  }
  e.l++;
  r.color = wi(e, 8);
  switch (e.read_shift(1)) {
    case 1:
      r.scheme = "major";
      break;
    case 2:
      r.scheme = "minor";
      break;
  }
  r.name = Kr(e, t - 21);
  return r;
}
function Qc(e, t) {
  t ||= yr(153);
  t.write_shift(2, e.sz * 20);
  ki(e, t);
  t.write_shift(2, e.bold ? 700 : 400);
  var n = 0;
  if (e.vertAlign == "superscript") {
    n = 1;
  } else if (e.vertAlign == "subscript") {
    n = 2;
  }
  t.write_shift(2, n);
  t.write_shift(1, e.underline || 0);
  t.write_shift(1, e.family || 0);
  t.write_shift(1, e.charset || 0);
  t.write_shift(1, 0);
  bi(e.color, t);
  var r = 0;
  if (e.scheme == "major") {
    r = 1;
  }
  if (e.scheme == "minor") {
    r = 2;
  }
  t.write_shift(1, r);
  Hr(e.name, t);
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
var Zc;
var eu = [
  "none",
  "solid",
  "mediumGray",
  "darkGray",
  "lightGray",
  "darkHorizontal",
  "darkVertical",
  "darkDown",
  "darkUp",
  "darkGrid",
  "darkTrellis",
  "lightHorizontal",
  "lightVertical",
  "lightDown",
  "lightUp",
  "lightGrid",
  "lightTrellis",
  "gray125",
  "gray0625",
];
var tu = gr;
function nu(e, t) {
  t ||= yr(84);
  Zc ||= ot(eu);
  var n = Zc[e.patternType];
  if (n == null) {
    n = 40;
  }
  t.write_shift(4, n);
  var r = 0;
  if (n != 40) {
    bi(
      {
        auto: 1,
      },
      t,
    );
    bi(
      {
        auto: 1,
      },
      t,
    );
    for (; r < 12; ++r) {
      t.write_shift(4, 0);
    }
  } else {
    for (; r < 4; ++r) {
      t.write_shift(4, 0);
    }
    for (; r < 12; ++r) {
      t.write_shift(4, 0);
    }
  }
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function ru(e, t) {
  var n = e.l + t;
  var r = e.read_shift(2);
  var i = e.read_shift(2);
  e.l = n;
  return {
    ixfe: r,
    numFmtId: i,
  };
}
function iu(e, t, n) {
  n ||= yr(16);
  n.write_shift(2, t || 0);
  n.write_shift(2, e.numFmtId || 0);
  n.write_shift(2, 0);
  n.write_shift(2, 0);
  n.write_shift(2, 0);
  n.write_shift(1, 0);
  n.write_shift(1, 0);
  var r = 0;
  n.write_shift(1, r);
  n.write_shift(1, 0);
  n.write_shift(1, 0);
  n.write_shift(1, 0);
  return n;
}
function su(e, t) {
  t ||= yr(10);
  t.write_shift(1, 0);
  t.write_shift(1, 0);
  t.write_shift(4, 0);
  t.write_shift(4, 0);
  return t;
}
var au = gr;
function ou(e, t) {
  t ||= yr(51);
  t.write_shift(1, 0);
  su(null, t);
  su(null, t);
  su(null, t);
  su(null, t);
  su(null, t);
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function lu(e, t) {
  t ||= yr(52);
  t.write_shift(4, e.xfId);
  t.write_shift(2, 1);
  t.write_shift(1, +e.builtinId);
  t.write_shift(1, 0);
  oi(e.name || "", t);
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function cu(e, t, n) {
  var r = yr(2052);
  r.write_shift(4, e);
  oi(t, r);
  oi(n, r);
  if (r.length > r.l) {
    return r.slice(0, r.l);
  } else {
    return r;
  }
}
function uu(e, t, n) {
  var r = {
    NumberFmt: [],
  };
  for (var i in Y) {
    r.NumberFmt[i] = Y[i];
  }
  r.CellXf = [];
  r.Fonts = [];
  var s = [];
  var a = false;
  _r(e, function (e, i, o) {
    switch (o) {
      case 44:
        r.NumberFmt[e[0]] = e[1];
        ze(e[1], e[0]);
        break;
      case 43:
        r.Fonts.push(e);
        if (
          e.color.theme != null &&
          t &&
          t.themeElements &&
          t.themeElements.clrScheme
        ) {
          e.color.rgb = kc(
            t.themeElements.clrScheme[e.color.theme].rgb,
            e.color.tint || 0,
          );
        }
        break;
      case 1025:
        break;
      case 45:
        break;
      case 46:
        break;
      case 47:
        if (s[s.length - 1] == 617) {
          r.CellXf.push(e);
        }
        break;
      case 48:
      case 507:
      case 572:
      case 475:
        break;
      case 1171:
      case 2102:
      case 1130:
      case 512:
      case 2095:
      case 3072:
        break;
      case 35:
        a = true;
        break;
      case 36:
        a = false;
        break;
      case 37:
        s.push(o);
        a = true;
        break;
      case 38:
        s.pop();
        a = false;
        break;
      default:
        if (i.T > 0) {
          s.push(o);
        } else if (i.T < 0) {
          s.pop();
        } else if (!a || (n.WTF && s[s.length - 1] != 37)) {
          throw new Error("Unexpected record 0x" + o.toString(16));
        }
    }
  });
  return r;
}
function du(e, t) {
  if (t) {
    var n = 0;
    [
      [5, 8],
      [23, 26],
      [41, 44],
      [50, 392],
    ].forEach(function (e) {
      for (var r = e[0]; r <= e[1]; ++r) {
        if (t[r] != null) {
          ++n;
        }
      }
    });
    if (n != 0) {
      br(e, 615, Wr(n));
      [
        [5, 8],
        [23, 26],
        [41, 44],
        [50, 392],
      ].forEach(function (n) {
        for (var r = n[0]; r <= n[1]; ++r) {
          if (t[r] != null) {
            br(e, 44, Xc(r, t[r]));
          }
        }
      });
      br(e, 616);
    }
  }
}
function pu(e) {
  var t = 1;
  if (t != 0) {
    br(e, 611, Wr(t));
    br(
      e,
      43,
      Qc({
        sz: 12,
        color: {
          theme: 1,
        },
        name: "Calibri",
        family: 2,
        scheme: "minor",
      }),
    );
    br(e, 612);
  }
}
function hu(e) {
  var t = 2;
  if (t != 0) {
    br(e, 603, Wr(t));
    br(
      e,
      45,
      nu({
        patternType: "none",
      }),
    );
    br(
      e,
      45,
      nu({
        patternType: "gray125",
      }),
    );
    br(e, 604);
  }
}
function fu(e) {
  var t = 1;
  if (t != 0) {
    br(e, 613, Wr(t));
    br(e, 46, ou({}));
    br(e, 614);
  }
}
function mu(e) {
  var t = 1;
  br(e, 626, Wr(t));
  br(
    e,
    47,
    iu(
      {
        numFmtId: 0,
        fontId: 0,
        fillId: 0,
        borderId: 0,
      },
      65535,
    ),
  );
  br(e, 627);
}
function gu(e, t) {
  br(e, 617, Wr(t.length));
  t.forEach(function (t) {
    br(e, 47, iu(t, 0));
  });
  br(e, 618);
}
function yu(e) {
  var t = 1;
  br(e, 619, Wr(t));
  br(
    e,
    48,
    lu({
      xfId: 0,
      builtinId: 0,
      name: "Normal",
    }),
  );
  br(e, 620);
}
function _u(e) {
  var t = 0;
  br(e, 505, Wr(t));
  br(e, 506);
}
function wu(e) {
  var t = 0;
  br(e, 508, cu(t, "TableStyleMedium9", "PivotStyleMedium4"));
  br(e, 509);
}
function bu() {}
function vu(e, t) {
  var n = wr();
  br(n, 278);
  du(n, e.SSF);
  pu(n, e);
  hu(n, e);
  fu(n, e);
  mu(n, e);
  gu(n, t.cellXfs);
  yu(n, e);
  _u(n, e);
  wu(n, e);
  bu(n, e);
  br(n, 279);
  return n.end();
}
var ku = [
  "</a:lt1>",
  "</a:dk1>",
  "</a:lt2>",
  "</a:dk2>",
  "</a:accent1>",
  "</a:accent2>",
  "</a:accent3>",
  "</a:accent4>",
  "</a:accent5>",
  "</a:accent6>",
  "</a:hlink>",
  "</a:folHlink>",
];
function Su(e, t, n) {
  t.themeElements.clrScheme = [];
  var r = {};
  (e[0].match(Wt) || []).forEach(function (e) {
    var i = Jt(e);
    switch (i[0]) {
      case "<a:clrScheme":
      case "</a:clrScheme>":
        break;
      case "<a:srgbClr":
        r.rgb = i.val;
        break;
      case "<a:sysClr":
        r.rgb = i.lastClr;
        break;
      case "<a:dk1>":
      case "</a:dk1>":
      case "<a:lt1>":
      case "</a:lt1>":
      case "<a:dk2>":
      case "</a:dk2>":
      case "<a:lt2>":
      case "</a:lt2>":
      case "<a:accent1>":
      case "</a:accent1>":
      case "<a:accent2>":
      case "</a:accent2>":
      case "<a:accent3>":
      case "</a:accent3>":
      case "<a:accent4>":
      case "</a:accent4>":
      case "<a:accent5>":
      case "</a:accent5>":
      case "<a:accent6>":
      case "</a:accent6>":
      case "<a:hlink>":
      case "</a:hlink>":
      case "<a:folHlink>":
      case "</a:folHlink>":
        if (i[0].charAt(1) === "/") {
          t.themeElements.clrScheme[ku.indexOf(i[0])] = r;
          r = {};
        } else {
          r.name = i[0].slice(3, i[0].length - 1);
        }
        break;
      default:
        if (n && n.WTF) {
          throw new Error("Unrecognized " + i[0] + " in clrScheme");
        }
    }
  });
}
function xu() {}
function Cu() {}
var Eu = /<a:clrScheme([^>]*)>[\s\S]*<\/a:clrScheme>/;
var Iu = /<a:fontScheme([^>]*)>[\s\S]*<\/a:fontScheme>/;
var Tu = /<a:fmtScheme([^>]*)>[\s\S]*<\/a:fmtScheme>/;
function Au(e, t, n) {
  var r;
  t.themeElements = {};
  [
    ["clrScheme", Eu, Su],
    ["fontScheme", Iu, xu],
    ["fmtScheme", Tu, Cu],
  ].forEach(function (i) {
    if (!(r = e.match(i[1]))) {
      throw new Error(i[0] + " not found in themeElements");
    }
    i[2](r, t, n);
  });
}
var Pu = /<a:themeElements([^>]*)>[\s\S]*<\/a:themeElements>/;
function Du(e, t) {
  var n;
  if (!e || e.length === 0) {
    e = Mu();
  }
  var r = {};
  if (!(n = e.match(Pu))) {
    throw new Error("themeElements not found in theme");
  }
  Au(n[0], r, t);
  r.raw = e;
  return r;
}
function Mu(e, t) {
  if (t && t.themeXLSX) {
    return t.themeXLSX;
  }
  if (e && typeof e.raw == "string") {
    return e.raw;
  }
  var n = [Bt];
  n[n.length] =
    '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Office Theme">';
  n[n.length] = "<a:themeElements>";
  n[n.length] = '<a:clrScheme name="Office">';
  n[n.length] = '<a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>';
  n[n.length] = '<a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>';
  n[n.length] = '<a:dk2><a:srgbClr val="1F497D"/></a:dk2>';
  n[n.length] = '<a:lt2><a:srgbClr val="EEECE1"/></a:lt2>';
  n[n.length] = '<a:accent1><a:srgbClr val="4F81BD"/></a:accent1>';
  n[n.length] = '<a:accent2><a:srgbClr val="C0504D"/></a:accent2>';
  n[n.length] = '<a:accent3><a:srgbClr val="9BBB59"/></a:accent3>';
  n[n.length] = '<a:accent4><a:srgbClr val="8064A2"/></a:accent4>';
  n[n.length] = '<a:accent5><a:srgbClr val="4BACC6"/></a:accent5>';
  n[n.length] = '<a:accent6><a:srgbClr val="F79646"/></a:accent6>';
  n[n.length] = '<a:hlink><a:srgbClr val="0000FF"/></a:hlink>';
  n[n.length] = '<a:folHlink><a:srgbClr val="800080"/></a:folHlink>';
  n[n.length] = "</a:clrScheme>";
  n[n.length] = '<a:fontScheme name="Office">';
  n[n.length] = "<a:majorFont>";
  n[n.length] = '<a:latin typeface="Cambria"/>';
  n[n.length] = '<a:ea typeface=""/>';
  n[n.length] = '<a:cs typeface=""/>';
  n[n.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>';
  n[n.length] = '<a:font script="Hang" typeface="맑은 고딕"/>';
  n[n.length] = '<a:font script="Hans" typeface="宋体"/>';
  n[n.length] = '<a:font script="Hant" typeface="新細明體"/>';
  n[n.length] = '<a:font script="Arab" typeface="Times New Roman"/>';
  n[n.length] = '<a:font script="Hebr" typeface="Times New Roman"/>';
  n[n.length] = '<a:font script="Thai" typeface="Tahoma"/>';
  n[n.length] = '<a:font script="Ethi" typeface="Nyala"/>';
  n[n.length] = '<a:font script="Beng" typeface="Vrinda"/>';
  n[n.length] = '<a:font script="Gujr" typeface="Shruti"/>';
  n[n.length] = '<a:font script="Khmr" typeface="MoolBoran"/>';
  n[n.length] = '<a:font script="Knda" typeface="Tunga"/>';
  n[n.length] = '<a:font script="Guru" typeface="Raavi"/>';
  n[n.length] = '<a:font script="Cans" typeface="Euphemia"/>';
  n[n.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>';
  n[n.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>';
  n[n.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>';
  n[n.length] = '<a:font script="Thaa" typeface="MV Boli"/>';
  n[n.length] = '<a:font script="Deva" typeface="Mangal"/>';
  n[n.length] = '<a:font script="Telu" typeface="Gautami"/>';
  n[n.length] = '<a:font script="Taml" typeface="Latha"/>';
  n[n.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>';
  n[n.length] = '<a:font script="Orya" typeface="Kalinga"/>';
  n[n.length] = '<a:font script="Mlym" typeface="Kartika"/>';
  n[n.length] = '<a:font script="Laoo" typeface="DokChampa"/>';
  n[n.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>';
  n[n.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>';
  n[n.length] = '<a:font script="Viet" typeface="Times New Roman"/>';
  n[n.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>';
  n[n.length] = '<a:font script="Geor" typeface="Sylfaen"/>';
  n[n.length] = "</a:majorFont>";
  n[n.length] = "<a:minorFont>";
  n[n.length] = '<a:latin typeface="Calibri"/>';
  n[n.length] = '<a:ea typeface=""/>';
  n[n.length] = '<a:cs typeface=""/>';
  n[n.length] = '<a:font script="Jpan" typeface="ＭＳ Ｐゴシック"/>';
  n[n.length] = '<a:font script="Hang" typeface="맑은 고딕"/>';
  n[n.length] = '<a:font script="Hans" typeface="宋体"/>';
  n[n.length] = '<a:font script="Hant" typeface="新細明體"/>';
  n[n.length] = '<a:font script="Arab" typeface="Arial"/>';
  n[n.length] = '<a:font script="Hebr" typeface="Arial"/>';
  n[n.length] = '<a:font script="Thai" typeface="Tahoma"/>';
  n[n.length] = '<a:font script="Ethi" typeface="Nyala"/>';
  n[n.length] = '<a:font script="Beng" typeface="Vrinda"/>';
  n[n.length] = '<a:font script="Gujr" typeface="Shruti"/>';
  n[n.length] = '<a:font script="Khmr" typeface="DaunPenh"/>';
  n[n.length] = '<a:font script="Knda" typeface="Tunga"/>';
  n[n.length] = '<a:font script="Guru" typeface="Raavi"/>';
  n[n.length] = '<a:font script="Cans" typeface="Euphemia"/>';
  n[n.length] = '<a:font script="Cher" typeface="Plantagenet Cherokee"/>';
  n[n.length] = '<a:font script="Yiii" typeface="Microsoft Yi Baiti"/>';
  n[n.length] = '<a:font script="Tibt" typeface="Microsoft Himalaya"/>';
  n[n.length] = '<a:font script="Thaa" typeface="MV Boli"/>';
  n[n.length] = '<a:font script="Deva" typeface="Mangal"/>';
  n[n.length] = '<a:font script="Telu" typeface="Gautami"/>';
  n[n.length] = '<a:font script="Taml" typeface="Latha"/>';
  n[n.length] = '<a:font script="Syrc" typeface="Estrangelo Edessa"/>';
  n[n.length] = '<a:font script="Orya" typeface="Kalinga"/>';
  n[n.length] = '<a:font script="Mlym" typeface="Kartika"/>';
  n[n.length] = '<a:font script="Laoo" typeface="DokChampa"/>';
  n[n.length] = '<a:font script="Sinh" typeface="Iskoola Pota"/>';
  n[n.length] = '<a:font script="Mong" typeface="Mongolian Baiti"/>';
  n[n.length] = '<a:font script="Viet" typeface="Arial"/>';
  n[n.length] = '<a:font script="Uigh" typeface="Microsoft Uighur"/>';
  n[n.length] = '<a:font script="Geor" typeface="Sylfaen"/>';
  n[n.length] = "</a:minorFont>";
  n[n.length] = "</a:fontScheme>";
  n[n.length] = '<a:fmtScheme name="Office">';
  n[n.length] = "<a:fillStyleLst>";
  n[n.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
  n[n.length] = '<a:gradFill rotWithShape="1">';
  n[n.length] = "<a:gsLst>";
  n[n.length] =
    '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="50000"/><a:satMod val="300000"/></a:schemeClr></a:gs>';
  n[n.length] =
    '<a:gs pos="35000"><a:schemeClr val="phClr"><a:tint val="37000"/><a:satMod val="300000"/></a:schemeClr></a:gs>';
  n[n.length] =
    '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="15000"/><a:satMod val="350000"/></a:schemeClr></a:gs>';
  n[n.length] = "</a:gsLst>";
  n[n.length] = '<a:lin ang="16200000" scaled="1"/>';
  n[n.length] = "</a:gradFill>";
  n[n.length] = '<a:gradFill rotWithShape="1">';
  n[n.length] = "<a:gsLst>";
  n[n.length] =
    '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="100000"/><a:shade val="100000"/><a:satMod val="130000"/></a:schemeClr></a:gs>';
  n[n.length] =
    '<a:gs pos="100000"><a:schemeClr val="phClr"><a:tint val="50000"/><a:shade val="100000"/><a:satMod val="350000"/></a:schemeClr></a:gs>';
  n[n.length] = "</a:gsLst>";
  n[n.length] = '<a:lin ang="16200000" scaled="0"/>';
  n[n.length] = "</a:gradFill>";
  n[n.length] = "</a:fillStyleLst>";
  n[n.length] = "<a:lnStyleLst>";
  n[n.length] =
    '<a:ln w="9525" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"><a:shade val="95000"/><a:satMod val="105000"/></a:schemeClr></a:solidFill><a:prstDash val="solid"/></a:ln>';
  n[n.length] =
    '<a:ln w="25400" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>';
  n[n.length] =
    '<a:ln w="38100" cap="flat" cmpd="sng" algn="ctr"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>';
  n[n.length] = "</a:lnStyleLst>";
  n[n.length] = "<a:effectStyleLst>";
  n[n.length] = "<a:effectStyle>";
  n[n.length] = "<a:effectLst>";
  n[n.length] =
    '<a:outerShdw blurRad="40000" dist="20000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="38000"/></a:srgbClr></a:outerShdw>';
  n[n.length] = "</a:effectLst>";
  n[n.length] = "</a:effectStyle>";
  n[n.length] = "<a:effectStyle>";
  n[n.length] = "<a:effectLst>";
  n[n.length] =
    '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>';
  n[n.length] = "</a:effectLst>";
  n[n.length] = "</a:effectStyle>";
  n[n.length] = "<a:effectStyle>";
  n[n.length] = "<a:effectLst>";
  n[n.length] =
    '<a:outerShdw blurRad="40000" dist="23000" dir="5400000" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="35000"/></a:srgbClr></a:outerShdw>';
  n[n.length] = "</a:effectLst>";
  n[n.length] =
    '<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d>';
  n[n.length] = '<a:sp3d><a:bevelT w="63500" h="25400"/></a:sp3d>';
  n[n.length] = "</a:effectStyle>";
  n[n.length] = "</a:effectStyleLst>";
  n[n.length] = "<a:bgFillStyleLst>";
  n[n.length] = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
  n[n.length] = '<a:gradFill rotWithShape="1">';
  n[n.length] = "<a:gsLst>";
  n[n.length] =
    '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/><a:satMod val="350000"/></a:schemeClr></a:gs>';
  n[n.length] =
    '<a:gs pos="40000"><a:schemeClr val="phClr"><a:tint val="45000"/><a:shade val="99000"/><a:satMod val="350000"/></a:schemeClr></a:gs>';
  n[n.length] =
    '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="20000"/><a:satMod val="255000"/></a:schemeClr></a:gs>';
  n[n.length] = "</a:gsLst>";
  n[n.length] =
    '<a:path path="circle"><a:fillToRect l="50000" t="-80000" r="50000" b="180000"/></a:path>';
  n[n.length] = "</a:gradFill>";
  n[n.length] = '<a:gradFill rotWithShape="1">';
  n[n.length] = "<a:gsLst>";
  n[n.length] =
    '<a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="80000"/><a:satMod val="300000"/></a:schemeClr></a:gs>';
  n[n.length] =
    '<a:gs pos="100000"><a:schemeClr val="phClr"><a:shade val="30000"/><a:satMod val="200000"/></a:schemeClr></a:gs>';
  n[n.length] = "</a:gsLst>";
  n[n.length] =
    '<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>';
  n[n.length] = "</a:gradFill>";
  n[n.length] = "</a:bgFillStyleLst>";
  n[n.length] = "</a:fmtScheme>";
  n[n.length] = "</a:themeElements>";
  n[n.length] = "<a:objectDefaults>";
  n[n.length] = "<a:spDef>";
  n[n.length] =
    '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="1"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="3"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="2"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></a:style>';
  n[n.length] = "</a:spDef>";
  n[n.length] = "<a:lnDef>";
  n[n.length] =
    '<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx="2"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="1"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></a:style>';
  n[n.length] = "</a:lnDef>";
  n[n.length] = "</a:objectDefaults>";
  n[n.length] = "<a:extraClrSchemeLst/>";
  n[n.length] = "</a:theme>";
  return n.join("");
}
function Ou(e, t, n) {
  var r = e.l + t;
  var i = e.read_shift(4);
  if (i !== 124226) {
    if (n.cellStyles) {
      var s;
      var a = e.slice(e.l);
      e.l = r;
      try {
        s = Ft(a, {
          type: "array",
        });
      } catch (l) {
        return;
      }
      var o = Lt(s, "theme/theme/theme1.xml", true);
      if (o) {
        return Du(o, n);
      }
    } else {
      e.l = r;
    }
  }
}
function Lu(e) {
  return e.read_shift(4);
}
function Ru(e) {
  var t = {};
  t.xclrType = e.read_shift(2);
  t.nTintShade = e.read_shift(2);
  switch (t.xclrType) {
    case 0:
      e.l += 4;
      break;
    case 1:
      t.xclrValue = Nu(e, 4);
      break;
    case 2:
      t.xclrValue = ka(e, 4);
      break;
    case 3:
      t.xclrValue = Lu(e, 4);
      break;
    case 4:
      e.l += 4;
      break;
  }
  e.l += 8;
  return t;
}
function Nu(e, t) {
  return gr(e, t);
}
function qu(e, t) {
  return gr(e, t);
}
function ju(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2) - 4;
  var r = [t];
  switch (t) {
    case 4:
    case 5:
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 13:
      r[1] = Ru(e, n);
      break;
    case 6:
      r[1] = qu(e, n);
      break;
    case 14:
    case 15:
      r[1] = e.read_shift(n === 1 ? 1 : 2);
      break;
    default:
      throw new Error("Unrecognized ExtProp type: " + t + " " + n);
  }
  return r;
}
function Fu(e, t) {
  var n = e.l + t;
  e.l += 2;
  var r = e.read_shift(2);
  e.l += 2;
  var i = e.read_shift(2);
  var s = [];
  while (i-- > 0) {
    s.push(ju(e, n - e.l));
  }
  return {
    ixfe: r,
    ext: s,
  };
}
function Uu(e, t) {
  t.forEach(function (e) {
    switch (e[0]) {
      case 4:
        break;
      case 5:
        break;
      case 6:
        break;
      case 7:
        break;
      case 8:
        break;
      case 9:
        break;
      case 10:
        break;
      case 11:
        break;
      case 13:
        break;
      case 14:
        break;
      case 15:
        break;
    }
  });
}
function Bu(e, t) {
  return {
    flags: e.read_shift(4),
    version: e.read_shift(4),
    name: Kr(e, t - 8),
  };
}
function $u(e) {
  var t = yr(12 + e.name.length * 2);
  t.write_shift(4, e.flags);
  t.write_shift(4, e.version);
  Hr(e.name, t);
  return t.slice(0, t.l);
}
function Vu(e) {
  var t = [];
  var n = e.read_shift(4);
  while (n-- > 0) {
    t.push([e.read_shift(4), e.read_shift(4)]);
  }
  return t;
}
function zu(e) {
  var t = yr(4 + e.length * 8);
  t.write_shift(4, e.length);
  for (var n = 0; n < e.length; ++n) {
    t.write_shift(4, e[n][0]);
    t.write_shift(4, e[n][1]);
  }
  return t;
}
function Wu(e, t) {
  var n = yr(8 + t.length * 2);
  n.write_shift(4, e);
  Hr(t, n);
  return n.slice(0, n.l);
}
function Ku(e) {
  e.l += 4;
  return e.read_shift(4) != 0;
}
function Hu(e, t) {
  var n = yr(8);
  n.write_shift(4, e);
  n.write_shift(4, t ? 1 : 0);
  return n;
}
function Ju(e, t, n) {
  var r = {
    Types: [],
    Cell: [],
    Value: [],
  };
  var i = n || {};
  var s = [];
  var a = false;
  var o = 2;
  _r(e, function (e, t, n) {
    switch (n) {
      case 335:
        r.Types.push({
          name: e.name,
        });
        break;
      case 51:
        e.forEach(function (e) {
          if (o == 1) {
            r.Cell.push({
              type: r.Types[e[0] - 1].name,
              index: e[1],
            });
          } else if (o == 0) {
            r.Value.push({
              type: r.Types[e[0] - 1].name,
              index: e[1],
            });
          }
        });
        break;
      case 337:
        o = e ? 1 : 0;
        break;
      case 338:
        o = 2;
        break;
      case 35:
        s.push(n);
        a = true;
        break;
      case 36:
        s.pop();
        a = false;
        break;
      default:
        if (t.T);
        else if (!a || (i.WTF && s[s.length - 1] != 35)) {
          throw new Error("Unexpected record 0x" + n.toString(16));
        }
    }
  });
  return r;
}
function Gu() {
  var e = wr();
  br(e, 332);
  br(e, 334, Wr(1));
  br(
    e,
    335,
    $u({
      name: "XLDAPR",
      version: 120000,
      flags: 3496657072,
    }),
  );
  br(e, 336);
  br(e, 339, Wu(1, "XLDAPR"));
  br(e, 52);
  br(e, 35, Wr(514));
  br(e, 4096, Wr(0));
  br(e, 4097, ra(1));
  br(e, 36);
  br(e, 53);
  br(e, 340);
  br(e, 337, Hu(1, true));
  br(e, 51, zu([[1, 0]]));
  br(e, 338);
  br(e, 333);
  return e.end();
}
function Xu(e, t, n) {
  var r = {
    Types: [],
    Cell: [],
    Value: [],
  };
  if (!e) {
    return r;
  }
  var i;
  var s = false;
  var a = 2;
  e.replace(Wt, function (e) {
    var t = Jt(e);
    switch (Gt(t[0])) {
      case "<?xml":
        break;
      case "<metadata":
      case "</metadata>":
        break;
      case "<metadataTypes":
      case "</metadataTypes>":
        break;
      case "<metadataType":
        r.Types.push({
          name: t.name,
        });
        break;
      case "</metadataType>":
        break;
      case "<futureMetadata":
        for (var o = 0; o < r.Types.length; ++o) {
          if (r.Types[o].name == t.name) {
            i = r.Types[o];
          }
        }
        break;
      case "</futureMetadata>":
        break;
      case "<bk>":
        break;
      case "</bk>":
        break;
      case "<rc":
        if (a == 1) {
          r.Cell.push({
            type: r.Types[t.t - 1].name,
            index: +t.v,
          });
        } else if (a == 0) {
          r.Value.push({
            type: r.Types[t.t - 1].name,
            index: +t.v,
          });
        }
        break;
      case "</rc>":
        break;
      case "<cellMetadata":
        a = 1;
        break;
      case "</cellMetadata>":
        a = 2;
        break;
      case "<valueMetadata":
        a = 0;
        break;
      case "</valueMetadata>":
        a = 2;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        s = true;
        break;
      case "</ext>":
        s = false;
        break;
      case "<rvb":
        if (!i) {
          break;
        }
        i.offsets ||= [];
        i.offsets.push(+t.i);
        break;
      default:
        if (!s && n.WTF) {
          throw new Error("unrecognized " + t[0] + " in metadata");
        }
    }
    return e;
  });
  return r;
}
function Yu() {
  var e = [Bt];
  e.push(
    '<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xlrd="http://schemas.microsoft.com/office/spreadsheetml/2017/richdata" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray">\n  <metadataTypes count="1">\n    <metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/>\n  </metadataTypes>\n  <futureMetadata name="XLDAPR" count="1">\n    <bk>\n      <extLst>\n        <ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}">\n          <xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/>\n        </ext>\n      </extLst>\n    </bk>\n  </futureMetadata>\n  <cellMetadata count="1">\n    <bk>\n      <rc t="1" v="0"/>\n    </bk>\n  </cellMetadata>\n</metadata>',
  );
  return e.join("");
}
function Qu(e) {
  var t = [];
  if (!e) {
    return t;
  }
  var n = 1;
  (e.match(Wt) || []).forEach(function (e) {
    var r = Jt(e);
    switch (r[0]) {
      case "<?xml":
        break;
      case "<calcChain":
      case "<calcChain>":
      case "</calcChain>":
        break;
      case "<c":
        delete r[0];
        if (r.i) {
          n = r.i;
        } else {
          r.i = n;
        }
        t.push(r);
        break;
    }
  });
  return t;
}
function Zu(e) {
  var t = {};
  t.i = e.read_shift(4);
  var n = {};
  n.r = e.read_shift(4);
  n.c = e.read_shift(4);
  t.r = Rr(n);
  var r = e.read_shift(1);
  if (r & 2) {
    t.l = "1";
  }
  if (r & 8) {
    t.a = "1";
  }
  return t;
}
function ed(e, t, n) {
  var r = [];
  var i = false;
  _r(e, function (e, t, s) {
    switch (s) {
      case 63:
        r.push(e);
        break;
      default:
        if (t.T);
        else if (!i || n.WTF) {
          throw new Error("Unexpected record 0x" + s.toString(16));
        }
    }
  });
  return r;
}
function td() {}
function nd(e, t, n, r) {
  if (!e) {
    return e;
  }
  var i = r || {};
  var s = false;
  var a = false;
  _r(
    e,
    function (e, t, n) {
      if (!a) {
        switch (n) {
          case 359:
          case 363:
          case 364:
          case 366:
          case 367:
          case 368:
          case 369:
          case 370:
          case 371:
          case 472:
          case 577:
          case 578:
          case 579:
          case 580:
          case 581:
          case 582:
          case 583:
          case 584:
          case 585:
          case 586:
          case 587:
            break;
          case 35:
            s = true;
            break;
          case 36:
            s = false;
            break;
          default:
            if (t.T);
            else if (!s || i.WTF) {
              throw new Error("Unexpected record 0x" + n.toString(16));
            }
        }
      }
    },
    i,
  );
}
function rd(e, t) {
  if (!e) {
    return "??";
  }
  var n = (e.match(/<c:chart [^>]*r:id="([^"]*)"/) || ["", ""])[1];
  return t["!id"][n].Target;
}
var id = 1024;
function sd(e, t) {
  var n = [21600, 21600];
  var r = ["m0,0l0", n[1], n[0], n[1], n[0], "0xe"].join(",");
  var i = [
    Cn("xml", null, {
      "xmlns:v": Mn.v,
      "xmlns:o": Mn.o,
      "xmlns:x": Mn.x,
      "xmlns:mv": Mn.mv,
    }).replace(/\/>/, ">"),
    Cn(
      "o:shapelayout",
      Cn("o:idmap", null, {
        "v:ext": "edit",
        data: e,
      }),
      {
        "v:ext": "edit",
      },
    ),
    Cn(
      "v:shapetype",
      [
        Cn("v:stroke", null, {
          joinstyle: "miter",
        }),
        Cn("v:path", null, {
          gradientshapeok: "t",
          "o:connecttype": "rect",
        }),
      ].join(""),
      {
        id: "_x0000_t202",
        "o:spt": 202,
        coordsize: n.join(","),
        path: r,
      },
    ),
  ];
  while (id < e * 1000) {
    id += 1000;
  }
  t.forEach(function (e) {
    var t = Lr(e[0]);
    var n = {
      color2: "#BEFF82",
      type: "gradient",
    };
    if (n.type == "gradient") {
      n.angle = "-180";
    }
    var r =
      n.type == "gradient"
        ? Cn("o:fill", null, {
            type: "gradientUnscaled",
            "v:ext": "view",
          })
        : null;
    var s = Cn("v:fill", r, n);
    var a = {
      on: "t",
      obscured: "t",
    };
    ++id;
    i = i.concat([
      "<v:shape" +
        xn({
          id: "_x0000_s" + id,
          type: "#_x0000_t202",
          style:
            "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" +
            (e[1].hidden ? ";visibility:hidden" : ""),
          fillcolor: "#ECFAD4",
          strokecolor: "#edeaa1",
        }) +
        ">",
      s,
      Cn("v:shadow", null, a),
      Cn("v:path", null, {
        "o:connecttype": "none",
      }),
      '<v:textbox><div style="text-align:left"></div></v:textbox>',
      '<x:ClientData ObjectType="Note">',
      "<x:MoveWithCells/>",
      "<x:SizeWithCells/>",
      Sn(
        "x:Anchor",
        [t.c + 1, 0, t.r + 1, 0, t.c + 3, 20, t.r + 5, 20].join(","),
      ),
      Sn("x:AutoFill", "False"),
      Sn("x:Row", String(t.r)),
      Sn("x:Column", String(t.c)),
      e[1].hidden ? "" : "<x:Visible/>",
      "</x:ClientData>",
      "</v:shape>",
    ]);
  });
  i.push("</xml>");
  return i.join("");
}
function ad(e, t, n, r) {
  var i;
  var s = Array.isArray(e);
  t.forEach(function (t) {
    var a = Lr(t.ref);
    if (s) {
      e[a.r] ||= [];
      i = e[a.r][a.c];
    } else {
      i = e[t.ref];
    }
    if (!i) {
      i = {
        t: "z",
      };
      if (s) {
        e[a.r][a.c] = i;
      } else {
        e[t.ref] = i;
      }
      var o = jr(e["!ref"] || "BDWGO1000001:A1");
      if (o.s.r > a.r) {
        o.s.r = a.r;
      }
      if (o.e.r < a.r) {
        o.e.r = a.r;
      }
      if (o.s.c > a.c) {
        o.s.c = a.c;
      }
      if (o.e.c < a.c) {
        o.e.c = a.c;
      }
      var l = qr(o);
      if (l !== e["!ref"]) {
        e["!ref"] = l;
      }
    }
    i.c ||= [];
    var c = {
      a: t.author,
      t: t.t,
      r: t.r,
      T: n,
    };
    if (t.h) {
      c.h = t.h;
    }
    for (var u = i.c.length - 1; u >= 0; --u) {
      if (!n && i.c[u].T) {
        return;
      }
      if (n && !i.c[u].T) {
        i.c.splice(u, 1);
      }
    }
    if (n && r) {
      for (u = 0; u < r.length; ++u) {
        if (c.a == r[u].id) {
          c.a = r[u].name || c.a;
          break;
        }
      }
    }
    i.c.push(c);
  });
}
function od(e, t) {
  if (e.match(/<(?:\w+:)?comments *\/>/)) {
    return [];
  }
  var n = [];
  var r = [];
  var i = e.match(/<(?:\w+:)?authors>([\s\S]*)<\/(?:\w+:)?authors>/);
  if (i && i[1]) {
    i[1].split(/<\/\w*:?author>/).forEach(function (e) {
      if (e !== "" && e.trim() !== "") {
        var t = e.match(/<(?:\w+:)?author[^>]*>(.*)/);
        if (t) {
          n.push(t[1]);
        }
      }
    });
  }
  var s = e.match(/<(?:\w+:)?commentList>([\s\S]*)<\/(?:\w+:)?commentList>/);
  if (s && s[1]) {
    s[1].split(/<\/\w*:?comment>/).forEach(function (e) {
      if (e !== "" && e.trim() !== "") {
        var i = e.match(/<(?:\w+:)?comment[^>]*>/);
        if (i) {
          var s = Jt(i[0]);
          var a = {
            author: (s.authorId && n[s.authorId]) || "sheetjsghost",
            ref: s.ref,
            guid: s.guid,
          };
          var o = Lr(s.ref);
          if (!t.sheetRows || !(t.sheetRows <= o.r)) {
            var l = e.match(/<(?:\w+:)?text>([\s\S]*)<\/(?:\w+:)?text>/);
            var c = (!!l && !!l[1] && Nl(l[1])) || {
              r: "",
              t: "",
              h: "",
            };
            a.r = c.r;
            if (c.r == "<t></t>") {
              c.t = c.h = "";
            }
            a.t = (c.t || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
            if (t.cellHTML) {
              a.h = c.h;
            }
            r.push(a);
          }
        }
      }
    });
  }
  return r;
}
function ld(e) {
  var t = [
    Bt,
    Cn("comments", null, {
      xmlns: Dn[0],
    }),
  ];
  var n = [];
  t.push("<authors>");
  e.forEach(function (e) {
    e[1].forEach(function (e) {
      var r = tn(e.a);
      if (n.indexOf(r) == -1) {
        n.push(r);
        t.push("<author>" + r + "</author>");
      }
      if (e.T && e.ID && n.indexOf("tc=" + e.ID) == -1) {
        n.push("tc=" + e.ID);
        t.push("<author>tc=" + e.ID + "</author>");
      }
    });
  });
  if (n.length == 0) {
    n.push("SheetJ5");
    t.push("<author>SheetJ5</author>");
  }
  t.push("</authors>");
  t.push("<commentList>");
  e.forEach(function (e) {
    var r = 0;
    var i = [];
    if (e[1][0] && e[1][0].T && e[1][0].ID) {
      r = n.indexOf("tc=" + e[1][0].ID);
    } else {
      e[1].forEach(function (e) {
        if (e.a) {
          r = n.indexOf(tn(e.a));
        }
        i.push(e.t || "");
      });
    }
    t.push('<comment ref="' + e[0] + '" authorId="' + r + '"><text>');
    if (i.length <= 1) {
      t.push(Sn("t", tn(i[0] || "")));
    } else {
      var s = "Comment:\n    " + i[0] + "\n";
      for (var a = 1; a < i.length; ++a) {
        s += "Reply:\n    " + i[a] + "\n";
      }
      t.push(Sn("t", tn(s)));
    }
    t.push("</text></comment>");
  });
  t.push("</commentList>");
  if (t.length > 2) {
    t[t.length] = "</comments>";
    t[1] = t[1].replace("/>", ">");
  }
  return t.join("");
}
function cd(e, t) {
  var n = [];
  var r = false;
  var i = {};
  var s = 0;
  e.replace(Wt, function (a, o) {
    var l = Jt(a);
    switch (Gt(l[0])) {
      case "<?xml":
        break;
      case "<ThreadedComments":
        break;
      case "</ThreadedComments>":
        break;
      case "<threadedComment":
        i = {
          author: l.personId,
          guid: l.id,
          ref: l.ref,
          T: 1,
        };
        break;
      case "</threadedComment>":
        if (i.t != null) {
          n.push(i);
        }
        break;
      case "<text>":
      case "<text":
        s = o + a.length;
        break;
      case "</text>":
        i.t = e.slice(s, o).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
        break;
      case "<mentions":
      case "<mentions>":
        r = true;
        break;
      case "</mentions>":
        r = false;
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        r = true;
        break;
      case "</ext>":
        r = false;
        break;
      default:
        if (!r && t.WTF) {
          throw new Error("unrecognized " + l[0] + " in threaded comments");
        }
    }
    return a;
  });
  return n;
}
function ud(e, t, n) {
  var r = [
    Bt,
    Cn("ThreadedComments", null, {
      xmlns: Pn.TCMNT,
    }).replace(/[\/]>/, ">"),
  ];
  e.forEach(function (e) {
    var i = "";
    (e[1] || []).forEach(function (s, a) {
      if (s.T) {
        if (s.a && t.indexOf(s.a) == -1) {
          t.push(s.a);
        }
        var o = {
          ref: e[0],
          id:
            "{54EE7951-7262-4200-6969-" +
            ("000000000000" + n.tcid++).slice(-12) +
            "}",
        };
        if (a == 0) {
          i = o.id;
        } else {
          o.parentId = i;
        }
        s.ID = o.id;
        if (s.a) {
          o.personId =
            "{54EE7950-7262-4200-6969-" +
            ("000000000000" + t.indexOf(s.a)).slice(-12) +
            "}";
        }
        r.push(Cn("threadedComment", Sn("text", s.t || ""), o));
      } else {
        delete s.ID;
      }
    });
  });
  r.push("</ThreadedComments>");
  return r.join("");
}
function dd(e, t) {
  var n = [];
  var r = false;
  e.replace(Wt, function (e) {
    var i = Jt(e);
    switch (Gt(i[0])) {
      case "<?xml":
        break;
      case "<personList":
        break;
      case "</personList>":
        break;
      case "<person":
        n.push({
          name: i.displayname,
          id: i.id,
        });
        break;
      case "</person>":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        r = true;
        break;
      case "</ext>":
        r = false;
        break;
      default:
        if (!r && t.WTF) {
          throw new Error("unrecognized " + i[0] + " in threaded comments");
        }
    }
    return e;
  });
  return n;
}
function pd(e) {
  var t = [
    Bt,
    Cn("personList", null, {
      xmlns: Pn.TCMNT,
      "xmlns:x": Dn[0],
    }).replace(/[\/]>/, ">"),
  ];
  e.forEach(function (e, n) {
    t.push(
      Cn("person", null, {
        displayName: e,
        id: "{54EE7950-7262-4200-6969-" + ("000000000000" + n).slice(-12) + "}",
        userId: e,
        providerId: "None",
      }),
    );
  });
  t.push("</personList>");
  return t.join("");
}
function hd(e) {
  var t = {};
  t.iauthor = e.read_shift(4);
  var n = mi(e, 16);
  t.rfx = n.s;
  t.ref = Rr(n.s);
  e.l += 16;
  return t;
}
function fd(e, t) {
  if (t == null) {
    t = yr(36);
  }
  t.write_shift(4, e[1].iauthor);
  gi(e[0], t);
  t.write_shift(4, 0);
  t.write_shift(4, 0);
  t.write_shift(4, 0);
  t.write_shift(4, 0);
  return t;
}
var md = Kr;
function gd(e) {
  return Hr(e.slice(0, 54));
}
function yd(e, t) {
  var n = [];
  var r = [];
  var i = {};
  var s = false;
  _r(e, function (e, a, o) {
    switch (o) {
      case 632:
        r.push(e);
        break;
      case 635:
        i = e;
        break;
      case 637:
        i.t = e.t;
        i.h = e.h;
        i.r = e.r;
        break;
      case 636:
        i.author = r[i.iauthor];
        delete i.iauthor;
        if (t.sheetRows && i.rfx && t.sheetRows <= i.rfx.r) {
          break;
        }
        i.t ||= "";
        delete i.rfx;
        n.push(i);
        break;
      case 3072:
        break;
      case 35:
        s = true;
        break;
      case 36:
        s = false;
        break;
      case 37:
        break;
      case 38:
        break;
      default:
        if (a.T);
        else if (!s || t.WTF) {
          throw new Error("Unexpected record 0x" + o.toString(16));
        }
    }
  });
  return n;
}
function _d(e) {
  var t = wr();
  var n = [];
  br(t, 628);
  br(t, 630);
  e.forEach(function (e) {
    e[1].forEach(function (e) {
      if (!(n.indexOf(e.a) > -1)) {
        n.push(e.a.slice(0, 54));
        br(t, 632, gd(e.a));
      }
    });
  });
  br(t, 631);
  br(t, 633);
  e.forEach(function (e) {
    e[1].forEach(function (r) {
      r.iauthor = n.indexOf(r.a);
      var i = {
        s: Lr(e[0]),
        e: Lr(e[0]),
      };
      br(t, 635, fd([i, r]));
      if (r.t && r.t.length > 0) {
        br(t, 637, Zr(r));
      }
      br(t, 636);
      delete r.iauthor;
    });
  });
  br(t, 634);
  br(t, 629);
  return t.end();
}
var wd = "application/vnd.ms-office.vbaProject";
function bd(e) {
  var t = Ze.utils.cfb_new({
    root: "R",
  });
  e.FullPaths.forEach(function (n, r) {
    if (n.slice(-1) !== "/" && n.match(/_VBA_PROJECT_CUR/)) {
      var i = n
        .replace(/^[^\/]*/, "R")
        .replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
      Ze.utils.cfb_add(t, i, e.FileIndex[r].content);
    }
  });
  return Ze.write(t);
}
function vd(e, t) {
  t.FullPaths.forEach(function (n, r) {
    if (r != 0) {
      var i = n.replace(/[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
      if (i.slice(-1) !== "/") {
        Ze.utils.cfb_add(e, i, t.FileIndex[r].content);
      }
    }
  });
}
var kd = ["xlsb", "xlsm", "xlam", "biff8", "xla"];
function Sd() {
  return {
    "!type": "dialog",
  };
}
function xd() {
  return {
    "!type": "dialog",
  };
}
function Cd() {
  return {
    "!type": "macro",
  };
}
function Ed() {
  return {
    "!type": "macro",
  };
}
var Id = (function () {
  var e =
    /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g;
  var t = {
    r: 0,
    c: 0,
  };
  function n(e, n, r, i) {
    var s = false;
    var a = false;
    if (r.length == 0) {
      a = true;
    } else if (r.charAt(0) == "[") {
      a = true;
      r = r.slice(1, -1);
    }
    if (i.length == 0) {
      s = true;
    } else if (i.charAt(0) == "[") {
      s = true;
      i = i.slice(1, -1);
    }
    var o = r.length > 0 ? parseInt(r, 10) | 0 : 0;
    var l = i.length > 0 ? parseInt(i, 10) | 0 : 0;
    if (s) {
      l += t.c;
    } else {
      --l;
    }
    if (a) {
      o += t.r;
    } else {
      --o;
    }
    return n + (s ? "" : "$") + Pr(l) + (a ? "" : "$") + Er(o);
  }
  return function (r, i) {
    t = i;
    return r.replace(e, n);
  };
})();
var Td =
  /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g;
var Ad = (function () {
  return function (e, t) {
    return e.replace(Td, function (e, n, r, i, s, a) {
      var o = Ar(i) - (r ? 0 : t.c);
      var l = Cr(a) - (s ? 0 : t.r);
      var c = l == 0 ? "" : s ? l + 1 : "[" + l + "]";
      var u = o == 0 ? "" : r ? o + 1 : "[" + o + "]";
      return n + "R" + c + "C" + u;
    });
  };
})();
function Pd(e, t) {
  return e.replace(Td, function (e, n, r, i, s, a) {
    return (
      n +
      (r == "$" ? r + i : Pr(Ar(i) + t.c)) +
      (s == "$" ? s + a : Er(Cr(a) + t.r))
    );
  });
}
function Dd(e, t, n) {
  var r = Nr(t);
  var i = r.s;
  var s = Lr(n);
  var a = {
    r: s.r - i.r,
    c: s.c - i.c,
  };
  return Pd(e, a);
}
function Md(e) {
  return e.length != 1;
}
function Od(e) {
  return e.replace(/_xlfn\./g, "");
}
function Ld(e) {
  e.l += 1;
}
function Rd(e, t) {
  var n = e.read_shift(t == 1 ? 1 : 2);
  return [n & 16383, (n >> 14) & 1, (n >> 15) & 1];
}
function Nd(e, t, n) {
  var r = 2;
  if (n) {
    if (n.biff >= 2 && n.biff <= 5) {
      return qd(e, t, n);
    }
    if (n.biff == 12) {
      r = 4;
    }
  }
  var i = e.read_shift(r);
  var s = e.read_shift(r);
  var a = Rd(e, 2);
  var o = Rd(e, 2);
  return {
    s: {
      r: i,
      c: a[0],
      cRel: a[1],
      rRel: a[2],
    },
    e: {
      r: s,
      c: o[0],
      cRel: o[1],
      rRel: o[2],
    },
  };
}
function qd(e) {
  var t = Rd(e, 2);
  var n = Rd(e, 2);
  var r = e.read_shift(1);
  var i = e.read_shift(1);
  return {
    s: {
      r: t[0],
      c: r,
      cRel: t[1],
      rRel: t[2],
    },
    e: {
      r: n[0],
      c: i,
      cRel: n[1],
      rRel: n[2],
    },
  };
}
function jd(e, t, n) {
  if (n.biff < 8) {
    return qd(e, t, n);
  }
  var r = e.read_shift(n.biff == 12 ? 4 : 2);
  var i = e.read_shift(n.biff == 12 ? 4 : 2);
  var s = Rd(e, 2);
  var a = Rd(e, 2);
  return {
    s: {
      r: r,
      c: s[0],
      cRel: s[1],
      rRel: s[2],
    },
    e: {
      r: i,
      c: a[0],
      cRel: a[1],
      rRel: a[2],
    },
  };
}
function Fd(e, t, n) {
  if (n && n.biff >= 2 && n.biff <= 5) {
    return Ud(e, t, n);
  }
  var r = e.read_shift(n && n.biff == 12 ? 4 : 2);
  var i = Rd(e, 2);
  return {
    r: r,
    c: i[0],
    cRel: i[1],
    rRel: i[2],
  };
}
function Ud(e) {
  var t = Rd(e, 2);
  var n = e.read_shift(1);
  return {
    r: t[0],
    c: n,
    cRel: t[1],
    rRel: t[2],
  };
}
function Bd(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  return {
    r: t,
    c: n & 255,
    fQuoted: !!(n & 16384),
    cRel: n >> 15,
    rRel: n >> 15,
  };
}
function $d(e, t, n) {
  var r = n && n.biff ? n.biff : 8;
  if (r >= 2 && r <= 5) {
    return Vd(e, t, n);
  }
  var i = e.read_shift(r >= 12 ? 4 : 2);
  var s = e.read_shift(2);
  var a = (s & 16384) >> 14;
  var o = (s & 32768) >> 15;
  s &= 16383;
  if (o == 1) {
    while (i > 524287) {
      i -= 1048576;
    }
  }
  if (a == 1) {
    while (s > 8191) {
      s -= 16384;
    }
  }
  return {
    r: i,
    c: s,
    cRel: a,
    rRel: o,
  };
}
function Vd(e) {
  var t = e.read_shift(2);
  var n = e.read_shift(1);
  var r = (t & 32768) >> 15;
  var i = (t & 16384) >> 14;
  t &= 16383;
  if (r == 1 && t >= 8192) {
    t -= 16384;
  }
  if (i == 1 && n >= 128) {
    n -= 256;
  }
  return {
    r: t,
    c: n,
    cRel: i,
    rRel: r,
  };
}
function zd(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  var i = Nd(e, n.biff >= 2 && n.biff <= 5 ? 6 : 8, n);
  return [r, i];
}
function Wd(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  var i = e.read_shift(2, "i");
  var s = 8;
  if (n) {
    switch (n.biff) {
      case 5:
        e.l += 12;
        s = 6;
        break;
      case 12:
        s = 12;
        break;
    }
  }
  var a = Nd(e, s, n);
  return [r, i, a];
}
function Kd(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  e.l += n && n.biff > 8 ? 12 : n.biff < 8 ? 6 : 8;
  return [r];
}
function Hd(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  var i = e.read_shift(2);
  var s = 8;
  if (n) {
    switch (n.biff) {
      case 5:
        e.l += 12;
        s = 6;
        break;
      case 12:
        s = 12;
        break;
    }
  }
  e.l += s;
  return [r, i];
}
function Jd(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  var i = jd(e, t - 1, n);
  return [r, i];
}
function Gd(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  e.l += n.biff == 2 ? 6 : n.biff == 12 ? 14 : 7;
  return [r];
}
function Xd(e) {
  var t = e[e.l + 1] & 1;
  var n = 1;
  e.l += 4;
  return [t, n];
}
function Yd(e, t, n) {
  e.l += 2;
  for (
    var r = e.read_shift(n && n.biff == 2 ? 1 : 2), i = [], s = 0;
    s <= r;
    ++s
  ) {
    i.push(e.read_shift(n && n.biff == 2 ? 1 : 2));
  }
  return i;
}
function Qd(e, t, n) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  e.l += 2;
  return [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function Zd(e, t, n) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  e.l += 2;
  return [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function ep(e) {
  var t = e[e.l + 1] & 255 ? 1 : 0;
  e.l += 2;
  return [t, e.read_shift(2)];
}
function tp(e, t, n) {
  var r = e[e.l + 1] & 255 ? 1 : 0;
  e.l += n && n.biff == 2 ? 3 : 4;
  return [r];
}
function np(e) {
  var t = e.read_shift(1);
  var n = e.read_shift(1);
  return [t, n];
}
function rp(e) {
  e.read_shift(2);
  return np(e, 2);
}
function ip(e) {
  e.read_shift(2);
  return np(e, 2);
}
function sp(e, t, n) {
  var r = (e[e.l] & 96) >> 5;
  e.l += 1;
  var i = Fd(e, 0, n);
  return [r, i];
}
function ap(e, t, n) {
  var r = (e[e.l] & 96) >> 5;
  e.l += 1;
  var i = $d(e, 0, n);
  return [r, i];
}
function op(e, t, n) {
  var r = (e[e.l] & 96) >> 5;
  e.l += 1;
  var i = e.read_shift(2);
  if (n && n.biff == 5) {
    e.l += 12;
  }
  var s = Fd(e, 0, n);
  return [r, i, s];
}
function lp(e, t, n) {
  var r = (e[e.l] & 96) >> 5;
  e.l += 1;
  var i = e.read_shift(n && n.biff <= 3 ? 1 : 2);
  return [xh[i], Sh[i], r];
}
function cp(e, t, n) {
  var r = e[e.l++];
  var i = e.read_shift(1);
  var s = n && n.biff <= 3 ? [r == 88 ? -1 : 0, e.read_shift(1)] : up(e);
  return [i, (s[0] === 0 ? Sh : kh)[s[1]]];
}
function up(e) {
  return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function dp(e, t, n) {
  e.l += n && n.biff == 2 ? 3 : 4;
}
function pp(e, t, n) {
  e.l++;
  if (n && n.biff == 12) {
    return [e.read_shift(4, "i"), 0];
  }
  var r = e.read_shift(2);
  var i = e.read_shift(n && n.biff == 2 ? 1 : 2);
  return [r, i];
}
function hp(e) {
  e.l++;
  return Ki[e.read_shift(1)];
}
function fp(e) {
  e.l++;
  return e.read_shift(2);
}
function mp(e) {
  e.l++;
  return e.read_shift(1) !== 0;
}
function gp(e) {
  e.l++;
  return yi(e, 8);
}
function yp(e, t, n) {
  e.l++;
  return oa(e, t - 1, n);
}
function _p(e, t) {
  var n = [e.read_shift(1)];
  if (t == 12) {
    switch (n[0]) {
      case 2:
        n[0] = 4;
        break;
      case 4:
        n[0] = 16;
        break;
      case 0:
        n[0] = 1;
        break;
      case 1:
        n[0] = 2;
        break;
    }
  }
  switch (n[0]) {
    case 4:
      n[1] = ea(e, 1) ? "TRUE" : "FALSE";
      if (t != 12) {
        e.l += 7;
      }
      break;
    case 37:
    case 16:
      n[1] = Ki[e[e.l]];
      e.l += t == 12 ? 4 : 8;
      break;
    case 0:
      e.l += 8;
      break;
    case 1:
      n[1] = yi(e, 8);
      break;
    case 2:
      n[1] = pa(e, 0, {
        biff: t > 0 && t < 8 ? 2 : t,
      });
      break;
    default:
      throw new Error("Bad SerAr: " + n[0]);
  }
  return n;
}
function wp(e, t, n) {
  for (var r = e.read_shift(n.biff == 12 ? 4 : 2), i = [], s = 0; s != r; ++s) {
    i.push((n.biff == 12 ? mi : Da)(e, 8));
  }
  return i;
}
function bp(e, t, n) {
  var r = 0;
  var i = 0;
  if (n.biff == 12) {
    r = e.read_shift(4);
    i = e.read_shift(4);
  } else {
    i = 1 + e.read_shift(1);
    r = 1 + e.read_shift(2);
  }
  if (n.biff >= 2 && n.biff < 8) {
    --r;
    if (--i == 0) {
      i = 256;
    }
  }
  for (var s = 0, a = []; s != r && (a[s] = []); ++s) {
    for (var o = 0; o != i; ++o) {
      a[s][o] = _p(e, n.biff);
    }
  }
  return a;
}
function vp(e, t, n) {
  var r = (e.read_shift(1) >>> 5) & 3;
  var i = !n || n.biff >= 8 ? 4 : 2;
  var s = e.read_shift(i);
  switch (n.biff) {
    case 2:
      e.l += 5;
      break;
    case 3:
    case 4:
      e.l += 8;
      break;
    case 5:
      e.l += 12;
      break;
  }
  return [r, 0, s];
}
function kp(e, t, n) {
  if (n.biff == 5) {
    return Sp(e, t, n);
  }
  var r = (e.read_shift(1) >>> 5) & 3;
  var i = e.read_shift(2);
  var s = e.read_shift(4);
  return [r, i, s];
}
function Sp(e) {
  var t = (e.read_shift(1) >>> 5) & 3;
  var n = e.read_shift(2, "i");
  e.l += 8;
  var r = e.read_shift(2);
  e.l += 12;
  return [t, n, r];
}
function xp(e, t, n) {
  var r = (e.read_shift(1) >>> 5) & 3;
  e.l += n && n.biff == 2 ? 3 : 4;
  var i = e.read_shift(n && n.biff == 2 ? 1 : 2);
  return [r, i];
}
function Cp(e, t, n) {
  var r = (e.read_shift(1) >>> 5) & 3;
  var i = e.read_shift(n && n.biff == 2 ? 1 : 2);
  return [r, i];
}
function Ep(e, t, n) {
  var r = (e.read_shift(1) >>> 5) & 3;
  e.l += 4;
  if (n.biff < 8) {
    e.l--;
  }
  if (n.biff == 12) {
    e.l += 2;
  }
  return [r];
}
function Ip(e, t, n) {
  var r = (e[e.l++] & 96) >> 5;
  var i = e.read_shift(2);
  var s = 4;
  if (n) {
    switch (n.biff) {
      case 5:
        s = 15;
        break;
      case 12:
        s = 6;
        break;
    }
  }
  e.l += s;
  return [r, i];
}
var Tp = gr;
var Ap = gr;
var Pp = gr;
function Dp(e, t, n) {
  e.l += 2;
  return [Bd(e, 4, n)];
}
function Mp(e) {
  e.l += 6;
  return [];
}
var Op = Dp;
var Lp = Mp;
var Rp = Mp;
var Np = Dp;
function qp(e) {
  e.l += 2;
  return [na(e), e.read_shift(2) & 1];
}
var jp = Dp;
var Fp = qp;
var Up = Mp;
var Bp = Dp;
var $p = Dp;
var Vp = [
  "Data",
  "All",
  "Headers",
  "??",
  "?Data2",
  "??",
  "?DataHeaders",
  "??",
  "Totals",
  "??",
  "??",
  "??",
  "?DataTotals",
  "??",
  "??",
  "??",
  "?Current",
];
function zp(e) {
  e.l += 2;
  var t = e.read_shift(2);
  var n = e.read_shift(2);
  var r = e.read_shift(4);
  var i = e.read_shift(2);
  var s = e.read_shift(2);
  var a = Vp[(n >> 2) & 31];
  return {
    ixti: t,
    coltype: n & 3,
    rt: a,
    idx: r,
    c: i,
    C: s,
  };
}
function Wp(e) {
  e.l += 2;
  return [e.read_shift(4)];
}
function Kp(e, t, n) {
  e.l += 5;
  e.l += 2;
  e.l += n.biff == 2 ? 1 : 4;
  return ["PTGSHEET"];
}
function Hp(e, t, n) {
  e.l += n.biff == 2 ? 4 : 5;
  return ["PTGENDSHEET"];
}
function Jp(e) {
  var t = (e.read_shift(1) >>> 5) & 3;
  var n = e.read_shift(2);
  return [t, n];
}
function Gp(e) {
  var t = (e.read_shift(1) >>> 5) & 3;
  var n = e.read_shift(2);
  return [t, n];
}
function Xp(e) {
  e.l += 4;
  return [0, 0];
}
var Yp = {
  1: {
    n: "PtgExp",
    f: pp,
  },
  2: {
    n: "PtgTbl",
    f: Pp,
  },
  3: {
    n: "PtgAdd",
    f: Ld,
  },
  4: {
    n: "PtgSub",
    f: Ld,
  },
  5: {
    n: "PtgMul",
    f: Ld,
  },
  6: {
    n: "PtgDiv",
    f: Ld,
  },
  7: {
    n: "PtgPower",
    f: Ld,
  },
  8: {
    n: "PtgConcat",
    f: Ld,
  },
  9: {
    n: "PtgLt",
    f: Ld,
  },
  10: {
    n: "PtgLe",
    f: Ld,
  },
  11: {
    n: "PtgEq",
    f: Ld,
  },
  12: {
    n: "PtgGe",
    f: Ld,
  },
  13: {
    n: "PtgGt",
    f: Ld,
  },
  14: {
    n: "PtgNe",
    f: Ld,
  },
  15: {
    n: "PtgIsect",
    f: Ld,
  },
  16: {
    n: "PtgUnion",
    f: Ld,
  },
  17: {
    n: "PtgRange",
    f: Ld,
  },
  18: {
    n: "PtgUplus",
    f: Ld,
  },
  19: {
    n: "PtgUminus",
    f: Ld,
  },
  20: {
    n: "PtgPercent",
    f: Ld,
  },
  21: {
    n: "PtgParen",
    f: Ld,
  },
  22: {
    n: "PtgMissArg",
    f: Ld,
  },
  23: {
    n: "PtgStr",
    f: yp,
  },
  26: {
    n: "PtgSheet",
    f: Kp,
  },
  27: {
    n: "PtgEndSheet",
    f: Hp,
  },
  28: {
    n: "PtgErr",
    f: hp,
  },
  29: {
    n: "PtgBool",
    f: mp,
  },
  30: {
    n: "PtgInt",
    f: fp,
  },
  31: {
    n: "PtgNum",
    f: gp,
  },
  32: {
    n: "PtgArray",
    f: Gd,
  },
  33: {
    n: "PtgFunc",
    f: lp,
  },
  34: {
    n: "PtgFuncVar",
    f: cp,
  },
  35: {
    n: "PtgName",
    f: vp,
  },
  36: {
    n: "PtgRef",
    f: sp,
  },
  37: {
    n: "PtgArea",
    f: zd,
  },
  38: {
    n: "PtgMemArea",
    f: xp,
  },
  39: {
    n: "PtgMemErr",
    f: Tp,
  },
  40: {
    n: "PtgMemNoMem",
    f: Ap,
  },
  41: {
    n: "PtgMemFunc",
    f: Cp,
  },
  42: {
    n: "PtgRefErr",
    f: Ep,
  },
  43: {
    n: "PtgAreaErr",
    f: Kd,
  },
  44: {
    n: "PtgRefN",
    f: ap,
  },
  45: {
    n: "PtgAreaN",
    f: Jd,
  },
  46: {
    n: "PtgMemAreaN",
    f: Jp,
  },
  47: {
    n: "PtgMemNoMemN",
    f: Gp,
  },
  57: {
    n: "PtgNameX",
    f: kp,
  },
  58: {
    n: "PtgRef3d",
    f: op,
  },
  59: {
    n: "PtgArea3d",
    f: Wd,
  },
  60: {
    n: "PtgRefErr3d",
    f: Ip,
  },
  61: {
    n: "PtgAreaErr3d",
    f: Hd,
  },
  255: {},
};
var Qp = {
  64: 32,
  96: 32,
  65: 33,
  97: 33,
  66: 34,
  98: 34,
  67: 35,
  99: 35,
  68: 36,
  100: 36,
  69: 37,
  101: 37,
  70: 38,
  102: 38,
  71: 39,
  103: 39,
  72: 40,
  104: 40,
  73: 41,
  105: 41,
  74: 42,
  106: 42,
  75: 43,
  107: 43,
  76: 44,
  108: 44,
  77: 45,
  109: 45,
  78: 46,
  110: 46,
  79: 47,
  111: 47,
  88: 34,
  120: 34,
  89: 57,
  121: 57,
  90: 58,
  122: 58,
  91: 59,
  123: 59,
  92: 60,
  124: 60,
  93: 61,
  125: 61,
};
var Zp = {
  1: {
    n: "PtgElfLel",
    f: qp,
  },
  2: {
    n: "PtgElfRw",
    f: Bp,
  },
  3: {
    n: "PtgElfCol",
    f: Op,
  },
  6: {
    n: "PtgElfRwV",
    f: $p,
  },
  7: {
    n: "PtgElfColV",
    f: Np,
  },
  10: {
    n: "PtgElfRadical",
    f: jp,
  },
  11: {
    n: "PtgElfRadicalS",
    f: Up,
  },
  13: {
    n: "PtgElfColS",
    f: Lp,
  },
  15: {
    n: "PtgElfColSV",
    f: Rp,
  },
  16: {
    n: "PtgElfRadicalLel",
    f: Fp,
  },
  25: {
    n: "PtgList",
    f: zp,
  },
  29: {
    n: "PtgSxName",
    f: Wp,
  },
  255: {},
};
var eh = {
  0: {
    n: "PtgAttrNoop",
    f: Xp,
  },
  1: {
    n: "PtgAttrSemi",
    f: tp,
  },
  2: {
    n: "PtgAttrIf",
    f: Zd,
  },
  4: {
    n: "PtgAttrChoose",
    f: Yd,
  },
  8: {
    n: "PtgAttrGoto",
    f: Qd,
  },
  16: {
    n: "PtgAttrSum",
    f: dp,
  },
  32: {
    n: "PtgAttrBaxcel",
    f: Xd,
  },
  33: {
    n: "PtgAttrBaxcel",
    f: Xd,
  },
  64: {
    n: "PtgAttrSpace",
    f: rp,
  },
  65: {
    n: "PtgAttrSpaceSemi",
    f: ip,
  },
  128: {
    n: "PtgAttrIfError",
    f: ep,
  },
  255: {},
};
function th(e, t, n, r) {
  if (r.biff < 8) {
    return gr(e, t);
  }
  var i = e.l + t;
  var s = [];
  for (var a = 0; a !== n.length; ++a) {
    switch (n[a][0]) {
      case "PtgArray":
        n[a][1] = bp(e, 0, r);
        s.push(n[a][1]);
        break;
      case "PtgMemArea":
        n[a][2] = wp(e, n[a][1], r);
        s.push(n[a][2]);
        break;
      case "PtgExp":
        if (r && r.biff == 12) {
          n[a][1][1] = e.read_shift(4);
          s.push(n[a][1]);
        }
        break;
      case "PtgList":
      case "PtgElfRadicalS":
      case "PtgElfColS":
      case "PtgElfColSV":
        throw "Unsupported " + n[a][0];
      default:
        break;
    }
  }
  t = i - e.l;
  if (t !== 0) {
    s.push(gr(e, t));
  }
  return s;
}
function nh(e, t, n) {
  var r;
  var i;
  var s = e.l + t;
  var a = [];
  while (s != e.l) {
    t = s - e.l;
    i = e[e.l];
    r = Yp[i] || Yp[Qp[i]];
    if (i === 24 || i === 25) {
      r = (i === 24 ? Zp : eh)[e[e.l + 1]];
    }
    if (r && r.f) {
      a.push([r.n, r.f(e, t, n)]);
    } else {
      gr(e, t);
    }
  }
  return a;
}
function rh(e) {
  var t = [];
  for (var n = 0; n < e.length; ++n) {
    for (var r = e[n], i = [], s = 0; s < r.length; ++s) {
      var a = r[s];
      if (a) {
        switch (a[0]) {
          case 2:
            i.push('"' + a[1].replace(/"/g, '""') + '"');
            break;
          default:
            i.push(a[1]);
        }
      } else {
        i.push("");
      }
    }
    t.push(i.join(","));
  }
  return t.join(";");
}
var ih = {
  PtgAdd: "+",
  PtgConcat: "&",
  PtgDiv: "/",
  PtgEq: "=",
  PtgGe: ">=",
  PtgGt: ">",
  PtgLe: "<=",
  PtgLt: "<",
  PtgMul: "*",
  PtgNe: "<>",
  PtgPower: "^",
  PtgSub: "-",
};
function sh(e, t) {
  if (!e && (!t || !(t.biff <= 5) || !(t.biff >= 2))) {
    throw new Error("empty sheet name");
  }
  if (/[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e)) {
    return "'" + e + "'";
  } else {
    return e;
  }
}
function ah(e, t, n) {
  if (!e) {
    return "SH33TJSERR0";
  }
  if (n.biff > 8 && (!e.XTI || !e.XTI[t])) {
    return e.SheetNames[t];
  }
  if (!e.XTI) {
    return "SH33TJSERR6";
  }
  var r = e.XTI[t];
  if (n.biff < 8) {
    if (t > 10000) {
      t -= 65536;
    }
    if (t < 0) {
      t = -t;
    }
    if (t == 0) {
      return "";
    } else {
      return e.XTI[t - 1];
    }
  }
  if (!r) {
    return "SH33TJSERR1";
  }
  var i = "";
  if (n.biff > 8) {
    switch (e[r[0]][0]) {
      case 357:
        i = r[1] == -1 ? "#REF" : e.SheetNames[r[1]];
        if (r[1] == r[2]) {
          return i;
        } else {
          return i + ":" + e.SheetNames[r[2]];
        }
      case 358:
        if (n.SID != null) {
          return e.SheetNames[n.SID];
        } else {
          return "SH33TJSSAME" + e[r[0]][0];
        }
      case 355:
      default:
        return "SH33TJSSRC" + e[r[0]][0];
    }
  }
  switch (e[r[0]][0][0]) {
    case 1025:
      i = r[1] == -1 ? "#REF" : e.SheetNames[r[1]] || "SH33TJSERR3";
      if (r[1] == r[2]) {
        return i;
      } else {
        return i + ":" + e.SheetNames[r[2]];
      }
    case 14849:
      return e[r[0]]
        .slice(1)
        .map(function (e) {
          return e.Name;
        })
        .join(";;");
    default:
      if (e[r[0]][0][3]) {
        i = r[1] == -1 ? "#REF" : e[r[0]][0][3][r[1]] || "SH33TJSERR4";
        if (r[1] == r[2]) {
          return i;
        } else {
          return i + ":" + e[r[0]][0][3][r[2]];
        }
      } else {
        return "SH33TJSERR2";
      }
  }
}
function oh(e, t, n) {
  var r = ah(e, t, n);
  if (r == "#REF") {
    return r;
  } else {
    return sh(r, n);
  }
}
function lh(e, t, n, r, i) {
  var s;
  var a;
  var o;
  var l;
  var c = (i && i.biff) || 8;
  var u = {
    s: {
      c: 0,
      r: 0,
    },
    e: {
      c: 0,
      r: 0,
    },
  };
  var d = [];
  var p = 0;
  var h = 0;
  var f = "";
  if (!e[0] || !e[0][0]) {
    return "";
  }
  var m = -1;
  var g = "";
  for (var y = 0, _ = e[0].length; y < _; ++y) {
    var w = e[0][y];
    switch (w[0]) {
      case "PtgUminus":
        d.push("-" + d.pop());
        break;
      case "PtgUplus":
        d.push("+" + d.pop());
        break;
      case "PtgPercent":
        d.push(d.pop() + "%");
        break;
      case "PtgAdd":
      case "PtgConcat":
      case "PtgDiv":
      case "PtgEq":
      case "PtgGe":
      case "PtgGt":
      case "PtgLe":
      case "PtgLt":
      case "PtgMul":
      case "PtgNe":
      case "PtgPower":
      case "PtgSub":
        s = d.pop();
        a = d.pop();
        if (m >= 0) {
          switch (e[0][m][1][0]) {
            case 0:
              g = St(" ", e[0][m][1][1]);
              break;
            case 1:
              g = St("\r", e[0][m][1][1]);
              break;
            default:
              g = "";
              if (i.WTF) {
                throw new Error("Unexpected PtgAttrSpaceType " + e[0][m][1][0]);
              }
          }
          a += g;
          m = -1;
        }
        d.push(a + ih[w[0]] + s);
        break;
      case "PtgIsect":
        s = d.pop();
        a = d.pop();
        d.push(a + " " + s);
        break;
      case "PtgUnion":
        s = d.pop();
        a = d.pop();
        d.push(a + "," + s);
        break;
      case "PtgRange":
        s = d.pop();
        a = d.pop();
        d.push(a + ":" + s);
        break;
      case "PtgAttrChoose":
        break;
      case "PtgAttrGoto":
        break;
      case "PtgAttrIf":
        break;
      case "PtgAttrIfError":
        break;
      case "PtgRef":
        o = vr(w[1][1], u, i);
        d.push(Sr(o, c));
        break;
      case "PtgRefN":
        o = n ? vr(w[1][1], n, i) : w[1][1];
        d.push(Sr(o, c));
        break;
      case "PtgRef3d":
        p = w[1][1];
        o = vr(w[1][2], u, i);
        f = oh(r, p, i);
        d.push(f + "!" + Sr(o, c));
        break;
      case "PtgFunc":
      case "PtgFuncVar":
        var b = w[1][0];
        var v = w[1][1];
        b ||= 0;
        b &= 127;
        var k = b == 0 ? [] : d.slice(-b);
        d.length -= b;
        if (v === "User") {
          v = k.shift();
        }
        d.push(v + "(" + k.join(",") + ")");
        break;
      case "PtgBool":
        d.push(w[1] ? "TRUE" : "FALSE");
        break;
      case "PtgInt":
        d.push(w[1]);
        break;
      case "PtgNum":
        d.push(String(w[1]));
        break;
      case "PtgStr":
        d.push('"' + w[1].replace(/"/g, '""') + '"');
        break;
      case "PtgErr":
        d.push(w[1]);
        break;
      case "PtgAreaN":
        l = kr(
          w[1][1],
          n
            ? {
                s: n,
              }
            : u,
          i,
        );
        d.push(xr(l, i));
        break;
      case "PtgArea":
        l = kr(w[1][1], u, i);
        d.push(xr(l, i));
        break;
      case "PtgArea3d":
        p = w[1][1];
        l = w[1][2];
        f = oh(r, p, i);
        d.push(f + "!" + xr(l, i));
        break;
      case "PtgAttrSum":
        d.push("SUM(" + d.pop() + ")");
        break;
      case "PtgAttrBaxcel":
      case "PtgAttrSemi":
        break;
      case "PtgName":
        h = w[1][2];
        var S = (r.names || [])[h - 1] || (r[0] || [])[h];
        var x = S ? S.Name : "SH33TJSNAME" + String(h);
        if (x && x.slice(0, 6) == "_xlfn." && !i.xlfn) {
          x = x.slice(6);
        }
        d.push(x);
        break;
      case "PtgNameX":
        var C;
        var E = w[1][1];
        h = w[1][2];
        if (!(i.biff <= 5)) {
          var I = "";
          if (((r[E] || [])[0] || [])[0] != 14849) {
            if (((r[E] || [])[0] || [])[0] == 1025) {
              if (r[E][h] && r[E][h].itab > 0) {
                I = r.SheetNames[r[E][h].itab - 1] + "!";
              }
            } else {
              I = r.SheetNames[h - 1] + "!";
            }
          }
          if (r[E] && r[E][h]) {
            I += r[E][h].Name;
          } else if (r[0] && r[0][h]) {
            I += r[0][h].Name;
          } else {
            var T = (ah(r, E, i) || "").split(";;");
            if (T[h - 1]) {
              I = T[h - 1];
            } else {
              I += "SH33TJSERRX";
            }
          }
          d.push(I);
          break;
        }
        if (E < 0) {
          E = -E;
        }
        if (r[E]) {
          C = r[E][h];
        }
        C ||= {
          Name: "SH33TJSERRY",
        };
        d.push(C.Name);
        break;
      case "PtgParen":
        var A = "(";
        var P = ")";
        if (m >= 0) {
          g = "";
          switch (e[0][m][1][0]) {
            case 2:
              A = St(" ", e[0][m][1][1]) + A;
              break;
            case 3:
              A = St("\r", e[0][m][1][1]) + A;
              break;
            case 4:
              P = St(" ", e[0][m][1][1]) + P;
              break;
            case 5:
              P = St("\r", e[0][m][1][1]) + P;
              break;
            default:
              if (i.WTF) {
                throw new Error("Unexpected PtgAttrSpaceType " + e[0][m][1][0]);
              }
          }
          m = -1;
        }
        d.push(A + d.pop() + P);
        break;
      case "PtgRefErr":
        d.push("#REF!");
        break;
      case "PtgRefErr3d":
        d.push("#REF!");
        break;
      case "PtgExp":
        o = {
          c: w[1][1],
          r: w[1][0],
        };
        var D = {
          c: n.c,
          r: n.r,
        };
        if (r.sharedf[Rr(o)]) {
          var M = r.sharedf[Rr(o)];
          d.push(lh(M, u, D, r, i));
        } else {
          var O = false;
          for (s = 0; s != r.arrayf.length; ++s) {
            a = r.arrayf[s];
            if (
              !(o.c < a[0].s.c) &&
              !(o.c > a[0].e.c) &&
              !(o.r < a[0].s.r) &&
              !(o.r > a[0].e.r)
            ) {
              d.push(lh(a[1], u, D, r, i));
              O = true;
              break;
            }
          }
          if (!O) {
            d.push(w[1]);
          }
        }
        break;
      case "PtgArray":
        d.push("{" + rh(w[1]) + "}");
        break;
      case "PtgMemArea":
        break;
      case "PtgAttrSpace":
      case "PtgAttrSpaceSemi":
        m = y;
        break;
      case "PtgTbl":
        break;
      case "PtgMemErr":
        break;
      case "PtgMissArg":
        d.push("");
        break;
      case "PtgAreaErr":
        d.push("#REF!");
        break;
      case "PtgAreaErr3d":
        d.push("#REF!");
        break;
      case "PtgList":
        d.push("Table" + w[1].idx + "[#" + w[1].rt + "]");
        break;
      case "PtgMemAreaN":
      case "PtgMemNoMemN":
      case "PtgAttrNoop":
      case "PtgSheet":
      case "PtgEndSheet":
        break;
      case "PtgMemFunc":
        break;
      case "PtgMemNoMem":
        break;
      case "PtgElfCol":
      case "PtgElfColS":
      case "PtgElfColSV":
      case "PtgElfColV":
      case "PtgElfLel":
      case "PtgElfRadical":
      case "PtgElfRadicalLel":
      case "PtgElfRadicalS":
      case "PtgElfRw":
      case "PtgElfRwV":
        throw new Error("Unsupported ELFs");
      case "PtgSxName":
        throw new Error("Unrecognized Formula Token: " + String(w));
      default:
        throw new Error("Unrecognized Formula Token: " + String(w));
    }
    var L = ["PtgAttrSpace", "PtgAttrSpaceSemi", "PtgAttrGoto"];
    if (i.biff != 3 && m >= 0 && L.indexOf(e[0][y][0]) == -1) {
      w = e[0][m];
      var R = true;
      switch (w[1][0]) {
        case 4:
          R = false;
        case 0:
          g = St(" ", w[1][1]);
          break;
        case 5:
          R = false;
        case 1:
          g = St("\r", w[1][1]);
          break;
        default:
          g = "";
          if (i.WTF) {
            throw new Error("Unexpected PtgAttrSpaceType " + w[1][0]);
          }
      }
      d.push((R ? g : "") + d.pop() + (R ? "" : g));
      m = -1;
    }
  }
  if (d.length > 1 && i.WTF) {
    throw new Error("bad formula stack");
  }
  return d[0];
}
function ch(e, t, n) {
  var r;
  var i = e.l + t;
  var s = n.biff == 2 ? 1 : 2;
  var a = e.read_shift(s);
  if (a == 65535) {
    return [[], gr(e, t - 2)];
  }
  var o = nh(e, a, n);
  if (t !== a + s) {
    r = th(e, t - a - s, o, n);
  }
  e.l = i;
  return [o, r];
}
function uh(e, t, n) {
  var r;
  var i = e.l + t;
  var s = n.biff == 2 ? 1 : 2;
  var a = e.read_shift(s);
  if (a == 65535) {
    return [[], gr(e, t - 2)];
  }
  var o = nh(e, a, n);
  if (t !== a + s) {
    r = th(e, t - a - s, o, n);
  }
  e.l = i;
  return [o, r];
}
function dh(e, t, n, r) {
  var i;
  var s = e.l + t;
  var a = nh(e, r, n);
  if (s !== e.l) {
    i = th(e, s - e.l, a, n);
  }
  return [a, i];
}
function ph(e, t, n) {
  var r;
  var i = e.l + t;
  var s = e.read_shift(2);
  var a = nh(e, s, n);
  if (s == 65535) {
    return [[], gr(e, t - 2)];
  } else {
    if (t !== s + 2) {
      r = th(e, i - s - 2, a, n);
    }
    return [a, r];
  }
}
function hh(e) {
  var t;
  if (ir(e, e.l + 6) !== 65535) {
    return [yi(e), "n"];
  }
  switch (e[e.l]) {
    case 0:
      e.l += 8;
      return ["String", "s"];
    case 1:
      t = e[e.l + 2] === 1;
      e.l += 8;
      return [t, "b"];
    case 2:
      t = e[e.l + 2];
      e.l += 8;
      return [t, "e"];
    case 3:
      e.l += 8;
      return ["", "s"];
  }
  return [];
}
function fh(e) {
  if (e == null) {
    var t = yr(8);
    t.write_shift(1, 3);
    t.write_shift(1, 0);
    t.write_shift(2, 0);
    t.write_shift(2, 0);
    t.write_shift(2, 65535);
    return t;
  }
  return _i(typeof e == "number" ? e : 0);
}
function mh(e, t, n) {
  var r = e.l + t;
  var i = xa(e, 6);
  if (n.biff == 2) {
    ++e.l;
  }
  var s = hh(e, 8);
  var a = e.read_shift(1);
  if (n.biff != 2) {
    e.read_shift(1);
    if (n.biff >= 5) {
      e.read_shift(4);
    }
  }
  var o = uh(e, r - e.l, n);
  return {
    cell: i,
    val: s[0],
    formula: o,
    shared: (a >> 3) & 1,
    tt: s[1],
  };
}
function gh(e, t, n, r, i) {
  var s = Ca(t, n, i);
  var a = fh(e.v);
  var o = yr(6);
  var l = 33;
  o.write_shift(2, l);
  o.write_shift(4, 0);
  var c = yr(e.bf.length);
  for (var u = 0; u < e.bf.length; ++u) {
    c[u] = e.bf[u];
  }
  var d = L([s, a, o, c]);
  return d;
}
function yh(e, t, n) {
  var r = e.read_shift(4);
  var i = nh(e, r, n);
  var s = e.read_shift(4);
  var a = s > 0 ? th(e, s, i, n) : null;
  return [i, a];
}
var _h = yh;
var wh = yh;
var bh = yh;
var vh = yh;
var kh = {
  0: "BEEP",
  1: "OPEN",
  2: "OPEN.LINKS",
  3: "CLOSE.ALL",
  4: "SAVE",
  5: "SAVE.AS",
  6: "FILE.DELETE",
  7: "PAGE.SETUP",
  8: "PRINT",
  9: "PRINTER.SETUP",
  10: "QUIT",
  11: "NEW.WINDOW",
  12: "ARRANGE.ALL",
  13: "WINDOW.SIZE",
  14: "WINDOW.MOVE",
  15: "FULL",
  16: "CLOSE",
  17: "RUN",
  22: "SET.PRINT.AREA",
  23: "SET.PRINT.TITLES",
  24: "SET.PAGE.BREAK",
  25: "REMOVE.PAGE.BREAK",
  26: "FONT",
  27: "DISPLAY",
  28: "PROTECT.DOCUMENT",
  29: "PRECISION",
  30: "A1.R1C1",
  31: "CALCULATE.NOW",
  32: "CALCULATION",
  34: "DATA.FIND",
  35: "EXTRACT",
  36: "DATA.DELETE",
  37: "SET.DATABASE",
  38: "SET.CRITERIA",
  39: "SORT",
  40: "DATA.SERIES",
  41: "TABLE",
  42: "FORMAT.NUMBER",
  43: "ALIGNMENT",
  44: "STYLE",
  45: "BORDER",
  46: "CELL.PROTECTION",
  47: "COLUMN.WIDTH",
  48: "UNDO",
  49: "CUT",
  50: "COPY",
  51: "PASTE",
  52: "CLEAR",
  53: "PASTE.SPECIAL",
  54: "EDIT.DELETE",
  55: "INSERT",
  56: "FILL.RIGHT",
  57: "FILL.DOWN",
  61: "DEFINE.NAME",
  62: "CREATE.NAMES",
  63: "FORMULA.GOTO",
  64: "FORMULA.FIND",
  65: "SELECT.LAST.CELL",
  66: "SHOW.ACTIVE.CELL",
  67: "GALLERY.AREA",
  68: "GALLERY.BAR",
  69: "GALLERY.COLUMN",
  70: "GALLERY.LINE",
  71: "GALLERY.PIE",
  72: "GALLERY.SCATTER",
  73: "COMBINATION",
  74: "PREFERRED",
  75: "ADD.OVERLAY",
  76: "GRIDLINES",
  77: "SET.PREFERRED",
  78: "AXES",
  79: "LEGEND",
  80: "ATTACH.TEXT",
  81: "ADD.ARROW",
  82: "SELECT.CHART",
  83: "SELECT.PLOT.AREA",
  84: "PATTERNS",
  85: "MAIN.CHART",
  86: "OVERLAY",
  87: "SCALE",
  88: "FORMAT.LEGEND",
  89: "FORMAT.TEXT",
  90: "EDIT.REPEAT",
  91: "PARSE",
  92: "JUSTIFY",
  93: "HIDE",
  94: "UNHIDE",
  95: "WORKSPACE",
  96: "FORMULA",
  97: "FORMULA.FILL",
  98: "FORMULA.ARRAY",
  99: "DATA.FIND.NEXT",
  100: "DATA.FIND.PREV",
  101: "FORMULA.FIND.NEXT",
  102: "FORMULA.FIND.PREV",
  103: "ACTIVATE",
  104: "ACTIVATE.NEXT",
  105: "ACTIVATE.PREV",
  106: "UNLOCKED.NEXT",
  107: "UNLOCKED.PREV",
  108: "COPY.PICTURE",
  109: "SELECT",
  110: "DELETE.NAME",
  111: "DELETE.FORMAT",
  112: "VLINE",
  113: "HLINE",
  114: "VPAGE",
  115: "HPAGE",
  116: "VSCROLL",
  117: "HSCROLL",
  118: "ALERT",
  119: "NEW",
  120: "CANCEL.COPY",
  121: "SHOW.CLIPBOARD",
  122: "MESSAGE",
  124: "PASTE.LINK",
  125: "APP.ACTIVATE",
  126: "DELETE.ARROW",
  127: "ROW.HEIGHT",
  128: "FORMAT.MOVE",
  129: "FORMAT.SIZE",
  130: "FORMULA.REPLACE",
  131: "SEND.KEYS",
  132: "SELECT.SPECIAL",
  133: "APPLY.NAMES",
  134: "REPLACE.FONT",
  135: "FREEZE.PANES",
  136: "SHOW.INFO",
  137: "SPLIT",
  138: "ON.WINDOW",
  139: "ON.DATA",
  140: "DISABLE.INPUT",
  142: "OUTLINE",
  143: "LIST.NAMES",
  144: "FILE.CLOSE",
  145: "SAVE.WORKBOOK",
  146: "DATA.FORM",
  147: "COPY.CHART",
  148: "ON.TIME",
  149: "WAIT",
  150: "FORMAT.FONT",
  151: "FILL.UP",
  152: "FILL.LEFT",
  153: "DELETE.OVERLAY",
  155: "SHORT.MENUS",
  159: "SET.UPDATE.STATUS",
  161: "COLOR.PALETTE",
  162: "DELETE.STYLE",
  163: "WINDOW.RESTORE",
  164: "WINDOW.MAXIMIZE",
  166: "CHANGE.LINK",
  167: "CALCULATE.DOCUMENT",
  168: "ON.KEY",
  169: "APP.RESTORE",
  170: "APP.MOVE",
  171: "APP.SIZE",
  172: "APP.MINIMIZE",
  173: "APP.MAXIMIZE",
  174: "BRING.TO.FRONT",
  175: "SEND.TO.BACK",
  185: "MAIN.CHART.TYPE",
  186: "OVERLAY.CHART.TYPE",
  187: "SELECT.END",
  188: "OPEN.MAIL",
  189: "SEND.MAIL",
  190: "STANDARD.FONT",
  191: "CONSOLIDATE",
  192: "SORT.SPECIAL",
  193: "GALLERY.3D.AREA",
  194: "GALLERY.3D.COLUMN",
  195: "GALLERY.3D.LINE",
  196: "GALLERY.3D.PIE",
  197: "VIEW.3D",
  198: "GOAL.SEEK",
  199: "WORKGROUP",
  200: "FILL.GROUP",
  201: "UPDATE.LINK",
  202: "PROMOTE",
  203: "DEMOTE",
  204: "SHOW.DETAIL",
  206: "UNGROUP",
  207: "OBJECT.PROPERTIES",
  208: "SAVE.NEW.OBJECT",
  209: "SHARE",
  210: "SHARE.NAME",
  211: "DUPLICATE",
  212: "APPLY.STYLE",
  213: "ASSIGN.TO.OBJECT",
  214: "OBJECT.PROTECTION",
  215: "HIDE.OBJECT",
  216: "SET.EXTRACT",
  217: "CREATE.PUBLISHER",
  218: "SUBSCRIBE.TO",
  219: "ATTRIBUTES",
  220: "SHOW.TOOLBAR",
  222: "PRINT.PREVIEW",
  223: "EDIT.COLOR",
  224: "SHOW.LEVELS",
  225: "FORMAT.MAIN",
  226: "FORMAT.OVERLAY",
  227: "ON.RECALC",
  228: "EDIT.SERIES",
  229: "DEFINE.STYLE",
  240: "LINE.PRINT",
  243: "ENTER.DATA",
  249: "GALLERY.RADAR",
  250: "MERGE.STYLES",
  251: "EDITION.OPTIONS",
  252: "PASTE.PICTURE",
  253: "PASTE.PICTURE.LINK",
  254: "SPELLING",
  256: "ZOOM",
  259: "INSERT.OBJECT",
  260: "WINDOW.MINIMIZE",
  265: "SOUND.NOTE",
  266: "SOUND.PLAY",
  267: "FORMAT.SHAPE",
  268: "EXTEND.POLYGON",
  269: "FORMAT.AUTO",
  272: "GALLERY.3D.BAR",
  273: "GALLERY.3D.SURFACE",
  274: "FILL.AUTO",
  276: "CUSTOMIZE.TOOLBAR",
  277: "ADD.TOOL",
  278: "EDIT.OBJECT",
  279: "ON.DOUBLECLICK",
  280: "ON.ENTRY",
  281: "WORKBOOK.ADD",
  282: "WORKBOOK.MOVE",
  283: "WORKBOOK.COPY",
  284: "WORKBOOK.OPTIONS",
  285: "SAVE.WORKSPACE",
  288: "CHART.WIZARD",
  289: "DELETE.TOOL",
  290: "MOVE.TOOL",
  291: "WORKBOOK.SELECT",
  292: "WORKBOOK.ACTIVATE",
  293: "ASSIGN.TO.TOOL",
  295: "COPY.TOOL",
  296: "RESET.TOOL",
  297: "CONSTRAIN.NUMERIC",
  298: "PASTE.TOOL",
  302: "WORKBOOK.NEW",
  305: "SCENARIO.CELLS",
  306: "SCENARIO.DELETE",
  307: "SCENARIO.ADD",
  308: "SCENARIO.EDIT",
  309: "SCENARIO.SHOW",
  310: "SCENARIO.SHOW.NEXT",
  311: "SCENARIO.SUMMARY",
  312: "PIVOT.TABLE.WIZARD",
  313: "PIVOT.FIELD.PROPERTIES",
  314: "PIVOT.FIELD",
  315: "PIVOT.ITEM",
  316: "PIVOT.ADD.FIELDS",
  318: "OPTIONS.CALCULATION",
  319: "OPTIONS.EDIT",
  320: "OPTIONS.VIEW",
  321: "ADDIN.MANAGER",
  322: "MENU.EDITOR",
  323: "ATTACH.TOOLBARS",
  324: "VBAActivate",
  325: "OPTIONS.CHART",
  328: "VBA.INSERT.FILE",
  330: "VBA.PROCEDURE.DEFINITION",
  336: "ROUTING.SLIP",
  338: "ROUTE.DOCUMENT",
  339: "MAIL.LOGON",
  342: "INSERT.PICTURE",
  343: "EDIT.TOOL",
  344: "GALLERY.DOUGHNUT",
  350: "CHART.TREND",
  352: "PIVOT.ITEM.PROPERTIES",
  354: "WORKBOOK.INSERT",
  355: "OPTIONS.TRANSITION",
  356: "OPTIONS.GENERAL",
  370: "FILTER.ADVANCED",
  373: "MAIL.ADD.MAILER",
  374: "MAIL.DELETE.MAILER",
  375: "MAIL.REPLY",
  376: "MAIL.REPLY.ALL",
  377: "MAIL.FORWARD",
  378: "MAIL.NEXT.LETTER",
  379: "DATA.LABEL",
  380: "INSERT.TITLE",
  381: "FONT.PROPERTIES",
  382: "MACRO.OPTIONS",
  383: "WORKBOOK.HIDE",
  384: "WORKBOOK.UNHIDE",
  385: "WORKBOOK.DELETE",
  386: "WORKBOOK.NAME",
  388: "GALLERY.CUSTOM",
  390: "ADD.CHART.AUTOFORMAT",
  391: "DELETE.CHART.AUTOFORMAT",
  392: "CHART.ADD.DATA",
  393: "AUTO.OUTLINE",
  394: "TAB.ORDER",
  395: "SHOW.DIALOG",
  396: "SELECT.ALL",
  397: "UNGROUP.SHEETS",
  398: "SUBTOTAL.CREATE",
  399: "SUBTOTAL.REMOVE",
  400: "RENAME.OBJECT",
  412: "WORKBOOK.SCROLL",
  413: "WORKBOOK.NEXT",
  414: "WORKBOOK.PREV",
  415: "WORKBOOK.TAB.SPLIT",
  416: "FULL.SCREEN",
  417: "WORKBOOK.PROTECT",
  420: "SCROLLBAR.PROPERTIES",
  421: "PIVOT.SHOW.PAGES",
  422: "TEXT.TO.COLUMNS",
  423: "FORMAT.CHARTTYPE",
  424: "LINK.FORMAT",
  425: "TRACER.DISPLAY",
  430: "TRACER.NAVIGATE",
  431: "TRACER.CLEAR",
  432: "TRACER.ERROR",
  433: "PIVOT.FIELD.GROUP",
  434: "PIVOT.FIELD.UNGROUP",
  435: "CHECKBOX.PROPERTIES",
  436: "LABEL.PROPERTIES",
  437: "LISTBOX.PROPERTIES",
  438: "EDITBOX.PROPERTIES",
  439: "PIVOT.REFRESH",
  440: "LINK.COMBO",
  441: "OPEN.TEXT",
  442: "HIDE.DIALOG",
  443: "SET.DIALOG.FOCUS",
  444: "ENABLE.OBJECT",
  445: "PUSHBUTTON.PROPERTIES",
  446: "SET.DIALOG.DEFAULT",
  447: "FILTER",
  448: "FILTER.SHOW.ALL",
  449: "CLEAR.OUTLINE",
  450: "FUNCTION.WIZARD",
  451: "ADD.LIST.ITEM",
  452: "SET.LIST.ITEM",
  453: "REMOVE.LIST.ITEM",
  454: "SELECT.LIST.ITEM",
  455: "SET.CONTROL.VALUE",
  456: "SAVE.COPY.AS",
  458: "OPTIONS.LISTS.ADD",
  459: "OPTIONS.LISTS.DELETE",
  460: "SERIES.AXES",
  461: "SERIES.X",
  462: "SERIES.Y",
  463: "ERRORBAR.X",
  464: "ERRORBAR.Y",
  465: "FORMAT.CHART",
  466: "SERIES.ORDER",
  467: "MAIL.LOGOFF",
  468: "CLEAR.ROUTING.SLIP",
  469: "APP.ACTIVATE.MICROSOFT",
  470: "MAIL.EDIT.MAILER",
  471: "ON.SHEET",
  472: "STANDARD.WIDTH",
  473: "SCENARIO.MERGE",
  474: "SUMMARY.INFO",
  475: "FIND.FILE",
  476: "ACTIVE.CELL.FONT",
  477: "ENABLE.TIPWIZARD",
  478: "VBA.MAKE.ADDIN",
  480: "INSERTDATATABLE",
  481: "WORKGROUP.OPTIONS",
  482: "MAIL.SEND.MAILER",
  485: "AUTOCORRECT",
  489: "POST.DOCUMENT",
  491: "PICKLIST",
  493: "VIEW.SHOW",
  494: "VIEW.DEFINE",
  495: "VIEW.DELETE",
  509: "SHEET.BACKGROUND",
  510: "INSERT.MAP.OBJECT",
  511: "OPTIONS.MENONO",
  517: "MSOCHECKS",
  518: "NORMAL",
  519: "LAYOUT",
  520: "RM.PRINT.AREA",
  521: "CLEAR.PRINT.AREA",
  522: "ADD.PRINT.AREA",
  523: "MOVE.BRK",
  545: "HIDECURR.NOTE",
  546: "HIDEALL.NOTES",
  547: "DELETE.NOTE",
  548: "TRAVERSE.NOTES",
  549: "ACTIVATE.NOTES",
  620: "PROTECT.REVISIONS",
  621: "UNPROTECT.REVISIONS",
  647: "OPTIONS.ME",
  653: "WEB.PUBLISH",
  667: "NEWWEBQUERY",
  673: "PIVOT.TABLE.CHART",
  753: "OPTIONS.SAVE",
  755: "OPTIONS.SPELL",
  808: "HIDEALL.INKANNOTS",
};
var Sh = {
  0: "COUNT",
  1: "IF",
  2: "ISNA",
  3: "ISERROR",
  4: "SUM",
  5: "AVERAGE",
  6: "MIN",
  7: "MAX",
  8: "ROW",
  9: "COLUMN",
  10: "NA",
  11: "NPV",
  12: "STDEV",
  13: "DOLLAR",
  14: "FIXED",
  15: "SIN",
  16: "COS",
  17: "TAN",
  18: "ATAN",
  19: "PI",
  20: "SQRT",
  21: "EXP",
  22: "LN",
  23: "LOG10",
  24: "ABS",
  25: "INT",
  26: "SIGN",
  27: "ROUND",
  28: "LOOKUP",
  29: "INDEX",
  30: "REPT",
  31: "MID",
  32: "LEN",
  33: "VALUE",
  34: "TRUE",
  35: "FALSE",
  36: "AND",
  37: "OR",
  38: "NOT",
  39: "MOD",
  40: "DCOUNT",
  41: "DSUM",
  42: "DAVERAGE",
  43: "DMIN",
  44: "DMAX",
  45: "DSTDEV",
  46: "VAR",
  47: "DVAR",
  48: "TEXT",
  49: "LINEST",
  50: "TREND",
  51: "LOGEST",
  52: "GROWTH",
  53: "GOTO",
  54: "HALT",
  55: "RETURN",
  56: "PV",
  57: "FV",
  58: "NPER",
  59: "PMT",
  60: "RATE",
  61: "MIRR",
  62: "IRR",
  63: "RAND",
  64: "MATCH",
  65: "DATE",
  66: "TIME",
  67: "DAY",
  68: "MONTH",
  69: "YEAR",
  70: "WEEKDAY",
  71: "HOUR",
  72: "MINUTE",
  73: "SECOND",
  74: "NOW",
  75: "AREAS",
  76: "ROWS",
  77: "COLUMNS",
  78: "OFFSET",
  79: "ABSREF",
  80: "RELREF",
  81: "ARGUMENT",
  82: "SEARCH",
  83: "TRANSPOSE",
  84: "ERROR",
  85: "STEP",
  86: "TYPE",
  87: "ECHO",
  88: "SET.NAME",
  89: "CALLER",
  90: "DEREF",
  91: "WINDOWS",
  92: "SERIES",
  93: "DOCUMENTS",
  94: "ACTIVE.CELL",
  95: "SELECTION",
  96: "RESULT",
  97: "ATAN2",
  98: "ASIN",
  99: "ACOS",
  100: "CHOOSE",
  101: "HLOOKUP",
  102: "VLOOKUP",
  103: "LINKS",
  104: "INPUT",
  105: "ISREF",
  106: "GET.FORMULA",
  107: "GET.NAME",
  108: "SET.VALUE",
  109: "LOG",
  110: "EXEC",
  111: "CHAR",
  112: "LOWER",
  113: "UPPER",
  114: "PROPER",
  115: "LEFT",
  116: "RIGHT",
  117: "EXACT",
  118: "TRIM",
  119: "REPLACE",
  120: "SUBSTITUTE",
  121: "CODE",
  122: "NAMES",
  123: "DIRECTORY",
  124: "FIND",
  125: "CELL",
  126: "ISERR",
  127: "ISTEXT",
  128: "ISNUMBER",
  129: "ISBLANK",
  130: "T",
  131: "N",
  132: "FOPEN",
  133: "FCLOSE",
  134: "FSIZE",
  135: "FREADLN",
  136: "FREAD",
  137: "FWRITELN",
  138: "FWRITE",
  139: "FPOS",
  140: "DATEVALUE",
  141: "TIMEVALUE",
  142: "SLN",
  143: "SYD",
  144: "DDB",
  145: "GET.DEF",
  146: "REFTEXT",
  147: "TEXTREF",
  148: "INDIRECT",
  149: "REGISTER",
  150: "CALL",
  151: "ADD.BAR",
  152: "ADD.MENU",
  153: "ADD.COMMAND",
  154: "ENABLE.COMMAND",
  155: "CHECK.COMMAND",
  156: "RENAME.COMMAND",
  157: "SHOW.BAR",
  158: "DELETE.MENU",
  159: "DELETE.COMMAND",
  160: "GET.CHART.ITEM",
  161: "DIALOG.BOX",
  162: "CLEAN",
  163: "MDETERM",
  164: "MINVERSE",
  165: "MMULT",
  166: "FILES",
  167: "IPMT",
  168: "PPMT",
  169: "COUNTA",
  170: "CANCEL.KEY",
  171: "FOR",
  172: "WHILE",
  173: "BREAK",
  174: "NEXT",
  175: "INITIATE",
  176: "REQUEST",
  177: "POKE",
  178: "EXECUTE",
  179: "TERMINATE",
  180: "RESTART",
  181: "HELP",
  182: "GET.BAR",
  183: "PRODUCT",
  184: "FACT",
  185: "GET.CELL",
  186: "GET.WORKSPACE",
  187: "GET.WINDOW",
  188: "GET.DOCUMENT",
  189: "DPRODUCT",
  190: "ISNONTEXT",
  191: "GET.NOTE",
  192: "NOTE",
  193: "STDEVP",
  194: "VARP",
  195: "DSTDEVP",
  196: "DVARP",
  197: "TRUNC",
  198: "ISLOGICAL",
  199: "DCOUNTA",
  200: "DELETE.BAR",
  201: "UNREGISTER",
  204: "USDOLLAR",
  205: "FINDB",
  206: "SEARCHB",
  207: "REPLACEB",
  208: "LEFTB",
  209: "RIGHTB",
  210: "MIDB",
  211: "LENB",
  212: "ROUNDUP",
  213: "ROUNDDOWN",
  214: "ASC",
  215: "DBCS",
  216: "RANK",
  219: "ADDRESS",
  220: "DAYS360",
  221: "TODAY",
  222: "VDB",
  223: "ELSE",
  224: "ELSE.IF",
  225: "END.IF",
  226: "FOR.CELL",
  227: "MEDIAN",
  228: "SUMPRODUCT",
  229: "SINH",
  230: "COSH",
  231: "TANH",
  232: "ASINH",
  233: "ACOSH",
  234: "ATANH",
  235: "DGET",
  236: "CREATE.OBJECT",
  237: "VOLATILE",
  238: "LAST.ERROR",
  239: "CUSTOM.UNDO",
  240: "CUSTOM.REPEAT",
  241: "FORMULA.CONVERT",
  242: "GET.LINK.INFO",
  243: "TEXT.BOX",
  244: "INFO",
  245: "GROUP",
  246: "GET.OBJECT",
  247: "DB",
  248: "PAUSE",
  251: "RESUME",
  252: "FREQUENCY",
  253: "ADD.TOOLBAR",
  254: "DELETE.TOOLBAR",
  255: "User",
  256: "RESET.TOOLBAR",
  257: "EVALUATE",
  258: "GET.TOOLBAR",
  259: "GET.TOOL",
  260: "SPELLING.CHECK",
  261: "ERROR.TYPE",
  262: "APP.TITLE",
  263: "WINDOW.TITLE",
  264: "SAVE.TOOLBAR",
  265: "ENABLE.TOOL",
  266: "PRESS.TOOL",
  267: "REGISTER.ID",
  268: "GET.WORKBOOK",
  269: "AVEDEV",
  270: "BETADIST",
  271: "GAMMALN",
  272: "BETAINV",
  273: "BINOMDIST",
  274: "CHIDIST",
  275: "CHIINV",
  276: "COMBIN",
  277: "CONFIDENCE",
  278: "CRITBINOM",
  279: "EVEN",
  280: "EXPONDIST",
  281: "FDIST",
  282: "FINV",
  283: "FISHER",
  284: "FISHERINV",
  285: "FLOOR",
  286: "GAMMADIST",
  287: "GAMMAINV",
  288: "CEILING",
  289: "HYPGEOMDIST",
  290: "LOGNORMDIST",
  291: "LOGINV",
  292: "NEGBINOMDIST",
  293: "NORMDIST",
  294: "NORMSDIST",
  295: "NORMINV",
  296: "NORMSINV",
  297: "STANDARDIZE",
  298: "ODD",
  299: "PERMUT",
  300: "POISSON",
  301: "TDIST",
  302: "WEIBULL",
  303: "SUMXMY2",
  304: "SUMX2MY2",
  305: "SUMX2PY2",
  306: "CHITEST",
  307: "CORREL",
  308: "COVAR",
  309: "FORECAST",
  310: "FTEST",
  311: "INTERCEPT",
  312: "PEARSON",
  313: "RSQ",
  314: "STEYX",
  315: "SLOPE",
  316: "TTEST",
  317: "PROB",
  318: "DEVSQ",
  319: "GEOMEAN",
  320: "HARMEAN",
  321: "SUMSQ",
  322: "KURT",
  323: "SKEW",
  324: "ZTEST",
  325: "LARGE",
  326: "SMALL",
  327: "QUARTILE",
  328: "PERCENTILE",
  329: "PERCENTRANK",
  330: "MODE",
  331: "TRIMMEAN",
  332: "TINV",
  334: "MOVIE.COMMAND",
  335: "GET.MOVIE",
  336: "CONCATENATE",
  337: "POWER",
  338: "PIVOT.ADD.DATA",
  339: "GET.PIVOT.TABLE",
  340: "GET.PIVOT.FIELD",
  341: "GET.PIVOT.ITEM",
  342: "RADIANS",
  343: "DEGREES",
  344: "SUBTOTAL",
  345: "SUMIF",
  346: "COUNTIF",
  347: "COUNTBLANK",
  348: "SCENARIO.GET",
  349: "OPTIONS.LISTS.GET",
  350: "ISPMT",
  351: "DATEDIF",
  352: "DATESTRING",
  353: "NUMBERSTRING",
  354: "ROMAN",
  355: "OPEN.DIALOG",
  356: "SAVE.DIALOG",
  357: "VIEW.GET",
  358: "GETPIVOTDATA",
  359: "HYPERLINK",
  360: "PHONETIC",
  361: "AVERAGEA",
  362: "MAXA",
  363: "MINA",
  364: "STDEVPA",
  365: "VARPA",
  366: "STDEVA",
  367: "VARA",
  368: "BAHTTEXT",
  369: "THAIDAYOFWEEK",
  370: "THAIDIGIT",
  371: "THAIMONTHOFYEAR",
  372: "THAINUMSOUND",
  373: "THAINUMSTRING",
  374: "THAISTRINGLENGTH",
  375: "ISTHAIDIGIT",
  376: "ROUNDBAHTDOWN",
  377: "ROUNDBAHTUP",
  378: "THAIYEAR",
  379: "RTD",
  380: "CUBEVALUE",
  381: "CUBEMEMBER",
  382: "CUBEMEMBERPROPERTY",
  383: "CUBERANKEDMEMBER",
  384: "HEX2BIN",
  385: "HEX2DEC",
  386: "HEX2OCT",
  387: "DEC2BIN",
  388: "DEC2HEX",
  389: "DEC2OCT",
  390: "OCT2BIN",
  391: "OCT2HEX",
  392: "OCT2DEC",
  393: "BIN2DEC",
  394: "BIN2OCT",
  395: "BIN2HEX",
  396: "IMSUB",
  397: "IMDIV",
  398: "IMPOWER",
  399: "IMABS",
  400: "IMSQRT",
  401: "IMLN",
  402: "IMLOG2",
  403: "IMLOG10",
  404: "IMSIN",
  405: "IMCOS",
  406: "IMEXP",
  407: "IMARGUMENT",
  408: "IMCONJUGATE",
  409: "IMAGINARY",
  410: "IMREAL",
  411: "COMPLEX",
  412: "IMSUM",
  413: "IMPRODUCT",
  414: "SERIESSUM",
  415: "FACTDOUBLE",
  416: "SQRTPI",
  417: "QUOTIENT",
  418: "DELTA",
  419: "GESTEP",
  420: "ISEVEN",
  421: "ISODD",
  422: "MROUND",
  423: "ERF",
  424: "ERFC",
  425: "BESSELJ",
  426: "BESSELK",
  427: "BESSELY",
  428: "BESSELI",
  429: "XIRR",
  430: "XNPV",
  431: "PRICEMAT",
  432: "YIELDMAT",
  433: "INTRATE",
  434: "RECEIVED",
  435: "DISC",
  436: "PRICEDISC",
  437: "YIELDDISC",
  438: "TBILLEQ",
  439: "TBILLPRICE",
  440: "TBILLYIELD",
  441: "PRICE",
  442: "YIELD",
  443: "DOLLARDE",
  444: "DOLLARFR",
  445: "NOMINAL",
  446: "EFFECT",
  447: "CUMPRINC",
  448: "CUMIPMT",
  449: "EDATE",
  450: "EOMONTH",
  451: "YEARFRAC",
  452: "COUPDAYBS",
  453: "COUPDAYS",
  454: "COUPDAYSNC",
  455: "COUPNCD",
  456: "COUPNUM",
  457: "COUPPCD",
  458: "DURATION",
  459: "MDURATION",
  460: "ODDLPRICE",
  461: "ODDLYIELD",
  462: "ODDFPRICE",
  463: "ODDFYIELD",
  464: "RANDBETWEEN",
  465: "WEEKNUM",
  466: "AMORDEGRC",
  467: "AMORLINC",
  468: "CONVERT",
  724: "SHEETJS",
  469: "ACCRINT",
  470: "ACCRINTM",
  471: "WORKDAY",
  472: "NETWORKDAYS",
  473: "GCD",
  474: "MULTINOMIAL",
  475: "LCM",
  476: "FVSCHEDULE",
  477: "CUBEKPIMEMBER",
  478: "CUBESET",
  479: "CUBESETCOUNT",
  480: "IFERROR",
  481: "COUNTIFS",
  482: "SUMIFS",
  483: "AVERAGEIF",
  484: "AVERAGEIFS",
};
var xh = {
  2: 1,
  3: 1,
  10: 0,
  15: 1,
  16: 1,
  17: 1,
  18: 1,
  19: 0,
  20: 1,
  21: 1,
  22: 1,
  23: 1,
  24: 1,
  25: 1,
  26: 1,
  27: 2,
  30: 2,
  31: 3,
  32: 1,
  33: 1,
  34: 0,
  35: 0,
  38: 1,
  39: 2,
  40: 3,
  41: 3,
  42: 3,
  43: 3,
  44: 3,
  45: 3,
  47: 3,
  48: 2,
  53: 1,
  61: 3,
  63: 0,
  65: 3,
  66: 3,
  67: 1,
  68: 1,
  69: 1,
  70: 1,
  71: 1,
  72: 1,
  73: 1,
  74: 0,
  75: 1,
  76: 1,
  77: 1,
  79: 2,
  80: 2,
  83: 1,
  85: 0,
  86: 1,
  89: 0,
  90: 1,
  94: 0,
  95: 0,
  97: 2,
  98: 1,
  99: 1,
  101: 3,
  102: 3,
  105: 1,
  106: 1,
  108: 2,
  111: 1,
  112: 1,
  113: 1,
  114: 1,
  117: 2,
  118: 1,
  119: 4,
  121: 1,
  126: 1,
  127: 1,
  128: 1,
  129: 1,
  130: 1,
  131: 1,
  133: 1,
  134: 1,
  135: 1,
  136: 2,
  137: 2,
  138: 2,
  140: 1,
  141: 1,
  142: 3,
  143: 4,
  144: 4,
  161: 1,
  162: 1,
  163: 1,
  164: 1,
  165: 2,
  172: 1,
  175: 2,
  176: 2,
  177: 3,
  178: 2,
  179: 1,
  184: 1,
  186: 1,
  189: 3,
  190: 1,
  195: 3,
  196: 3,
  197: 1,
  198: 1,
  199: 3,
  201: 1,
  207: 4,
  210: 3,
  211: 1,
  212: 2,
  213: 2,
  214: 1,
  215: 1,
  225: 0,
  229: 1,
  230: 1,
  231: 1,
  232: 1,
  233: 1,
  234: 1,
  235: 3,
  244: 1,
  247: 4,
  252: 2,
  257: 1,
  261: 1,
  271: 1,
  273: 4,
  274: 2,
  275: 2,
  276: 2,
  277: 3,
  278: 3,
  279: 1,
  280: 3,
  281: 3,
  282: 3,
  283: 1,
  284: 1,
  285: 2,
  286: 4,
  287: 3,
  288: 2,
  289: 4,
  290: 3,
  291: 3,
  292: 3,
  293: 4,
  294: 1,
  295: 3,
  296: 1,
  297: 3,
  298: 1,
  299: 2,
  300: 3,
  301: 3,
  302: 4,
  303: 2,
  304: 2,
  305: 2,
  306: 2,
  307: 2,
  308: 2,
  309: 3,
  310: 2,
  311: 2,
  312: 2,
  313: 2,
  314: 2,
  315: 2,
  316: 4,
  325: 2,
  326: 2,
  327: 2,
  328: 2,
  331: 2,
  332: 2,
  337: 2,
  342: 1,
  343: 1,
  346: 2,
  347: 1,
  350: 4,
  351: 3,
  352: 1,
  353: 2,
  360: 1,
  368: 1,
  369: 1,
  370: 1,
  371: 1,
  372: 1,
  373: 1,
  374: 1,
  375: 1,
  376: 1,
  377: 1,
  378: 1,
  382: 3,
  385: 1,
  392: 1,
  393: 1,
  396: 2,
  397: 2,
  398: 2,
  399: 1,
  400: 1,
  401: 1,
  402: 1,
  403: 1,
  404: 1,
  405: 1,
  406: 1,
  407: 1,
  408: 1,
  409: 1,
  410: 1,
  414: 4,
  415: 1,
  416: 1,
  417: 2,
  420: 1,
  421: 1,
  422: 2,
  424: 1,
  425: 2,
  426: 2,
  427: 2,
  428: 2,
  430: 3,
  438: 3,
  439: 3,
  440: 3,
  443: 2,
  444: 2,
  445: 2,
  446: 2,
  447: 6,
  448: 6,
  449: 2,
  450: 2,
  464: 2,
  468: 3,
  476: 2,
  479: 1,
  480: 2,
  65535: 0,
};
function Ch(e) {
  if (e.slice(0, 3) == "of:") {
    e = e.slice(3);
  }
  if (e.charCodeAt(0) == 61) {
    e = e.slice(1);
    if (e.charCodeAt(0) == 61) {
      e = e.slice(1);
    }
  }
  e = e.replace(/COM\.MICROSOFT\./g, "");
  e = e.replace(
    /\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g,
    function (e, t) {
      return t.replace(/\./g, "");
    },
  );
  e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1");
  return e.replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function Eh(e) {
  var t = "of:=" + e.replace(Td, "$1[.$2$3$4$5]").replace(/\]:\[/g, ":");
  return t.replace(/;/g, "|").replace(/,/g, ";");
}
function Ih(e) {
  var t = e.split(":");
  var n = t[0].split(".")[0];
  return [
    n,
    t[0].split(".")[1] +
      (t.length > 1 ? ":" + (t[1].split(".")[1] || t[1].split(".")[0]) : ""),
  ];
}
function Th(e) {
  return e.replace(/\./, "!");
}
var Ah = {};
var Ph = {};
var Dh = typeof Map !== "undefined";
function Mh(e, t, n) {
  var r = 0;
  var i = e.length;
  if (n) {
    if (Dh ? n.has(t) : Object.prototype.hasOwnProperty.call(n, t)) {
      for (var s = Dh ? n.get(t) : n[t]; r < s.length; ++r) {
        if (e[s[r]].t === t) {
          e.Count++;
          return s[r];
        }
      }
    }
  } else {
    for (; r < i; ++r) {
      if (e[r].t === t) {
        e.Count++;
        return r;
      }
    }
  }
  e[i] = {
    t: t,
  };
  e.Count++;
  e.Unique++;
  if (n) {
    if (Dh) {
      if (!n.has(t)) {
        n.set(t, []);
      }
      n.get(t).push(i);
    } else {
      if (!Object.prototype.hasOwnProperty.call(n, t)) {
        n[t] = [];
      }
      n[t].push(i);
    }
  }
  return i;
}
function Oh(e, t) {
  var n = {
    min: e + 1,
    max: e + 1,
  };
  var r = -1;
  if (t.MDW) {
    Ec = t.MDW;
  }
  if (t.width != null) {
    n.customWidth = 1;
  } else if (t.wpx != null) {
    r = Tc(t.wpx);
  } else if (t.wch != null) {
    r = t.wch;
  }
  if (r > -1) {
    n.width = Ac(r);
    n.customWidth = 1;
  } else if (t.width != null) {
    n.width = t.width;
  }
  if (t.hidden) {
    n.hidden = true;
  }
  if (t.level != null) {
    n.outlineLevel = n.level = t.level;
  }
  return n;
}
function Lh(e, t) {
  if (e) {
    var n = [0.7, 0.7, 0.75, 0.75, 0.3, 0.3];
    if (t == "xlml") {
      n = [1, 1, 1, 1, 0.5, 0.5];
    }
    if (e.left == null) {
      e.left = n[0];
    }
    if (e.right == null) {
      e.right = n[1];
    }
    if (e.top == null) {
      e.top = n[2];
    }
    if (e.bottom == null) {
      e.bottom = n[3];
    }
    if (e.header == null) {
      e.header = n[4];
    }
    if (e.footer == null) {
      e.footer = n[5];
    }
  }
}
function Rh(e, t, n) {
  var r = n.revssf[t.z ?? "General"];
  var i = 60;
  var s = e.length;
  if (r == null && n.ssf) {
    for (; i < 392; ++i) {
      if (n.ssf[i] == null) {
        ze(t.z, i);
        n.ssf[i] = t.z;
        n.revssf[t.z] = r = i;
        break;
      }
    }
  }
  for (i = 0; i != s; ++i) {
    if (e[i].numFmtId === r) {
      return i;
    }
  }
  e[s] = {
    numFmtId: r,
    fontId: 0,
    fillId: 0,
    borderId: 0,
    xfId: 0,
    applyNumberFormat: 1,
  };
  return s;
}
function Nh(e, t, n, r, i, s) {
  try {
    if (r.cellNF) {
      e.z = Y[t];
    }
  } catch (o) {
    if (r.WTF) {
      throw o;
    }
  }
  if (e.t !== "z" || r.cellStyles) {
    if (e.t === "d" && typeof e.v === "string") {
      e.v = bt(e.v);
    }
    if ((!r || r.cellText !== false) && e.t !== "z") {
      try {
        if (Y[t] == null) {
          ze(Je[t] || "General", t);
        }
        if (e.t === "e") {
          e.w = e.w || Ki[e.v];
        } else if (t === 0) {
          if (e.t === "n") {
            if ((e.v | 0) === e.v) {
              e.w = e.v.toString(10);
            } else {
              e.w = ue(e.v);
            }
          } else if (e.t === "d") {
            var a = dt(e.v);
            e.w = (a | 0) === a ? a.toString(10) : ue(a);
          } else {
            if (e.v === undefined) {
              return "";
            }
            e.w = de(e.v, Ph);
          }
        } else if (e.t === "d") {
          e.w = Ve(t, dt(e.v), Ph);
        } else {
          e.w = Ve(t, e.v, Ph);
        }
      } catch (o) {
        if (r.WTF) {
          throw o;
        }
      }
    }
    if (r.cellStyles && n != null) {
      try {
        e.s = s.Fills[n];
        if (e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb) {
          e.s.fgColor.rgb = kc(
            i.themeElements.clrScheme[e.s.fgColor.theme].rgb,
            e.s.fgColor.tint || 0,
          );
          if (r.WTF) {
            e.s.fgColor.raw_rgb =
              i.themeElements.clrScheme[e.s.fgColor.theme].rgb;
          }
        }
        if (e.s.bgColor && e.s.bgColor.theme) {
          e.s.bgColor.rgb = kc(
            i.themeElements.clrScheme[e.s.bgColor.theme].rgb,
            e.s.bgColor.tint || 0,
          );
          if (r.WTF) {
            e.s.bgColor.raw_rgb =
              i.themeElements.clrScheme[e.s.bgColor.theme].rgb;
          }
        }
      } catch (o) {
        if (r.WTF && s.Fills) {
          throw o;
        }
      }
    }
  }
}
function qh(e, t, n) {
  if (e && e["!ref"]) {
    var r = jr(e["!ref"]);
    if (r.e.c < r.s.c || r.e.r < r.s.r) {
      throw new Error("Bad range (" + n + "): " + e["!ref"]);
    }
  }
}
function jh(e, t) {
  var n = jr(t);
  if (n.s.r <= n.e.r && n.s.c <= n.e.c && n.s.r >= 0 && n.s.c >= 0) {
    e["!ref"] = qr(n);
  }
}
var Fh = /<(?:\w:)?mergeCell ref="[A-Z0-9:]+"\s*[\/]?>/g;
var Uh = /<(?:\w+:)?sheetData[^>]*>([\s\S]*)<\/(?:\w+:)?sheetData>/;
var Bh = /<(?:\w:)?hyperlink [^>]*>/gm;
var $h = /"(\w*:\w*)"/;
var Vh = /<(?:\w:)?col\b[^>]*[\/]?>/g;
var zh = /<(?:\w:)?autoFilter[^>]*([\/]|>([\s\S]*)<\/(?:\w:)?autoFilter)>/g;
var Wh = /<(?:\w:)?pageMargins[^>]*\/>/g;
var Kh = /<(?:\w:)?sheetPr\b(?:[^>a-z][^>]*)?\/>/;
var Hh = /<(?:\w:)?sheetPr[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetPr)>/;
var Jh = /<(?:\w:)?sheetViews[^>]*(?:[\/]|>([\s\S]*)<\/(?:\w:)?sheetViews)>/;
function Gh(e, t, n, r, i, s, a) {
  if (!e) {
    return e;
  }
  r ||= {
    "!id": {},
  };
  if (b != null && t.dense == null) {
    t.dense = b;
  }
  var o = t.dense ? [] : {};
  var l = {
    s: {
      r: 2000000,
      c: 2000000,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var c = "";
  var u = "";
  var d = e.match(Uh);
  if (d) {
    c = e.slice(0, d.index);
    u = e.slice(d.index + d[0].length);
  } else {
    c = u = e;
  }
  var p = c.match(Kh);
  if (p) {
    Yh(p[0], o, i, n);
  } else if ((p = c.match(Hh))) {
    Qh(p[0], p[1] || "", o, i, n, a, s);
  }
  var h = (
    c.match(/<(?:\w*:)?dimension/) || {
      index: -1,
    }
  ).index;
  if (h > 0) {
    var f = c.slice(h, h + 50).match($h);
    if (f) {
      jh(o, f[1]);
    }
  }
  var m = c.match(Jh);
  if (m && m[1]) {
    pf(m[1], i);
  }
  var g = [];
  if (t.cellStyles) {
    var y = c.match(Vh);
    if (y) {
      of(g, y);
    }
  }
  if (d) {
    mf(d[1], o, t, l, s, a);
  }
  var _ = u.match(zh);
  if (_) {
    o["!autofilter"] = cf(_[0]);
  }
  var w = [];
  var v = u.match(Fh);
  if (v) {
    for (h = 0; h != v.length; ++h) {
      w[h] = jr(v[h].slice(v[h].indexOf('"') + 1));
    }
  }
  var k = u.match(Bh);
  if (k) {
    rf(o, k, r);
  }
  var S = u.match(Wh);
  if (S) {
    o["!margins"] = sf(Jt(S[0]));
  }
  if (!o["!ref"] && l.e.c >= l.s.c && l.e.r >= l.s.r) {
    o["!ref"] = qr(l);
  }
  if (t.sheetRows > 0 && o["!ref"]) {
    var x = jr(o["!ref"]);
    if (t.sheetRows <= +x.e.r) {
      x.e.r = t.sheetRows - 1;
      if (x.e.r > l.e.r) {
        x.e.r = l.e.r;
      }
      if (x.e.r < x.s.r) {
        x.s.r = x.e.r;
      }
      if (x.e.c > l.e.c) {
        x.e.c = l.e.c;
      }
      if (x.e.c < x.s.c) {
        x.s.c = x.e.c;
      }
      o["!fullref"] = o["!ref"];
      o["!ref"] = qr(x);
    }
  }
  if (g.length > 0) {
    o["!cols"] = g;
  }
  if (w.length > 0) {
    o["!merges"] = w;
  }
  return o;
}
function Xh(e) {
  if (e.length === 0) {
    return "";
  }
  var t = '<mergeCells count="' + e.length + '">';
  for (var n = 0; n != e.length; ++n) {
    t += '<mergeCell ref="' + qr(e[n]) + '"/>';
  }
  return t + "</mergeCells>";
}
function Yh(e, t, n, r) {
  var i = Jt(e);
  n.Sheets[r] ||= {};
  if (i.codeName) {
    n.Sheets[r].CodeName = Qt(fn(i.codeName));
  }
}
function Qh(e, t, n, r, i) {
  Yh(e.slice(0, e.indexOf(">")), n, r, i);
}
function Zh(e, t, n, r, i) {
  var s = false;
  var a = {};
  var o = null;
  if (r.bookType !== "xlsx" && t.vbaraw) {
    var l = t.SheetNames[n];
    try {
      if (t.Workbook) {
        l = t.Workbook.Sheets[n].CodeName || l;
      }
    } catch (u) {}
    s = true;
    a.codeName = mn(tn(l));
  }
  if (e && e["!outline"]) {
    var c = {
      summaryBelow: 1,
      summaryRight: 1,
    };
    if (e["!outline"].above) {
      c.summaryBelow = 0;
    }
    if (e["!outline"].left) {
      c.summaryRight = 0;
    }
    o = (o || "") + Cn("outlinePr", null, c);
  }
  if (s || o) {
    i[i.length] = Cn("sheetPr", o, a);
  }
}
var ef = ["objects", "scenarios", "selectLockedCells", "selectUnlockedCells"];
var tf = [
  "formatColumns",
  "formatRows",
  "formatCells",
  "insertColumns",
  "insertRows",
  "insertHyperlinks",
  "deleteColumns",
  "deleteRows",
  "sort",
  "autoFilter",
  "pivotTables",
];
function nf(e) {
  var t = {
    sheet: 1,
  };
  ef.forEach(function (n) {
    if (e[n] != null && e[n]) {
      t[n] = "1";
    }
  });
  tf.forEach(function (n) {
    if (e[n] != null && !e[n]) {
      t[n] = "0";
    }
  });
  if (e.password) {
    t.password = uc(e.password).toString(16).toUpperCase();
  }
  return Cn("sheetProtection", null, t);
}
function rf(e, t, n) {
  var r = Array.isArray(e);
  for (var i = 0; i != t.length; ++i) {
    var s = Jt(fn(t[i]), true);
    if (!s.ref) {
      return;
    }
    var a = ((n || {})["!id"] || [])[s.id];
    if (a) {
      s.Target = a.Target;
      if (s.location) {
        s.Target += "#" + Qt(s.location);
      }
    } else {
      s.Target = "#" + Qt(s.location);
      a = {
        Target: s.Target,
        TargetMode: "Internal",
      };
    }
    s.Rel = a;
    if (s.tooltip) {
      s.Tooltip = s.tooltip;
      delete s.tooltip;
    }
    for (var o = jr(s.ref), l = o.s.r; l <= o.e.r; ++l) {
      for (var c = o.s.c; c <= o.e.c; ++c) {
        var u = Rr({
          c: c,
          r: l,
        });
        if (r) {
          e[l] ||= [];
          e[l][c] ||= {
            t: "z",
            v: undefined,
          };
          e[l][c].l = s;
        } else {
          e[u] ||= {
            t: "z",
            v: undefined,
          };
          e[u].l = s;
        }
      }
    }
  }
}
function sf(e) {
  var t = {};
  ["left", "right", "top", "bottom", "header", "footer"].forEach(function (n) {
    if (e[n]) {
      t[n] = parseFloat(e[n]);
    }
  });
  return t;
}
function af(e) {
  Lh(e);
  return Cn("pageMargins", null, e);
}
function of(e, t) {
  var n = false;
  for (var r = 0; r != t.length; ++r) {
    var i = Jt(t[r], true);
    i.hidden &&= cn(i.hidden);
    var s = parseInt(i.min, 10) - 1;
    var a = parseInt(i.max, 10) - 1;
    if (i.outlineLevel) {
      i.level = +i.outlineLevel || 0;
    }
    delete i.min;
    delete i.max;
    i.width = +i.width;
    if (!n && i.width) {
      n = true;
      Dc(i.width);
    }
    Mc(i);
    while (s <= a) {
      e[s++] = kt(i);
    }
  }
}
function lf(e, t) {
  var n;
  var r = ["<cols>"];
  for (var i = 0; i != t.length; ++i) {
    if ((n = t[i])) {
      r[r.length] = Cn("col", null, Oh(i, n));
    }
  }
  r[r.length] = "</cols>";
  return r.join("");
}
function cf(e) {
  var t = {
    ref: (e.match(/ref="([^"]*)"/) || [])[1],
  };
  return t;
}
function uf(e, t, n, r) {
  var i = typeof e.ref == "string" ? e.ref : qr(e.ref);
  n.Workbook ||= {
    Sheets: [],
  };
  n.Workbook.Names ||= [];
  var s = n.Workbook.Names;
  var a = Nr(i);
  if (a.s.r == a.e.r) {
    a.e.r = Nr(t["!ref"]).e.r;
    i = qr(a);
  }
  for (var o = 0; o < s.length; ++o) {
    var l = s[o];
    if (l.Name == "_xlnm._FilterDatabase" && l.Sheet == r) {
      l.Ref = "'" + n.SheetNames[r] + "'!" + i;
      break;
    }
  }
  if (o == s.length) {
    s.push({
      Name: "_xlnm._FilterDatabase",
      Sheet: r,
      Ref: "'" + n.SheetNames[r] + "'!" + i,
    });
  }
  return Cn("autoFilter", null, {
    ref: i,
  });
}
var df = /<(?:\w:)?sheetView(?:[^>a-z][^>]*)?\/?>/;
function pf(e, t) {
  t.Views ||= [{}];
  (e.match(df) || []).forEach(function (e, n) {
    var r = Jt(e);
    t.Views[n] ||= {};
    if (+r.zoomScale) {
      t.Views[n].zoom = +r.zoomScale;
    }
    if (cn(r.rightToLeft)) {
      t.Views[n].RTL = true;
    }
  });
}
function hf(e, t, n, r) {
  var i = {
    workbookViewId: "0",
  };
  if ((((r || {}).Workbook || {}).Views || [])[0]) {
    i.rightToLeft = r.Workbook.Views[0].RTL ? "1" : "0";
  }
  return Cn("sheetViews", Cn("sheetView", null, i), {});
}
function ff(e, t, n, r) {
  if (e.c) {
    n["!comments"].push([t, e.c]);
  }
  if ((e.v === undefined && typeof e.f !== "string") || (e.t === "z" && !e.f)) {
    return "";
  }
  var i = "";
  var s = e.t;
  var a = e.v;
  if (e.t !== "z") {
    switch (e.t) {
      case "b":
        i = e.v ? "1" : "0";
        break;
      case "n":
        i = "" + e.v;
        break;
      case "e":
        i = Ki[e.v];
        break;
      case "d":
        if (r && r.cellDates) {
          i = bt(e.v, -1).toISOString();
        } else {
          e = kt(e);
          e.t = "n";
          i = "" + (e.v = dt(bt(e.v)));
        }
        if (typeof e.z === "undefined") {
          e.z = Y[14];
        }
        break;
      default:
        i = e.v;
        break;
    }
  }
  var o = Sn("v", tn(i));
  var l = {
    r: t,
  };
  var c = Rh(r.cellXfs, e, r);
  if (c !== 0) {
    l.s = c;
  }
  switch (e.t) {
    case "n":
      break;
    case "d":
      l.t = "d";
      break;
    case "b":
      l.t = "b";
      break;
    case "e":
      l.t = "e";
      break;
    case "z":
      break;
    default:
      if (e.v == null) {
        delete e.t;
        break;
      }
      if (e.v.length > 32767) {
        throw new Error("Text length must not exceed 32767 characters");
      }
      if (r && r.bookSST) {
        o = Sn("v", "" + Mh(r.Strings, e.v, r.revStrings));
        l.t = "s";
        break;
      }
      l.t = "str";
      break;
  }
  if (e.t != s) {
    e.t = s;
    e.v = a;
  }
  if (typeof e.f == "string" && e.f) {
    var u =
      e.F && e.F.slice(0, t.length) == t
        ? {
            t: "array",
            ref: e.F,
          }
        : null;
    o = Cn("f", tn(e.f), u) + (e.v != null ? o : "");
  }
  if (e.l) {
    n["!links"].push([t, e.l]);
  }
  if (e.D) {
    l.cm = 1;
  }
  return Cn("c", o, l);
}
var mf = (function () {
  var e = /<(?:\w+:)?c[ \/>]/;
  var t = /<\/(?:\w+:)?row>/;
  var n = /r=["']([^"']*)["']/;
  var r = /<(?:\w+:)?is>([\S\s]*?)<\/(?:\w+:)?is>/;
  var i = /ref=["']([^"']*)["']/;
  var s = gn("v");
  var a = gn("f");
  return function (o, l, c, u, d, p) {
    var h;
    var f;
    var m;
    var g;
    var y;
    var _ = 0;
    var w = "";
    var b = [];
    var v = [];
    var k = 0;
    var S = 0;
    var x = 0;
    var C = "";
    var E = 0;
    var I = 0;
    var T = 0;
    var A = 0;
    var P = Array.isArray(p.CellXf);
    var D = [];
    var M = [];
    var O = Array.isArray(l);
    var L = [];
    var R = {};
    var N = false;
    var q = !!c.sheetStubs;
    var j = o.split(t);
    for (var F = 0, U = j.length; F != U; ++F) {
      w = j[F].trim();
      var B = w.length;
      if (B !== 0) {
        var $ = 0;
        e: for (_ = 0; _ < B; ++_) {
          switch (w[_]) {
            case ">":
              if (w[_ - 1] != "/") {
                ++_;
                break e;
              }
              if (c && c.cellStyles) {
                f = Jt(w.slice($, _), true);
                E = f.r != null ? parseInt(f.r, 10) : E + 1;
                I = -1;
                if (c.sheetRows && c.sheetRows < E) {
                  continue;
                }
                R = {};
                N = false;
                if (f.ht) {
                  N = true;
                  R.hpt = parseFloat(f.ht);
                  R.hpx = Nc(R.hpt);
                }
                if (f.hidden == "1") {
                  N = true;
                  R.hidden = true;
                }
                if (f.outlineLevel != null) {
                  N = true;
                  R.level = +f.outlineLevel;
                }
                if (N) {
                  L[E - 1] = R;
                }
              }
              break;
            case "<":
              $ = _;
              break;
          }
        }
        if ($ >= _) {
          break;
        }
        f = Jt(w.slice($, _), true);
        E = f.r != null ? parseInt(f.r, 10) : E + 1;
        I = -1;
        if (!c.sheetRows || !(c.sheetRows < E)) {
          if (u.s.r > E - 1) {
            u.s.r = E - 1;
          }
          if (u.e.r < E - 1) {
            u.e.r = E - 1;
          }
          if (c && c.cellStyles) {
            R = {};
            N = false;
            if (f.ht) {
              N = true;
              R.hpt = parseFloat(f.ht);
              R.hpx = Nc(R.hpt);
            }
            if (f.hidden == "1") {
              N = true;
              R.hidden = true;
            }
            if (f.outlineLevel != null) {
              N = true;
              R.level = +f.outlineLevel;
            }
            if (N) {
              L[E - 1] = R;
            }
          }
          b = w.slice(_).split(e);
          for (var V = 0; V != b.length; ++V) {
            if (b[V].trim().charAt(0) != "<") {
              break;
            }
          }
          b = b.slice(V);
          _ = 0;
          for (; _ != b.length; ++_) {
            w = b[_].trim();
            if (w.length !== 0) {
              v = w.match(n);
              k = _;
              S = 0;
              x = 0;
              w = "<c " + (w.slice(0, 1) == "<" ? ">" : "") + w;
              if (v != null && v.length === 2) {
                k = 0;
                C = v[1];
                S = 0;
                for (; S != C.length; ++S) {
                  if ((x = C.charCodeAt(S) - 64) < 1 || x > 26) {
                    break;
                  }
                  k = k * 26 + x;
                }
                --k;
                I = k;
              } else {
                ++I;
              }
              for (S = 0; S != w.length; ++S) {
                if (w.charCodeAt(S) === 62) {
                  break;
                }
              }
              ++S;
              f = Jt(w.slice(0, S), true);
              f.r ||= Rr({
                r: E - 1,
                c: I,
              });
              C = w.slice(S);
              h = {
                t: "",
              };
              if ((v = C.match(s)) != null && v[1] !== "") {
                h.v = Qt(v[1]);
              }
              if (c.cellFormula) {
                if ((v = C.match(a)) != null && v[1] !== "") {
                  h.f = Qt(fn(v[1])).replace(/\r\n/g, "\n");
                  if (!c.xlfn) {
                    h.f = Od(h.f);
                  }
                  if (v[0].indexOf('t="array"') > -1) {
                    h.F = (C.match(i) || [])[1];
                    if (h.F.indexOf(":") > -1) {
                      D.push([jr(h.F), h.F]);
                    }
                  } else if (v[0].indexOf('t="shared"') > -1) {
                    g = Jt(v[0]);
                    var z = Qt(fn(v[1]));
                    if (!c.xlfn) {
                      z = Od(z);
                    }
                    M[parseInt(g.si, 10)] = [g, z, f.r];
                  }
                } else if ((v = C.match(/<f[^>]*\/>/))) {
                  g = Jt(v[0]);
                  if (M[g.si]) {
                    h.f = Dd(M[g.si][1], M[g.si][2], f.r);
                  }
                }
                var W = Lr(f.r);
                for (S = 0; S < D.length; ++S) {
                  if (
                    W.r >= D[S][0].s.r &&
                    W.r <= D[S][0].e.r &&
                    W.c >= D[S][0].s.c &&
                    W.c <= D[S][0].e.c
                  ) {
                    h.F = D[S][1];
                  }
                }
              }
              if (f.t == null && h.v === undefined) {
                if (h.f || h.F) {
                  h.v = 0;
                  h.t = "n";
                } else {
                  if (!q) {
                    continue;
                  }
                  h.t = "z";
                }
              } else {
                h.t = f.t || "n";
              }
              if (u.s.c > I) {
                u.s.c = I;
              }
              if (u.e.c < I) {
                u.e.c = I;
              }
              switch (h.t) {
                case "n":
                  if (h.v == "" || h.v == null) {
                    if (!q) {
                      continue;
                    }
                    h.t = "z";
                  } else {
                    h.v = parseFloat(h.v);
                  }
                  break;
                case "s":
                  if (typeof h.v == "undefined") {
                    if (!q) {
                      continue;
                    }
                    h.t = "z";
                  } else {
                    m = Ah[parseInt(h.v, 10)];
                    h.v = m.t;
                    h.r = m.r;
                    if (c.cellHTML) {
                      h.h = m.h;
                    }
                  }
                  break;
                case "str":
                  h.t = "s";
                  h.v = h.v != null ? fn(h.v) : "";
                  if (c.cellHTML) {
                    h.h = sn(h.v);
                  }
                  break;
                case "inlineStr":
                  v = C.match(r);
                  h.t = "s";
                  if (v != null && (m = Nl(v[1]))) {
                    h.v = m.t;
                    if (c.cellHTML) {
                      h.h = m.h;
                    }
                  } else {
                    h.v = "";
                  }
                  break;
                case "b":
                  h.v = cn(h.v);
                  break;
                case "d":
                  if (c.cellDates) {
                    h.v = bt(h.v, 1);
                  } else {
                    h.v = dt(bt(h.v, 1));
                    h.t = "n";
                  }
                  break;
                case "e":
                  if (!c || c.cellText !== false) {
                    h.w = h.v;
                  }
                  h.v = Hi[h.v];
                  break;
              }
              T = A = 0;
              y = null;
              if (P && f.s !== undefined) {
                y = p.CellXf[f.s];
                if (y != null) {
                  if (y.numFmtId != null) {
                    T = y.numFmtId;
                  }
                  if (c.cellStyles && y.fillId != null) {
                    A = y.fillId;
                  }
                }
              }
              Nh(h, T, A, c, d, p);
              if (c.cellDates && P && h.t == "n" && je(Y[T])) {
                h.t = "d";
                h.v = mt(h.v);
              }
              if (f.cm && c.xlmeta) {
                var K = (c.xlmeta.Cell || [])[+f.cm - 1];
                if (K && K.type == "XLDAPR") {
                  h.D = true;
                }
              }
              if (O) {
                var H = Lr(f.r);
                l[H.r] ||= [];
                l[H.r][H.c] = h;
              } else {
                l[f.r] = h;
              }
            }
          }
        }
      }
    }
    if (L.length > 0) {
      l["!rows"] = L;
    }
  };
})();
function gf(e, t, n, r) {
  var i;
  var s;
  var a = [];
  var o = [];
  var l = jr(e["!ref"]);
  var c = "";
  var u = "";
  var d = [];
  var p = 0;
  var h = 0;
  var f = e["!rows"];
  var m = Array.isArray(e);
  var g = {
    r: u,
  };
  var y = -1;
  for (h = l.s.c; h <= l.e.c; ++h) {
    d[h] = Pr(h);
  }
  for (p = l.s.r; p <= l.e.r; ++p) {
    o = [];
    u = Er(p);
    h = l.s.c;
    for (; h <= l.e.c; ++h) {
      i = d[h] + u;
      var _ = m ? (e[p] || [])[h] : e[i];
      if (_ !== undefined) {
        if ((c = ff(_, i, e, t, n, r)) != null) {
          o.push(c);
        }
      }
    }
    if (o.length > 0 || (f && f[p])) {
      g = {
        r: u,
      };
      if (f && f[p]) {
        s = f[p];
        if (s.hidden) {
          g.hidden = 1;
        }
        y = -1;
        if (s.hpx) {
          y = Rc(s.hpx);
        } else if (s.hpt) {
          y = s.hpt;
        }
        if (y > -1) {
          g.ht = y;
          g.customHeight = 1;
        }
        if (s.level) {
          g.outlineLevel = s.level;
        }
      }
      a[a.length] = Cn("row", o.join(""), g);
    }
  }
  if (f) {
    for (; p < f.length; ++p) {
      if (f && f[p]) {
        g = {
          r: p + 1,
        };
        s = f[p];
        if (s.hidden) {
          g.hidden = 1;
        }
        y = -1;
        if (s.hpx) {
          y = Rc(s.hpx);
        } else if (s.hpt) {
          y = s.hpt;
        }
        if (y > -1) {
          g.ht = y;
          g.customHeight = 1;
        }
        if (s.level) {
          g.outlineLevel = s.level;
        }
        a[a.length] = Cn("row", "", g);
      }
    }
  }
  return a.join("");
}
function yf(e, t, n, r) {
  var i = [
    Bt,
    Cn("worksheet", null, {
      xmlns: Dn[0],
      "xmlns:r": Pn.r,
    }),
  ];
  var s = n.SheetNames[e];
  var a = 0;
  var o = "";
  var l = n.Sheets[s];
  if (l == null) {
    l = {};
  }
  var c = l["!ref"] || "A1";
  var u = jr(c);
  if (u.e.c > 16383 || u.e.r > 1048575) {
    if (t.WTF) {
      throw new Error("Range " + c + " exceeds format limit A1:XFD1048576");
    }
    u.e.c = Math.min(u.e.c, 16383);
    u.e.r = Math.min(u.e.c, 1048575);
    c = qr(u);
  }
  r ||= {};
  l["!comments"] = [];
  var d = [];
  Zh(l, n, e, t, i);
  i[i.length] = Cn("dimension", null, {
    ref: c,
  });
  i[i.length] = hf(l, t, e, n);
  if (t.sheetFormat) {
    i[i.length] = Cn("sheetFormatPr", null, {
      defaultRowHeight: t.sheetFormat.defaultRowHeight || "16",
      baseColWidth: t.sheetFormat.baseColWidth || "10",
      outlineLevelRow: t.sheetFormat.outlineLevelRow || "7",
    });
  }
  if (l["!cols"] != null && l["!cols"].length > 0) {
    i[i.length] = lf(l, l["!cols"]);
  }
  i[(a = i.length)] = "<sheetData/>";
  l["!links"] = [];
  if (l["!ref"] != null) {
    o = gf(l, t, e, n, r);
    if (o.length > 0) {
      i[i.length] = o;
    }
  }
  if (i.length > a + 1) {
    i[i.length] = "</sheetData>";
    i[a] = i[a].replace("/>", ">");
  }
  if (l["!protect"]) {
    i[i.length] = nf(l["!protect"]);
  }
  if (l["!autofilter"] != null) {
    i[i.length] = uf(l["!autofilter"], l, n, e);
  }
  if (l["!merges"] != null && l["!merges"].length > 0) {
    i[i.length] = Xh(l["!merges"]);
  }
  var p;
  var h = -1;
  var f = -1;
  if (l["!links"].length > 0) {
    i[i.length] = "<hyperlinks>";
    l["!links"].forEach(function (e) {
      if (e[1].Target) {
        p = {
          ref: e[0],
        };
        if (e[1].Target.charAt(0) != "#") {
          f = rs(r, -1, tn(e[1].Target).replace(/#.*$/, ""), Zi.HLINK);
          p["r:id"] = "rId" + f;
        }
        if ((h = e[1].Target.indexOf("#")) > -1) {
          p.location = tn(e[1].Target.slice(h + 1));
        }
        if (e[1].Tooltip) {
          p.tooltip = tn(e[1].Tooltip);
        }
        i[i.length] = Cn("hyperlink", null, p);
      }
    });
    i[i.length] = "</hyperlinks>";
  }
  delete l["!links"];
  if (l["!margins"] != null) {
    i[i.length] = af(l["!margins"]);
  }
  if (!t || !!t.ignoreEC || t.ignoreEC == undefined) {
    i[i.length] = Sn(
      "ignoredErrors",
      Cn("ignoredError", null, {
        numberStoredAsText: 1,
        sqref: c,
      }),
    );
  }
  if (d.length > 0) {
    f = rs(r, -1, "../drawings/drawing" + (e + 1) + ".xml", Zi.DRAW);
    i[i.length] = Cn("drawing", null, {
      "r:id": "rId" + f,
    });
    l["!drawing"] = d;
  }
  if (l["!comments"].length > 0) {
    f = rs(r, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", Zi.VML);
    i[i.length] = Cn("legacyDrawing", null, {
      "r:id": "rId" + f,
    });
    l["!legacy"] = f;
  }
  if (i.length > 1) {
    i[i.length] = "</worksheet>";
    i[1] = i[1].replace("/>", ">");
  }
  return i.join("");
}
function _f(e, t) {
  var n = {};
  var r = e.l + t;
  n.r = e.read_shift(4);
  e.l += 4;
  var i = e.read_shift(2);
  e.l += 1;
  var s = e.read_shift(1);
  e.l = r;
  if (s & 7) {
    n.level = s & 7;
  }
  if (s & 16) {
    n.hidden = true;
  }
  if (s & 32) {
    n.hpt = i / 20;
  }
  return n;
}
function wf(e, t, n) {
  var r = yr(145);
  var i = (n["!rows"] || [])[e] || {};
  r.write_shift(4, e);
  r.write_shift(4, 0);
  var s = 320;
  if (i.hpx) {
    s = Rc(i.hpx) * 20;
  } else if (i.hpt) {
    s = i.hpt * 20;
  }
  r.write_shift(2, s);
  r.write_shift(1, 0);
  var a = 0;
  if (i.level) {
    a |= i.level;
  }
  if (i.hidden) {
    a |= 16;
  }
  if (i.hpx || i.hpt) {
    a |= 32;
  }
  r.write_shift(1, a);
  r.write_shift(1, 0);
  var o = 0;
  var l = r.l;
  r.l += 4;
  var c = {
    r: e,
    c: 0,
  };
  for (var u = 0; u < 16; ++u) {
    if (!(t.s.c > (u + 1) << 10) && !(t.e.c < u << 10)) {
      var d = -1;
      var p = -1;
      for (var h = u << 10; h < (u + 1) << 10; ++h) {
        c.c = h;
        var f = Array.isArray(n) ? (n[c.r] || [])[c.c] : n[Rr(c)];
        if (f) {
          if (d < 0) {
            d = h;
          }
          p = h;
        }
      }
      if (!(d < 0)) {
        ++o;
        r.write_shift(4, d);
        r.write_shift(4, p);
      }
    }
  }
  var m = r.l;
  r.l = l;
  r.write_shift(4, o);
  r.l = m;
  if (r.length > r.l) {
    return r.slice(0, r.l);
  } else {
    return r;
  }
}
function bf(e, t, n, r) {
  var i = wf(r, n, t);
  if (i.length > 17 || (t["!rows"] || [])[r]) {
    br(e, 0, i);
  }
}
var vf = mi;
var kf = gi;
function Sf() {}
function xf(e, t) {
  var n = {};
  var r = e[e.l];
  ++e.l;
  n.above = !(r & 64);
  n.left = !(r & 128);
  e.l += 18;
  n.name = ii(e, t - 19);
  return n;
}
function Cf(e, t, n) {
  if (n == null) {
    n = yr(84 + e.length * 4);
  }
  var r = 192;
  if (t) {
    if (t.above) {
      r &= -65;
    }
    if (t.left) {
      r &= -129;
    }
  }
  n.write_shift(1, r);
  for (var i = 1; i < 3; ++i) {
    n.write_shift(1, 0);
  }
  bi(
    {
      auto: 1,
    },
    n,
  );
  n.write_shift(-4, -1);
  n.write_shift(-4, -1);
  si(e, n);
  return n.slice(0, n.l);
}
function Ef(e) {
  var t = ei(e);
  return [t];
}
function If(e, t, n) {
  if (n == null) {
    n = yr(8);
  }
  return ti(t, n);
}
function Tf(e) {
  var t = ni(e);
  return [t];
}
function Af(e, t, n) {
  if (n == null) {
    n = yr(4);
  }
  return ri(t, n);
}
function Pf(e) {
  var t = ei(e);
  var n = e.read_shift(1);
  return [t, n, "b"];
}
function Df(e, t, n) {
  if (n == null) {
    n = yr(9);
  }
  ti(t, n);
  n.write_shift(1, e.v ? 1 : 0);
  return n;
}
function Mf(e) {
  var t = ni(e);
  var n = e.read_shift(1);
  return [t, n, "b"];
}
function Of(e, t, n) {
  if (n == null) {
    n = yr(5);
  }
  ri(t, n);
  n.write_shift(1, e.v ? 1 : 0);
  return n;
}
function Lf(e) {
  var t = ei(e);
  var n = e.read_shift(1);
  return [t, n, "e"];
}
function Rf(e, t, n) {
  if (n == null) {
    n = yr(9);
  }
  ti(t, n);
  n.write_shift(1, e.v);
  return n;
}
function Nf(e) {
  var t = ni(e);
  var n = e.read_shift(1);
  return [t, n, "e"];
}
function qf(e, t, n) {
  if (n == null) {
    n = yr(8);
  }
  ri(t, n);
  n.write_shift(1, e.v);
  n.write_shift(2, 0);
  n.write_shift(1, 0);
  return n;
}
function jf(e) {
  var t = ei(e);
  var n = e.read_shift(4);
  return [t, n, "s"];
}
function Ff(e, t, n) {
  if (n == null) {
    n = yr(12);
  }
  ti(t, n);
  n.write_shift(4, t.v);
  return n;
}
function Uf(e) {
  var t = ni(e);
  var n = e.read_shift(4);
  return [t, n, "s"];
}
function Bf(e, t, n) {
  if (n == null) {
    n = yr(8);
  }
  ri(t, n);
  n.write_shift(4, t.v);
  return n;
}
function $f(e) {
  var t = ei(e);
  var n = yi(e);
  return [t, n, "n"];
}
function Vf(e, t, n) {
  if (n == null) {
    n = yr(16);
  }
  ti(t, n);
  _i(e.v, n);
  return n;
}
function zf(e) {
  var t = ni(e);
  var n = yi(e);
  return [t, n, "n"];
}
function Wf(e, t, n) {
  if (n == null) {
    n = yr(12);
  }
  ri(t, n);
  _i(e.v, n);
  return n;
}
function Kf(e) {
  var t = ei(e);
  var n = di(e);
  return [t, n, "n"];
}
function Hf(e, t, n) {
  if (n == null) {
    n = yr(12);
  }
  ti(t, n);
  pi(e.v, n);
  return n;
}
function Jf(e) {
  var t = ni(e);
  var n = di(e);
  return [t, n, "n"];
}
function Gf(e, t, n) {
  if (n == null) {
    n = yr(8);
  }
  ri(t, n);
  pi(e.v, n);
  return n;
}
function Xf(e) {
  var t = ei(e);
  var n = Xr(e);
  return [t, n, "is"];
}
function Yf(e) {
  var t = ei(e);
  var n = Kr(e);
  return [t, n, "str"];
}
function Qf(e, t, n) {
  if (n == null) {
    n = yr(12 + e.v.length * 4);
  }
  ti(t, n);
  Hr(e.v, n);
  if (n.length > n.l) {
    return n.slice(0, n.l);
  } else {
    return n;
  }
}
function Zf(e) {
  var t = ni(e);
  var n = Kr(e);
  return [t, n, "str"];
}
function em(e, t, n) {
  if (n == null) {
    n = yr(8 + e.v.length * 4);
  }
  ri(t, n);
  Hr(e.v, n);
  if (n.length > n.l) {
    return n.slice(0, n.l);
  } else {
    return n;
  }
}
function tm(e, t, n) {
  var r = e.l + t;
  var i = ei(e);
  i.r = n["!row"];
  var s = e.read_shift(1);
  var a = [i, s, "b"];
  if (n.cellFormula) {
    e.l += 2;
    var o = wh(e, r - e.l, n);
    a[3] = lh(o, null, i, n.supbooks, n);
  } else {
    e.l = r;
  }
  return a;
}
function nm(e, t, n) {
  var r = e.l + t;
  var i = ei(e);
  i.r = n["!row"];
  var s = e.read_shift(1);
  var a = [i, s, "e"];
  if (n.cellFormula) {
    e.l += 2;
    var o = wh(e, r - e.l, n);
    a[3] = lh(o, null, i, n.supbooks, n);
  } else {
    e.l = r;
  }
  return a;
}
function rm(e, t, n) {
  var r = e.l + t;
  var i = ei(e);
  i.r = n["!row"];
  var s = yi(e);
  var a = [i, s, "n"];
  if (n.cellFormula) {
    e.l += 2;
    var o = wh(e, r - e.l, n);
    a[3] = lh(o, null, i, n.supbooks, n);
  } else {
    e.l = r;
  }
  return a;
}
function im(e, t, n) {
  var r = e.l + t;
  var i = ei(e);
  i.r = n["!row"];
  var s = Kr(e);
  var a = [i, s, "str"];
  if (n.cellFormula) {
    e.l += 2;
    var o = wh(e, r - e.l, n);
    a[3] = lh(o, null, i, n.supbooks, n);
  } else {
    e.l = r;
  }
  return a;
}
var sm = mi;
var am = gi;
function om(e, t) {
  if (t == null) {
    t = yr(4);
  }
  t.write_shift(4, e);
  return t;
}
function lm(e, t) {
  var n = e.l + t;
  var r = mi(e, 16);
  var i = ai(e);
  var s = Kr(e);
  var a = Kr(e);
  var o = Kr(e);
  e.l = n;
  var l = {
    rfx: r,
    relId: i,
    loc: s,
    display: o,
  };
  if (a) {
    l.Tooltip = a;
  }
  return l;
}
function cm(e, t) {
  var n = yr(50 + (e[1].Target.length + (e[1].Tooltip || "").length) * 4);
  gi(
    {
      s: Lr(e[0]),
      e: Lr(e[0]),
    },
    n,
  );
  ui("rId" + t, n);
  var r = e[1].Target.indexOf("#");
  var i = r == -1 ? "" : e[1].Target.slice(r + 1);
  Hr(i || "", n);
  Hr(e[1].Tooltip || "", n);
  Hr("", n);
  return n.slice(0, n.l);
}
function um() {}
function dm(e, t, n) {
  var r = e.l + t;
  var i = hi(e, 16);
  var s = e.read_shift(1);
  var a = [i];
  a[2] = s;
  if (n.cellFormula) {
    var o = _h(e, r - e.l, n);
    a[1] = o;
  } else {
    e.l = r;
  }
  return a;
}
function pm(e, t, n) {
  var r = e.l + t;
  var i = mi(e, 16);
  var s = [i];
  if (n.cellFormula) {
    var a = vh(e, r - e.l, n);
    s[1] = a;
    e.l = r;
  } else {
    e.l = r;
  }
  return s;
}
function hm(e, t, n) {
  if (n == null) {
    n = yr(18);
  }
  var r = Oh(e, t);
  n.write_shift(-4, e);
  n.write_shift(-4, e);
  n.write_shift(4, (r.width || 10) * 256);
  n.write_shift(4, 0);
  var i = 0;
  if (t.hidden) {
    i |= 1;
  }
  if (typeof r.width == "number") {
    i |= 2;
  }
  if (t.level) {
    i |= t.level << 8;
  }
  n.write_shift(2, i);
  return n;
}
var fm = ["left", "right", "top", "bottom", "header", "footer"];
function mm(e) {
  var t = {};
  fm.forEach(function (n) {
    t[n] = yi(e, 8);
  });
  return t;
}
function gm(e, t) {
  if (t == null) {
    t = yr(48);
  }
  Lh(e);
  fm.forEach(function (n) {
    _i(e[n], t);
  });
  return t;
}
function ym(e) {
  var t = e.read_shift(2);
  e.l += 28;
  return {
    RTL: t & 32,
  };
}
function _m(e, t, n) {
  if (n == null) {
    n = yr(30);
  }
  var r = 924;
  if ((((t || {}).Views || [])[0] || {}).RTL) {
    r |= 32;
  }
  n.write_shift(2, r);
  n.write_shift(4, 0);
  n.write_shift(4, 0);
  n.write_shift(4, 0);
  n.write_shift(1, 0);
  n.write_shift(1, 0);
  n.write_shift(2, 0);
  n.write_shift(2, 100);
  n.write_shift(2, 0);
  n.write_shift(2, 0);
  n.write_shift(2, 0);
  n.write_shift(4, 0);
  return n;
}
function wm(e) {
  var t = yr(24);
  t.write_shift(4, 4);
  t.write_shift(4, 1);
  gi(e, t);
  return t;
}
function bm(e, t) {
  if (t == null) {
    t = yr(66);
  }
  t.write_shift(2, e.password ? uc(e.password) : 0);
  t.write_shift(4, 1);
  [
    ["objects", false],
    ["scenarios", false],
    ["formatCells", true],
    ["formatColumns", true],
    ["formatRows", true],
    ["insertColumns", true],
    ["insertRows", true],
    ["insertHyperlinks", true],
    ["deleteColumns", true],
    ["deleteRows", true],
    ["selectLockedCells", false],
    ["sort", true],
    ["autoFilter", true],
    ["pivotTables", true],
    ["selectUnlockedCells", false],
  ].forEach(function (n) {
    if (n[1]) {
      t.write_shift(4, e[n[0]] == null || e[n[0]] ? 0 : 1);
    } else {
      t.write_shift(4, e[n[0]] != null && e[n[0]] ? 0 : 1);
    }
  });
  return t;
}
function vm() {}
function km() {}
function Sm(e, t, n, r, i, s, a) {
  if (!e) {
    return e;
  }
  var o = t || {};
  r ||= {
    "!id": {},
  };
  if (b != null && o.dense == null) {
    o.dense = b;
  }
  var l;
  var c;
  var u;
  var d;
  var p;
  var h;
  var f;
  var m;
  var g;
  var y;
  var _ = o.dense ? [] : {};
  var w = {
    s: {
      r: 2000000,
      c: 2000000,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var v = [];
  var k = false;
  var S = false;
  var x = [];
  o.biff = 12;
  o["!row"] = 0;
  var C = 0;
  var E = false;
  var I = [];
  var T = {};
  var A = o.supbooks || i.supbooks || [[]];
  A.sharedf = T;
  A.arrayf = I;
  A.SheetNames =
    i.SheetNames ||
    i.Sheets.map(function (e) {
      return e.name;
    });
  if (!o.supbooks && ((o.supbooks = A), i.Names)) {
    for (var P = 0; P < i.Names.length; ++P) {
      A[0][P + 1] = i.Names[P];
    }
  }
  var D;
  var M;
  var O = [];
  var L = [];
  var R = false;
  my[16] = {
    n: "BrtShortReal",
    f: zf,
  };
  _r(
    e,
    function (e, t, b) {
      if (!S) {
        switch (b) {
          case 148:
            l = e;
            break;
          case 0:
            c = e;
            if (o.sheetRows && o.sheetRows <= c.r) {
              S = true;
            }
            g = Er((p = c.r));
            o["!row"] = c.r;
            if (e.hidden || e.hpt || e.level != null) {
              if (e.hpt) {
                e.hpx = Nc(e.hpt);
              }
              L[e.r] = e;
            }
            break;
          case 2:
          case 3:
          case 4:
          case 5:
          case 6:
          case 7:
          case 8:
          case 9:
          case 10:
          case 11:
          case 13:
          case 14:
          case 15:
          case 16:
          case 17:
          case 18:
          case 62:
            u = {
              t: e[2],
            };
            switch (e[2]) {
              case "n":
                u.v = e[1];
                break;
              case "s":
                m = Ah[e[1]];
                u.v = m.t;
                u.r = m.r;
                break;
              case "b":
                u.v = !!e[1];
                break;
              case "e":
                u.v = e[1];
                if (o.cellText !== false) {
                  u.w = Ki[u.v];
                }
                break;
              case "str":
                u.t = "s";
                u.v = e[1];
                break;
              case "is":
                u.t = "s";
                u.v = e[1].t;
                break;
            }
            if ((d = a.CellXf[e[0].iStyleRef])) {
              Nh(u, d.numFmtId, null, o, s, a);
            }
            h = e[0].c == -1 ? h + 1 : e[0].c;
            if (o.dense) {
              _[p] ||= [];
              _[p][h] = u;
            } else {
              _[Pr(h) + g] = u;
            }
            if (o.cellFormula) {
              E = false;
              C = 0;
              for (; C < I.length; ++C) {
                var P = I[C];
                if (
                  c.r >= P[0].s.r &&
                  c.r <= P[0].e.r &&
                  h >= P[0].s.c &&
                  h <= P[0].e.c
                ) {
                  u.F = qr(P[0]);
                  E = true;
                }
              }
              if (!E && e.length > 3) {
                u.f = e[3];
              }
            }
            if (w.s.r > c.r) {
              w.s.r = c.r;
            }
            if (w.s.c > h) {
              w.s.c = h;
            }
            if (w.e.r < c.r) {
              w.e.r = c.r;
            }
            if (w.e.c < h) {
              w.e.c = h;
            }
            if (o.cellDates && d && u.t == "n" && je(Y[d.numFmtId])) {
              var N = te(u.v);
              if (N) {
                u.t = "d";
                u.v = new Date(N.y, N.m - 1, N.d, N.H, N.M, N.S, N.u);
              }
            }
            if (D) {
              if (D.type == "XLDAPR") {
                u.D = true;
              }
              D = undefined;
            }
            M &&= undefined;
            break;
          case 1:
          case 12:
            if (!o.sheetStubs || k) {
              break;
            }
            u = {
              t: "z",
              v: undefined,
            };
            h = e[0].c == -1 ? h + 1 : e[0].c;
            if (o.dense) {
              _[p] ||= [];
              _[p][h] = u;
            } else {
              _[Pr(h) + g] = u;
            }
            if (w.s.r > c.r) {
              w.s.r = c.r;
            }
            if (w.s.c > h) {
              w.s.c = h;
            }
            if (w.e.r < c.r) {
              w.e.r = c.r;
            }
            if (w.e.c < h) {
              w.e.c = h;
            }
            if (D) {
              if (D.type == "XLDAPR") {
                u.D = true;
              }
              D = undefined;
            }
            M &&= undefined;
            break;
          case 176:
            x.push(e);
            break;
          case 49:
            D = ((o.xlmeta || {}).Cell || [])[e - 1];
            break;
          case 494:
            var q = r["!id"][e.relId];
            if (q) {
              e.Target = q.Target;
              if (e.loc) {
                e.Target += "#" + e.loc;
              }
              e.Rel = q;
            } else if (e.relId == "") {
              e.Target = "#" + e.loc;
            }
            p = e.rfx.s.r;
            for (; p <= e.rfx.e.r; ++p) {
              for (h = e.rfx.s.c; h <= e.rfx.e.c; ++h) {
                if (o.dense) {
                  _[p] ||= [];
                  _[p][h] ||= {
                    t: "z",
                    v: undefined,
                  };
                  _[p][h].l = e;
                } else {
                  f = Rr({
                    c: h,
                    r: p,
                  });
                  _[f] ||= {
                    t: "z",
                    v: undefined,
                  };
                  _[f].l = e;
                }
              }
            }
            break;
          case 426:
            if (!o.cellFormula) {
              break;
            }
            I.push(e);
            y = o.dense ? _[p][h] : _[Pr(h) + g];
            y.f = lh(
              e[1],
              w,
              {
                r: c.r,
                c: h,
              },
              A,
              o,
            );
            y.F = qr(e[0]);
            break;
          case 427:
            if (!o.cellFormula) {
              break;
            }
            T[Rr(e[0].s)] = e[1];
            y = o.dense ? _[p][h] : _[Pr(h) + g];
            y.f = lh(
              e[1],
              w,
              {
                r: c.r,
                c: h,
              },
              A,
              o,
            );
            break;
          case 60:
            if (!o.cellStyles) {
              break;
            }
            while (e.e >= e.s) {
              O[e.e--] = {
                width: e.w / 256,
                hidden: !!(e.flags & 1),
                level: e.level,
              };
              if (!R) {
                R = true;
                Dc(e.w / 256);
              }
              Mc(O[e.e + 1]);
            }
            break;
          case 161:
            _["!autofilter"] = {
              ref: qr(e),
            };
            break;
          case 476:
            _["!margins"] = e;
            break;
          case 147:
            i.Sheets[n] ||= {};
            if (e.name) {
              i.Sheets[n].CodeName = e.name;
            }
            if (e.above || e.left) {
              _["!outline"] = {
                above: e.above,
                left: e.left,
              };
            }
            break;
          case 137:
            i.Views ||= [{}];
            i.Views[0] ||= {};
            if (e.RTL) {
              i.Views[0].RTL = true;
            }
            break;
          case 485:
            break;
          case 64:
          case 1053:
            break;
          case 151:
            break;
          case 152:
          case 175:
          case 644:
          case 625:
          case 562:
          case 396:
          case 1112:
          case 1146:
          case 471:
          case 1050:
          case 649:
          case 1105:
          case 589:
          case 607:
          case 564:
          case 1055:
          case 168:
          case 174:
          case 1180:
          case 499:
          case 507:
          case 550:
          case 171:
          case 167:
          case 1177:
          case 169:
          case 1181:
          case 551:
          case 552:
          case 661:
          case 639:
          case 478:
          case 537:
          case 477:
          case 536:
          case 1103:
          case 680:
          case 1104:
          case 1024:
          case 663:
          case 535:
          case 678:
          case 504:
          case 1043:
          case 428:
          case 170:
          case 3072:
          case 50:
          case 2070:
          case 1045:
            break;
          case 35:
            k = true;
            break;
          case 36:
            k = false;
            break;
          case 37:
            v.push(b);
            k = true;
            break;
          case 38:
            v.pop();
            k = false;
            break;
          default:
            if (t.T);
            else if (!k || o.WTF) {
              throw new Error("Unexpected record 0x" + b.toString(16));
            }
        }
      }
    },
    o,
  );
  delete o.supbooks;
  delete o["!row"];
  if (
    !_["!ref"] &&
    (w.s.r < 2000000 ||
      (l && (l.e.r > 0 || l.e.c > 0 || l.s.r > 0 || l.s.c > 0)))
  ) {
    _["!ref"] = qr(l || w);
  }
  if (o.sheetRows && _["!ref"]) {
    var N = jr(_["!ref"]);
    if (o.sheetRows <= +N.e.r) {
      N.e.r = o.sheetRows - 1;
      if (N.e.r > w.e.r) {
        N.e.r = w.e.r;
      }
      if (N.e.r < N.s.r) {
        N.s.r = N.e.r;
      }
      if (N.e.c > w.e.c) {
        N.e.c = w.e.c;
      }
      if (N.e.c < N.s.c) {
        N.s.c = N.e.c;
      }
      _["!fullref"] = _["!ref"];
      _["!ref"] = qr(N);
    }
  }
  if (x.length > 0) {
    _["!merges"] = x;
  }
  if (O.length > 0) {
    _["!cols"] = O;
  }
  if (L.length > 0) {
    _["!rows"] = L;
  }
  return _;
}
function xm(e, t, n, r, i, s, a) {
  if (t.v === undefined) {
    return false;
  }
  var o = "";
  switch (t.t) {
    case "b":
      o = t.v ? "1" : "0";
      break;
    case "d":
      t = kt(t);
      t.z = t.z || Y[14];
      t.v = dt(bt(t.v));
      t.t = "n";
      break;
    case "n":
    case "e":
      o = "" + t.v;
      break;
    default:
      o = t.v;
      break;
  }
  var l = {
    r: n,
    c: r,
  };
  l.s = Rh(i.cellXfs, t, i);
  if (t.l) {
    s["!links"].push([Rr(l), t.l]);
  }
  if (t.c) {
    s["!comments"].push([Rr(l), t.c]);
  }
  switch (t.t) {
    case "s":
    case "str":
      if (i.bookSST) {
        o = Mh(i.Strings, t.v, i.revStrings);
        l.t = "s";
        l.v = o;
        if (a) {
          br(e, 18, Bf(t, l));
        } else {
          br(e, 7, Ff(t, l));
        }
      } else {
        l.t = "str";
        if (a) {
          br(e, 17, em(t, l));
        } else {
          br(e, 6, Qf(t, l));
        }
      }
      return true;
    case "n":
      if (t.v == (t.v | 0) && t.v > -1000 && t.v < 1000) {
        if (a) {
          br(e, 13, Gf(t, l));
        } else {
          br(e, 2, Hf(t, l));
        }
      } else if (a) {
        br(e, 16, Wf(t, l));
      } else {
        br(e, 5, Vf(t, l));
      }
      return true;
    case "b":
      l.t = "b";
      if (a) {
        br(e, 15, Of(t, l));
      } else {
        br(e, 4, Df(t, l));
      }
      return true;
    case "e":
      l.t = "e";
      if (a) {
        br(e, 14, qf(t, l));
      } else {
        br(e, 3, Rf(t, l));
      }
      return true;
  }
  if (a) {
    br(e, 12, Af(t, l));
  } else {
    br(e, 1, If(t, l));
  }
  return true;
}
function Cm(e, t, n, r) {
  var i;
  var s = jr(t["!ref"] || "A1");
  var a = "";
  var o = [];
  br(e, 145);
  var l = Array.isArray(t);
  var c = s.e.r;
  if (t["!rows"]) {
    c = Math.max(s.e.r, t["!rows"].length - 1);
  }
  for (var u = s.s.r; u <= c; ++u) {
    a = Er(u);
    bf(e, t, s, u);
    var d = false;
    if (u <= s.e.r) {
      for (var p = s.s.c; p <= s.e.c; ++p) {
        if (u === s.s.r) {
          o[p] = Pr(p);
        }
        i = o[p] + a;
        var h = l ? (t[u] || [])[p] : t[i];
        if (h) {
          d = xm(e, h, u, p, r, t, d);
        } else {
          d = false;
        }
      }
    }
  }
  br(e, 146);
}
function Em(e, t) {
  if (t && t["!merges"]) {
    br(e, 177, om(t["!merges"].length));
    t["!merges"].forEach(function (t) {
      br(e, 176, am(t));
    });
    br(e, 178);
  }
}
function Im(e, t) {
  if (t && t["!cols"]) {
    br(e, 390);
    t["!cols"].forEach(function (t, n) {
      if (t) {
        br(e, 60, hm(n, t));
      }
    });
    br(e, 391);
  }
}
function Tm(e, t) {
  if (t && t["!ref"]) {
    br(e, 648);
    br(e, 649, wm(jr(t["!ref"])));
    br(e, 650);
  }
}
function Am(e, t, n) {
  t["!links"].forEach(function (t) {
    if (t[1].Target) {
      var r = rs(n, -1, t[1].Target.replace(/#.*$/, ""), Zi.HLINK);
      br(e, 494, cm(t, r));
    }
  });
  delete t["!links"];
}
function Pm(e, t, n, r) {
  if (t["!comments"].length > 0) {
    var i = rs(r, -1, "../drawings/vmlDrawing" + (n + 1) + ".vml", Zi.VML);
    br(e, 551, ui("rId" + i));
    t["!legacy"] = i;
  }
}
function Dm(e, t, n, r) {
  if (t["!autofilter"]) {
    var i = t["!autofilter"];
    var s = typeof i.ref === "string" ? i.ref : qr(i.ref);
    n.Workbook ||= {
      Sheets: [],
    };
    n.Workbook.Names ||= [];
    var a = n.Workbook.Names;
    var o = Nr(s);
    if (o.s.r == o.e.r) {
      o.e.r = Nr(t["!ref"]).e.r;
      s = qr(o);
    }
    for (var l = 0; l < a.length; ++l) {
      var c = a[l];
      if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == r) {
        c.Ref = "'" + n.SheetNames[r] + "'!" + s;
        break;
      }
    }
    if (l == a.length) {
      a.push({
        Name: "_xlnm._FilterDatabase",
        Sheet: r,
        Ref: "'" + n.SheetNames[r] + "'!" + s,
      });
    }
    br(e, 161, gi(jr(s)));
    br(e, 162);
  }
}
function Mm(e, t, n) {
  br(e, 133);
  br(e, 137, _m(t, n));
  br(e, 138);
  br(e, 134);
}
function Om() {}
function Lm(e, t) {
  if (t["!protect"]) {
    br(e, 535, bm(t["!protect"]));
  }
}
function Rm(e, t, n, r) {
  var i = wr();
  var s = n.SheetNames[e];
  var a = n.Sheets[s] || {};
  var o = s;
  try {
    if (n && n.Workbook) {
      o = n.Workbook.Sheets[e].CodeName || o;
    }
  } catch (c) {}
  var l = jr(a["!ref"] || "A1");
  if (l.e.c > 16383 || l.e.r > 1048575) {
    if (t.WTF) {
      throw new Error(
        "Range " + (a["!ref"] || "A1") + " exceeds format limit A1:XFD1048576",
      );
    }
    l.e.c = Math.min(l.e.c, 16383);
    l.e.r = Math.min(l.e.c, 1048575);
  }
  a["!links"] = [];
  a["!comments"] = [];
  br(i, 129);
  if (n.vbaraw || a["!outline"]) {
    br(i, 147, Cf(o, a["!outline"]));
  }
  br(i, 148, kf(l));
  Mm(i, a, n.Workbook);
  Om(i, a);
  Im(i, a, e, t, n);
  Cm(i, a, e, t, n);
  Lm(i, a);
  Dm(i, a, n, e);
  Em(i, a);
  Am(i, a, r);
  if (a["!margins"]) {
    br(i, 476, gm(a["!margins"]));
  }
  if (!t || !!t.ignoreEC || t.ignoreEC == undefined) {
    Tm(i, a);
  }
  Pm(i, a, e, r);
  br(i, 130);
  return i.end();
}
function Nm(e) {
  var t;
  var n = [];
  var r = e.match(/^<c:numCache>/);
  (e.match(/<c:pt idx="(\d*)">(.*?)<\/c:pt>/gm) || []).forEach(function (e) {
    var t = e.match(/<c:pt idx="(\d*?)"><c:v>(.*)<\/c:v><\/c:pt>/);
    if (t) {
      n[+t[1]] = r ? +t[2] : t[2];
    }
  });
  var i = Qt(
    (e.match(/<c:formatCode>([\s\S]*?)<\/c:formatCode>/) || ["", "General"])[1],
  );
  (e.match(/<c:f>(.*?)<\/c:f>/gm) || []).forEach(function (e) {
    t = e.replace(/<.*?>/g, "");
  });
  return [n, i, t];
}
function qm(e, t, n, r, i, s) {
  var a = s || {
    "!type": "chart",
  };
  if (!e) {
    return s;
  }
  var o = 0;
  var l = 0;
  var c = "A";
  var u = {
    s: {
      r: 2000000,
      c: 2000000,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  (e.match(/<c:numCache>[\s\S]*?<\/c:numCache>/gm) || []).forEach(function (e) {
    var t = Nm(e);
    u.s.r = u.s.c = 0;
    u.e.c = o;
    c = Pr(o);
    t[0].forEach(function (e, n) {
      a[c + Er(n)] = {
        t: "n",
        v: e,
        z: t[1],
      };
      l = n;
    });
    if (u.e.r < l) {
      u.e.r = l;
    }
    ++o;
  });
  if (o > 0) {
    a["!ref"] = qr(u);
  }
  return a;
}
function jm(e, t, n, r, i) {
  if (!e) {
    return e;
  }
  r ||= {
    "!id": {},
  };
  var s;
  var a = {
    "!type": "chart",
    "!drawel": null,
    "!rel": "",
  };
  var o = e.match(Kh);
  if (o) {
    Yh(o[0], a, i, n);
  }
  if ((s = e.match(/drawing r:id="(.*?)"/))) {
    a["!rel"] = s[1];
  }
  if (r["!id"][a["!rel"]]) {
    a["!drawel"] = r["!id"][a["!rel"]];
  }
  return a;
}
function Fm(e, t) {
  e.l += 10;
  var n = Kr(e, t - 10);
  return {
    name: n,
  };
}
function Um(e, t, n, r, i) {
  if (!e) {
    return e;
  }
  r ||= {
    "!id": {},
  };
  var s = {
    "!type": "chart",
    "!drawel": null,
    "!rel": "",
  };
  var a = [];
  var o = false;
  _r(
    e,
    function (e, r, l) {
      switch (l) {
        case 550:
          s["!rel"] = e;
          break;
        case 651:
          i.Sheets[n] ||= {};
          if (e.name) {
            i.Sheets[n].CodeName = e.name;
          }
          break;
        case 562:
        case 652:
        case 669:
        case 679:
        case 551:
        case 552:
        case 476:
        case 3072:
          break;
        case 35:
          o = true;
          break;
        case 36:
          o = false;
          break;
        case 37:
          a.push(l);
          break;
        case 38:
          a.pop();
          break;
        default:
          if (r.T > 0) {
            a.push(l);
          } else if (r.T < 0) {
            a.pop();
          } else if (!o || t.WTF) {
            throw new Error("Unexpected record 0x" + l.toString(16));
          }
      }
    },
    t,
  );
  if (r["!id"][s["!rel"]]) {
    s["!drawel"] = r["!id"][s["!rel"]];
  }
  return s;
}
var Bm = [
  ["allowRefreshQuery", false, "bool"],
  ["autoCompressPictures", true, "bool"],
  ["backupFile", false, "bool"],
  ["checkCompatibility", false, "bool"],
  ["CodeName", ""],
  ["date1904", false, "bool"],
  ["defaultThemeVersion", 0, "int"],
  ["filterPrivacy", false, "bool"],
  ["hidePivotFieldList", false, "bool"],
  ["promptedSolutions", false, "bool"],
  ["publishItems", false, "bool"],
  ["refreshAllConnections", false, "bool"],
  ["saveExternalLinkValues", true, "bool"],
  ["showBorderUnselectedTables", true, "bool"],
  ["showInkAnnotation", true, "bool"],
  ["showObjects", "all"],
  ["showPivotChartFilter", false, "bool"],
  ["updateLinks", "userSet"],
];
var $m = [
  ["activeTab", 0, "int"],
  ["autoFilterDateGrouping", true, "bool"],
  ["firstSheet", 0, "int"],
  ["minimized", false, "bool"],
  ["showHorizontalScroll", true, "bool"],
  ["showSheetTabs", true, "bool"],
  ["showVerticalScroll", true, "bool"],
  ["tabRatio", 600, "int"],
  ["visibility", "visible"],
];
var Vm = [];
var zm = [
  ["calcCompleted", "true"],
  ["calcMode", "auto"],
  ["calcOnSave", "true"],
  ["concurrentCalc", "true"],
  ["fullCalcOnLoad", "false"],
  ["fullPrecision", "true"],
  ["iterate", "false"],
  ["iterateCount", "100"],
  ["iterateDelta", "0.001"],
  ["refMode", "A1"],
];
function Wm(e, t) {
  for (var n = 0; n != e.length; ++n) {
    var r = e[n];
    for (var i = 0; i != t.length; ++i) {
      var s = t[i];
      if (r[s[0]] == null) {
        r[s[0]] = s[1];
      } else {
        switch (s[2]) {
          case "bool":
            if (typeof r[s[0]] == "string") {
              r[s[0]] = cn(r[s[0]]);
            }
            break;
          case "int":
            if (typeof r[s[0]] == "string") {
              r[s[0]] = parseInt(r[s[0]], 10);
            }
            break;
        }
      }
    }
  }
}
function Km(e, t) {
  for (var n = 0; n != t.length; ++n) {
    var r = t[n];
    if (e[r[0]] == null) {
      e[r[0]] = r[1];
    } else {
      switch (r[2]) {
        case "bool":
          if (typeof e[r[0]] == "string") {
            e[r[0]] = cn(e[r[0]]);
          }
          break;
        case "int":
          if (typeof e[r[0]] == "string") {
            e[r[0]] = parseInt(e[r[0]], 10);
          }
          break;
      }
    }
  }
}
function Hm(e) {
  Km(e.WBProps, Bm);
  Km(e.CalcPr, zm);
  Wm(e.WBView, $m);
  Wm(e.Sheets, Vm);
  Ph.date1904 = cn(e.WBProps.date1904);
}
function Jm(e) {
  if (e.Workbook && e.Workbook.WBProps && cn(e.Workbook.WBProps.date1904)) {
    return "true";
  } else {
    return "false";
  }
}
var Gm = "][*?/\\".split("");
function Xm(e, t) {
  if (e.length > 31) {
    if (t) {
      return false;
    }
    throw new Error("Sheet names cannot exceed 31 chars");
  }
  var n = true;
  Gm.forEach(function (r) {
    if (e.indexOf(r) != -1) {
      if (!t) {
        throw new Error("Sheet name cannot contain : \\ / ? * [ ]");
      }
      n = false;
    }
  });
  return n;
}
function Ym(e, t, n) {
  e.forEach(function (r, i) {
    Xm(r);
    for (var s = 0; s < i; ++s) {
      if (r == e[s]) {
        throw new Error("Duplicate Sheet Name: " + r);
      }
    }
    if (n) {
      var a = (t && t[i] && t[i].CodeName) || r;
      if (a.charCodeAt(0) == 95 && a.length > 22) {
        throw new Error("Bad Code Name: Worksheet" + a);
      }
    }
  });
}
function Qm(e) {
  if (!e || !e.SheetNames || !e.Sheets) {
    throw new Error("Invalid Workbook");
  }
  if (!e.SheetNames.length) {
    throw new Error("Workbook is empty");
  }
  var t = (e.Workbook && e.Workbook.Sheets) || [];
  Ym(e.SheetNames, t, !!e.vbaraw);
  for (var n = 0; n < e.SheetNames.length; ++n) {
    qh(e.Sheets[e.SheetNames[n]], e.SheetNames[n], n);
  }
}
var Zm = /<\w+:workbook/;
function eg(e, t) {
  if (!e) {
    throw new Error("Could not find file");
  }
  var n = {
    AppVersion: {},
    WBProps: {},
    WBView: [],
    Sheets: [],
    CalcPr: {},
    Names: [],
    xmlns: "",
  };
  var r = false;
  var i = "xmlns";
  var s = {};
  var a = 0;
  e.replace(Wt, function (o, l) {
    var c = Jt(o);
    switch (Gt(c[0])) {
      case "<?xml":
        break;
      case "<workbook":
        if (o.match(Zm)) {
          i = "xmlns" + o.match(/<(\w+):/)[1];
        }
        n.xmlns = c[i];
        break;
      case "</workbook>":
        break;
      case "<fileVersion":
        delete c[0];
        n.AppVersion = c;
        break;
      case "<fileVersion/>":
      case "</fileVersion>":
        break;
      case "<fileSharing":
        break;
      case "<fileSharing/>":
        break;
      case "<workbookPr":
      case "<workbookPr/>":
        Bm.forEach(function (e) {
          if (c[e[0]] != null) {
            switch (e[2]) {
              case "bool":
                n.WBProps[e[0]] = cn(c[e[0]]);
                break;
              case "int":
                n.WBProps[e[0]] = parseInt(c[e[0]], 10);
                break;
              default:
                n.WBProps[e[0]] = c[e[0]];
            }
          }
        });
        if (c.codeName) {
          n.WBProps.CodeName = fn(c.codeName);
        }
        break;
      case "</workbookPr>":
        break;
      case "<workbookProtection":
        break;
      case "<workbookProtection/>":
        break;
      case "<bookViews":
      case "<bookViews>":
      case "</bookViews>":
        break;
      case "<workbookView":
      case "<workbookView/>":
        delete c[0];
        n.WBView.push(c);
        break;
      case "</workbookView>":
        break;
      case "<sheets":
      case "<sheets>":
      case "</sheets>":
        break;
      case "<sheet":
        switch (c.state) {
          case "hidden":
            c.Hidden = 1;
            break;
          case "veryHidden":
            c.Hidden = 2;
            break;
          default:
            c.Hidden = 0;
        }
        delete c.state;
        c.name = Qt(fn(c.name));
        delete c[0];
        n.Sheets.push(c);
        break;
      case "</sheet>":
        break;
      case "<functionGroups":
      case "<functionGroups/>":
        break;
      case "<functionGroup":
        break;
      case "<externalReferences":
      case "</externalReferences>":
      case "<externalReferences>":
        break;
      case "<externalReference":
        break;
      case "<definedNames/>":
        break;
      case "<definedNames>":
      case "<definedNames":
        r = true;
        break;
      case "</definedNames>":
        r = false;
        break;
      case "<definedName":
        s = {};
        s.Name = fn(c.name);
        if (c.comment) {
          s.Comment = c.comment;
        }
        if (c.localSheetId) {
          s.Sheet = +c.localSheetId;
        }
        if (cn(c.hidden || "0")) {
          s.Hidden = true;
        }
        a = l + o.length;
        break;
      case "</definedName>":
        s.Ref = Qt(fn(e.slice(a, l)));
        n.Names.push(s);
        break;
      case "<definedName/>":
        break;
      case "<calcPr":
        delete c[0];
        n.CalcPr = c;
        break;
      case "<calcPr/>":
        delete c[0];
        n.CalcPr = c;
        break;
      case "</calcPr>":
        break;
      case "<oleSize":
        break;
      case "<customWorkbookViews>":
      case "</customWorkbookViews>":
      case "<customWorkbookViews":
        break;
      case "<customWorkbookView":
      case "</customWorkbookView>":
        break;
      case "<pivotCaches>":
      case "</pivotCaches>":
      case "<pivotCaches":
        break;
      case "<pivotCache":
        break;
      case "<smartTagPr":
      case "<smartTagPr/>":
        break;
      case "<smartTagTypes":
      case "<smartTagTypes>":
      case "</smartTagTypes>":
        break;
      case "<smartTagType":
        break;
      case "<webPublishing":
      case "<webPublishing/>":
        break;
      case "<fileRecoveryPr":
      case "<fileRecoveryPr/>":
        break;
      case "<webPublishObjects>":
      case "<webPublishObjects":
      case "</webPublishObjects>":
        break;
      case "<webPublishObject":
        break;
      case "<extLst":
      case "<extLst>":
      case "</extLst>":
      case "<extLst/>":
        break;
      case "<ext":
        r = true;
        break;
      case "</ext>":
        r = false;
        break;
      case "<ArchID":
        break;
      case "<AlternateContent":
      case "<AlternateContent>":
        r = true;
        break;
      case "</AlternateContent>":
        r = false;
        break;
      case "<revisionPtr":
        break;
      default:
        if (!r && t.WTF) {
          throw new Error("unrecognized " + c[0] + " in workbook");
        }
    }
    return o;
  });
  if (Dn.indexOf(n.xmlns) === -1) {
    throw new Error("Unknown Namespace: " + n.xmlns);
  }
  Hm(n);
  return n;
}
function tg(e) {
  var t = [Bt];
  t[t.length] = Cn("workbook", null, {
    xmlns: Dn[0],
    "xmlns:r": Pn.r,
  });
  var n = e.Workbook && (e.Workbook.Names || []).length > 0;
  var r = {
    codeName: "ThisWorkbook",
  };
  if (e.Workbook && e.Workbook.WBProps) {
    Bm.forEach(function (t) {
      if (
        e.Workbook.WBProps[t[0]] != null &&
        e.Workbook.WBProps[t[0]] != t[1]
      ) {
        r[t[0]] = e.Workbook.WBProps[t[0]];
      }
    });
    if (e.Workbook.WBProps.CodeName) {
      r.codeName = e.Workbook.WBProps.CodeName;
      delete r.CodeName;
    }
  }
  t[t.length] = Cn("workbookPr", null, r);
  var i = (e.Workbook && e.Workbook.Sheets) || [];
  var s = 0;
  if (i && i[0] && i[0].Hidden) {
    t[t.length] = "<bookViews>";
    s = 0;
    for (; s != e.SheetNames.length; ++s) {
      if (!i[s]) {
        break;
      }
      if (!i[s].Hidden) {
        break;
      }
    }
    if (s == e.SheetNames.length) {
      s = 0;
    }
    t[t.length] =
      '<workbookView firstSheet="' + s + '" activeTab="' + s + '"/>';
    t[t.length] = "</bookViews>";
  }
  t[t.length] = "<sheets>";
  s = 0;
  for (; s != e.SheetNames.length; ++s) {
    var a = {
      name: tn(e.SheetNames[s].slice(0, 31)),
    };
    a.sheetId = "" + (s + 1);
    a["r:id"] = "rId" + (s + 1);
    if (i[s]) {
      switch (i[s].Hidden) {
        case 1:
          a.state = "hidden";
          break;
        case 2:
          a.state = "veryHidden";
          break;
      }
    }
    t[t.length] = Cn("sheet", null, a);
  }
  t[t.length] = "</sheets>";
  if (n) {
    t[t.length] = "<definedNames>";
    if (e.Workbook && e.Workbook.Names) {
      e.Workbook.Names.forEach(function (e) {
        var n = {
          name: e.Name,
        };
        if (e.Comment) {
          n.comment = e.Comment;
        }
        if (e.Sheet != null) {
          n.localSheetId = "" + e.Sheet;
        }
        if (e.Hidden) {
          n.hidden = "1";
        }
        if (e.Ref) {
          t[t.length] = Cn("definedName", tn(e.Ref), n);
        }
      });
    }
    t[t.length] = "</definedNames>";
  }
  if (t.length > 2) {
    t[t.length] = "</workbook>";
    t[1] = t[1].replace("/>", ">");
  }
  return t.join("");
}
function ng(e, t) {
  var n = {};
  n.Hidden = e.read_shift(4);
  n.iTabID = e.read_shift(4);
  n.strRelID = ci(e, t - 8);
  n.name = Kr(e);
  return n;
}
function rg(e, t) {
  t ||= yr(127);
  t.write_shift(4, e.Hidden);
  t.write_shift(4, e.iTabID);
  ui(e.strRelID, t);
  Hr(e.name.slice(0, 31), t);
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function ig(e, t) {
  var n = {};
  var r = e.read_shift(4);
  n.defaultThemeVersion = e.read_shift(4);
  var i = t > 8 ? Kr(e) : "";
  if (i.length > 0) {
    n.CodeName = i;
  }
  n.autoCompressPictures = !!(r & 65536);
  n.backupFile = !!(r & 64);
  n.checkCompatibility = !!(r & 4096);
  n.date1904 = !!(r & 1);
  n.filterPrivacy = !!(r & 8);
  n.hidePivotFieldList = !!(r & 1024);
  n.promptedSolutions = !!(r & 16);
  n.publishItems = !!(r & 2048);
  n.refreshAllConnections = !!(r & 262144);
  n.saveExternalLinkValues = !!(r & 128);
  n.showBorderUnselectedTables = !!(r & 4);
  n.showInkAnnotation = !!(r & 32);
  n.showObjects = ["all", "placeholders", "none"][(r >> 13) & 3];
  n.showPivotChartFilter = !!(r & 32768);
  n.updateLinks = ["userSet", "never", "always"][(r >> 8) & 3];
  return n;
}
function sg(e, t) {
  t ||= yr(72);
  var n = 0;
  if (e && e.filterPrivacy) {
    n |= 8;
  }
  t.write_shift(4, n);
  t.write_shift(4, 0);
  si((e && e.CodeName) || "ThisWorkbook", t);
  return t.slice(0, t.l);
}
function ag(e, t) {
  var n = {};
  e.read_shift(4);
  n.ArchID = e.read_shift(4);
  e.l += t - 8;
  return n;
}
function og(e, t, n) {
  var r = e.l + t;
  e.l += 4;
  e.l += 1;
  var i = e.read_shift(4);
  var s = li(e);
  var a = bh(e, 0, n);
  var o = ai(e);
  e.l = r;
  var l = {
    Name: s,
    Ptg: a,
  };
  if (i < 268435455) {
    l.Sheet = i;
  }
  if (o) {
    l.Comment = o;
  }
  return l;
}
function lg(e, t) {
  var n = {
    AppVersion: {},
    WBProps: {},
    WBView: [],
    Sheets: [],
    CalcPr: {},
    xmlns: "",
  };
  var r = [];
  var i = false;
  t ||= {};
  t.biff = 12;
  var s = [];
  var a = [[]];
  a.SheetNames = [];
  a.XTI = [];
  my[16] = {
    n: "BrtFRTArchID$",
    f: ag,
  };
  _r(
    e,
    function (e, o, l) {
      switch (l) {
        case 156:
          a.SheetNames.push(e.name);
          n.Sheets.push(e);
          break;
        case 153:
          n.WBProps = e;
          break;
        case 39:
          if (e.Sheet != null) {
            t.SID = e.Sheet;
          }
          e.Ref = lh(e.Ptg, null, null, a, t);
          delete t.SID;
          delete e.Ptg;
          s.push(e);
          break;
        case 1036:
          break;
        case 357:
        case 358:
        case 355:
        case 667:
          if (a[0].length) {
            a.push([l, e]);
          } else {
            a[0] = [l, e];
          }
          a[a.length - 1].XTI = [];
          break;
        case 362:
          if (a.length === 0) {
            a[0] = [];
            a[0].XTI = [];
          }
          a[a.length - 1].XTI = a[a.length - 1].XTI.concat(e);
          a.XTI = a.XTI.concat(e);
          break;
        case 361:
          break;
        case 2071:
        case 158:
        case 143:
        case 664:
        case 353:
          break;
        case 3072:
        case 3073:
        case 534:
        case 677:
        case 157:
        case 610:
        case 2050:
        case 155:
        case 548:
        case 676:
        case 128:
        case 665:
        case 2128:
        case 2125:
        case 549:
        case 2053:
        case 596:
        case 2076:
        case 2075:
        case 2082:
        case 397:
        case 154:
        case 1117:
        case 553:
        case 2091:
          break;
        case 35:
          r.push(l);
          i = true;
          break;
        case 36:
          r.pop();
          i = false;
          break;
        case 37:
          r.push(l);
          i = true;
          break;
        case 38:
          r.pop();
          i = false;
          break;
        case 16:
          break;
        default:
          if (o.T);
          else if (
            !i ||
            (t.WTF && r[r.length - 1] != 37 && r[r.length - 1] != 35)
          ) {
            throw new Error("Unexpected record 0x" + l.toString(16));
          }
      }
    },
    t,
  );
  Hm(n);
  n.Names = s;
  n.supbooks = a;
  return n;
}
function cg(e, t) {
  br(e, 143);
  for (var n = 0; n != t.SheetNames.length; ++n) {
    var r =
      (t.Workbook &&
        t.Workbook.Sheets &&
        t.Workbook.Sheets[n] &&
        t.Workbook.Sheets[n].Hidden) ||
      0;
    var i = {
      Hidden: r,
      iTabID: n + 1,
      strRelID: "rId" + (n + 1),
      name: t.SheetNames[n],
    };
    br(e, 156, rg(i));
  }
  br(e, 144);
}
function ug(e, t) {
  t ||= yr(127);
  for (var n = 0; n != 4; ++n) {
    t.write_shift(4, 0);
  }
  Hr("SheetJS", t);
  Hr(r.version, t);
  Hr(r.version, t);
  Hr("7262", t);
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function dg(e, t) {
  t ||= yr(29);
  t.write_shift(-4, 0);
  t.write_shift(-4, 460);
  t.write_shift(4, 28800);
  t.write_shift(4, 17600);
  t.write_shift(4, 500);
  t.write_shift(4, e);
  t.write_shift(4, e);
  var n = 120;
  t.write_shift(1, n);
  if (t.length > t.l) {
    return t.slice(0, t.l);
  } else {
    return t;
  }
}
function pg(e, t) {
  if (t.Workbook && t.Workbook.Sheets) {
    for (var n = t.Workbook.Sheets, r = 0, i = -1, s = -1; r < n.length; ++r) {
      if (!n[r] || (!n[r].Hidden && i == -1)) {
        i = r;
      } else if (n[r].Hidden == 1 && s == -1) {
        s = r;
      }
    }
    if (!(s > i)) {
      br(e, 135);
      br(e, 158, dg(i));
      br(e, 136);
    }
  }
}
function hg(e, t) {
  var n = wr();
  br(n, 131);
  br(n, 128, ug());
  br(n, 153, sg((e.Workbook && e.Workbook.WBProps) || null));
  pg(n, e, t);
  cg(n, e, t);
  br(n, 132);
  return n.end();
}
function fg(e, t, n) {
  if (t.slice(-4) === ".bin") {
    return lg(e, n);
  } else {
    return eg(e, n);
  }
}
function mg(e, t, n, r, i, s, a, o) {
  if (t.slice(-4) === ".bin") {
    return Sm(e, r, n, i, s, a, o);
  } else {
    return Gh(e, r, n, i, s, a, o);
  }
}
function gg(e, t, n, r, i, s, a, o) {
  if (t.slice(-4) === ".bin") {
    return Um(e, r, n, i, s, a, o);
  } else {
    return jm(e, r, n, i, s, a, o);
  }
}
function yg(e, t, n, r, i, s, a, o) {
  if (t.slice(-4) === ".bin") {
    return Cd(e, r, n, i, s, a, o);
  } else {
    return Ed(e, r, n, i, s, a, o);
  }
}
function _g(e, t, n, r, i, s, a, o) {
  if (t.slice(-4) === ".bin") {
    return Sd(e, r, n, i, s, a, o);
  } else {
    return xd(e, r, n, i, s, a, o);
  }
}
function wg(e, t, n, r) {
  if (t.slice(-4) === ".bin") {
    return uu(e, n, r);
  } else {
    return Hc(e, n, r);
  }
}
function bg(e, t, n) {
  return Du(e, n);
}
function vg(e, t, n) {
  if (t.slice(-4) === ".bin") {
    return zl(e, n);
  } else {
    return Ul(e, n);
  }
}
function kg(e, t, n) {
  if (t.slice(-4) === ".bin") {
    return yd(e, n);
  } else {
    return od(e, n);
  }
}
function Sg(e, t, n) {
  if (t.slice(-4) === ".bin") {
    return ed(e, t, n);
  } else {
    return Qu(e, t, n);
  }
}
function xg(e, t, n, r) {
  if (n.slice(-4) === ".bin") {
    return nd(e, t, n, r);
  } else {
    return td(e, t, n, r);
  }
}
function Cg(e, t, n) {
  if (t.slice(-4) === ".bin") {
    return Ju(e, t, n);
  } else {
    return Xu(e, t, n);
  }
}
function Eg(e, t, n) {
  return (t.slice(-4) === ".bin" ? hg : tg)(e, n);
}
function Ig(e, t, n, r, i) {
  return (t.slice(-4) === ".bin" ? Rm : yf)(e, n, r, i);
}
function Tg(e, t, n) {
  return (t.slice(-4) === ".bin" ? vu : Jc)(e, n);
}
function Ag(e, t, n) {
  return (t.slice(-4) === ".bin" ? Hl : $l)(e, n);
}
function Pg(e, t, n) {
  return (t.slice(-4) === ".bin" ? _d : ld)(e, n);
}
function Dg(e) {
  return (e.slice(-4) === ".bin" ? Gu : Yu)();
}
var Mg;
var Og = /([\w:]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g;
var Lg = /([\w:]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function Rg(e, t) {
  var n = e.split(/\s+/);
  var r = [];
  if (!t) {
    r[0] = n[0];
  }
  if (n.length === 1) {
    return r;
  }
  var i;
  var s;
  var a;
  var o;
  var l = e.match(Og);
  if (l) {
    for (o = 0; o != l.length; ++o) {
      i = l[o].match(Lg);
      if ((s = i[1].indexOf(":")) === -1) {
        r[i[1]] = i[2].slice(1, i[2].length - 1);
      } else {
        a =
          i[1].slice(0, 6) === "xmlns:"
            ? "xmlns" + i[1].slice(6)
            : i[1].slice(s + 1);
        r[a] = i[2].slice(1, i[2].length - 1);
      }
    }
  }
  return r;
}
function Ng(e) {
  var t = e.split(/\s+/);
  var n = {};
  if (t.length === 1) {
    return n;
  }
  var r;
  var i;
  var s;
  var a;
  var o = e.match(Og);
  if (o) {
    for (a = 0; a != o.length; ++a) {
      r = o[a].match(Lg);
      if ((i = r[1].indexOf(":")) === -1) {
        n[r[1]] = r[2].slice(1, r[2].length - 1);
      } else {
        s =
          r[1].slice(0, 6) === "xmlns:"
            ? "xmlns" + r[1].slice(6)
            : r[1].slice(i + 1);
        n[s] = r[2].slice(1, r[2].length - 1);
      }
    }
  }
  return n;
}
function qg(e, t) {
  var n = Mg[e] || Qt(e);
  if (n === "General") {
    return de(t);
  } else {
    return Ve(n, t);
  }
}
function jg(e, t, n, r) {
  var i = r;
  switch ((n[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
    case "boolean":
      i = cn(r);
      break;
    case "i2":
    case "int":
      i = parseInt(r, 10);
      break;
    case "r4":
    case "float":
      i = parseFloat(r);
      break;
    case "date":
    case "dateTime.tz":
      i = bt(r);
      break;
    case "i8":
    case "string":
    case "fixed":
    case "uuid":
    case "bin.base64":
      break;
    default:
      throw new Error("bad custprop:" + n[0]);
  }
  e[Qt(t)] = i;
}
function Fg(e, t, n) {
  if (e.t !== "z") {
    if (!n || n.cellText !== false) {
      try {
        if (e.t === "e") {
          e.w = e.w || Ki[e.v];
        } else if (t === "General") {
          if (e.t === "n") {
            if ((e.v | 0) === e.v) {
              e.w = e.v.toString(10);
            } else {
              e.w = ue(e.v);
            }
          } else {
            e.w = de(e.v);
          }
        } else {
          e.w = qg(t || "General", e.v);
        }
      } catch (s) {
        if (n.WTF) {
          throw s;
        }
      }
    }
    try {
      var r = Mg[t] || t || "General";
      if (n.cellNF) {
        e.z = r;
      }
      if (n.cellDates && e.t == "n" && je(r)) {
        var i = te(e.v);
        if (i) {
          e.t = "d";
          e.v = new Date(i.y, i.m - 1, i.d, i.H, i.M, i.S, i.u);
        }
      }
    } catch (s) {
      if (n.WTF) {
        throw s;
      }
    }
  }
}
function Ug(e, t, n) {
  if (n.cellStyles && t.Interior) {
    var r = t.Interior;
    if (r.Pattern) {
      r.patternType = qc[r.Pattern] || r.Pattern;
    }
  }
  e[t.ID] = t;
}
function Bg(e, t, n, r, i, s, a, o, l, c) {
  var u = "General";
  var d = r.StyleID;
  var p = {};
  c = c || {};
  var h = [];
  var f = 0;
  if (d === undefined && o) {
    d = o.StyleID;
  }
  if (d === undefined && a) {
    d = a.StyleID;
  }
  while (s[d] !== undefined) {
    if (s[d].nf) {
      u = s[d].nf;
    }
    if (s[d].Interior) {
      h.push(s[d].Interior);
    }
    if (!s[d].Parent) {
      break;
    }
    d = s[d].Parent;
  }
  switch (n.Type) {
    case "Boolean":
      r.t = "b";
      r.v = cn(e);
      break;
    case "String":
      r.t = "s";
      r.r = on(Qt(e));
      r.v = e.indexOf("<") > -1 ? Qt(t || e).replace(/<.*?>/g, "") : r.r;
      break;
    case "DateTime":
      if (e.slice(-1) != "Z") {
        e += "Z";
      }
      r.v = (bt(e) - new Date(Date.UTC(1899, 11, 30))) / 86400000;
      if (r.v !== r.v) {
        r.v = Qt(e);
      } else if (r.v < 60) {
        r.v = r.v - 1;
      }
      if (!u || u == "General") {
        u = "yyyy-mm-dd";
      }
    case "Number":
      if (r.v === undefined) {
        r.v = +e;
      }
      r.t ||= "n";
      break;
    case "Error":
      r.t = "e";
      r.v = Hi[e];
      if (c.cellText !== false) {
        r.w = e;
      }
      break;
    default:
      if (e == "" && t == "") {
        r.t = "z";
      } else {
        r.t = "s";
        r.v = on(t || e);
      }
      break;
  }
  Fg(r, u, c);
  if (c.cellFormula !== false) {
    if (r.Formula) {
      var m = Qt(r.Formula);
      if (m.charCodeAt(0) == 61) {
        m = m.slice(1);
      }
      r.f = Id(m, i);
      delete r.Formula;
      if (r.ArrayRange == "RC") {
        r.F = Id("RC:RC", i);
      } else if (r.ArrayRange) {
        r.F = Id(r.ArrayRange, i);
        l.push([jr(r.F), r.F]);
      }
    } else {
      for (f = 0; f < l.length; ++f) {
        if (
          i.r >= l[f][0].s.r &&
          i.r <= l[f][0].e.r &&
          i.c >= l[f][0].s.c &&
          i.c <= l[f][0].e.c
        ) {
          r.F = l[f][1];
        }
      }
    }
  }
  if (c.cellStyles) {
    h.forEach(function (e) {
      if (!p.patternType && e.patternType) {
        p.patternType = e.patternType;
      }
    });
    r.s = p;
  }
  if (r.StyleID !== undefined) {
    r.ixfe = r.StyleID;
  }
}
function $g(e) {
  e.t = e.v || "";
  e.t = e.t.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  e.v = e.w = e.ixfe = undefined;
}
function Vg(e, t) {
  var n = t || {};
  Ke();
  var r = g(Tn(e));
  if (n.type == "binary" || n.type == "array" || n.type == "base64") {
    r = typeof m !== "undefined" ? m.utils.decode(65001, p(r)) : fn(r);
  }
  var i;
  var s = r.slice(0, 1024).toLowerCase();
  var a = false;
  s = s.replace(/".*?"/g, "");
  if (
    (s.indexOf(">") & 1023) >
    Math.min(s.indexOf(",") & 1023, s.indexOf(";") & 1023)
  ) {
    var o = kt(n);
    o.type = "string";
    return Il.to_workbook(r, o);
  }
  if (s.indexOf("<?xml") == -1) {
    ["html", "table", "head", "meta", "script", "style", "div"].forEach(
      function (e) {
        if (s.indexOf("<" + e) >= 0) {
          a = true;
        }
      },
    );
  }
  if (a) {
    return Uy(r, n);
  }
  Mg = {
    "General Number": "General",
    "General Date": Y[22],
    "Long Date": "dddd, mmmm dd, yyyy",
    "Medium Date": Y[15],
    "Short Date": Y[14],
    "Long Time": Y[19],
    "Medium Time": Y[18],
    "Short Time": Y[20],
    Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
    Fixed: Y[2],
    Standard: Y[4],
    Percent: Y[10],
    Scientific: Y[11],
    "Yes/No": '"Yes";"Yes";"No";@',
    "True/False": '"True";"True";"False";@',
    "On/Off": '"Yes";"Yes";"No";@',
  };
  var l;
  var c = [];
  if (b != null && n.dense == null) {
    n.dense = b;
  }
  var u;
  var d = {};
  var h = [];
  var f = n.dense ? [] : {};
  var y = "";
  var _ = {};
  var w = {};
  var v = Rg('<Data ss:Type="String">');
  var k = 0;
  var S = 0;
  var x = 0;
  var C = {
    s: {
      r: 2000000,
      c: 2000000,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var E = {};
  var I = {};
  var T = "";
  var A = 0;
  var P = [];
  var D = {};
  var M = {};
  var O = 0;
  var L = [];
  var R = [];
  var N = {};
  var q = [];
  var j = false;
  var F = [];
  var U = [];
  var B = {};
  var $ = 0;
  var V = 0;
  var z = {
    Sheets: [],
    WBProps: {
      date1904: false,
    },
  };
  var W = {};
  An.lastIndex = 0;
  r = r.replace(/<!--([\s\S]*?)-->/gm, "");
  var K = "";
  while ((i = An.exec(r))) {
    switch ((i[3] = (K = i[3]).toLowerCase())) {
      case "data":
        if (K == "data") {
          if (i[1] === "/") {
            if ((l = c.pop())[0] !== i[3]) {
              throw new Error("Bad state: " + l.join("|"));
            }
          } else if (i[0].charAt(i[0].length - 2) !== "/") {
            c.push([i[3], true]);
          }
          break;
        }
        if (c[c.length - 1][1]) {
          break;
        }
        if (i[1] === "/") {
          Bg(
            r.slice(k, i.index),
            T,
            v,
            c[c.length - 1][0] == "comment" ? N : _,
            {
              c: S,
              r: x,
            },
            E,
            q[S],
            w,
            F,
            n,
          );
        } else {
          T = "";
          v = Rg(i[0]);
          k = i.index + i[0].length;
        }
        break;
      case "cell":
        if (i[1] === "/") {
          if (R.length > 0) {
            _.c = R;
          }
          if ((!n.sheetRows || n.sheetRows > x) && _.v !== undefined) {
            if (n.dense) {
              f[x] ||= [];
              f[x][S] = _;
            } else {
              f[Pr(S) + Er(x)] = _;
            }
          }
          if (_.HRef) {
            _.l = {
              Target: Qt(_.HRef),
            };
            if (_.HRefScreenTip) {
              _.l.Tooltip = _.HRefScreenTip;
            }
            delete _.HRef;
            delete _.HRefScreenTip;
          }
          if (_.MergeAcross || _.MergeDown) {
            $ = S + (parseInt(_.MergeAcross, 10) | 0);
            V = x + (parseInt(_.MergeDown, 10) | 0);
            P.push({
              s: {
                c: S,
                r: x,
              },
              e: {
                c: $,
                r: V,
              },
            });
          }
          if (n.sheetStubs) {
            if (_.MergeAcross || _.MergeDown) {
              for (var H = S; H <= $; ++H) {
                for (var J = x; J <= V; ++J) {
                  if (H > S || J > x) {
                    if (n.dense) {
                      f[J] ||= [];
                      f[J][H] = {
                        t: "z",
                      };
                    } else {
                      f[Pr(H) + Er(J)] = {
                        t: "z",
                      };
                    }
                  }
                }
              }
              S = $ + 1;
            } else {
              ++S;
            }
          } else if (_.MergeAcross) {
            S = $ + 1;
          } else {
            ++S;
          }
        } else {
          _ = Ng(i[0]);
          if (_.Index) {
            S = +_.Index - 1;
          }
          if (S < C.s.c) {
            C.s.c = S;
          }
          if (S > C.e.c) {
            C.e.c = S;
          }
          if (i[0].slice(-2) === "/>") {
            ++S;
          }
          R = [];
        }
        break;
      case "row":
        if (i[1] === "/" || i[0].slice(-2) === "/>") {
          if (x < C.s.r) {
            C.s.r = x;
          }
          if (x > C.e.r) {
            C.e.r = x;
          }
          if (i[0].slice(-2) === "/>") {
            w = Rg(i[0]);
            if (w.Index) {
              x = +w.Index - 1;
            }
          }
          S = 0;
          ++x;
        } else {
          w = Rg(i[0]);
          if (w.Index) {
            x = +w.Index - 1;
          }
          B = {};
          if (w.AutoFitHeight == "0" || w.Height) {
            B.hpx = parseInt(w.Height, 10);
            B.hpt = Rc(B.hpx);
            U[x] = B;
          }
          if (w.Hidden == "1") {
            B.hidden = true;
            U[x] = B;
          }
        }
        break;
      case "worksheet":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
          h.push(y);
          if (C.s.r <= C.e.r && C.s.c <= C.e.c) {
            f["!ref"] = qr(C);
            if (n.sheetRows && n.sheetRows <= C.e.r) {
              f["!fullref"] = f["!ref"];
              C.e.r = n.sheetRows - 1;
              f["!ref"] = qr(C);
            }
          }
          if (P.length) {
            f["!merges"] = P;
          }
          if (q.length > 0) {
            f["!cols"] = q;
          }
          if (U.length > 0) {
            f["!rows"] = U;
          }
          d[y] = f;
        } else {
          C = {
            s: {
              r: 2000000,
              c: 2000000,
            },
            e: {
              r: 0,
              c: 0,
            },
          };
          x = S = 0;
          c.push([i[3], false]);
          l = Rg(i[0]);
          y = Qt(l.Name);
          f = n.dense ? [] : {};
          P = [];
          F = [];
          U = [];
          W = {
            name: y,
            Hidden: 0,
          };
          z.Sheets.push(W);
        }
        break;
      case "table":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
        } else {
          if (i[0].slice(-2) == "/>") {
            break;
          }
          c.push([i[3], false]);
          q = [];
          j = false;
        }
        break;
      case "style":
        if (i[1] === "/") {
          Ug(E, I, n);
        } else {
          I = Rg(i[0]);
        }
        break;
      case "numberformat":
        I.nf = Qt(Rg(i[0]).Format || "General");
        if (Mg[I.nf]) {
          I.nf = Mg[I.nf];
        }
        for (var G = 0; G != 392; ++G) {
          if (Y[G] == I.nf) {
            break;
          }
        }
        if (G == 392) {
          for (G = 57; G != 392; ++G) {
            if (Y[G] == null) {
              ze(I.nf, G);
              break;
            }
          }
        }
        break;
      case "column":
        if (c[c.length - 1][0] !== "table") {
          break;
        }
        u = Rg(i[0]);
        if (u.Hidden) {
          u.hidden = true;
          delete u.Hidden;
        }
        if (u.Width) {
          u.wpx = parseInt(u.Width, 10);
        }
        if (!j && u.wpx > 10) {
          j = true;
          Ec = Sc;
          for (var X = 0; X < q.length; ++X) {
            if (q[X]) {
              Mc(q[X]);
            }
          }
        }
        if (j) {
          Mc(u);
        }
        q[u.Index - 1 || q.length] = u;
        for (var Q = 0; Q < +u.Span; ++Q) {
          q[q.length] = kt(u);
        }
        break;
      case "namedrange":
        if (i[1] === "/") {
          break;
        }
        z.Names ||= [];
        var Z = Jt(i[0]);
        var ee = {
          Name: Z.Name,
          Ref: Id(Z.RefersTo.slice(1), {
            r: 0,
            c: 0,
          }),
        };
        if (z.Sheets.length > 0) {
          ee.Sheet = z.Sheets.length - 1;
        }
        z.Names.push(ee);
        break;
      case "namedcell":
        break;
      case "b":
        break;
      case "i":
        break;
      case "u":
        break;
      case "s":
        break;
      case "em":
        break;
      case "h2":
        break;
      case "h3":
        break;
      case "sub":
        break;
      case "sup":
        break;
      case "span":
        break;
      case "alignment":
        break;
      case "borders":
        break;
      case "border":
        break;
      case "font":
        if (i[0].slice(-2) === "/>") {
          break;
        }
        if (i[1] === "/") {
          T += r.slice(A, i.index);
        } else {
          A = i.index + i[0].length;
        }
        break;
      case "interior":
        if (!n.cellStyles) {
          break;
        }
        I.Interior = Rg(i[0]);
        break;
      case "protection":
        break;
      case "author":
      case "title":
      case "description":
      case "created":
      case "keywords":
      case "subject":
      case "category":
      case "company":
      case "lastauthor":
      case "lastsaved":
      case "lastprinted":
      case "version":
      case "revision":
      case "totaltime":
      case "hyperlinkbase":
      case "manager":
      case "contentstatus":
      case "identifier":
      case "language":
      case "appname":
        if (i[0].slice(-2) === "/>") {
          break;
        }
        if (i[1] === "/") {
          Es(D, K, r.slice(O, i.index));
        } else {
          O = i.index + i[0].length;
        }
        break;
      case "paragraphs":
        break;
      case "styles":
      case "workbook":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
        } else {
          c.push([i[3], false]);
        }
        break;
      case "comment":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
          $g(N);
          R.push(N);
        } else {
          c.push([i[3], false]);
          l = Rg(i[0]);
          N = {
            a: l.Author,
          };
        }
        break;
      case "autofilter":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
        } else if (i[0].charAt(i[0].length - 2) !== "/") {
          var te = Rg(i[0]);
          f["!autofilter"] = {
            ref: Id(te.Range).replace(/\$/g, ""),
          };
          c.push([i[3], true]);
        }
        break;
      case "name":
        break;
      case "datavalidation":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
        } else if (i[0].charAt(i[0].length - 2) !== "/") {
          c.push([i[3], true]);
        }
        break;
      case "pixelsperinch":
        break;
      case "componentoptions":
      case "documentproperties":
      case "customdocumentproperties":
      case "officedocumentsettings":
      case "pivottable":
      case "pivotcache":
      case "names":
      case "mapinfo":
      case "pagebreaks":
      case "querytable":
      case "sorting":
      case "schema":
      case "conditionalformatting":
      case "smarttagtype":
      case "smarttags":
      case "excelworkbook":
      case "workbookoptions":
      case "worksheetoptions":
        if (i[1] === "/") {
          if ((l = c.pop())[0] !== i[3]) {
            throw new Error("Bad state: " + l.join("|"));
          }
        } else if (i[0].charAt(i[0].length - 2) !== "/") {
          c.push([i[3], true]);
        }
        break;
      case "null":
        break;
      default:
        if (c.length == 0 && i[3] == "document") {
          return Qy(r, n);
        }
        if (c.length == 0 && i[3] == "uof") {
          return Qy(r, n);
        }
        var ne = true;
        switch (c[c.length - 1][0]) {
          case "officedocumentsettings":
            switch (i[3]) {
              case "allowpng":
                break;
              case "removepersonalinformation":
                break;
              case "downloadcomponents":
                break;
              case "locationofcomponents":
                break;
              case "colors":
                break;
              case "color":
                break;
              case "index":
                break;
              case "rgb":
                break;
              case "targetscreensize":
                break;
              case "readonlyrecommended":
                break;
              default:
                ne = false;
            }
            break;
          case "componentoptions":
            switch (i[3]) {
              case "toolbar":
                break;
              case "hideofficelogo":
                break;
              case "spreadsheetautofit":
                break;
              case "label":
                break;
              case "caption":
                break;
              case "maxheight":
                break;
              case "maxwidth":
                break;
              case "nextsheetnumber":
                break;
              default:
                ne = false;
            }
            break;
          case "excelworkbook":
            switch (i[3]) {
              case "date1904":
                z.WBProps.date1904 = true;
                break;
              case "windowheight":
                break;
              case "windowwidth":
                break;
              case "windowtopx":
                break;
              case "windowtopy":
                break;
              case "tabratio":
                break;
              case "protectstructure":
                break;
              case "protectwindow":
                break;
              case "protectwindows":
                break;
              case "activesheet":
                break;
              case "displayinknotes":
                break;
              case "firstvisiblesheet":
                break;
              case "supbook":
                break;
              case "sheetname":
                break;
              case "sheetindex":
                break;
              case "sheetindexfirst":
                break;
              case "sheetindexlast":
                break;
              case "dll":
                break;
              case "acceptlabelsinformulas":
                break;
              case "donotsavelinkvalues":
                break;
              case "iteration":
                break;
              case "maxiterations":
                break;
              case "maxchange":
                break;
              case "path":
                break;
              case "xct":
                break;
              case "count":
                break;
              case "selectedsheets":
                break;
              case "calculation":
                break;
              case "uncalced":
                break;
              case "startupprompt":
                break;
              case "crn":
                break;
              case "externname":
                break;
              case "formula":
                break;
              case "colfirst":
                break;
              case "collast":
                break;
              case "wantadvise":
                break;
              case "boolean":
                break;
              case "error":
                break;
              case "text":
                break;
              case "ole":
                break;
              case "noautorecover":
                break;
              case "publishobjects":
                break;
              case "donotcalculatebeforesave":
                break;
              case "number":
                break;
              case "refmoder1c1":
                break;
              case "embedsavesmarttags":
                break;
              default:
                ne = false;
            }
            break;
          case "workbookoptions":
            switch (i[3]) {
              case "owcversion":
                break;
              case "height":
                break;
              case "width":
                break;
              default:
                ne = false;
            }
            break;
          case "worksheetoptions":
            switch (i[3]) {
              case "visible":
                if (i[0].slice(-2) === "/>");
                else if (i[1] === "/") {
                  switch (r.slice(O, i.index)) {
                    case "SheetHidden":
                      W.Hidden = 1;
                      break;
                    case "SheetVeryHidden":
                      W.Hidden = 2;
                      break;
                  }
                } else {
                  O = i.index + i[0].length;
                }
                break;
              case "header":
                if (!f["!margins"]) {
                  Lh((f["!margins"] = {}), "xlml");
                }
                if (!isNaN(+Jt(i[0]).Margin)) {
                  f["!margins"].header = +Jt(i[0]).Margin;
                }
                break;
              case "footer":
                if (!f["!margins"]) {
                  Lh((f["!margins"] = {}), "xlml");
                }
                if (!isNaN(+Jt(i[0]).Margin)) {
                  f["!margins"].footer = +Jt(i[0]).Margin;
                }
                break;
              case "pagemargins":
                var re = Jt(i[0]);
                if (!f["!margins"]) {
                  Lh((f["!margins"] = {}), "xlml");
                }
                if (!isNaN(+re.Top)) {
                  f["!margins"].top = +re.Top;
                }
                if (!isNaN(+re.Left)) {
                  f["!margins"].left = +re.Left;
                }
                if (!isNaN(+re.Right)) {
                  f["!margins"].right = +re.Right;
                }
                if (!isNaN(+re.Bottom)) {
                  f["!margins"].bottom = +re.Bottom;
                }
                break;
              case "displayrighttoleft":
                z.Views ||= [];
                z.Views[0] ||= {};
                z.Views[0].RTL = true;
                break;
              case "freezepanes":
                break;
              case "frozennosplit":
                break;
              case "splithorizontal":
              case "splitvertical":
                break;
              case "donotdisplaygridlines":
                break;
              case "activerow":
                break;
              case "activecol":
                break;
              case "toprowbottompane":
                break;
              case "leftcolumnrightpane":
                break;
              case "unsynced":
                break;
              case "print":
                break;
              case "printerrors":
                break;
              case "panes":
                break;
              case "scale":
                break;
              case "pane":
                break;
              case "number":
                break;
              case "layout":
                break;
              case "pagesetup":
                break;
              case "selected":
                break;
              case "protectobjects":
                break;
              case "enableselection":
                break;
              case "protectscenarios":
                break;
              case "validprinterinfo":
                break;
              case "horizontalresolution":
                break;
              case "verticalresolution":
                break;
              case "numberofcopies":
                break;
              case "activepane":
                break;
              case "toprowvisible":
                break;
              case "leftcolumnvisible":
                break;
              case "fittopage":
                break;
              case "rangeselection":
                break;
              case "papersizeindex":
                break;
              case "pagelayoutzoom":
                break;
              case "pagebreakzoom":
                break;
              case "filteron":
                break;
              case "fitwidth":
                break;
              case "fitheight":
                break;
              case "commentslayout":
                break;
              case "zoom":
                break;
              case "lefttoright":
                break;
              case "gridlines":
                break;
              case "allowsort":
                break;
              case "allowfilter":
                break;
              case "allowinsertrows":
                break;
              case "allowdeleterows":
                break;
              case "allowinsertcols":
                break;
              case "allowdeletecols":
                break;
              case "allowinserthyperlinks":
                break;
              case "allowformatcells":
                break;
              case "allowsizecols":
                break;
              case "allowsizerows":
                break;
              case "nosummaryrowsbelowdetail":
                f["!outline"] ||= {};
                f["!outline"].above = true;
                break;
              case "tabcolorindex":
                break;
              case "donotdisplayheadings":
                break;
              case "showpagelayoutzoom":
                break;
              case "nosummarycolumnsrightdetail":
                f["!outline"] ||= {};
                f["!outline"].left = true;
                break;
              case "blackandwhite":
                break;
              case "donotdisplayzeros":
                break;
              case "displaypagebreak":
                break;
              case "rowcolheadings":
                break;
              case "donotdisplayoutline":
                break;
              case "noorientation":
                break;
              case "allowusepivottables":
                break;
              case "zeroheight":
                break;
              case "viewablerange":
                break;
              case "selection":
                break;
              case "protectcontents":
                break;
              default:
                ne = false;
            }
            break;
          case "pivottable":
          case "pivotcache":
            switch (i[3]) {
              case "immediateitemsondrop":
                break;
              case "showpagemultipleitemlabel":
                break;
              case "compactrowindent":
                break;
              case "location":
                break;
              case "pivotfield":
                break;
              case "orientation":
                break;
              case "layoutform":
                break;
              case "layoutsubtotallocation":
                break;
              case "layoutcompactrow":
                break;
              case "position":
                break;
              case "pivotitem":
                break;
              case "datatype":
                break;
              case "datafield":
                break;
              case "sourcename":
                break;
              case "parentfield":
                break;
              case "ptlineitems":
                break;
              case "ptlineitem":
                break;
              case "countofsameitems":
                break;
              case "item":
                break;
              case "itemtype":
                break;
              case "ptsource":
                break;
              case "cacheindex":
                break;
              case "consolidationreference":
                break;
              case "filename":
                break;
              case "reference":
                break;
              case "nocolumngrand":
                break;
              case "norowgrand":
                break;
              case "blanklineafteritems":
                break;
              case "hidden":
                break;
              case "subtotal":
                break;
              case "basefield":
                break;
              case "mapchilditems":
                break;
              case "function":
                break;
              case "refreshonfileopen":
                break;
              case "printsettitles":
                break;
              case "mergelabels":
                break;
              case "defaultversion":
                break;
              case "refreshname":
                break;
              case "refreshdate":
                break;
              case "refreshdatecopy":
                break;
              case "versionlastrefresh":
                break;
              case "versionlastupdate":
                break;
              case "versionupdateablemin":
                break;
              case "versionrefreshablemin":
                break;
              case "calculation":
                break;
              default:
                ne = false;
            }
            break;
          case "pagebreaks":
            switch (i[3]) {
              case "colbreaks":
                break;
              case "colbreak":
                break;
              case "rowbreaks":
                break;
              case "rowbreak":
                break;
              case "colstart":
                break;
              case "colend":
                break;
              case "rowend":
                break;
              default:
                ne = false;
            }
            break;
          case "autofilter":
            switch (i[3]) {
              case "autofiltercolumn":
                break;
              case "autofiltercondition":
                break;
              case "autofilterand":
                break;
              case "autofilteror":
                break;
              default:
                ne = false;
            }
            break;
          case "querytable":
            switch (i[3]) {
              case "id":
                break;
              case "autoformatfont":
                break;
              case "autoformatpattern":
                break;
              case "querysource":
                break;
              case "querytype":
                break;
              case "enableredirections":
                break;
              case "refreshedinxl9":
                break;
              case "urlstring":
                break;
              case "htmltables":
                break;
              case "connection":
                break;
              case "commandtext":
                break;
              case "refreshinfo":
                break;
              case "notitles":
                break;
              case "nextid":
                break;
              case "columninfo":
                break;
              case "overwritecells":
                break;
              case "donotpromptforfile":
                break;
              case "textwizardsettings":
                break;
              case "source":
                break;
              case "number":
                break;
              case "decimal":
                break;
              case "thousandseparator":
                break;
              case "trailingminusnumbers":
                break;
              case "formatsettings":
                break;
              case "fieldtype":
                break;
              case "delimiters":
                break;
              case "tab":
                break;
              case "comma":
                break;
              case "autoformatname":
                break;
              case "versionlastedit":
                break;
              case "versionlastrefresh":
                break;
              default:
                ne = false;
            }
            break;
          case "datavalidation":
            switch (i[3]) {
              case "range":
                break;
              case "type":
                break;
              case "min":
                break;
              case "max":
                break;
              case "sort":
                break;
              case "descending":
                break;
              case "order":
                break;
              case "casesensitive":
                break;
              case "value":
                break;
              case "errorstyle":
                break;
              case "errormessage":
                break;
              case "errortitle":
                break;
              case "inputmessage":
                break;
              case "inputtitle":
                break;
              case "combohide":
                break;
              case "inputhide":
                break;
              case "condition":
                break;
              case "qualifier":
                break;
              case "useblank":
                break;
              case "value1":
                break;
              case "value2":
                break;
              case "format":
                break;
              case "cellrangelist":
                break;
              default:
                ne = false;
            }
            break;
          case "sorting":
          case "conditionalformatting":
            switch (i[3]) {
              case "range":
                break;
              case "type":
                break;
              case "min":
                break;
              case "max":
                break;
              case "sort":
                break;
              case "descending":
                break;
              case "order":
                break;
              case "casesensitive":
                break;
              case "value":
                break;
              case "errorstyle":
                break;
              case "errormessage":
                break;
              case "errortitle":
                break;
              case "cellrangelist":
                break;
              case "inputmessage":
                break;
              case "inputtitle":
                break;
              case "combohide":
                break;
              case "inputhide":
                break;
              case "condition":
                break;
              case "qualifier":
                break;
              case "useblank":
                break;
              case "value1":
                break;
              case "value2":
                break;
              case "format":
                break;
              default:
                ne = false;
            }
            break;
          case "mapinfo":
          case "schema":
          case "data":
            switch (i[3]) {
              case "map":
                break;
              case "entry":
                break;
              case "range":
                break;
              case "xpath":
                break;
              case "field":
                break;
              case "xsdtype":
                break;
              case "filteron":
                break;
              case "aggregate":
                break;
              case "elementtype":
                break;
              case "attributetype":
                break;
              case "schema":
              case "element":
              case "complextype":
              case "datatype":
              case "all":
              case "attribute":
              case "extends":
                break;
              case "row":
                break;
              default:
                ne = false;
            }
            break;
          case "smarttags":
            break;
          default:
            ne = false;
            break;
        }
        if (ne) {
          break;
        }
        if (i[3].match(/!\[CDATA/)) {
          break;
        }
        if (!c[c.length - 1][1]) {
          throw "Unrecognized tag: " + i[3] + "|" + c.join("|");
        }
        if (c[c.length - 1][0] === "customdocumentproperties") {
          if (i[0].slice(-2) === "/>") {
            break;
          }
          if (i[1] === "/") {
            jg(M, K, L, r.slice(O, i.index));
          } else {
            L = i;
            O = i.index + i[0].length;
          }
          break;
        }
        if (n.WTF) {
          throw "Unrecognized tag: " + i[3] + "|" + c.join("|");
        }
    }
  }
  var ie = {};
  if (!n.bookSheets && !n.bookProps) {
    ie.Sheets = d;
  }
  ie.SheetNames = h;
  ie.Workbook = z;
  ie.SSF = kt(Y);
  ie.Props = D;
  ie.Custprops = M;
  return ie;
}
function zg(e, t) {
  j_((t = t || {}));
  switch (t.type || "base64") {
    case "base64":
      return Vg(x(e), t);
    case "binary":
    case "buffer":
    case "file":
      return Vg(e, t);
    case "array":
      return Vg(D(e), t);
  }
}
function Wg(e, t) {
  var n = [];
  if (e.Props) {
    n.push(Is(e.Props, t));
  }
  if (e.Custprops) {
    n.push(Ts(e.Props, e.Custprops, t));
  }
  return n.join("");
}
function Kg() {
  return "";
}
function Hg(e, t) {
  var n = ['<Style ss:ID="Default" ss:Name="Normal"><NumberFormat/></Style>'];
  t.cellXfs.forEach(function (e, t) {
    var r = [];
    r.push(
      Cn("NumberFormat", null, {
        "ss:Format": tn(Y[e.numFmtId]),
      }),
    );
    var i = {
      "ss:ID": "s" + (21 + t),
    };
    n.push(Cn("Style", r.join(""), i));
  });
  return Cn("Styles", n.join(""));
}
function Jg(e) {
  return Cn("NamedRange", null, {
    "ss:Name": e.Name,
    "ss:RefersTo":
      "=" +
      Ad(e.Ref, {
        r: 0,
        c: 0,
      }),
  });
}
function Gg(e) {
  if (!((e || {}).Workbook || {}).Names) {
    return "";
  }
  for (var t = e.Workbook.Names, n = [], r = 0; r < t.length; ++r) {
    var i = t[r];
    if (i.Sheet == null) {
      if (!i.Name.match(/^_xlfn\./)) {
        n.push(Jg(i));
      }
    }
  }
  return Cn("Names", n.join(""));
}
function Xg(e, t, n, r) {
  if (!e) {
    return "";
  }
  if (!((r || {}).Workbook || {}).Names) {
    return "";
  }
  for (var i = r.Workbook.Names, s = [], a = 0; a < i.length; ++a) {
    var o = i[a];
    if (o.Sheet == n) {
      if (!o.Name.match(/^_xlfn\./)) {
        s.push(Jg(o));
      }
    }
  }
  return s.join("");
}
function Yg(e, t, n, r) {
  if (!e) {
    return "";
  }
  var i = [];
  if (e["!margins"]) {
    i.push("<PageSetup>");
    if (e["!margins"].header) {
      i.push(
        Cn("Header", null, {
          "x:Margin": e["!margins"].header,
        }),
      );
    }
    if (e["!margins"].footer) {
      i.push(
        Cn("Footer", null, {
          "x:Margin": e["!margins"].footer,
        }),
      );
    }
    i.push(
      Cn("PageMargins", null, {
        "x:Bottom": e["!margins"].bottom || "0.75",
        "x:Left": e["!margins"].left || "0.7",
        "x:Right": e["!margins"].right || "0.7",
        "x:Top": e["!margins"].top || "0.75",
      }),
    );
    i.push("</PageSetup>");
  }
  if (r && r.Workbook && r.Workbook.Sheets && r.Workbook.Sheets[n]) {
    if (r.Workbook.Sheets[n].Hidden) {
      i.push(
        Cn(
          "Visible",
          r.Workbook.Sheets[n].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden",
          {},
        ),
      );
    } else {
      for (var s = 0; s < n; ++s) {
        if (r.Workbook.Sheets[s] && !r.Workbook.Sheets[s].Hidden) {
          break;
        }
      }
      if (s == n) {
        i.push("<Selected/>");
      }
    }
  }
  if (((((r || {}).Workbook || {}).Views || [])[0] || {}).RTL) {
    i.push("<DisplayRightToLeft/>");
  }
  if (e["!protect"]) {
    i.push(Sn("ProtectContents", "True"));
    if (e["!protect"].objects) {
      i.push(Sn("ProtectObjects", "True"));
    }
    if (e["!protect"].scenarios) {
      i.push(Sn("ProtectScenarios", "True"));
    }
    if (
      e["!protect"].selectLockedCells == null ||
      e["!protect"].selectLockedCells
    ) {
      if (
        e["!protect"].selectUnlockedCells != null &&
        !e["!protect"].selectUnlockedCells
      ) {
        i.push(Sn("EnableSelection", "UnlockedCells"));
      }
    } else {
      i.push(Sn("EnableSelection", "NoSelection"));
    }
    [
      ["formatCells", "AllowFormatCells"],
      ["formatColumns", "AllowSizeCols"],
      ["formatRows", "AllowSizeRows"],
      ["insertColumns", "AllowInsertCols"],
      ["insertRows", "AllowInsertRows"],
      ["insertHyperlinks", "AllowInsertHyperlinks"],
      ["deleteColumns", "AllowDeleteCols"],
      ["deleteRows", "AllowDeleteRows"],
      ["sort", "AllowSort"],
      ["autoFilter", "AllowFilter"],
      ["pivotTables", "AllowUsePivotTables"],
    ].forEach(function (t) {
      if (e["!protect"][t[0]]) {
        i.push("<" + t[1] + "/>");
      }
    });
  }
  if (i.length == 0) {
    return "";
  } else {
    return Cn("WorksheetOptions", i.join(""), {
      xmlns: Mn.x,
    });
  }
}
function Qg(e) {
  return e
    .map(function (e) {
      var t = ln(e.t || "");
      var n = Cn("ss:Data", t, {
        xmlns: "http://www.w3.org/TR/REC-html40",
      });
      return Cn("Comment", n, {
        "ss:Author": e.a,
      });
    })
    .join("");
}
function Zg(e, t, n, r, i, s, a) {
  if (!e || (e.v == undefined && e.f == undefined)) {
    return "";
  }
  var o = {};
  if (e.f) {
    o["ss:Formula"] = "=" + tn(Ad(e.f, a));
  }
  if (e.F && e.F.slice(0, t.length) == t) {
    var l = Lr(e.F.slice(t.length + 1));
    o["ss:ArrayRange"] =
      "RC:R" +
      (l.r == a.r ? "" : "[" + (l.r - a.r) + "]") +
      "C" +
      (l.c == a.c ? "" : "[" + (l.c - a.c) + "]");
  }
  if (e.l && e.l.Target) {
    o["ss:HRef"] = tn(e.l.Target);
    if (e.l.Tooltip) {
      o["x:HRefScreenTip"] = tn(e.l.Tooltip);
    }
  }
  if (n["!merges"]) {
    for (var c = n["!merges"], u = 0; u != c.length; ++u) {
      if (c[u].s.c == a.c && c[u].s.r == a.r) {
        if (c[u].e.c > c[u].s.c) {
          o["ss:MergeAcross"] = c[u].e.c - c[u].s.c;
        }
        if (c[u].e.r > c[u].s.r) {
          o["ss:MergeDown"] = c[u].e.r - c[u].s.r;
        }
      }
    }
  }
  var d = "";
  var p = "";
  switch (e.t) {
    case "z":
      if (!r.sheetStubs) {
        return "";
      }
      break;
    case "n":
      d = "Number";
      p = String(e.v);
      break;
    case "b":
      d = "Boolean";
      p = e.v ? "1" : "0";
      break;
    case "e":
      d = "Error";
      p = Ki[e.v];
      break;
    case "d":
      d = "DateTime";
      p = new Date(e.v).toISOString();
      if (e.z == null) {
        e.z = e.z || Y[14];
      }
      break;
    case "s":
      d = "String";
      p = an(e.v || "");
      break;
  }
  var h = Rh(r.cellXfs, e, r);
  o["ss:StyleID"] = "s" + (21 + h);
  o["ss:Index"] = a.c + 1;
  var f = e.v != null ? p : "";
  var m = e.t == "z" ? "" : '<Data ss:Type="' + d + '">' + f + "</Data>";
  if ((e.c || []).length > 0) {
    m += Qg(e.c);
  }
  return Cn("Cell", m, o);
}
function ey(e, t) {
  var n = '<Row ss:Index="' + (e + 1) + '"';
  if (t) {
    if (t.hpt && !t.hpx) {
      t.hpx = Nc(t.hpt);
    }
    if (t.hpx) {
      n += ' ss:AutoFitHeight="0" ss:Height="' + t.hpx + '"';
    }
    if (t.hidden) {
      n += ' ss:Hidden="1"';
    }
  }
  return n + ">";
}
function ty(e, t, n, r) {
  if (!e["!ref"]) {
    return "";
  }
  var i = jr(e["!ref"]);
  var s = e["!merges"] || [];
  var a = 0;
  var o = [];
  if (e["!cols"]) {
    e["!cols"].forEach(function (e, t) {
      Mc(e);
      var n = !!e.width;
      var r = Oh(t, e);
      var i = {
        "ss:Index": t + 1,
      };
      if (n) {
        i["ss:Width"] = Ic(r.width);
      }
      if (e.hidden) {
        i["ss:Hidden"] = "1";
      }
      o.push(Cn("Column", null, i));
    });
  }
  var l = Array.isArray(e);
  for (var c = i.s.r; c <= i.e.r; ++c) {
    var u = [ey(c, (e["!rows"] || [])[c])];
    for (var d = i.s.c; d <= i.e.c; ++d) {
      var p = false;
      for (a = 0; a != s.length; ++a) {
        if (
          !(s[a].s.c > d) &&
          !(s[a].s.r > c) &&
          !(s[a].e.c < d) &&
          !(s[a].e.r < c)
        ) {
          if (s[a].s.c != d || s[a].s.r != c) {
            p = true;
          }
          break;
        }
      }
      if (!p) {
        var h = {
          r: c,
          c: d,
        };
        var f = Rr(h);
        var m = l ? (e[c] || [])[d] : e[f];
        u.push(Zg(m, f, e, t, n, r, h));
      }
    }
    u.push("</Row>");
    if (u.length > 2) {
      o.push(u.join(""));
    }
  }
  return o.join("");
}
function ny(e, t, n) {
  var r = [];
  var i = n.SheetNames[e];
  var s = n.Sheets[i];
  var a = s ? Xg(s, t, e, n) : "";
  if (a.length > 0) {
    r.push("<Names>" + a + "</Names>");
  }
  a = s ? ty(s, t, e, n) : "";
  if (a.length > 0) {
    r.push("<Table>" + a + "</Table>");
  }
  r.push(Yg(s, t, e, n));
  return r.join("");
}
function ry(e, t) {
  t ||= {};
  e.SSF ||= kt(Y);
  if (e.SSF) {
    Ke();
    We(e.SSF);
    t.revssf = lt(e.SSF);
    t.revssf[e.SSF[65535]] = 0;
    t.ssf = e.SSF;
    t.cellXfs = [];
    Rh(
      t.cellXfs,
      {},
      {
        revssf: {
          General: 0,
        },
      },
    );
  }
  var n = [];
  n.push(Wg(e, t));
  n.push(Kg(e, t));
  n.push("");
  n.push("");
  for (var r = 0; r < e.SheetNames.length; ++r) {
    n.push(
      Cn("Worksheet", ny(r, t, e), {
        "ss:Name": tn(e.SheetNames[r]),
      }),
    );
  }
  n[2] = Hg(e, t);
  n[3] = Gg(e, t);
  return (
    Bt +
    Cn("Workbook", n.join(""), {
      xmlns: Mn.ss,
      "xmlns:o": Mn.o,
      "xmlns:x": Mn.x,
      "xmlns:ss": Mn.ss,
      "xmlns:dt": Mn.dt,
      "xmlns:html": Mn.html,
    })
  );
}
function iy(e) {
  var t = {};
  var n = e.content;
  n.l = 28;
  t.AnsiUserType = n.read_shift(0, "lpstr-ansi");
  t.AnsiClipboardFormat = xi(n);
  if (n.length - n.l <= 4) {
    return t;
  }
  var r = n.read_shift(4);
  if (r == 0 || r > 40) {
    return t;
  } else {
    n.l -= 4;
    t.Reserved1 = n.read_shift(0, "lpstr-ansi");
    if (n.length - n.l <= 4) {
      return t;
    } else {
      r = n.read_shift(4);
      if (r !== 1907505652) {
        return t;
      } else {
        t.UnicodeClipboardFormat = Ci(n);
        r = n.read_shift(4);
        if (r == 0 || r > 40) {
          return t;
        } else {
          n.l -= 4;
          t.Reserved2 = n.read_shift(0, "lpwstr");
          return;
        }
      }
    }
  }
}
var sy = [60, 1084, 2066, 2165, 2175];
function ay(e, t, n, r, i) {
  var s = r;
  var a = [];
  var o = n.slice(n.l, n.l + s);
  if (i && i.enc && i.enc.insitu && o.length > 0) {
    switch (e) {
      case 9:
      case 521:
      case 1033:
      case 2057:
      case 47:
      case 405:
      case 225:
      case 406:
      case 312:
      case 404:
      case 10:
        break;
      case 133:
        break;
      default:
        i.enc.insitu(o);
    }
  }
  a.push(o);
  n.l += s;
  var l = ir(n, n.l);
  var c = gy[l];
  var u = 0;
  while (c != null && sy.indexOf(l) > -1) {
    s = ir(n, n.l + 2);
    u = n.l + 4;
    if (l == 2066) {
      u += 4;
    } else if (l == 2165 || l == 2175) {
      u += 12;
    }
    o = n.slice(u, n.l + 4 + s);
    a.push(o);
    n.l += 4 + s;
    c = gy[(l = ir(n, n.l))];
  }
  var d = L(a);
  mr(d, 0);
  var p = 0;
  d.lens = [];
  for (var h = 0; h < a.length; ++h) {
    d.lens.push(p);
    p += a[h].length;
  }
  if (d.length < r) {
    throw (
      "XLS Record 0x" + e.toString(16) + " Truncated: " + d.length + " < " + r
    );
  }
  return t.f(d, d.length, i);
}
function oy(e, t, n) {
  if (e.t !== "z" && e.XF) {
    var r = 0;
    try {
      r = e.z || e.XF.numFmtId || 0;
      if (t.cellNF) {
        e.z = Y[r];
      }
    } catch (s) {
      if (t.WTF) {
        throw s;
      }
    }
    if (!t || t.cellText !== false) {
      try {
        if (e.t === "e") {
          e.w = e.w || Ki[e.v];
        } else if (r === 0 || r == "General") {
          if (e.t === "n") {
            if ((e.v | 0) === e.v) {
              e.w = e.v.toString(10);
            } else {
              e.w = ue(e.v);
            }
          } else {
            e.w = de(e.v);
          }
        } else {
          e.w = Ve(r, e.v, {
            date1904: !!n,
            dateNF: t && t.dateNF,
          });
        }
      } catch (s) {
        if (t.WTF) {
          throw s;
        }
      }
    }
    if (t.cellDates && r && e.t == "n" && je(Y[r] || String(r))) {
      var i = te(e.v);
      if (i) {
        e.t = "d";
        e.v = new Date(i.y, i.m - 1, i.d, i.H, i.M, i.S, i.u);
      }
    }
  }
}
function ly(e, t, n) {
  return {
    v: e,
    ixfe: t,
    t: n,
  };
}
function cy(e, t) {
  var n = {
    opts: {},
  };
  var r = {};
  if (b != null && t.dense == null) {
    t.dense = b;
  }
  var i;
  var s;
  var a;
  var o;
  var l;
  var c;
  var d;
  var p;
  var h = t.dense ? [] : {};
  var f = {};
  var m = {};
  var g = null;
  var y = [];
  var _ = "";
  var w = {};
  var v = "";
  var k = {};
  var S = [];
  var x = [];
  var C = [];
  var E = {
    Sheets: [],
    WBProps: {
      date1904: false,
    },
    Views: [{}],
  };
  var I = {};
  function T(e) {
    if (e < 8) {
      return Wi[e];
    } else {
      return (e < 64 && C[e - 8]) || Wi[e];
    }
  }
  function A(e, t, n) {
    var r;
    var i = t.XF.data;
    if (i && i.patternType && n && n.cellStyles) {
      t.s = {};
      t.s.patternType = i.patternType;
      if ((r = wc(T(i.icvFore)))) {
        t.s.fgColor = {
          rgb: r,
        };
      }
      if ((r = wc(T(i.icvBack)))) {
        t.s.bgColor = {
          rgb: r,
        };
      }
    }
  }
  function P(e, t, n) {
    if (!(U > 1) && (!n.sheetRows || !(e.r >= n.sheetRows))) {
      if (n.cellStyles && t.XF && t.XF.data) {
        A(e, t, n);
      }
      delete t.ixfe;
      delete t.XF;
      i = e;
      v = Rr(e);
      if (!m || !m.s || !m.e) {
        m = {
          s: {
            r: 0,
            c: 0,
          },
          e: {
            r: 0,
            c: 0,
          },
        };
      }
      if (e.r < m.s.r) {
        m.s.r = e.r;
      }
      if (e.c < m.s.c) {
        m.s.c = e.c;
      }
      if (e.r + 1 > m.e.r) {
        m.e.r = e.r + 1;
      }
      if (e.c + 1 > m.e.c) {
        m.e.c = e.c + 1;
      }
      if (n.cellFormula && t.f) {
        for (var r = 0; r < S.length; ++r) {
          if (
            !(S[r][0].s.c > e.c) &&
            !(S[r][0].s.r > e.r) &&
            !(S[r][0].e.c < e.c) &&
            !(S[r][0].e.r < e.r)
          ) {
            t.F = qr(S[r][0]);
            if (S[r][0].s.c != e.c || S[r][0].s.r != e.r) {
              delete t.f;
            }
            t.f &&= "" + lh(S[r][1], m, e, q, D);
            break;
          }
        }
      }
      if (n.dense) {
        h[e.r] ||= [];
        h[e.r][e.c] = t;
      } else {
        h[v] = t;
      }
    }
  }
  var D = {
    enc: false,
    sbcch: 0,
    snames: [],
    sharedf: k,
    arrayf: S,
    rrtabid: [],
    lastuser: "",
    biff: 8,
    codepage: 0,
    winlocked: 0,
    cellStyles: !!t && !!t.cellStyles,
    WTF: !!t && !!t.wtf,
  };
  if (t.password) {
    D.password = t.password;
  }
  var M = [];
  var O = [];
  var L = [];
  var R = [];
  var N = false;
  var q = [];
  q.SheetNames = D.snames;
  q.sharedf = D.sharedf;
  q.arrayf = D.arrayf;
  q.names = [];
  q.XTI = [];
  var j;
  var F = 0;
  var U = 0;
  var B = 0;
  var $ = [];
  var V = [];
  D.codepage = 1200;
  u(1200);
  var z = false;
  while (e.l < e.length - 1) {
    var W = e.l;
    var K = e.read_shift(2);
    if (K === 0 && F === 10) {
      break;
    }
    var H = e.l === e.length ? 0 : e.read_shift(2);
    var J = gy[K];
    if (J && J.f) {
      if (t.bookSheets && F === 133 && K !== 133) {
        break;
      }
      F = K;
      if (J.r === 2 || J.r == 12) {
        var G = e.read_shift(2);
        H -= 2;
        if (!D.enc && G !== K && (((G & 255) << 8) | (G >> 8)) !== K) {
          throw new Error("rt mismatch: " + G + "!=" + K);
        }
        if (J.r == 12) {
          e.l += 10;
          H -= 10;
        }
      }
      var X = {};
      X = K === 10 ? J.f(e, H, D) : ay(K, J, e, H, D);
      if (U == 0 && [9, 521, 1033, 2057].indexOf(F) === -1) {
        continue;
      }
      switch (K) {
        case 34:
          n.opts.Date1904 = E.WBProps.date1904 = X;
          break;
        case 134:
          n.opts.WriteProtect = true;
          break;
        case 47:
          if (!D.enc) {
            e.l = 0;
          }
          D.enc = X;
          if (!t.password) {
            throw new Error("File is password-protected");
          }
          if (X.valid == null) {
            throw new Error("Encryption scheme unsupported");
          }
          if (!X.valid) {
            throw new Error("Password is incorrect");
          }
          break;
        case 92:
          D.lastuser = X;
          break;
        case 66:
          var Q = Number(X);
          switch (Q) {
            case 21010:
              Q = 1200;
              break;
            case 32768:
              Q = 10000;
              break;
            case 32769:
              Q = 1252;
              break;
          }
          u((D.codepage = Q));
          z = true;
          break;
        case 317:
          D.rrtabid = X;
          break;
        case 25:
          D.winlocked = X;
          break;
        case 439:
          n.opts.RefreshAll = X;
          break;
        case 12:
          n.opts.CalcCount = X;
          break;
        case 16:
          n.opts.CalcDelta = X;
          break;
        case 17:
          n.opts.CalcIter = X;
          break;
        case 13:
          n.opts.CalcMode = X;
          break;
        case 14:
          n.opts.CalcPrecision = X;
          break;
        case 95:
          n.opts.CalcSaveRecalc = X;
          break;
        case 15:
          D.CalcRefMode = X;
          break;
        case 2211:
          n.opts.FullCalc = X;
          break;
        case 129:
          if (X.fDialog) {
            h["!type"] = "dialog";
          }
          if (!X.fBelow) {
            (h["!outline"] ||= {}).above = true;
          }
          if (!X.fRight) {
            (h["!outline"] ||= {}).left = true;
          }
          break;
        case 224:
          x.push(X);
          break;
        case 430:
          q.push([X]);
          q[q.length - 1].XTI = [];
          break;
        case 35:
        case 547:
          q[q.length - 1].push(X);
          break;
        case 24:
        case 536:
          j = {
            Name: X.Name,
            Ref: lh(X.rgce, m, null, q, D),
          };
          if (X.itab > 0) {
            j.Sheet = X.itab - 1;
          }
          q.names.push(j);
          if (!q[0]) {
            q[0] = [];
            q[0].XTI = [];
          }
          q[q.length - 1].push(X);
          if (
            X.Name == "_xlnm._FilterDatabase" &&
            X.itab > 0 &&
            X.rgce &&
            X.rgce[0] &&
            X.rgce[0][0] &&
            X.rgce[0][0][0] == "PtgArea3d"
          ) {
            V[X.itab - 1] = {
              ref: qr(X.rgce[0][0][1][2]),
            };
          }
          break;
        case 22:
          D.ExternCount = X;
          break;
        case 23:
          if (q.length == 0) {
            q[0] = [];
            q[0].XTI = [];
          }
          q[q.length - 1].XTI = q[q.length - 1].XTI.concat(X);
          q.XTI = q.XTI.concat(X);
          break;
        case 2196:
          if (D.biff < 8) {
            break;
          }
          if (j != null) {
            j.Comment = X[1];
          }
          break;
        case 18:
          h["!protect"] = X;
          break;
        case 19:
          if (X !== 0 && D.WTF) {
            console.error("Password verifier: " + X);
          }
          break;
        case 133:
          f[X.pos] = X;
          D.snames.push(X.name);
          break;
        case 10:
          if (--U) {
            break;
          }
          if (m.e) {
            if (m.e.r > 0 && m.e.c > 0) {
              m.e.r--;
              m.e.c--;
              h["!ref"] = qr(m);
              if (t.sheetRows && t.sheetRows <= m.e.r) {
                var Z = m.e.r;
                m.e.r = t.sheetRows - 1;
                h["!fullref"] = h["!ref"];
                h["!ref"] = qr(m);
                m.e.r = Z;
              }
              m.e.r++;
              m.e.c++;
            }
            if (M.length > 0) {
              h["!merges"] = M;
            }
            if (O.length > 0) {
              h["!objects"] = O;
            }
            if (L.length > 0) {
              h["!cols"] = L;
            }
            if (R.length > 0) {
              h["!rows"] = R;
            }
            E.Sheets.push(I);
          }
          if (_ === "") {
            w = h;
          } else {
            r[_] = h;
          }
          h = t.dense ? [] : {};
          break;
        case 9:
        case 521:
        case 1033:
        case 2057:
          if (D.biff === 8) {
            D.biff =
              {
                9: 2,
                521: 3,
                1033: 4,
              }[K] ||
              {
                512: 2,
                768: 3,
                1024: 4,
                1280: 5,
                1536: 8,
                2: 2,
                7: 2,
              }[X.BIFFVer] ||
              8;
          }
          D.biffguess = X.BIFFVer == 0;
          if (X.BIFFVer == 0 && X.dt == 4096) {
            D.biff = 5;
            z = true;
            u((D.codepage = 28591));
          }
          if (D.biff == 8 && X.BIFFVer == 0 && X.dt == 16) {
            D.biff = 2;
          }
          if (U++) {
            break;
          }
          h = t.dense ? [] : {};
          if (D.biff < 8 && !z) {
            z = true;
            u((D.codepage = t.codepage || 1252));
          }
          if (D.biff < 5 || (X.BIFFVer == 0 && X.dt == 4096)) {
            if (_ === "") {
              _ = "Sheet1";
            }
            m = {
              s: {
                r: 0,
                c: 0,
              },
              e: {
                r: 0,
                c: 0,
              },
            };
            var ee = {
              pos: e.l - H,
              name: _,
            };
            f[ee.pos] = ee;
            D.snames.push(_);
          } else {
            _ = (
              f[W] || {
                name: "",
              }
            ).name;
          }
          if (X.dt == 32) {
            h["!type"] = "chart";
          }
          if (X.dt == 64) {
            h["!type"] = "macro";
          }
          M = [];
          O = [];
          D.arrayf = S = [];
          L = [];
          R = [];
          N = false;
          I = {
            Hidden: (
              f[W] || {
                hs: 0,
              }
            ).hs,
            name: _,
          };
          break;
        case 515:
        case 3:
        case 2:
          if (
            h["!type"] == "chart" &&
            (t.dense
              ? (h[X.r] || [])[X.c]
              : h[
                  Rr({
                    c: X.c,
                    r: X.r,
                  })
                ])
          ) {
            ++X.c;
          }
          c = {
            ixfe: X.ixfe,
            XF: x[X.ixfe] || {},
            v: X.val,
            t: "n",
          };
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(
            {
              c: X.c,
              r: X.r,
            },
            c,
            t,
          );
          break;
        case 5:
        case 517:
          c = {
            ixfe: X.ixfe,
            XF: x[X.ixfe],
            v: X.val,
            t: X.t,
          };
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(
            {
              c: X.c,
              r: X.r,
            },
            c,
            t,
          );
          break;
        case 638:
          c = {
            ixfe: X.ixfe,
            XF: x[X.ixfe],
            v: X.rknum,
            t: "n",
          };
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(
            {
              c: X.c,
              r: X.r,
            },
            c,
            t,
          );
          break;
        case 189:
          for (var te = X.c; te <= X.C; ++te) {
            var ne = X.rkrec[te - X.c][0];
            c = {
              ixfe: ne,
              XF: x[ne],
              v: X.rkrec[te - X.c][1],
              t: "n",
            };
            if (B > 0) {
              c.z = $[(c.ixfe >> 8) & 63];
            }
            oy(c, t, n.opts.Date1904);
            P(
              {
                c: te,
                r: X.r,
              },
              c,
              t,
            );
          }
          break;
        case 6:
        case 518:
        case 1030:
          if (X.val == "String") {
            g = X;
            break;
          }
          c = ly(X.val, X.cell.ixfe, X.tt);
          c.XF = x[c.ixfe];
          if (t.cellFormula) {
            var re = X.formula;
            if (re && re[0] && re[0][0] && re[0][0][0] == "PtgExp") {
              var ie = re[0][0][1][0];
              var se = re[0][0][1][1];
              var ae = Rr({
                r: ie,
                c: se,
              });
              if (k[ae]) {
                c.f = "" + lh(X.formula, m, X.cell, q, D);
              } else {
                c.F = ((t.dense ? (h[ie] || [])[se] : h[ae]) || {}).F;
              }
            } else {
              c.f = "" + lh(X.formula, m, X.cell, q, D);
            }
          }
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(X.cell, c, t);
          g = X;
          break;
        case 7:
        case 519:
          if (!g) {
            throw new Error("String record expects Formula");
          }
          g.val = X;
          c = ly(X, g.cell.ixfe, "s");
          c.XF = x[c.ixfe];
          if (t.cellFormula) {
            c.f = "" + lh(g.formula, m, g.cell, q, D);
          }
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(g.cell, c, t);
          g = null;
          break;
        case 33:
        case 545:
          S.push(X);
          var oe = Rr(X[0].s);
          s = t.dense ? (h[X[0].s.r] || [])[X[0].s.c] : h[oe];
          if (t.cellFormula && s) {
            if (!g) {
              break;
            }
            if (!oe || !s) {
              break;
            }
            s.f = "" + lh(X[1], m, X[0], q, D);
            s.F = qr(X[0]);
          }
          break;
        case 1212:
          if (!t.cellFormula) {
            break;
          }
          if (v) {
            if (!g) {
              break;
            }
            k[Rr(g.cell)] = X[0];
            s = t.dense ? (h[g.cell.r] || [])[g.cell.c] : h[Rr(g.cell)];
            (s || {}).f = "" + lh(X[0], m, i, q, D);
          }
          break;
        case 253:
          c = ly(y[X.isst].t, X.ixfe, "s");
          if (y[X.isst].h) {
            c.h = y[X.isst].h;
          }
          c.XF = x[c.ixfe];
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(
            {
              c: X.c,
              r: X.r,
            },
            c,
            t,
          );
          break;
        case 513:
          if (t.sheetStubs) {
            c = {
              ixfe: X.ixfe,
              XF: x[X.ixfe],
              t: "z",
            };
            if (B > 0) {
              c.z = $[(c.ixfe >> 8) & 63];
            }
            oy(c, t, n.opts.Date1904);
            P(
              {
                c: X.c,
                r: X.r,
              },
              c,
              t,
            );
          }
          break;
        case 190:
          if (t.sheetStubs) {
            for (var le = X.c; le <= X.C; ++le) {
              var ce = X.ixfe[le - X.c];
              c = {
                ixfe: ce,
                XF: x[ce],
                t: "z",
              };
              if (B > 0) {
                c.z = $[(c.ixfe >> 8) & 63];
              }
              oy(c, t, n.opts.Date1904);
              P(
                {
                  c: le,
                  r: X.r,
                },
                c,
                t,
              );
            }
          }
          break;
        case 214:
        case 516:
        case 4:
          c = ly(X.val, X.ixfe, "s");
          c.XF = x[c.ixfe];
          if (B > 0) {
            c.z = $[(c.ixfe >> 8) & 63];
          }
          oy(c, t, n.opts.Date1904);
          P(
            {
              c: X.c,
              r: X.r,
            },
            c,
            t,
          );
          break;
        case 0:
        case 512:
          if (U === 1) {
            m = X;
          }
          break;
        case 252:
          y = X;
          break;
        case 1054:
          if (D.biff == 4) {
            $[B++] = X[1];
            for (var ue = 0; ue < B + 163; ++ue) {
              if (Y[ue] == X[1]) {
                break;
              }
            }
            if (ue >= 163) {
              ze(X[1], B + 163);
            }
          } else {
            ze(X[1], X[0]);
          }
          break;
        case 30:
          $[B++] = X;
          for (var de = 0; de < B + 163; ++de) {
            if (Y[de] == X) {
              break;
            }
          }
          if (de >= 163) {
            ze(X, B + 163);
          }
          break;
        case 229:
          M = M.concat(X);
          break;
        case 93:
          O[X.cmo[0]] = D.lastobj = X;
          break;
        case 438:
          D.lastobj.TxO = X;
          break;
        case 127:
          D.lastobj.ImData = X;
          break;
        case 440:
          for (l = X[0].s.r; l <= X[0].e.r; ++l) {
            for (o = X[0].s.c; o <= X[0].e.c; ++o) {
              s = t.dense
                ? (h[l] || [])[o]
                : h[
                    Rr({
                      c: o,
                      r: l,
                    })
                  ];
              if (s) {
                s.l = X[1];
              }
            }
          }
          break;
        case 2048:
          for (l = X[0].s.r; l <= X[0].e.r; ++l) {
            for (o = X[0].s.c; o <= X[0].e.c; ++o) {
              s = t.dense
                ? (h[l] || [])[o]
                : h[
                    Rr({
                      c: o,
                      r: l,
                    })
                  ];
              if (s && s.l) {
                s.l.Tooltip = X[1];
              }
            }
          }
          break;
        case 28:
          if (D.biff <= 5 && D.biff >= 2) {
            break;
          }
          s = t.dense ? (h[X[0].r] || [])[X[0].c] : h[Rr(X[0])];
          var pe = O[X[2]];
          if (!s) {
            if (t.dense) {
              h[X[0].r] ||= [];
              s = h[X[0].r][X[0].c] = {
                t: "z",
              };
            } else {
              s = h[Rr(X[0])] = {
                t: "z",
              };
            }
            m.e.r = Math.max(m.e.r, X[0].r);
            m.s.r = Math.min(m.s.r, X[0].r);
            m.e.c = Math.max(m.e.c, X[0].c);
            m.s.c = Math.min(m.s.c, X[0].c);
          }
          s.c ||= [];
          a = {
            a: X[1],
            t: pe.TxO.t,
          };
          s.c.push(a);
          break;
        case 2173:
          Uu(x[X.ixfe], X.ext);
          break;
        case 125:
          if (!D.cellStyles) {
            break;
          }
          while (X.e >= X.s) {
            L[X.e--] = {
              width: X.w / 256,
              level: X.level || 0,
              hidden: !!(X.flags & 1),
            };
            if (!N) {
              N = true;
              Dc(X.w / 256);
            }
            Mc(L[X.e + 1]);
          }
          break;
        case 520:
          var he = {};
          if (X.level != null) {
            R[X.r] = he;
            he.level = X.level;
          }
          if (X.hidden) {
            R[X.r] = he;
            he.hidden = true;
          }
          if (X.hpt) {
            R[X.r] = he;
            he.hpt = X.hpt;
            he.hpx = Nc(X.hpt);
          }
          break;
        case 38:
        case 39:
        case 40:
        case 41:
          if (!h["!margins"]) {
            Lh((h["!margins"] = {}));
          }
          h["!margins"][
            {
              38: "left",
              39: "right",
              40: "top",
              41: "bottom",
            }[K]
          ] = X;
          break;
        case 161:
          if (!h["!margins"]) {
            Lh((h["!margins"] = {}));
          }
          h["!margins"].header = X.header;
          h["!margins"].footer = X.footer;
          break;
        case 574:
          if (X.RTL) {
            E.Views[0].RTL = true;
          }
          break;
        case 146:
          C = X;
          break;
        case 2198:
          p = X;
          break;
        case 140:
          d = X;
          break;
        case 442:
          if (_) {
            I.CodeName = X || I.name;
          } else {
            E.WBProps.CodeName = X || "ThisWorkbook";
          }
          break;
      }
    } else {
      if (!J) {
        console.error("Missing Info for XLS Record 0x" + K.toString(16));
      }
      e.l += H;
    }
  }
  n.SheetNames = st(f)
    .sort(function (e, t) {
      return Number(e) - Number(t);
    })
    .map(function (e) {
      return f[e].name;
    });
  if (!t.bookSheets) {
    n.Sheets = r;
  }
  if (!n.SheetNames.length && w["!ref"]) {
    n.SheetNames.push("Sheet1");
    if (n.Sheets) {
      n.Sheets.Sheet1 = w;
    }
  } else {
    n.Preamble = w;
  }
  if (n.Sheets) {
    V.forEach(function (e, t) {
      n.Sheets[n.SheetNames[t]]["!autofilter"] = e;
    });
  }
  n.Strings = y;
  n.SSF = kt(Y);
  if (D.enc) {
    n.Encryption = D.enc;
  }
  if (p) {
    n.Themes = p;
  }
  n.Metadata = {};
  if (d !== undefined) {
    n.Metadata.Country = d;
  }
  if (q.names.length > 0) {
    E.Names = q.names;
  }
  n.Workbook = E;
  return n;
}
var uy = {
  SI: "e0859ff2f94f6810ab9108002b27b3d9",
  DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
  UDI: "05d5cdd59c2e1b10939708002b2cf9ae",
};
function dy(e, t, n) {
  var r = Ze.find(e, "/!DocumentSummaryInformation");
  if (r && r.size > 0) {
    try {
      var i = Gs(r, Fi, uy.DSI);
      for (var s in i) {
        t[s] = i[s];
      }
    } catch (c) {
      if (n.WTF) {
        throw c;
      }
    }
  }
  var a = Ze.find(e, "/!SummaryInformation");
  if (a && a.size > 0) {
    try {
      var o = Gs(a, Ui, uy.SI);
      for (var l in o) {
        if (t[l] == null) {
          t[l] = o[l];
        }
      }
    } catch (c) {
      if (n.WTF) {
        throw c;
      }
    }
  }
  if (t.HeadingPairs && t.TitlesOfParts) {
    _s(t.HeadingPairs, t.TitlesOfParts, t, n);
    delete t.HeadingPairs;
    delete t.TitlesOfParts;
  }
}
function py(e, t) {
  var n;
  var r = [];
  var i = [];
  var s = [];
  var a = 0;
  var o = at(Fi, "n");
  var l = at(Ui, "n");
  if (e.Props) {
    n = st(e.Props);
    a = 0;
    for (; a < n.length; ++a) {
      (Object.prototype.hasOwnProperty.call(o, n[a])
        ? r
        : Object.prototype.hasOwnProperty.call(l, n[a])
          ? i
          : s
      ).push([n[a], e.Props[n[a]]]);
    }
  }
  if (e.Custprops) {
    n = st(e.Custprops);
    a = 0;
    for (; a < n.length; ++a) {
      if (!Object.prototype.hasOwnProperty.call(e.Props || {}, n[a])) {
        (Object.prototype.hasOwnProperty.call(o, n[a])
          ? r
          : Object.prototype.hasOwnProperty.call(l, n[a])
            ? i
            : s
        ).push([n[a], e.Custprops[n[a]]]);
      }
    }
  }
  var c = [];
  for (a = 0; a < s.length; ++a) {
    if (!(Ks.indexOf(s[a][0]) > -1) && !(ys.indexOf(s[a][0]) > -1)) {
      if (s[a][1] != null) {
        c.push(s[a]);
      }
    }
  }
  if (i.length) {
    Ze.utils.cfb_add(t, "/SummaryInformation", Xs(i, uy.SI, l, Ui));
  }
  if (r.length || c.length) {
    Ze.utils.cfb_add(
      t,
      "/DocumentSummaryInformation",
      Xs(r, uy.DSI, o, Fi, c.length ? c : null, uy.UDI),
    );
  }
}
function hy(e, t) {
  var n;
  var r;
  var i;
  var s;
  t ||= {};
  j_(t);
  d();
  if (t.codepage) {
    l(t.codepage);
  }
  if (e.FullPaths) {
    if (Ze.find(e, "/encryption")) {
      throw new Error("File is password-protected");
    }
    n = Ze.find(e, "!CompObj");
    r = Ze.find(e, "/Workbook") || Ze.find(e, "/Book");
  } else {
    switch (t.type) {
      case "base64":
        e = A(x(e));
        break;
      case "binary":
        e = A(e);
        break;
      case "buffer":
        break;
      case "array":
        if (!Array.isArray(e)) {
          e = Array.prototype.slice.call(e);
        }
        break;
    }
    mr(e, 0);
    r = {
      content: e,
    };
  }
  if (n) {
    iy(n);
  }
  if (t.bookProps && !t.bookSheets) {
    i = {};
  } else {
    var a = C ? "buffer" : "array";
    if (r && r.content) {
      i = cy(r.content, t);
    } else if ((s = Ze.find(e, "PerfectOffice_MAIN")) && s.content) {
      i = Al.to_workbook(s.content, ((t.type = a), t));
    } else {
      if (!(s = Ze.find(e, "NativeContent_MAIN")) || !s.content) {
        throw (s = Ze.find(e, "MN0")) && s.content
          ? new Error("Unsupported Works 4 for Mac file")
          : new Error("Cannot find Workbook stream");
      }
      i = Al.to_workbook(s.content, ((t.type = a), t));
    }
    if (t.bookVBA && e.FullPaths && Ze.find(e, "/_VBA_PROJECT_CUR/VBA/dir")) {
      i.vbaraw = bd(e);
    }
  }
  var o = {};
  if (e.FullPaths) {
    dy(e, o, t);
  }
  i.Props = i.Custprops = o;
  if (t.bookFiles) {
    i.cfb = e;
  }
  return i;
}
function fy(e, t) {
  var n = t || {};
  var r = Ze.utils.cfb_new({
    root: "R",
  });
  var i = "/Workbook";
  switch (n.bookType || "xls") {
    case "xls":
      n.bookType = "biff8";
    case "xla":
      n.bookType ||= "xla";
    case "biff8":
      i = "/Workbook";
      n.biff = 8;
      break;
    case "biff5":
      i = "/Book";
      n.biff = 5;
      break;
    default:
      throw new Error("invalid type " + n.bookType + " for XLS CFB");
  }
  Ze.utils.cfb_add(r, i, Ry(e, n));
  if (n.biff == 8 && (e.Props || e.Custprops)) {
    py(e, r);
  }
  if (n.biff == 8 && e.vbaraw) {
    vd(
      r,
      Ze.read(e.vbaraw, {
        type: typeof e.vbaraw == "string" ? "binary" : "buffer",
      }),
    );
  }
  return r;
}
var my = {
  0: {
    f: _f,
  },
  1: {
    f: Ef,
  },
  2: {
    f: Kf,
  },
  3: {
    f: Lf,
  },
  4: {
    f: Pf,
  },
  5: {
    f: $f,
  },
  6: {
    f: Yf,
  },
  7: {
    f: jf,
  },
  8: {
    f: im,
  },
  9: {
    f: rm,
  },
  10: {
    f: tm,
  },
  11: {
    f: nm,
  },
  12: {
    f: Tf,
  },
  13: {
    f: Jf,
  },
  14: {
    f: Nf,
  },
  15: {
    f: Mf,
  },
  16: {
    f: zf,
  },
  17: {
    f: Zf,
  },
  18: {
    f: Uf,
  },
  19: {
    f: Xr,
  },
  20: {},
  21: {},
  22: {},
  23: {},
  24: {},
  25: {},
  26: {},
  27: {},
  28: {},
  29: {},
  30: {},
  31: {},
  32: {},
  33: {},
  34: {},
  35: {
    T: 1,
  },
  36: {
    T: -1,
  },
  37: {
    T: 1,
  },
  38: {
    T: -1,
  },
  39: {
    f: og,
  },
  40: {},
  42: {},
  43: {
    f: Yc,
  },
  44: {
    f: Gc,
  },
  45: {
    f: tu,
  },
  46: {
    f: au,
  },
  47: {
    f: ru,
  },
  48: {},
  49: {
    f: zr,
  },
  50: {},
  51: {
    f: Vu,
  },
  52: {
    T: 1,
  },
  53: {
    T: -1,
  },
  54: {
    T: 1,
  },
  55: {
    T: -1,
  },
  56: {
    T: 1,
  },
  57: {
    T: -1,
  },
  58: {},
  59: {},
  60: {
    f: sl,
  },
  62: {
    f: Xf,
  },
  63: {
    f: Zu,
  },
  64: {
    f: vm,
  },
  65: {},
  66: {},
  67: {},
  68: {},
  69: {},
  70: {},
  128: {},
  129: {
    T: 1,
  },
  130: {
    T: -1,
  },
  131: {
    T: 1,
    f: gr,
    p: 0,
  },
  132: {
    T: -1,
  },
  133: {
    T: 1,
  },
  134: {
    T: -1,
  },
  135: {
    T: 1,
  },
  136: {
    T: -1,
  },
  137: {
    T: 1,
    f: ym,
  },
  138: {
    T: -1,
  },
  139: {
    T: 1,
  },
  140: {
    T: -1,
  },
  141: {
    T: 1,
  },
  142: {
    T: -1,
  },
  143: {
    T: 1,
  },
  144: {
    T: -1,
  },
  145: {
    T: 1,
  },
  146: {
    T: -1,
  },
  147: {
    f: xf,
  },
  148: {
    f: vf,
    p: 16,
  },
  151: {
    f: um,
  },
  152: {},
  153: {
    f: ig,
  },
  154: {},
  155: {},
  156: {
    f: ng,
  },
  157: {},
  158: {},
  159: {
    T: 1,
    f: Vl,
  },
  160: {
    T: -1,
  },
  161: {
    T: 1,
    f: mi,
  },
  162: {
    T: -1,
  },
  163: {
    T: 1,
  },
  164: {
    T: -1,
  },
  165: {
    T: 1,
  },
  166: {
    T: -1,
  },
  167: {},
  168: {},
  169: {},
  170: {},
  171: {},
  172: {
    T: 1,
  },
  173: {
    T: -1,
  },
  174: {},
  175: {},
  176: {
    f: sm,
  },
  177: {
    T: 1,
  },
  178: {
    T: -1,
  },
  179: {
    T: 1,
  },
  180: {
    T: -1,
  },
  181: {
    T: 1,
  },
  182: {
    T: -1,
  },
  183: {
    T: 1,
  },
  184: {
    T: -1,
  },
  185: {
    T: 1,
  },
  186: {
    T: -1,
  },
  187: {
    T: 1,
  },
  188: {
    T: -1,
  },
  189: {
    T: 1,
  },
  190: {
    T: -1,
  },
  191: {
    T: 1,
  },
  192: {
    T: -1,
  },
  193: {
    T: 1,
  },
  194: {
    T: -1,
  },
  195: {
    T: 1,
  },
  196: {
    T: -1,
  },
  197: {
    T: 1,
  },
  198: {
    T: -1,
  },
  199: {
    T: 1,
  },
  200: {
    T: -1,
  },
  201: {
    T: 1,
  },
  202: {
    T: -1,
  },
  203: {
    T: 1,
  },
  204: {
    T: -1,
  },
  205: {
    T: 1,
  },
  206: {
    T: -1,
  },
  207: {
    T: 1,
  },
  208: {
    T: -1,
  },
  209: {
    T: 1,
  },
  210: {
    T: -1,
  },
  211: {
    T: 1,
  },
  212: {
    T: -1,
  },
  213: {
    T: 1,
  },
  214: {
    T: -1,
  },
  215: {
    T: 1,
  },
  216: {
    T: -1,
  },
  217: {
    T: 1,
  },
  218: {
    T: -1,
  },
  219: {
    T: 1,
  },
  220: {
    T: -1,
  },
  221: {
    T: 1,
  },
  222: {
    T: -1,
  },
  223: {
    T: 1,
  },
  224: {
    T: -1,
  },
  225: {
    T: 1,
  },
  226: {
    T: -1,
  },
  227: {
    T: 1,
  },
  228: {
    T: -1,
  },
  229: {
    T: 1,
  },
  230: {
    T: -1,
  },
  231: {
    T: 1,
  },
  232: {
    T: -1,
  },
  233: {
    T: 1,
  },
  234: {
    T: -1,
  },
  235: {
    T: 1,
  },
  236: {
    T: -1,
  },
  237: {
    T: 1,
  },
  238: {
    T: -1,
  },
  239: {
    T: 1,
  },
  240: {
    T: -1,
  },
  241: {
    T: 1,
  },
  242: {
    T: -1,
  },
  243: {
    T: 1,
  },
  244: {
    T: -1,
  },
  245: {
    T: 1,
  },
  246: {
    T: -1,
  },
  247: {
    T: 1,
  },
  248: {
    T: -1,
  },
  249: {
    T: 1,
  },
  250: {
    T: -1,
  },
  251: {
    T: 1,
  },
  252: {
    T: -1,
  },
  253: {
    T: 1,
  },
  254: {
    T: -1,
  },
  255: {
    T: 1,
  },
  256: {
    T: -1,
  },
  257: {
    T: 1,
  },
  258: {
    T: -1,
  },
  259: {
    T: 1,
  },
  260: {
    T: -1,
  },
  261: {
    T: 1,
  },
  262: {
    T: -1,
  },
  263: {
    T: 1,
  },
  264: {
    T: -1,
  },
  265: {
    T: 1,
  },
  266: {
    T: -1,
  },
  267: {
    T: 1,
  },
  268: {
    T: -1,
  },
  269: {
    T: 1,
  },
  270: {
    T: -1,
  },
  271: {
    T: 1,
  },
  272: {
    T: -1,
  },
  273: {
    T: 1,
  },
  274: {
    T: -1,
  },
  275: {
    T: 1,
  },
  276: {
    T: -1,
  },
  277: {},
  278: {
    T: 1,
  },
  279: {
    T: -1,
  },
  280: {
    T: 1,
  },
  281: {
    T: -1,
  },
  282: {
    T: 1,
  },
  283: {
    T: 1,
  },
  284: {
    T: -1,
  },
  285: {
    T: 1,
  },
  286: {
    T: -1,
  },
  287: {
    T: 1,
  },
  288: {
    T: -1,
  },
  289: {
    T: 1,
  },
  290: {
    T: -1,
  },
  291: {
    T: 1,
  },
  292: {
    T: -1,
  },
  293: {
    T: 1,
  },
  294: {
    T: -1,
  },
  295: {
    T: 1,
  },
  296: {
    T: -1,
  },
  297: {
    T: 1,
  },
  298: {
    T: -1,
  },
  299: {
    T: 1,
  },
  300: {
    T: -1,
  },
  301: {
    T: 1,
  },
  302: {
    T: -1,
  },
  303: {
    T: 1,
  },
  304: {
    T: -1,
  },
  305: {
    T: 1,
  },
  306: {
    T: -1,
  },
  307: {
    T: 1,
  },
  308: {
    T: -1,
  },
  309: {
    T: 1,
  },
  310: {
    T: -1,
  },
  311: {
    T: 1,
  },
  312: {
    T: -1,
  },
  313: {
    T: -1,
  },
  314: {
    T: 1,
  },
  315: {
    T: -1,
  },
  316: {
    T: 1,
  },
  317: {
    T: -1,
  },
  318: {
    T: 1,
  },
  319: {
    T: -1,
  },
  320: {
    T: 1,
  },
  321: {
    T: -1,
  },
  322: {
    T: 1,
  },
  323: {
    T: -1,
  },
  324: {
    T: 1,
  },
  325: {
    T: -1,
  },
  326: {
    T: 1,
  },
  327: {
    T: -1,
  },
  328: {
    T: 1,
  },
  329: {
    T: -1,
  },
  330: {
    T: 1,
  },
  331: {
    T: -1,
  },
  332: {
    T: 1,
  },
  333: {
    T: -1,
  },
  334: {
    T: 1,
  },
  335: {
    f: Bu,
  },
  336: {
    T: -1,
  },
  337: {
    f: Ku,
    T: 1,
  },
  338: {
    T: -1,
  },
  339: {
    T: 1,
  },
  340: {
    T: -1,
  },
  341: {
    T: 1,
  },
  342: {
    T: -1,
  },
  343: {
    T: 1,
  },
  344: {
    T: -1,
  },
  345: {
    T: 1,
  },
  346: {
    T: -1,
  },
  347: {
    T: 1,
  },
  348: {
    T: -1,
  },
  349: {
    T: 1,
  },
  350: {
    T: -1,
  },
  351: {},
  352: {},
  353: {
    T: 1,
  },
  354: {
    T: -1,
  },
  355: {
    f: ci,
  },
  357: {},
  358: {},
  359: {},
  360: {
    T: 1,
  },
  361: {},
  362: {
    f: No,
  },
  363: {},
  364: {},
  366: {},
  367: {},
  368: {},
  369: {},
  370: {},
  371: {},
  372: {
    T: 1,
  },
  373: {
    T: -1,
  },
  374: {
    T: 1,
  },
  375: {
    T: -1,
  },
  376: {
    T: 1,
  },
  377: {
    T: -1,
  },
  378: {
    T: 1,
  },
  379: {
    T: -1,
  },
  380: {
    T: 1,
  },
  381: {
    T: -1,
  },
  382: {
    T: 1,
  },
  383: {
    T: -1,
  },
  384: {
    T: 1,
  },
  385: {
    T: -1,
  },
  386: {
    T: 1,
  },
  387: {
    T: -1,
  },
  388: {
    T: 1,
  },
  389: {
    T: -1,
  },
  390: {
    T: 1,
  },
  391: {
    T: -1,
  },
  392: {
    T: 1,
  },
  393: {
    T: -1,
  },
  394: {
    T: 1,
  },
  395: {
    T: -1,
  },
  396: {},
  397: {},
  398: {},
  399: {},
  400: {},
  401: {
    T: 1,
  },
  403: {},
  404: {},
  405: {},
  406: {},
  407: {},
  408: {},
  409: {},
  410: {},
  411: {},
  412: {},
  413: {},
  414: {},
  415: {},
  416: {},
  417: {},
  418: {},
  419: {},
  420: {},
  421: {},
  422: {
    T: 1,
  },
  423: {
    T: 1,
  },
  424: {
    T: -1,
  },
  425: {
    T: -1,
  },
  426: {
    f: dm,
  },
  427: {
    f: pm,
  },
  428: {},
  429: {
    T: 1,
  },
  430: {
    T: -1,
  },
  431: {
    T: 1,
  },
  432: {
    T: -1,
  },
  433: {
    T: 1,
  },
  434: {
    T: -1,
  },
  435: {
    T: 1,
  },
  436: {
    T: -1,
  },
  437: {
    T: 1,
  },
  438: {
    T: -1,
  },
  439: {
    T: 1,
  },
  440: {
    T: -1,
  },
  441: {
    T: 1,
  },
  442: {
    T: -1,
  },
  443: {
    T: 1,
  },
  444: {
    T: -1,
  },
  445: {
    T: 1,
  },
  446: {
    T: -1,
  },
  447: {
    T: 1,
  },
  448: {
    T: -1,
  },
  449: {
    T: 1,
  },
  450: {
    T: -1,
  },
  451: {
    T: 1,
  },
  452: {
    T: -1,
  },
  453: {
    T: 1,
  },
  454: {
    T: -1,
  },
  455: {
    T: 1,
  },
  456: {
    T: -1,
  },
  457: {
    T: 1,
  },
  458: {
    T: -1,
  },
  459: {
    T: 1,
  },
  460: {
    T: -1,
  },
  461: {
    T: 1,
  },
  462: {
    T: -1,
  },
  463: {
    T: 1,
  },
  464: {
    T: -1,
  },
  465: {
    T: 1,
  },
  466: {
    T: -1,
  },
  467: {
    T: 1,
  },
  468: {
    T: -1,
  },
  469: {
    T: 1,
  },
  470: {
    T: -1,
  },
  471: {},
  472: {},
  473: {
    T: 1,
  },
  474: {
    T: -1,
  },
  475: {},
  476: {
    f: mm,
  },
  477: {},
  478: {},
  479: {
    T: 1,
  },
  480: {
    T: -1,
  },
  481: {
    T: 1,
  },
  482: {
    T: -1,
  },
  483: {
    T: 1,
  },
  484: {
    T: -1,
  },
  485: {
    f: Sf,
  },
  486: {
    T: 1,
  },
  487: {
    T: -1,
  },
  488: {
    T: 1,
  },
  489: {
    T: -1,
  },
  490: {
    T: 1,
  },
  491: {
    T: -1,
  },
  492: {
    T: 1,
  },
  493: {
    T: -1,
  },
  494: {
    f: lm,
  },
  495: {
    T: 1,
  },
  496: {
    T: -1,
  },
  497: {
    T: 1,
  },
  498: {
    T: -1,
  },
  499: {},
  500: {
    T: 1,
  },
  501: {
    T: -1,
  },
  502: {
    T: 1,
  },
  503: {
    T: -1,
  },
  504: {},
  505: {
    T: 1,
  },
  506: {
    T: -1,
  },
  507: {},
  508: {
    T: 1,
  },
  509: {
    T: -1,
  },
  510: {
    T: 1,
  },
  511: {
    T: -1,
  },
  512: {},
  513: {},
  514: {
    T: 1,
  },
  515: {
    T: -1,
  },
  516: {
    T: 1,
  },
  517: {
    T: -1,
  },
  518: {
    T: 1,
  },
  519: {
    T: -1,
  },
  520: {
    T: 1,
  },
  521: {
    T: -1,
  },
  522: {},
  523: {},
  524: {},
  525: {},
  526: {},
  527: {},
  528: {
    T: 1,
  },
  529: {
    T: -1,
  },
  530: {
    T: 1,
  },
  531: {
    T: -1,
  },
  532: {
    T: 1,
  },
  533: {
    T: -1,
  },
  534: {},
  535: {},
  536: {},
  537: {},
  538: {
    T: 1,
  },
  539: {
    T: -1,
  },
  540: {
    T: 1,
  },
  541: {
    T: -1,
  },
  542: {
    T: 1,
  },
  548: {},
  549: {},
  550: {
    f: ci,
  },
  551: {},
  552: {},
  553: {},
  554: {
    T: 1,
  },
  555: {
    T: -1,
  },
  556: {
    T: 1,
  },
  557: {
    T: -1,
  },
  558: {
    T: 1,
  },
  559: {
    T: -1,
  },
  560: {
    T: 1,
  },
  561: {
    T: -1,
  },
  562: {},
  564: {},
  565: {
    T: 1,
  },
  566: {
    T: -1,
  },
  569: {
    T: 1,
  },
  570: {
    T: -1,
  },
  572: {},
  573: {
    T: 1,
  },
  574: {
    T: -1,
  },
  577: {},
  578: {},
  579: {},
  580: {},
  581: {},
  582: {},
  583: {},
  584: {},
  585: {},
  586: {},
  587: {},
  588: {
    T: -1,
  },
  589: {},
  590: {
    T: 1,
  },
  591: {
    T: -1,
  },
  592: {
    T: 1,
  },
  593: {
    T: -1,
  },
  594: {
    T: 1,
  },
  595: {
    T: -1,
  },
  596: {},
  597: {
    T: 1,
  },
  598: {
    T: -1,
  },
  599: {
    T: 1,
  },
  600: {
    T: -1,
  },
  601: {
    T: 1,
  },
  602: {
    T: -1,
  },
  603: {
    T: 1,
  },
  604: {
    T: -1,
  },
  605: {
    T: 1,
  },
  606: {
    T: -1,
  },
  607: {},
  608: {
    T: 1,
  },
  609: {
    T: -1,
  },
  610: {},
  611: {
    T: 1,
  },
  612: {
    T: -1,
  },
  613: {
    T: 1,
  },
  614: {
    T: -1,
  },
  615: {
    T: 1,
  },
  616: {
    T: -1,
  },
  617: {
    T: 1,
  },
  618: {
    T: -1,
  },
  619: {
    T: 1,
  },
  620: {
    T: -1,
  },
  625: {},
  626: {
    T: 1,
  },
  627: {
    T: -1,
  },
  628: {
    T: 1,
  },
  629: {
    T: -1,
  },
  630: {
    T: 1,
  },
  631: {
    T: -1,
  },
  632: {
    f: md,
  },
  633: {
    T: 1,
  },
  634: {
    T: -1,
  },
  635: {
    T: 1,
    f: hd,
  },
  636: {
    T: -1,
  },
  637: {
    f: Qr,
  },
  638: {
    T: 1,
  },
  639: {},
  640: {
    T: -1,
  },
  641: {
    T: 1,
  },
  642: {
    T: -1,
  },
  643: {
    T: 1,
  },
  644: {},
  645: {
    T: -1,
  },
  646: {
    T: 1,
  },
  648: {
    T: 1,
  },
  649: {},
  650: {
    T: -1,
  },
  651: {
    f: Fm,
  },
  652: {},
  653: {
    T: 1,
  },
  654: {
    T: -1,
  },
  655: {
    T: 1,
  },
  656: {
    T: -1,
  },
  657: {
    T: 1,
  },
  658: {
    T: -1,
  },
  659: {},
  660: {
    T: 1,
  },
  661: {},
  662: {
    T: -1,
  },
  663: {},
  664: {
    T: 1,
  },
  665: {},
  666: {
    T: -1,
  },
  667: {},
  668: {},
  669: {},
  671: {
    T: 1,
  },
  672: {
    T: -1,
  },
  673: {
    T: 1,
  },
  674: {
    T: -1,
  },
  675: {},
  676: {},
  677: {},
  678: {},
  679: {},
  680: {},
  681: {},
  1024: {},
  1025: {},
  1026: {
    T: 1,
  },
  1027: {
    T: -1,
  },
  1028: {
    T: 1,
  },
  1029: {
    T: -1,
  },
  1030: {},
  1031: {
    T: 1,
  },
  1032: {
    T: -1,
  },
  1033: {
    T: 1,
  },
  1034: {
    T: -1,
  },
  1035: {},
  1036: {},
  1037: {},
  1038: {
    T: 1,
  },
  1039: {
    T: -1,
  },
  1040: {},
  1041: {
    T: 1,
  },
  1042: {
    T: -1,
  },
  1043: {},
  1044: {},
  1045: {},
  1046: {
    T: 1,
  },
  1047: {
    T: -1,
  },
  1048: {
    T: 1,
  },
  1049: {
    T: -1,
  },
  1050: {},
  1051: {
    T: 1,
  },
  1052: {
    T: 1,
  },
  1053: {
    f: km,
  },
  1054: {
    T: 1,
  },
  1055: {},
  1056: {
    T: 1,
  },
  1057: {
    T: -1,
  },
  1058: {
    T: 1,
  },
  1059: {
    T: -1,
  },
  1061: {},
  1062: {
    T: 1,
  },
  1063: {
    T: -1,
  },
  1064: {
    T: 1,
  },
  1065: {
    T: -1,
  },
  1066: {
    T: 1,
  },
  1067: {
    T: -1,
  },
  1068: {
    T: 1,
  },
  1069: {
    T: -1,
  },
  1070: {
    T: 1,
  },
  1071: {
    T: -1,
  },
  1072: {
    T: 1,
  },
  1073: {
    T: -1,
  },
  1075: {
    T: 1,
  },
  1076: {
    T: -1,
  },
  1077: {
    T: 1,
  },
  1078: {
    T: -1,
  },
  1079: {
    T: 1,
  },
  1080: {
    T: -1,
  },
  1081: {
    T: 1,
  },
  1082: {
    T: -1,
  },
  1083: {
    T: 1,
  },
  1084: {
    T: -1,
  },
  1085: {},
  1086: {
    T: 1,
  },
  1087: {
    T: -1,
  },
  1088: {
    T: 1,
  },
  1089: {
    T: -1,
  },
  1090: {
    T: 1,
  },
  1091: {
    T: -1,
  },
  1092: {
    T: 1,
  },
  1093: {
    T: -1,
  },
  1094: {
    T: 1,
  },
  1095: {
    T: -1,
  },
  1096: {},
  1097: {
    T: 1,
  },
  1098: {},
  1099: {
    T: -1,
  },
  1100: {
    T: 1,
  },
  1101: {
    T: -1,
  },
  1102: {},
  1103: {},
  1104: {},
  1105: {},
  1111: {},
  1112: {},
  1113: {
    T: 1,
  },
  1114: {
    T: -1,
  },
  1115: {
    T: 1,
  },
  1116: {
    T: -1,
  },
  1117: {},
  1118: {
    T: 1,
  },
  1119: {
    T: -1,
  },
  1120: {
    T: 1,
  },
  1121: {
    T: -1,
  },
  1122: {
    T: 1,
  },
  1123: {
    T: -1,
  },
  1124: {
    T: 1,
  },
  1125: {
    T: -1,
  },
  1126: {},
  1128: {
    T: 1,
  },
  1129: {
    T: -1,
  },
  1130: {},
  1131: {
    T: 1,
  },
  1132: {
    T: -1,
  },
  1133: {
    T: 1,
  },
  1134: {
    T: -1,
  },
  1135: {
    T: 1,
  },
  1136: {
    T: -1,
  },
  1137: {
    T: 1,
  },
  1138: {
    T: -1,
  },
  1139: {
    T: 1,
  },
  1140: {
    T: -1,
  },
  1141: {},
  1142: {
    T: 1,
  },
  1143: {
    T: -1,
  },
  1144: {
    T: 1,
  },
  1145: {
    T: -1,
  },
  1146: {},
  1147: {
    T: 1,
  },
  1148: {
    T: -1,
  },
  1149: {
    T: 1,
  },
  1150: {
    T: -1,
  },
  1152: {
    T: 1,
  },
  1153: {
    T: -1,
  },
  1154: {
    T: -1,
  },
  1155: {
    T: -1,
  },
  1156: {
    T: -1,
  },
  1157: {
    T: 1,
  },
  1158: {
    T: -1,
  },
  1159: {
    T: 1,
  },
  1160: {
    T: -1,
  },
  1161: {
    T: 1,
  },
  1162: {
    T: -1,
  },
  1163: {
    T: 1,
  },
  1164: {
    T: -1,
  },
  1165: {
    T: 1,
  },
  1166: {
    T: -1,
  },
  1167: {
    T: 1,
  },
  1168: {
    T: -1,
  },
  1169: {
    T: 1,
  },
  1170: {
    T: -1,
  },
  1171: {},
  1172: {
    T: 1,
  },
  1173: {
    T: -1,
  },
  1177: {},
  1178: {
    T: 1,
  },
  1180: {},
  1181: {},
  1182: {},
  2048: {
    T: 1,
  },
  2049: {
    T: -1,
  },
  2050: {},
  2051: {
    T: 1,
  },
  2052: {
    T: -1,
  },
  2053: {},
  2054: {},
  2055: {
    T: 1,
  },
  2056: {
    T: -1,
  },
  2057: {
    T: 1,
  },
  2058: {
    T: -1,
  },
  2060: {},
  2067: {},
  2068: {
    T: 1,
  },
  2069: {
    T: -1,
  },
  2070: {},
  2071: {},
  2072: {
    T: 1,
  },
  2073: {
    T: -1,
  },
  2075: {},
  2076: {},
  2077: {
    T: 1,
  },
  2078: {
    T: -1,
  },
  2079: {},
  2080: {
    T: 1,
  },
  2081: {
    T: -1,
  },
  2082: {},
  2083: {
    T: 1,
  },
  2084: {
    T: -1,
  },
  2085: {
    T: 1,
  },
  2086: {
    T: -1,
  },
  2087: {
    T: 1,
  },
  2088: {
    T: -1,
  },
  2089: {
    T: 1,
  },
  2090: {
    T: -1,
  },
  2091: {},
  2092: {},
  2093: {
    T: 1,
  },
  2094: {
    T: -1,
  },
  2095: {},
  2096: {
    T: 1,
  },
  2097: {
    T: -1,
  },
  2098: {
    T: 1,
  },
  2099: {
    T: -1,
  },
  2100: {
    T: 1,
  },
  2101: {
    T: -1,
  },
  2102: {},
  2103: {
    T: 1,
  },
  2104: {
    T: -1,
  },
  2105: {},
  2106: {
    T: 1,
  },
  2107: {
    T: -1,
  },
  2108: {},
  2109: {
    T: 1,
  },
  2110: {
    T: -1,
  },
  2111: {
    T: 1,
  },
  2112: {
    T: -1,
  },
  2113: {
    T: 1,
  },
  2114: {
    T: -1,
  },
  2115: {},
  2116: {},
  2117: {},
  2118: {
    T: 1,
  },
  2119: {
    T: -1,
  },
  2120: {},
  2121: {
    T: 1,
  },
  2122: {
    T: -1,
  },
  2123: {
    T: 1,
  },
  2124: {
    T: -1,
  },
  2125: {},
  2126: {
    T: 1,
  },
  2127: {
    T: -1,
  },
  2128: {},
  2129: {
    T: 1,
  },
  2130: {
    T: -1,
  },
  2131: {
    T: 1,
  },
  2132: {
    T: -1,
  },
  2133: {
    T: 1,
  },
  2134: {},
  2135: {},
  2136: {},
  2137: {
    T: 1,
  },
  2138: {
    T: -1,
  },
  2139: {
    T: 1,
  },
  2140: {
    T: -1,
  },
  2141: {},
  3072: {},
  3073: {},
  4096: {
    T: 1,
  },
  4097: {
    T: -1,
  },
  5002: {
    T: 1,
  },
  5003: {
    T: -1,
  },
  5081: {
    T: 1,
  },
  5082: {
    T: -1,
  },
  5083: {},
  5084: {
    T: 1,
  },
  5085: {
    T: -1,
  },
  5086: {
    T: 1,
  },
  5087: {
    T: -1,
  },
  5088: {},
  5089: {},
  5090: {},
  5092: {
    T: 1,
  },
  5093: {
    T: -1,
  },
  5094: {},
  5095: {
    T: 1,
  },
  5096: {
    T: -1,
  },
  5097: {},
  5099: {},
  65535: {
    n: "",
  },
};
var gy = {
  6: {
    f: mh,
  },
  10: {
    f: Ys,
  },
  12: {
    f: na,
  },
  13: {
    f: na,
  },
  14: {
    f: ea,
  },
  15: {
    f: ea,
  },
  16: {
    f: yi,
  },
  17: {
    f: ea,
  },
  18: {
    f: ea,
  },
  19: {
    f: na,
  },
  20: {
    f: Do,
  },
  21: {
    f: Do,
  },
  23: {
    f: No,
  },
  24: {
    f: Ro,
  },
  25: {
    f: ea,
  },
  26: {},
  27: {},
  28: {
    f: Vo,
  },
  29: {},
  34: {
    f: ea,
  },
  35: {
    f: Oo,
  },
  38: {
    f: yi,
  },
  39: {
    f: yi,
  },
  40: {
    f: yi,
  },
  41: {
    f: yi,
  },
  42: {
    f: ea,
  },
  43: {
    f: ea,
  },
  47: {
    f: gc,
  },
  49: {
    f: oo,
  },
  51: {
    f: na,
  },
  60: {},
  61: {
    f: no,
  },
  64: {
    f: ea,
  },
  65: {
    f: ao,
  },
  66: {
    f: na,
  },
  77: {},
  80: {},
  81: {},
  82: {},
  85: {
    f: na,
  },
  89: {},
  90: {},
  91: {},
  92: {
    f: za,
  },
  93: {
    f: Ko,
  },
  94: {},
  95: {
    f: ea,
  },
  96: {},
  97: {},
  99: {
    f: ea,
  },
  125: {
    f: sl,
  },
  128: {
    f: Co,
  },
  129: {
    f: Ka,
  },
  130: {
    f: na,
  },
  131: {
    f: ea,
  },
  132: {
    f: ea,
  },
  133: {
    f: Ha,
  },
  134: {},
  140: {
    f: el,
  },
  141: {
    f: na,
  },
  144: {},
  146: {
    f: rl,
  },
  151: {},
  152: {},
  153: {},
  154: {},
  155: {},
  156: {
    f: na,
  },
  157: {},
  158: {},
  160: {
    f: dl,
  },
  161: {
    f: ol,
  },
  174: {},
  175: {},
  176: {},
  177: {},
  178: {},
  180: {},
  181: {},
  182: {},
  184: {},
  185: {},
  189: {
    f: bo,
  },
  190: {
    f: vo,
  },
  193: {
    f: Ys,
  },
  197: {},
  198: {},
  199: {},
  200: {},
  201: {},
  202: {
    f: ea,
  },
  203: {},
  204: {},
  205: {},
  206: {},
  207: {},
  208: {},
  209: {},
  210: {},
  211: {},
  213: {},
  215: {},
  216: {},
  217: {},
  218: {
    f: na,
  },
  220: {},
  221: {
    f: ea,
  },
  222: {},
  224: {
    f: So,
  },
  225: {
    f: Va,
  },
  226: {
    f: Ys,
  },
  227: {},
  229: {
    f: zo,
  },
  233: {},
  235: {},
  236: {},
  237: {},
  239: {},
  240: {},
  241: {},
  242: {},
  244: {},
  245: {},
  246: {},
  247: {},
  248: {},
  249: {},
  251: {},
  252: {
    f: Ga,
  },
  253: {
    f: co,
  },
  255: {
    f: Ya,
  },
  256: {},
  259: {},
  290: {},
  311: {},
  312: {},
  315: {},
  317: {
    f: ia,
  },
  318: {},
  319: {},
  320: {},
  330: {},
  331: {},
  333: {},
  334: {},
  335: {},
  336: {},
  337: {},
  338: {},
  339: {},
  340: {},
  351: {},
  352: {
    f: ea,
  },
  353: {
    f: Ys,
  },
  401: {},
  402: {},
  403: {},
  404: {},
  405: {},
  406: {},
  407: {},
  408: {},
  425: {},
  426: {},
  427: {},
  428: {},
  429: {},
  430: {
    f: Mo,
  },
  431: {
    f: ea,
  },
  432: {},
  433: {},
  434: {},
  437: {},
  438: {
    f: Go,
  },
  439: {
    f: ea,
  },
  440: {
    f: Xo,
  },
  441: {},
  442: {
    f: da,
  },
  443: {},
  444: {
    f: na,
  },
  445: {},
  446: {},
  448: {
    f: Ys,
  },
  449: {
    f: eo,
    r: 2,
  },
  450: {
    f: Ys,
  },
  512: {
    f: yo,
  },
  513: {
    f: ul,
  },
  515: {
    f: Ao,
  },
  516: {
    f: po,
  },
  517: {
    f: Io,
  },
  519: {
    f: pl,
  },
  520: {
    f: Qa,
  },
  523: {},
  545: {
    f: Uo,
  },
  549: {
    f: to,
  },
  566: {},
  574: {
    f: io,
  },
  638: {
    f: wo,
  },
  659: {},
  1048: {},
  1054: {
    f: fo,
  },
  1084: {},
  1212: {
    f: Fo,
  },
  2048: {
    f: Qo,
  },
  2049: {},
  2050: {},
  2051: {},
  2052: {},
  2053: {},
  2054: {},
  2055: {},
  2056: {},
  2057: {
    f: Ba,
  },
  2058: {},
  2059: {},
  2060: {},
  2061: {},
  2062: {},
  2063: {},
  2064: {},
  2066: {},
  2067: {},
  2128: {},
  2129: {},
  2130: {},
  2131: {},
  2132: {},
  2133: {},
  2134: {},
  2135: {},
  2136: {},
  2137: {},
  2138: {},
  2146: {},
  2147: {
    r: 12,
  },
  2148: {},
  2149: {},
  2150: {},
  2151: {
    f: Ys,
  },
  2152: {},
  2154: {},
  2155: {},
  2156: {},
  2161: {},
  2162: {},
  2164: {},
  2165: {},
  2166: {},
  2167: {},
  2168: {},
  2169: {},
  2170: {},
  2171: {},
  2172: {
    f: il,
    r: 12,
  },
  2173: {
    f: Fu,
    r: 12,
  },
  2174: {},
  2175: {},
  2180: {},
  2181: {},
  2182: {},
  2183: {},
  2184: {},
  2185: {},
  2186: {},
  2187: {},
  2188: {
    f: ea,
    r: 12,
  },
  2189: {},
  2190: {
    r: 12,
  },
  2191: {},
  2192: {},
  2194: {},
  2195: {},
  2196: {
    f: jo,
    r: 12,
  },
  2197: {},
  2198: {
    f: Ou,
    r: 12,
  },
  2199: {},
  2200: {},
  2201: {},
  2202: {
    f: Bo,
    r: 12,
  },
  2203: {
    f: Ys,
  },
  2204: {},
  2205: {},
  2206: {},
  2207: {},
  2211: {
    f: Za,
  },
  2212: {},
  2213: {},
  2214: {},
  2215: {},
  4097: {},
  4098: {},
  4099: {},
  4102: {},
  4103: {},
  4105: {},
  4106: {},
  4107: {},
  4108: {},
  4109: {},
  4116: {},
  4117: {},
  4118: {},
  4119: {},
  4120: {},
  4121: {},
  4122: {},
  4123: {},
  4124: {},
  4125: {},
  4126: {},
  4127: {},
  4128: {},
  4129: {},
  4130: {},
  4132: {},
  4133: {},
  4134: {
    f: na,
  },
  4135: {},
  4146: {},
  4147: {},
  4148: {},
  4149: {},
  4154: {},
  4156: {},
  4157: {},
  4158: {},
  4159: {},
  4160: {},
  4161: {},
  4163: {},
  4164: {
    f: ll,
  },
  4165: {},
  4166: {},
  4168: {},
  4170: {},
  4171: {},
  4174: {},
  4175: {},
  4176: {},
  4177: {},
  4187: {},
  4188: {
    f: nl,
  },
  4189: {},
  4191: {},
  4192: {},
  4193: {},
  4194: {},
  4195: {},
  4196: {},
  4197: {},
  4198: {},
  4199: {},
  4200: {},
  0: {
    f: yo,
  },
  1: {},
  2: {
    f: yl,
  },
  3: {
    f: ml,
  },
  4: {
    f: fl,
  },
  5: {
    f: Io,
  },
  7: {
    f: wl,
  },
  8: {},
  9: {
    f: Ba,
  },
  11: {},
  22: {
    f: na,
  },
  30: {
    f: go,
  },
  31: {},
  32: {},
  33: {
    f: Uo,
  },
  36: {},
  37: {
    f: to,
  },
  50: {
    f: bl,
  },
  62: {},
  52: {},
  67: {},
  68: {
    f: na,
  },
  69: {},
  86: {},
  126: {},
  127: {
    f: hl,
  },
  135: {},
  136: {},
  137: {},
  145: {},
  148: {},
  149: {},
  150: {},
  169: {},
  171: {},
  188: {},
  191: {},
  192: {},
  194: {},
  195: {},
  214: {
    f: vl,
  },
  223: {},
  234: {},
  354: {},
  421: {},
  518: {
    f: mh,
  },
  521: {
    f: Ba,
  },
  536: {
    f: Ro,
  },
  547: {
    f: Oo,
  },
  561: {},
  579: {},
  1030: {
    f: mh,
  },
  1033: {
    f: Ba,
  },
  1091: {},
  2157: {},
  2163: {},
  2177: {},
  2240: {},
  2241: {},
  2242: {},
  2243: {},
  2244: {},
  2245: {},
  2246: {},
  2247: {},
  2248: {},
  2249: {},
  2250: {},
  2251: {},
  2262: {
    r: 12,
  },
  29282: {},
};
function yy(e, t, n, r) {
  var i = t;
  if (!isNaN(i)) {
    var s = r || (n || []).length || 0;
    var a = e.next(4);
    a.write_shift(2, i);
    a.write_shift(2, s);
    if (s > 0 && tr(n)) {
      e.push(n);
    }
  }
}
function _y(e, t, n, r) {
  var i = r || (n || []).length || 0;
  if (i <= 8224) {
    return yy(e, t, n, i);
  }
  var s = t;
  if (!isNaN(s)) {
    var a = n.parts || [];
    var o = 0;
    var l = 0;
    var c = 0;
    while (c + (a[o] || 8224) <= 8224) {
      c += a[o] || 8224;
      o++;
    }
    var u = e.next(4);
    u.write_shift(2, s);
    u.write_shift(2, c);
    e.push(n.slice(l, l + c));
    l += c;
    while (l < i) {
      u = e.next(4);
      u.write_shift(2, 60);
      c = 0;
      while (c + (a[o] || 8224) <= 8224) {
        c += a[o] || 8224;
        o++;
      }
      u.write_shift(2, c);
      e.push(n.slice(l, l + c));
      l += c;
    }
  }
}
function wy(e, t, n) {
  e ||= yr(7);
  e.write_shift(2, t);
  e.write_shift(2, n);
  e.write_shift(2, 0);
  e.write_shift(1, 0);
  return e;
}
function by(e, t, n, r) {
  var i = yr(9);
  wy(i, e, t);
  aa(n, r || "b", i);
  return i;
}
function vy(e, t, n) {
  var r = yr(8 + n.length * 2);
  wy(r, e, t);
  r.write_shift(1, n.length);
  r.write_shift(n.length, n, "sbcs");
  if (r.l < r.length) {
    return r.slice(0, r.l);
  } else {
    return r;
  }
}
function ky(e, t, n, r) {
  if (t.v != null) {
    switch (t.t) {
      case "d":
      case "n":
        var i = t.t == "d" ? dt(bt(t.v)) : t.v;
        if (i == (i | 0) && i >= 0 && i < 65536) {
          yy(e, 2, _l(n, r, i));
        } else {
          yy(e, 3, gl(n, r, i));
        }
        return;
      case "b":
      case "e":
        yy(e, 5, by(n, r, t.v, t.t));
        return;
      case "s":
      case "str":
        yy(e, 4, vy(n, r, (t.v || "").slice(0, 255)));
        return;
    }
  }
  yy(e, 1, wy(null, n, r));
}
function Sy(e, t, n, r) {
  var i;
  var s = Array.isArray(t);
  var a = jr(t["!ref"] || "A1");
  var o = "";
  var l = [];
  if (a.e.c > 255 || a.e.r > 16383) {
    if (r.WTF) {
      throw new Error(
        "Range " + (t["!ref"] || "A1") + " exceeds format limit A1:IV16384",
      );
    }
    a.e.c = Math.min(a.e.c, 255);
    a.e.r = Math.min(a.e.c, 16383);
    i = qr(a);
  }
  for (var c = a.s.r; c <= a.e.r; ++c) {
    o = Er(c);
    for (var u = a.s.c; u <= a.e.c; ++u) {
      if (c === a.s.r) {
        l[u] = Pr(u);
      }
      i = l[u] + o;
      var d = s ? (t[c] || [])[u] : t[i];
      if (d) {
        ky(e, d, c, u, r);
      }
    }
  }
}
function xy(e, t) {
  var n = t || {};
  if (b != null && n.dense == null) {
    n.dense = b;
  }
  var r = wr();
  var i = 0;
  for (var s = 0; s < e.SheetNames.length; ++s) {
    if (e.SheetNames[s] == n.sheet) {
      i = s;
    }
  }
  if (i == 0 && n.sheet && e.SheetNames[0] != n.sheet) {
    throw new Error("Sheet not found: " + n.sheet);
  }
  yy(r, n.biff == 4 ? 1033 : n.biff == 3 ? 521 : 9, $a(e, 16, n));
  Sy(r, e.Sheets[e.SheetNames[i]], i, n, e);
  yy(r, 10);
  return r.end();
}
function Cy(e, t, n) {
  yy(
    e,
    49,
    lo(
      {
        sz: 12,
        color: {
          theme: 1,
        },
        name: "Arial",
        family: 2,
        scheme: "minor",
      },
      n,
    ),
  );
}
function Ey(e, t, n) {
  if (t) {
    [
      [5, 8],
      [23, 26],
      [41, 44],
      [50, 392],
    ].forEach(function (r) {
      for (var i = r[0]; i <= r[1]; ++i) {
        if (t[i] != null) {
          yy(e, 1054, mo(i, t[i], n));
        }
      }
    });
  }
}
function Iy(e, t) {
  var n = yr(19);
  n.write_shift(4, 2151);
  n.write_shift(4, 0);
  n.write_shift(4, 0);
  n.write_shift(2, 3);
  n.write_shift(1, 1);
  n.write_shift(4, 0);
  yy(e, 2151, n);
  n = yr(39);
  n.write_shift(4, 2152);
  n.write_shift(4, 0);
  n.write_shift(4, 0);
  n.write_shift(2, 3);
  n.write_shift(1, 0);
  n.write_shift(4, 0);
  n.write_shift(2, 1);
  n.write_shift(4, 4);
  n.write_shift(2, 0);
  Ma(jr(t["!ref"] || "A1"), n);
  n.write_shift(4, 4);
  yy(e, 2152, n);
}
function Ty(e, t) {
  for (var n = 0; n < 16; ++n) {
    yy(
      e,
      224,
      xo(
        {
          numFmtId: 0,
          style: true,
        },
        0,
        t,
      ),
    );
  }
  t.cellXfs.forEach(function (n) {
    yy(e, 224, xo(n, 0, t));
  });
}
function Ay(e, t) {
  for (var n = 0; n < t["!links"].length; ++n) {
    var r = t["!links"][n];
    yy(e, 440, Yo(r));
    if (r[1].Tooltip) {
      yy(e, 2048, Zo(r));
    }
  }
  delete t["!links"];
}
function Py(e, t) {
  if (t) {
    var n = 0;
    t.forEach(function (t, r) {
      if (++n <= 256 && t) {
        yy(e, 125, al(Oh(r, t), r));
      }
    });
  }
}
function Dy(e, t, n, r, i) {
  var s = 16 + Rh(i.cellXfs, t, i);
  if (t.v != null || t.bf) {
    if (t.bf) {
      yy(e, 6, gh(t, n, r, i, s));
    } else {
      switch (t.t) {
        case "d":
        case "n":
          var a = t.t == "d" ? dt(bt(t.v)) : t.v;
          yy(e, 515, Po(n, r, a, s, i));
          break;
        case "b":
        case "e":
          yy(e, 517, To(n, r, t.v, s, i, t.t));
          break;
        case "s":
        case "str":
          if (i.bookSST) {
            var o = Mh(i.Strings, t.v, i.revStrings);
            yy(e, 253, uo(n, r, o, s, i));
          } else {
            yy(e, 516, ho(n, r, (t.v || "").slice(0, 255), s, i));
          }
          break;
        default:
          yy(e, 513, Ca(n, r, s));
      }
    }
  } else {
    yy(e, 513, Ca(n, r, s));
  }
}
function My(e, t, n) {
  var r;
  var i = wr();
  var s = n.SheetNames[e];
  var a = n.Sheets[s] || {};
  var o = (n || {}).Workbook || {};
  var l = (o.Sheets || [])[e] || {};
  var c = Array.isArray(a);
  var u = t.biff == 8;
  var d = "";
  var p = [];
  var h = jr(a["!ref"] || "A1");
  var f = u ? 65536 : 16384;
  if (h.e.c > 255 || h.e.r >= f) {
    if (t.WTF) {
      throw new Error(
        "Range " + (a["!ref"] || "A1") + " exceeds format limit A1:IV16384",
      );
    }
    h.e.c = Math.min(h.e.c, 255);
    h.e.r = Math.min(h.e.c, f - 1);
  }
  yy(i, 2057, $a(n, 16, t));
  yy(i, 13, ra(1));
  yy(i, 12, ra(100));
  yy(i, 15, ta(true));
  yy(i, 17, ta(false));
  yy(i, 16, _i(0.001));
  yy(i, 95, ta(true));
  yy(i, 42, ta(false));
  yy(i, 43, ta(false));
  yy(i, 130, ra(1));
  yy(i, 128, Eo([0, 0]));
  yy(i, 131, ta(false));
  yy(i, 132, ta(false));
  if (u) {
    Py(i, a["!cols"]);
  }
  yy(i, 512, _o(h, t));
  if (u) {
    a["!links"] = [];
  }
  for (var m = h.s.r; m <= h.e.r; ++m) {
    d = Er(m);
    for (var g = h.s.c; g <= h.e.c; ++g) {
      if (m === h.s.r) {
        p[g] = Pr(g);
      }
      r = p[g] + d;
      var y = c ? (a[m] || [])[g] : a[r];
      if (y) {
        Dy(i, y, m, g, t);
        if (u && y.l) {
          a["!links"].push([r, y.l]);
        }
      }
    }
  }
  var _ = l.CodeName || l.name || s;
  if (u) {
    yy(i, 574, so((o.Views || [])[0]));
  }
  if (u && (a["!merges"] || []).length) {
    yy(i, 229, Wo(a["!merges"]));
  }
  if (u) {
    Ay(i, a);
  }
  yy(i, 442, ha(_, t));
  if (u) {
    Iy(i, a);
  }
  yy(i, 10);
  return i.end();
}
function Oy(e, t, n) {
  var r = wr();
  var i = (e || {}).Workbook || {};
  var s = i.Sheets || [];
  var a = i.WBProps || {};
  var o = n.biff == 8;
  var l = n.biff == 5;
  yy(r, 2057, $a(e, 5, n));
  if (n.bookType == "xla") {
    yy(r, 135);
  }
  yy(r, 225, o ? ra(1200) : null);
  yy(r, 193, Qs(2));
  if (l) {
    yy(r, 191);
  }
  if (l) {
    yy(r, 192);
  }
  yy(r, 226);
  yy(r, 92, Wa("SheetJS", n));
  yy(r, 66, ra(o ? 1200 : 1252));
  if (o) {
    yy(r, 353, ra(0));
  }
  if (o) {
    yy(r, 448);
  }
  yy(r, 317, cl(e.SheetNames.length));
  if (o && e.vbaraw) {
    yy(r, 211);
  }
  if (o && e.vbaraw) {
    var c = a.CodeName || "ThisWorkbook";
    yy(r, 442, ha(c, n));
  }
  yy(r, 156, ra(17));
  yy(r, 25, ta(false));
  yy(r, 18, ta(false));
  yy(r, 19, ra(0));
  if (o) {
    yy(r, 431, ta(false));
  }
  if (o) {
    yy(r, 444, ra(0));
  }
  yy(r, 61, ro(n));
  yy(r, 64, ta(false));
  yy(r, 141, ra(0));
  yy(r, 34, ta(Jm(e) == "true"));
  yy(r, 14, ta(true));
  if (o) {
    yy(r, 439, ta(false));
  }
  yy(r, 218, ra(0));
  Cy(r, e, n);
  Ey(r, e.SSF, n);
  Ty(r, n);
  if (o) {
    yy(r, 352, ta(false));
  }
  var u = r.end();
  var d = wr();
  if (o) {
    yy(d, 140, tl());
  }
  if (o && n.Strings) {
    _y(d, 252, Xa(n.Strings, n));
  }
  yy(d, 10);
  var p = d.end();
  var h = wr();
  var f = 0;
  var m = 0;
  for (m = 0; m < e.SheetNames.length; ++m) {
    f += (o ? 12 : 11) + (o ? 2 : 1) * e.SheetNames[m].length;
  }
  var g = u.length + f + p.length;
  for (m = 0; m < e.SheetNames.length; ++m) {
    var y = s[m] || {};
    yy(
      h,
      133,
      Ja(
        {
          pos: g,
          hs: y.Hidden || 0,
          dt: 0,
          name: e.SheetNames[m],
        },
        n,
      ),
    );
    g += t[m].length;
  }
  var _ = h.end();
  if (f != _.length) {
    throw new Error("BS8 " + f + " != " + _.length);
  }
  var w = [];
  if (u.length) {
    w.push(u);
  }
  if (_.length) {
    w.push(_);
  }
  if (p.length) {
    w.push(p);
  }
  return L(w);
}
function Ly(e, t) {
  var n = t || {};
  var r = [];
  if (e && !e.SSF) {
    e.SSF = kt(Y);
  }
  if (e && e.SSF) {
    Ke();
    We(e.SSF);
    n.revssf = lt(e.SSF);
    n.revssf[e.SSF[65535]] = 0;
    n.ssf = e.SSF;
  }
  n.Strings = [];
  n.Strings.Count = 0;
  n.Strings.Unique = 0;
  F_(n);
  n.cellXfs = [];
  Rh(
    n.cellXfs,
    {},
    {
      revssf: {
        General: 0,
      },
    },
  );
  e.Props ||= {};
  for (var i = 0; i < e.SheetNames.length; ++i) {
    r[r.length] = My(i, n, e);
  }
  r.unshift(Oy(e, r, n));
  return L(r);
}
function Ry(e, t) {
  for (var n = 0; n <= e.SheetNames.length; ++n) {
    var r = e.Sheets[e.SheetNames[n]];
    if (r && r["!ref"]) {
      var i = Nr(r["!ref"]);
      if (i.e.c > 255 && typeof console != "undefined" && console.error) {
        console.error(
          "Worksheet '" +
            e.SheetNames[n] +
            "' extends beyond column IV (255).  Data may be lost.",
        );
      }
    }
  }
  var s = t || {};
  switch (s.biff || 2) {
    case 8:
    case 5:
      return Ly(e, t);
    case 4:
    case 3:
    case 2:
      return xy(e, t);
  }
  throw new Error("invalid type " + s.bookType + " for BIFF");
}
function Ny(e, t) {
  var n = t || {};
  if (b != null && n.dense == null) {
    n.dense = b;
  }
  var r = n.dense ? [] : {};
  e = e.replace(/<!--.*?-->/g, "");
  var i = e.match(/<table/i);
  if (!i) {
    throw new Error("Invalid HTML: could not find <table>");
  }
  var s = e.match(/<\/table/i);
  var a = i.index;
  var o = (s && s.index) || e.length;
  var l = It(e.slice(a, o), /(:?<tr[^>]*>)/i, "<tr>");
  var c = -1;
  var u = 0;
  var d = 0;
  var p = 0;
  var h = {
    s: {
      r: 10000000,
      c: 10000000,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var f = [];
  for (a = 0; a < l.length; ++a) {
    var m = l[a].trim();
    var g = m.slice(0, 3).toLowerCase();
    if (g != "<tr") {
      if (g == "<td" || g == "<th") {
        var y = m.split(/<\/t[dh]>/i);
        for (o = 0; o < y.length; ++o) {
          var _ = y[o].trim();
          if (_.match(/<t[dh]/i)) {
            var w = _;
            var v = 0;
            while (w.charAt(0) == "<" && (v = w.indexOf(">")) > -1) {
              w = w.slice(v + 1);
            }
            for (var k = 0; k < f.length; ++k) {
              var S = f[k];
              if (S.s.c == u && S.s.r < c && c <= S.e.r) {
                u = S.e.c + 1;
                k = -1;
              }
            }
            var x = Jt(_.slice(0, _.indexOf(">")));
            p = x.colspan ? +x.colspan : 1;
            if ((d = +x.rowspan) > 1 || p > 1) {
              f.push({
                s: {
                  r: c,
                  c: u,
                },
                e: {
                  r: c + (d || 1) - 1,
                  c: u + p - 1,
                },
              });
            }
            var C = x.t || x["data-t"] || "";
            if (w.length) {
              w = yn(w);
              if (h.s.r > c) {
                h.s.r = c;
              }
              if (h.e.r < c) {
                h.e.r = c;
              }
              if (h.s.c > u) {
                h.s.c = u;
              }
              if (h.e.c < u) {
                h.e.c = u;
              }
              if (w.length) {
                var E = {
                  t: "s",
                  v: w,
                };
                if (!n.raw && !!w.trim().length && C != "s") {
                  if (w === "TRUE") {
                    E = {
                      t: "b",
                      v: true,
                    };
                  } else if (w === "FALSE") {
                    E = {
                      t: "b",
                      v: false,
                    };
                  } else if (isNaN(xt(w))) {
                    if (!isNaN(Et(w).getDate())) {
                      E = {
                        t: "d",
                        v: bt(w),
                      };
                      if (!n.cellDates) {
                        E = {
                          t: "n",
                          v: dt(E.v),
                        };
                      }
                      E.z = n.dateNF || Y[14];
                    }
                  } else {
                    E = {
                      t: "n",
                      v: xt(w),
                    };
                  }
                }
                if (n.dense) {
                  r[c] ||= [];
                  r[c][u] = E;
                } else {
                  r[
                    Rr({
                      r: c,
                      c: u,
                    })
                  ] = E;
                }
                u += p;
              } else {
                u += p;
              }
            } else {
              u += p;
            }
          }
        }
      }
    } else {
      ++c;
      if (n.sheetRows && n.sheetRows <= c) {
        --c;
        break;
      }
      u = 0;
    }
  }
  r["!ref"] = qr(h);
  if (f.length) {
    r["!merges"] = f;
  }
  return r;
}
function qy(e, t, n, r) {
  var i = e["!merges"] || [];
  var s = [];
  for (var a = t.s.c; a <= t.e.c; ++a) {
    var o = 0;
    var l = 0;
    for (var c = 0; c < i.length; ++c) {
      if (
        !(i[c].s.r > n) &&
        !(i[c].s.c > a) &&
        !(i[c].e.r < n) &&
        !(i[c].e.c < a)
      ) {
        if (i[c].s.r < n || i[c].s.c < a) {
          o = -1;
          break;
        }
        o = i[c].e.r - i[c].s.r + 1;
        l = i[c].e.c - i[c].s.c + 1;
        break;
      }
    }
    if (!(o < 0)) {
      var u = Rr({
        r: n,
        c: a,
      });
      var d = r.dense ? (e[n] || [])[a] : e[u];
      var p =
        (d && d.v != null && (d.h || sn(d.w || (Ur(d), d.w) || ""))) || "";
      var h = {};
      if (o > 1) {
        h.rowspan = o;
      }
      if (l > 1) {
        h.colspan = l;
      }
      if (r.editable) {
        p = '<span contenteditable="true">' + p + "</span>";
      } else if (d) {
        h["data-t"] = (d && d.t) || "z";
        if (d.v != null) {
          h["data-v"] = d.v;
        }
        if (d.z != null) {
          h["data-z"] = d.z;
        }
        if (d.l && (d.l.Target || "#").charAt(0) != "#") {
          p = '<a href="' + d.l.Target + '">' + p + "</a>";
        }
      }
      h.id = (r.id || "sjs") + "-" + u;
      s.push(Cn("td", p, h));
    }
  }
  var f = "<tr>";
  return f + s.join("") + "</tr>";
}
var jy =
  '<html><head><meta charset="utf-8"/><title>SheetJS Table Export</title></head><body>';
var Fy = "</body></html>";
function Uy(e, t) {
  var n = e.match(/<table[\s\S]*?>[\s\S]*?<\/table>/gi);
  if (!n || n.length == 0) {
    throw new Error("Invalid HTML: could not find <table>");
  }
  if (n.length == 1) {
    return Br(Ny(n[0], t), t);
  }
  var r = Pw();
  n.forEach(function (e, n) {
    Dw(r, Ny(e, t), "Sheet" + (n + 1));
  });
  return r;
}
function By(e, t, n) {
  var r = [];
  return r.join("") + "<table" + (n && n.id ? ' id="' + n.id + '"' : "") + ">";
}
function $y(e, t) {
  var n = t || {};
  var r = n.header ?? jy;
  var i = n.footer ?? Fy;
  var s = [r];
  var a = Nr(e["!ref"]);
  n.dense = Array.isArray(e);
  s.push(By(e, a, n));
  for (var o = a.s.r; o <= a.e.r; ++o) {
    s.push(qy(e, a, o, n));
  }
  s.push("</table>" + i);
  return s.join("");
}
function Vy(e, t, n) {
  var r = n || {};
  if (b != null) {
    r.dense = b;
  }
  var i = 0;
  var s = 0;
  if (r.origin != null) {
    if (typeof r.origin == "number") {
      i = r.origin;
    } else {
      var a = typeof r.origin == "string" ? Lr(r.origin) : r.origin;
      i = a.r;
      s = a.c;
    }
  }
  var o = t.getElementsByTagName("tr");
  var l = Math.min(r.sheetRows || 10000000, o.length);
  var c = {
    s: {
      r: 0,
      c: 0,
    },
    e: {
      r: i,
      c: s,
    },
  };
  if (e["!ref"]) {
    var u = Nr(e["!ref"]);
    c.s.r = Math.min(c.s.r, u.s.r);
    c.s.c = Math.min(c.s.c, u.s.c);
    c.e.r = Math.max(c.e.r, u.e.r);
    c.e.c = Math.max(c.e.c, u.e.c);
    if (i == -1) {
      c.e.r = i = u.e.r + 1;
    }
  }
  var d = [];
  var p = 0;
  var h = (e["!rows"] ||= []);
  var f = 0;
  var m = 0;
  var g = 0;
  var y = 0;
  var _ = 0;
  var w = 0;
  for (e["!cols"] ||= []; f < o.length && m < l; ++f) {
    var v = o[f];
    if (Ky(v)) {
      if (r.display) {
        continue;
      }
      h[m] = {
        hidden: true,
      };
    }
    var k = v.children;
    for (g = y = 0; g < k.length; ++g) {
      var S = k[g];
      if (!r.display || !Ky(S)) {
        var x = S.hasAttribute("data-v")
          ? S.getAttribute("data-v")
          : S.hasAttribute("v")
            ? S.getAttribute("v")
            : yn(S.innerHTML);
        var C = S.getAttribute("data-z") || S.getAttribute("z");
        for (p = 0; p < d.length; ++p) {
          var E = d[p];
          if (E.s.c == y + s && E.s.r < m + i && m + i <= E.e.r) {
            y = E.e.c + 1 - s;
            p = -1;
          }
        }
        w = +S.getAttribute("colspan") || 1;
        if ((_ = +S.getAttribute("rowspan") || 1) > 1 || w > 1) {
          d.push({
            s: {
              r: m + i,
              c: y + s,
            },
            e: {
              r: m + i + (_ || 1) - 1,
              c: y + s + (w || 1) - 1,
            },
          });
        }
        var I = {
          t: "s",
          v: x,
        };
        var T = S.getAttribute("data-t") || S.getAttribute("t") || "";
        if (x != null) {
          if (x.length == 0) {
            I.t = T || "z";
          } else if (!r.raw && x.trim().length != 0 && T != "s") {
            if (x === "TRUE") {
              I = {
                t: "b",
                v: true,
              };
            } else if (x === "FALSE") {
              I = {
                t: "b",
                v: false,
              };
            } else if (isNaN(xt(x))) {
              if (!isNaN(Et(x).getDate())) {
                I = {
                  t: "d",
                  v: bt(x),
                };
                if (!r.cellDates) {
                  I = {
                    t: "n",
                    v: dt(I.v),
                  };
                }
                I.z = r.dateNF || Y[14];
              }
            } else {
              I = {
                t: "n",
                v: xt(x),
              };
            }
          }
        }
        if (I.z === undefined && C != null) {
          I.z = C;
        }
        var A = "";
        var P = S.getElementsByTagName("A");
        if (P && P.length) {
          for (var D = 0; D < P.length; ++D) {
            if (
              P[D].hasAttribute("href") &&
              ((A = P[D].getAttribute("href")), A.charAt(0) != "#")
            ) {
              break;
            }
          }
        }
        if (A && A.charAt(0) != "#") {
          I.l = {
            Target: A,
          };
        }
        if (r.dense) {
          e[m + i] ||= [];
          e[m + i][y + s] = I;
        } else {
          e[
            Rr({
              c: y + s,
              r: m + i,
            })
          ] = I;
        }
        if (c.e.c < y + s) {
          c.e.c = y + s;
        }
        y += w;
      }
    }
    ++m;
  }
  if (d.length) {
    e["!merges"] = (e["!merges"] || []).concat(d);
  }
  c.e.r = Math.max(c.e.r, m - 1 + i);
  e["!ref"] = qr(c);
  if (m >= l) {
    e["!fullref"] = qr(((c.e.r = o.length - f + m - 1 + i), c));
  }
  return e;
}
function zy(e, t) {
  var n = t || {};
  var r = n.dense ? [] : {};
  return Vy(r, e, t);
}
function Wy(e, t) {
  return Br(zy(e, t), t);
}
function Ky(e) {
  var t = "";
  var n = Hy(e);
  if (n) {
    t = n(e).getPropertyValue("display");
  }
  t ||= e.style && e.style.display;
  return t === "none";
}
function Hy(e) {
  if (
    e.ownerDocument.defaultView &&
    typeof e.ownerDocument.defaultView.getComputedStyle === "function"
  ) {
    return e.ownerDocument.defaultView.getComputedStyle;
  } else if (typeof getComputedStyle === "function") {
    return getComputedStyle;
  } else {
    return null;
  }
}
function Jy(e) {
  var t = e
    .replace(/[\t\r\n]/g, " ")
    .trim()
    .replace(/ +/g, " ")
    .replace(/<text:s\/>/g, " ")
    .replace(/<text:s text:c="(\d+)"\/>/g, function (e, t) {
      return Array(parseInt(t, 10) + 1).join(" ");
    })
    .replace(/<text:tab[^>]*\/>/g, "\t")
    .replace(/<text:line-break\/>/g, "\n");
  var n = Qt(t.replace(/<[^>]*>/g, ""));
  return [n];
}
var Gy = {
  day: ["d", "dd"],
  month: ["m", "mm"],
  year: ["y", "yy"],
  hours: ["h", "hh"],
  minutes: ["m", "mm"],
  seconds: ["s", "ss"],
  "am-pm": ["A/P", "AM/PM"],
  "day-of-week": ["ddd", "dddd"],
  era: ["e", "ee"],
  quarter: ["\\Qm", 'm\\"th quarter"'],
};
function Xy(e, t) {
  var n = t || {};
  if (b != null && n.dense == null) {
    n.dense = b;
  }
  var r;
  var i;
  var s;
  var a;
  var o;
  var l;
  var c;
  var u = Tn(e);
  var d = [];
  var p = {
    name: "",
  };
  var h = "";
  var f = 0;
  var m = {};
  var g = [];
  var y = n.dense ? [] : {};
  var _ = {
    value: "",
  };
  var w = "";
  var v = 0;
  var k = [];
  var S = -1;
  var x = -1;
  var C = {
    s: {
      r: 1000000,
      c: 10000000,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var E = 0;
  var I = {};
  var T = [];
  var A = {};
  var P = 0;
  var D = 0;
  var M = [];
  var O = 1;
  var L = 1;
  var R = [];
  var N = {
    Names: [],
  };
  var q = {};
  var j = ["", ""];
  var F = [];
  var U = {};
  var B = "";
  var $ = 0;
  var V = false;
  var z = false;
  var W = 0;
  An.lastIndex = 0;
  u = u
    .replace(/<!--([\s\S]*?)-->/gm, "")
    .replace(/<!DOCTYPE[^\[]*\[[^\]]*\]>/gm, "");
  while ((o = An.exec(u))) {
    switch ((o[3] = o[3].replace(/_.*$/, ""))) {
      case "table":
      case "工作表":
        if (o[1] === "/") {
          if (C.e.c >= C.s.c && C.e.r >= C.s.r) {
            y["!ref"] = qr(C);
          } else {
            y["!ref"] = "A1:A1";
          }
          if (n.sheetRows > 0 && n.sheetRows <= C.e.r) {
            y["!fullref"] = y["!ref"];
            C.e.r = n.sheetRows - 1;
            y["!ref"] = qr(C);
          }
          if (T.length) {
            y["!merges"] = T;
          }
          if (M.length) {
            y["!rows"] = M;
          }
          s.name = s.名称 || s.name;
          if (typeof JSON !== "undefined") {
            JSON.stringify(s);
          }
          g.push(s.name);
          m[s.name] = y;
          z = false;
        } else if (o[0].charAt(o[0].length - 2) !== "/") {
          s = Jt(o[0], false);
          S = x = -1;
          C.s.r = C.s.c = 10000000;
          C.e.r = C.e.c = 0;
          y = n.dense ? [] : {};
          T = [];
          M = [];
          z = true;
        }
        break;
      case "table-row-group":
        if (o[1] === "/") {
          --E;
        } else {
          ++E;
        }
        break;
      case "table-row":
      case "行":
        if (o[1] === "/") {
          S += O;
          O = 1;
          break;
        }
        a = Jt(o[0], false);
        if (a.行号) {
          S = a.行号 - 1;
        } else if (S == -1) {
          S = 0;
        }
        O = +a["number-rows-repeated"] || 1;
        if (O < 10) {
          for (W = 0; W < O; ++W) {
            if (E > 0) {
              M[S + W] = {
                level: E,
              };
            }
          }
        }
        x = -1;
        break;
      case "covered-table-cell":
        if (o[1] !== "/") {
          ++x;
        }
        if (n.sheetStubs) {
          if (n.dense) {
            y[S] ||= [];
            y[S][x] = {
              t: "z",
            };
          } else {
            y[
              Rr({
                r: S,
                c: x,
              })
            ] = {
              t: "z",
            };
          }
        }
        w = "";
        k = [];
        break;
      case "table-cell":
      case "数据":
        if (o[0].charAt(o[0].length - 2) === "/") {
          ++x;
          _ = Jt(o[0], false);
          L = parseInt(_["number-columns-repeated"] || "1", 10);
          l = {
            t: "z",
            v: null,
          };
          if (_.formula && n.cellFormula != 0) {
            l.f = Ch(Qt(_.formula));
          }
          if ((_.数据类型 || _["value-type"]) == "string") {
            l.t = "s";
            l.v = Qt(_["string-value"] || "");
            if (n.dense) {
              y[S] ||= [];
              y[S][x] = l;
            } else {
              y[
                Rr({
                  r: S,
                  c: x,
                })
              ] = l;
            }
          }
          x += L - 1;
        } else if (o[1] !== "/") {
          ++x;
          w = "";
          v = 0;
          k = [];
          L = 1;
          var K = O ? S + O - 1 : S;
          if (x > C.e.c) {
            C.e.c = x;
          }
          if (x < C.s.c) {
            C.s.c = x;
          }
          if (S < C.s.r) {
            C.s.r = S;
          }
          if (K > C.e.r) {
            C.e.r = K;
          }
          _ = Jt(o[0], false);
          F = [];
          U = {};
          l = {
            t: _.数据类型 || _["value-type"],
            v: null,
          };
          if (n.cellFormula) {
            _.formula &&= Qt(_.formula);
            if (
              _["number-matrix-columns-spanned"] &&
              _["number-matrix-rows-spanned"]
            ) {
              P = parseInt(_["number-matrix-rows-spanned"], 10) || 0;
              D = parseInt(_["number-matrix-columns-spanned"], 10) || 0;
              A = {
                s: {
                  r: S,
                  c: x,
                },
                e: {
                  r: S + P - 1,
                  c: x + D - 1,
                },
              };
              l.F = qr(A);
              R.push([A, l.F]);
            }
            if (_.formula) {
              l.f = Ch(_.formula);
            } else {
              for (W = 0; W < R.length; ++W) {
                if (
                  S >= R[W][0].s.r &&
                  S <= R[W][0].e.r &&
                  x >= R[W][0].s.c &&
                  x <= R[W][0].e.c
                ) {
                  l.F = R[W][1];
                }
              }
            }
          }
          if (_["number-columns-spanned"] || _["number-rows-spanned"]) {
            P = parseInt(_["number-rows-spanned"], 10) || 0;
            D = parseInt(_["number-columns-spanned"], 10) || 0;
            A = {
              s: {
                r: S,
                c: x,
              },
              e: {
                r: S + P - 1,
                c: x + D - 1,
              },
            };
            T.push(A);
          }
          if (_["number-columns-repeated"]) {
            L = parseInt(_["number-columns-repeated"], 10);
          }
          switch (l.t) {
            case "boolean":
              l.t = "b";
              l.v = cn(_["boolean-value"]);
              break;
            case "float":
              l.t = "n";
              l.v = parseFloat(_.value);
              break;
            case "percentage":
              l.t = "n";
              l.v = parseFloat(_.value);
              break;
            case "currency":
              l.t = "n";
              l.v = parseFloat(_.value);
              break;
            case "date":
              l.t = "d";
              l.v = bt(_["date-value"]);
              if (!n.cellDates) {
                l.t = "n";
                l.v = dt(l.v);
              }
              l.z = "m/d/yy";
              break;
            case "time":
              l.t = "n";
              l.v = gt(_["time-value"]) / 86400;
              if (n.cellDates) {
                l.t = "d";
                l.v = mt(l.v);
              }
              l.z = "HH:MM:SS";
              break;
            case "number":
              l.t = "n";
              l.v = parseFloat(_.数据数值);
              break;
            default:
              if (l.t !== "string" && l.t !== "text" && l.t) {
                throw new Error("Unsupported value type " + l.t);
              }
              l.t = "s";
              if (_["string-value"] != null) {
                w = Qt(_["string-value"]);
                k = [];
              }
          }
        } else {
          V = false;
          if (l.t === "s") {
            l.v = w || "";
            if (k.length) {
              l.R = k;
            }
            V = v == 0;
          }
          if (q.Target) {
            l.l = q;
          }
          if (F.length > 0) {
            l.c = F;
            F = [];
          }
          if (w && n.cellText !== false) {
            l.w = w;
          }
          if (V) {
            l.t = "z";
            delete l.v;
          }
          if ((!V || n.sheetStubs) && (!n.sheetRows || !(n.sheetRows <= S))) {
            for (var H = 0; H < O; ++H) {
              L = parseInt(_["number-columns-repeated"] || "1", 10);
              if (n.dense) {
                y[S + H] ||= [];
                y[S + H][x] = H == 0 ? l : kt(l);
                while (--L > 0) {
                  y[S + H][x + L] = kt(l);
                }
              } else {
                y[
                  Rr({
                    r: S + H,
                    c: x,
                  })
                ] = l;
                while (--L > 0) {
                  y[
                    Rr({
                      r: S + H,
                      c: x + L,
                    })
                  ] = kt(l);
                }
              }
              if (C.e.c <= x) {
                C.e.c = x;
              }
            }
          }
          L = parseInt(_["number-columns-repeated"] || "1", 10);
          x += L - 1;
          L = 0;
          l = {};
          w = "";
          k = [];
        }
        q = {};
        break;
      case "document":
      case "document-content":
      case "电子表格文档":
      case "spreadsheet":
      case "主体":
      case "scripts":
      case "styles":
      case "font-face-decls":
      case "master-styles":
        if (o[1] === "/") {
          if ((r = d.pop())[0] !== o[3]) {
            throw "Bad state: " + r;
          }
        } else if (o[0].charAt(o[0].length - 2) !== "/") {
          d.push([o[3], true]);
        }
        break;
      case "annotation":
        if (o[1] === "/") {
          if ((r = d.pop())[0] !== o[3]) {
            throw "Bad state: " + r;
          }
          U.t = w;
          if (k.length) {
            U.R = k;
          }
          U.a = B;
          F.push(U);
        } else if (o[0].charAt(o[0].length - 2) !== "/") {
          d.push([o[3], false]);
        }
        B = "";
        $ = 0;
        w = "";
        v = 0;
        k = [];
        break;
      case "creator":
        if (o[1] === "/") {
          B = u.slice($, o.index);
        } else {
          $ = o.index + o[0].length;
        }
        break;
      case "meta":
      case "元数据":
      case "settings":
      case "config-item-set":
      case "config-item-map-indexed":
      case "config-item-map-entry":
      case "config-item-map-named":
      case "shapes":
      case "frame":
      case "text-box":
      case "image":
      case "data-pilot-tables":
      case "list-style":
      case "form":
      case "dde-links":
      case "event-listeners":
      case "chart":
        if (o[1] === "/") {
          if ((r = d.pop())[0] !== o[3]) {
            throw "Bad state: " + r;
          }
        } else if (o[0].charAt(o[0].length - 2) !== "/") {
          d.push([o[3], false]);
        }
        w = "";
        v = 0;
        k = [];
        break;
      case "scientific-number":
        break;
      case "currency-symbol":
        break;
      case "currency-style":
        break;
      case "number-style":
      case "percentage-style":
      case "date-style":
      case "time-style":
        if (o[1] === "/") {
          I[p.name] = h;
          if ((r = d.pop())[0] !== o[3]) {
            throw "Bad state: " + r;
          }
        } else if (o[0].charAt(o[0].length - 2) !== "/") {
          h = "";
          p = Jt(o[0], false);
          d.push([o[3], true]);
        }
        break;
      case "script":
        break;
      case "libraries":
        break;
      case "automatic-styles":
        break;
      case "default-style":
      case "page-layout":
        break;
      case "style":
        break;
      case "map":
        break;
      case "font-face":
        break;
      case "paragraph-properties":
        break;
      case "table-properties":
        break;
      case "table-column-properties":
        break;
      case "table-row-properties":
        break;
      case "table-cell-properties":
        break;
      case "number":
        switch (d[d.length - 1][0]) {
          case "time-style":
          case "date-style":
            i = Jt(o[0], false);
            h += Gy[o[3]][i.style === "long" ? 1 : 0];
            break;
        }
        break;
      case "fraction":
        break;
      case "day":
      case "month":
      case "year":
      case "era":
      case "day-of-week":
      case "week-of-year":
      case "quarter":
      case "hours":
      case "minutes":
      case "seconds":
      case "am-pm":
        switch (d[d.length - 1][0]) {
          case "time-style":
          case "date-style":
            i = Jt(o[0], false);
            h += Gy[o[3]][i.style === "long" ? 1 : 0];
            break;
        }
        break;
      case "boolean-style":
        break;
      case "boolean":
        break;
      case "text-style":
        break;
      case "text":
        if (o[0].slice(-2) === "/>") {
          break;
        }
        if (o[1] === "/") {
          switch (d[d.length - 1][0]) {
            case "number-style":
            case "date-style":
            case "time-style":
              h += u.slice(f, o.index);
              break;
          }
        } else {
          f = o.index + o[0].length;
        }
        break;
      case "named-range":
        i = Jt(o[0], false);
        j = Ih(i["cell-range-address"]);
        var J = {
          Name: i.name,
          Ref: j[0] + "!" + j[1],
        };
        if (z) {
          J.Sheet = g.length;
        }
        N.Names.push(J);
        break;
      case "text-content":
        break;
      case "text-properties":
        break;
      case "embedded-text":
        break;
      case "body":
      case "电子表格":
        break;
      case "forms":
        break;
      case "table-column":
        break;
      case "table-header-rows":
        break;
      case "table-rows":
        break;
      case "table-column-group":
        break;
      case "table-header-columns":
        break;
      case "table-columns":
        break;
      case "null-date":
        break;
      case "graphic-properties":
        break;
      case "calculation-settings":
        break;
      case "named-expressions":
        break;
      case "label-range":
        break;
      case "label-ranges":
        break;
      case "named-expression":
        break;
      case "sort":
        break;
      case "sort-by":
        break;
      case "sort-groups":
        break;
      case "tab":
        break;
      case "line-break":
        break;
      case "span":
        break;
      case "p":
      case "文本串":
        if (["master-styles"].indexOf(d[d.length - 1][0]) > -1) {
          break;
        }
        if (o[1] !== "/" || (_ && _["string-value"])) {
          c = Jt(o[0], false);
          v = o.index + o[0].length;
        } else {
          var G = Jy(u.slice(v, o.index), c);
          w = (w.length > 0 ? w + "\n" : "") + G[0];
        }
        break;
      case "s":
        break;
      case "database-range":
        if (o[1] === "/") {
          break;
        }
        try {
          j = Ih(Jt(o[0])["target-range-address"]);
          m[j[0]]["!autofilter"] = {
            ref: j[1],
          };
        } catch (Y) {}
        break;
      case "date":
        break;
      case "object":
        break;
      case "title":
      case "标题":
        break;
      case "desc":
        break;
      case "binary-data":
        break;
      case "table-source":
        break;
      case "scenario":
        break;
      case "iteration":
        break;
      case "content-validations":
        break;
      case "content-validation":
        break;
      case "help-message":
        break;
      case "error-message":
        break;
      case "database-ranges":
        break;
      case "filter":
        break;
      case "filter-and":
        break;
      case "filter-or":
        break;
      case "filter-condition":
        break;
      case "list-level-style-bullet":
        break;
      case "list-level-style-number":
        break;
      case "list-level-properties":
        break;
      case "sender-firstname":
      case "sender-lastname":
      case "sender-initials":
      case "sender-title":
      case "sender-position":
      case "sender-email":
      case "sender-phone-private":
      case "sender-fax":
      case "sender-company":
      case "sender-phone-work":
      case "sender-street":
      case "sender-city":
      case "sender-postal-code":
      case "sender-country":
      case "sender-state-or-province":
      case "author-name":
      case "author-initials":
      case "chapter":
      case "file-name":
      case "template-name":
      case "sheet-name":
        break;
      case "event-listener":
        break;
      case "initial-creator":
      case "creation-date":
      case "print-date":
      case "generator":
      case "document-statistic":
      case "user-defined":
      case "editing-duration":
      case "editing-cycles":
        break;
      case "config-item":
        break;
      case "page-number":
        break;
      case "page-count":
        break;
      case "time":
        break;
      case "cell-range-source":
        break;
      case "detective":
        break;
      case "operation":
        break;
      case "highlighted-range":
        break;
      case "data-pilot-table":
      case "source-cell-range":
      case "source-service":
      case "data-pilot-field":
      case "data-pilot-level":
      case "data-pilot-subtotals":
      case "data-pilot-subtotal":
      case "data-pilot-members":
      case "data-pilot-member":
      case "data-pilot-display-info":
      case "data-pilot-sort-info":
      case "data-pilot-layout-info":
      case "data-pilot-field-reference":
      case "data-pilot-groups":
      case "data-pilot-group":
      case "data-pilot-group-member":
        break;
      case "rect":
        break;
      case "dde-connection-decls":
      case "dde-connection-decl":
      case "dde-link":
      case "dde-source":
        break;
      case "properties":
        break;
      case "property":
        break;
      case "a":
        if (o[1] !== "/") {
          q = Jt(o[0], false);
          if (!q.href) {
            break;
          }
          q.Target = Qt(q.href);
          delete q.href;
          if (q.Target.charAt(0) == "#" && q.Target.indexOf(".") > -1) {
            j = Ih(q.Target.slice(1));
            q.Target = "#" + j[0] + "!" + j[1];
          } else if (q.Target.match(/^\.\.[\\\/]/)) {
            q.Target = q.Target.slice(3);
          }
        }
        break;
      case "table-protection":
        break;
      case "data-pilot-grand-total":
        break;
      case "office-document-common-attrs":
        break;
      default:
        switch (o[2]) {
          case "dc:":
          case "calcext:":
          case "loext:":
          case "ooo:":
          case "chartooo:":
          case "draw:":
          case "style:":
          case "chart:":
          case "form:":
          case "uof:":
          case "表:":
          case "字:":
            break;
          default:
            if (n.WTF) {
              throw new Error(o);
            }
        }
    }
  }
  var X = {
    Sheets: m,
    SheetNames: g,
    Workbook: N,
  };
  if (n.bookSheets) {
    delete X.Sheets;
  }
  return X;
}
function Yy(e, t) {
  t = t || {};
  if (Dt(e, "META-INF/manifest.xml")) {
    ss(Ot(e, "META-INF/manifest.xml"), t);
  }
  var n = Lt(e, "content.xml");
  if (!n) {
    throw new Error("Missing content.xml in ODS / UOF file");
  }
  var r = Xy(fn(n), t);
  if (Dt(e, "meta.xml")) {
    r.Props = hs(Ot(e, "meta.xml"));
  }
  return r;
}
function Qy(e, t) {
  return Xy(e, t);
}
var Zy = (function () {
  var e = [
    "<office:master-styles>",
    '<style:master-page style:name="mp1" style:page-layout-name="mp1">',
    "<style:header/>",
    '<style:header-left style:display="false"/>',
    "<style:footer/>",
    '<style:footer-left style:display="false"/>',
    "</style:master-page>",
    "</office:master-styles>",
  ].join("");
  var t =
    "<office:document-styles " +
    xn({
      "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
      "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
      "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
      "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
      "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
      "xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
      "xmlns:xlink": "http://www.w3.org/1999/xlink",
      "xmlns:dc": "http://purl.org/dc/elements/1.1/",
      "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
      "xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
      "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
      "office:version": "1.2",
    }) +
    ">" +
    e +
    "</office:document-styles>";
  return function () {
    return Bt + t;
  };
})();
var e_ = (function () {
  function e(e) {
    return tn(e)
      .replace(/  +/g, function (e) {
        return '<text:s text:c="' + e.length + '"/>';
      })
      .replace(/\t/g, "<text:tab/>")
      .replace(/\n/g, "</text:p><text:p>")
      .replace(/^ /, "<text:s/>")
      .replace(/ $/, "<text:s/>");
  }
  var t = "          <table:table-cell />\n";
  var n = "          <table:covered-table-cell/>\n";
  function r(r, i, s) {
    var a = [];
    a.push(
      '      <table:table table:name="' +
        tn(i.SheetNames[s]) +
        '" table:style-name="ta1">\n',
    );
    var o = 0;
    var l = 0;
    var c = Nr(r["!ref"] || "A1");
    var u = r["!merges"] || [];
    var d = 0;
    var p = Array.isArray(r);
    if (r["!cols"]) {
      for (l = 0; l <= c.e.c; ++l) {
        a.push(
          "        <table:table-column" +
            (r["!cols"][l]
              ? ' table:style-name="co' + r["!cols"][l].ods + '"'
              : "") +
            "></table:table-column>\n",
        );
      }
    }
    var h = "";
    var f = r["!rows"] || [];
    for (o = 0; o < c.s.r; ++o) {
      h = f[o] ? ' table:style-name="ro' + f[o].ods + '"' : "";
      a.push("        <table:table-row" + h + "></table:table-row>\n");
    }
    for (; o <= c.e.r; ++o) {
      h = f[o] ? ' table:style-name="ro' + f[o].ods + '"' : "";
      a.push("        <table:table-row" + h + ">\n");
      l = 0;
      for (; l < c.s.c; ++l) {
        a.push(t);
      }
      for (; l <= c.e.c; ++l) {
        var m = false;
        var g = {};
        var y = "";
        for (d = 0; d != u.length; ++d) {
          if (
            !(u[d].s.c > l) &&
            !(u[d].s.r > o) &&
            !(u[d].e.c < l) &&
            !(u[d].e.r < o)
          ) {
            if (u[d].s.c != l || u[d].s.r != o) {
              m = true;
            }
            g["table:number-columns-spanned"] = u[d].e.c - u[d].s.c + 1;
            g["table:number-rows-spanned"] = u[d].e.r - u[d].s.r + 1;
            break;
          }
        }
        if (m) {
          a.push(n);
        } else {
          var _ = Rr({
            r: o,
            c: l,
          });
          var w = p ? (r[o] || [])[l] : r[_];
          if (
            w &&
            w.f &&
            ((g["table:formula"] = tn(Eh(w.f))),
            w.F && w.F.slice(0, _.length) == _)
          ) {
            var b = Nr(w.F);
            g["table:number-matrix-columns-spanned"] = b.e.c - b.s.c + 1;
            g["table:number-matrix-rows-spanned"] = b.e.r - b.s.r + 1;
          }
          if (w) {
            switch (w.t) {
              case "b":
                y = w.v ? "TRUE" : "FALSE";
                g["office:value-type"] = "boolean";
                g["office:boolean-value"] = w.v ? "true" : "false";
                break;
              case "n":
                y = w.w || String(w.v || 0);
                g["office:value-type"] = "float";
                g["office:value"] = w.v || 0;
                break;
              case "s":
              case "str":
                y = w.v == null ? "" : w.v;
                g["office:value-type"] = "string";
                break;
              case "d":
                y = w.w || bt(w.v).toISOString();
                g["office:value-type"] = "date";
                g["office:date-value"] = bt(w.v).toISOString();
                g["table:style-name"] = "ce1";
                break;
              default:
                a.push(t);
                continue;
            }
            var v = e(y);
            if (w.l && w.l.Target) {
              var k = w.l.Target;
              k = k.charAt(0) == "#" ? "#" + Th(k.slice(1)) : k;
              if (k.charAt(0) != "#" && !k.match(/^\w+:/)) {
                k = "../" + k;
              }
              v = Cn("text:a", v, {
                "xlink:href": k.replace(/&/g, "&amp;"),
              });
            }
            a.push(
              "          " +
                Cn("table:table-cell", Cn("text:p", v, {}), g) +
                "\n",
            );
          } else {
            a.push(t);
          }
        }
      }
      a.push("        </table:table-row>\n");
    }
    a.push("      </table:table>\n");
    return a.join("");
  }
  function i(e, t) {
    e.push(" <office:automatic-styles>\n");
    e.push(
      '  <number:date-style style:name="N37" number:automatic-order="true">\n',
    );
    e.push('   <number:month number:style="long"/>\n');
    e.push("   <number:text>/</number:text>\n");
    e.push('   <number:day number:style="long"/>\n');
    e.push("   <number:text>/</number:text>\n");
    e.push("   <number:year/>\n");
    e.push("  </number:date-style>\n");
    var n = 0;
    t.SheetNames.map(function (e) {
      return t.Sheets[e];
    }).forEach(function (t) {
      if (t && t["!cols"]) {
        for (var r = 0; r < t["!cols"].length; ++r) {
          if (t["!cols"][r]) {
            var i = t["!cols"][r];
            if (i.width == null && i.wpx == null && i.wch == null) {
              continue;
            }
            Mc(i);
            i.ods = n;
            var s = t["!cols"][r].wpx + "px";
            e.push(
              '  <style:style style:name="co' +
                n +
                '" style:family="table-column">\n',
            );
            e.push(
              '   <style:table-column-properties fo:break-before="auto" style:column-width="' +
                s +
                '"/>\n',
            );
            e.push("  </style:style>\n");
            ++n;
          }
        }
      }
    });
    var r = 0;
    t.SheetNames.map(function (e) {
      return t.Sheets[e];
    }).forEach(function (t) {
      if (t && t["!rows"]) {
        for (var n = 0; n < t["!rows"].length; ++n) {
          if (t["!rows"][n]) {
            t["!rows"][n].ods = r;
            var i = t["!rows"][n].hpx + "px";
            e.push(
              '  <style:style style:name="ro' +
                r +
                '" style:family="table-row">\n',
            );
            e.push(
              '   <style:table-row-properties fo:break-before="auto" style:row-height="' +
                i +
                '"/>\n',
            );
            e.push("  </style:style>\n");
            ++r;
          }
        }
      }
    });
    e.push(
      '  <style:style style:name="ta1" style:family="table" style:master-page-name="mp1">\n',
    );
    e.push(
      '   <style:table-properties table:display="true" style:writing-mode="lr-tb"/>\n',
    );
    e.push("  </style:style>\n");
    e.push(
      '  <style:style style:name="ce1" style:family="table-cell" style:parent-style-name="Default" style:data-style-name="N37"/>\n',
    );
    e.push(" </office:automatic-styles>\n");
  }
  return function (e, t) {
    var n = [Bt];
    var s = xn({
      "xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
      "xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
      "xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
      "xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
      "xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
      "xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
      "xmlns:xlink": "http://www.w3.org/1999/xlink",
      "xmlns:dc": "http://purl.org/dc/elements/1.1/",
      "xmlns:meta": "urn:oasis:names:tc:opendocument:xmlns:meta:1.0",
      "xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
      "xmlns:presentation":
        "urn:oasis:names:tc:opendocument:xmlns:presentation:1.0",
      "xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
      "xmlns:chart": "urn:oasis:names:tc:opendocument:xmlns:chart:1.0",
      "xmlns:dr3d": "urn:oasis:names:tc:opendocument:xmlns:dr3d:1.0",
      "xmlns:math": "http://www.w3.org/1998/Math/MathML",
      "xmlns:form": "urn:oasis:names:tc:opendocument:xmlns:form:1.0",
      "xmlns:script": "urn:oasis:names:tc:opendocument:xmlns:script:1.0",
      "xmlns:ooo": "http://openoffice.org/2004/office",
      "xmlns:ooow": "http://openoffice.org/2004/writer",
      "xmlns:oooc": "http://openoffice.org/2004/calc",
      "xmlns:dom": "http://www.w3.org/2001/xml-events",
      "xmlns:xforms": "http://www.w3.org/2002/xforms",
      "xmlns:xsd": "http://www.w3.org/2001/XMLSchema",
      "xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance",
      "xmlns:sheet": "urn:oasis:names:tc:opendocument:sh33tjs:1.0",
      "xmlns:rpt": "http://openoffice.org/2005/report",
      "xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
      "xmlns:xhtml": "http://www.w3.org/1999/xhtml",
      "xmlns:grddl": "http://www.w3.org/2003/g/data-view#",
      "xmlns:tableooo": "http://openoffice.org/2009/table",
      "xmlns:drawooo": "http://openoffice.org/2010/draw",
      "xmlns:calcext":
        "urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0",
      "xmlns:loext":
        "urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0",
      "xmlns:field":
        "urn:openoffice:names:experimental:ooo-ms-interop:xmlns:field:1.0",
      "xmlns:formx":
        "urn:openoffice:names:experimental:ooxml-odf-interop:xmlns:form:1.0",
      "xmlns:css3t": "http://www.w3.org/TR/css3-text/",
      "office:version": "1.2",
    });
    var a = xn({
      "xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
      "office:mimetype": "application/vnd.oasis.opendocument.spreadsheet",
    });
    if (t.bookType == "fods") {
      n.push("<office:document" + s + a + ">\n");
      n.push(us().replace(/office:document-meta/g, "office:meta"));
    } else {
      n.push("<office:document-content" + s + ">\n");
    }
    i(n, e);
    n.push("  <office:body>\n");
    n.push("    <office:spreadsheet>\n");
    for (var o = 0; o != e.SheetNames.length; ++o) {
      n.push(r(e.Sheets[e.SheetNames[o]], e, o, t));
    }
    n.push("    </office:spreadsheet>\n");
    n.push("  </office:body>\n");
    if (t.bookType == "fods") {
      n.push("</office:document>");
    } else {
      n.push("</office:document-content>");
    }
    return n.join("");
  };
})();
function t_(e, t) {
  if (t.bookType == "fods") {
    return e_(e, t);
  }
  var n = jt();
  var r = "";
  var i = [];
  var s = [];
  r = "mimetype";
  qt(n, r, "application/vnd.oasis.opendocument.spreadsheet");
  r = "content.xml";
  qt(n, r, e_(e, t));
  i.push([r, "text/xml"]);
  s.push([r, "ContentFile"]);
  r = "styles.xml";
  qt(n, r, Zy(e, t));
  i.push([r, "text/xml"]);
  s.push([r, "StylesFile"]);
  r = "meta.xml";
  qt(n, r, Bt + us());
  i.push([r, "text/xml"]);
  s.push([r, "MetadataFile"]);
  r = "manifest.rdf";
  qt(n, r, cs(s));
  i.push([r, "application/rdf+xml"]);
  r = "META-INF/manifest.xml";
  qt(n, r, as(i));
  return n;
}
/*! sheetjs (C) 2013-present SheetJS -- http://sheetjs.com */
function n_(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function r_(e) {
  if (typeof TextDecoder != "undefined") {
    return new TextDecoder().decode(e);
  } else {
    return fn(D(e));
  }
}
function i_(e) {
  if (typeof TextEncoder != "undefined") {
    return new TextEncoder().encode(e);
  } else {
    return A(mn(e));
  }
}
function s_(e, t) {
  e: for (var n = 0; n <= e.length - t.length; ++n) {
    for (var r = 0; r < t.length; ++r) {
      if (e[n + r] != t[r]) {
        continue e;
      }
    }
    return true;
  }
  return false;
}
function a_(e) {
  var t = e.reduce(function (e, t) {
    return e + t.length;
  }, 0);
  var n = new Uint8Array(t);
  var r = 0;
  e.forEach(function (e) {
    n.set(e, r);
    r += e.length;
  });
  return n;
}
function o_(e) {
  e -= (e >> 1) & 1431655765;
  e = (e & 858993459) + ((e >> 2) & 858993459);
  return (((e + (e >> 4)) & 252645135) * 16843009) >>> 24;
}
function l_(e, t) {
  var n = ((e[t + 15] & 127) << 7) | (e[t + 14] >> 1);
  var r = e[t + 14] & 1;
  for (var i = t + 13; i >= t; --i) {
    r = r * 256 + e[i];
  }
  return (e[t + 15] & 128 ? -r : r) * Math.pow(10, n - 6176);
}
function c_(e, t, n) {
  var r =
    Math.floor(n == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(n))) + 6176 - 20;
  var i = n / Math.pow(10, r - 6176);
  e[t + 15] |= r >> 7;
  e[t + 14] |= (r & 127) << 1;
  for (var s = 0; i >= 1; ++s, i /= 256) {
    e[t + s] = i & 255;
  }
  e[t + 15] |= n >= 0 ? 0 : 128;
}
function u_(e, t) {
  var n = t ? t[0] : 0;
  var r = e[n] & 127;
  e: if (e[n++] >= 128) {
    r |= (e[n] & 127) << 7;
    if (e[n++] < 128) {
      break e;
    }
    r |= (e[n] & 127) << 14;
    if (e[n++] < 128) {
      break e;
    }
    r |= (e[n] & 127) << 21;
    if (e[n++] < 128) {
      break e;
    }
    r += (e[n] & 127) * Math.pow(2, 28);
    ++n;
    if (e[n++] < 128) {
      break e;
    }
    r += (e[n] & 127) * Math.pow(2, 35);
    ++n;
    if (e[n++] < 128) {
      break e;
    }
    r += (e[n] & 127) * Math.pow(2, 42);
    ++n;
    if (e[n++] < 128) {
      break e;
    }
  }
  if (t) {
    t[0] = n;
  }
  return r;
}
function d_(e) {
  var t = new Uint8Array(7);
  t[0] = e & 127;
  var n = 1;
  e: if (e > 127) {
    t[n - 1] |= 128;
    t[n] = (e >> 7) & 127;
    ++n;
    if (e <= 16383) {
      break e;
    }
    t[n - 1] |= 128;
    t[n] = (e >> 14) & 127;
    ++n;
    if (e <= 2097151) {
      break e;
    }
    t[n - 1] |= 128;
    t[n] = (e >> 21) & 127;
    ++n;
    if (e <= 268435455) {
      break e;
    }
    t[n - 1] |= 128;
    t[n] = ((e / 256) >>> 21) & 127;
    ++n;
    if (e <= 34359738367) {
      break e;
    }
    t[n - 1] |= 128;
    t[n] = ((e / 65536) >>> 21) & 127;
    ++n;
    if (e <= 4398046511103) {
      break e;
    }
    t[n - 1] |= 128;
    t[n] = ((e / 16777216) >>> 21) & 127;
    ++n;
  }
  return t.slice(0, n);
}
function p_(e) {
  var t = 0;
  var n = e[t] & 127;
  e: if (e[t++] >= 128) {
    n |= (e[t] & 127) << 7;
    if (e[t++] < 128) {
      break e;
    }
    n |= (e[t] & 127) << 14;
    if (e[t++] < 128) {
      break e;
    }
    n |= (e[t] & 127) << 21;
    if (e[t++] < 128) {
      break e;
    }
    n |= (e[t] & 127) << 28;
  }
  return n;
}
function h_(e) {
  var t = [];
  var n = [0];
  while (n[0] < e.length) {
    var r = n[0];
    var i = u_(e, n);
    var s = i & 7;
    i = Math.floor(i / 8);
    var a;
    var o = 0;
    if (i == 0) {
      break;
    }
    switch (s) {
      case 0:
        var l = n[0];
        while (e[n[0]++] >= 128);
        a = e.slice(l, n[0]);
        break;
      case 5:
        o = 4;
        a = e.slice(n[0], n[0] + o);
        n[0] += o;
        break;
      case 1:
        o = 8;
        a = e.slice(n[0], n[0] + o);
        n[0] += o;
        break;
      case 2:
        o = u_(e, n);
        a = e.slice(n[0], n[0] + o);
        n[0] += o;
        break;
      case 3:
      case 4:
      default:
        throw new Error(`PB Type ${s} for Field ${i} at offset ${r}`);
    }
    var c = {
      data: a,
      type: s,
    };
    if (t[i] == null) {
      t[i] = [c];
    } else {
      t[i].push(c);
    }
  }
  return t;
}
function f_(e) {
  var t = [];
  e.forEach(function (e, n) {
    e.forEach(function (e) {
      if (e.data) {
        t.push(d_(n * 8 + e.type));
        if (e.type == 2) {
          t.push(d_(e.data.length));
        }
        t.push(e.data);
      }
    });
  });
  return a_(t);
}
function m_(e, t) {
  return (
    (e == null
      ? undefined
      : e.map(function (e) {
          return t(e.data);
        })) || []
  );
}
function g_(e) {
  var t;
  var n = [];
  var r = [0];
  while (r[0] < e.length) {
    var i = u_(e, r);
    var s = h_(e.slice(r[0], r[0] + i));
    r[0] += i;
    var a = {
      id: p_(s[1][0].data),
      messages: [],
    };
    s[2].forEach(function (t) {
      var n = h_(t.data);
      var i = p_(n[3][0].data);
      a.messages.push({
        meta: n,
        data: e.slice(r[0], r[0] + i),
      });
      r[0] += i;
    });
    if ((t = s[3]) == null ? undefined : t[0]) {
      a.merge = p_(s[3][0].data) >>> 0 > 0;
    }
    n.push(a);
  }
  return n;
}
function y_(e) {
  var t = [];
  e.forEach(function (e) {
    var n = [];
    n[1] = [
      {
        data: d_(e.id),
        type: 0,
      },
    ];
    n[2] = [];
    if (e.merge != null) {
      n[3] = [
        {
          data: d_(+!!e.merge),
          type: 0,
        },
      ];
    }
    var r = [];
    e.messages.forEach(function (e) {
      r.push(e.data);
      e.meta[3] = [
        {
          type: 0,
          data: d_(e.data.length),
        },
      ];
      n[2].push({
        data: f_(e.meta),
        type: 2,
      });
    });
    var i = f_(n);
    t.push(d_(i.length));
    t.push(i);
    r.forEach(function (e) {
      return t.push(e);
    });
  });
  return a_(t);
}
function __(e, t) {
  if (e != 0) {
    throw new Error(`Unexpected Snappy chunk type ${e}`);
  }
  var n = [0];
  var r = u_(t, n);
  var i = [];
  while (n[0] < t.length) {
    var s = t[n[0]] & 3;
    if (s != 0) {
      var a = 0;
      var o = 0;
      if (s == 1) {
        o = 4 + ((t[n[0]] >> 2) & 7);
        a = (t[n[0]++] & 224) << 3;
        a |= t[n[0]++];
      } else {
        o = 1 + (t[n[0]++] >> 2);
        if (s == 2) {
          a = t[n[0]] | (t[n[0] + 1] << 8);
          n[0] += 2;
        } else {
          a =
            (t[n[0]] |
              (t[n[0] + 1] << 8) |
              (t[n[0] + 2] << 16) |
              (t[n[0] + 3] << 24)) >>>
            0;
          n[0] += 4;
        }
      }
      i = [a_(i)];
      if (a == 0) {
        throw new Error("Invalid offset 0");
      }
      if (a > i[0].length) {
        throw new Error("Invalid offset beyond length");
      }
      if (o >= a) {
        i.push(i[0].slice(-a));
        o -= a;
        while (o >= i[i.length - 1].length) {
          i.push(i[i.length - 1]);
          o -= i[i.length - 1].length;
        }
      }
      i.push(i[0].slice(-a, -a + o));
    } else {
      var l = t[n[0]++] >> 2;
      if (l < 60) {
        ++l;
      } else {
        var c = l - 59;
        l = t[n[0]];
        if (c > 1) {
          l |= t[n[0] + 1] << 8;
        }
        if (c > 2) {
          l |= t[n[0] + 2] << 16;
        }
        if (c > 3) {
          l |= t[n[0] + 3] << 24;
        }
        l >>>= 0;
        l++;
        n[0] += c;
      }
      i.push(t.slice(n[0], n[0] + l));
      n[0] += l;
    }
  }
  var u = a_(i);
  if (u.length != r) {
    throw new Error(`Unexpected length: ${u.length} != ${r}`);
  }
  return u;
}
function w_(e) {
  var t = [];
  var n = 0;
  while (n < e.length) {
    var r = e[n++];
    var i = e[n] | (e[n + 1] << 8) | (e[n + 2] << 16);
    n += 3;
    t.push(__(r, e.slice(n, n + i)));
    n += i;
  }
  if (n !== e.length) {
    throw new Error("data is not a valid framed stream!");
  }
  return a_(t);
}
function b_(e) {
  var t = [];
  var n = 0;
  while (n < e.length) {
    var r = Math.min(e.length - n, 268435455);
    var i = new Uint8Array(4);
    t.push(i);
    var s = d_(r);
    var a = s.length;
    t.push(s);
    if (r <= 60) {
      a++;
      t.push(new Uint8Array([(r - 1) << 2]));
    } else if (r <= 256) {
      a += 2;
      t.push(new Uint8Array([240, (r - 1) & 255]));
    } else if (r <= 65536) {
      a += 3;
      t.push(new Uint8Array([244, (r - 1) & 255, ((r - 1) >> 8) & 255]));
    } else if (r <= 16777216) {
      a += 4;
      t.push(
        new Uint8Array([
          248,
          (r - 1) & 255,
          ((r - 1) >> 8) & 255,
          ((r - 1) >> 16) & 255,
        ]),
      );
    } else if (r <= 4294967296) {
      a += 5;
      t.push(
        new Uint8Array([
          252,
          (r - 1) & 255,
          ((r - 1) >> 8) & 255,
          ((r - 1) >> 16) & 255,
          ((r - 1) >>> 24) & 255,
        ]),
      );
    }
    t.push(e.slice(n, n + r));
    a += r;
    i[0] = 0;
    i[1] = a & 255;
    i[2] = (a >> 8) & 255;
    i[3] = (a >> 16) & 255;
    n += r;
  }
  return a_(t);
}
function v_(e, t, n, r) {
  var i;
  var s = n_(e);
  var a = s.getUint32(4, true);
  var o = (r > 1 ? 12 : 8) + o_(a & (r > 1 ? 3470 : 398)) * 4;
  var l = -1;
  var c = -1;
  var u = NaN;
  var d = new Date(2001, 0, 1);
  if (a & 512) {
    l = s.getUint32(o, true);
    o += 4;
  }
  o += o_(a & (r > 1 ? 12288 : 4096)) * 4;
  if (a & 16) {
    c = s.getUint32(o, true);
    o += 4;
  }
  if (a & 32) {
    u = s.getFloat64(o, true);
    o += 8;
  }
  if (a & 64) {
    d.setTime(d.getTime() + s.getFloat64(o, true) * 1000);
    o += 8;
  }
  switch (e[2]) {
    case 0:
      break;
    case 2:
      i = {
        t: "n",
        v: u,
      };
      break;
    case 3:
      i = {
        t: "s",
        v: t[c],
      };
      break;
    case 5:
      i = {
        t: "d",
        v: d,
      };
      break;
    case 6:
      i = {
        t: "b",
        v: u > 0,
      };
      break;
    case 7:
      i = {
        t: "n",
        v: u / 86400,
      };
      break;
    case 8:
      i = {
        t: "e",
        v: 0,
      };
      break;
    case 9:
      if (l > -1) {
        i = {
          t: "s",
          v: n[l],
        };
      } else if (c > -1) {
        i = {
          t: "s",
          v: t[c],
        };
      } else {
        if (isNaN(u)) {
          throw new Error(`Unsupported cell type ${e.slice(0, 4)}`);
        }
        i = {
          t: "n",
          v: u,
        };
      }
      break;
    default:
      throw new Error(`Unsupported cell type ${e.slice(0, 4)}`);
  }
  return i;
}
function k_(e, t, n) {
  var r;
  var i = n_(e);
  var s = i.getUint32(8, true);
  var a = 12;
  var o = -1;
  var l = -1;
  var c = NaN;
  var u = NaN;
  var d = new Date(2001, 0, 1);
  if (s & 1) {
    c = l_(e, a);
    a += 16;
  }
  if (s & 2) {
    u = i.getFloat64(a, true);
    a += 8;
  }
  if (s & 4) {
    d.setTime(d.getTime() + i.getFloat64(a, true) * 1000);
    a += 8;
  }
  if (s & 8) {
    l = i.getUint32(a, true);
    a += 4;
  }
  if (s & 16) {
    o = i.getUint32(a, true);
    a += 4;
  }
  switch (e[1]) {
    case 0:
      break;
    case 2:
      r = {
        t: "n",
        v: c,
      };
      break;
    case 3:
      r = {
        t: "s",
        v: t[l],
      };
      break;
    case 5:
      r = {
        t: "d",
        v: d,
      };
      break;
    case 6:
      r = {
        t: "b",
        v: u > 0,
      };
      break;
    case 7:
      r = {
        t: "n",
        v: u / 86400,
      };
      break;
    case 8:
      r = {
        t: "e",
        v: 0,
      };
      break;
    case 9:
      if (!(o > -1)) {
        throw new Error(
          `Unsupported cell type ${e[1]} : ${s & 31} : ${e.slice(0, 4)}`,
        );
      }
      r = {
        t: "s",
        v: n[o],
      };
      break;
    case 10:
      r = {
        t: "n",
        v: c,
      };
      break;
    default:
      throw new Error(
        `Unsupported cell type ${e[1]} : ${s & 31} : ${e.slice(0, 4)}`,
      );
  }
  return r;
}
function S_(e, t) {
  var n = new Uint8Array(32);
  var r = n_(n);
  var i = 12;
  var s = 0;
  n[0] = 5;
  switch (e.t) {
    case "n":
      n[1] = 2;
      c_(n, i, e.v);
      s |= 1;
      i += 16;
      break;
    case "b":
      n[1] = 6;
      r.setFloat64(i, e.v ? 1 : 0, true);
      s |= 2;
      i += 8;
      break;
    case "s":
      if (t.indexOf(e.v) == -1) {
        throw new Error(`Value ${e.v} missing from SST!`);
      }
      n[1] = 3;
      r.setUint32(i, t.indexOf(e.v), true);
      s |= 8;
      i += 4;
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  r.setUint32(8, s, true);
  return n.slice(0, i);
}
function x_(e, t) {
  var n = new Uint8Array(32);
  var r = n_(n);
  var i = 12;
  var s = 0;
  n[0] = 3;
  switch (e.t) {
    case "n":
      n[2] = 2;
      r.setFloat64(i, e.v, true);
      s |= 32;
      i += 8;
      break;
    case "b":
      n[2] = 6;
      r.setFloat64(i, e.v ? 1 : 0, true);
      s |= 32;
      i += 8;
      break;
    case "s":
      if (t.indexOf(e.v) == -1) {
        throw new Error(`Value ${e.v} missing from SST!`);
      }
      n[2] = 3;
      r.setUint32(i, t.indexOf(e.v), true);
      s |= 16;
      i += 4;
      break;
    default:
      throw "unsupported cell type " + e.t;
  }
  r.setUint32(4, s, true);
  return n.slice(0, i);
}
function C_(e, t, n) {
  switch (e[0]) {
    case 0:
    case 1:
    case 2:
    case 3:
      return v_(e, t, n, e[0]);
    case 5:
      return k_(e, t, n);
    default:
      throw new Error(`Unsupported payload version ${e[0]}`);
  }
}
function E_(e) {
  var t = h_(e);
  return u_(t[1][0].data);
}
function I_(e, t) {
  var n = h_(t.data);
  var r = p_(n[1][0].data);
  var i = n[3];
  var s = [];
  (i || []).forEach(function (t) {
    var n = h_(t.data);
    var i = p_(n[1][0].data) >>> 0;
    switch (r) {
      case 1:
        s[i] = r_(n[3][0].data);
        break;
      case 8:
        var a = e[E_(n[9][0].data)][0];
        var o = h_(a.data);
        var l = e[E_(o[1][0].data)][0];
        var c = p_(l.meta[1][0].data);
        if (c != 2001) {
          throw new Error(`2000 unexpected reference to ${c}`);
        }
        var u = h_(l.data);
        s[i] = u[3]
          .map(function (e) {
            return r_(e.data);
          })
          .join("");
        break;
    }
  });
  return s;
}
function T_(e, t) {
  var n;
  var r;
  var i;
  var s;
  var a;
  var o;
  var l;
  var c;
  var u;
  var d;
  var p;
  var h;
  var f;
  var m;
  var g;
  var y;
  var _ = h_(e);
  var w = p_(_[1][0].data) >>> 0;
  var b = p_(_[2][0].data) >>> 0;
  var v =
    (((r = (n = _[8]) == null ? undefined : n[0]) == null
      ? undefined
      : r.data) &&
      p_(_[8][0].data) > 0) ||
    false;
  if (
    ((s = (i = _[7]) == null ? undefined : i[0]) == null
      ? undefined
      : s.data) &&
    t != 0
  ) {
    g =
      (o = (a = _[7]) == null ? undefined : a[0]) == null ? undefined : o.data;
    y =
      (c = (l = _[6]) == null ? undefined : l[0]) == null ? undefined : c.data;
  } else {
    if (
      !((d = (u = _[4]) == null ? undefined : u[0]) == null
        ? undefined
        : d.data) ||
      t == 1
    ) {
      throw `NUMBERS Tile missing ${t} cell storage`;
    }
    g =
      (h = (p = _[4]) == null ? undefined : p[0]) == null ? undefined : h.data;
    y =
      (m = (f = _[3]) == null ? undefined : f[0]) == null ? undefined : m.data;
  }
  var k = v ? 4 : 1;
  var S = n_(g);
  var x = [];
  for (var C = 0; C < g.length / 2; ++C) {
    var E = S.getUint16(C * 2, true);
    if (E < 65535) {
      x.push([C, E]);
    }
  }
  if (x.length != b) {
    throw `Expected ${b} cells, found ${x.length}`;
  }
  var I = [];
  for (C = 0; C < x.length - 1; ++C) {
    I[x[C][0]] = y.subarray(x[C][1] * k, x[C + 1][1] * k);
  }
  if (x.length >= 1) {
    I[x[x.length - 1][0]] = y.subarray(x[x.length - 1][1] * k);
  }
  return {
    R: w,
    cells: I,
  };
}
function A_(e, t) {
  var n;
  var r = h_(t.data);
  var i = ((n = r == null ? undefined : r[7]) == null ? undefined : n[0])
    ? p_(r[7][0].data) >>> 0 > 0
      ? 1
      : 0
    : -1;
  var s = m_(r[5], function (e) {
    return T_(e, i);
  });
  return {
    nrows: p_(r[4][0].data) >>> 0,
    data: s.reduce(function (e, t) {
      e[t.R] ||= [];
      t.cells.forEach(function (n, r) {
        if (e[t.R][r]) {
          throw new Error(`Duplicate cell r=${t.R} c=${r}`);
        }
        e[t.R][r] = n;
      });
      return e;
    }, []),
  };
}
function P_(e, t, n) {
  var r;
  var i = h_(t.data);
  var s = {
    s: {
      r: 0,
      c: 0,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  s.e.r = (p_(i[6][0].data) >>> 0) - 1;
  if (s.e.r < 0) {
    throw new Error(`Invalid row varint ${i[6][0].data}`);
  }
  s.e.c = (p_(i[7][0].data) >>> 0) - 1;
  if (s.e.c < 0) {
    throw new Error(`Invalid col varint ${i[7][0].data}`);
  }
  n["!ref"] = qr(s);
  var a = h_(i[4][0].data);
  var o = I_(e, e[E_(a[4][0].data)][0]);
  var l = ((r = a[17]) == null ? undefined : r[0])
    ? I_(e, e[E_(a[17][0].data)][0])
    : [];
  var c = h_(a[3][0].data);
  var u = 0;
  c[1].forEach(function (t) {
    var r = h_(t.data);
    var i = e[E_(r[2][0].data)][0];
    var s = p_(i.meta[1][0].data);
    if (s != 6002) {
      throw new Error(`6001 unexpected reference to ${s}`);
    }
    var a = A_(e, i);
    a.data.forEach(function (e, t) {
      e.forEach(function (e, r) {
        var i = Rr({
          r: u + t,
          c: r,
        });
        var s = C_(e, o, l);
        if (s) {
          n[i] = s;
        }
      });
    });
    u += a.nrows;
  });
}
function D_(e, t) {
  var n = h_(t.data);
  var r = {
    "!ref": "A1",
  };
  var i = e[E_(n[2][0].data)];
  var s = p_(i[0].meta[1][0].data);
  if (s != 6001) {
    throw new Error(`6000 unexpected reference to ${s}`);
  }
  P_(e, i[0], r);
  return r;
}
function M_(e, t) {
  var n;
  var r = h_(t.data);
  var i = {
    name: ((n = r[1]) == null ? undefined : n[0]) ? r_(r[1][0].data) : "",
    sheets: [],
  };
  var s = m_(r[2], E_);
  s.forEach(function (t) {
    e[t].forEach(function (t) {
      var n = p_(t.meta[1][0].data);
      if (n == 6000) {
        i.sheets.push(D_(e, t));
      }
    });
  });
  return i;
}
function O_(e, t) {
  var n = Pw();
  var r = h_(t.data);
  var i = m_(r[1], E_);
  i.forEach(function (t) {
    e[t].forEach(function (t) {
      var r = p_(t.meta[1][0].data);
      if (r == 2) {
        var i = M_(e, t);
        i.sheets.forEach(function (e, t) {
          Dw(n, e, t == 0 ? i.name : i.name + "_" + t, true);
        });
      }
    });
  });
  if (n.SheetNames.length == 0) {
    throw new Error("Empty NUMBERS file");
  }
  return n;
}
function L_(e) {
  var t;
  var n;
  var r;
  var i;
  var s = {};
  var a = [];
  e.FullPaths.forEach(function (e) {
    if (e.match(/\.iwpv2/)) {
      throw new Error("Unsupported password protection");
    }
  });
  e.FileIndex.forEach(function (e) {
    if (e.name.match(/\.iwa$/)) {
      var t;
      var n;
      try {
        t = w_(e.content);
      } catch (r) {
        return console.log("?? " + e.content.length + " " + (r.message || r));
      }
      try {
        n = g_(t);
      } catch (r) {
        return console.log("## " + (r.message || r));
      }
      n.forEach(function (e) {
        s[e.id] = e.messages;
        a.push(e.id);
      });
    }
  });
  if (!a.length) {
    throw new Error("File has no messages");
  }
  var o =
    ((i =
      (r =
        (n = (t = s == null ? undefined : s[1]) == null ? undefined : t[0]) ==
        null
          ? undefined
          : n.meta) == null
        ? undefined
        : r[1]) == null
      ? undefined
      : i[0].data) &&
    p_(s[1][0].meta[1][0].data) == 1 &&
    s[1][0];
  if (!o) {
    a.forEach(function (e) {
      s[e].forEach(function (e) {
        var t = p_(e.meta[1][0].data) >>> 0;
        if (t == 1) {
          if (o) {
            throw new Error("Document has multiple roots");
          }
          o = e;
        }
      });
    });
  }
  if (!o) {
    throw new Error("Cannot find Document root");
  }
  return O_(s, o);
}
function R_(e, t, n) {
  var r;
  var i;
  var s;
  var a;
  if (
    !((r = e[6]) == null ? undefined : r[0]) ||
    !((i = e[7]) == null ? undefined : i[0])
  ) {
    throw "Mutation only works on post-BNC storages!";
  }
  var o =
    (((a = (s = e[8]) == null ? undefined : s[0]) == null
      ? undefined
      : a.data) &&
      p_(e[8][0].data) > 0) ||
    false;
  if (o) {
    throw "Math only works with normal offsets";
  }
  var l = 0;
  var c = n_(e[7][0].data);
  var u = 0;
  var d = [];
  var p = n_(e[4][0].data);
  var h = 0;
  var f = [];
  for (var m = 0; m < t.length; ++m) {
    if (t[m] != null) {
      var g;
      var y;
      c.setUint16(m * 2, u, true);
      p.setUint16(m * 2, h, true);
      switch (typeof t[m]) {
        case "string":
          g = S_(
            {
              t: "s",
              v: t[m],
            },
            n,
          );
          y = x_(
            {
              t: "s",
              v: t[m],
            },
            n,
          );
          break;
        case "number":
          g = S_(
            {
              t: "n",
              v: t[m],
            },
            n,
          );
          y = x_(
            {
              t: "n",
              v: t[m],
            },
            n,
          );
          break;
        case "boolean":
          g = S_(
            {
              t: "b",
              v: t[m],
            },
            n,
          );
          y = x_(
            {
              t: "b",
              v: t[m],
            },
            n,
          );
          break;
        default:
          throw new Error("Unsupported value " + t[m]);
      }
      d.push(g);
      u += g.length;
      f.push(y);
      h += y.length;
      ++l;
    } else {
      c.setUint16(m * 2, 65535, true);
      p.setUint16(m * 2, 65535);
    }
  }
  for (e[2][0].data = d_(l); m < e[7][0].data.length / 2; ++m) {
    c.setUint16(m * 2, 65535, true);
    p.setUint16(m * 2, 65535, true);
  }
  e[6][0].data = a_(d);
  e[3][0].data = a_(f);
  return l;
}
function N_(e, t) {
  if (!t || !t.numbers) {
    throw new Error("Must pass a `numbers` option -- check the README");
  }
  var n = e.Sheets[e.SheetNames[0]];
  if (e.SheetNames.length > 1) {
    console.error("The Numbers writer currently writes only the first table");
  }
  var r = Nr(n["!ref"]);
  r.s.r = r.s.c = 0;
  var i = false;
  if (r.e.c > 9) {
    i = true;
    r.e.c = 9;
  }
  if (r.e.r > 49) {
    i = true;
    r.e.r = 49;
  }
  if (i) {
    console.error(`The Numbers writer is currently limited to ${qr(r)}`);
  }
  var s = bw(n, {
    range: r,
    header: 1,
  });
  var a = ["~Sh33tJ5~"];
  s.forEach(function (e) {
    return e.forEach(function (e) {
      if (typeof e == "string") {
        a.push(e);
      }
    });
  });
  var o = {};
  var l = [];
  var c = Ze.read(t.numbers, {
    type: "base64",
  });
  c.FileIndex.map(function (e, t) {
    return [e, c.FullPaths[t]];
  }).forEach(function (e) {
    var t = e[0];
    var n = e[1];
    if (t.type == 2 && t.name.match(/\.iwa/)) {
      var r = t.content;
      var i = w_(r);
      var s = g_(i);
      s.forEach(function (e) {
        l.push(e.id);
        o[e.id] = {
          deps: [],
          location: n,
          type: p_(e.messages[0].meta[1][0].data),
        };
      });
    }
  });
  l.sort(function (e, t) {
    return e - t;
  });
  var u = l
    .filter(function (e) {
      return e > 1;
    })
    .map(function (e) {
      return [e, d_(e)];
    });
  c.FileIndex.map(function (e, t) {
    return [e, c.FullPaths[t]];
  }).forEach(function (e) {
    var t = e[0];
    e[1];
    if (t.name.match(/\.iwa/)) {
      var n = g_(w_(t.content));
      n.forEach(function (e) {
        e.messages.forEach(function (t) {
          u.forEach(function (t) {
            if (
              e.messages.some(function (e) {
                return p_(e.meta[1][0].data) != 11006 && s_(e.data, t[1]);
              })
            ) {
              o[t[0]].deps.push(e.id);
            }
          });
        });
      });
    }
  });
  var d;
  var p = Ze.find(c, o[1].location);
  for (var h = g_(w_(p.content)), f = 0; f < h.length; ++f) {
    var m = h[f];
    if (m.id == 1) {
      d = m;
    }
  }
  var g = E_(h_(d.messages[0].data)[1][0].data);
  p = Ze.find(c, o[g].location);
  h = g_(w_(p.content));
  f = 0;
  for (; f < h.length; ++f) {
    m = h[f];
    if (m.id == g) {
      d = m;
    }
  }
  g = E_(h_(d.messages[0].data)[2][0].data);
  p = Ze.find(c, o[g].location);
  h = g_(w_(p.content));
  f = 0;
  for (; f < h.length; ++f) {
    m = h[f];
    if (m.id == g) {
      d = m;
    }
  }
  g = E_(h_(d.messages[0].data)[2][0].data);
  p = Ze.find(c, o[g].location);
  h = g_(w_(p.content));
  f = 0;
  for (; f < h.length; ++f) {
    m = h[f];
    if (m.id == g) {
      d = m;
    }
  }
  var y = h_(d.messages[0].data);
  y[6][0].data = d_(r.e.r + 1);
  y[7][0].data = d_(r.e.c + 1);
  var _ = E_(y[46][0].data);
  var w = Ze.find(c, o[_].location);
  for (var b = g_(w_(w.content)), v = 0; v < b.length; ++v) {
    if (b[v].id == _) {
      break;
    }
  }
  if (b[v].id != _) {
    throw "Bad ColumnRowUIDMapArchive";
  }
  var k = h_(b[v].messages[0].data);
  k[1] = [];
  k[2] = [];
  k[3] = [];
  for (var S = 0; S <= r.e.c; ++S) {
    var x = [];
    x[1] = x[2] = [
      {
        type: 0,
        data: d_(S + 420690),
      },
    ];
    k[1].push({
      type: 2,
      data: f_(x),
    });
    k[2].push({
      type: 0,
      data: d_(S),
    });
    k[3].push({
      type: 0,
      data: d_(S),
    });
  }
  k[4] = [];
  k[5] = [];
  k[6] = [];
  for (var C = 0; C <= r.e.r; ++C) {
    x = [];
    x[1] = x[2] = [
      {
        type: 0,
        data: d_(C + 726270),
      },
    ];
    k[4].push({
      type: 2,
      data: f_(x),
    });
    k[5].push({
      type: 0,
      data: d_(C),
    });
    k[6].push({
      type: 0,
      data: d_(C),
    });
  }
  b[v].messages[0].data = f_(k);
  w.content = b_(y_(b));
  w.size = w.content.length;
  delete y[46];
  var E = h_(y[4][0].data);
  E[7][0].data = d_(r.e.r + 1);
  var I = h_(E[1][0].data);
  var T = E_(I[2][0].data);
  w = Ze.find(c, o[T].location);
  b = g_(w_(w.content));
  if (b[0].id != T) {
    throw "Bad HeaderStorageBucket";
  }
  var A = h_(b[0].messages[0].data);
  for (C = 0; C < s.length; ++C) {
    var P = h_(A[2][0].data);
    P[1][0].data = d_(C);
    P[4][0].data = d_(s[C].length);
    A[2][C] = {
      type: A[2][0].type,
      data: f_(P),
    };
  }
  b[0].messages[0].data = f_(A);
  w.content = b_(y_(b));
  w.size = w.content.length;
  var D = E_(E[2][0].data);
  w = Ze.find(c, o[D].location);
  b = g_(w_(w.content));
  if (b[0].id != D) {
    throw "Bad HeaderStorageBucket";
  }
  A = h_(b[0].messages[0].data);
  S = 0;
  for (; S <= r.e.c; ++S) {
    P = h_(A[2][0].data);
    P[1][0].data = d_(S);
    P[4][0].data = d_(r.e.r + 1);
    A[2][S] = {
      type: A[2][0].type,
      data: f_(P),
    };
  }
  b[0].messages[0].data = f_(A);
  w.content = b_(y_(b));
  w.size = w.content.length;
  var M = E_(E[4][0].data);
  (function () {
    var e;
    var t = Ze.find(c, o[M].location);
    for (var n = g_(w_(t.content)), r = 0; r < n.length; ++r) {
      var i = n[r];
      if (i.id == M) {
        e = i;
      }
    }
    var s = h_(e.messages[0].data);
    s[3] = [];
    var l = [];
    a.forEach(function (e, t) {
      l[1] = [
        {
          type: 0,
          data: d_(t),
        },
      ];
      l[2] = [
        {
          type: 0,
          data: d_(1),
        },
      ];
      l[3] = [
        {
          type: 2,
          data: i_(e),
        },
      ];
      s[3].push({
        type: 2,
        data: f_(l),
      });
    });
    e.messages[0].data = f_(s);
    var u = y_(n);
    var d = b_(u);
    t.content = d;
    t.size = t.content.length;
  })();
  var O = h_(E[3][0].data);
  var L = O[1][0];
  delete O[2];
  var R = h_(L.data);
  var N = E_(R[2][0].data);
  (function () {
    var e;
    var t = Ze.find(c, o[N].location);
    for (var n = g_(w_(t.content)), i = 0; i < n.length; ++i) {
      var l = n[i];
      if (l.id == N) {
        e = l;
      }
    }
    var u = h_(e.messages[0].data);
    delete u[6];
    delete O[7];
    var d = new Uint8Array(u[5][0].data);
    u[5] = [];
    var p = 0;
    for (var h = 0; h <= r.e.r; ++h) {
      var f = h_(d);
      p += R_(f, s[h], a);
      f[1][0].data = d_(h);
      u[5].push({
        data: f_(f),
        type: 2,
      });
    }
    u[1] = [
      {
        type: 0,
        data: d_(r.e.c + 1),
      },
    ];
    u[2] = [
      {
        type: 0,
        data: d_(r.e.r + 1),
      },
    ];
    u[3] = [
      {
        type: 0,
        data: d_(p),
      },
    ];
    u[4] = [
      {
        type: 0,
        data: d_(r.e.r + 1),
      },
    ];
    e.messages[0].data = f_(u);
    var m = y_(n);
    var g = b_(m);
    t.content = g;
    t.size = t.content.length;
  })();
  L.data = f_(R);
  E[3][0].data = f_(O);
  y[4][0].data = f_(E);
  d.messages[0].data = f_(y);
  var q = y_(h);
  var j = b_(q);
  p.content = j;
  p.size = p.content.length;
  return c;
}
function q_(e) {
  return function (t) {
    for (var n = 0; n != e.length; ++n) {
      var r = e[n];
      if (t[r[0]] === undefined) {
        t[r[0]] = r[1];
      }
      if (r[2] === "n") {
        t[r[0]] = Number(t[r[0]]);
      }
    }
  };
}
function j_(e) {
  q_([
    ["cellNF", false],
    ["cellHTML", true],
    ["cellFormula", true],
    ["cellStyles", false],
    ["cellText", true],
    ["cellDates", false],
    ["sheetStubs", false],
    ["sheetRows", 0, "n"],
    ["bookDeps", false],
    ["bookSheets", false],
    ["bookProps", false],
    ["bookFiles", false],
    ["bookVBA", false],
    ["password", ""],
    ["WTF", false],
  ])(e);
}
function F_(e) {
  q_([
    ["cellDates", false],
    ["bookSST", false],
    ["bookType", "xlsx"],
    ["compression", false],
    ["WTF", false],
  ])(e);
}
function U_(e) {
  if (Zi.WS.indexOf(e) > -1) {
    return "sheet";
  } else if (Zi.CS && e == Zi.CS) {
    return "chart";
  } else if (Zi.DS && e == Zi.DS) {
    return "dialog";
  } else if (Zi.MS && e == Zi.MS) {
    return "macro";
  } else if (e && e.length) {
    return e;
  } else {
    return "sheet";
  }
}
function B_(e, t) {
  if (!e) {
    return 0;
  }
  try {
    e = t.map(function (t) {
      t.id ||= t.strRelID;
      return [t.name, e["!id"][t.id].Target, U_(e["!id"][t.id].Type)];
    });
  } catch (n) {
    return null;
  }
  if (e && e.length !== 0) {
    return e;
  } else {
    return null;
  }
}
function $_(e, t, n, r, i, s, a, o, l, c, u, d) {
  try {
    s[r] = ts(Lt(e, n, true), t);
    var p;
    var h = Ot(e, t);
    switch (o) {
      case "sheet":
        p = mg(h, t, i, l, s[r], c, u, d);
        break;
      case "chart":
        p = gg(h, t, i, l, s[r], c, u, d);
        if (!p || !p["!drawel"]) {
          break;
        }
        var f = Ut(p["!drawel"].Target, t);
        var m = es(f);
        var g = rd(Lt(e, f, true), ts(Lt(e, m, true), f));
        var y = Ut(g, f);
        var _ = es(y);
        p = qm(Lt(e, y, true), y, l, ts(Lt(e, _, true), y), c, p);
        break;
      case "macro":
        p = yg(h, t, i, l, s[r], c, u, d);
        break;
      case "dialog":
        p = _g(h, t, i, l, s[r], c, u, d);
        break;
      default:
        throw new Error("Unrecognized sheet type " + o);
    }
    a[r] = p;
    var w = [];
    if (s && s[r]) {
      st(s[r]).forEach(function (n) {
        var i = "";
        if (s[r][n].Type == Zi.CMNT) {
          i = Ut(s[r][n].Target, t);
          var a = kg(Ot(e, i, true), i, l);
          if (!a || !a.length) {
            return;
          }
          ad(p, a, false);
        }
        if (s[r][n].Type == Zi.TCMNT) {
          i = Ut(s[r][n].Target, t);
          w = w.concat(cd(Ot(e, i, true), l));
        }
      });
    }
    if (w && w.length) {
      ad(p, w, true, l.people || []);
    }
  } catch (b) {
    if (l.WTF) {
      throw b;
    }
  }
}
function V_(e) {
  if (e.charAt(0) == "/") {
    return e.slice(1);
  } else {
    return e;
  }
}
function z_(e, t) {
  Ke();
  t = t || {};
  j_(t);
  if (Dt(e, "META-INF/manifest.xml")) {
    return Yy(e, t);
  }
  if (Dt(e, "objectdata.xml")) {
    return Yy(e, t);
  }
  if (Dt(e, "Index/Document.iwa")) {
    if (typeof Uint8Array == "undefined") {
      throw new Error("NUMBERS file parsing requires Uint8Array support");
    }
    if (typeof L_ != "undefined") {
      if (e.FileIndex) {
        return L_(e);
      }
      var n = Ze.utils.cfb_new();
      Nt(e).forEach(function (t) {
        qt(n, t, Rt(e, t));
      });
      return L_(n);
    }
    throw new Error("Unsupported NUMBERS file");
  }
  if (!Dt(e, "[Content_Types].xml")) {
    if (Dt(e, "index.xml.gz")) {
      throw new Error("Unsupported NUMBERS 08 file");
    }
    if (Dt(e, "index.xml")) {
      throw new Error("Unsupported NUMBERS 09 file");
    }
    throw new Error("Unsupported ZIP file");
  }
  var r;
  var i;
  var s = Nt(e);
  var a = Yi(Lt(e, "[Content_Types].xml"));
  var o = false;
  if (a.workbooks.length === 0) {
    i = "xl/workbook.xml";
    if (Ot(e, i, true)) {
      a.workbooks.push(i);
    }
  }
  if (a.workbooks.length === 0) {
    i = "xl/workbook.bin";
    if (!Ot(e, i, true)) {
      throw new Error("Could not find workbook");
    }
    a.workbooks.push(i);
    o = true;
  }
  if (a.workbooks[0].slice(-3) == "bin") {
    o = true;
  }
  var l = {};
  var c = {};
  if (!t.bookSheets && !t.bookProps) {
    Ah = [];
    if (a.sst) {
      try {
        Ah = vg(Ot(e, V_(a.sst)), a.sst, t);
      } catch (P) {
        if (t.WTF) {
          throw P;
        }
      }
    }
    if (t.cellStyles && a.themes.length) {
      l = bg(Lt(e, a.themes[0].replace(/^\//, ""), true) || "", a.themes[0], t);
    }
    if (a.style) {
      c = wg(Ot(e, V_(a.style)), a.style, l, t);
    }
  }
  a.links.map(function (n) {
    try {
      var r = ts(Lt(e, es(V_(n))), n);
      return xg(Ot(e, V_(n)), r, n, t);
    } catch (P) {}
  });
  var u = fg(Ot(e, V_(a.workbooks[0])), a.workbooks[0], t);
  var d = {};
  var p = "";
  if (a.coreprops.length) {
    p = Ot(e, V_(a.coreprops[0]), true);
    if (p) {
      d = hs(p);
    }
    if (a.extprops.length !== 0) {
      p = Ot(e, V_(a.extprops[0]), true);
      if (p) {
        ws(p, d, t);
      }
    }
  }
  var h = {};
  if (!t.bookSheets || !!t.bookProps) {
    if (a.custprops.length !== 0) {
      p = Lt(e, V_(a.custprops[0]), true);
      if (p) {
        h = ks(p, t);
      }
    }
  }
  var f = {};
  if (
    (t.bookSheets || t.bookProps) &&
    (u.Sheets
      ? (r = u.Sheets.map(function (e) {
          return e.name;
        }))
      : d.Worksheets && d.SheetNames.length > 0 && (r = d.SheetNames),
    t.bookProps && ((f.Props = d), (f.Custprops = h)),
    t.bookSheets && typeof r !== "undefined" && (f.SheetNames = r),
    t.bookSheets ? f.SheetNames : t.bookProps)
  ) {
    return f;
  }
  r = {};
  var m = {};
  if (t.bookDeps && a.calcchain) {
    m = Sg(Ot(e, V_(a.calcchain)), a.calcchain, t);
  }
  var g;
  var y;
  var _ = 0;
  var w = {};
  var b = u.Sheets;
  d.Worksheets = b.length;
  d.SheetNames = [];
  for (var v = 0; v != b.length; ++v) {
    d.SheetNames[v] = b[v].name;
  }
  var k = o ? "bin" : "xml";
  var S = a.workbooks[0].lastIndexOf("/");
  var x = (
    a.workbooks[0].slice(0, S + 1) +
    "_rels/" +
    a.workbooks[0].slice(S + 1) +
    ".rels"
  ).replace(/^\//, "");
  if (!Dt(e, x)) {
    x = "xl/_rels/workbook." + k + ".rels";
  }
  var C = ts(Lt(e, x, true), x.replace(/_rels.*/, "s5s"));
  if ((a.metadata || []).length >= 1) {
    t.xlmeta = Cg(Ot(e, V_(a.metadata[0])), a.metadata[0], t);
  }
  if ((a.people || []).length >= 1) {
    t.people = dd(Ot(e, V_(a.people[0])), t);
  }
  C &&= B_(C, u.Sheets);
  var E = Ot(e, "xl/worksheets/sheet.xml", true) ? 1 : 0;
  e: for (_ = 0; _ != d.Worksheets; ++_) {
    var I = "sheet";
    if (C && C[_]) {
      g = "xl/" + C[_][1].replace(/[\/]?xl\//, "");
      if (!Dt(e, g)) {
        g = C[_][1];
      }
      if (!Dt(e, g)) {
        g = x.replace(/_rels\/.*$/, "") + C[_][1];
      }
      I = C[_][2];
    } else {
      g = "xl/worksheets/sheet" + (_ + 1 - E) + "." + k;
      g = g.replace(/sheet0\./, "sheet.");
    }
    y = g.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels");
    if (t && t.sheets != null) {
      switch (typeof t.sheets) {
        case "number":
          if (_ != t.sheets) {
            continue e;
          }
          break;
        case "string":
          if (d.SheetNames[_].toLowerCase() != t.sheets.toLowerCase()) {
            continue e;
          }
          break;
        default:
          if (Array.isArray && Array.isArray(t.sheets)) {
            var T = false;
            for (var A = 0; A != t.sheets.length; ++A) {
              if (typeof t.sheets[A] == "number" && t.sheets[A] == _) {
                T = 1;
              }
              if (
                typeof t.sheets[A] == "string" &&
                t.sheets[A].toLowerCase() == d.SheetNames[_].toLowerCase()
              ) {
                T = 1;
              }
            }
            if (!T) {
              continue e;
            }
          }
      }
    }
    $_(e, g, y, d.SheetNames[_], _, w, r, I, t, u, l, c);
  }
  f = {
    Directory: a,
    Workbook: u,
    Props: d,
    Custprops: h,
    Deps: m,
    Sheets: r,
    SheetNames: d.SheetNames,
    Strings: Ah,
    Styles: c,
    Themes: l,
    SSF: kt(Y),
  };
  if (t && t.bookFiles) {
    if (e.files) {
      f.keys = s;
      f.files = e.files;
    } else {
      f.keys = [];
      f.files = {};
      e.FullPaths.forEach(function (t, n) {
        t = t.replace(/^Root Entry[\/]/, "");
        f.keys.push(t);
        f.files[t] = e.FileIndex[n];
      });
    }
  }
  if (t && t.bookVBA) {
    if (a.vba.length > 0) {
      f.vbaraw = Ot(e, V_(a.vba[0]), true);
    } else if (a.defaults && a.defaults.bin === wd) {
      f.vbaraw = Ot(e, "xl/vbaProject.bin", true);
    }
  }
  return f;
}
function W_(e, t) {
  var n = t || {};
  var r = "Workbook";
  var i = Ze.find(e, r);
  try {
    r = "/!DataSpaces/Version";
    i = Ze.find(e, r);
    if (!i || !i.content) {
      throw new Error("ECMA-376 Encrypted file missing " + r);
    }
    Xl(i.content);
    r = "/!DataSpaces/DataSpaceMap";
    i = Ze.find(e, r);
    if (!i || !i.content) {
      throw new Error("ECMA-376 Encrypted file missing " + r);
    }
    var s = Ql(i.content);
    if (
      s.length !== 1 ||
      s[0].comps.length !== 1 ||
      s[0].comps[0].t !== 0 ||
      s[0].name !== "StrongEncryptionDataSpace" ||
      s[0].comps[0].v !== "EncryptedPackage"
    ) {
      throw new Error("ECMA-376 Encrypted file bad " + r);
    }
    r = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace";
    i = Ze.find(e, r);
    if (!i || !i.content) {
      throw new Error("ECMA-376 Encrypted file missing " + r);
    }
    var a = Zl(i.content);
    if (a.length != 1 || a[0] != "StrongEncryptionTransform") {
      throw new Error("ECMA-376 Encrypted file bad " + r);
    }
    r = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary";
    i = Ze.find(e, r);
    if (!i || !i.content) {
      throw new Error("ECMA-376 Encrypted file missing " + r);
    }
    tc(i.content);
  } catch (l) {}
  r = "/EncryptionInfo";
  i = Ze.find(e, r);
  if (!i || !i.content) {
    throw new Error("ECMA-376 Encrypted file missing " + r);
  }
  var o = ic(i.content);
  r = "/EncryptedPackage";
  i = Ze.find(e, r);
  if (!i || !i.content) {
    throw new Error("ECMA-376 Encrypted file missing " + r);
  }
  if (o[0] == 4 && typeof decrypt_agile !== "undefined") {
    return decrypt_agile(o[1], i.content, n.password || "", n);
  }
  if (o[0] == 2 && typeof decrypt_std76 !== "undefined") {
    return decrypt_std76(o[1], i.content, n.password || "", n);
  }
  throw new Error("File is password-protected");
}
function K_(e, t) {
  if (t.bookType == "ods") {
    return t_(e, t);
  } else if (t.bookType == "numbers") {
    return N_(e, t);
  } else if (t.bookType == "xlsb") {
    return H_(e, t);
  } else {
    return J_(e, t);
  }
}
function H_(e, t) {
  id = 1024;
  if (e && !e.SSF) {
    e.SSF = kt(Y);
  }
  if (e && e.SSF) {
    Ke();
    We(e.SSF);
    t.revssf = lt(e.SSF);
    t.revssf[e.SSF[65535]] = 0;
    t.ssf = e.SSF;
  }
  t.rels = {};
  t.wbrels = {};
  t.Strings = [];
  t.Strings.Count = 0;
  t.Strings.Unique = 0;
  if (Dh) {
    t.revStrings = new Map();
  } else {
    t.revStrings = {};
    t.revStrings.foo = [];
    delete t.revStrings.foo;
  }
  var n = t.bookType == "xlsb" ? "bin" : "xml";
  var r = kd.indexOf(t.bookType) > -1;
  var i = Xi();
  F_((t = t || {}));
  var s = jt();
  var a = "";
  var o = 0;
  t.cellXfs = [];
  Rh(
    t.cellXfs,
    {},
    {
      revssf: {
        General: 0,
      },
    },
  );
  e.Props ||= {};
  a = "docProps/core.xml";
  qt(s, a, ms(e.Props, t));
  i.coreprops.push(a);
  rs(t.rels, 2, a, Zi.CORE_PROPS);
  a = "docProps/app.xml";
  if (e.Props && e.Props.SheetNames);
  else if (e.Workbook && e.Workbook.Sheets) {
    var l = [];
    for (var c = 0; c < e.SheetNames.length; ++c) {
      if ((e.Workbook.Sheets[c] || {}).Hidden != 2) {
        l.push(e.SheetNames[c]);
      }
    }
    e.Props.SheetNames = l;
  } else {
    e.Props.SheetNames = e.SheetNames;
  }
  e.Props.Worksheets = e.Props.SheetNames.length;
  qt(s, a, bs(e.Props, t));
  i.extprops.push(a);
  rs(t.rels, 3, a, Zi.EXT_PROPS);
  if (e.Custprops !== e.Props && st(e.Custprops || {}).length > 0) {
    a = "docProps/custom.xml";
    qt(s, a, Ss(e.Custprops, t));
    i.custprops.push(a);
    rs(t.rels, 4, a, Zi.CUST_PROPS);
  }
  o = 1;
  for (; o <= e.SheetNames.length; ++o) {
    var u = {
      "!id": {},
    };
    var d = e.Sheets[e.SheetNames[o - 1]];
    var p = (d || {})["!type"] || "sheet";
    switch (p) {
      case "chart":
      default:
        a = "xl/worksheets/sheet" + o + "." + n;
        qt(s, a, Ig(o - 1, a, t, e, u));
        i.sheets.push(a);
        rs(t.wbrels, -1, "worksheets/sheet" + o + "." + n, Zi.WS[0]);
    }
    if (d) {
      var h = d["!comments"];
      var f = false;
      var m = "";
      if (h && h.length > 0) {
        m = "xl/comments" + o + "." + n;
        qt(s, m, Pg(h, m, t));
        i.comments.push(m);
        rs(u, -1, "../comments" + o + "." + n, Zi.CMNT);
        f = true;
      }
      if (d["!legacy"] && f) {
        qt(s, "xl/drawings/vmlDrawing" + o + ".vml", sd(o, d["!comments"]));
      }
      delete d["!comments"];
      delete d["!legacy"];
    }
    if (u["!id"].rId1) {
      qt(s, es(a), ns(u));
    }
  }
  if (t.Strings != null && t.Strings.length > 0) {
    a = "xl/sharedStrings." + n;
    qt(s, a, Ag(t.Strings, a, t));
    i.strs.push(a);
    rs(t.wbrels, -1, "sharedStrings." + n, Zi.SST);
  }
  a = "xl/workbook." + n;
  qt(s, a, Eg(e, a, t));
  i.workbooks.push(a);
  rs(t.rels, 1, a, Zi.WB);
  a = "xl/theme/theme1.xml";
  qt(s, a, Mu(e.Themes, t));
  i.themes.push(a);
  rs(t.wbrels, -1, "theme/theme1.xml", Zi.THEME);
  a = "xl/styles." + n;
  qt(s, a, Tg(e, a, t));
  i.styles.push(a);
  rs(t.wbrels, -1, "styles." + n, Zi.STY);
  if (e.vbaraw && r) {
    a = "xl/vbaProject.bin";
    qt(s, a, e.vbaraw);
    i.vba.push(a);
    rs(t.wbrels, -1, "vbaProject.bin", Zi.VBA);
  }
  a = "xl/metadata." + n;
  qt(s, a, Dg(a));
  i.metadata.push(a);
  rs(t.wbrels, -1, "metadata." + n, Zi.XLMETA);
  qt(s, "[Content_Types].xml", Qi(i, t));
  qt(s, "_rels/.rels", ns(t.rels));
  qt(s, "xl/_rels/workbook." + n + ".rels", ns(t.wbrels));
  delete t.revssf;
  delete t.ssf;
  return s;
}
function J_(e, t) {
  id = 1024;
  if (e && !e.SSF) {
    e.SSF = kt(Y);
  }
  if (e && e.SSF) {
    Ke();
    We(e.SSF);
    t.revssf = lt(e.SSF);
    t.revssf[e.SSF[65535]] = 0;
    t.ssf = e.SSF;
  }
  t.rels = {};
  t.wbrels = {};
  t.Strings = [];
  t.Strings.Count = 0;
  t.Strings.Unique = 0;
  if (Dh) {
    t.revStrings = new Map();
  } else {
    t.revStrings = {};
    t.revStrings.foo = [];
    delete t.revStrings.foo;
  }
  var n = "xml";
  var r = kd.indexOf(t.bookType) > -1;
  var i = Xi();
  F_((t = t || {}));
  var s = jt();
  var a = "";
  var o = 0;
  t.cellXfs = [];
  Rh(
    t.cellXfs,
    {},
    {
      revssf: {
        General: 0,
      },
    },
  );
  e.Props ||= {};
  a = "docProps/core.xml";
  qt(s, a, ms(e.Props, t));
  i.coreprops.push(a);
  rs(t.rels, 2, a, Zi.CORE_PROPS);
  a = "docProps/app.xml";
  if (e.Props && e.Props.SheetNames);
  else if (e.Workbook && e.Workbook.Sheets) {
    var l = [];
    for (var c = 0; c < e.SheetNames.length; ++c) {
      if ((e.Workbook.Sheets[c] || {}).Hidden != 2) {
        l.push(e.SheetNames[c]);
      }
    }
    e.Props.SheetNames = l;
  } else {
    e.Props.SheetNames = e.SheetNames;
  }
  e.Props.Worksheets = e.Props.SheetNames.length;
  qt(s, a, bs(e.Props, t));
  i.extprops.push(a);
  rs(t.rels, 3, a, Zi.EXT_PROPS);
  if (e.Custprops !== e.Props && st(e.Custprops || {}).length > 0) {
    a = "docProps/custom.xml";
    qt(s, a, Ss(e.Custprops, t));
    i.custprops.push(a);
    rs(t.rels, 4, a, Zi.CUST_PROPS);
  }
  var u = ["SheetJ5"];
  t.tcid = 0;
  o = 1;
  for (; o <= e.SheetNames.length; ++o) {
    var d = {
      "!id": {},
    };
    var p = e.Sheets[e.SheetNames[o - 1]];
    var h = (p || {})["!type"] || "sheet";
    switch (h) {
      case "chart":
      default:
        a = "xl/worksheets/sheet" + o + "." + n;
        qt(s, a, yf(o - 1, t, e, d));
        i.sheets.push(a);
        rs(t.wbrels, -1, "worksheets/sheet" + o + "." + n, Zi.WS[0]);
    }
    if (p) {
      var f = p["!comments"];
      var m = false;
      var g = "";
      if (f && f.length > 0) {
        var y = false;
        f.forEach(function (e) {
          e[1].forEach(function (e) {
            if (e.T == 1) {
              y = true;
            }
          });
        });
        if (y) {
          g = "xl/threadedComments/threadedComment" + o + "." + n;
          qt(s, g, ud(f, u, t));
          i.threadedcomments.push(g);
          rs(
            d,
            -1,
            "../threadedComments/threadedComment" + o + "." + n,
            Zi.TCMNT,
          );
        }
        g = "xl/comments" + o + "." + n;
        qt(s, g, ld(f, t));
        i.comments.push(g);
        rs(d, -1, "../comments" + o + "." + n, Zi.CMNT);
        m = true;
      }
      if (p["!legacy"] && m) {
        qt(s, "xl/drawings/vmlDrawing" + o + ".vml", sd(o, p["!comments"]));
      }
      delete p["!comments"];
      delete p["!legacy"];
    }
    if (d["!id"].rId1) {
      qt(s, es(a), ns(d));
    }
  }
  if (t.Strings != null && t.Strings.length > 0) {
    a = "xl/sharedStrings." + n;
    qt(s, a, $l(t.Strings, t));
    i.strs.push(a);
    rs(t.wbrels, -1, "sharedStrings." + n, Zi.SST);
  }
  a = "xl/workbook." + n;
  qt(s, a, tg(e, t));
  i.workbooks.push(a);
  rs(t.rels, 1, a, Zi.WB);
  a = "xl/theme/theme1.xml";
  qt(s, a, Mu(e.Themes, t));
  i.themes.push(a);
  rs(t.wbrels, -1, "theme/theme1.xml", Zi.THEME);
  a = "xl/styles." + n;
  qt(s, a, Jc(e, t));
  i.styles.push(a);
  rs(t.wbrels, -1, "styles." + n, Zi.STY);
  if (e.vbaraw && r) {
    a = "xl/vbaProject.bin";
    qt(s, a, e.vbaraw);
    i.vba.push(a);
    rs(t.wbrels, -1, "vbaProject.bin", Zi.VBA);
  }
  a = "xl/metadata." + n;
  qt(s, a, Yu());
  i.metadata.push(a);
  rs(t.wbrels, -1, "metadata." + n, Zi.XLMETA);
  if (u.length > 1) {
    a = "xl/persons/person.xml";
    qt(s, a, pd(u, t));
    i.people.push(a);
    rs(t.wbrels, -1, "persons/person.xml", Zi.PEOPLE);
  }
  qt(s, "[Content_Types].xml", Qi(i, t));
  qt(s, "_rels/.rels", ns(t.rels));
  qt(s, "xl/_rels/workbook." + n + ".rels", ns(t.wbrels));
  delete t.revssf;
  delete t.ssf;
  return s;
}
function G_(e, t) {
  var n = "";
  switch ((t || {}).type || "base64") {
    case "buffer":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    case "base64":
      n = x(e.slice(0, 12));
      break;
    case "binary":
      n = e;
      break;
    case "array":
      return [e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]];
    default:
      throw new Error("Unrecognized type " + ((t && t.type) || "undefined"));
  }
  return [
    n.charCodeAt(0),
    n.charCodeAt(1),
    n.charCodeAt(2),
    n.charCodeAt(3),
    n.charCodeAt(4),
    n.charCodeAt(5),
    n.charCodeAt(6),
    n.charCodeAt(7),
  ];
}
function X_(e, t) {
  if (Ze.find(e, "EncryptedPackage")) {
    return W_(e, t);
  } else {
    return hy(e, t);
  }
}
function Y_(e, t) {
  var n;
  var r = e;
  var i = t || {};
  i.type ||= C && Buffer.isBuffer(e) ? "buffer" : "base64";
  n = Ft(r, i);
  return z_(n, i);
}
function Q_(e, t) {
  var n = 0;
  e: while (n < e.length) {
    switch (e.charCodeAt(n)) {
      case 10:
      case 13:
      case 32:
        ++n;
        break;
      case 60:
        return zg(e.slice(n), t);
      default:
        break e;
    }
  }
  return Il.to_workbook(e, t);
}
function Z_(e, t) {
  var n = "";
  var r = G_(e, t);
  switch (t.type) {
    case "base64":
      n = x(e);
      break;
    case "binary":
      n = e;
      break;
    case "buffer":
      n = e.toString("binary");
      break;
    case "array":
      n = vt(e);
      break;
    default:
      throw new Error("Unrecognized type " + t.type);
  }
  if (r[0] == 239 && r[1] == 187 && r[2] == 191) {
    n = fn(n);
  }
  t.type = "binary";
  return Q_(n, t);
}
function ew(e, t) {
  var n = e;
  if (t.type == "base64") {
    n = x(n);
  }
  n = m.utils.decode(1200, n.slice(2), "str");
  t.type = "binary";
  return Q_(n, t);
}
function tw(e) {
  if (e.match(/[^\x00-\x7F]/)) {
    return mn(e);
  } else {
    return e;
  }
}
function nw(e, t, n, r) {
  if (r) {
    n.type = "string";
    return Il.to_workbook(e, n);
  } else {
    return Il.to_workbook(t, n);
  }
}
function rw(e, t) {
  d();
  var n = t || {};
  if (typeof ArrayBuffer !== "undefined" && e instanceof ArrayBuffer) {
    return rw(new Uint8Array(e), ((n = kt(n)), (n.type = "array"), n));
  }
  if (typeof Uint8Array !== "undefined" && e instanceof Uint8Array && !n.type) {
    n.type = typeof Deno !== "undefined" ? "buffer" : "array";
  }
  var r = e;
  var i = [0, 0, 0, 0];
  var s = false;
  if (n.cellStyles) {
    n.cellNF = true;
    n.sheetStubs = true;
  }
  Ph = {};
  if (n.dateNF) {
    Ph.dateNF = n.dateNF;
  }
  n.type ||= C && Buffer.isBuffer(e) ? "buffer" : "base64";
  if (n.type == "file") {
    n.type = C ? "buffer" : "binary";
    r = it(e);
    if (typeof Uint8Array !== "undefined" && !C) {
      n.type = "array";
    }
  }
  if (n.type == "string") {
    s = true;
    n.type = "binary";
    n.codepage = 65001;
    r = tw(e);
  }
  if (
    n.type == "array" &&
    typeof Uint8Array !== "undefined" &&
    e instanceof Uint8Array &&
    typeof ArrayBuffer !== "undefined"
  ) {
    var a = new ArrayBuffer(3);
    var o = new Uint8Array(a);
    o.foo = "bar";
    if (!o.foo) {
      n = kt(n);
      n.type = "array";
      return rw(O(r), n);
    }
  }
  switch ((i = G_(r, n))[0]) {
    case 208:
      if (
        i[1] === 207 &&
        i[2] === 17 &&
        i[3] === 224 &&
        i[4] === 161 &&
        i[5] === 177 &&
        i[6] === 26 &&
        i[7] === 225
      ) {
        return X_(Ze.read(r, n), n);
      }
      break;
    case 9:
      if (i[1] <= 8) {
        return hy(r, n);
      }
      break;
    case 60:
      return zg(r, n);
    case 73:
      if (i[1] === 73 && i[2] === 42 && i[3] === 0) {
        throw new Error("TIFF Image File is not a spreadsheet");
      }
      if (i[1] === 68) {
        return Tl(r, n);
      }
      break;
    case 84:
      if (i[1] === 65 && i[2] === 66 && i[3] === 76) {
        return Cl.to_workbook(r, n);
      }
      break;
    case 80:
      if (i[1] === 75 && i[2] < 9 && i[3] < 9) {
        return Y_(r, n);
      } else {
        return nw(e, r, n, s);
      }
    case 239:
      if (i[3] === 60) {
        return zg(r, n);
      } else {
        return nw(e, r, n, s);
      }
    case 255:
      if (i[1] === 254) {
        return ew(r, n);
      }
      if (i[1] === 0 && i[2] === 2 && i[3] === 0) {
        return Al.to_workbook(r, n);
      }
      break;
    case 0:
      if (i[1] === 0) {
        if (i[2] >= 2 && i[3] === 0) {
          return Al.to_workbook(r, n);
        }
        if (i[2] === 0 && (i[3] === 8 || i[3] === 9)) {
          return Al.to_workbook(r, n);
        }
      }
      break;
    case 3:
    case 131:
    case 139:
    case 140:
      return Sl.to_workbook(r, n);
    case 123:
      if (i[1] === 92 && i[2] === 114 && i[3] === 116) {
        return yc.to_workbook(r, n);
      }
      break;
    case 10:
    case 13:
    case 32:
      return Z_(r, n);
    case 137:
      if (i[1] === 80 && i[2] === 78 && i[3] === 71) {
        throw new Error("PNG Image File is not a spreadsheet");
      }
      break;
  }
  if (kl.indexOf(i[0]) > -1 && i[2] <= 12 && i[3] <= 31) {
    return Sl.to_workbook(r, n);
  } else {
    return nw(e, r, n, s);
  }
}
function iw(e, t) {
  var n = t || {};
  n.type = "file";
  return rw(e, n);
}
function sw(e, t) {
  switch (t.type) {
    case "base64":
    case "binary":
      break;
    case "buffer":
    case "array":
      t.type = "";
      break;
    case "file":
      return rt(
        t.file,
        Ze.write(e, {
          type: C ? "buffer" : "",
        }),
      );
    case "string":
      throw new Error(
        "'string' output type invalid for '" + t.bookType + "' files",
      );
    default:
      throw new Error("Unrecognized type " + t.type);
  }
  return Ze.write(e, t);
}
function aw(e, t) {
  var n = kt(t || {});
  var r = K_(e, n);
  return lw(r, n);
}
function ow(e, t) {
  var n = kt(t || {});
  var r = J_(e, n);
  return lw(r, n);
}
function lw(e, t) {
  var n = {};
  var r = C
    ? "nodebuffer"
    : typeof Uint8Array !== "undefined"
      ? "array"
      : "string";
  if (t.compression) {
    n.compression = "DEFLATE";
  }
  if (t.password) {
    n.type = r;
  } else {
    switch (t.type) {
      case "base64":
        n.type = "base64";
        break;
      case "binary":
        n.type = "string";
        break;
      case "string":
        throw new Error(
          "'string' output type invalid for '" + t.bookType + "' files",
        );
      case "buffer":
      case "file":
        n.type = r;
        break;
      default:
        throw new Error("Unrecognized type " + t.type);
    }
  }
  var i = e.FullPaths
    ? Ze.write(e, {
        fileType: "zip",
        type:
          {
            nodebuffer: "buffer",
            string: "binary",
          }[n.type] || n.type,
        compression: !!t.compression,
      })
    : e.generate(n);
  if (typeof Deno !== "undefined" && typeof i == "string") {
    if (t.type == "binary" || t.type == "base64") {
      return i;
    }
    i = new Uint8Array(P(i));
  }
  if (t.password && typeof encrypt_agile !== "undefined") {
    return sw(encrypt_agile(i, t.password), t);
  } else if (t.type === "file") {
    return rt(t.file, i);
  } else if (t.type == "string") {
    return fn(i);
  } else {
    return i;
  }
}
function cw(e, t) {
  var n = t || {};
  var r = fy(e, n);
  return sw(r, n);
}
function uw(e, t, n) {
  n ||= "";
  var r = n + e;
  switch (t.type) {
    case "base64":
      return S(mn(r));
    case "binary":
      return mn(r);
    case "string":
      return e;
    case "file":
      return rt(t.file, r, "utf8");
    case "buffer":
      if (C) {
        return E(r, "utf8");
      } else if (typeof TextEncoder !== "undefined") {
        return new TextEncoder().encode(r);
      } else {
        return uw(r, {
          type: "binary",
        })
          .split("")
          .map(function (e) {
            return e.charCodeAt(0);
          });
      }
  }
  throw new Error("Unrecognized type " + t.type);
}
function dw(e, t) {
  switch (t.type) {
    case "base64":
      return S(e);
    case "binary":
      return e;
    case "string":
      return e;
    case "file":
      return rt(t.file, e, "binary");
    case "buffer":
      if (C) {
        return E(e, "binary");
      } else {
        return e.split("").map(function (e) {
          return e.charCodeAt(0);
        });
      }
  }
  throw new Error("Unrecognized type " + t.type);
}
function pw(e, t) {
  switch (t.type) {
    case "string":
    case "base64":
    case "binary":
      var n = "";
      for (var r = 0; r < e.length; ++r) {
        n += String.fromCharCode(e[r]);
      }
      if (t.type == "base64") {
        return S(n);
      } else if (t.type == "string") {
        return fn(n);
      } else {
        return n;
      }
    case "file":
      return rt(t.file, e);
    case "buffer":
      return e;
    default:
      throw new Error("Unrecognized type " + t.type);
  }
}
function hw(e, t) {
  d();
  Qm(e);
  var n = kt(t || {});
  if (n.cellStyles) {
    n.cellNF = true;
    n.sheetStubs = true;
  }
  if (n.type == "array") {
    n.type = "binary";
    var r = hw(e, n);
    n.type = "array";
    return P(r);
  }
  return ow(e, n);
}
function fw(e, t) {
  d();
  Qm(e);
  var n = kt(t || {});
  if (n.cellStyles) {
    n.cellNF = true;
    n.sheetStubs = true;
  }
  if (n.type == "array") {
    n.type = "binary";
    var r = fw(e, n);
    n.type = "array";
    return P(r);
  }
  var i = 0;
  if (
    n.sheet &&
    ((i = typeof n.sheet == "number" ? n.sheet : e.SheetNames.indexOf(n.sheet)),
    !e.SheetNames[i])
  ) {
    throw new Error("Sheet not found: " + n.sheet + " : " + typeof n.sheet);
  }
  switch (n.bookType || "xlsb") {
    case "xml":
    case "xlml":
      return uw(ry(e, n), n);
    case "slk":
    case "sylk":
      return uw(xl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
    case "htm":
    case "html":
      return uw($y(e.Sheets[e.SheetNames[i]], n), n);
    case "txt":
      return dw(xw(e.Sheets[e.SheetNames[i]], n), n);
    case "csv":
      return uw(Sw(e.Sheets[e.SheetNames[i]], n), n, "﻿");
    case "dif":
      return uw(Cl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
    case "dbf":
      return pw(Sl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
    case "prn":
      return uw(Il.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
    case "rtf":
      return uw(yc.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
    case "eth":
      return uw(El.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
    case "fods":
      return uw(t_(e, n), n);
    case "wk1":
      return pw(Al.sheet_to_wk1(e.Sheets[e.SheetNames[i]], n), n);
    case "wk3":
      return pw(Al.book_to_wk3(e, n), n);
    case "biff2":
      n.biff ||= 2;
    case "biff3":
      n.biff ||= 3;
    case "biff4":
      n.biff ||= 4;
      return pw(Ry(e, n), n);
    case "biff5":
      n.biff ||= 5;
    case "biff8":
    case "xla":
    case "xls":
      n.biff ||= 8;
      return cw(e, n);
    case "xlsx":
    case "xlsm":
    case "xlam":
    case "xlsb":
    case "numbers":
    case "ods":
      return aw(e, n);
    default:
      throw new Error("Unrecognized bookType |" + n.bookType + "|");
  }
}
function mw(e) {
  if (!e.bookType) {
    var t = {
      xls: "biff8",
      htm: "html",
      slk: "sylk",
      socialcalc: "eth",
      Sh33tJS: "WTF",
    };
    var n = e.file.slice(e.file.lastIndexOf(".")).toLowerCase();
    if (n.match(/^\.[a-z]+$/)) {
      e.bookType = n.slice(1);
    }
    e.bookType = t[e.bookType] || e.bookType;
  }
}
function gw(e, t, n) {
  var r = n || {};
  r.type = "file";
  r.file = t;
  mw(r);
  return fw(e, r);
}
function yw(e, t, n) {
  var r = n || {};
  r.type = "file";
  r.file = t;
  mw(r);
  return hw(e, r);
}
function _w(e, t, n, r) {
  var i = n || {};
  i.type = "file";
  i.file = e;
  mw(i);
  i.type = "buffer";
  var s = r;
  if (!(s instanceof Function)) {
    s = n;
  }
  return et.writeFile(e, fw(t, i), s);
}
function ww(e, t, n, r, i, s, a, o) {
  var l = Er(n);
  var c = o.defval;
  var u = o.raw || !Object.prototype.hasOwnProperty.call(o, "raw");
  var d = true;
  var p = i === 1 ? [] : {};
  if (i !== 1) {
    if (Object.defineProperty) {
      try {
        Object.defineProperty(p, "__rowNum__", {
          value: n,
          enumerable: false,
        });
      } catch (g) {
        p.__rowNum__ = n;
      }
    } else {
      p.__rowNum__ = n;
    }
  }
  if (!a || e[n]) {
    for (var h = t.s.c; h <= t.e.c; ++h) {
      var f = a ? e[n][h] : e[r[h] + l];
      if (f !== undefined && f.t !== undefined) {
        var m = f.v;
        switch (f.t) {
          case "z":
            if (m == null) {
              break;
            }
            continue;
          case "e":
            m = m == 0 ? null : undefined;
            break;
          case "s":
          case "d":
          case "b":
          case "n":
            break;
          default:
            throw new Error("unrecognized type " + f.t);
        }
        if (s[h] != null) {
          if (m == null) {
            if (f.t == "e" && m === null) {
              p[s[h]] = null;
            } else if (c !== undefined) {
              p[s[h]] = c;
            } else {
              if (!u || m !== null) {
                continue;
              }
              p[s[h]] = null;
            }
          } else {
            p[s[h]] =
              u && (f.t !== "n" || (f.t === "n" && o.rawNumbers !== false))
                ? m
                : Ur(f, m, o);
          }
          if (m != null) {
            d = false;
          }
        }
      } else {
        if (c === undefined) {
          continue;
        }
        if (s[h] != null) {
          p[s[h]] = c;
        }
      }
    }
  }
  return {
    row: p,
    isempty: d,
  };
}
function bw(e, t) {
  if (e == null || e["!ref"] == null) {
    return [];
  }
  var n = {
    t: "n",
    v: 0,
  };
  var r = 0;
  var i = 1;
  var s = [];
  var a = 0;
  var o = "";
  var l = {
    s: {
      r: 0,
      c: 0,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var c = t || {};
  var u = c.range ?? e["!ref"];
  if (c.header === 1) {
    r = 1;
  } else if (c.header === "A") {
    r = 2;
  } else if (Array.isArray(c.header)) {
    r = 3;
  } else if (c.header == null) {
    r = 0;
  }
  switch (typeof u) {
    case "string":
      l = jr(u);
      break;
    case "number":
      l = jr(e["!ref"]);
      l.s.r = u;
      break;
    default:
      l = u;
  }
  if (r > 0) {
    i = 0;
  }
  var d = Er(l.s.r);
  var p = [];
  var h = [];
  var f = 0;
  var m = 0;
  var g = Array.isArray(e);
  var y = l.s.r;
  var _ = 0;
  var w = {};
  if (g && !e[y]) {
    e[y] = [];
  }
  var b = (c.skipHidden && e["!cols"]) || [];
  var v = (c.skipHidden && e["!rows"]) || [];
  for (_ = l.s.c; _ <= l.e.c; ++_) {
    if (!(b[_] || {}).hidden) {
      p[_] = Pr(_);
      n = g ? e[y][_] : e[p[_] + d];
      switch (r) {
        case 1:
          s[_] = _ - l.s.c;
          break;
        case 2:
          s[_] = p[_];
          break;
        case 3:
          s[_] = c.header[_ - l.s.c];
          break;
        default:
          if (n == null) {
            n = {
              w: "__EMPTY",
              t: "s",
            };
          }
          o = a = Ur(n, null, c);
          m = w[a] || 0;
          if (m) {
            do {
              o = a + "_" + m++;
            } while (w[o]);
            w[a] = m;
            w[o] = 1;
          } else {
            w[a] = 1;
          }
          s[_] = o;
      }
    }
  }
  for (y = l.s.r + i; y <= l.e.r; ++y) {
    if (!(v[y] || {}).hidden) {
      var k = ww(e, l, y, p, r, s, g, c);
      if (
        k.isempty === false ||
        (r === 1 ? c.blankrows !== false : c.blankrows)
      ) {
        h[f++] = k.row;
      }
    }
  }
  h.length = f;
  return h;
}
var vw = /"/g;
function kw(e, t, n, r, i, s, a, o) {
  var l = true;
  var c = [];
  var u = "";
  var d = Er(n);
  for (var p = t.s.c; p <= t.e.c; ++p) {
    if (r[p]) {
      var h = o.dense ? (e[n] || [])[p] : e[r[p] + d];
      if (h == null) {
        u = "";
      } else if (h.v != null) {
        l = false;
        u = "" + (o.rawNumbers && h.t == "n" ? h.v : Ur(h, null, o));
        for (var f = 0, m = 0; f !== u.length; ++f) {
          if (
            (m = u.charCodeAt(f)) === i ||
            m === s ||
            m === 34 ||
            o.forceQuotes
          ) {
            u = '"' + u.replace(vw, '""') + '"';
            break;
          }
        }
        if (u == "ID") {
          u = '"ID"';
        }
      } else if (h.f == null || h.F) {
        u = "";
      } else {
        l = false;
        u = "=" + h.f;
        if (u.indexOf(",") >= 0) {
          u = '"' + u.replace(vw, '""') + '"';
        }
      }
      c.push(u);
    }
  }
  if (o.blankrows === false && l) {
    return null;
  } else {
    return c.join(a);
  }
}
function Sw(e, t) {
  var n = [];
  var r = t == null ? {} : t;
  if (e == null || e["!ref"] == null) {
    return "";
  }
  var i = jr(e["!ref"]);
  var s = r.FS !== undefined ? r.FS : ",";
  var a = s.charCodeAt(0);
  var o = r.RS !== undefined ? r.RS : "\n";
  var l = o.charCodeAt(0);
  var c = new RegExp((s == "|" ? "\\|" : s) + "+$");
  var u = "";
  var d = [];
  r.dense = Array.isArray(e);
  var p = (r.skipHidden && e["!cols"]) || [];
  var h = (r.skipHidden && e["!rows"]) || [];
  for (var f = i.s.c; f <= i.e.c; ++f) {
    if (!(p[f] || {}).hidden) {
      d[f] = Pr(f);
    }
  }
  var m = 0;
  for (var g = i.s.r; g <= i.e.r; ++g) {
    if (!(h[g] || {}).hidden) {
      u = kw(e, i, g, d, a, l, s, r);
      if (u != null) {
        if (r.strip) {
          u = u.replace(c, "");
        }
        if (u || r.blankrows !== false) {
          n.push((m++ ? o : "") + u);
        }
      }
    }
  }
  delete r.dense;
  return n.join("");
}
function xw(e, t) {
  t ||= {};
  t.FS = "\t";
  t.RS = "\n";
  var n = Sw(e, t);
  if (typeof m == "undefined" || t.type == "string") {
    return n;
  }
  var r = m.utils.encode(1200, n, "str");
  return String.fromCharCode(255) + String.fromCharCode(254) + r;
}
function Cw(e) {
  var t;
  var n = "";
  var r = "";
  if (e == null || e["!ref"] == null) {
    return [];
  }
  var i;
  var s = jr(e["!ref"]);
  var a = "";
  var o = [];
  var l = [];
  var c = Array.isArray(e);
  for (i = s.s.c; i <= s.e.c; ++i) {
    o[i] = Pr(i);
  }
  for (var u = s.s.r; u <= s.e.r; ++u) {
    a = Er(u);
    i = s.s.c;
    for (; i <= s.e.c; ++i) {
      n = o[i] + a;
      t = c ? (e[u] || [])[i] : e[n];
      r = "";
      if (t !== undefined) {
        if (t.F != null) {
          n = t.F;
          if (!t.f) {
            continue;
          }
          r = t.f;
          if (n.indexOf(":") == -1) {
            n = n + ":" + n;
          }
        }
        if (t.f != null) {
          r = t.f;
        } else {
          if (t.t == "z") {
            continue;
          }
          if (t.t == "n" && t.v != null) {
            r = "" + t.v;
          } else if (t.t == "b") {
            r = t.v ? "TRUE" : "FALSE";
          } else if (t.w !== undefined) {
            r = "'" + t.w;
          } else {
            if (t.v === undefined) {
              continue;
            }
            r = t.t == "s" ? "'" + t.v : "" + t.v;
          }
        }
        l[l.length] = n + "=" + r;
      }
    }
  }
  return l;
}
function Ew(e, t, n) {
  var r;
  var i = n || {};
  var s = +!i.skipHeader;
  var a = e || {};
  var o = 0;
  var l = 0;
  if (a && i.origin != null) {
    if (typeof i.origin == "number") {
      o = i.origin;
    } else {
      var c = typeof i.origin == "string" ? Lr(i.origin) : i.origin;
      o = c.r;
      l = c.c;
    }
  }
  var u = {
    s: {
      c: 0,
      r: 0,
    },
    e: {
      c: l,
      r: o + t.length - 1 + s,
    },
  };
  if (a["!ref"]) {
    var d = jr(a["!ref"]);
    u.e.c = Math.max(u.e.c, d.e.c);
    u.e.r = Math.max(u.e.r, d.e.r);
    if (o == -1) {
      o = d.e.r + 1;
      u.e.r = o + t.length - 1 + s;
    }
  } else if (o == -1) {
    o = 0;
    u.e.r = t.length - 1 + s;
  }
  var p = i.header || [];
  var h = 0;
  t.forEach(function (e, t) {
    st(e).forEach(function (n) {
      if ((h = p.indexOf(n)) == -1) {
        p[(h = p.length)] = n;
      }
      var c = e[n];
      var u = "z";
      var d = "";
      var f = Rr({
        c: l + h,
        r: o + t + s,
      });
      r = Tw(a, f);
      if (!c || typeof c !== "object" || c instanceof Date) {
        if (typeof c == "number") {
          u = "n";
        } else if (typeof c == "boolean") {
          u = "b";
        } else if (typeof c == "string") {
          u = "s";
        } else if (c instanceof Date) {
          u = "d";
          if (!i.cellDates) {
            u = "n";
            c = dt(c);
          }
          d = i.dateNF || Y[14];
        } else if (c === null && i.nullError) {
          u = "e";
          c = 0;
        }
        if (r) {
          r.t = u;
          r.v = c;
          delete r.w;
          delete r.R;
          if (d) {
            r.z = d;
          }
        } else {
          a[f] = r = {
            t: u,
            v: c,
          };
        }
        if (d) {
          r.z = d;
        }
      } else {
        a[f] = c;
      }
    });
  });
  u.e.c = Math.max(u.e.c, l + p.length - 1);
  var f = Er(o);
  if (s) {
    for (h = 0; h < p.length; ++h) {
      a[Pr(h + l) + f] = {
        t: "s",
        v: p[h],
      };
    }
  }
  a["!ref"] = qr(u);
  return a;
}
function Iw(e, t) {
  return Ew(null, e, t);
}
function Tw(e, t, n) {
  if (typeof t == "string") {
    if (Array.isArray(e)) {
      var r = Lr(t);
      e[r.r] ||= [];
      return (e[r.r][r.c] ||= {
        t: "z",
      });
    }
    return (e[t] ||= {
      t: "z",
    });
  }
  return Tw(
    e,
    Rr(
      typeof t != "number"
        ? t
        : {
            r: t,
            c: n || 0,
          },
    ),
  );
}
function Aw(e, t) {
  if (typeof t == "number") {
    if (t >= 0 && e.SheetNames.length > t) {
      return t;
    }
    throw new Error("Cannot find sheet # " + t);
  }
  if (typeof t == "string") {
    var n = e.SheetNames.indexOf(t);
    if (n > -1) {
      return n;
    }
    throw new Error("Cannot find sheet name |" + t + "|");
  }
  throw new Error("Cannot find sheet |" + t + "|");
}
function Pw() {
  return {
    SheetNames: [],
    Sheets: {},
  };
}
function Dw(e, t, n, r) {
  var i = 1;
  if (!n) {
    for (; i <= 65535; ++i, n = undefined) {
      if (e.SheetNames.indexOf((n = "Sheet" + i)) == -1) {
        break;
      }
    }
  }
  if (!n || e.SheetNames.length >= 65535) {
    throw new Error("Too many worksheets");
  }
  if (r && e.SheetNames.indexOf(n) >= 0) {
    var s = n.match(/(^.*?)(\d+)$/);
    i = (s && +s[2]) || 0;
    var a = (s && s[1]) || n;
    for (++i; i <= 65535; ++i) {
      if (e.SheetNames.indexOf((n = a + i)) == -1) {
        break;
      }
    }
  }
  Xm(n);
  if (e.SheetNames.indexOf(n) >= 0) {
    throw new Error("Worksheet with name |" + n + "| already exists!");
  }
  e.SheetNames.push(n);
  e.Sheets[n] = t;
  return n;
}
function Mw(e, t, n) {
  e.Workbook ||= {};
  e.Workbook.Sheets ||= [];
  var r = Aw(e, t);
  e.Workbook.Sheets[r] ||= {};
  switch (n) {
    case 0:
    case 1:
    case 2:
      break;
    default:
      throw new Error("Bad sheet visibility setting " + n);
  }
  e.Workbook.Sheets[r].Hidden = n;
}
function Ow(e, t) {
  e.z = t;
  return e;
}
function Lw(e, t, n) {
  if (t) {
    e.l = {
      Target: t,
    };
    if (n) {
      e.l.Tooltip = n;
    }
  } else {
    delete e.l;
  }
  return e;
}
function Rw(e, t, n) {
  return Lw(e, "#" + t, n);
}
function Nw(e, t, n) {
  e.c ||= [];
  e.c.push({
    t: t,
    a: n || "SheetJS",
  });
}
function qw(e, t, n, r) {
  for (
    var i = typeof t != "string" ? t : jr(t),
      s = typeof t == "string" ? t : qr(t),
      a = i.s.r;
    a <= i.e.r;
    ++a
  ) {
    for (var o = i.s.c; o <= i.e.c; ++o) {
      var l = Tw(e, a, o);
      l.t = "n";
      l.F = s;
      delete l.v;
      if (a == i.s.r && o == i.s.c) {
        l.f = n;
        if (r) {
          l.D = true;
        }
      }
    }
  }
  return e;
}
var jw;
var Fw = {
  encode_col: Pr,
  encode_row: Er,
  encode_cell: Rr,
  encode_range: qr,
  decode_col: Ar,
  decode_row: Cr,
  split_cell: Or,
  decode_cell: Lr,
  decode_range: Nr,
  format_cell: Ur,
  sheet_add_aoa: $r,
  sheet_add_json: Ew,
  sheet_add_dom: Vy,
  aoa_to_sheet: Vr,
  json_to_sheet: Iw,
  table_to_sheet: zy,
  table_to_book: Wy,
  sheet_to_csv: Sw,
  sheet_to_txt: xw,
  sheet_to_json: bw,
  sheet_to_html: $y,
  sheet_to_formulae: Cw,
  sheet_to_row_object_array: bw,
  sheet_get_cell: Tw,
  book_new: Pw,
  book_append_sheet: Dw,
  book_set_sheet_visibility: Mw,
  cell_set_number_format: Ow,
  cell_set_hyperlink: Lw,
  cell_set_internal_link: Rw,
  cell_add_comment: Nw,
  sheet_set_array_formula: qw,
  consts: {
    SHEET_VISIBLE: 0,
    SHEET_HIDDEN: 1,
    SHEET_VERY_HIDDEN: 2,
  },
};
function Uw(e) {
  jw = e;
}
function Bw(e, t) {
  var n = jw();
  var r = t == null ? {} : t;
  if (e == null || e["!ref"] == null) {
    n.push(null);
    return n;
  }
  var i = jr(e["!ref"]);
  var s = r.FS !== undefined ? r.FS : ",";
  var a = s.charCodeAt(0);
  var o = r.RS !== undefined ? r.RS : "\n";
  var l = o.charCodeAt(0);
  var c = new RegExp((s == "|" ? "\\|" : s) + "+$");
  var u = "";
  var d = [];
  r.dense = Array.isArray(e);
  var p = (r.skipHidden && e["!cols"]) || [];
  var h = (r.skipHidden && e["!rows"]) || [];
  for (var f = i.s.c; f <= i.e.c; ++f) {
    if (!(p[f] || {}).hidden) {
      d[f] = Pr(f);
    }
  }
  var m = i.s.r;
  var g = false;
  var y = 0;
  n._read = function () {
    if (!g) {
      g = true;
      return n.push("﻿");
    }
    while (m <= i.e.r) {
      ++m;
      if (
        !(h[m - 1] || {}).hidden &&
        ((u = kw(e, i, m - 1, d, a, l, s, r)),
        u != null &&
          (r.strip && (u = u.replace(c, "")), u || r.blankrows !== false))
      ) {
        return n.push((y++ ? o : "") + u);
      }
    }
    return n.push(null);
  };
  return n;
}
function $w(e, t) {
  var n = jw();
  var r = t || {};
  var i = r.header ?? jy;
  var s = r.footer ?? Fy;
  n.push(i);
  var a = Nr(e["!ref"]);
  r.dense = Array.isArray(e);
  n.push(By(e, a, r));
  var o = a.s.r;
  var l = false;
  n._read = function () {
    if (o > a.e.r) {
      if (!l) {
        l = true;
        n.push("</table>" + s);
      }
      return n.push(null);
    }
    while (o <= a.e.r) {
      n.push(qy(e, a, o, r));
      ++o;
      break;
    }
  };
  return n;
}
function Vw(e, t) {
  var n = jw({
    objectMode: true,
  });
  if (e == null || e["!ref"] == null) {
    n.push(null);
    return n;
  }
  var r = {
    t: "n",
    v: 0,
  };
  var i = 0;
  var s = 1;
  var a = [];
  var o = 0;
  var l = "";
  var c = {
    s: {
      r: 0,
      c: 0,
    },
    e: {
      r: 0,
      c: 0,
    },
  };
  var u = t || {};
  var d = u.range ?? e["!ref"];
  if (u.header === 1) {
    i = 1;
  } else if (u.header === "A") {
    i = 2;
  } else if (Array.isArray(u.header)) {
    i = 3;
  }
  switch (typeof d) {
    case "string":
      c = jr(d);
      break;
    case "number":
      c = jr(e["!ref"]);
      c.s.r = d;
      break;
    default:
      c = d;
  }
  if (i > 0) {
    s = 0;
  }
  var p = Er(c.s.r);
  var h = [];
  var f = 0;
  var m = Array.isArray(e);
  var g = c.s.r;
  var y = 0;
  var _ = {};
  if (m && !e[g]) {
    e[g] = [];
  }
  var w = (u.skipHidden && e["!cols"]) || [];
  var b = (u.skipHidden && e["!rows"]) || [];
  for (y = c.s.c; y <= c.e.c; ++y) {
    if (!(w[y] || {}).hidden) {
      h[y] = Pr(y);
      r = m ? e[g][y] : e[h[y] + p];
      switch (i) {
        case 1:
          a[y] = y - c.s.c;
          break;
        case 2:
          a[y] = h[y];
          break;
        case 3:
          a[y] = u.header[y - c.s.c];
          break;
        default:
          if (r == null) {
            r = {
              w: "__EMPTY",
              t: "s",
            };
          }
          l = o = Ur(r, null, u);
          f = _[o] || 0;
          if (f) {
            do {
              l = o + "_" + f++;
            } while (_[l]);
            _[o] = f;
            _[l] = 1;
          } else {
            _[o] = 1;
          }
          a[y] = l;
      }
    }
  }
  g = c.s.r + s;
  n._read = function () {
    while (g <= c.e.r) {
      if (!(b[g - 1] || {}).hidden) {
        var t = ww(e, c, g, h, i, a, m, u);
        ++g;
        if (
          t.isempty === false ||
          (i === 1 ? u.blankrows !== false : u.blankrows)
        ) {
          n.push(t.row);
          return;
        }
      }
    }
    return n.push(null);
  };
  return n;
}
var zw = {
  to_json: Vw,
  to_html: $w,
  to_csv: Bw,
  set_readable: Uw,
};
const Ww = r.version;

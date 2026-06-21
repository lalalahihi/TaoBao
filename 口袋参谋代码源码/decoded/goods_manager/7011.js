require.d(exports, {
  uv: function () {
    return p;
  },
});
require("./4114.js");
var r = require("./8182.js");
const i = (function (e) {
  var t = {};
  var n = (t.lib = {});
  function r() {}
  var i = (n.Base = {
    extend: function (e) {
      r.prototype = this;
      var t = new r();
      if (e) {
        t.mixIn(e);
      }
      if (!t.hasOwnProperty("init")) {
        t.init = function () {
          t.$super.init.apply(this, arguments);
        };
      }
      t.init.prototype = t;
      t.$super = this;
      return t;
    },
    create: function () {
      var e = this.extend();
      e.init.apply(e, arguments);
      return e;
    },
    init: function () {},
    mixIn: function (e) {
      for (var t in e) {
        if (e.hasOwnProperty(t)) {
          this[t] = e[t];
        }
      }
      if (e.hasOwnProperty("toString")) {
        this.toString = e.toString;
      }
    },
    clone: function () {
      return this.init.prototype.extend(this);
    },
  });
  var s = (n.WordArray = i.extend({
    init: function (e, t) {
      e = this.words = e || [];
      this.sigBytes = t !== undefined ? t : e.length * 4;
    },
    toString: function (e) {
      return (e || o).stringify(this);
    },
    concat: function (e) {
      var t = this.words;
      var n = e.words;
      var r = this.sigBytes;
      e = e.sigBytes;
      this.clamp();
      if (r % 4) {
        for (var i = 0; i < e; i++) {
          t[(r + i) >>> 2] |=
            ((n[i >>> 2] >>> (24 - (i % 4) * 8)) & 255) <<
            (24 - ((r + i) % 4) * 8);
        }
      } else if (n.length > 65535) {
        for (i = 0; i < e; i += 4) {
          t[(r + i) >>> 2] = n[i >>> 2];
        }
      } else {
        t.push.apply(t, n);
      }
      this.sigBytes += e;
      return this;
    },
    clamp: function () {
      var t = this.words;
      var n = this.sigBytes;
      t[n >>> 2] &= -1 << (32 - (n % 4) * 8);
      t.length = e.ceil(n / 4);
    },
    clone: function () {
      var e = i.clone.call(this);
      e.words = this.words.slice(0);
      return e;
    },
    random: function (t) {
      var n = [];
      for (var r = 0; r < t; r += 4) {
        n.push((e.random() * 4294967296) | 0);
      }
      return new s.init(n, t);
    },
  }));
  var a = (t.enc = {});
  var o = (a.Hex = {
    stringify: function (e) {
      var t = e.words;
      e = e.sigBytes;
      var n = [];
      for (var r = 0; r < e; r++) {
        var i = (t[r >>> 2] >>> (24 - (r % 4) * 8)) & 255;
        n.push((i >>> 4).toString(16));
        n.push((i & 15).toString(16));
      }
      return n.join("");
    },
    parse: function (e) {
      for (var t = e.length, n = [], r = 0; r < t; r += 2) {
        n[r >>> 3] |= parseInt(e.substr(r, 2), 16) << (24 - (r % 8) * 4);
      }
      return new s.init(n, t / 2);
    },
  });
  var l = (a.Latin1 = {
    stringify: function (e) {
      var t = e.words;
      e = e.sigBytes;
      var n = [];
      for (var r = 0; r < e; r++) {
        n.push(String.fromCharCode((t[r >>> 2] >>> (24 - (r % 4) * 8)) & 255));
      }
      return n.join("");
    },
    parse: function (e) {
      for (var t = e.length, n = [], r = 0; r < t; r++) {
        n[r >>> 2] |= (e.charCodeAt(r) & 255) << (24 - (r % 4) * 8);
      }
      return new s.init(n, t);
    },
  });
  var c = (a.Utf8 = {
    stringify: function (e) {
      try {
        return decodeURIComponent(escape(l.stringify(e)));
      } catch (t) {
        throw Error("Malformed UTF-8 data");
      }
    },
    parse: function (e) {
      return l.parse(unescape(encodeURIComponent(e)));
    },
  });
  var u = (n.BufferedBlockAlgorithm = i.extend({
    reset: function () {
      this._data = new s.init();
      this._nDataBytes = 0;
    },
    _append: function (e) {
      if (typeof e == "string") {
        e = c.parse(e);
      }
      this._data.concat(e);
      this._nDataBytes += e.sigBytes;
    },
    _process: function (t) {
      var n = this._data;
      var r = n.words;
      var i = n.sigBytes;
      var a = this.blockSize;
      var o = i / (a * 4);
      o = t ? e.ceil(o) : e.max((o | 0) - this._minBufferSize, 0);
      t = o * a;
      i = e.min(t * 4, i);
      if (t) {
        for (var l = 0; l < t; l += a) {
          this._doProcessBlock(r, l);
        }
        l = r.splice(0, t);
        n.sigBytes -= i;
      }
      return new s.init(l, i);
    },
    clone: function () {
      var e = i.clone.call(this);
      e._data = this._data.clone();
      return e;
    },
    _minBufferSize: 0,
  }));
  n.Hasher = u.extend({
    cfg: i.extend(),
    init: function (e) {
      this.cfg = this.cfg.extend(e);
      this.reset();
    },
    reset: function () {
      u.reset.call(this);
      this._doReset();
    },
    update: function (e) {
      this._append(e);
      this._process();
      return this;
    },
    finalize: function (e) {
      if (e) {
        this._append(e);
      }
      return this._doFinalize();
    },
    blockSize: 16,
    _createHelper: function (e) {
      return function (t, n) {
        return new e.init(n).finalize(t);
      };
    },
    _createHmacHelper: function (e) {
      return function (t, n) {
        return new d.HMAC.init(e, n).finalize(t);
      };
    },
  });
  var d = (t.algo = {});
  return t;
})(Math);
async function s(e, t = 15000) {
  return new Promise((n, r) => {
    const i =
      "__jdApi_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9);
    let s = null;
    const a = (e) => {
      if (e.source !== window) {
        return;
      }
      const t = e.data;
      if (t && t.type === "JD_API_RESPONSE" && t.messageId === i) {
        window.removeEventListener("message", a);
        if (s) {
          clearTimeout(s);
        }
        if (t.success) {
          n(t.result);
        } else {
          r(new Error(t.error || "执行失败"));
        }
      }
    };
    window.addEventListener("message", a);
    s = setTimeout(() => {
      window.removeEventListener("message", a);
      r(new Error("代码执行超时"));
    }, t);
    const o = `\n            (async function() {\n                const messageId = '${i}';\n                try {\n                    const __result = await (async function() {\n                        ${e}\n                    })();\n                    window.postMessage({\n                        type: 'JD_API_RESPONSE',\n                        messageId: messageId,\n                        success: true,\n                        result: __result\n                    }, '*');\n                } catch (e) {\n                    window.postMessage({\n                        type: 'JD_API_RESPONSE',\n                        messageId: messageId,\n                        success: false,\n                        error: e.message || String(e)\n                    }, '*');\n                }\n            })();\n        `;
    const l = document.createElement("script");
    l.textContent = o;
    document.head.appendChild(l);
    l.remove();
  });
}
(function (e) {
  var t = i;
  var n = t.lib;
  var r = n.WordArray;
  var s = n.Hasher;
  n = t.algo;
  var a = [];
  var o = [];
  (function () {
    function t(t) {
      for (var n = e.sqrt(t), r = 2; r <= n; r++) {
        if (!(t % r)) {
          return false;
        }
      }
      return true;
    }
    function n(e) {
      return ((e - (e | 0)) * 4294967296) | 0;
    }
    var r = 2;
    for (var i = 0; i < 64; ) {
      if (t(r)) {
        if (i < 8) {
          a[i] = n(e.pow(r, 0.5));
        }
        o[i] = n(e.pow(r, 1 / 3));
        i++;
      }
      r++;
    }
  })();
  var l = [];
  n = n.SHA256 = s.extend({
    _doReset: function () {
      this._hash = new r.init(a.slice(0));
    },
    _doProcessBlock: function (e, t) {
      var n = this._hash.words;
      var r = n[0];
      var i = n[1];
      var s = n[2];
      var a = n[3];
      var c = n[4];
      var u = n[5];
      var d = n[6];
      var p = n[7];
      for (var h = 0; h < 64; h++) {
        if (h < 16) {
          l[h] = e[t + h] | 0;
        } else {
          var f = l[h - 15];
          var m = l[h - 2];
          l[h] =
            (((f << 25) | (f >>> 7)) ^ ((f << 14) | (f >>> 18)) ^ (f >>> 3)) +
            l[h - 7] +
            (((m << 15) | (m >>> 17)) ^ ((m << 13) | (m >>> 19)) ^ (m >>> 10)) +
            l[h - 16];
        }
        f =
          p +
          (((c << 26) | (c >>> 6)) ^
            ((c << 21) | (c >>> 11)) ^
            ((c << 7) | (c >>> 25))) +
          ((c & u) ^ (~c & d)) +
          o[h] +
          l[h];
        m =
          (((r << 30) | (r >>> 2)) ^
            ((r << 19) | (r >>> 13)) ^
            ((r << 10) | (r >>> 22))) +
          ((r & i) ^ (r & s) ^ (i & s));
        p = d;
        d = u;
        u = c;
        c = (a + f) | 0;
        a = s;
        s = i;
        i = r;
        r = (f + m) | 0;
      }
      n[0] = (n[0] + r) | 0;
      n[1] = (n[1] + i) | 0;
      n[2] = (n[2] + s) | 0;
      n[3] = (n[3] + a) | 0;
      n[4] = (n[4] + c) | 0;
      n[5] = (n[5] + u) | 0;
      n[6] = (n[6] + d) | 0;
      n[7] = (n[7] + p) | 0;
    },
    _doFinalize: function () {
      var t = this._data;
      var n = t.words;
      var r = this._nDataBytes * 8;
      var i = t.sigBytes * 8;
      n[i >>> 5] |= 128 << (24 - (i % 32));
      n[14 + (((i + 64) >>> 9) << 4)] = e.floor(r / 4294967296);
      n[15 + (((i + 64) >>> 9) << 4)] = r;
      t.sigBytes = n.length * 4;
      this._process();
      return this._hash;
    },
    clone: function () {
      var e = s.clone.call(this);
      e._hash = this._hash.clone();
      return e;
    },
  });
  t.SHA256 = s._createHelper(n);
  t.HmacSHA256 = s._createHmacHelper(n);
})(Math);
let a = {
  ParamsSign_4: null,
  ParamsSign_5: null,
};
const o = {
  ParamsSign_4:
    "https://storage.360buyimg.com/webcontainer/js_security_v3_0.1.5.js?v=2406",
  ParamsSign_5:
    "https://storage.360buyimg.com/webcontainer/js_security_v3_0.1.8.js",
};
async function l(e) {
  if (a[e]) {
    return a[e];
  }
  const t = o[e];
  if (!t) {
    throw new Error(`未知的签名版本: ${e}`);
  }
  const n = await r.Browser_axios({
    method: "get",
    url: t,
  });
  a[e] = n.data;
  return n.data;
}
async function c(e, t = {}) {
  const { signAppId: n = "0248a", signVersion: r = "ParamsSign_4" } = t;
  try {
    const t = JSON.parse(JSON.stringify(e));
    t.body = i.SHA256(JSON.stringify(e.body)).toString().toUpperCase();
    const a = await l(r);
    const o = `\n            ${a}\n            \n            const ps = new ParamsSign({\n                appId: '${n}',\n                preRequest: false,\n                debug: false,\n                onSign: function(e) {}\n            });\n            \n            const JSONData = ${JSON.stringify(t)};\n            const res = await ps.sign(JSONData); \n            return res;\n        `;
    const c = await s(o);
    if (!c || !c.h5st) {
      throw new Error("签名结果无效");
    }
    return c;
  } catch (a) {
    throw a;
  }
}
function u() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (e) {
    const t = (Math.random() * 16) | 0;
    const n = e === "x" ? t : (t & 3) | 8;
    return n.toString(16);
  });
}
async function d(e = "https://shop.jd.com/") {
  return await r.Browser_get_cookies_by_url(e);
}
async function p(e) {
  const {
    appId: t,
    api: n,
    v: i = "1.0",
    body: s,
    baseUrl: a = "https://sff.jd.com/api",
    headers: o = {},
    options: l = {},
  } = e;
  const {
    signAppId: p = "0248a",
    signVersion: h = "ParamsSign_4",
    cookieUrl: f = "https://media.shop.jd.com",
    timeout: m = 15000,
    retryCount: g = 3,
  } = l;
  if (!t || !n) {
    throw new Error("appId 和 api 为必需参数");
  }
  const y = {
    appId: t,
    api: n,
    v: i,
    body: s,
  };
  const _ = await c(y, {
    signAppId: p,
    signVersion: h,
  });
  const w = await d(f);
  const b = (e, t) => {
    const n = e.match(new RegExp(`(?:^|;\\s*)${t}=([^;]*)`));
    if (n) {
      return n[1];
    } else {
      return "";
    }
  };
  const v = b(w, "3AB9D23F7A4B3CSS");
  const k = {
    method: "POST",
    url: `${a}?v=${i}&appId=${t}&api=${n}`,
    headers: {
      accept: "application/json, text/plain, */*",
      "accept-language": "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
      "content-type": "application/json;charset=UTF-8",
      "user-agent": navigator.userAgent,
      "sec-ch-ua-platform": `'${navigator.userAgentData.platform}'`,
      "dsm-eid": v,
      "dsm-lang": "zh-CN",
      "dsm-platform": "pc",
      "dsm-site": "",
      "dsm-trace-id": u(),
      h5st: _.h5st,
      origin: "https://media.shop.jd.com",
      referer: "https://media.shop.jd.com/",
      Cookie: w,
      ...o,
    },
    data: s,
  };
  let S = null;
  for (let c = 0; c < g; c++) {
    try {
      const { url: e, ...t } = k;
      const n = await r.Browser_axios_server(e, {
        ...t,
        isJson: true,
      });
      const i = n;
      if (i?.code === 200 || i?.code === "200") {
        return i;
      }
      const s = i?.msg || "请求失败";
      S = new Error(s);
    } catch (x) {
      S = x;
    }
    if (c < g - 1) {
      await r.sleep((c + 1) * 1000);
    }
  }
  throw S || new Error("请求失败");
}

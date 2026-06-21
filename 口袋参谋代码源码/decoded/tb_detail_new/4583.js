require.d(exports, {
  aesEncrypt: function () {
    return l;
  },
});
const i = "7f13fa1e98efddf3";
const a = "2fb13fa181ddfc22";
let o = null;
let n = null;
function r() {
  const t = window.CryptoJS;
  if (t) {
    if (!o) {
      o = t.enc.Utf8.parse(i);
      n = t.enc.Utf8.parse(a);
    }
    return {
      CryptoJS: t,
      key: o,
      iv: n,
    };
  } else {
    return null;
  }
}
function l(t) {
  const e = r();
  if (!e) {
    return "";
  }
  try {
    return e.CryptoJS.AES.encrypt(t, e.key, {
      iv: e.iv,
      mode: e.CryptoJS.mode.CBC,
      padding: e.CryptoJS.pad.Pkcs7,
    }).toString();
  } catch (s) {
    return "";
  }
}

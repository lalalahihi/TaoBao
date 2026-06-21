require.d(exports, {
  aesEncrypt: function () {
    return l;
  },
});
const r = "7f13fa1e98efddf3";
const i = "2fb13fa181ddfc22";
let s = null;
let a = null;
function o() {
  const e = window.CryptoJS;
  if (e) {
    if (!s) {
      s = e.enc.Utf8.parse(r);
      a = e.enc.Utf8.parse(i);
    }
    return {
      CryptoJS: e,
      key: s,
      iv: a,
    };
  } else {
    return null;
  }
}
function l(e) {
  const t = o();
  if (!t) {
    return "";
  }
  try {
    return t.CryptoJS.AES.encrypt(e, t.key, {
      iv: t.iv,
      mode: t.CryptoJS.mode.CBC,
      padding: t.CryptoJS.pad.Pkcs7,
    }).toString();
  } catch (n) {
    return "";
  }
}

require.d(exports, {
  aesEncrypt: function () {
    return c;
  },
});
const i = "7f13fa1e98efddf3";
const n = "2fb13fa181ddfc22";
let o = null;
let r = null;
function s() {
  const t = window.CryptoJS;
  if (t) {
    if (!o) {
      o = t.enc.Utf8.parse(i);
      r = t.enc.Utf8.parse(n);
    }
    return {
      CryptoJS: t,
      key: o,
      iv: r,
    };
  } else {
    return null;
  }
}
function c(t) {
  const e = s();
  if (!e) {
    return "";
  }
  try {
    return e.CryptoJS.AES.encrypt(t, e.key, {
      iv: e.iv,
      mode: e.CryptoJS.mode.CBC,
      padding: e.CryptoJS.pad.Pkcs7,
    }).toString();
  } catch (a) {
    return "";
  }
}

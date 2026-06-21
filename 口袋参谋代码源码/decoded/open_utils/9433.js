var o = require("./4576.js");
var i = Object.defineProperty;
module.exports = function (t, e) {
  try {
    i(o, t, {
      value: e,
      configurable: true,
      writable: true,
    });
  } catch (n) {
    o[t] = e;
  }
  return e;
};

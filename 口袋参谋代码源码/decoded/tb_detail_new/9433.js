var i = require("./4576.js");
var a = Object.defineProperty;
module.exports = function (t, e) {
  try {
    a(i, t, {
      value: e,
      configurable: true,
      writable: true,
    });
  } catch (s) {
    i[t] = e;
  }
  return e;
};

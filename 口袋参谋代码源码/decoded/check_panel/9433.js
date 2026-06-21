var i = require("./4576.js");
var n = Object.defineProperty;
module.exports = function (t, e) {
  try {
    n(i, t, {
      value: e,
      configurable: true,
      writable: true,
    });
  } catch (a) {
    i[t] = e;
  }
  return e;
};

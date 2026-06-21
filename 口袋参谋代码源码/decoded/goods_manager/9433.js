var r = require("./4576.js");
var i = Object.defineProperty;
module.exports = function (e, t) {
  try {
    i(r, e, {
      value: t,
      configurable: true,
      writable: true,
    });
  } catch (n) {
    r[e] = t;
  }
  return t;
};

var i = require("./3724.js");
var a = require("./4376.js");
var o = TypeError;
var n = Object.getOwnPropertyDescriptor;
var r =
  i &&
  !(function () {
    if (this !== undefined) {
      return true;
    }
    try {
      Object.defineProperty([], "length", {
        writable: false,
      }).length = 1;
    } catch (t) {
      return t instanceof TypeError;
    }
  })();
module.exports = r
  ? function (t, e) {
      if (a(t) && !n(t, "length").writable) {
        throw new o("Cannot set read only .length");
      }
      return (t.length = e);
    }
  : function (t, e) {
      return (t.length = e);
    };

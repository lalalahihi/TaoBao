var i = require("./3724.js");
var n = require("./4376.js");
var o = TypeError;
var r = Object.getOwnPropertyDescriptor;
var s =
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
module.exports = s
  ? function (t, e) {
      if (n(t) && !r(t, "length").writable) {
        throw new o("Cannot set read only .length");
      }
      return (t.length = e);
    }
  : function (t, e) {
      return (t.length = e);
    };

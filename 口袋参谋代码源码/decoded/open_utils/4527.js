var o = require("./3724.js");
var i = require("./4376.js");
var a = TypeError;
var r = Object.getOwnPropertyDescriptor;
var s =
  o &&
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
      if (i(t) && !r(t, "length").writable) {
        throw new a("Cannot set read only .length");
      }
      return (t.length = e);
    }
  : function (t, e) {
      return (t.length = e);
    };

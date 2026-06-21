var r = require("./3724.js");
var i = require("./4376.js");
var s = TypeError;
var a = Object.getOwnPropertyDescriptor;
var o =
  r &&
  !(function () {
    if (this !== undefined) {
      return true;
    }
    try {
      Object.defineProperty([], "length", {
        writable: false,
      }).length = 1;
    } catch (e) {
      return e instanceof TypeError;
    }
  })();
module.exports = o
  ? function (e, t) {
      if (i(e) && !a(e, "length").writable) {
        throw new s("Cannot set read only .length");
      }
      return (e.length = t);
    }
  : function (e, t) {
      return (e.length = t);
    };

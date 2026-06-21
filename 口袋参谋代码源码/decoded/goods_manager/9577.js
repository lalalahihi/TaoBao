var r = require("./9928.js");
var i = require("./4644.js");
var s = require("./1108.js");
var a = require("./1291.js");
var o = require("./5854.js");
var l = i.aTypedArray;
var c = i.getTypedArrayConstructor;
var u = i.exportTypedArrayMethod;
var d = !!(function () {
  try {
    new Int8Array(1).with(2, {
      valueOf: function () {
        throw 8;
      },
    });
  } catch (e) {
    return e === 8;
  }
})();
u(
  "with",
  {
    with: function (e, t) {
      var n = l(this);
      var i = a(e);
      var u = s(n) ? o(t) : +t;
      return r(n, c(n), i, u);
    },
  }.with,
  !d,
);

var o = require("./9928.js");
var i = require("./4644.js");
var a = require("./1108.js");
var r = require("./1291.js");
var s = require("./5854.js");
var c = i.aTypedArray;
var d = i.getTypedArrayConstructor;
var l = i.exportTypedArrayMethod;
var p = !!(function () {
  try {
    new Int8Array(1).with(2, {
      valueOf: function () {
        throw 8;
      },
    });
  } catch (t) {
    return t === 8;
  }
})();
l(
  "with",
  {
    with: function (t, e) {
      var n = c(this);
      var i = r(t);
      var l = a(n) ? s(e) : +e;
      return o(n, d(n), i, l);
    },
  }.with,
  !p,
);

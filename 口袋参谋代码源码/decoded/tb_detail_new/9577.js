var i = require("./9928.js");
var a = require("./4644.js");
var o = require("./1108.js");
var n = require("./1291.js");
var r = require("./5854.js");
var l = a.aTypedArray;
var c = a.getTypedArrayConstructor;
var d = a.exportTypedArrayMethod;
var u = !!(function () {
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
d(
  "with",
  {
    with: function (t, e) {
      var s = l(this);
      var a = n(t);
      var d = o(s) ? r(e) : +e;
      return i(s, c(s), a, d);
    },
  }.with,
  !u,
);

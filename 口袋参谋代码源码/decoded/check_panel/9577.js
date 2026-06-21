var i = require("./9928.js");
var n = require("./4644.js");
var o = require("./1108.js");
var r = require("./1291.js");
var s = require("./5854.js");
var c = n.aTypedArray;
var d = n.getTypedArrayConstructor;
var l = n.exportTypedArrayMethod;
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
      var a = c(this);
      var n = r(t);
      var l = o(a) ? s(e) : +e;
      return i(a, d(a), n, l);
    },
  }.with,
  !p,
);

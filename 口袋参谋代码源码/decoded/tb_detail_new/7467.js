var i = require("./7628.js");
var a = require("./4644.js");
var o = a.aTypedArray;
var n = a.exportTypedArrayMethod;
var r = a.getTypedArrayConstructor;
n("toReversed", function () {
  return i(o(this), r(this));
});

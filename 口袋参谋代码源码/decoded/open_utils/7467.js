var o = require("./7628.js");
var i = require("./4644.js");
var a = i.aTypedArray;
var r = i.exportTypedArrayMethod;
var s = i.getTypedArrayConstructor;
r("toReversed", function () {
  return o(a(this), s(this));
});

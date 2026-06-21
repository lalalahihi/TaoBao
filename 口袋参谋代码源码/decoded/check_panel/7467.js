var i = require("./7628.js");
var n = require("./4644.js");
var o = n.aTypedArray;
var r = n.exportTypedArrayMethod;
var s = n.getTypedArrayConstructor;
r("toReversed", function () {
  return i(o(this), s(this));
});

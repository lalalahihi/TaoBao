var r = require("./7628.js");
var i = require("./4644.js");
var s = i.aTypedArray;
var a = i.exportTypedArrayMethod;
var o = i.getTypedArrayConstructor;
a("toReversed", function () {
  return r(s(this), o(this));
});

var i = require("./4644.js");
var n = require("./9504.js");
var o = require("./9306.js");
var r = require("./5370.js");
var s = i.aTypedArray;
var c = i.getTypedArrayConstructor;
var d = i.exportTypedArrayMethod;
var l = n(i.TypedArrayPrototype.sort);
d("toSorted", function (t) {
  if (t !== undefined) {
    o(t);
  }
  var e = s(this);
  var a = r(c(e), e);
  return l(a, t);
});

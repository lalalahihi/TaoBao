var o = require("./4644.js");
var i = require("./9504.js");
var a = require("./9306.js");
var r = require("./5370.js");
var s = o.aTypedArray;
var c = o.getTypedArrayConstructor;
var d = o.exportTypedArrayMethod;
var l = i(o.TypedArrayPrototype.sort);
d("toSorted", function (t) {
  if (t !== undefined) {
    a(t);
  }
  var e = s(this);
  var n = r(c(e), e);
  return l(n, t);
});

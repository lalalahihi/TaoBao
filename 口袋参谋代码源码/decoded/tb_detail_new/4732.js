var i = require("./4644.js");
var a = require("./9504.js");
var o = require("./9306.js");
var n = require("./5370.js");
var r = i.aTypedArray;
var l = i.getTypedArrayConstructor;
var c = i.exportTypedArrayMethod;
var d = a(i.TypedArrayPrototype.sort);
c("toSorted", function (t) {
  if (t !== undefined) {
    o(t);
  }
  var e = r(this);
  var s = n(l(e), e);
  return d(s, t);
});

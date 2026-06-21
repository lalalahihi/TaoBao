var r = require("./4644.js");
var i = require("./9504.js");
var s = require("./9306.js");
var a = require("./5370.js");
var o = r.aTypedArray;
var l = r.getTypedArrayConstructor;
var c = r.exportTypedArrayMethod;
var u = i(r.TypedArrayPrototype.sort);
c("toSorted", function (e) {
  if (e !== undefined) {
    s(e);
  }
  var t = o(this);
  var n = a(l(t), t);
  return u(n, e);
});

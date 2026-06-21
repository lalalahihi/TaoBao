var n = {}.propertyIsEnumerable;
var r = Object.getOwnPropertyDescriptor;
var i =
  r &&
  !n.call(
    {
      1: 2,
    },
    1,
  );
exports.f = i
  ? function (e) {
      var t = r(this, e);
      return !!t && t.enumerable;
    }
  : n;

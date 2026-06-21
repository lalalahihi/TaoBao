var s = {}.propertyIsEnumerable;
var i = Object.getOwnPropertyDescriptor;
var a =
  i &&
  !s.call(
    {
      1: 2,
    },
    1,
  );
exports.f = a
  ? function (t) {
      var e = i(this, t);
      return !!e && e.enumerable;
    }
  : s;

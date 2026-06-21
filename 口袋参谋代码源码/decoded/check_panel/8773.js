var a = {}.propertyIsEnumerable;
var i = Object.getOwnPropertyDescriptor;
var n =
  i &&
  !a.call(
    {
      1: 2,
    },
    1,
  );
exports.f = n
  ? function (t) {
      var e = i(this, t);
      return !!e && e.enumerable;
    }
  : a;

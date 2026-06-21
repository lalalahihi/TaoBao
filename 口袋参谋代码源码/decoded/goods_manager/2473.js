function r(e) {
  r =
    typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
      ? function (e) {
          return typeof e;
        }
      : function (e) {
          if (
            e &&
            typeof Symbol == "function" &&
            e.constructor === Symbol &&
            e !== Symbol.prototype
          ) {
            return "symbol";
          } else {
            return typeof e;
          }
        };
  return r(e);
}
function i(e, t) {
  if (r(e) != "object" || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var i = n.call(e, t || "default");
    if (r(i) != "object") {
      return i;
    }
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function s(e) {
  var t = i(e, "string");
  if (r(t) == "symbol") {
    return t;
  } else {
    return t + "";
  }
}
function a(e, t, n) {
  if ((t = s(t)) in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  } else {
    e[t] = n;
  }
  return e;
}
require.d(exports, {
  A: function () {
    return a;
  },
});

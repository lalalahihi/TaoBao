function r(e) {
  return e && e.Math === Math && e;
}
module.exports =
  r(typeof globalThis == "object" && globalThis) ||
  r(typeof window == "object" && window) ||
  r(typeof self == "object" && self) ||
  r(typeof require.g == "object" && require.g) ||
  r(typeof this == "object" && this) ||
  (function () {
    return this;
  })() ||
  Function("return this")();

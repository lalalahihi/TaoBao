function o(t) {
  return t && t.Math === Math && t;
}
module.exports =
  o(typeof globalThis == "object" && globalThis) ||
  o(typeof window == "object" && window) ||
  o(typeof self == "object" && self) ||
  o(typeof require.g == "object" && require.g) ||
  o(typeof this == "object" && this) ||
  (function () {
    return this;
  })() ||
  Function("return this")();

function i(t) {
  return t && t.Math === Math && t;
}
module.exports =
  i(typeof globalThis == "object" && globalThis) ||
  i(typeof window == "object" && window) ||
  i(typeof self == "object" && self) ||
  i(typeof require.g == "object" && require.g) ||
  i(typeof this == "object" && this) ||
  (function () {
    return this;
  })() ||
  Function("return this")();

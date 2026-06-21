var e = typeof document == "object" && document.all;
module.exports =
  typeof e == "undefined" && e !== undefined
    ? function (t) {
        return typeof t == "function" || t === e;
      }
    : function (t) {
        return typeof t == "function";
      };

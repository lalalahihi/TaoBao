var t = typeof document == "object" && document.all;
module.exports =
  typeof t == "undefined" && t !== undefined
    ? function (e) {
        return typeof e == "function" || e === t;
      }
    : function (e) {
        return typeof e == "function";
      };

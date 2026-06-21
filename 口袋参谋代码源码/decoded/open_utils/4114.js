var o = require("./6518.js");
var i = require("./8981.js");
var a = require("./6198.js");
var r = require("./4527.js");
var s = require("./6837.js");
var c = require("./9039.js");
var d = c(function () {
  return (
    [].push.call(
      {
        length: 4294967296,
      },
      1,
    ) !== 4294967297
  );
});
function l() {
  try {
    Object.defineProperty([], "length", {
      writable: false,
    }).push();
  } catch (t) {
    return t instanceof TypeError;
  }
}
var p = d || !l();
o(
  {
    target: "Array",
    proto: true,
    arity: 1,
    forced: p,
  },
  {
    push: function (t) {
      var e = i(this);
      var n = a(e);
      var o = arguments.length;
      s(n + o);
      for (var c = 0; c < o; c++) {
        e[n] = arguments[c];
        n++;
      }
      r(e, n);
      return n;
    },
  },
);

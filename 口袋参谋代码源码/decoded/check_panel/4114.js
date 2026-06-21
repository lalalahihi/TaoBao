var i = require("./6518.js");
var n = require("./8981.js");
var o = require("./6198.js");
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
i(
  {
    target: "Array",
    proto: true,
    arity: 1,
    forced: p,
  },
  {
    push: function (t) {
      var e = n(this);
      var a = o(e);
      var i = arguments.length;
      s(a + i);
      for (var c = 0; c < i; c++) {
        e[a] = arguments[c];
        a++;
      }
      r(e, a);
      return a;
    },
  },
);

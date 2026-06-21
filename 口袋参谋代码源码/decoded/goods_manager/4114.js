var r = require("./6518.js");
var i = require("./8981.js");
var s = require("./6198.js");
var a = require("./4527.js");
var o = require("./6837.js");
var l = require("./9039.js");
var c = l(function () {
  return (
    [].push.call(
      {
        length: 4294967296,
      },
      1,
    ) !== 4294967297
  );
});
function u() {
  try {
    Object.defineProperty([], "length", {
      writable: false,
    }).push();
  } catch (e) {
    return e instanceof TypeError;
  }
}
var d = c || !u();
r(
  {
    target: "Array",
    proto: true,
    arity: 1,
    forced: d,
  },
  {
    push: function (e) {
      var t = i(this);
      var n = s(t);
      var r = arguments.length;
      o(n + r);
      for (var l = 0; l < r; l++) {
        t[n] = arguments[l];
        n++;
      }
      a(t, n);
      return n;
    },
  },
);

var i = require("./6518.js");
var a = require("./8981.js");
var o = require("./6198.js");
var n = require("./4527.js");
var r = require("./6837.js");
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
function d() {
  try {
    Object.defineProperty([], "length", {
      writable: false,
    }).push();
  } catch (t) {
    return t instanceof TypeError;
  }
}
var u = c || !d();
i(
  {
    target: "Array",
    proto: true,
    arity: 1,
    forced: u,
  },
  {
    push: function (t) {
      var e = a(this);
      var s = o(e);
      var i = arguments.length;
      r(s + i);
      for (var l = 0; l < i; l++) {
        e[s] = arguments[l];
        s++;
      }
      n(e, s);
      return s;
    },
  },
);

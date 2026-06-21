var i = require("./6518.js");
var a = require("./9039.js");
var o = require("./8750.js");
var n = require("./4916.js");
var r =
  !n("intersection") ||
  a(function () {
    return (
      String(Array.from(new Set([1, 2, 3]).intersection(new Set([3, 2])))) !==
      "3,2"
    );
  });
i(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: r,
  },
  {
    intersection: o,
  },
);

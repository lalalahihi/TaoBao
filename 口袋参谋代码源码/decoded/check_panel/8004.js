var i = require("./6518.js");
var n = require("./9039.js");
var o = require("./8750.js");
var r = require("./4916.js");
var s =
  !r("intersection") ||
  n(function () {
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
    forced: s,
  },
  {
    intersection: o,
  },
);

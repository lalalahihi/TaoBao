var r = require("./6518.js");
var i = require("./9039.js");
var s = require("./8750.js");
var a = require("./4916.js");
var o =
  !a("intersection") ||
  i(function () {
    return (
      String(Array.from(new Set([1, 2, 3]).intersection(new Set([3, 2])))) !==
      "3,2"
    );
  });
r(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: o,
  },
  {
    intersection: s,
  },
);

var r = require("./6518.js");
var i = require("./3838.js");
var s = require("./4916.js");
r(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: !s("isSubsetOf"),
  },
  {
    isSubsetOf: i,
  },
);

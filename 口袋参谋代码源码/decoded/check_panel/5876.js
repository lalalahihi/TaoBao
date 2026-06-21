var i = require("./6518.js");
var n = require("./3838.js");
var o = require("./4916.js");
i(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: !o("isSubsetOf"),
  },
  {
    isSubsetOf: n,
  },
);

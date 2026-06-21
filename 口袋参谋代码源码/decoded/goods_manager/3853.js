var r = require("./6518.js");
var i = require("./4449.js");
var s = require("./4916.js");
r(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: !s("isDisjointFrom"),
  },
  {
    isDisjointFrom: i,
  },
);

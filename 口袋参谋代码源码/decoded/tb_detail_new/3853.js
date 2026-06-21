var i = require("./6518.js");
var a = require("./4449.js");
var o = require("./4916.js");
i(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: !o("isDisjointFrom"),
  },
  {
    isDisjointFrom: a,
  },
);

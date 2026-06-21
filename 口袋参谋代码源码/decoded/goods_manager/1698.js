var r = require("./6518.js");
var i = require("./4204.js");
var s = require("./4916.js");
r(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: !s("union"),
  },
  {
    union: i,
  },
);

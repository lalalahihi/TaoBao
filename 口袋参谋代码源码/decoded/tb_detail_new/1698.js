var i = require("./6518.js");
var a = require("./4204.js");
var o = require("./4916.js");
i(
  {
    target: "Set",
    proto: true,
    real: true,
    forced: !o("union"),
  },
  {
    union: a,
  },
);

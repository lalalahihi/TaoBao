var r = require("./8227.js");
var i = r("toStringTag");
var s = {
  [i]: "z",
};
module.exports = String(s) === "[object z]";

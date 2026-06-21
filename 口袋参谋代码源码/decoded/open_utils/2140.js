var o = require("./8227.js");
var i = o("toStringTag");
var a = {
  [i]: "z",
};
module.exports = String(a) === "[object z]";

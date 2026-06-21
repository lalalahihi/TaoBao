var i = require("./8227.js");
var n = i("toStringTag");
var o = {
  [n]: "z",
};
module.exports = String(o) === "[object z]";

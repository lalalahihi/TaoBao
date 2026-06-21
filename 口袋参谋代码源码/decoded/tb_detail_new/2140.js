var i = require("./8227.js");
var a = i("toStringTag");
var o = {
  [a]: "z",
};
module.exports = String(o) === "[object z]";

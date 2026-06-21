var i = require("./5745.js");
var n = require("./3392.js");
var o = i("keys");
module.exports = function (t) {
  return (o[t] ||= n(t));
};

var r = require("./5745.js");
var i = require("./3392.js");
var s = r("keys");
module.exports = function (e) {
  return (s[e] ||= i(e));
};

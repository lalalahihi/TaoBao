var o = require("./9504.js");
var i = 0;
var a = Math.random();
var r = o((1).toString);
module.exports = function (t) {
  return "Symbol(" + (t === undefined ? "" : t) + ")_" + r(++i + a, 36);
};

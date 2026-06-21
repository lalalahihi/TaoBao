var i = require("./9504.js");
var n = 0;
var o = Math.random();
var r = i((1).toString);
module.exports = function (t) {
  return "Symbol(" + (t === undefined ? "" : t) + ")_" + r(++n + o, 36);
};

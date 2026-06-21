var i = require("./9504.js");
var a = 0;
var o = Math.random();
var n = i((1).toString);
module.exports = function (t) {
  return "Symbol(" + (t === undefined ? "" : t) + ")_" + n(++a + o, 36);
};

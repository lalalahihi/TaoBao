var r = require("./9504.js");
var i = 0;
var s = Math.random();
var a = r((1).toString);
module.exports = function (e) {
  return "Symbol(" + (e === undefined ? "" : e) + ")_" + a(++i + s, 36);
};

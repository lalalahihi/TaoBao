var i = require("./9039.js");
module.exports = !i(function () {
  var t = function () {}.bind();
  return typeof t != "function" || t.hasOwnProperty("prototype");
});

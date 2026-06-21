var o = require("./9039.js");
module.exports = !o(function () {
  var t = function () {}.bind();
  return typeof t != "function" || t.hasOwnProperty("prototype");
});

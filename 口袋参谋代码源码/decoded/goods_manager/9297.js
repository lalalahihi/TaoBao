var r = require("./9504.js");
var i = require("./8981.js");
var s = r({}.hasOwnProperty);
module.exports =
  Object.hasOwn ||
  function (e, t) {
    return s(i(e), t);
  };

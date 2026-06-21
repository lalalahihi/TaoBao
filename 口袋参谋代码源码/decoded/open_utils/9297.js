var o = require("./9504.js");
var i = require("./8981.js");
var a = o({}.hasOwnProperty);
module.exports =
  Object.hasOwn ||
  function (t, e) {
    return a(i(t), e);
  };

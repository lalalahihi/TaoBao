var i = require("./9504.js");
var a = require("./8981.js");
var o = i({}.hasOwnProperty);
module.exports =
  Object.hasOwn ||
  function (t, e) {
    return o(a(t), e);
  };

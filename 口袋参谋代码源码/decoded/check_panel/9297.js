var i = require("./9504.js");
var n = require("./8981.js");
var o = i({}.hasOwnProperty);
module.exports =
  Object.hasOwn ||
  function (t, e) {
    return o(n(t), e);
  };

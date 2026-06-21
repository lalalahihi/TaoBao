var i = require("./616.js");
var n = Function.prototype.call;
module.exports = i
  ? n.bind(n)
  : function () {
      return n.apply(n, arguments);
    };

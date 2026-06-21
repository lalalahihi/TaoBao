var i = require("./616.js");
var a = Function.prototype.call;
module.exports = i
  ? a.bind(a)
  : function () {
      return a.apply(a, arguments);
    };

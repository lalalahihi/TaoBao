var o = require("./616.js");
var i = Function.prototype.call;
module.exports = o
  ? i.bind(i)
  : function () {
      return i.apply(i, arguments);
    };

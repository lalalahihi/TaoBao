var r = require("./616.js");
var i = Function.prototype.call;
module.exports = r
  ? i.bind(i)
  : function () {
      return i.apply(i, arguments);
    };

var o = require("./616.js");
var i = Function.prototype;
var a = i.call;
var r = o && i.bind.bind(a, a);
module.exports = o
  ? r
  : function (t) {
      return function () {
        return a.apply(t, arguments);
      };
    };

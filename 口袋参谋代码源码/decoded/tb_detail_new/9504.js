var i = require("./616.js");
var a = Function.prototype;
var o = a.call;
var n = i && a.bind.bind(o, o);
module.exports = i
  ? n
  : function (t) {
      return function () {
        return o.apply(t, arguments);
      };
    };

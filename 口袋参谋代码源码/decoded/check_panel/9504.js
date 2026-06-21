var i = require("./616.js");
var n = Function.prototype;
var o = n.call;
var r = i && n.bind.bind(o, o);
module.exports = i
  ? r
  : function (t) {
      return function () {
        return o.apply(t, arguments);
      };
    };

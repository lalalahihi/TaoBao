var r = require("./616.js");
var i = Function.prototype;
var s = i.call;
var a = r && i.bind.bind(s, s);
module.exports = r
  ? a
  : function (e) {
      return function () {
        return s.apply(e, arguments);
      };
    };

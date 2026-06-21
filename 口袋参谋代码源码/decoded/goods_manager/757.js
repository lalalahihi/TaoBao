var r = require("./7751.js");
var i = require("./4901.js");
var s = require("./1625.js");
var a = require("./7040.js");
var o = Object;
module.exports = a
  ? function (e) {
      return typeof e == "symbol";
    }
  : function (e) {
      var t = r("Symbol");
      return i(t) && s(t.prototype, o(e));
    };

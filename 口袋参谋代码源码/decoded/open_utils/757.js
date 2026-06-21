var o = require("./7751.js");
var i = require("./4901.js");
var a = require("./1625.js");
var r = require("./7040.js");
var s = Object;
module.exports = r
  ? function (t) {
      return typeof t == "symbol";
    }
  : function (t) {
      var e = o("Symbol");
      return i(e) && a(e.prototype, s(t));
    };

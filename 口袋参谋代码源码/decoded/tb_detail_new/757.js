var i = require("./7751.js");
var a = require("./4901.js");
var o = require("./1625.js");
var n = require("./7040.js");
var r = Object;
module.exports = n
  ? function (t) {
      return typeof t == "symbol";
    }
  : function (t) {
      var e = i("Symbol");
      return a(e) && o(e.prototype, r(t));
    };

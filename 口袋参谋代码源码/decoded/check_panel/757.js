var i = require("./7751.js");
var n = require("./4901.js");
var o = require("./1625.js");
var r = require("./7040.js");
var s = Object;
module.exports = r
  ? function (t) {
      return typeof t == "symbol";
    }
  : function (t) {
      var e = i("Symbol");
      return n(e) && o(e.prototype, s(t));
    };

var r = require("./7751.js");
var i = require("./9504.js");
var s = require("./8480.js");
var a = require("./3717.js");
var o = require("./8551.js");
var l = i([].concat);
module.exports =
  r("Reflect", "ownKeys") ||
  function (e) {
    var t = s.f(o(e));
    var n = a.f;
    if (n) {
      return l(t, n(e));
    } else {
      return t;
    }
  };

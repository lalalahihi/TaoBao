var o = require("./7751.js");
var i = require("./9504.js");
var a = require("./8480.js");
var r = require("./3717.js");
var s = require("./8551.js");
var c = i([].concat);
module.exports =
  o("Reflect", "ownKeys") ||
  function (t) {
    var e = a.f(s(t));
    var n = r.f;
    if (n) {
      return c(e, n(t));
    } else {
      return e;
    }
  };

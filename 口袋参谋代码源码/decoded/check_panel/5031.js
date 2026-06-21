var i = require("./7751.js");
var n = require("./9504.js");
var o = require("./8480.js");
var r = require("./3717.js");
var s = require("./8551.js");
var c = n([].concat);
module.exports =
  i("Reflect", "ownKeys") ||
  function (t) {
    var e = o.f(s(t));
    var a = r.f;
    if (a) {
      return c(e, a(t));
    } else {
      return e;
    }
  };

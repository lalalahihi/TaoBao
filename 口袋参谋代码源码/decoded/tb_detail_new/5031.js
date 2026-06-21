var i = require("./7751.js");
var a = require("./9504.js");
var o = require("./8480.js");
var n = require("./3717.js");
var r = require("./8551.js");
var l = a([].concat);
module.exports =
  i("Reflect", "ownKeys") ||
  function (t) {
    var e = o.f(r(t));
    var s = n.f;
    if (s) {
      return l(e, s(t));
    } else {
      return e;
    }
  };

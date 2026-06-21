var i = require("./9504.js");
var n = require("./507.js");
var o = require("./4402.js");
var r = o.Set;
var s = o.proto;
var c = i(s.forEach);
var d = i(s.keys);
var l = d(new r()).next;
module.exports = function (t, e, a) {
  if (a) {
    return n(
      {
        iterator: d(t),
        next: l,
      },
      e,
    );
  } else {
    return c(t, e);
  }
};

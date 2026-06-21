var i = require("./9504.js");
var a = require("./507.js");
var o = require("./4402.js");
var n = o.Set;
var r = o.proto;
var l = i(r.forEach);
var c = i(r.keys);
var d = c(new n()).next;
module.exports = function (t, e, s) {
  if (s) {
    return a(
      {
        iterator: c(t),
        next: d,
      },
      e,
    );
  } else {
    return l(t, e);
  }
};

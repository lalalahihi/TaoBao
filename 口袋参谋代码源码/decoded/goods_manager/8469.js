var r = require("./9504.js");
var i = require("./507.js");
var s = require("./4402.js");
var a = s.Set;
var o = s.proto;
var l = r(o.forEach);
var c = r(o.keys);
var u = c(new a()).next;
module.exports = function (e, t, n) {
  if (n) {
    return i(
      {
        iterator: c(e),
        next: u,
      },
      t,
    );
  } else {
    return l(e, t);
  }
};

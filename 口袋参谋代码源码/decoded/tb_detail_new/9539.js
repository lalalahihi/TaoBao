var i = require("./9565.js");
var a = require("./8551.js");
var o = require("./5966.js");
module.exports = function (t, e, s) {
  var n;
  var r;
  a(t);
  try {
    n = o(t, "return");
    if (!n) {
      if (e === "throw") {
        throw s;
      }
      return s;
    }
    n = i(n, t);
  } catch (l) {
    r = true;
    n = l;
  }
  if (e === "throw") {
    throw s;
  }
  if (r) {
    throw n;
  }
  a(n);
  return s;
};

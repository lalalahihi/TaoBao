var r = require("./9565.js");
var i = require("./8551.js");
var s = require("./5966.js");
module.exports = function (e, t, n) {
  var a;
  var o;
  i(e);
  try {
    a = s(e, "return");
    if (!a) {
      if (t === "throw") {
        throw n;
      }
      return n;
    }
    a = r(a, e);
  } catch (l) {
    o = true;
    a = l;
  }
  if (t === "throw") {
    throw n;
  }
  if (o) {
    throw a;
  }
  i(a);
  return n;
};

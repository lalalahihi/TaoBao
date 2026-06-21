var i = require("./9565.js");
var n = require("./8551.js");
var o = require("./5966.js");
module.exports = function (t, e, a) {
  var r;
  var s;
  n(t);
  try {
    r = o(t, "return");
    if (!r) {
      if (e === "throw") {
        throw a;
      }
      return a;
    }
    r = i(r, t);
  } catch (c) {
    s = true;
    r = c;
  }
  if (e === "throw") {
    throw a;
  }
  if (s) {
    throw r;
  }
  n(r);
  return a;
};

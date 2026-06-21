var o = require("./1291.js");
var i = require("./8014.js");
var a = RangeError;
module.exports = function (t) {
  if (t === undefined) {
    return 0;
  }
  var e = o(t);
  var n = i(e);
  if (e !== n) {
    throw new a("Wrong length or index");
  }
  return n;
};

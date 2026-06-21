var i = require("./1291.js");
var n = require("./8014.js");
var o = RangeError;
module.exports = function (t) {
  if (t === undefined) {
    return 0;
  }
  var e = i(t);
  var a = n(e);
  if (e !== a) {
    throw new o("Wrong length or index");
  }
  return a;
};

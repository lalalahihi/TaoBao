var i = require("./1291.js");
var a = require("./8014.js");
var o = RangeError;
module.exports = function (t) {
  if (t === undefined) {
    return 0;
  }
  var e = i(t);
  var s = a(e);
  if (e !== s) {
    throw new o("Wrong length or index");
  }
  return s;
};

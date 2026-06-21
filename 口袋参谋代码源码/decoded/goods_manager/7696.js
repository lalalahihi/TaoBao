var r = require("./1291.js");
var i = require("./8014.js");
var s = RangeError;
module.exports = function (e) {
  if (e === undefined) {
    return 0;
  }
  var t = r(e);
  var n = i(t);
  if (t !== n) {
    throw new s("Wrong length or index");
  }
  return n;
};

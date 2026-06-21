var i = require("./4402.js");
var n = require("./8469.js");
var o = i.Set;
var r = i.add;
module.exports = function (t) {
  var e = new o();
  n(t, function (t) {
    r(e, t);
  });
  return e;
};

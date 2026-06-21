var r = require("./4402.js");
var i = require("./8469.js");
var s = r.Set;
var a = r.add;
module.exports = function (e) {
  var t = new s();
  i(e, function (e) {
    a(t, e);
  });
  return t;
};

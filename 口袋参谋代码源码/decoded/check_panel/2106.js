var i = require("./283.js");
var n = require("./4913.js");
module.exports = function (t, e, a) {
  if (a.get) {
    i(a.get, e, {
      getter: true,
    });
  }
  if (a.set) {
    i(a.set, e, {
      setter: true,
    });
  }
  return n.f(t, e, a);
};

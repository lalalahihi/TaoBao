var r = require("./283.js");
var i = require("./4913.js");
module.exports = function (e, t, n) {
  if (n.get) {
    r(n.get, t, {
      getter: true,
    });
  }
  if (n.set) {
    r(n.set, t, {
      setter: true,
    });
  }
  return i.f(e, t, n);
};

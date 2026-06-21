var o = require("./283.js");
var i = require("./4913.js");
module.exports = function (t, e, n) {
  if (n.get) {
    o(n.get, e, {
      getter: true,
    });
  }
  if (n.set) {
    o(n.set, e, {
      setter: true,
    });
  }
  return i.f(t, e, n);
};

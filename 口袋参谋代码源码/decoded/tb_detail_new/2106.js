var i = require("./283.js");
var a = require("./4913.js");
module.exports = function (t, e, s) {
  if (s.get) {
    i(s.get, e, {
      getter: true,
    });
  }
  if (s.set) {
    i(s.set, e, {
      setter: true,
    });
  }
  return a.f(t, e, s);
};

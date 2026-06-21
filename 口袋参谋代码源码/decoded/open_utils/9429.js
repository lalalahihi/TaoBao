var o = require("./4576.js");
var i = require("./6193.js");
module.exports = function (t) {
  if (i) {
    try {
      return o.process.getBuiltinModule(t);
    } catch (e) {}
    try {
      return Function('return require("' + t + '")')();
    } catch (e) {}
  }
};

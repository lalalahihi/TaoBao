var i = require("./4576.js");
var n = require("./6193.js");
module.exports = function (t) {
  if (n) {
    try {
      return i.process.getBuiltinModule(t);
    } catch (e) {}
    try {
      return Function('return require("' + t + '")')();
    } catch (e) {}
  }
};

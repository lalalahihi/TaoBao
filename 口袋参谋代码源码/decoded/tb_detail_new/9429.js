var i = require("./4576.js");
var a = require("./6193.js");
module.exports = function (t) {
  if (a) {
    try {
      return i.process.getBuiltinModule(t);
    } catch (e) {}
    try {
      return Function('return require("' + t + '")')();
    } catch (e) {}
  }
};

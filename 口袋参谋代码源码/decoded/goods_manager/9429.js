var r = require("./4576.js");
var i = require("./6193.js");
module.exports = function (e) {
  if (i) {
    try {
      return r.process.getBuiltinModule(e);
    } catch (t) {}
    try {
      return Function('return require("' + e + '")')();
    } catch (t) {}
  }
};

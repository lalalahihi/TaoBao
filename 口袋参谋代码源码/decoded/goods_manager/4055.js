var r = require("./4576.js");
var i = require("./34.js");
var s = r.document;
var a = i(s) && i(s.createElement);
module.exports = function (e) {
  if (a) {
    return s.createElement(e);
  } else {
    return {};
  }
};

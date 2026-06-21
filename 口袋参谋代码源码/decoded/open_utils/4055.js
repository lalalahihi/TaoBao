var o = require("./4576.js");
var i = require("./34.js");
var a = o.document;
var r = i(a) && i(a.createElement);
module.exports = function (t) {
  if (r) {
    return a.createElement(t);
  } else {
    return {};
  }
};

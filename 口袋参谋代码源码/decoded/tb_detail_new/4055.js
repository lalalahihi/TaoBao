var i = require("./4576.js");
var a = require("./34.js");
var o = i.document;
var n = a(o) && a(o.createElement);
module.exports = function (t) {
  if (n) {
    return o.createElement(t);
  } else {
    return {};
  }
};

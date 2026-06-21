var i = require("./4576.js");
var n = require("./34.js");
var o = i.document;
var r = n(o) && n(o.createElement);
module.exports = function (t) {
  if (r) {
    return o.createElement(t);
  } else {
    return {};
  }
};

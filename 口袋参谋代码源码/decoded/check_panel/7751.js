var i = require("./4576.js");
var n = require("./4901.js");
function o(t) {
  if (n(t)) {
    return t;
  } else {
    return undefined;
  }
}
module.exports = function (t, e) {
  if (arguments.length < 2) {
    return o(i[t]);
  } else {
    return i[t] && i[t][e];
  }
};

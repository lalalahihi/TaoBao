var o = require("./4576.js");
var i = require("./4901.js");
function a(t) {
  if (i(t)) {
    return t;
  } else {
    return undefined;
  }
}
module.exports = function (t, e) {
  if (arguments.length < 2) {
    return a(o[t]);
  } else {
    return o[t] && o[t][e];
  }
};

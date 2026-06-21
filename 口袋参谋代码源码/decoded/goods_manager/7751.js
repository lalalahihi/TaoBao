var r = require("./4576.js");
var i = require("./4901.js");
function s(e) {
  if (i(e)) {
    return e;
  } else {
    return undefined;
  }
}
module.exports = function (e, t) {
  if (arguments.length < 2) {
    return s(r[e]);
  } else {
    return r[e] && r[e][t];
  }
};

var o = require("./4901.js");
module.exports = function (t) {
  if (typeof t == "object") {
    return t !== null;
  } else {
    return o(t);
  }
};

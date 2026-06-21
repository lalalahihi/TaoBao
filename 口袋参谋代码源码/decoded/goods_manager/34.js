var r = require("./4901.js");
module.exports = function (e) {
  if (typeof e == "object") {
    return e !== null;
  } else {
    return r(e);
  }
};

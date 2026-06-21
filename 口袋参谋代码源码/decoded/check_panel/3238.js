var i = require("./4576.js");
var n = require("./7476.js");
var o = require("./7394.js");
var r = i.ArrayBuffer;
var s = r && r.prototype;
var c = s && n(s.slice);
module.exports = function (t) {
  if (o(t) !== 0) {
    return false;
  }
  if (!c) {
    return false;
  }
  try {
    c(t, 0, 0);
    return false;
  } catch (e) {
    return true;
  }
};

var o = require("./4576.js");
var i = require("./7476.js");
var a = require("./7394.js");
var r = o.ArrayBuffer;
var s = r && r.prototype;
var c = s && i(s.slice);
module.exports = function (t) {
  if (a(t) !== 0) {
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

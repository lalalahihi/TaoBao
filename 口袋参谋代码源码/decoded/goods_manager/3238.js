var r = require("./4576.js");
var i = require("./7476.js");
var s = require("./7394.js");
var a = r.ArrayBuffer;
var o = a && a.prototype;
var l = o && i(o.slice);
module.exports = function (e) {
  if (s(e) !== 0) {
    return false;
  }
  if (!l) {
    return false;
  }
  try {
    l(e, 0, 0);
    return false;
  } catch (t) {
    return true;
  }
};

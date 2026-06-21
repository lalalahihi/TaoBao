var i = require("./4576.js");
var a = require("./7476.js");
var o = require("./7394.js");
var n = i.ArrayBuffer;
var r = n && n.prototype;
var l = r && a(r.slice);
module.exports = function (t) {
  if (o(t) !== 0) {
    return false;
  }
  if (!l) {
    return false;
  }
  try {
    l(t, 0, 0);
    return false;
  } catch (e) {
    return true;
  }
};

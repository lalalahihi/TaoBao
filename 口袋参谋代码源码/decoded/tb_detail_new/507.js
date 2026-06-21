var i = require("./9565.js");
module.exports = function (t, e, s) {
  var a;
  var o;
  var n = s ? t : t.iterator;
  var r = t.next;
  while (!(a = i(r, n)).done) {
    o = e(a.value);
    if (o !== undefined) {
      return o;
    }
  }
};

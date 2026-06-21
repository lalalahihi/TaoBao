var i = require("./9565.js");
module.exports = function (t, e, a) {
  var n;
  var o;
  var r = a ? t : t.iterator;
  var s = t.next;
  while (!(n = i(s, r)).done) {
    o = e(n.value);
    if (o !== undefined) {
      return o;
    }
  }
};

var r = require("./9565.js");
module.exports = function (e, t, n) {
  var i;
  var s;
  var a = n ? e : e.iterator;
  var o = e.next;
  while (!(i = r(o, a)).done) {
    s = t(i.value);
    if (s !== undefined) {
      return s;
    }
  }
};

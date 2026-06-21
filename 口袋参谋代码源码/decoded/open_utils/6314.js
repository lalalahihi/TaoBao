module.exports = function (t) {
  var e = [];
  e.toString = function () {
    return this.map(function (e) {
      var n = "";
      var o = typeof e[5] !== "undefined";
      if (e[4]) {
        n += `@supports (${e[4]}) {`;
      }
      if (e[2]) {
        n += `@media ${e[2]} {`;
      }
      if (o) {
        n += `@layer${e[5].length > 0 ? ` ${e[5]}` : ""} {`;
      }
      n += t(e);
      if (o) {
        n += "}";
      }
      if (e[2]) {
        n += "}";
      }
      if (e[4]) {
        n += "}";
      }
      return n;
    }).join("");
  };
  e.i = function (t, n, o, i, a) {
    if (typeof t === "string") {
      t = [[null, t, undefined]];
    }
    var r = {};
    if (o) {
      for (var s = 0; s < this.length; s++) {
        var c = this[s][0];
        if (c != null) {
          r[c] = true;
        }
      }
    }
    for (var d = 0; d < t.length; d++) {
      var l = [].concat(t[d]);
      if (!o || !r[l[0]]) {
        if (typeof a !== "undefined") {
          if (typeof l[5] !== "undefined") {
            l[1] = `@layer${l[5].length > 0 ? ` ${l[5]}` : ""} {${l[1]}}`;
          }
          l[5] = a;
        }
        if (n) {
          if (l[2]) {
            l[1] = `@media ${l[2]} {${l[1]}}`;
            l[2] = n;
          } else {
            l[2] = n;
          }
        }
        if (i) {
          if (l[4]) {
            l[1] = `@supports (${l[4]}) {${l[1]}}`;
            l[4] = i;
          } else {
            l[4] = `${i}`;
          }
        }
        e.push(l);
      }
    }
  };
  return e;
};

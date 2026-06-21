module.exports = function (t) {
  var e = [];
  e.toString = function () {
    return this.map(function (e) {
      var a = "";
      var i = typeof e[5] !== "undefined";
      if (e[4]) {
        a += `@supports (${e[4]}) {`;
      }
      if (e[2]) {
        a += `@media ${e[2]} {`;
      }
      if (i) {
        a += `@layer${e[5].length > 0 ? ` ${e[5]}` : ""} {`;
      }
      a += t(e);
      if (i) {
        a += "}";
      }
      if (e[2]) {
        a += "}";
      }
      if (e[4]) {
        a += "}";
      }
      return a;
    }).join("");
  };
  e.i = function (t, a, i, n, o) {
    if (typeof t === "string") {
      t = [[null, t, undefined]];
    }
    var r = {};
    if (i) {
      for (var s = 0; s < this.length; s++) {
        var c = this[s][0];
        if (c != null) {
          r[c] = true;
        }
      }
    }
    for (var d = 0; d < t.length; d++) {
      var l = [].concat(t[d]);
      if (!i || !r[l[0]]) {
        if (typeof o !== "undefined") {
          if (typeof l[5] !== "undefined") {
            l[1] = `@layer${l[5].length > 0 ? ` ${l[5]}` : ""} {${l[1]}}`;
          }
          l[5] = o;
        }
        if (a) {
          if (l[2]) {
            l[1] = `@media ${l[2]} {${l[1]}}`;
            l[2] = a;
          } else {
            l[2] = a;
          }
        }
        if (n) {
          if (l[4]) {
            l[1] = `@supports (${l[4]}) {${l[1]}}`;
            l[4] = n;
          } else {
            l[4] = `${n}`;
          }
        }
        e.push(l);
      }
    }
  };
  return e;
};

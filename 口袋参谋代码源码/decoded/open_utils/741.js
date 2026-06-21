var e = Math.ceil;
var n = Math.floor;
module.exports =
  Math.trunc ||
  function (t) {
    var o = +t;
    return (o > 0 ? n : e)(o);
  };

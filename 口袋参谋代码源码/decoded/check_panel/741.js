var e = Math.ceil;
var a = Math.floor;
module.exports =
  Math.trunc ||
  function (t) {
    var i = +t;
    return (i > 0 ? a : e)(i);
  };

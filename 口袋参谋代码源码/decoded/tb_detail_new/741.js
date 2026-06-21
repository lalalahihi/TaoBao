var e = Math.ceil;
var s = Math.floor;
module.exports =
  Math.trunc ||
  function (t) {
    var i = +t;
    return (i > 0 ? s : e)(i);
  };

var t = Math.ceil;
var n = Math.floor;
module.exports =
  Math.trunc ||
  function (e) {
    var r = +e;
    return (r > 0 ? n : t)(r);
  };

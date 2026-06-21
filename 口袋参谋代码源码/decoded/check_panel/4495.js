var i = require("./9519.js");
var n = require("./9039.js");
var o = require("./4576.js");
var r = o.String;
module.exports =
  !!Object.getOwnPropertySymbols &&
  !n(function () {
    var t = Symbol("symbol detection");
    return (
      !r(t) || !(Object(t) instanceof Symbol) || (!Symbol.sham && i && i < 41)
    );
  });

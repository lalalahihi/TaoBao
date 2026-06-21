var i = require("./9519.js");
var a = require("./9039.js");
var o = require("./4576.js");
var n = o.String;
module.exports =
  !!Object.getOwnPropertySymbols &&
  !a(function () {
    var t = Symbol("symbol detection");
    return (
      !n(t) || !(Object(t) instanceof Symbol) || (!Symbol.sham && i && i < 41)
    );
  });

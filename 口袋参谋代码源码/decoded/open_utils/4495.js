var o = require("./9519.js");
var i = require("./9039.js");
var a = require("./4576.js");
var r = a.String;
module.exports =
  !!Object.getOwnPropertySymbols &&
  !i(function () {
    var t = Symbol("symbol detection");
    return (
      !r(t) || !(Object(t) instanceof Symbol) || (!Symbol.sham && o && o < 41)
    );
  });

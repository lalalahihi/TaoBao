var r = require("./9519.js");
var i = require("./9039.js");
var s = require("./4576.js");
var a = s.String;
module.exports =
  !!Object.getOwnPropertySymbols &&
  !i(function () {
    var e = Symbol("symbol detection");
    return (
      !a(e) || !(Object(e) instanceof Symbol) || (!Symbol.sham && r && r < 41)
    );
  });

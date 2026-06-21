var r = require("./9504.js");
var i = require("./9039.js");
var s = require("./2195.js");
var a = Object;
var o = r("".split);
module.exports = i(function () {
  return !a("z").propertyIsEnumerable(0);
})
  ? function (e) {
      if (s(e) === "String") {
        return o(e, "");
      } else {
        return a(e);
      }
    }
  : a;

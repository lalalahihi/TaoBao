var o = require("./9504.js");
var i = require("./9039.js");
var a = require("./2195.js");
var r = Object;
var s = o("".split);
module.exports = i(function () {
  return !r("z").propertyIsEnumerable(0);
})
  ? function (t) {
      if (a(t) === "String") {
        return s(t, "");
      } else {
        return r(t);
      }
    }
  : r;

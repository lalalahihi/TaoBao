var i = require("./9504.js");
var n = require("./9039.js");
var o = require("./2195.js");
var r = Object;
var s = i("".split);
module.exports = n(function () {
  return !r("z").propertyIsEnumerable(0);
})
  ? function (t) {
      if (o(t) === "String") {
        return s(t, "");
      } else {
        return r(t);
      }
    }
  : r;

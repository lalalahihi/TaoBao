var i = require("./9504.js");
var a = require("./9039.js");
var o = require("./2195.js");
var n = Object;
var r = i("".split);
module.exports = a(function () {
  return !n("z").propertyIsEnumerable(0);
})
  ? function (t) {
      if (o(t) === "String") {
        return r(t, "");
      } else {
        return n(t);
      }
    }
  : n;

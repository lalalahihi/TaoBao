var i = require("./3724.js");
var n = require("./9297.js");
var o = Function.prototype;
var r = i && Object.getOwnPropertyDescriptor;
var s = n(o, "name");
var c = s && function () {}.name === "something";
var d = s && (!i || (i && r(o, "name").configurable));
module.exports = {
  EXISTS: s,
  PROPER: c,
  CONFIGURABLE: d,
};

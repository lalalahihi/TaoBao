var o = require("./3724.js");
var i = require("./9297.js");
var a = Function.prototype;
var r = o && Object.getOwnPropertyDescriptor;
var s = i(a, "name");
var c = s && function () {}.name === "something";
var d = s && (!o || (o && r(a, "name").configurable));
module.exports = {
  EXISTS: s,
  PROPER: c,
  CONFIGURABLE: d,
};

var r = require("./3724.js");
var i = require("./9297.js");
var s = Function.prototype;
var a = r && Object.getOwnPropertyDescriptor;
var o = i(s, "name");
var l = o && function () {}.name === "something";
var c = o && (!r || (r && a(s, "name").configurable));
module.exports = {
  EXISTS: o,
  PROPER: l,
  CONFIGURABLE: c,
};

var i = require("./3724.js");
var a = require("./9297.js");
var o = Function.prototype;
var n = i && Object.getOwnPropertyDescriptor;
var r = a(o, "name");
var l = r && function () {}.name === "something";
var c = r && (!i || (i && n(o, "name").configurable));
module.exports = {
  EXISTS: r,
  PROPER: l,
  CONFIGURABLE: c,
};

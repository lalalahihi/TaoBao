var i = require("./9504.js");
var a = Set.prototype;
module.exports = {
  Set: Set,
  add: i(a.add),
  has: i(a.has),
  remove: i(a.delete),
  proto: a,
};

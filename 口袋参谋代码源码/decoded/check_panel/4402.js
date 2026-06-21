var i = require("./9504.js");
var n = Set.prototype;
module.exports = {
  Set: Set,
  add: i(n.add),
  has: i(n.has),
  remove: i(n.delete),
  proto: n,
};

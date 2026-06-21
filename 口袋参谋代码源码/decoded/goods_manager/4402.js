var r = require("./9504.js");
var i = Set.prototype;
module.exports = {
  Set: Set,
  add: r(i.add),
  has: r(i.has),
  remove: r(i.delete),
  proto: i,
};

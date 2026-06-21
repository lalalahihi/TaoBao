var i = require("./9504.js");
var a = require("./4901.js");
var o = require("./7629.js");
var n = i(Function.toString);
if (!a(o.inspectSource)) {
  o.inspectSource = function (t) {
    return n(t);
  };
}
module.exports = o.inspectSource;

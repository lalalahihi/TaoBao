var i = require("./9504.js");
var n = require("./4901.js");
var o = require("./7629.js");
var r = i(Function.toString);
if (!n(o.inspectSource)) {
  o.inspectSource = function (t) {
    return r(t);
  };
}
module.exports = o.inspectSource;

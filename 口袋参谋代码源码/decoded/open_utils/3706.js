var o = require("./9504.js");
var i = require("./4901.js");
var a = require("./7629.js");
var r = o(Function.toString);
if (!i(a.inspectSource)) {
  a.inspectSource = function (t) {
    return r(t);
  };
}
module.exports = a.inspectSource;

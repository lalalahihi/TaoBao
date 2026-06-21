var r = require("./9504.js");
var i = require("./4901.js");
var s = require("./7629.js");
var a = r(Function.toString);
if (!i(s.inspectSource)) {
  s.inspectSource = function (e) {
    return a(e);
  };
}
module.exports = s.inspectSource;

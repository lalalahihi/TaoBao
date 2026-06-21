var i = require("./6518.js");
var a = require("./5636.js");
if (a) {
  i(
    {
      target: "ArrayBuffer",
      proto: true,
    },
    {
      transfer: function () {
        return a(this, arguments.length ? arguments[0] : undefined, true);
      },
    },
  );
}

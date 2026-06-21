var i = require("./6518.js");
var a = require("./5636.js");
if (a) {
  i(
    {
      target: "ArrayBuffer",
      proto: true,
    },
    {
      transferToFixedLength: function () {
        return a(this, arguments.length ? arguments[0] : undefined, false);
      },
    },
  );
}

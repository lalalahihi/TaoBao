var i = require("./6518.js");
var n = require("./5636.js");
if (n) {
  i(
    {
      target: "ArrayBuffer",
      proto: true,
    },
    {
      transferToFixedLength: function () {
        return n(this, arguments.length ? arguments[0] : undefined, false);
      },
    },
  );
}

var o = require("./2195.js");
module.exports =
  Array.isArray ||
  function (t) {
    return o(t) === "Array";
  };

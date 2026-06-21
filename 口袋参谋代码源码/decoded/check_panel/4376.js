var i = require("./2195.js");
module.exports =
  Array.isArray ||
  function (t) {
    return i(t) === "Array";
  };

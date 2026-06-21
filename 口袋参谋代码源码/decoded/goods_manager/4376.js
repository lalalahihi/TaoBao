var r = require("./2195.js");
module.exports =
  Array.isArray ||
  function (e) {
    return r(e) === "Array";
  };

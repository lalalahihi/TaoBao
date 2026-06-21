if (typeof PluginELEMENT === "undefined") {
  var t = new Error("Cannot find module 'PluginELEMENT'");
  t.code = "MODULE_NOT_FOUND";
  throw t;
}
module.exports = PluginELEMENT;

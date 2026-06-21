function t(e) {
  return Promise.resolve().then(function () {
    var t = new Error("Cannot find module '" + e + "'");
    t.code = "MODULE_NOT_FOUND";
    throw t;
  });
}
t.keys = function () {
  return [];
};
t.resolve = t;
t.id = 2416;
module.exports = t;

var o = require("./4576.js");
var i = require("./2839.js");
var a = require("./2195.js");
function r(t) {
  return i.slice(0, t.length) === t;
}
module.exports = (function () {
  if (r("Bun/")) {
    return "BUN";
  } else if (r("Cloudflare-Workers")) {
    return "CLOUDFLARE";
  } else if (r("Deno/")) {
    return "DENO";
  } else if (r("Node.js/")) {
    return "NODE";
  } else if (o.Bun && typeof Bun.version == "string") {
    return "BUN";
  } else if (o.Deno && typeof Deno.version == "object") {
    return "DENO";
  } else if (a(o.process) === "process") {
    return "NODE";
  } else if (o.window && o.document) {
    return "BROWSER";
  } else {
    return "REST";
  }
})();

var i = require("./4576.js");
var n = require("./2839.js");
var o = require("./2195.js");
function r(t) {
  return n.slice(0, t.length) === t;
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
  } else if (i.Bun && typeof Bun.version == "string") {
    return "BUN";
  } else if (i.Deno && typeof Deno.version == "object") {
    return "DENO";
  } else if (o(i.process) === "process") {
    return "NODE";
  } else if (i.window && i.document) {
    return "BROWSER";
  } else {
    return "REST";
  }
})();

var i = require("./4576.js");
var a = require("./2839.js");
var o = require("./2195.js");
function n(t) {
  return a.slice(0, t.length) === t;
}
module.exports = (function () {
  if (n("Bun/")) {
    return "BUN";
  } else if (n("Cloudflare-Workers")) {
    return "CLOUDFLARE";
  } else if (n("Deno/")) {
    return "DENO";
  } else if (n("Node.js/")) {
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

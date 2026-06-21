var r = require("./4576.js");
var i = require("./2839.js");
var s = require("./2195.js");
function a(e) {
  return i.slice(0, e.length) === e;
}
module.exports = (function () {
  if (a("Bun/")) {
    return "BUN";
  } else if (a("Cloudflare-Workers")) {
    return "CLOUDFLARE";
  } else if (a("Deno/")) {
    return "DENO";
  } else if (a("Node.js/")) {
    return "NODE";
  } else if (r.Bun && typeof Bun.version == "string") {
    return "BUN";
  } else if (r.Deno && typeof Deno.version == "object") {
    return "DENO";
  } else if (s(r.process) === "process") {
    return "NODE";
  } else if (r.window && r.document) {
    return "BROWSER";
  } else {
    return "REST";
  }
})();

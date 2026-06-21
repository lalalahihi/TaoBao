const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(
  path.resolve(__dirname, "../src/content/category_info_panel.js"),
  "utf8"
);

test("category automation never clicks the confirm-next button", () => {
  assert.doesNotMatch(source, /clickNextStepButtonWhenReady/);
  assert.match(source, /可点击「确认，下一步」/);
  assert.match(source, /bindNextStepWatcher/);
});

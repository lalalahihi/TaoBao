const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadShared() {
  const sandbox = { window: {}, document: {}, console, navigator: {} };
  sandbox.window.console = console;
  vm.runInNewContext(
    fs.readFileSync(path.resolve(__dirname, "../src/content/shared.js"), "utf8"),
    sandbox
  );
  return sandbox.window.__PH;
}

// extractGetdescImages 在 vm realm 内创建数组，跨 realm 用 [...] 转回本地数组再比较。
function imgs(PH, data) {
  return [...PH.extractGetdescImages(data)];
}

test("extractGetdescImages parses PC pcDescContent (<img src> HTML)", () => {
  const PH = loadShared();
  // 真实 PC 商品页 getdesc 的 data.pcDescContent 形态
  const data = {
    pcDescContent:
      '<div style="width:750.0px;"><img style="display:block;width:100.0%;" ' +
      'src="//img.alicdn.com/imgextra/i2/2961842220/O1CN01a_!!2961842220.png" size="1230x918">' +
      '<img style="display:block;" src="//img.alicdn.com/imgextra/i1/2961842220/O1CN01b_!!2961842220.png" size="734x944"></div>'
  };
  assert.deepEqual(imgs(PH, data), [
    "//img.alicdn.com/imgextra/i2/2961842220/O1CN01a_!!2961842220.png",
    "//img.alicdn.com/imgextra/i1/2961842220/O1CN01b_!!2961842220.png"
  ]);
});

test("extractGetdescImages parses mobile wdescContent.pages (<img size>URL</img>)", () => {
  const PH = loadShared();
  const data = {
    wdescContent: {
      pages: [
        "<img size=2480x212>//img.alicdn.com/imgextra/i1/2961842220/O1CN01x_!!2961842220.jpg</img>",
        "<img size=3072x3072>//img.alicdn.com/imgextra/i3/2961842220/O1CN01y_!!2961842220.jpg</img>"
      ]
    }
  };
  assert.deepEqual(imgs(PH, data), [
    "//img.alicdn.com/imgextra/i1/2961842220/O1CN01x_!!2961842220.jpg",
    "//img.alicdn.com/imgextra/i3/2961842220/O1CN01y_!!2961842220.jpg"
  ]);
});

test("extractGetdescImages tolerates missing / empty / bad input", () => {
  const PH = loadShared();
  assert.deepEqual(imgs(PH, null), []);
  assert.deepEqual(imgs(PH, {}), []);
  assert.deepEqual(imgs(PH, { pcDescContent: "纯文本无图" }), []);
  assert.deepEqual(imgs(PH, { wdescContent: { pages: [] } }), []);
});

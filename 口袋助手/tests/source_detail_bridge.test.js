const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const Core = require("../src/content/source_category_core.js");

function createHarness(options = {}) {
  const listeners = [];
  let requestCount = 0;
  const fakeWindow = {
    __PHSourceCategoryCore: Core,
    __PH_SOURCE_DETAIL_MTOP_TIMEOUT__: options.timeout || 50,
    lib: options.noMtop
      ? undefined
      : {
          mtop: {
            async request() {
              requestCount += 1;
              return {
                ret: ["SUCCESS::调用成功"],
                data: {
                  item: {
                    categoryId: "50012867",
                    rootCategoryId: "201162107",
                    title: "天窗滑块"
                  }
                }
              };
            }
          }
        },
    setTimeout,
    addEventListener(type, listener) {
      if (type === "message") listeners.push(listener);
    },
    postMessage(message) {
      listeners.forEach((listener) => listener({ source: fakeWindow, data: message }));
    }
  };
  vm.runInNewContext(
    fs.readFileSync(path.resolve(__dirname, "../src/content/source_detail_bridge.js"), "utf8"),
    {
      window: fakeWindow,
      location: { hostname: "item.taobao.com" },
      setTimeout,
      clearTimeout,
      console
    }
  );

  async function request(itemId) {
    const requestId = `source-${Date.now()}-${Math.random()}`;
    return new Promise((resolve, reject) => {
      listeners.push((event) => {
        const message = event.data;
        if (message?.direction !== "response" || message.requestId !== requestId) return;
        message.ok ? resolve(message.result) : reject(new Error(message.error));
      });
      fakeWindow.postMessage({
        channel: "PH_SOURCE_DETAIL_BRIDGE_V1",
        direction: "request",
        requestId,
        action: "GET_SOURCE_CATEGORY",
        payload: { itemId }
      });
    });
  }

  return { request, requestCount: () => requestCount };
}

test("source detail bridge caches one successful getdetail request per item", async () => {
  const harness = createHarness();
  const first = await harness.request("693388891314");
  const second = await harness.request("693388891314");

  assert.equal(first.categoryId, "50012867");
  assert.equal(second.categoryId, "50012867");
  assert.equal(harness.requestCount(), 1);
});

test("source detail bridge degrades when lib.mtop is unavailable", async () => {
  const harness = createHarness({ noMtop: true, timeout: 20 });
  const result = await harness.request("693388891314");

  assert.equal(result.categoryId, "");
  assert.equal(result.debug.status, "error");
  assert.match(result.debug.message, /source_detail_mtop_unavailable/);
});

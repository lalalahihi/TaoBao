const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const Core = require("../src/content/publish_core.js");

function createBridgeHarness(options = {}) {
  const listeners = [];
  const formValues = {
    title: "",
    catProp: {},
    images: [],
    mainImagesGroup: { images: [] },
    threeToFourImages: [],
    customSaleProp: [],
    sku: [],
    price: "",
    quantity: 0,
    startTime: {},
    tbExtractWay: {},
    tmDeliveryTime: {},
    desc: "",
    wirelessDesc: [],
    descRepublicOfSell: {
      descPageCommitParam: {
        templateContent: "{\"groups\":[],\"sellergroups\":[]}",
        changed: false,
        detailHeight: 0
      },
      descPageRenderModel: {
        descPageDO: { editRst: "{\"groups\":[],\"sellergroups\":[]}" }
      }
    }
  };
  const components = Object.fromEntries(
    Object.keys(formValues).map((name) => [name, { props: { value: formValues[name] } }])
  );
  if (options.newSkuComponent) components.sku.props.uiType = "newSku";
  components.catProp.props.dataSource = [
    { label: "品牌", name: "p-20000", dataSource: [{ text: "睿石", value: "brand-id" }] },
    { label: "型号", name: "p-20000~1", uiType: "input" }
  ];
  components.tbExtractWay.props.subItems = [
    { name: "template", dataSource: [{ text: "默认模板", value: "template-1" }] }
  ];
  components.tmDeliveryTime.props.dataSource = [{ text: "48小时内发货", value: "2" }];

  const fakeWindow = {
    __PHPublishCore: Core,
    Json: {
      models: {
        formValues,
        global: options.globalModel || { catId: "50012867", dbDraftId: "1" }
      },
      components
    },
    Json2: null,
    setTimeout,
    clearTimeout,
    addEventListener(type, listener) {
      if (type === "message") listeners.push(listener);
    },
    postMessage(message) {
      listeners.forEach((listener) => listener({ source: fakeWindow, data: message }));
    },
    XMLHttpRequest: options.XMLHttpRequest
  };
  const context = {
    window: fakeWindow,
    document: {
      cookie: options.cookie === undefined ? "XSRF-TOKEN=test-xsrf-token" : options.cookie,
      querySelector: options.querySelector || (() => null),
      querySelectorAll: options.querySelectorAll || (() => []),
      body: { innerText: options.bodyText || "" }
    },
    location: {
      href: options.locationHref || "https://item.upload.taobao.com/sell/v2/draft.htm?dbDraftId=1",
      pathname: options.locationPathname || "/sell/v2/draft.htm",
      search: options.locationSearch === undefined ? "?dbDraftId=1" : options.locationSearch
    },
    URLSearchParams,
    URL,
    Event,
    HTMLInputElement: class {},
    HTMLTextAreaElement: class {},
    FormData,
    fetch: options.fetchImpl || fetch,
    console,
    setTimeout,
    clearTimeout
  };
  vm.runInNewContext(
    fs.readFileSync(path.resolve(__dirname, "../src/content/publish_bridge.js"), "utf8"),
    context
  );

  async function request(action, payload) {
    const requestId = `${action}-${Date.now()}`;
    return new Promise((resolve, reject) => {
      listeners.push((event) => {
        const message = event.data;
        if (message?.direction !== "response" || message.requestId !== requestId) return;
        if (message.ok) resolve(message.result);
        else reject(new Error(message.error));
      });
      fakeWindow.postMessage({
        channel: "PH_PUBLISH_BRIDGE_V1",
        direction: "request",
        requestId,
        action,
        payload
      });
    });
  }

  return { request, formValues, components, window: fakeWindow };
}

function fakeInput(value = "") {
  return {
    value,
    focus() {},
    blur() {},
    dispatchEvent() { return true; }
  };
}

function reactChangeNode(props) {
  const node = {};
  node["__reactInternalInstance$test"] = {
    memoizedProps: {},
    return: {
      memoizedProps: props,
      return: null
    }
  };
  return node;
}

function fakeSkuRow() {
  const name = fakeInput("");
  const price = fakeInput("");
  const stock = fakeInput("");
  const specImage = { src: "" };
  const searchImage = { src: "" };
  const quality = { innerText: "" };
  const specTrigger = reactChangeNode({
    uploadConfig: { mediaType: "newSucaiSelector" },
    onChange(images) { specImage.src = images?.[0]?.url || ""; }
  });
  const searchTrigger = reactChangeNode({
    uploadConfig: { mediaType: "newSucaiSelector" },
    onChange(images) { searchImage.src = images?.[0]?.url || ""; }
  });
  const qualityTrigger = reactChangeNode({
    dataSource: [
      { value: "mainSku", text: "单品" },
      { value: "multipleMainSku", text: "套餐" },
      { value: "isCustomization", text: "定制" },
      { value: "notMainSkuCombine", text: "搭配/配件/赠品/样品" },
      { value: "unsaleableItem", text: "信息说明" }
    ],
    onChange(value) { quality.innerText = value?.text || ""; }
  });
  return {
    querySelector(selector) {
      if (selector === "textarea[data-real='true']") return name;
      if (selector === "td[id$='-skuPrice'] input") return price;
      if (selector === "td[id$='-skuStock'] input") return stock;
      if (selector === "td.is-sale-prop img") return specImage;
      if (selector === "td[id$='-skuPicture'] img") return searchImage;
      if (selector === "td[id$='-skuQuality']") return quality;
      if (selector.startsWith("td.is-sale-prop .empty-container")) return specTrigger;
      if (selector.startsWith("td[id$='-skuPicture'] .empty-container")) return searchTrigger;
      if (selector === "td[id$='-skuQuality'] .next-select-trigger") return qualityTrigger;
      return null;
    }
  };
}

test("MAIN bridge reports native SKU search image ratio errors", async () => {
  const harness = createBridgeHarness({
    bodyText: "SKU搜索主图: 检测到部分图片比例非1:1，请检查图片后重新上传"
  });
  const payload = {
    title: "ratio error",
    baseAttributes: {},
    mainImages: [],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: ["商品规格"],
    skus: [{ sourceKey: "a", displayName: "规格A", price: "10.00", stock: 1 }],
    price: "10.00",
    stockTotal: 1
  };

  const verified = await harness.request("VERIFY_FORM", { payload });

  assert.equal(verified.issues.includes("sku_search_image_ratio_invalid"), true);
});

test("MAIN bridge reports native 1:1 main image ratio errors", async () => {
  const harness = createBridgeHarness({
    bodyText: "1:1主图: 图片 5 比例不符合要求, 请上传1:1主图"
  });
  const payload = {
    title: "main ratio error",
    baseAttributes: {},
    mainImages: ["https://img.alicdn.com/main.jpg"],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "10.00",
    stockTotal: 1
  };

  const verified = await harness.request("VERIFY_FORM", { payload });

  assert.equal(verified.issues.includes("main_image_ratio_invalid"), true);
});

test("MAIN bridge synchronizes form values and component values", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "bridge",
    title: "适配沃尔沃 V40 天窗",
    baseAttributes: { 品牌: "睿石", 型号: "V40" },
    mainImages: ["https://img.alicdn.com/a.jpg"],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: ["颜色分类"],
    skus: [
      { sourceKey: "gray", displayName: "灰色", price: "637.00", stock: 200 },
      { sourceKey: "beige", displayName: "米色", price: "637.00", stock: 200 }
    ],
    price: "637.00",
    stockTotal: 400,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  const assets = {
    main: [{ url: "https://img.alicdn.com/a.jpg", fileId: "1" }],
    mobile: [],
    detail: [],
    sku: []
  };
  const result = await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  assert.equal(result.unresolvedFields.length, 0);
  assert.equal(harness.formValues.title, payload.title);
  assert.equal(harness.components.title.props.value, payload.title);
  assert.equal(harness.formValues.catProp["p-20000"].value, "brand-id");
  assert.equal(harness.formValues.catProp["p-20000~1"], "V40");
  assert.equal(harness.formValues.sku.length, 2);
  assert.equal(harness.components.sku.props.value.length, 2);
  assert.equal(harness.formValues.quantity, 400);
  assert.equal(harness.formValues.mainImagesGroup.images.length, 1);
  assert.equal(harness.formValues.mainImagesGroup.images[0].url, "//img.alicdn.com/a.jpg");
});

test("MAIN bridge maps sunroof support accessories to the frame accessory type", async () => {
  const harness = createBridgeHarness();
  harness.components.catProp.props.dataSource.push({
    label: "配件类型",
    name: "p-122276375",
    uiType: "select",
    dataSource: [
      { text: "天窗密封胶条", value: "seal" },
      { text: "天窗导水管", value: "drain" },
      { text: "天窗框架", value: "frame" },
      { text: "天窗盖板", value: "cover" },
      { text: "天窗开关", value: "switch" },
      { text: "天窗电机", value: "motor" },
      { text: "天窗总成", value: "assembly" }
    ]
  });
  const payload = {
    taskId: "sunroof-accessory-type",
    title: "睿石卡扣适用雪铁龙C4毕加索天窗遮阳帘支架卡扣滑块金属改良支架",
    category: { text: "汽车零部件/养护/美容/维保 > 内饰系统 > 天窗及配件" },
    baseAttributes: { 配件类型: "支架卡扣滑块" },
    mainImages: [],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "85.00",
    stockTotal: 200,
    delivery: { mode: "48h", freightTemplateId: "" }
  };

  const result = await harness.request("APPLY_MODEL_PATCH", { payload, assets: {} });

  assert.equal(result.unresolvedFields.includes("配件类型"), false);
  assert.equal(harness.formValues.catProp["p-122276375"].text, "天窗框架");
  assert.equal(harness.formValues.catProp["p-122276375"].value, "frame");
});
test("MAIN bridge prefers square-padded assets for the required 1:1 main image group", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "main-square",
    title: "smart W451 天窗支架",
    baseAttributes: {},
    mainImages: ["https://img.alicdn.com/raw-vertical.jpg"],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "85.00",
    stockTotal: 200,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  const assets = {
    main: [{
      url: "https://img.alicdn.com/raw-vertical.jpg",
      sourceUrl: "https://img.alicdn.com/raw-vertical.jpg",
      fileId: "raw"
    }],
    mainSquare: [{
      url: "https://img.alicdn.com/raw-vertical_square.jpg",
      sourceUrl: "https://img.alicdn.com/raw-vertical.jpg",
      fileId: "square",
      transform: "square_pad"
    }],
    mobile: [],
    detail: [],
    sku: []
  };

  await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  assert.equal(
    harness.formValues.mainImagesGroup.images[0].url,
    "//img.alicdn.com/raw-vertical_square.jpg"
  );
  assert.equal(
    harness.formValues.images[0].url,
    "https://img.alicdn.com/raw-vertical_square.jpg"
  );
});

test("MAIN bridge binds uploaded SKU pictures and inferred classifications", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "sku-assets",
    title: "SKU assets",
    baseAttributes: {},
    mainImages: [],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: ["Option"],
    skus: [{
      sourceKey: "bundle",
      displayName: "part+a+b",
      image: "https://img.alicdn.com/source.jpg",
      price: "10.00",
      stock: 2
    }],
    price: "10.00",
    stockTotal: 2,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  const assets = {
    main: [],
    mobile: [],
    detail: [],
    sku: [{
      key: "bundle",
      url: "https://img.alicdn.com/uploaded.jpg",
      fileId: "sku-1",
      width: 800,
      height: 800
    }]
  };

  await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  assert.equal(harness.formValues.sku[0].skuPicture[0].url, "https://img.alicdn.com/uploaded.jpg");
  assert.deepEqual(harness.formValues.sku[0].skuQuality, {
    value: "multipleMainSku",
    text: "套餐"
  });
});

test("MAIN bridge drives the rendered new-SKU React controls for images and classification", async () => {
  const row = fakeSkuRow();
  const harness = createBridgeHarness({
    newSkuComponent: true,
    querySelectorAll(selector) {
      return selector === "tr.sku-table-row" ? [row] : [];
    }
  });
  const payload = {
    taskId: "sku-react-controls",
    title: "SKU React controls",
    baseAttributes: {},
    mainImages: [],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: ["商品规格"],
    skus: [{
      sourceKey: "bundle",
      displayName: "配件+润滑脂",
      image: "https://img.alicdn.com/source.jpg",
      price: "95.00",
      stock: 37
    }],
    price: "95.00",
    stockTotal: 37
  };
  const assets = {
    sku: [{
      key: "bundle",
      url: "https://img.alicdn.com/uploaded.jpg",
      fileId: "sku-1",
      width: 800,
      height: 800
    }]
  };

  const applied = await harness.request("APPLY_DOM_SKUS", { payload, assets });
  const verified = await harness.request("VERIFY_FORM", { payload });

  assert.equal(applied.specImageCount, 1);
  assert.equal(applied.searchImageCount, 1);
  assert.equal(applied.classificationCount, 1);
  assert.equal(verified.renderedSkus.imagesMatch, true);
  assert.equal(verified.renderedSkus.classificationsMatch, true);
  assert.ok(!verified.issues.includes("sku_dom_images_missing"));
  assert.ok(!verified.issues.includes("sku_dom_classification_missing"));
});

test("MAIN bridge uses square-safe SKU search pictures while keeping original spec images", async () => {
  const row = fakeSkuRow();
  const harness = createBridgeHarness({
    newSkuComponent: true,
    querySelectorAll(selector) {
      return selector === "tr.sku-table-row" ? [row] : [];
    }
  });
  const payload = {
    taskId: "sku-square-react-controls",
    title: "SKU square React controls",
    baseAttributes: {},
    mainImages: [],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: ["商品规格"],
    skus: [{
      sourceKey: "wide",
      displayName: "一对A8专业厂塑料头拉线",
      image: "https://img.alicdn.com/source-wide.jpg",
      price: "161.00",
      stock: 130
    }],
    price: "161.00",
    stockTotal: 130
  };
  const assets = {
    sku: [{
      key: "wide",
      url: "https://img.alicdn.com/uploaded-wide.jpg",
      fileId: "sku-wide",
      width: 600,
      height: 900,
      pix: "600x900"
    }],
    skuSearch: [{
      key: "wide",
      url: "https://img.alicdn.com/uploaded-square.jpg",
      fileId: "sku-square",
      width: 800,
      height: 800,
      pix: "800x800"
    }]
  };

  await harness.request("APPLY_DOM_SKUS", { payload, assets });
  const verified = await harness.request("VERIFY_FORM", { payload });

  assert.equal(verified.renderedSkus.rows[0].specImage, "https://img.alicdn.com/uploaded-wide.jpg");
  assert.equal(verified.renderedSkus.rows[0].searchImage, "https://img.alicdn.com/uploaded-square.jpg");
  assert.equal(verified.renderedSkus.imagesMatch, true);
});
test("MAIN bridge falls back to model SKU when the custom SKU drawer cannot add values", async () => {
  let dialogOpen = false;
  let now = 0;
  const fastDate = class extends Date {
    static now() {
      now += 1000;
      return now;
    }
  };
  const createButton = {
    innerText: "创建规格",
    textContent: "创建规格",
    disabled: false,
    click() { dialogOpen = true; }
  };
  const disabledAdd = {
    disabled: true,
    getAttribute(name) { return name === "aria-disabled" ? null : ""; },
    innerText: "",
    textContent: "",
    className: "next-btn add",
    outerHTML: "<button disabled class='add'></button>"
  };
  disabledAdd["__reactInternalInstance$test"] = {
    memoizedProps: {},
    return: {
      memoizedProps: { text: "商品规格", maxItems: 0 },
      return: null
    }
  };
  const confirmButton = {
    innerText: "确认创建",
    textContent: "确认创建",
    disabled: false,
    click() {}
  };
  const specInput = fakeInput("");
  specInput.placeholder = "输入规格";
  specInput.type = "text";
  const customMode = {
    innerText: "单层展示·自定义填写规格",
    textContent: "单层展示·自定义填写规格",
    querySelector() { return { click() {} }; },
    click() {}
  };
  const dialog = {
    innerText: "选择展示模式 单层展示·自定义填写规格 商品规格(0)",
    textContent: "选择展示模式 单层展示·自定义填写规格 商品规格(0)",
    querySelector(selector) {
      if (selector === "button.add") return disabledAdd;
      if (selector === "button.add:not([disabled])") return null;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === "label") return [customMode];
      if (selector === "input[placeholder='输入规格']") return [specInput];
      if (selector === "button") return [disabledAdd, confirmButton];
      return [];
    }
  };
  const harness = createBridgeHarness({
    newSkuComponent: true,
    Date: fastDate,
    setTimeout(callback) { callback(); return 0; },
    querySelectorAll(selector) {
      if (selector === "tr.sku-table-row") return [];
      if (selector === "button") return [createButton];
      if (selector === "[role='dialog']") return dialogOpen ? [dialog] : [];
      return [];
    }
  });
  const payload = {
    taskId: "custom-disabled",
    title: "自定义规格受限",
    baseAttributes: {},
    mainImages: [],
    mobileImages: [],
    detailImages: [],
    detailText: [],
    skuDimensions: ["商品规格"],
    skus: [
      { sourceKey: "a", displayName: "规格A", image: "", price: "10.00", stock: 1 },
      { sourceKey: "b", displayName: "规格B", image: "", price: "12.00", stock: 2 }
    ],
    price: "10.00",
    stockTotal: 3
  };

  const result = await harness.request("APPLY_DOM_SKUS", { payload, assets: {} });

  assert.equal(result.modelOnlyFallback, true);
  assert.equal(harness.formValues.sku.length, 2);
  assert.equal(harness.formValues.customSaleProp[0].items.length, 2);
});
test("MAIN bridge fills 1:1 main image group from mobile images when PC main is empty", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "fallback",
    title: "适配沃尔沃 V40 天窗",
    baseAttributes: {},
    mainImages: [],
    mobileImages: ["https://img.alicdn.com/m.jpg"],
    detailImages: [],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "637.00",
    stockTotal: 100,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  // assets.main 为空（PC 主图采集缺失），仅有手机主图。
  const assets = {
    main: [],
    mobile: [{ url: "https://img.alicdn.com/m.jpg", fileId: "9" }],
    detail: [],
    sku: []
  };
  await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  // 1:1 主图（mainImagesGroup）必须从手机主图兜底填充，而不是留空。
  assert.equal(harness.formValues.mainImagesGroup.images.length, 1);
  assert.equal(harness.formValues.mainImagesGroup.images[0].url, "//img.alicdn.com/m.jpg");
  // 该手机主图已作为 1:1 来源，不能再塞进 3:4 槽（否则比例不符），等待“从1:1主图裁剪”。
  assert.equal(harness.formValues.threeToFourImages.length, 0);
});

test("MAIN bridge does NOT put PC-fallback mobile images into the 3:4 slot", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "ratio",
    title: "适配沃尔沃 V40 天窗",
    baseAttributes: {},
    mainImages: ["https://img.alicdn.com/pc.jpg"],
    mobileImages: ["https://img.alicdn.com/pc.jpg"],
    detailImages: [],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "1.00",
    stockTotal: 1,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  // 采集器无专属手机主图时回退成 PC 主图副本：mobile 与 main 同源。
  const sameAsset = { url: "https://img.alicdn.com/pc.jpg", sourceUrl: "https://img.alicdn.com/pc.jpg", fileId: "1" };
  const assets = { main: [sameAsset], mobile: [{ ...sameAsset }], detail: [], sku: [] };
  await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  // 1:1 主图照常填充；3:4 槽保持为空，交给“从1:1主图裁剪”，避免方图比例不符报错。
  assert.equal(harness.formValues.mainImagesGroup.images.length, 1);
  assert.equal(harness.formValues.threeToFourImages.length, 0);
});

test("MAIN bridge keeps genuine separate mobile images as 3:4 main", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "genuine",
    title: "适配奔驰 GLA 天窗",
    baseAttributes: {},
    mainImages: ["https://img.alicdn.com/pc.jpg"],
    mobileImages: ["https://img.alicdn.com/mobile.jpg"],
    detailImages: [],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "1.00",
    stockTotal: 1,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  // 真正独立的手机 3:4 主图（与 PC 主图 URL 不同）应保留为 3:4 主图。
  const assets = {
    main: [{ url: "https://img.alicdn.com/pc.jpg", sourceUrl: "https://img.alicdn.com/pc.jpg", fileId: "1" }],
    mobile: [{ url: "https://img.alicdn.com/mobile.jpg", sourceUrl: "https://img.alicdn.com/mobile.jpg", fileId: "2" }],
    detail: [],
    sku: []
  };
  await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  assert.equal(harness.formValues.mainImagesGroup.images.length, 1);
  assert.equal(harness.formValues.threeToFourImages.length, 1);
  assert.equal(harness.formValues.threeToFourImages[0].url, "https://img.alicdn.com/mobile.jpg");
});

test("MAIN bridge synchronizes uploaded detail images into every description model", async () => {
  const harness = createBridgeHarness();
  const payload = {
    taskId: "detail",
    title: "V40",
    baseAttributes: {},
    mainImages: [],
    mobileImages: [],
    detailImages: ["https://img.alicdn.com/source-a.jpg", "https://img.alicdn.com/source-b.jpg"],
    detailText: [],
    skuDimensions: [],
    skus: [],
    price: "637.00",
    stockTotal: 1,
    delivery: { mode: "48h", freightTemplateId: "" }
  };
  const assets = {
    main: [],
    mobile: [],
    detail: [
      { url: "https://img.alicdn.com/uploaded-a.jpg", fileId: "11", width: 620, height: 800 },
      { url: "https://img.alicdn.com/uploaded-b.jpg", fileId: "12", width: 620, height: 900 }
    ],
    sku: []
  };

  await harness.request("APPLY_MODEL_PATCH", { payload, assets });

  const commit = harness.formValues.descRepublicOfSell.descPageCommitParam;
  const render = harness.formValues.descRepublicOfSell.descPageRenderModel.descPageDO;
  assert.equal(JSON.parse(commit.templateContent).groups.length, 2);
  assert.equal(JSON.parse(render.editRst).groups.length, 2);
  assert.equal(commit.changed, true);
  assert.equal(commit.detailHeight, 1700);
  assert.equal(harness.formValues.wirelessDesc.length, 2);
  assert.equal((harness.formValues.desc.match(/<img\b/g) || []).length, 2);
});

test("MAIN bridge applies logistics second pass", async () => {
  const harness = createBridgeHarness();
  const result = await harness.request("APPLY_SECOND_PASS", {
    payload: { delivery: { mode: "48h", freightTemplateId: "" } }
  });
  assert.equal(result.freightTemplate, true);
  assert.equal(result.deliveryTime, true);
  assert.equal(result.listingMethod, true);
  assert.equal(harness.formValues.tbExtractWay.template, "template-1");
  assert.equal(harness.formValues.tmDeliveryTime.type, "2");
  assert.equal(harness.formValues.startTime.type, 2);
});

test("MAIN bridge reports brand DOM missing when model has brand but select input is empty", async () => {
  const brandInput = {
    value: "",
    getAttribute: (name) => name === "value" ? "" : null,
    closest: () => ({
      innerText: "* 品牌 必填项品牌不能为空",
      querySelector: () => null
    })
  };
  const harness = createBridgeHarness({
    querySelector: (selector) => selector.includes("p-20000") ? brandInput : null,
    bodyText: "必填项品牌不能为空"
  });
  harness.formValues.catProp = {
    "p-20000": { text: "睿石", value: "96277818" },
    "p-20000~1": "C4毕加索"
  };
  harness.components.catProp.props.value = harness.formValues.catProp;

  const verification = await harness.request("VERIFY_FORM", {
    payload: { baseAttributes: { 品牌: "睿石", 型号: "C4毕加索" }, skus: [], mainImages: [] }
  });

  assert.equal(verification.ok, false);
  assert.ok(verification.issues.includes("brand_dom_missing"));
});

test("MAIN bridge accepts model fallback brand when Taobao has cleared the required error", async () => {
  const brandInput = {
    value: "",
    getAttribute: (name) => name === "value" ? "" : null,
    closest: () => ({
      innerText: "* 品牌 请选择 无品牌/无注册商标",
      querySelector: () => null
    })
  };
  const harness = createBridgeHarness({
    querySelector: (selector) => selector.includes("p-20000") ? brandInput : null
  });
  harness.formValues.catProp = {
    "p-20000": { text: "无品牌/无注册商标", value: "30025069481" },
    "p-20000~1": "适配GLA GLC A GLB S R"
  };
  harness.components.catProp.props.value = harness.formValues.catProp;

  const verification = await harness.request("VERIFY_FORM", {
    payload: { baseAttributes: { 品牌: "无品牌/无注册商标", 型号: "适配GLA GLC A GLB S R" }, skus: [], mainImages: [] }
  });

  assert.equal(verification.ok, true);
  assert.ok(!verification.issues.includes("brand_dom_missing"));
});

test("MAIN bridge commits the current model brand through React when dropdown option is not visible", async () => {
  let changedTo = null;
  const noBrand = { text: "无品牌/无注册商标", value: "30025069481" };
  const brandInput = reactChangeNode({
    name: "p-20000",
    onChange(value) {
      changedTo = value;
    }
  });
  brandInput.value = "";
  brandInput.getAttribute = (name) => name === "value" ? "" : null;
  brandInput.focus = () => {};
  brandInput.blur = () => {};
  brandInput.dispatchEvent = () => true;
  brandInput.click = () => {};
  brandInput.scrollIntoView = () => {};
  brandInput.closest = () => ({
    querySelector(selector) {
      return selector === ".next-select" ? brandInput : null;
    }
  });
  const harness = createBridgeHarness({
    querySelector: (selector) => selector.includes("p-20000") ? brandInput : null,
    querySelectorAll: () => []
  });
  harness.formValues.catProp = {
    "p-20000": noBrand,
    "p-20000~1": "适配GLA GLC A GLB S R"
  };
  harness.components.catProp.props.value = harness.formValues.catProp;

  const result = await harness.request("APPLY_DOM_FIELDS", {
    payload: { baseAttributes: { 品牌: "睿石", 型号: "适配GLA GLC A GLB S R" } }
  });

  assert.equal(changedTo, noBrand);
  assert.ok(result.updated.includes("brand"));
});
test("MAIN bridge reports category attributes already resolved by the live form", async () => {
  const harness = createBridgeHarness();
  harness.formValues.catProp = {
    "p-20000": { text: "brand", value: "96277818" },
    "p-20000~1": "V40"
  };

  const result = await harness.request("APPLY_DOM_FIELDS", { payload: { baseAttributes: {} } });
  const verification = await harness.request("VERIFY_FORM", { payload: {} });

  assert.equal(result.resolvedFields.length, 2);
  assert.ok(result.resolvedFields.every(Boolean));
  assert.equal(verification.resolvedFields.length, 2);
});

test("MAIN bridge requires the real new-SKU table to be visible", async () => {
  const harness = createBridgeHarness({ newSkuComponent: true });
  harness.formValues.sku = [
    { props: [{ text: "灰色 俩年质保" }], skuPrice: "637.00", skuStock: 200 },
    { props: [{ text: "米色 俩年质保" }], skuPrice: "637.00", skuStock: 200 }
  ];
  harness.formValues.customSaleProp = [{ items: [] }];

  const result = await harness.request("VERIFY_FORM", {
    payload: {
      title: "",
      baseAttributes: {},
      skus: [
        { displayName: "灰色 俩年质保", price: "637.00", stock: 200 },
        { displayName: "米色 俩年质保", price: "637.00", stock: 200 }
      ],
      price: "",
      stockTotal: 0,
      mainImages: []
    }
  });

  assert.equal(result.renderedSkus.rowCount, 0);
  assert.ok(result.issues.includes("sku_dom_missing"));
});

test("MAIN bridge can defer new-SKU DOM validation during the initial model pass", async () => {
  const harness = createBridgeHarness({ newSkuComponent: true });
  harness.formValues.sku = [
    { props: [{ text: "鐏拌壊 淇╁勾璐ㄤ繚" }], skuPrice: "637.00", skuStock: 200 },
    { props: [{ text: "绫宠壊 淇╁勾璐ㄤ繚" }], skuPrice: "637.00", skuStock: 200 }
  ];
  harness.formValues.customSaleProp = [{ items: [] }];

  const result = await harness.request("VERIFY_FORM", {
    payload: {
      title: "",
      baseAttributes: {},
      skus: [
        { displayName: "鐏拌壊 淇╁勾璐ㄤ繚", price: "637.00", stock: 200 },
        { displayName: "绫宠壊 淇╁勾璐ㄤ繚", price: "637.00", stock: 200 }
      ],
      price: "",
      stockTotal: 0,
      mainImages: []
    },
    options: { requireRenderedSkus: false }
  });

  assert.equal(result.renderedSkus, null);
  assert.ok(!result.issues.includes("sku_dom_missing"));
  assert.equal(result.ok, true);
});

test("MAIN bridge fills model independently when brand is unavailable", async () => {
  const harness = createBridgeHarness();

  const result = await harness.request("APPLY_DOM_FIELDS", {
    payload: { baseAttributes: { 型号: "V40" } }
  });

  assert.equal(harness.formValues.catProp["p-20000~1"], "V40");
  assert.ok(result.resolvedFields.includes("型号"));
});

test("MAIN bridge does not report a brand unresolved when another live model has it", async () => {
  const harness = createBridgeHarness();
  harness.window.Json2 = {
    models: {
      formValues: {
        ...harness.formValues,
        catProp: { "p-20000": { text: "睿石", value: "96277818" } }
      },
      global: { catId: "50012867", dbDraftId: "1" }
    },
    components: harness.components
  };
  harness.components.catProp.props.dataSource[0].dataSource = [];

  const result = await harness.request("APPLY_MODEL_PATCH", {
    payload: {
      taskId: "brand-reconcile",
      title: "V40",
      baseAttributes: { 品牌: "睿石" },
      mainImages: [],
      mobileImages: [],
      detailImages: [],
      detailText: [],
      skuDimensions: [],
      skus: [],
      price: "637.00",
      stockTotal: 1
    },
    assets: {}
  });

  assert.equal(result.unresolvedFields.length, 0);
});

test("MAIN bridge posts a server-safe form model to the draft update endpoint", async () => {
  let request;
  const harness = createBridgeHarness({
    fetchImpl: async (url, options) => {
      request = { url, options };
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ success: true })
      };
    }
  });
  harness.formValues.title = "V40";
  harness.formValues.catProp = {
    "p-20000": { text: "brand", value: "96277818" },
    "p-20000~1": "V40"
  };
  harness.formValues.sku = [{ skuPrice: "637.00", skuStock: "200" }];
  harness.formValues.mainImagesGroup = { images: [{ url: "//img.alicdn.com/a.jpg" }] };
  harness.formValues.desc = "<img src=\"https://img.alicdn.com/detail.jpg\"/>";
  harness.formValues.wirelessDesc = [{ type: "image", value: "https://img.alicdn.com/detail.jpg" }];
  harness.formValues.descRepublicOfSell.descPageCommitParam.templateContent =
    "{\"groups\":[{\"id\":\"detail\"}],\"sellergroups\":[]}";

  const result = await harness.request("UPDATE_DRAFT_DIRECT", {});
  const posted = JSON.parse(request.options.body.get("jsonBody"));

  assert.equal(result.updated, true);
  assert.match(request.url, /draftOp\/update\.json\?catId=50012867$/);
  assert.equal(request.options.headers["x-xsrf-token"], "test-xsrf-token");
  assert.equal(request.options.body.get("dbDraftId"), "1");
  assert.equal(posted.catProp["p-20000~1"], "V40");
  assert.equal(posted.sku.length, 1);
  assert.equal(posted.mainImagesGroup.images.length, 1);
  assert.match(posted.desc, /detail\.jpg/);
  assert.equal(posted.wirelessDesc.length, 1);
  assert.equal(
    JSON.parse(posted.descRepublicOfSell.descPageCommitParam.templateContent).groups.length,
    1
  );
  assert.equal(posted.icmp_global.dbDraftId, "1");
  assert.equal(posted.images, undefined);
});

test("MAIN bridge can force only title and category attributes into a draft", async () => {
  let request;
  const harness = createBridgeHarness({
    fetchImpl: async (url, options) => {
      request = { url, options };
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ success: true })
      };
    }
  });
  harness.formValues.title = "V40";
  harness.formValues.catProp = {
    "p-20000": { text: "睿石", value: "96277818" },
    "p-20000~1": "V40"
  };
  harness.formValues.tmDeliveryTime = { type: "2" };

  await harness.request("UPDATE_DRAFT_DIRECT", { fields: ["title", "catProp"] });
  const posted = JSON.parse(request.options.body.get("jsonBody"));

  assert.equal(posted.title, "V40");
  assert.equal(posted.catProp["p-20000"].text, "睿石");
  assert.equal(posted.catProp["p-20000~1"], "V40");
  assert.equal(posted.tmDeliveryTime, undefined);
});

test("MAIN bridge reads draft id from Taobao save responses that use dbDraftId", async () => {
  class NativeSaveDraftXHR {
    constructor() {
      this.listeners = {};
      this.responseText = "";
    }
    open() {}
    setRequestHeader() {}
    addEventListener(type, listener) {
      this.listeners[type] = listener;
    }
    send() {
      this.responseText = JSON.stringify({ success: true, data: { dbDraftId: "1688123456" } });
      this.listeners.load?.();
    }
  }

  let saveButton;
  const harness = createBridgeHarness({
    globalModel: { catId: "50012867" },
    locationHref: "https://item.upload.taobao.com/sell/v2/publish.htm?catId=50012867",
    locationSearch: "?catId=50012867",
    bodyText: "草稿箱最大保存 10 条草稿",
    XMLHttpRequest: NativeSaveDraftXHR,
    querySelectorAll(selector) {
      return /button/.test(selector) && saveButton ? [saveButton] : [];
    },
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ list: [] })
    })
  });
  saveButton = {
    innerText: "保存草稿",
    textContent: "保存草稿",
    click() {
      const xhr = new harness.window.XMLHttpRequest();
      xhr.open("POST", "/sell/draftOp/add.json?catId=50012867");
      xhr.send(new URLSearchParams({ jsonBody: "{}" }));
    }
  };

  const result = await harness.request("SAVE_DRAFT", {});

  assert.equal(result.draftId, "1688123456");
  assert.equal(
    result.draftUrl,
    "https://item.upload.taobao.com/sell/v2/draft.htm?dbDraftId=1688123456"
  );
});

test("MAIN bridge observes Taobao previewDraftSubmit save responses", async () => {
  class NativePreviewDraftXHR {
    constructor() {
      this.listeners = {};
      this.responseText = "";
    }
    open() {}
    setRequestHeader() {}
    addEventListener(type, listener) {
      this.listeners[type] = listener;
    }
    send() {
      this.responseText = JSON.stringify({ success: true, data: { dbDraftId: "1688123999" } });
      this.listeners.load?.();
    }
  }

  let saveButton;
  const harness = createBridgeHarness({
    globalModel: { catId: "50012867" },
    locationHref: "https://item.upload.taobao.com/sell/v2/publish.htm?catId=50012867",
    locationSearch: "?catId=50012867",
    bodyText: "草稿箱最大保存 10 条草稿",
    XMLHttpRequest: NativePreviewDraftXHR,
    querySelectorAll(selector) {
      return /button/.test(selector) && saveButton ? [saveButton] : [];
    },
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ list: [] })
    })
  });
  saveButton = {
    innerText: "保存草稿",
    textContent: "保存草稿",
    click() {
      const xhr = new harness.window.XMLHttpRequest();
      xhr.open("POST", "/sell/partEdit/previewDraftSubmit.htm?partEditScene=previewDraft");
      xhr.send(new URLSearchParams({ jsonBody: "{}" }));
    }
  };

  const result = await harness.request("SAVE_DRAFT", {});

  assert.equal(result.draftId, "1688123999");
});

test("MAIN bridge reports draft box full instead of a missing draft id", async () => {
  let saveButton;
  const harness = createBridgeHarness({
    globalModel: { catId: "50012867" },
    locationHref: "https://item.upload.taobao.com/sell/v2/publish.htm?catId=50012867",
    locationSearch: "?catId=50012867",
    bodyText: "草稿箱最大保存 10 条草稿，如果继续保存，请删除不用的草稿",
    querySelectorAll(selector) {
      return /button/.test(selector) && saveButton ? [saveButton] : [];
    },
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ list: [] })
    })
  });
  saveButton = {
    innerText: "保存草稿",
    textContent: "保存草稿",
    click() {}
  };

  await assert.rejects(
    () => harness.request("SAVE_DRAFT", {}),
    /draft_box_full/
  );
});

test("MAIN bridge reuses the XSRF token captured from Taobao's native draft XHR", async () => {
  let request;
  class NativeDraftXHR {
    constructor() {
      this.listeners = {};
    }
    open() {}
    setRequestHeader() {}
    addEventListener(type, listener) {
      this.listeners[type] = listener;
    }
    send() {}
  }
  const harness = createBridgeHarness({
    cookie: "",
    XMLHttpRequest: NativeDraftXHR,
    fetchImpl: async (url, options) => {
      request = { url, options };
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ success: true })
      };
    }
  });
  const native = new harness.window.XMLHttpRequest();
  native.open("POST", "/sell/draftOp/update.json?catId=50012867");
  native.setRequestHeader("x-xsrf-token", "captured-native-token");
  native.send(new URLSearchParams({ jsonBody: "{}" }));

  await harness.request("UPDATE_DRAFT_DIRECT", {});

  assert.equal(request.options.headers["x-xsrf-token"], "captured-native-token");
  assert.equal(request.options.headers.accept, "application/json, text/plain, */*");
});

test("MAIN bridge reports a clear error when no draft XSRF token is available", async () => {
  let requested = false;
  const harness = createBridgeHarness({
    cookie: "",
    fetchImpl: async () => {
      requested = true;
      throw new Error("should not fetch");
    }
  });

  await assert.rejects(
    harness.request("UPDATE_DRAFT_DIRECT", {}),
    /direct_draft_update_missing_xsrf_token/
  );
  assert.equal(requested, false);
});

test("MAIN bridge removes the ICMP global wrapper before updating a draft", async () => {
  let request;
  const harness = createBridgeHarness({
    globalModel: {
      name: "icmp_global",
      edit: false,
      value: { catId: "50012867", dbDraftId: "9", auctionType: "b" },
      catId: "50012867",
      dbDraftId: "9",
      auctionType: null
    },
    fetchImpl: async (url, options) => {
      request = { url, options };
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ success: true })
      };
    }
  });

  await harness.request("UPDATE_DRAFT_DIRECT", {});
  const posted = JSON.parse(request.options.body.get("jsonBody"));

  assert.equal(posted.name, undefined);
  assert.equal(posted.edit, undefined);
  assert.equal(posted.value, undefined);
  assert.equal(posted.auctionType, "b");
  assert.equal(posted.dbDraftId, "1");
  assert.equal(posted.icmp_global.auctionType, "b");
  assert.equal(posted.icmp_global.dbDraftId, "1");
});



const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const Core = require("../src/content/publish_core.js");

test("builds immutable payload from the current flat product data", () => {
  const productData = JSON.parse(
    fs.readFileSync(
      path.resolve(__dirname, "../../单品搬家功能解析/runtime_eval/current_product_data.json"),
      "utf8"
    )
  );
  const payload = Core.buildPublishPayload({
    taskId: "current-product",
    sourceItemId: productData.productId,
    productData,
    category: {
      selectedId: "50012867",
      selectedText: "汽车零部件 > 内饰系统 > 天窗及配件",
      selectedAttributes: { 品牌: "睿石", 型号: "V40" }
    }
  });

  assert.equal(payload.category.id, "50012867");
  assert.equal(payload.baseAttributes.品牌, "睿石");
  assert.equal(payload.baseAttributes.型号, "V40");
  assert.equal(payload.skus.length, 2);
  assert.deepEqual(payload.skuDimensions, ["颜色分类"]);
  assert.deepEqual(payload.skus.map((sku) => sku.price), ["637.00", "637.00"]);
  assert.deepEqual(payload.skus.map((sku) => sku.stock), [200, 200]);
  assert.equal(payload.stockTotal, 400);
  assert.equal(payload.price, "637.00");
  assert.equal(payload.listingMethod, "warehouse");
  assert.equal(Object.isFrozen(payload), true);
  assert.equal(Object.isFrozen(payload.skus), true);
});

test("matches category attributes exactly before normalized partial matches", () => {
  const prop = {
    dataSource: [
      { text: "睿石", value: "brand-1" },
      { text: "睿石汽车用品", value: "brand-2" }
    ]
  };
  assert.equal(Core.matchAttributeValue(prop, "睿石").value, "brand-1");
  assert.equal(Core.matchAttributeValue(prop, "睿石 汽车用品").value, "brand-2");
  assert.equal(Core.matchAttributeValue({ uiType: "input" }, "V40"), "V40");
});

test("deduplicates processed image URLs and parses upload responses", () => {
  assert.deepEqual(Core.uniqueImages([
    "//img.alicdn.com/a.jpg_400x400.jpg",
    "https://img.alicdn.com/a.jpg_800x800.jpg?x=1",
    "https://img.alicdn.com/b.png"
  ]), [
    "https://img.alicdn.com/a.jpg",
    "https://img.alicdn.com/b.png"
  ]);
  assert.deepEqual(
    Core.parseUploadResponse({
      data: { model: { url: "https://img.alicdn.com/c.jpg", fileId: 7, width: 800, height: 600 } }
    }),
    {
      sourceUrl: "",
      url: "https://img.alicdn.com/c.jpg",
      fileId: 7,
      width: 800,
      height: 600,
      size: 0,
      name: ""
    }
  );
  assert.deepEqual(
    Core.parseUploadResponse({
      object: {
        url: "https://img.alicdn.com/d.png",
        fileId: "9",
        pix: "800x600",
        size: "1024"
      },
      success: true
    }),
    {
      sourceUrl: "",
      url: "https://img.alicdn.com/d.png",
      fileId: "9",
      width: 800,
      height: 600,
      size: 1024,
      name: ""
    }
  );
});

test("builds custom SKU rows without losing combinations", () => {
  const payload = {
    taskId: "sku-test",
    skuDimensions: ["颜色", "尺寸"],
    skus: [
      { sourceKey: "a", displayName: "灰色 / M", price: "10.00", stock: 20 },
      { sourceKey: "b", displayName: "米色 / L", price: "12.00", stock: 30 }
    ]
  };
  const built = Core.buildCustomSkuModel(payload, {
    a: { url: "https://img.alicdn.com/a.jpg", fileId: 1 }
  });
  assert.equal(built.flattened, true);
  assert.equal(built.customSaleProp.length, 1);
  assert.equal(built.sku.length, 2);
  assert.equal(built.sku[0].skuPrice, "10.00");
  assert.equal(built.sku[0].skuStock, 20);
  assert.equal(built.sku[0].props[0].img, "https://img.alicdn.com/a.jpg");
  assert.equal(built.sku[0].skuPicture[0].url, "https://img.alicdn.com/a.jpg");
  assert.deepEqual(built.sku[0].skuQuality, { value: "mainSku", text: "单品" });
  assert.equal(built.customSaleProp[0].items[0].img, "https://img.alicdn.com/a.jpg");
  assert.equal(built.customSaleProp[0].maxValueItems, 1000);
  assert.deepEqual(built.customSaleProp[0].itemMessage[0], { message: [] });
  built.customSaleProp[0].items.forEach((item) => {
    assert.ok(item.value <= -100000000 && item.value >= -999999999);
  });
});

test("uses square-safe images for SKU search pictures without replacing spec images", () => {
  const payload = {
    taskId: "sku-square-search",
    skuDimensions: ["商品规格"],
    skus: [
      { sourceKey: "wide", displayName: "宽图规格", price: "10.00", stock: 20 }
    ]
  };
  const built = Core.buildCustomSkuModel(payload, {
    wide: {
      url: "https://img.alicdn.com/original-wide.jpg",
      fileId: "orig",
      width: 600,
      height: 900,
      pix: "600x900"
    }
  }, {
    wide: {
      url: "https://img.alicdn.com/square-safe.jpg",
      fileId: "square",
      width: 800,
      height: 800,
      pix: "800x800"
    }
  });

  assert.equal(built.customSaleProp[0].items[0].img, "https://img.alicdn.com/original-wide.jpg");
  assert.equal(built.sku[0].props[0].img, "https://img.alicdn.com/original-wide.jpg");
  assert.equal(built.sku[0].skuPicture[0].url, "https://img.alicdn.com/square-safe.jpg");
  assert.equal(built.sku[0].skuPicture[0].pix, "800x800");
});
test("rejects non-square SKU search pictures instead of persisting invalid ratios", () => {
  const payload = {
    taskId: "sku-invalid-search",
    skuDimensions: ["商品规格"],
    skus: [
      { sourceKey: "wide", displayName: "宽图规格", price: "10.00", stock: 20 }
    ]
  };
  const nonSquare = {
    url: "https://img.alicdn.com/non-square.jpg",
    fileId: "bad",
    width: 600,
    height: 900,
    pix: "600x900"
  };
  const built = Core.buildCustomSkuModel(payload, { wide: nonSquare }, { wide: nonSquare });

  assert.equal(built.sku[0].skuPicture.length, 0);
  assert.equal(built.sku[0].props[0].img, "https://img.alicdn.com/non-square.jpg");
});

test("skips SKU DOM rewrite only when rendered SKU table has already passed", () => {
  assert.equal(Core.shouldSkipSkuDomRewrite({
    ok: true,
    issues: [],
    renderedSkus: { ok: true, rowCount: 2 }
  }), true);

  assert.equal(Core.shouldSkipSkuDomRewrite({
    ok: false,
    issues: ["brand_missing"],
    renderedSkus: { ok: true, rowCount: 2 }
  }), true);
});

test("keeps SKU DOM rewrite enabled for SKU-specific verification issues", () => {
  const skuIssues = [
    "sku_dom_missing",
    "sku_dom_values_mismatch",
    "sku_dom_images_missing",
    "sku_dom_classification_missing",
    "sku_values_missing",
    "sku_images_missing",
    "sku_classification_missing",
    "sku_search_image_ratio_invalid"
  ];

  skuIssues.forEach((issue) => {
    assert.equal(Core.shouldSkipSkuDomRewrite({
      ok: false,
      issues: [issue],
      renderedSkus: { ok: true, rowCount: 2 }
    }), false, issue);
  });

  assert.equal(Core.shouldSkipSkuDomRewrite({
    ok: true,
    issues: [],
    renderedSkus: { ok: false, rowCount: 1 }
  }), false);
});
test("auto-retries recoverable publish pauses but not manual safety failures", () => {
  const retryable = Core.planPublishAutoRetry({
    phase: "verifying_persisted_draft",
    autoRetry: { total: 0, byKey: {} }
  }, {
    error: "销售规格表格恢复失败：sku_dom_missing"
  });

  assert.equal(retryable.shouldRetry, true);
  assert.match(retryable.key, /sku_dom_missing/);

  const runtime = { autoRetry: { total: 0, byKey: {} } };
  Core.markPublishAutoRetryScheduled(runtime, retryable);
  assert.equal(runtime.autoRetry.total, 1);
  assert.equal(runtime.autoRetry.byKey[retryable.key], 1);

  const capped = Core.planPublishAutoRetry({
    phase: "verifying_persisted_draft",
    autoRetry: { total: 3, byKey: { [retryable.key]: 3 } }
  }, {
    error: "销售规格表格恢复失败：sku_dom_missing"
  });
  assert.equal(capped.shouldRetry, false);
  assert.equal(capped.reason, "max_retry_per_error");

  const blocked = Core.planPublishAutoRetry({
    phase: "uploading_media",
    autoRetry: { total: 0, byKey: {} }
  }, {
    error: "检测到验证码或风控，请人工处理"
  });
  assert.equal(blocked.shouldRetry, false);
  assert.equal(blocked.reason, "manual_intervention_required");

  const draftFull = Core.planPublishAutoRetry({
    phase: "second_pass_verified",
    autoRetry: { total: 0, byKey: {} }
  }, {
    error: "draft_box_full"
  });
  assert.equal(draftFull.shouldRetry, false);
  assert.equal(draftFull.reason, "manual_intervention_required");
});
test("classifies full draft box as skippable save failure", () => {
  assert.equal(Core.isDraftBoxFullError("draft_box_full"), true);
  assert.equal(Core.isDraftBoxFullError("草稿箱最大保存 10 条草稿，如果继续保存，请删除不用的草稿"), true);
  assert.equal(Core.isDraftBoxFullError("save_draft_response_missing_draft_id"), false);
  assert.equal(Core.isDraftBoxFullError("销售规格表格恢复失败：sku_dom_missing"), false);
});
test("classifies explicit SKU combinations conservatively", () => {
  assert.deepEqual(Core.inferSkuQuality("标准款"), { value: "mainSku", text: "单品" });
  assert.deepEqual(Core.inferSkuQuality("滑块+拉线端头+润滑脂"), {
    value: "multipleMainSku",
    text: "套餐"
  });
  assert.deepEqual(Core.inferSkuQuality("赠品螺丝"), {
    value: "notMainSkuCombine",
    text: "搭配/配件/赠品/样品"
  });
  assert.deepEqual(Core.inferSkuQuality("定制尺寸"), { value: "isCustomization", text: "定制" });
  assert.deepEqual(Core.inferSkuQuality("说明链接请勿拍"), {
    value: "unsaleableItem",
    text: "信息说明"
  });
});

test("flags missing persisted SKU pictures and classifications", () => {
  const payload = {
    title: "SKU assets",
    price: "10.00",
    stockTotal: 1,
    skus: [{
      displayName: "标准款",
      price: "10.00",
      stock: 1,
      image: "https://img.alicdn.com/source.jpg",
      quality: { value: "mainSku", text: "单品" }
    }],
    mainImages: [],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "SKU assets",
        price: "10.00",
        quantity: 1,
        customSaleProp: [],
        sku: [{ props: [{ name: "custom_-1", value: -1, text: "标准款" }] }]
      }
    }
  };

  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["sku_images_missing", "sku_classification_missing"]
  });
});

test("verifies model values and resolves draft re-entry phase", () => {
  const payload = {
    title: "商品",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: ["https://img.alicdn.com/a.jpg"],
    baseAttributes: { 型号: "V40" }
  };
  const model = {
    models: {
      formValues: {
        title: "商品",
        price: "637.00",
        quantity: 400,
        sku: [{}, {}],
        customSaleProp: [{ items: [{}, {}] }],
        images: [{ url: "https://img.alicdn.com/a.jpg" }],
        catProp: { "p-20000~1": "V40" }
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), { ok: true, issues: [] });
  assert.equal(
    Core.resolvePublishEntry({ awaitingDraftReload: true, reloadCount: 1 }, "taobao_draft_page"),
    "second_pass"
  );
  assert.equal(
    Core.resolvePublishEntry({ preloadRequested: true, preloadReloadCount: 1 }, "taobao_draft_page"),
    "preload_verify"
  );
  assert.equal(
    Core.resolvePublishEntry(
      { awaitingPersistenceReload: true, persistenceReloadCount: 1 },
      "taobao_draft_page"
    ),
    "persistence_verify"
  );
  assert.equal(
    Core.resolvePublishEntry({ phase: "needs_user_review" }, "taobao_draft_page"),
    "review"
  );
  assert.equal(
    Core.resolvePublishEntry({ preloadRequested: true, preloadReloadCount: 9 }, "taobao_draft_page"),
    "preload_verify"
  );
  assert.equal(
    Core.resolvePublishEntry({ awaitingDraftReload: true, reloadCount: 9 }, "taobao_draft_page"),
    "second_pass"
  );
});

test("does not flag sku_values_missing when SKU rows carry their values (server-reloaded shape)", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: [],
    baseAttributes: {}
  };
  // 服务端回显的草稿：customSaleProp 为空，但每个 SKU 行的 props 携带规格值 → 不应误报。
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 400,
        customSaleProp: [],
        sku: [
          { props: [{ name: "custom_-1", value: -1, text: "灰色" }] },
          { props: [{ name: "custom_-1", value: -2, text: "米色" }] }
        ],
        mainImagesGroup: { images: [{ url: "//img.alicdn.com/a.jpg" }] }
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), { ok: true, issues: [] });
});

test("flags sku_values_missing only when both custom items and SKU row values are absent", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: [],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 400,
        customSaleProp: [],
        sku: [{ props: [] }, { props: [] }],
        mainImagesGroup: { images: [{ url: "//img.alicdn.com/a.jpg" }] }
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["sku_values_missing"]
  });
});

test("picks brand dropdown option exactly, then partially, then falls back to no-brand", () => {
  // 精确匹配优先
  assert.equal(
    Core.pickBrandOptionLabel(["睿石", "睿石汽车用品", "无品牌/无注册商标"], "睿石"),
    "睿石"
  );
  // 退化为包含匹配（选项带后缀）
  assert.equal(
    Core.pickBrandOptionLabel(["睿石（注册商标）", "其他"], "睿石"),
    "睿石（注册商标）"
  );
  // 找不到品牌时回退“无品牌/无注册商标”，避免必填项阻塞
  assert.equal(
    Core.pickBrandOptionLabel(["博世", "无品牌/无注册商标"], "睿石"),
    "无品牌/无注册商标"
  );
  // 既无匹配也无“无品牌”选项时返回空串（由调用方决定不点击）
  assert.equal(Core.pickBrandOptionLabel(["博世", "马勒"], "睿石"), "");
  assert.equal(Core.pickBrandOptionLabel([], "睿石"), "");
});

test("flags an empty required 1:1 main image group even when 3:4 main images exist", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: [],
    mobileImages: ["https://img.alicdn.com/m.jpg"],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 400,
        sku: [{}, {}],
        customSaleProp: [{ items: [{}, {}] }],
        // 仅 3:4 主图被填充，1:1 主图（mainImagesGroup）为空 —— 复现页面“1:1主图不能为空”。
        threeToFourImages: [{ url: "//img.alicdn.com/m.jpg" }],
        mainImagesGroup: { images: [] },
        catProp: {}
      },
      components: {
        mainImagesGroup: { props: { required: true } }
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["one_to_one_main_images_missing"]
  });
});

test("rejects SKU data that has no renderable custom specification values", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: [],
    mobileImages: [],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 400,
        sku: [{}, {}],
        customSaleProp: [{ items: [] }]
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["sku_values_missing"]
  });
});

test("accepts a filled required 1:1 main image group", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: [],
    mobileImages: ["https://img.alicdn.com/m.jpg"],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 400,
        sku: [{}, {}],
        customSaleProp: [{ items: [{}, {}] }],
        threeToFourImages: [{ url: "//img.alicdn.com/m.jpg" }],
        mainImagesGroup: { images: [{ url: "//img.alicdn.com/m.jpg" }] },
        catProp: {}
      },
      components: {
        mainImagesGroup: { props: { required: true } }
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), { ok: true, issues: [] });
});

test("flags non-square persisted images in the required 1:1 main image group", () => {
  const payload = {
    title: "smart",
    price: "85.00",
    stockTotal: 200,
    skus: [],
    mainImages: ["https://img.alicdn.com/a.jpg"],
    mobileImages: [],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "smart",
        price: "85.00",
        quantity: 200,
        sku: [],
        customSaleProp: [],
        mainImagesGroup: {
          images: [
            { url: "//img.alicdn.com/a.jpg", pix: "750x750", width: "750", height: "750" },
            { url: "//img.alicdn.com/b.jpg", pix: "750x1314", width: "750", height: "1314" }
          ]
        },
        catProp: {}
      },
      components: {
        mainImagesGroup: { props: { required: true } }
      }
    }
  };

  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["main_image_ratio_invalid"]
  });
});

test("rejects a reloaded draft that lost brand or persisted main images", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 400,
    skus: [{}, {}],
    mainImages: ["https://img.alicdn.com/a.jpg"],
    baseAttributes: { "\u54c1\u724c": "\u777f\u77f3", "\u578b\u53f7": "V40" }
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 400,
        sku: [{}, {}],
        customSaleProp: [{ items: [{}, {}] }],
        images: [],
        threeToFourImages: [],
        mainImagesGroup: { images: [] },
        catProp: { "p-20000~1": "V40" }
      }
    }
  };
  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["main_images_missing", "brand_missing"]
  });
});

test("rejects a reloaded draft that lost its required detail images", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 1,
    skus: [],
    mainImages: [],
    detailImages: ["https://img.alicdn.com/a.jpg", "https://img.alicdn.com/b.jpg"],
    detailText: [],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 1,
        desc: "",
        wirelessDesc: [],
        descRepublicOfSell: {
          descPageCommitParam: { templateContent: "{\"groups\":[],\"sellergroups\":[]}" }
        }
      }
    }
  };

  assert.deepEqual(Core.verifyPublishModel(model, payload), {
    ok: false,
    issues: ["detail_missing"]
  });
});

test("accepts persisted detail editor groups matching the collected detail count", () => {
  const payload = {
    title: "V40",
    price: "637.00",
    stockTotal: 1,
    skus: [],
    mainImages: [],
    detailImages: ["https://img.alicdn.com/a.jpg", "https://img.alicdn.com/b.jpg"],
    detailText: [],
    baseAttributes: {}
  };
  const model = {
    models: {
      formValues: {
        title: "V40",
        price: "637.00",
        quantity: 1,
        descRepublicOfSell: {
          descPageCommitParam: {
            templateContent: "{\"groups\":[{\"id\":\"a\"},{\"id\":\"b\"}],\"sellergroups\":[]}"
          }
        }
      }
    }
  };

  assert.deepEqual(Core.verifyPublishModel(model, payload), { ok: true, issues: [] });
});




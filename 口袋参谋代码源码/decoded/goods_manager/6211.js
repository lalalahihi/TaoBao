var _Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__ = require("./2473.js");
var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = require("./4114.js");
var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default =
  core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__;
var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_1__ = require("./7642.js");
var core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_1___default =
  core_js_modules_es_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_1__;
var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_2__ = require("./8004.js");
var core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_2___default =
  core_js_modules_es_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_2__;
var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_3__ = require("./3853.js");
var core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_3___default =
  core_js_modules_es_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_3__;
var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_4__ = require("./5876.js");
var core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_4___default =
  core_js_modules_es_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_4__;
var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_5__ = require("./2475.js");
var core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_5___default =
  core_js_modules_es_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_5__;
var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_6__ = require("./5024.js");
var core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_6___default =
  core_js_modules_es_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_6__;
var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_7__ = require("./1698.js");
var core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_7___default =
  core_js_modules_es_set_union_v2_js__WEBPACK_IMPORTED_MODULE_7__;
var core_js_modules_web_url_search_params_delete_js__WEBPACK_IMPORTED_MODULE_8__ = require("./4603.js");
var core_js_modules_web_url_search_params_delete_js__WEBPACK_IMPORTED_MODULE_8___default =
  core_js_modules_web_url_search_params_delete_js__WEBPACK_IMPORTED_MODULE_8__;
var core_js_modules_web_url_search_params_has_js__WEBPACK_IMPORTED_MODULE_9__ = require("./7566.js");
var core_js_modules_web_url_search_params_has_js__WEBPACK_IMPORTED_MODULE_9___default =
  core_js_modules_web_url_search_params_has_js__WEBPACK_IMPORTED_MODULE_9__;
var core_js_modules_web_url_search_params_size_js__WEBPACK_IMPORTED_MODULE_10__ = require("./8721.js");
var core_js_modules_web_url_search_params_size_js__WEBPACK_IMPORTED_MODULE_10___default =
  core_js_modules_web_url_search_params_size_js__WEBPACK_IMPORTED_MODULE_10__;
var _base_BasePublisher_js__WEBPACK_IMPORTED_MODULE_11__ = require("./6169.js");
var _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__ = require("./5250.js");
var _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__ = require("./2224.js");
var _goods_manager_components_moveProgressPopup_js__WEBPACK_IMPORTED_MODULE_14__ = require("./7700.js");
var _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__ = require("./8182.js");
var _utils_utilsUrl__WEBPACK_IMPORTED_MODULE_16__ = require("./491.js");
var lodash__WEBPACK_IMPORTED_MODULE_17__ = require("./2543.js");
var lodash__WEBPACK_IMPORTED_MODULE_17___default =
  lodash__WEBPACK_IMPORTED_MODULE_17__;
var _goods_manager_utils_crypto__WEBPACK_IMPORTED_MODULE_18__ = require("./2579.js");
var _goods_manager_components_batch_BatchMoveAckBus__WEBPACK_IMPORTED_MODULE_19__ = require("./9820.js");
const CONSTANTS = {
  TAOBAO: {
    DOMAINS: ["upload.taobao.com", "sell.taobao.com", "myseller.taobao.com"],
    PUBLISH_URLS: [
      "https://upload.taobao.com/auction/publish.htm",
      "https://sell.taobao.com/auction/publish.htm",
    ],
    DRAFT_SAVE_URL: "https://item.upload.taobao.com/sell/draftOp/add.json",
    DRAFT_EDIT_URL: "https://item.upload.taobao.com/sell/v2/draft.htm",
    DRAFT_SAVE_DRAFT_URL:
      "https://item.upload.taobao.com/sell/draftOp/add.json",
  },
  STORAGE: {
    PROCESSED_PRODUCTS_KEY: "taobao_processedProductIds",
    FORM_DATA_KEY_PREFIX: "formData_catId_",
  },
  TIMEOUTS: {
    REDIRECT_DELAY: 50,
    AJAX_TIMEOUT: 30000,
  },
};
function preprocessSkuPrice(e, t) {
  if (!e.sku_price || !t) {
    return;
  }
  let n = parseFloat(t.price_multiplier ?? t.multiplier ?? t.num1 ?? 1);
  let r = parseFloat(t.price_addition ?? t.addition ?? t.num2 ?? 0);
  let i = parseInt(t.price_decimal_mode ?? t.priceType ?? t.digit ?? 2);
  let s = "*";
  let a = parseInt(t.price_type || t.priceTypes || 1);
  if (a == 2 && e.sku_subPrice && Object.keys(e.sku_subPrice).length > 0) {
    if (Object.keys(e.sku_subPrice).length != Object.keys(e.sku_price).length) {
      e.sku_subPrice = {
        ...e.sku_price,
        ...e.sku_subPrice,
      };
    }
    e.sku_price = e.sku_subPrice || e.sku_price;
  }
  if (n > 0 || r > 0) {
    let t = 0;
    for (const a of Object.keys(e.sku_price)) {
      if (!e.sku_price[a] || !e.sku_price[a].price) {
        continue;
      }
      const o = Number.parseFloat(e.sku_price[a].price);
      let l;
      l =
        n <= 0
          ? (o + r).toFixed(i)
          : s == "*"
            ? (o * n + r).toFixed(i)
            : (o / n + r).toFixed(i);
      e.sku_price[a].price = l;
      t++;
    }
  }
}
function preprocessSkuFilter(e, t) {
  if (e?.sku_key) {
    Object.keys(e.sku_key).length;
  }
  const n = t?.sku_filter_words || t?.skuFilter || "";
  if (!n || !e.sku_key) {
    return;
  }
  const r = n
    .split(/\s+/)
    .map((e) => e.trim())
    .filter((e) => e.length > 0);
  if (r.length !== 0) {
    for (const [t, n] of Object.entries(e.sku_key)) {
      if (Array.isArray(n)) {
        e.sku_key[t] = n.map((e) => {
          for (const t of r) {
            e = e.replaceAll(t, "");
          }
          return e;
        });
      }
    }
    if (e.sku_img) {
      const t = {};
      for (const [n, i] of Object.entries(e.sku_img)) {
        let e = n;
        for (const t of r) {
          e = e.replaceAll(t, "");
        }
        t[e] = i;
      }
      e.sku_img = t;
    }
  }
}
function fixSpecMappingIfNeeded(e) {
  if (!e.skuList || !e.specList || e.specList.length === 0) {
    return;
  }
  const t = e.specList.map((e) => e.name);
  const n = e.specList.flatMap((e) => e.values.map((e) => e.name));
  for (const r of e.skuList) {
    if (!r.specMapping) {
      continue;
    }
    const e = {};
    let i = false;
    for (const [s, a] of Object.entries(r.specMapping)) {
      if (n.includes(s) && t.includes(a)) {
        e[a] = s;
        i = true;
      } else {
        e[s] = a;
      }
    }
    if (i) {
      r.specMapping = e;
    }
  }
}
const TAOBAO_TITLE_AD_WORDS_BY_CATEGORY = {
  常规湿巾: ["必备", "最新"],
};
function extractLeafCategoryName(e) {
  if (!e || typeof e !== "string") {
    return "";
  }
  const t = e.trim();
  if (!t) {
    return "";
  }
  const n = t
    .split(">>")
    .map((e) => e.trim())
    .filter(Boolean);
  if (n.length > 0) {
    return n[n.length - 1];
  } else {
    return t;
  }
}
function resolveTaobaoTargetCategoryPath(e) {
  const t = (e?.move_platform_cateName || "").trim();
  if (t) {
    return t;
  }
  try {
    const e = document.querySelector(".info-cate .path-name")?.innerText;
    if (e && String(e).trim()) {
      return String(e).trim();
    }
  } catch (n) {}
  return "";
}
function filterTitleByTaobaoCategoryAdWords(e, t) {
  const n = e || "";
  if (!n) {
    return n;
  }
  const r = resolveTaobaoTargetCategoryPath(t);
  if (!r) {
    return n;
  }
  const i = extractLeafCategoryName(r);
  if (!i) {
    return n;
  }
  const s = TAOBAO_TITLE_AD_WORDS_BY_CATEGORY[i];
  if (!s || !Array.isArray(s) || s.length === 0) {
    return n;
  }
  let a = n;
  const o = [];
  for (const l of s) {
    const e = String(l || "").trim();
    if (e) {
      if (a.includes(e)) {
        a = a.split(e).join("");
        o.push(e);
      }
    }
  }
  a = a.trim();
  o.length;
  return a;
}
function preprocessTitleFilter(e, t) {
  let n = e.title || "";
  const r = (t.title_filter_words || "").trim();
  if (r) {
    const e = r.split(/\s+/).filter((e) => e.length > 0);
    for (const t of e) {
      n = n.split(t).join("");
    }
    n = n.trim();
  }
  const i = (t.title_prefix || "").trim();
  const s = (t.title_suffix || "").trim();
  if (i || s) {
    n = `${i}${n}${s}`;
  }
  n = filterTitleByTaobaoCategoryAdWords(n, e);
  e.title = n;
}
const SKU_TEXT_SANITIZE_RULES = {
  blockedChars: [",", "，"],
};
function escapeRegExp(e) {
  return String(e).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function sanitizeSkuTextValue(e, t = SKU_TEXT_SANITIZE_RULES) {
  if (e == null) {
    return e;
  }
  let n = String(e);
  const r = Array.isArray(t.blockedChars) ? t.blockedChars : [];
  r.forEach((e) => {
    if (e) {
      n = n.replace(new RegExp(escapeRegExp(e), "g"), "");
    }
  });
  return n;
}
function sanitizeSkuTextFields(e, t = SKU_TEXT_SANITIZE_RULES) {
  if (!e || typeof e !== "object") {
    return;
  }
  if (e.sku_key) {
    Object.keys(e.sku_key).length;
  }
  JSON.stringify(Object.keys(e.sku_key || {}).slice(0, 2));
  if (Array.isArray(e.specList)) {
    e.specList.forEach((e) => {
      if (e && typeof e === "object") {
        if (e.name != null) {
          e.name = sanitizeSkuTextValue(e.name, t);
        }
        if (Array.isArray(e.values)) {
          e.values.forEach((e) => {
            if (e && typeof e === "object") {
              if (e.name != null) {
                e.name = sanitizeSkuTextValue(e.name, t);
              }
              if (e.value != null) {
                e.value = sanitizeSkuTextValue(e.value, t);
              }
            }
          });
        }
      }
    });
  }
  if (Array.isArray(e.skuList)) {
    e.skuList.forEach((e) => {
      if (
        e &&
        typeof e === "object" &&
        (e.skuName != null && (e.skuName = sanitizeSkuTextValue(e.skuName, t)),
        e.specMapping && typeof e.specMapping === "object")
      ) {
        const n = {};
        Object.entries(e.specMapping).forEach(([e, r]) => {
          const i = sanitizeSkuTextValue(e, t);
          const s = sanitizeSkuTextValue(r, t);
          n[i] = s;
        });
        e.specMapping = n;
      }
    });
  }
  if (e.sku_key && typeof e.sku_key === "object") {
    const n = {};
    Object.entries(e.sku_key).forEach(([e, r]) => {
      const i = sanitizeSkuTextValue(e, t);
      if (Array.isArray(r)) {
        n[i] = r.map((e) => sanitizeSkuTextValue(e, t));
      } else {
        n[i] = r;
      }
    });
    e.sku_key = n;
  }
  if (e.sku_img && typeof e.sku_img === "object") {
    const n = {};
    Object.entries(e.sku_img).forEach(([e, r]) => {
      const i = sanitizeSkuTextValue(e, t);
      n[i] = r;
    });
    e.sku_img = n;
  }
}
const TAOBAO_MATERIAL_FALLBACK_LABELS = ["其他材质", "其他"];
function splitTaobaoMaterialCompositionParts(e) {
  return String(e)
    .split(/[\s,]+/)
    .map((e) => e.trim())
    .filter((e) => e.length > 0);
}
function isTaobaoOtherMaterialLabel(e) {
  return TAOBAO_MATERIAL_FALLBACK_LABELS.includes(e);
}
function findTaobaoMaterialFallbackEntry(e) {
  if (!Array.isArray(e) || e.length === 0) {
    return null;
  }
  for (const t of TAOBAO_MATERIAL_FALLBACK_LABELS) {
    const n = e.find((e) => e.text === t || e.value === t);
    if (n) {
      return n;
    }
  }
  return e[0];
}
function buildTaobaoMaterialFormItem(e, t) {
  const n = {
    value: e.value,
    text: e.text,
  };
  if (e.needContentNumber !== false && t != null && t !== "") {
    n.content = String(parseInt(t, 10));
  }
  return n;
}
function parseTaobaoMaterialCompositionParts(e, t, n) {
  const r = [];
  for (const i of e) {
    const e = i.match(/(.*?)([\d\.]+)%/);
    let s;
    if (e) {
      const r = e[1].trim();
      const i = e[2];
      const a =
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.findSimilarStrIndex(
          n,
          r,
        );
      if (a !== null) {
        s = {
          value: n[a],
          text: n[a],
        };
        if (t[a].needContentNumber) {
          s.content = String(parseInt(i, 10));
        }
      }
    } else {
      const e =
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.findSimilarStrIndex(
          n,
          i.trim(),
        );
      if (e !== null && t[e].needContentNumber === false) {
        s = {
          value: n[e],
          text: n[e],
        };
      }
    }
    if (s) {
      r.push(s);
    }
  }
  return r;
}
function sumTaobaoMaterialContent(e) {
  let t = 0;
  for (const n of e) {
    if (n.content != null && n.content !== "") {
      t += parseInt(n.content, 10) || 0;
    }
  }
  return t;
}
function normalizeTaobaoMaterialListTo100(e, t) {
  const n = findTaobaoMaterialFallbackEntry(t);
  if (!n) {
    return e;
  }
  const r = e.filter((e) => e.content != null && e.content !== "");
  if (r.length === 0) {
    return [buildTaobaoMaterialFormItem(n, 100)];
  }
  const i = sumTaobaoMaterialContent(e);
  if (i === 100) {
    return e;
  }
  if (i < 100) {
    const t = 100 - i;
    const r = e.findIndex((e) => isTaobaoOtherMaterialLabel(e.text));
    if (r !== -1) {
      return e.map((e, n) => {
        if (n !== r) {
          return {
            ...e,
          };
        }
        const i = parseInt(e.content, 10) || 0;
        return {
          ...e,
          content: String(i + t),
        };
      });
    } else {
      return [...e, buildTaobaoMaterialFormItem(n, t)];
    }
  }
  let s = null;
  let a = -1;
  for (const c of e) {
    if (c.content == null || c.content === "") {
      continue;
    }
    const e = parseInt(c.content, 10) || 0;
    if (e > a) {
      a = e;
      s = c;
    }
  }
  if (!s) {
    return [buildTaobaoMaterialFormItem(n, 100)];
  }
  if (isTaobaoOtherMaterialLabel(s.text)) {
    return [
      buildTaobaoMaterialFormItem(
        t.find((e) => e.text === s.text || e.value === s.value) || n,
        100,
      ),
    ];
  }
  const o = 100 - a;
  const l = t.find((e) => e.text === s.text || e.value === s.value);
  return [
    buildTaobaoMaterialFormItem(
      l || {
        value: s.value,
        text: s.text,
        needContentNumber: true,
      },
      a,
    ),
    buildTaobaoMaterialFormItem(n, o),
  ];
}
class TaobaoPublisher
  extends _base_BasePublisher_js__WEBPACK_IMPORTED_MODULE_11__.A
{
  constructor() {
    super("taobao");
    this.platform = "taobao";
    this.platformName = "淘宝";
    this.supportedDomains = CONSTANTS.TAOBAO.DOMAINS;
    this.publishUrls = CONSTANTS.TAOBAO.PUBLISH_URLS;
  }
  getPublishUrl() {
    return "https://item.upload.taobao.com/sell/ai/category.htm?type=category&spm=a21dvs.23580594.0.0.379c2c1bF7RE38";
  }
  async publish(e, t = {}) {
    await TaobaoPublisher.loadDefaultForm();
  }
  async runDebugTest(e = {}) {
    if (!window.__KDDS_TAOBAO_DEBUG_RUNNING__) {
      window.__KDDS_TAOBAO_DEBUG_RUNNING__ = true;
      try {
        await TaobaoPublisher.loadDefaultForm();
        const e = window.location.href;
        if (e.includes("item.upload.taobao.com/sell/ai/category.htm")) {
          await this.handleCategoryPage();
        } else if (e.includes("item.upload.taobao.com/sell/v2/publish.htm")) {
          await this.handlePublishPage();
        } else if (e.includes("item.upload.taobao.com/sell/v2/draft.htm")) {
          await this.handleDraftPage();
        } else if (e.includes("item.upload.taobao.com/sell/v2/success.htm")) {
          await this.handleSuccessPage();
        }
      } catch (t) {
        await this._reportBatchAckFromLocalStorage(
          "failed",
          `流程异常终止: ${t?.message || "未知错误"}`,
          "runtime_exception",
        );
        if (this.progressPopup) {
          this.addErrorStep("初始化", t.message);
          const e = document.getElementById("kdds-progress-bar");
          if (e && e.classList.contains("collapsed")) {
            const t = e.querySelector("#kdds-toggle-btn");
            if (t) {
              t.click();
            }
          }
          const n = document.getElementById("kdds-center-dialog");
          if (n) {
            const e = n.querySelector("h2");
            const r = n.querySelector("p");
            if (e) {
              e.innerHTML = "❌ 搬家流程异常终止";
            }
            if (r) {
              r.innerHTML = `\n                  <div style="color: #ffffff; font-weight: bold; margin-bottom: 10px;">\n                    ${t.message}\n                  </div>\n                  <div style="font-size: 13px; color: rgba(255,255,255,0.9);">\n                    请截图本页面并联系客服，或刷新页面重新尝试\n                  </div>\n                `;
            }
          }
        }
        this.showErrorMessage(
          "流程异常终止: " +
            t.message +
            "\n请截图控制台并联系客服，或刷新页面重试",
        );
      } finally {
        setTimeout(() => {
          delete window.__KDDS_TAOBAO_DEBUG_RUNNING__;
        }, 5000);
      }
    }
  }
  async injectJsonProtector() {
    var e = document.createElement("script");
    e.text =
      "\n        (function(){\n            let custom_value = localStorage.getItem(\"custom_value\");\n            let custom_Json = localStorage.getItem(\"Json\");\n            if (custom_value && !custom_Json) {\n                custom_value = JSON.parse(custom_value)\n                let _Json = {}, _Json2 = {};\n                Object.defineProperty(window, 'Json', {\n                    configurable: true,\n                    enumerable: true,\n                    get: function () {\n                        return _Json;\n                    },\n                    set: function (val) {\n                        debugger\n                        console.log(val)\n                        val.models.formValues.sku = JSON.parse(custom_value.sku);\n                        val.components.sku.props.value = JSON.parse(custom_value.sku);\n                        val.models.formValues.customSaleProp = JSON.parse(custom_value.customSaleProp);\n                        val.components.customSaleProp.props.value = JSON.parse(custom_value.customSaleProp);\n                        _Json = val;\n                    }\n                })\n                Object.defineProperty(window, 'Json2', {\n                    configurable: true,\n                    enumerable: true,\n                    get: function () {\n                        return _Json2;\n                    },\n                    set: function (val) {\n                        debugger\n                        console.log(val)\n                        val.components.sku.props.value = JSON.parse(custom_value.sku);\n                        val.components.customSaleProp.props.value = JSON.parse(custom_value.customSaleProp);\n                        _Json2 = val;\n                    }\n                })\n                localStorage.removeItem('custom_value');\n            }\n        })()\n        ";
    e.async = false;
    document.documentElement.appendChild(e);
    e = document.createElement("script");
    e.text =
      "\n        (function(){\n            let custom_Json = localStorage.getItem(\"Json\");\n            if (custom_Json) {\n                custom_Json = JSON.parse(custom_Json)\n                let _Json = {}\n                Object.defineProperty(window, 'Json', {\n                    configurable: true,\n                    enumerable: true,\n                    get: function () {\n                        return _Json;\n                    },\n                    set: function (val) {\n                        debugger\n                        console.log(val)\n                        _Json = custom_Json;\n                    }\n                })\n                Object.defineProperty(window, 'Json2', {\n                    configurable: true,\n                    enumerable: true,\n                    get: function () {\n                        return _Json;\n                    },\n                    set: function (val) {\n                        debugger\n                        console.log(val)\n                        for(let key of Object.keys(val.components)){\n                            if(custom_Json.components[key]){\n                                val.components[key] = custom_Json.components[key]\n                            }\n                        }\n                        val.models.formValues = custom_Json.models.formValues;\n                        _Json = val;\n                    }\n                })\n            }\n        })()\n        ";
    e.async = false;
    document.documentElement.appendChild(e);
    e = document.createElement("script");
    e.text =
      "\n        (function(){\n            let custom_img = localStorage.getItem(\"custom_img\");\n            let custom_Json = localStorage.getItem(\"Json\");\n            if (custom_img && !custom_Json) {\n                custom_img = JSON.parse(custom_img)\n                let _Json = {}\n                Object.defineProperty(window, 'Json', {\n                    configurable: true,\n                    enumerable: true,\n                    get: function () {\n                        return _Json;\n                    },\n                    set: function (val) {\n                        debugger\n                        console.log(val)\n                        for(let i = 0; i < val.models.formValues.sku.length; i++){\n                            let item = val.models.formValues.sku[i];\n                            let item2 = val.components.sku.props.value[i];\n                            let key;\n                            if(item.skuUniqueName){\n                                key = item.skuUniqueName.value\n                            }else{\n                                key = item.props.map(item => item.id + '-' + item.value).join('_')\n                            }\n                            let img = custom_img[key]\n                            if(img){\n                                item.skuPicture = [img]\n                                item2.skuPicture = [img]\n                            }\n                        }\n                        _Json = val;\n                    }\n                })\n                Object.defineProperty(window, 'Json2', {\n                    configurable: true,\n                    enumerable: true,\n                    get: function () {\n                        return _Json;\n                    },\n                    set: function (val) {\n                        debugger\n                        console.log(val)\n                        val.components.sku.props.value.forEach((item)=>{\n                            let key;\n                            if(item.skuUniqueName){\n                                key = item.skuUniqueName.value\n                            }else{\n                                key = item.props.map(item => item.id + '-' + item.value).join('_')\n                            }\n                            if (custom_img[key]){\n                                item.skuPicture = [custom_img[key]]\n                            }\n                        })\n                        _Json = val;\n                    }\n                })\n                localStorage.removeItem('custom_img');\n            }\n        })()\n        ";
    e.async = false;
    document.documentElement.appendChild(e);
  }
  async handleCategoryPage() {
    try {
      await this.insertCategoryConfigCard();
      const t = await this.loadProductData();
      if (!t) {
        return;
      }
      let n = {};
      try {
        n =
          (await this.resolveMoveConfigForPlatform("taobao", {
            productData: t,
          })) || {};
      } catch (e) {}
      let r =
        document.querySelector(
          ".sell-component-ai-category-tab .active-style div",
        )?.innerText || "";
      if (r) {
        if (!r.includes("搜索发品")) {
          document
            .querySelector(".sell-component-ai-category-tab .default-style div")
            ?.click();
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
        }
      }
      await this.fillCategoryInput(t, n?.mergedConfig || n);
    } catch (t) {}
  }
  async insertCategoryConfigCard() {
    try {
      const e = "item.upload.taobao.com/sell/ai/category.htm";
      if (!window.location.href.includes(e)) {
        return;
      }
      const t = document.querySelector(".sell-component-ai-category-bootstrap");
      if (t) {
        $(".sell-component-ai-category-bootstrap-block button").click();
        await new Promise((e) => setTimeout(e, 1000));
      }
      if (document.getElementById("cj-select-catery-panel")) {
        return;
      }
      let n = null;
      const r = 10000;
      const i = Date.now();
      while (!n && Date.now() - i < r) {
        n = document.querySelector(".page-content");
        if (!n) {
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            500,
          );
        }
      }
      if (!n) {
        return;
      }
      const s = document.querySelectorAll("#cj-select-catery-panel");
      if (s.length > 0) {
        return;
      }
      const a = document.createElement("div");
      a.id = "cj-select-catery-panel";
      a.style.cssText =
        "\n        margin: 24px 0;\n        background: #fff;\n        border-radius: 8px;\n        box-shadow: 0 4px 24px rgba(0,0,0,0.10);\n        padding: 0;\n        min-width: 380px;\n      ";
      n.insertBefore(a, n.firstChild);
      let o = window.Vue;
      if (!o) {
        o = (await Promise.resolve().then(require.t.bind(require, 4932, 23)))
          .default;
        window.Vue = o;
      }
      const l = (await Promise.resolve().then(require.bind(require, 5648)))
        .default;
      if (window.ELEMENT && o && !o.prototype.$ELEMENT) {
        o.use(window.ELEMENT);
      }
      o.prototype.$ELEMENT;
      const c = new o({
        render: (e) => e(l),
      });
      c.$on("hook:mounted", () => {});
      c.$mount();
      if (!!c.$el && !!c.$el.childNodes) {
        c.$el.childNodes.length;
      }
      a.appendChild(c.$el);
      setTimeout(() => {}, 500);
    } catch (e) {}
  }
  async fillCategoryInput(e, t = {}) {
    try {
      let n;
      const r = (t.category_custom_name || "").trim();
      n = t.category_type === 2 && r ? r : e.categoryName || e.title || "";
      if (!n) {
        return;
      }
      await this.fillKeywordAndSearch(n);
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        1500,
      );
      await this.fillCategoryAttributes(e, t);
      await this.notifyPopUp();
    } catch (n) {}
  }
  async fillKeywordAndSearch(e, t = 30, n = 200) {
    return new Promise((r, i) => {
      let s = 0;
      const a = async () => {
        const o = window.$(
          ".general-category-searchwrap-header .header-search input",
        );
        if (o && o.length > 0) {
          const t = o[0];
          try {
            t.focus();
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              100,
            );
            const n = Object.getOwnPropertyDescriptor(
              window.HTMLInputElement.prototype,
              "value",
            ).set;
            n.call(t, e);
            const i = new Event("input", {
              bubbles: true,
            });
            t.dispatchEvent(i);
            const s = new Event("change", {
              bubbles: true,
            });
            t.dispatchEvent(s);
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              300,
            );
            const a = new KeyboardEvent("keydown", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
              cancelable: true,
            });
            t.dispatchEvent(a);
            const o = new KeyboardEvent("keypress", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
              cancelable: true,
            });
            t.dispatchEvent(o);
            const l = new KeyboardEvent("keyup", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
            });
            t.dispatchEvent(l);
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              500,
            );
            this.autoClickCategoryConfirmButton(r);
          } catch (l) {
            i(l);
          }
        } else if (s < t) {
          s++;
          setTimeout(() => a(), n);
        } else {
          const e = `❌ 未找到关键词输入框，回填失败，已重试 ${t} 次`;
          if (window.ELEMENT && window.ELEMENT.Message) {
            window.ELEMENT.Message.error(e);
          } else if (window.ElMessage) {
            window.ElMessage.error(e);
          }
          i(new Error(e));
        }
      };
      if (document.readyState === "complete") {
        a();
      } else {
        window.addEventListener("load", () => a());
      }
    });
  }
  async fillCategoryAttributes(e, t = {}) {
    const n = e.base_attr || e.parameters || {};
    const r = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    const i = 10;
    const s = 1000;
    const a = 300;
    const o = 15000;
    for (let l = 0; l < i; l++) {
      const e = document.querySelectorAll(".sell-catProp-item-common");
      if (e.length === 0) {
        break;
      }
      let i = 0;
      for (const a of e) {
        const e = a.querySelector("label.label");
        const o = e.classList.contains("required");
        const l = a.querySelector('input[role="combobox"]');
        if (!e || !l) {
          continue;
        }
        const c = this._getCatPropCurrentValue(a, l);
        if (c) {
          continue;
        }
        const u = e.textContent.trim();
        const d =
          l.hasAttribute("size") ||
          (l.placeholder && l.placeholder.includes("请选择"));
        const p = (n[u] || "").trim();
        if (!o && !p && d) {
          continue;
        }
        let h;
        if (u === "品牌") {
          const e = t.brand_type;
          if (e === 2) {
            h = "无品牌";
          } else if (e === 3) {
            h = "OTHER";
          } else if (e === 4) {
            const e = (t.brand_custom_name || "").trim();
            h = e ? `${e},无品牌` : "无品牌";
          } else {
            h = p || "无品牌";
          }
        } else {
          h = p || "待完善";
        }
        await this._fillCatPropInput(u, l, h, d, r, o);
        const f = this._getCatPropCurrentValue(a, l);
        if (f && f !== c) {
          i++;
        }
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          s,
        );
      }
      if (i === 0) {
        document.body.click();
        break;
      }
    }
    if (this.toBool(e.isBatch)) {
      let e = 0;
      while (e < o) {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          a,
        );
        e += a;
        const t = document.querySelector(
          ".sell-component-general-category-footer .right-bar button",
        );
        if (t && !t.disabled) {
          t.click();
          return;
        }
      }
    }
  }
  _parseCatPropCandidates(e) {
    if (e == null || e === "") {
      return [];
    }
    const t = String(e).trim();
    if (!t) {
      return [];
    }
    const n = t
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e.length);
    if (n.length) {
      return n;
    } else {
      return [t];
    }
  }
  _catPropGetOptionLabel(e) {
    let t = e.querySelector(".info-content")?.textContent.trim();
    t ||= e.textContent.trim();
    return t;
  }
  _getCatPropCurrentValue(e, t) {
    const n = e?.querySelector(".next-select-values em");
    const r =
      n?.textContent?.trim() || n?.getAttribute?.("title")?.trim() || "";
    return r || t?.value?.trim?.() || "";
  }
  _catPropPickMenuItem(e, t) {
    if (!e || !e.length || t == null || t === "") {
      return null;
    }
    const n = String(t).trim();
    if (!n) {
      return null;
    }
    for (let r = 0; r < e.length; r++) {
      const t = this._catPropGetOptionLabel(e[r]);
      if (t === n) {
        return e[r];
      }
    }
    for (let r = 0; r < e.length; r++) {
      const t = this._catPropGetOptionLabel(e[r]);
      if (t && (t.includes(n) || n.includes(t))) {
        return e[r];
      }
    }
    return null;
  }
  _catPropPickFirstOrBrand(e, t) {
    if (!e || !e.length) {
      return null;
    }
    if (t === "品牌") {
      for (let n = 0; n < e.length; n++) {
        const t = this._catPropGetOptionLabel(e[n]);
        if (t.includes("无品牌")) {
          return e[n];
        }
      }
    }
    return e[0];
  }
  async _catPropSetSearchText(e, t, n) {
    if (!e) {
      return;
    }
    const r = t == null ? "" : String(t);
    e.focus();
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      50,
    );
    document.execCommand("selectAll", false, null);
    const i = document.execCommand("insertText", false, r);
    if (!i && n) {
      n.call(e, r);
      e.dispatchEvent(
        new InputEvent("input", {
          bubbles: true,
          cancelable: true,
          composed: true,
          inputType: "insertText",
          data: r,
        }),
      );
      e.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
    }
  }
  async _catPropClickOptionAndWaitClose(e) {
    if (e) {
      e.dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
          cancelable: true,
        }),
      );
      for (let e = 0; e < 15; e++) {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          100,
        );
        if (
          document.querySelectorAll(".next-overlay-wrapper.opened").length === 0
        ) {
          break;
        }
      }
    }
  }
  _catPropGetOpenedSelectPopup() {
    const e = document.querySelectorAll(".next-overlay-wrapper.opened");
    for (let t = 0; t < e.length; t++) {
      const n = e[t];
      if (
        n.querySelector(".sell-o-select-options") ||
        n.querySelector(".options-content .options-item")
      ) {
        return n;
      }
    }
    if (e.length) {
      return e[e.length - 1];
    } else {
      return null;
    }
  }
  _catPropFindPopupSearchInput(e) {
    if (!e) {
      return null;
    }
    const t = [
      ".sell-o-select-options .options-search .next-input input",
      ".sell-o-select-options .options-search input",
      ".options-search .next-input input",
      ".options-search input",
      ".sell-o-select-popup-overlay .options-search input",
    ];
    for (let r = 0; r < t.length; r++) {
      const n = e.querySelector(t[r]);
      if (n && n.tagName === "INPUT") {
        return n;
      }
    }
    const n = e.querySelector(".sell-o-select-options");
    if (n) {
      const e = n.querySelector(".options-search input");
      if (e) {
        return e;
      }
    }
    return null;
  }
  _catPropQueryOptionItems(e) {
    if (!e) {
      return [];
    }
    const t = [e.querySelector(".sell-o-select-options"), e].filter(Boolean);
    for (let n = 0; n < t.length; n++) {
      const e = t[n];
      let r = e.querySelectorAll(".options-content .options-item");
      if (r.length) {
        return r;
      }
      r = e.querySelectorAll(".options-item");
      if (r.length) {
        return r;
      }
      r = e.querySelectorAll(".next-menu-item");
      if (r.length) {
        return r;
      }
    }
    return [];
  }
  async _fillCatPropInput(e, t, n, r, i, s) {
    const a = this._parseCatPropCandidates(n);
    if (!a.length) {
      return;
    }
    if (!r) {
      t.focus();
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        150,
      );
      i.call(t, n);
      t.dispatchEvent(
        new Event("input", {
          bubbles: true,
        }),
      );
      t.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        100,
      );
      t.blur();
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        300,
      );
      return;
    }
    try {
      t.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    } catch (d) {}
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      100,
    );
    t.click();
    let o = null;
    for (let p = 0; p < 12; p++) {
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        100,
      );
      o = this._catPropGetOpenedSelectPopup();
      if (o) {
        break;
      }
    }
    if (!o) {
      const e = a[0];
      i.call(t, e);
      t.dispatchEvent(
        new Event("input", {
          bubbles: true,
        }),
      );
      t.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
      t.blur();
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        300,
      );
      return;
    }
    const l = this._catPropFindPopupSearchInput(o);
    if (l) {
      for (let e = 0; e < a.length; e++) {
        const t = a[e];
        await this._catPropSetSearchText(l, t, i);
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          400,
        );
        let n = null;
        for (let e = 0; e < 15; e++) {
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            100,
          );
          const e = o.querySelector(".options-content .empty-content");
          const r = this._catPropQueryOptionItems(o);
          if (e && r.length === 0) {
            break;
          }
          if (r.length > 0) {
            n = this._catPropPickMenuItem(r, t);
            if (n) {
              await this._catPropClickOptionAndWaitClose(n);
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                400,
              );
              return;
            }
            break;
          }
        }
        await this._catPropSetSearchText(l, "", i);
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          200,
        );
      }
      await this._catPropSetSearchText(l, "", i);
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        400,
      );
      for (let t = 0; t < 15; t++) {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          100,
        );
        const t = this._catPropQueryOptionItems(o);
        if (t.length > 0) {
          const n = this._catPropPickFirstOrBrand(t, e);
          if (n) {
            await this._catPropClickOptionAndWaitClose(n);
          }
          break;
        }
      }
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        400,
      );
      return;
    }
    let c = this._catPropQueryOptionItems(o);
    if (!c.length) {
      for (let p = 0; p < 15; p++) {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          100,
        );
        c = this._catPropQueryOptionItems(o);
        if (c.length) {
          break;
        }
      }
    }
    for (let p = 0; p < a.length; p++) {
      const e = this._catPropPickMenuItem(c, a[p]);
      if (e) {
        await this._catPropClickOptionAndWaitClose(e);
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          400,
        );
        return;
      }
    }
    const u = this._catPropPickFirstOrBrand(c, e);
    if (u) {
      await this._catPropClickOptionAndWaitClose(u);
    }
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      400,
    );
  }
  autoClickCategoryConfirmButton(e, t = 20) {
    let n = 0;
    const r = () => {
      const i = document.querySelector(
        ".sell-component-general-category-result-cate-path",
      );
      if (i) {
        i.click();
        try {
          const e = i.innerText || "";
          e.split(">")[e.split(">").length - 1];
        } catch (s) {}
        e();
      } else if (n < t) {
        n++;
        setTimeout(r, 1000);
      } else {
        e();
      }
    };
    r();
  }
  async handleDraftPage() {
    const e = new URLSearchParams(window.location.search);
    const t = e.get("dbDraftId");
    if (!t) {
      return;
    }
    TaobaoPublisher.LOCALSTORAGE_KEYS;
    const n = localStorage.getItem("kdds_taobao_fission_end");
    if (n === "true") {
      if (this.progressPopup) {
        this.restorePopupState();
      } else {
        await this.initPopup();
      }
      this.progressPopup.show();
      this.progressPopup.showCenterDialog(
        "淘宝搬家",
        "填充数据中，请勿操作鼠标...",
      );
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        1000,
      );
      let e = localStorage.getItem("kdds_taobao_detailData");
      if (!e) {
        await this._reportBatchAckFromLocalStorage(
          "failed",
          "当前采集商品不见了，请重新采集",
          "missing_product_data",
        );
        alert("口袋搬家提示：当前采集商品不见了，请重新采集～");
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          "当前采集商品不见了，请重新采集～",
          false,
        );
        return;
      }
      if (typeof e === "string") {
        e = JSON.parse(e);
      }
      const t = e.productId;
      if (!t) {
        await this._reportBatchAck(
          e,
          "failed",
          "执行异常或采集商品数据被清理，请重新开始搬家",
          "missing_product_id",
        );
        alert(
          "口袋搬家当前执行流程存在问题，目前已暂停搬家。请联系客服并将搬家商品链接发给客服查看原因！",
        );
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          "执行异常或者当前采集商品数据被清理，请重新开始搬家",
          false,
        );
        return;
      }
      try {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
        await this.delDraft();
        this.getDraftNum();
        let e = [];
        for (let n = 0; n < 3; n++) {
          const t = `第${n + 1}次`;
          try {
            let n = $('button:contains("保存草稿")');
            if (!n || n.length === 0) {
              this._logDraftTrace(
                "[分支1]",
                "warn",
                {
                  flow: "first_draft_entry",
                  round: t,
                  step: "click_save_button",
                  status: "selector_miss",
                  selector: 'button:contains("保存草稿")',
                  text: "未找到保存草稿按钮",
                },
                e,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              continue;
            }
            n.click();
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              2000,
            );
            const r = 15000;
            const i = 500;
            let s = 0;
            while (s < r) {
              const { element: e } = this._getDraftStateElement();
              const t = e ? e.textContent.trim() : "";
              if (!t.includes("正在保存")) {
                break;
              }
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                i,
              );
              s += i;
            }
            const { element: a, selector: o } = this._getDraftStateElement();
            const l = a ? a.textContent.trim() : "";
            const c = l.includes("最后保存于") || l.includes("自动保存于");
            if (!c) {
              this._logDraftTrace(
                "[分支1]",
                "warn",
                {
                  flow: "first_draft_entry",
                  round: t,
                  step: "check_save_state",
                  status: "state_mismatch",
                  selector: o,
                  text: l || "(元素不存在)",
                },
                e,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              continue;
            }
            localStorage.removeItem("Json");
            localStorage.removeItem("kdds_taobao_fission_end");
            const u = await this._ensureDraftListOpen(2500);
            if (!u.opened) {
              this._logDraftTrace(
                "[分支1]",
                "warn",
                {
                  flow: "first_draft_entry",
                  round: t,
                  step: "open_draft_panel",
                  status: "selector_miss",
                  selector: "draft_panel_button_candidates",
                  text: "未能打开草稿面板",
                  extra: `${this._buildDraftOverlaySnapshot()};openPanelSelector=${u.selector};waited=${u.waited || 0}`,
                },
                e,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              continue;
            }
            this._logDraftTrace(
              "[分支1]",
              "log",
              {
                flow: "first_draft_entry",
                round: t,
                step: "open_draft_panel",
                status: "selector_hit",
                selector: u.selector,
                text: `草稿面板可用 viaClick=${u.viaClick}`,
              },
              e,
            );
            const d = this._getDraftListItem();
            const p = d.element;
            if (!p) {
              this._logDraftTrace(
                "[分支1]",
                "warn",
                {
                  flow: "first_draft_entry",
                  round: t,
                  step: "select_draft_item",
                  status: "selector_miss",
                  selector: "draft_item_candidates",
                  text: "未找到可点击草稿标题",
                  extra: this._buildDraftOverlaySnapshot(),
                },
                e,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              continue;
            }
            this._logDraftTrace(
              "[分支1]",
              "log",
              {
                flow: "first_draft_entry",
                round: t,
                step: "select_draft_item",
                status: "selector_hit",
                selector: d.selector,
                text: `草稿点击目标命中 tag=${p.tagName} class=${p.className || "(empty)"}`,
              },
              e,
            );
            p.click();
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              300,
            );
            const { dialog: h, waited: f } =
              await this._waitForLoadDraftDialog(2500);
            if (!h) {
              this._logDraftTrace(
                "[分支1]",
                "warn",
                {
                  flow: "first_draft_entry",
                  round: t,
                  step: "confirm_load_draft",
                  status: "dialog_not_open",
                  selector: 'alertdialog("加载草稿将覆盖页面上您已编辑的内容")',
                  text: "点击草稿标题后未出现加载草稿确认弹窗",
                  extra: `${this._buildDraftOverlaySnapshot()};waited=${f}`,
                },
                e,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              continue;
            }
            const m =
              this._findDialogButton(h, "加载草稿") ||
              (h ? this._findDialogButton(h) : null) ||
              ($('button:contains("加载草稿")').length > 0
                ? $('button:contains("加载草稿")')[0]
                : null);
            if (!m) {
              this._logDraftTrace(
                "[分支1]",
                "warn",
                {
                  flow: "first_draft_entry",
                  round: t,
                  step: "confirm_load_draft",
                  status: "selector_miss",
                  selector: 'alertdialog("加载草稿将覆盖页面上您已编辑的内容")',
                  text: "确认弹窗已出现但未找到加载草稿确认按钮",
                  extra: this._buildDraftOverlaySnapshot(),
                },
                e,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              continue;
            }
            m.click();
            this._logDraftTrace(
              "[分支1]",
              "log",
              {
                flow: "first_draft_entry",
                round: t,
                step: "confirm_load_draft",
                status: "success",
                selector: "load_draft_confirm_button",
                text: "已点击加载草稿确认",
              },
              e,
            );
            localStorage.setItem("kdds_taobao_close_load", "true");
            return;
          } catch (r) {
            const n = r?.stack ? r.stack.split("\n")[1]?.trim() : "无";
            this._logDraftTrace(
              "[分支1]",
              "error",
              {
                flow: "first_draft_entry",
                round: t,
                step: "exception",
                status: "exception",
                selector: "-",
                text: `message=${r?.message || "未知异常"} stack=${n}`,
              },
              e,
            );
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
          }
        }
        const t = e.length > 0 ? e.join(" | ") : "无详细记录";
        throw new Error(
          `分支1进入草稿详情流程失败，当前草稿数量：${this.getDraftNum()}，失败详情：${t}`,
        );
      } catch (r) {
        this.addErrorStep(
          "分支1草稿流程",
          `分支1草稿流程失败：${r.message || "未知错误"}`,
        );
        localStorage.removeItem("kdds_taobao_fission_end");
        localStorage.removeItem("kdds_taobao_close_load");
        await this._reportBatchAck(
          e,
          "failed",
          `分支1草稿流程失败: ${r.message || "未知错误"}`,
          "draft_entry_failed",
        );
        this.submitErrorCollect(e, r, this.platform);
        throw r;
      }
    }
    if (localStorage.getItem("kdds_taobao_close_load") === "true") {
      await this.updateExecuteStatus("complete");
      if (this.progressPopup) {
        this.restorePopupState();
      } else {
        await this.initPopup();
      }
      this.progressPopup.show();
      this.progressPopup.showCenterDialog(
        "淘宝搬家",
        "数据二次校验中，请勿操作鼠标...",
      );
      let e = null;
      try {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          1000,
        );
        e = localStorage.getItem("kdds_taobao_detailData");
        if (!e) {
          return;
        }
        if (typeof e === "string") {
          e = JSON.parse(e);
        }
        let t = document.querySelector("#struct-threeToFourImages button");
        if (t) {
          t.click();
        }
        e.move_platform_cateName = document.querySelector(
          ".info-cate .path-name",
        )?.innerText;
        if (e.video_url) {
          try {
            let t = await this.getVideoList();
            let n = t.data.model.data.find((t) =>
              `${e.goods_id}.mp4`.includes(t.name),
            );
            if (n && n.aspectRatio.match(/1:1|16:9|3:4/)) {
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
                'span[title="宝贝详情"]',
              );
              if (
                document.querySelector(
                  "#sell-field-auctionVideos div.sell-component-video-wrapper > div",
                )
              ) {
                document
                  .querySelector(
                    "#sell-field-auctionVideos div.sell-component-video-wrapper > div",
                  )
                  .click();
              } else if (n.aspectRatio == "3:4") {
                if (
                  document.querySelectorAll(
                    "#struct-imageVideoType .radio-item input",
                  ).length > 0
                ) {
                  document
                    .querySelectorAll(
                      "#struct-imageVideoType .radio-item input",
                    )[1]
                    .click();
                } else {
                  document
                    .querySelectorAll(
                      "#struct-sceneVideos .sell-component-multi-size-materials-tabs>div",
                    )[1]
                    .click();
                }
              } else if (n.aspectRatio.match(/1:1|16:9/)) {
                if (
                  document.querySelectorAll(
                    "#struct-imageVideoType .radio-item input",
                  ).length > 0
                ) {
                  document
                    .querySelectorAll(
                      "#struct-imageVideoType .radio-item input",
                    )[0]
                    .click();
                } else {
                  document
                    .querySelectorAll(
                      "#struct-sceneVideos .sell-component-multi-size-materials-tabs>div",
                    )[0]
                    .click();
                }
              }
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              let e = document.querySelectorAll(
                'div[role="alertdialog"] button',
              );
              if (e.length > 0) {
                e[0].click();
                await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              }
              if (
                document.querySelector(
                  "#struct-sceneVideos .sell-image-video-material-operators",
                )
              ) {
                document
                  .querySelector(
                    "#struct-sceneVideos .sell-image-video-material-operators",
                  )
                  .click();
                await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                  500,
                );
                const e = document.querySelector('ul[role="menu"] li');
                if (e) {
                  e.click();
                }
                await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              } else {
                const e = document.querySelector(
                  "div.next-dialog.next-closeable.next-overlay-inner.wdeDialog.wde-select-sucai > a",
                );
                if (e) {
                  e.click();
                }
              }
              let t = {
                ...n,
                id: n.contentId,
                state: null,
                videoStatus: null,
                description: n.videoDescription,
                createTime: n.publishTime,
                aspectRatioValid: true,
              };
              window.postMessage(
                {
                  type: "sucai",
                  obj: [t],
                  handleId: "sucai",
                  authKey: "kdds",
                },
                "*",
              );
            }
          } catch (r) {}
        }
        try {
          if (e.selectTime) {
            let t =
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElementAll(
                [
                  "#struct-deliveryTimeType .sell-component-info-wrapper-component-wrap .radio-item",
                  "#sell-field-tmDeliveryTime .sell-component-info-wrapper-component-wrap .radio-item",
                  "#struct-tmDeliveryTime .sell-component-info-wrapper-component-wrap .radio-item",
                ],
              );
            const n = parseInt(e.selectTime);
            t.forEach((e) => {
              const t = e.querySelector(".item-label");
              if (!t) {
                return;
              }
              const r = t.textContent.trim();
              if (
                (r === "今日发货" && n == 1) ||
                (r === "24小时内发货" && n == 2) ||
                (r === "48小时内发货" && n == 3) ||
                (r === "大于48小时发货" && n == 4)
              ) {
                t.click();
              }
            });
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
            if (n == 4) {
              let t =
                await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
                  [
                    "#struct-tbDeliveryTime input",
                    "#sell-field-tmDeliveryTime span.sell-o-number input",
                    "#struct-tmDeliveryTime input",
                  ],
                );
              _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.writeReaceInput(
                t,
                e.selectTimeDay,
              );
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
            }
            this.addSuccessStep("物流数据选择");
          }
        } catch (r) {}
        const n = localStorage.getItem("kdds_requiredSkuParamFields");
        if (n) {
          await this.batchHandleTableAttribute(n, e);
          localStorage.removeItem("kdds_requiredSkuParamFields");
        }
        if (!$("#struct-catProp  span.next-select-values:first > em").length) {
          $("#struct-catProp  span.next-select-values:first")?.click();
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            1000,
          );
          $("div.options-item:first")?.click();
        }
        try {
          const t = document.querySelectorAll(
            "#struct-startTime .radio-item input",
          );
          if (t.length > 0) {
            const n = e.releases_radio === "0" ? 0 : 2;
            const r = t[n];
            if (r && !r.checked) {
              r.click();
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                300,
              );
            }
          }
        } catch (r) {}
        if (this.progressPopup) {
          this.progressPopup.hideCenterDialog();
          this.progressPopup.show();
          this.addSuccessStep("搬家任务完成");
        }
        this.submitMoveResult(
          this.progressPopup ? this.progressPopup.getState() : null,
          e,
          this.platform,
        );
        if (!this.toBool(e.isBatch)) {
          setTimeout(() => {
            const e = this.progressPopup ? this.progressPopup.getState() : null;
            localStorage.removeItem("kdds_taobao_detailData");
            localStorage.removeItem("kdds_taobao_close_load");
            localStorage.removeItem("kdds_taobao_fission_end");
            localStorage.removeItem("Json");
            localStorage.removeItem("custom_value_list");
            localStorage.removeItem(
              TaobaoPublisher.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE,
            );
            if (e && this.progressPopup) {
              this.progressPopup.setState(e);
            }
          }, 8000);
        }
        if (this.toBool(e.isBatch)) {
          const t = $('button:contains("提交宝贝信息")');
          if (t && t.length) {
            t.click();
            await this._waitAndReportSubmitResult(e);
          } else {
            await this._reportBatchAck(
              e,
              "failed",
              '未找到"提交宝贝信息"按钮，请手动检查',
            );
          }
        }
      } catch (i) {
        await this._reportBatchAck(
          e,
          "failed",
          `代码异常: ${i.message || "未知错误"}`,
        );
        this.showErrorMessage("验证失败: " + i.message);
        this.submitErrorCollect(e, i, this.platform);
        setTimeout(() => {
          const e = this.progressPopup ? this.progressPopup.getState() : null;
          localStorage.removeItem("kdds_taobao_detailData");
          localStorage.removeItem("kdds_taobao_close_load");
          localStorage.removeItem("kdds_taobao_fission_end");
          localStorage.removeItem("Json");
          localStorage.removeItem(
            TaobaoPublisher.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE,
          );
          if (e && this.progressPopup) {
            this.progressPopup.setState(e);
          }
        }, 5000);
      }
    }
  }
  async batchHandleTableAttribute(e, t) {
    try {
      let r = e;
      if (typeof e === "string") {
        try {
          r = JSON.parse(e);
        } catch (n) {
          return;
        }
      }
      if (!r || Object.keys(r).length === 0) {
        return;
      }
      const i = await this.findAndClickMoreBatchButton();
      if (!i) {
        return;
      }
      await this.waitForBatchDialog();
      for (const e of Object.keys(r)) {
        const n = r[e];
        const i = n.label;
        const s = n.uiType;
        const a = n.multiple;
        const o = n.dataSource || [];
        let l = t?.base_attr?.[i];
        if (i === "口味") {
          l = "其他";
        } else if (i === "SKU分类") {
          l = "单品";
        }
        const c = await this.findMultiOperationItem(i);
        if (c) {
          if (s === "skuMeasurement") {
            await this.fillSkuMeasurementInBatchDialog(c, l, n);
          } else if (s === "combobox") {
            if (a) {
              await this.fillMultipleCombobox(c, l, o);
            } else {
              await this.fillSingleCombobox(c, l, o);
            }
          } else {
            await this.fillSelectDropdown(c, l, o);
          }
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            500,
          );
        }
      }
    } catch (r) {
    } finally {
      await this.clickBatchFillButton();
    }
  }
  async findAndClickMoreBatchButton() {
    const e = document.querySelectorAll(".sku-multi .button-set button");
    for (const t of e) {
      const e = t.querySelector(".next-btn-helper");
      if (e && e.textContent.trim() === "更多批量") {
        t.click();
        return t;
      }
    }
    return null;
  }
  async waitForBatchDialog(e = 5000) {
    const t = Date.now();
    while (Date.now() - t < e) {
      const e = document.querySelector(
        ".next-overlay-wrapper.opened .next-dialog",
      );
      const t = e?.querySelector(".next-dialog-header");
      if (t && t.textContent.includes("批量填充")) {
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          500,
        );
        return true;
      }
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        200,
      );
    }
    return false;
  }
  getBatchFillContentContainer(e) {
    if (!e) {
      return null;
    }
    const t = e.querySelectorAll(".dialog-container .block");
    for (const n of t) {
      const e = n.querySelector(".title");
      if (e && String(e.textContent || "").includes("填充内容")) {
        return n;
      }
    }
    return null;
  }
  getLastOpenedMeasurementExpressionOverlay() {
    const e = document.querySelectorAll(
      ".next-overlay-wrapper.opened .sell-common-sale-props-multi-expression-overlay",
    );
    if (e.length) {
      return e[e.length - 1];
    } else {
      return null;
    }
  }
  getLastOpenedSelectOptionsContainer() {
    const e = document.querySelectorAll(
      ".next-overlay-wrapper.opened .sell-o-select-popup-overlay .sell-o-select-options",
    );
    if (e.length) {
      return e[e.length - 1];
    }
    const t = document.querySelectorAll(
      ".next-overlay-wrapper.opened .sell-o-select-options",
    );
    if (t.length) {
      return t[t.length - 1];
    } else {
      return null;
    }
  }
  async findMultiOperationItem(e) {
    const t = document.querySelector(
      ".next-overlay-wrapper.opened .next-dialog",
    );
    if (!t) {
      return null;
    }
    const n = this.getBatchFillContentContainer(t) || t;
    const r = n.querySelectorAll(".multi-operation-item");
    for (const i of r) {
      const t = i.querySelector(".multi-operation-item-label");
      if (t && t.textContent.trim() === e) {
        if (e === "口味") {
          if (i.querySelector("input")?.placeholder === "请输入") {
            return i;
          }
          continue;
        }
        return i;
      }
    }
    return null;
  }
  async fillSingleCombobox(e, t, n) {
    let r = t;
    if (!r || r.trim() === "") {
      r = "1";
    }
    const i = e.querySelector("input");
    if (i) {
      var s = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
      ).set;
      i.focus();
      s.call(i, r);
      i.dispatchEvent(
        new Event("input", {
          bubbles: true,
        }),
      );
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        120,
      );
      i.dispatchEvent(
        new Event("blur", {
          bubbles: true,
        }),
      );
    }
  }
  async fillMultipleCombobox(e, t, n) {
    let r = t;
    if (!r || r.trim() === "") {
      r = "1";
    }
    const i = r
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e);
    const s = e.querySelector("input");
    if (s) {
      for (const a of i) {
        s.focus();
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          300,
        );
        this.setInputValue(s, a);
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          300,
        );
        this.triggerEnterKey(s);
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          500,
        );
      }
    }
  }
  async fillSelectDropdown(e, t, n) {
    const r = e.querySelector(".next-select-trigger");
    if (!r) {
      return;
    }
    r.click();
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      800,
    );
    const i = this.getLastOpenedSelectOptionsContainer();
    if (!i) {
      return;
    }
    const s = i.querySelector(".options-search input");
    if (s && t && t.trim() !== "") {
      this.setInputValue(s, t.trim());
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        500,
      );
    }
    const a = i.querySelectorAll(".options-item");
    let o = null;
    if (t && t.trim() !== "") {
      for (const e of a) {
        const n =
          e.querySelector(".info-content")?.textContent?.trim() ||
          e.getAttribute("title") ||
          e.textContent?.trim();
        if (n === t.trim()) {
          o = e;
          break;
        }
      }
      if (!o) {
        for (const e of a) {
          const n =
            e.querySelector(".info-content")?.textContent?.trim() ||
            e.getAttribute("title") ||
            e.textContent?.trim();
          if (n && (n.includes(t.trim()) || t.trim().includes(n))) {
            o = e;
            break;
          }
        }
      }
    }
    if (!o && a.length > 0) {
      o = a[0];
    }
    if (o) {
      o.click();
    }
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      300,
    );
  }
  parseSkuMeasurementText(e, t) {
    const n = Array.isArray(t) ? t : [];
    const r = String(e || "").trim();
    const i = r.match(/(\d+(?:\.\d+)?)\s*(g|kg|克|千克|公斤|G|KG)?/i);
    let s = i ? i[1] : "1";
    let a = "g";
    if (i && i[2]) {
      const e = i[2].toLowerCase();
      a = e === "kg" || e === "千克" || e === "公斤" ? "kg" : "g";
    }
    let o = "";
    for (const l of n) {
      const e = String(l.text || "").trim();
      const t = e.toLowerCase();
      if (a === "kg" && (t === "kg" || t.includes("kg"))) {
        o = e;
        break;
      }
      if (a === "g" && (t === "g" || t === "克") && !t.includes("kg")) {
        o = e;
        break;
      }
    }
    if (!o && n.length > 0) {
      const e =
        a === "kg"
          ? n.find((e) =>
              String(e.text || "")
                .toLowerCase()
                .includes("kg"),
            )
          : n.find((e) => {
              const t = String(e.text || "").toLowerCase();
              return t === "g" || (t.includes("g") && !t.includes("kg"));
            });
      o = e ? e.text : n[0].text;
    }
    return {
      numberStr: s,
      unitLabel: o || "g",
    };
  }
  async fillSkuMeasurementInBatchDialog(e, t, n) {
    e.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      160,
    );
    const r = e.querySelector(".fake-input-wrapper .overlay");
    r.click();
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      500,
    );
    let i =
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
        [
          ".next-overlay-wrapper.opened .sell-common-sale-props-multi-expression-overlay",
          ".next-overlay-wrapper.opened .drop-down-wrap",
        ],
        document,
        5,
        false,
      );
    if (!i) {
      return;
    }
    const s = n?.structItems || [];
    const a = s.find((e) => e.uiType === "select");
    const o = a?.dataSource || [];
    const { numberStr: l, unitLabel: c } = this.parseSkuMeasurementText(t, o);
    const u =
      i.querySelector('input[placeholder*="请输入数量"]') ||
      i.querySelector(".sell-o-number.measurement-sub-items input") ||
      i.querySelector(".measurement-sub-items input");
    if (!u) {
      return;
    }
    var d = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    u.focus();
    d.call(u, l);
    u.dispatchEvent(
      new Event("input", {
        bubbles: true,
      }),
    );
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      120,
    );
    u.dispatchEvent(
      new Event("blur", {
        bubbles: true,
      }),
    );
    const p =
      i.querySelector(
        ".sell-o-select.measurement-sub-items .next-select-trigger",
      ) ||
      i.querySelector(".sell-o-select.measurement-sub-items") ||
      i.querySelector(
        ".measurement-sub-items.sell-o-select .next-select-trigger",
      );
    if (!p) {
      return;
    }
    p.click();
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      400,
    );
    const h =
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
        [
          ".next-overlay-wrapper.opened .sell-o-select-popup-overlay .sell-o-select-options",
        ],
        document,
        3,
        false,
      );
    if (!h) {
      return;
    }
    const f = h.querySelectorAll('.options-item, li[role="option"]');
    let m = null;
    const g = String(c).trim();
    for (const y of f) {
      const e =
        y.querySelector(".info-content")?.textContent?.trim() ||
        y.getAttribute("title") ||
        y.textContent?.trim();
      if (e === g) {
        m = y;
        break;
      }
    }
    if (!m) {
      const e = g.toLowerCase();
      for (const t of f) {
        const n = (
          t.querySelector(".info-content")?.textContent?.trim() ||
          t.textContent?.trim() ||
          ""
        ).toLowerCase();
        if (n && (n === e || n.includes(e) || e.includes(n))) {
          m = t;
          break;
        }
      }
    }
    if (!m && f.length > 0) {
      m = f[0];
    }
    if (m) {
      m.click();
    }
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      220,
    );
    document.querySelector(".mask")?.click();
  }
  setInputValue(e, t) {
    const n = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    n.call(e, t);
    e.setAttribute("value", t);
    e.dispatchEvent(
      new Event("input", {
        bubbles: true,
      }),
    );
    e.dispatchEvent(
      new Event("change", {
        bubbles: true,
      }),
    );
  }
  triggerEnterKey(e) {
    const t = new KeyboardEvent("keydown", {
      key: "Enter",
      code: "Enter",
      keyCode: 13,
      which: 13,
      bubbles: true,
    });
    e.dispatchEvent(t);
    const n = new KeyboardEvent("keypress", {
      key: "Enter",
      code: "Enter",
      keyCode: 13,
      which: 13,
      bubbles: true,
    });
    e.dispatchEvent(n);
    const r = new KeyboardEvent("keyup", {
      key: "Enter",
      code: "Enter",
      keyCode: 13,
      which: 13,
      bubbles: true,
    });
    e.dispatchEvent(r);
  }
  async clickBatchFillButton() {
    const e = document.querySelector(
      ".next-overlay-wrapper.opened .next-dialog",
    );
    if (!e) {
      return;
    }
    const t = e.querySelector(".next-dialog-footer");
    if (!t) {
      return;
    }
    const n = t.querySelectorAll("button");
    for (const r of n) {
      const e = r.querySelector(".next-btn-helper");
      if (e && e.textContent.trim() === "批量填充") {
        r.click();
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          500,
        );
        return;
      }
    }
  }
  async fillBlank() {
    let e = false;
    let t = await this.loadProductData();
    if (t && t?.productId && t?.title) {
      e = true;
    }
    if (e) {
      await this.updateExecuteStatus("run");
      if (this.progressPopup) {
        this.restorePopupState();
      } else {
        await this.initPopup();
      }
      this.progressPopup.clearSteps();
      this.progressPopup.addStep("初始化", true);
      this.progressPopup.showCenterDialog(
        "淘宝搬家",
        "初始化成功，开始处理数据...",
      );
      if (t?.custom == undefined || t?.custom == null) {
        t.custom = [];
      }
      let e;
      e = t.productId ? t.productId : Date.now();
      const { mergedConfig: r, moveConfigMeta: i } =
        await this.resolveMoveConfigForPlatform("taobao", {
          productData: t,
        });
      const s = Array.isArray(t.mainMedia) ? t.mainMedia : [];
      const a = s
        .filter((e) => e.type === "image")
        .map((e) => e.url)
        .filter(Boolean);
      const o = s
        .filter((e) => e.type === "mobile_image")
        .map((e) => e.url)
        .filter(Boolean);
      const l = r.main_image_source_mode || 3;
      if (l === 1) {
        t.main_img = a;
      } else if (l === 2) {
        t.main_img = o.length > 0 ? o : a;
      } else if (o.length === 0) {
        t.main_img = a;
      } else if (a.length === 0) {
        t.main_img = o;
      } else if (a.length > o.length) {
        t.main_img = a;
      } else {
        o.length;
        a.length;
        t.main_img = o;
      }
      t.detail_img =
        r.detail_image_upload === false ? [] : t.description?.images || [];
      t.sku_radio = t.skuList && t.skuList.length > 0;
      t.pic_id = e;
      t.goods_id = t.productId;
      let c = this.convertToDetailData(t, r);
      localStorage.setItem("kdds_dev_goods", JSON.stringify(c));
      if (c.video_url && c.video_radio) {
        if (this.progressPopup) {
          this.progressPopup.showCenterDialog("淘宝搬家", "开始上传视频....");
        }
        try {
          localStorage.removeItem("upload_video_complete");
          let e = await this.getVideoList();
          let t = e.data.model.data.find((e) =>
            `${c.goods_id}.mp4`.includes(e.name),
          );
          if (t) {
            localStorage.setItem("upload_video_complete", true);
          } else {
            this.uploadVideo(c.video_url, c.goods_id + ".mp4").then(() => {
              if (this.progressPopup) {
                this.progressPopup.addStep("主图视频上传", true);
              }
              localStorage.setItem("upload_video_complete", true);
            });
          }
        } catch (n) {}
      }
      let u = await this.uploadImages(c);
      if (!u) {
        this.addErrorStep("主图上传", "图片上传失败");
        await this._reportBatchAck(
          c,
          "failed",
          "主图上传失败",
          "image_upload_failed",
        );
        return;
      }
      await this.waitForWindowJson();
      this.injectMainShift(u);
    }
  }
  async handleSuccessPage() {
    try {
      const e = localStorage.getItem("kdds_taobao_detailData");
      if (!e) {
        return;
      }
      const t = typeof e === "string" ? JSON.parse(e) : e;
      if (!this.toBool(t.isBatch)) {
        return;
      }
      await this._reportBatchAck(
        t,
        "success",
        "发布成功",
        "system_close_after_success",
      );
      const n = TaobaoPublisher.LOCALSTORAGE_KEYS;
      [
        "kdds_taobao_detailData",
        "kdds_taobao_close_load",
        "kdds_taobao_fission_end",
        "custom_value_list",
        "Json",
        n && n.PROGRESS_DIALOG_STATE,
      ]
        .filter(Boolean)
        .forEach((e) => localStorage.removeItem(e));
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        1500,
      );
      window.close();
    } catch (e) {}
  }
  async _reportBatchAck(e, t, n, r = "") {
    if (e && this.toBool(e.isBatch)) {
      try {
        await _goods_manager_components_batch_BatchMoveAckBus__WEBPACK_IMPORTED_MODULE_19__.A.report(
          {
            taskId: e.batchTaskId || "",
            productRowId: e.productRowId || 0,
            targetPlatform: e.targetPlatform || "taobao",
            status: t,
            message: n,
            closeReason: r,
          },
        );
      } catch (i) {}
    }
  }
  async _reportBatchAckFromLocalStorage(e, t, n = "") {
    try {
      const r = localStorage.getItem("kdds_taobao_detailData");
      if (!r) {
        return;
      }
      const i = typeof r === "string" ? JSON.parse(r) : r;
      await this._reportBatchAck(i, e, t, n);
    } catch (r) {}
  }
  async _waitAndReportSubmitResult(e, t = 20000) {
    const n = 1000;
    const r = Date.now() + t;
    while (Date.now() < r) {
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        n,
      );
      const t = [];
      const r = document.querySelector(
        "#struct-globalMessage .next-message-error",
      );
      if (r) {
        const e = r.querySelectorAll(".next-message-content li");
        if (e.length) {
          Array.from(e).forEach((e) => {
            const n = (e.textContent || "").trim();
            if (n) {
              t.push(n);
            }
          });
        } else {
          const e = (
            (r.querySelector(".next-message-content") || r).textContent || ""
          ).trim();
          if (e) {
            t.push(e);
          }
        }
      }
      const i = document.querySelectorAll(
        ".error-board .error-msg, .sell-component-info-wrapper-msg-content.error",
      );
      if (i && i.length) {
        Array.from(i).forEach((e) => {
          const n = (e.textContent || "").trim();
          if (n) {
            t.push(n);
          }
        });
      }
      if (t.length) {
        const n = Array.from(new Set(t)).join("；");
        await this._reportBatchAck(e, "failed", n || "提交宝贝信息失败");
        return;
      }
    }
    const i = Math.round(t / 1000);
    const s = `提交后 ${i}s 内未检测到错误提示，判定超时，请手动检查当前页面`;
    await this._reportBatchAck(e, "failed", s);
  }
  async handlePublishPage() {
    await this.fillBlank();
  }
  async initPopup() {
    this.progressPopup =
      new _goods_manager_components_moveProgressPopup_js__WEBPACK_IMPORTED_MODULE_14__.A(
        {
          logo: "https://file.dianshangjiaofu.com/image/1713771174763/newhome40.png",
          title: "淘宝搬家",
          contactInfo: {
            qrcode:
              "https://file.dianshangjiaofu.com/image/1747209196182/20250514-155259.jpg",
            phone: "400-123-4567",
            qq: "123456789",
            wechat: "customer_service",
          },
        },
      );
    this.restorePopupState();
    this.progressPopup.show();
    this.progressPopup.showCenterDialog("淘宝搬家", "正在初始化...", true);
    return this.progressPopup;
  }
  savePopupState() {
    if (!this.progressPopup) {
      return;
    }
    const e = this.progressPopup.getState();
    const t = TaobaoPublisher.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
    localStorage.setItem(t, JSON.stringify(e));
  }
  restorePopupState() {
    const e = TaobaoPublisher.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
    const t = localStorage.getItem(e);
    if (!t) {
      return;
    }
    const n = JSON.parse(t);
    if (this.progressPopup) {
      this.progressPopup.setState(n);
    }
  }
  clearPopupState() {
    const e = TaobaoPublisher.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
    localStorage.removeItem(e);
    if (this.progressPopup) {
      this.progressPopup.clearSteps();
    }
  }
  addSuccessStep(e, t = "") {
    if (this.progressPopup) {
      this.progressPopup.addStep(e, true, t);
      this.savePopupState();
    }
  }
  addErrorStep(e, t, n = true) {
    if (
      this.progressPopup &&
      (this.progressPopup.addStep(e, false, t), this.savePopupState(), n)
    ) {
      const n = document.getElementById("kdds-center-dialog");
      if (n) {
        n.remove();
      }
      this.progressPopup.showCenterDialog(
        "搬家失败",
        `${e}失败：${t}，请联系客服或重试`,
        false,
      );
    }
  }
  async updateExecuteStatus(e) {
    try {
      const t = "goods_manager_execute_productData_taobao";
      const n =
        await _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__.default.getCachedData(
          t,
        );
      if (n) {
        n.status = e;
        n.timestamp = new Date().toISOString();
        await _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__.default.cacheData(
          t,
          n,
          1440,
        );
      }
    } catch (t) {}
  }
  async loadProductData() {
    try {
      const e = "goods_manager_execute_productData_taobao";
      const t =
        await _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__.default.getCachedData(
          e,
        );
      if (!t) {
        return null;
      }
      const n = t.cjProductId;
      const r = t.cjPt;
      const i = t.status;
      if (i === "complete") {
        return null;
      }
      const s = await this.getPublisherProductData(n, r);
      return s || null;
    } catch (e) {
      return null;
    }
  }
  sleep(e = 1000) {
    return new Promise((t) => setTimeout(t, e));
  }
  showSuccessMessage(e) {
    if (window.ELEMENT && window.ELEMENT.Message) {
      window.ELEMENT.Message.success(e);
    } else if (window.ElMessage) {
      window.ElMessage.success(e);
    }
  }
  showErrorMessage(e) {
    if (window.ELEMENT && window.ELEMENT.Message) {
      window.ELEMENT.Message.error(e);
    } else if (window.ElMessage) {
      window.ElMessage.error(e);
    }
  }
  _applyPddSkuListImagesToSkuImg(e) {
    if (!e || e.platform !== "pinduoduo") {
      return;
    }
    const t = e.skuList;
    const n = e.sku_key;
    if (!Array.isArray(t) || t.length === 0 || !n || typeof n !== "object") {
      return;
    }
    const r = {};
    for (const i of Object.keys(n)) {
      const e = n[i];
      if (!Array.isArray(e) || e.length === 0) {
        continue;
      }
      const s = e.join(" ");
      const a = t.find((e) => String(e.skuId) === String(i));
      const o = a && (a.image || a.thumbUrl);
      if (o) {
        r[s] = o;
      }
    }
    if (Object.keys(r).length > 0) {
      e.sku_img = r;
    }
  }
  async getPictureFromSearch2(e, t) {
    let n;
    let r = 1;
    let i = [];
    let s = 0;
    const a = 5;
    while (1) {
      try {
        if (s >= a) {
          throw new Error(`查询图片空间失败：重试次数已达上限（${a}次）`);
        }
        const t = {
          key: e.slice(0, 9),
          page: r,
          orderBy: "0",
          deleted: 0,
          status: 0,
          ignoreCat: 1,
          clientType: 0,
          type: 1,
          skipPermissionCheck: false,
        };
        n = await new Promise((e, n) => {
          (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
            api: "mtop.taobao.picturecenter.console.file.query",
            v: "1.0",
            data: t,
            method: "GET",
            jsonp: true,
            callback: (t) => {
              if (t && t.state) {
                e(t);
              } else {
                n({
                  error: new Error("API响应失败: " + (t?.msg || "未知错误")),
                  response: t,
                });
              }
            },
          });
        });
        if (!n.data || !Array.isArray(n.data.fileModule)) {
          s++;
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            2000,
          );
          continue;
        }
        s = 0;
        const o = n.data.fileModule || [];
        if (o.length <= 0) {
          break;
        }
        i = i.concat(o);
        r++;
      } catch (o) {
        if (o.response && o.response.data && o.response.data.url) {
          await this.verifyPop(o.response.data.url);
          s = 0;
          continue;
        }
        s++;
        if (s >= a) {
          break;
        }
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          2000,
        );
        continue;
      }
    }
    return {
      data: n ? n.data : null,
      fileList: i,
    };
  }
  extractSkuImages(e) {
    const t = {};
    if (e.specList && Array.isArray(e.specList)) {
      const n = e.specList.find(
        (e) => e.values && e.values.some((e) => e.image),
      );
      if (n && n.values) {
        n.values.forEach((e) => {
          if (e.image) {
            t[e.name] = e.image;
          }
        });
      }
    }
    return t;
  }
  async verifyPop(e) {
    if (window.__kdds_verify_dialog_showing__) {
      return new Promise((e) => {
        const t = setInterval(() => {
          if (!window.__kdds_verify_dialog_showing__) {
            clearInterval(t);
            e();
          }
        }, 500);
        setTimeout(() => {
          clearInterval(t);
          e();
        }, 300000);
      });
    } else {
      window.__kdds_verify_dialog_showing__ = true;
      return new Promise((t) => {
        const n = document.createElement("div");
        n.id = "kdds-verify-overlay";
        n.style.cssText =
          "\n        position: fixed;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        background: rgba(0, 0, 0, 0.7);\n        z-index: 999999;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n      ";
        const r = document.createElement("div");
        r.style.cssText =
          "\n        background: white;\n        border-radius: 12px;\n        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);\n        width: 90%;\n        max-width: 900px;\n        height: 85%;\n        max-height: 700px;\n        display: flex;\n        flex-direction: column;\n        overflow: hidden;\n        animation: slideIn 0.3s ease-out;\n      ";
        const i = document.createElement("style");
        i.textContent =
          "\n        @keyframes slideIn {\n          from {\n            transform: translateY(-50px);\n            opacity: 0;\n          }\n          to {\n            transform: translateY(0);\n            opacity: 1;\n          }\n        }\n        \n        @keyframes pulse {\n          0%, 100% {\n            transform: scale(1);\n          }\n          50% {\n            transform: scale(1.05);\n          }\n        }\n      ";
        document.head.appendChild(i);
        const s = document.createElement("div");
        s.style.cssText =
          "\n        padding: 20px 25px;\n        border-bottom: 2px solid #e8e8e8;\n        display: flex;\n        justify-content: space-between;\n        align-items: center;\n        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n        color: white;\n      ";
        s.innerHTML =
          '\n        <div style="display: flex; align-items: center;">\n          <span style="font-size: 28px; margin-right: 12px;">🔐</span>\n          <div>\n            <h3 style="margin: 0; font-size: 18px; font-weight: 600;">需要完成滑块验证</h3>\n            <p style="margin: 5px 0 0 0; font-size: 13px; opacity: 0.9;">请在下方完成验证，然后点击"我已完成验证，继续执行"按钮</p>\n          </div>\n        </div>\n      ';
        const a = document.createElement("div");
        a.style.cssText =
          "\n        flex: 1;\n        padding: 15px;\n        overflow: hidden;\n        background: #f5f5f5;\n      ";
        const o = document.createElement("div");
        o.style.cssText =
          "\n        position: absolute;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n        text-align: center;\n        color: #666;\n      ";
        o.innerHTML =
          '\n        <div style="font-size: 48px; margin-bottom: 15px; animation: pulse 1.5s infinite;">🔄</div>\n        <div style="font-size: 16px;">加载验证页面中...</div>\n      ';
        a.appendChild(o);
        const l = document.createElement("iframe");
        l.src = e;
        l.style.cssText =
          "\n        width: 100%;\n        height: 100%;\n        border: none;\n        border-radius: 8px;\n        background: white;\n        display: none;\n      ";
        l.addEventListener("load", () => {
          o.style.display = "none";
          l.style.display = "block";
        });
        l.addEventListener("error", () => {
          o.innerHTML =
            '\n          <div style="color: #f56c6c; font-size: 20px; margin-bottom: 10px;">⚠️</div>\n          <div style="font-size: 16px; color: #f56c6c;">加载失败</div>\n          <div style="font-size: 13px; color: #999; margin-top: 10px;">请检查网络连接</div>\n        ';
        });
        a.appendChild(l);
        const c = document.createElement("div");
        c.style.cssText =
          "\n        padding: 20px 25px;\n        border-top: 2px solid #e8e8e8;\n        background: #fafafa;\n        display: flex;\n        justify-content: space-between;\n        align-items: center;\n      ";
        c.innerHTML =
          '\n        <div style="flex: 1; color: #666; font-size: 14px;">\n          <span style="font-size: 16px; margin-right: 8px;">💡</span>\n          <span>完成滑块验证后，请点击右侧按钮继续</span>\n        </div>\n        <button id="continueBtn" style="\n          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n          color: white;\n          border: none;\n          padding: 12px 30px;\n          border-radius: 6px;\n          cursor: pointer;\n          font-size: 16px;\n          font-weight: 600;\n          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);\n          transition: all 0.3s ease;\n        " \n        onmouseover="this.style.transform=\'translateY(-2px)\'; this.style.boxShadow=\'0 6px 16px rgba(102, 126, 234, 0.6)\';"\n        onmouseout="this.style.transform=\'translateY(0)\'; this.style.boxShadow=\'0 4px 12px rgba(102, 126, 234, 0.4)\';"\n        >✅ 我已完成验证，继续执行</button>\n      ';
        r.appendChild(s);
        r.appendChild(a);
        r.appendChild(c);
        n.appendChild(r);
        document.body.appendChild(n);
        const u = () => {
          try {
            document.body.removeChild(n);
          } catch (e) {}
          try {
            document.head.removeChild(i);
          } catch (e) {}
          window.__kdds_verify_dialog_showing__ = false;
          t();
        };
        const d = c.querySelector("#continueBtn");
        d.addEventListener("click", u);
      });
    }
  }
  async waitForWindowJson(e = 50, t = 300) {
    for (let n = 0; n < e; n++) {
      if (window.Json && typeof window.Json === "object") {
        return window.Json;
      }
      const e = await this.getWindowJsonData();
      if (e) {
        window.Json = e;
        return e;
      }
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        t,
      );
    }
    throw new Error("❌ 等待 window.Json 超时");
  }
  async getWindowJsonData() {
    try {
      const scripts = document.querySelectorAll("script");
      for (let script of scripts) {
        if (script.textContent && script.textContent.includes("window.Json")) {
          const match = script.textContent.match(
            /window\.Json\s*=\s*({[\s\S]*?});/,
          );
          if (match && match[1]) {
            try {
              return JSON.parse(match[1]);
            } catch (e) {
              return eval("(" + match[1] + ")");
            }
          }
        }
      }
    } catch (error) {}
    return null;
  }
  convertToDetailData(e, t) {
    fixSpecMappingIfNeeded(e);
    preprocessTitleFilter(e, t);
    preprocessSkuPrice(e, t);
    preprocessSkuFilter(e, t);
    sanitizeSkuTextFields(e);
    let n = 0;
    if (e?.price && e.price !== "") {
      n = parseFloat(e.price || 0);
    } else if (e.skuList && e.skuList.length > 0) {
      n = parseFloat(e.skuList[0].price || 0);
    }
    let r = {};
    if (e.parameters) {
      Object.assign(r, e.parameters);
    } else if (e.baseAttr) {
      Object.assign(r, e.baseAttr);
    }
    if (r.品牌 && !r.品名) {
      r.品名 = r.品牌;
    }
    if (r.框架 && !r.框架材质) {
      r.框架材质 = r.框架;
    }
    if (r.材质 && !r.接触面材质) {
      r.接触面材质 = r.材质;
    }
    if (r.主面料成分 && !r.面料) {
      r.面料 = r.主面料成分.replace("/", ",");
    }
    let i = [];
    if (e.description && e.description.text) {
      i.push(e.description.text);
    }
    let s = false;
    let a = "";
    let o = "";
    let l = [];
    e.mainMedia?.forEach((e) => {
      if (e.type === "video") {
        s = true;
        a = e.url;
        o = e.cover;
        l.push(e.url);
        l.push(e.cover);
      }
    });
    const c = t.image_space_id || "0";
    const u = t.image_space_full_name || "";
    const d = u ? u.split("/").filter(Boolean) : ["全部图片"];
    let p = {
      0: ["0"],
    };
    if (c && c !== "0") {
      p = {};
      p[c] = d;
    }
    const h = {
      today: "1",
      "24h": "2",
      "48h": "3",
      custom: "4",
    };
    const f = h[t.delivery_time] || "3";
    const m = parseInt(t.sku_image_mode || 1);
    const g = m !== 4;
    const y =
      t.stock_mode === 2
        ? t.stock_custom_value !== undefined && t.stock_custom_value !== ""
          ? String(parseInt(t.stock_custom_value, 10) || 0)
          : "0"
        : "";
    const _ = {
      title: e.title || "",
      productId: e.productId || "",
      goods_id: e.productId || "",
      goods_url: e.productUrl || "",
      platform: e.platform || "taobao",
      category: e.categoryName || "",
      categoryName: e.categoryName || "",
      category_id: e.categoryId,
      category_name: e.categoryName,
      move_platform_cateName: document.querySelector(".info-cate .path-name")
        ?.innerText,
      main_img: e.main_img || [],
      detail_img: t.detail_image_upload === false ? [] : e.detail_img || [],
      detail_text: i,
      sku_img: e.sku_img || {},
      sku_extra_img: {},
      shopName: e.shopName || "",
      base_attr: r,
      mainImage_radio: String(t.main_image_size_mode || 1),
      img_radio: this.toBool(t.main_image_encrypt),
      sku_sort: e.sku_sort || [],
      sku_price: e.sku_price || {},
      sku_subPrice: e.sku_subPrice || {},
      sku_radio: this.toBool(e.sku_radio),
      sku_stock: e.sku_stock || {},
      stock_mode: parseInt(String(t.stock_mode ?? 1), 10) || 1,
      specList: e.specList || [],
      skuList: e.skuList || [],
      price: n,
      priceTypes: parseInt(t.price_type || 1),
      num1: parseFloat(t.price_multiplier ?? 1),
      num2: parseFloat(t.price_addition ?? 0),
      digit: parseInt(t.price_decimal_mode ?? 2),
      location: e.shipFrom || "",
      batchMoving: false,
      releases_radio: t.listing_method === "online" ? "0" : "1",
      uploadMethod: t.listing_method === "online" ? "2" : "1",
      specifications_radio: t.spec_code_mode === 2 ? "1" : "0",
      sku_key: e.sku_key || {},
      moveDetails: [],
      custom: [],
      productCode_radio: String(t.product_code_mode || 1),
      freightTemplateId: String(t.freight_template_id || "0"),
      template: t.freight_template_name || "",
      selectTime: f,
      selectTimeDay: t.delivery_custom_day || "",
      inventory: y,
      deliveryTime: t.delivery_time || "",
      folderId: c,
      folderName: d,
      folderPath: u || "全部图片",
      imageStorage: c !== "0" ? c : "",
      imageDirPath: p,
      video: l || [],
      videoUrl: s ? a : "",
      video_url: s ? a : "",
      video_radio: this.toBool(t.main_image_video || true),
      skuUpload: g,
      sku_image_mode: m,
      sku_multi_discount: Number(t.sku_multi_discount ?? 9.9),
      isBatch: this.toBool(e.isBatch),
      batchTaskId: e.batchTaskId || "",
      productRowId: e.productRowId || 0,
      targetPlatform: e.targetPlatform || "",
    };
    _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.logSkuKeyDiag(
      "convertToDetailData-end",
      _,
    );
    return _;
  }
  toBool(e) {
    return e === true || e === "true";
  }
  _normSkuPathKeyForStock(e) {
    return String(e || "")
      .replace(/^;|;$/g, "")
      .split(";")
      .sort()
      .join(";");
  }
  _resolveSkuStockString(e, t) {
    try {
      const n = parseInt(String(e.stock_mode ?? 1), 10) || 1;
      if (n === 2) {
        const t = e.inventory;
        if (t === undefined || t === null || t === "") {
          return "0";
        } else {
          return String(t);
        }
      }
      const r =
        e.sku_stock && typeof e.sku_stock === "object" ? e.sku_stock : {};
      const i = (e) => this._normSkuPathKeyForStock(e);
      const s = {};
      for (const e of Object.keys(r)) {
        s[i(e)] = e;
      }
      const a = (e) => {
        if (Object.prototype.hasOwnProperty.call(r, e)) {
          return r[e];
        }
        const t = s[i(e)];
        if (t !== undefined) {
          return r[t];
        } else {
          return undefined;
        }
      };
      const o = a(t);
      const l = (e) => {
        if (e === undefined || e === null) {
          return null;
        }
        const t = String(e).trim();
        if (t === "") {
          return null;
        }
        const n = parseInt(t, 10);
        if (Number.isNaN(n)) {
          return null;
        } else {
          return n;
        }
      };
      if (o !== undefined && o !== null) {
        const e = typeof o === "object" ? o.stock : o;
        const t = l(e);
        if (t !== null) {
          return String(t);
        } else {
          return "500";
        }
      }
      const c = Array.isArray(e.skuList) ? e.skuList : [];
      let u = null;
      for (let e = 0; e < c.length; e++) {
        const n = c[e];
        if (n) {
          if (
            n.keyPath !== undefined &&
            n.keyPath !== null &&
            n.keyPath !== ""
          ) {
            if (String(n.keyPath) === String(t)) {
              u = n;
              break;
            }
            if (i(String(n.keyPath)) === i(String(t))) {
              u = n;
              break;
            }
          }
          if (
            n.skuId !== undefined &&
            n.skuId !== null &&
            String(n.skuId) === String(t)
          ) {
            u = n;
            break;
          }
        }
      }
      if (u) {
        const e = l(u.stock);
        if (e !== null) {
          return String(e);
        } else {
          return "500";
        }
      }
      return "0";
    } catch (n) {
      return "0";
    }
  }
  _sumResolvedSkuStocksForKeys(e, t) {
    const n = Array.isArray(t) ? t.filter(Boolean) : [];
    const r = parseInt(String(e.stock_mode ?? 1), 10) || 1;
    if (n.length === 0) {
      return 0;
    }
    if (r === 2) {
      const t = e.inventory;
      const r = parseInt(
        String(t !== undefined && t !== null && t !== "" ? t : "0"),
        10,
      );
      const i = Number.isNaN(r) ? 0 : r;
      return i * n.length;
    }
    let i = 0;
    for (let s = 0; s < n.length; s++) {
      const t = parseInt(this._resolveSkuStockString(e, n[s]), 10);
      i += Number.isNaN(t) ? 0 : t;
    }
    return i;
  }
  async uploadImages(e) {
    try {
      this._blockUserClick();
      let t;
      t = e.productId ? e.productId : Date.now();
      if (typeof t !== "string") {
        t = t.toString();
      }
      e.pic_id = t;
      let n =
        (e.main_img?.length || 0) +
        (e.detail_img?.length || 0) +
        Object.keys(e.sku_img || {}).length;
      let r = await this.getPictureFromSearch2(t, e);
      let i = r.fileList;
      i = this.deduplicatePicList(i.filter((e) => e?.name.startsWith(t)));
      e.pic_list = i;
      Object.keys(e.sku_img);
      e.await_upload_img_list = this.buildAwaitUploadList(e, i);
      if (e.await_upload_img_list.length === 0) {
        if (this.progressPopup) {
          this.progressPopup.addStep("主图上传", true);
          this.progressPopup.showCenterDialog(
            "淘宝搬家",
            `图片已全部上传 (${i.length}张)`,
          );
        }
        e = this.processUploadedImages(e, i);
        return e;
      }
      if (this.progressPopup) {
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          `正在上传图片 (${i.length}/${n}张)`,
        );
      }
      if (i.length < n) {
        let r = false;
        let s = null;
        let a = Date.now();
        let o = 0;
        let l = 0;
        const c = 1;
        const u = 60000;
        const d = async () => {
          try {
            const e = document.querySelector(
              'a.next-dialog-close[aria-label="关闭"]',
            );
            if (e) {
              e.click();
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                500,
              );
            }
            const t = document.querySelector("span.qn_iconfont.qn_close_blod");
            if (t) {
              t.click();
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                300,
              );
            }
          } catch (e) {}
        };
        const p = async () => {
          clearTimeout(s);
          window.removeEventListener("message", h);
          if (l < c) {
            l++;
            await d();
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              1000,
            );
            let n = await this.getPictureFromSearch2(t, e);
            let i = n.fileList;
            i = this.deduplicatePicList(i.filter((e) => e?.name.startsWith(t)));
            e.pic_list = i;
            e.await_upload_img_list = this.buildAwaitUploadList(e, i);
            if (e.await_upload_img_list.length === 0) {
              r = true;
              return;
            }
            window.__KDDS_TRANSFER_SENT__ = false;
            (
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
                [
                  'div[class^="detailEditor"] div[class^="buttonText"]',
                  'div[class^="add_item"]',
                ],
              )
            ).click();
            window.addEventListener("message", h);
          } else {
            await d();
            r = true;
          }
        };
        window.__KDDS_TRANSFER_SENT__ = false;
        (
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
            'span[title="宝贝详情"]',
          )
        ).scrollIntoView();
        (
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
            [
              'div[class^="detailEditor"] div[class^="buttonText"]',
              'div[class^="add_item"]',
            ],
          )
        ).click();
        const h = async (i) => {
          if (
            i.data.type &&
            i.data.type === "PLUG_UPLOAD_IMAGE" &&
            i.data.authKey &&
            i.data.authKey === "kdds"
          ) {
            if (i.data.status === "ready") {
              if (window.__KDDS_TRANSFER_SENT__) {
                return;
              }
              window.__KDDS_TRANSFER_SENT__ = true;
              document
                .querySelector('div[role="dialog"] div.media-img-plug iframe')
                .contentWindow.postMessage(
                  {
                    type: "PLUG_UPLOAD_IMAGE",
                    status: "transfer",
                    goodsDetail: e,
                    authKey: "kdds",
                  },
                  "*",
                );
              s = setTimeout(async () => {
                await p();
              }, u);
            }
            if (i.data.status === "success") {
              clearTimeout(s);
              r = true;
              window.__KDDS_TRANSFER_SENT__ = false;
              window.removeEventListener("message", h);
            }
            if (i.data.status === "verify_pop") {
              await this.verifyPop(i.data.url);
              let n = document
                .querySelector('div[role="dialog"] div.media-img-plug iframe')
                .getAttribute("src")
                .match(/handleId=(\d+)/)[1];
              window.postMessage(
                JSON.stringify({
                  type: "close",
                  handleId: n,
                  authKey: "kdds",
                }),
                "*",
              );
              let r = await this.getPictureFromSearch2(t, e);
              let s = r.fileList;
              s = picListHandle(t);
              e.pic_list = s;
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              window.__KDDS_TRANSFER_SENT__ = false;
              (
                await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElement(
                  [
                    'div[class^="detailEditor"] div[class^="buttonText"]',
                    'div[class^="add_item"]',
                  ],
                )
              ).click();
            }
            if (i.data.status === "progress") {
              a = Date.now();
              o = i.data.progress;
              clearTimeout(s);
              s = setTimeout(async () => {
                await p();
              }, u);
              if (this.progressPopup) {
                this.progressPopup.showCenterDialog(
                  "淘宝搬家",
                  `正在上传图片 (${i.data.progress}/${n}张)`,
                );
              }
            }
          }
        };
        window.addEventListener("message", h);
        while (!r) {
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
        }
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          1000,
        );
        let f = await this.getPictureFromSearch2(t, e);
        i = f.fileList;
        i = this.deduplicatePicList(i.filter((e) => e?.name.startsWith(t)));
        e.pic_list = i;
        e = this.processUploadedImages(e, i);
      }
      if (this.progressPopup) {
        this.progressPopup.addStep("主图上传", true);
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          `图片上传成功共 (${n}张)`,
        );
      }
      return e;
    } catch (t) {
      this.addErrorStep("搬家失败", "统一上传图片异常：" + t.message, true);
      this.submitErrorCollect(e, t, this.platform);
      await this.updateExecuteStatus("error");
      throw t;
    } finally {
      this._unblockUserClick();
    }
  }
  deduplicatePicList(e) {
    const t = {};
    for (const r of e) {
      if (r && r.name) {
        t[r.name] ||= r;
      }
    }
    const n = Object.values(t);
    return n;
  }
  buildAwaitUploadList(e, t) {
    const n = [];
    const r = e.pic_id;
    const i = this.deduplicatePicList(t);
    const s = i.map((e) => e.name.split(".")[0]);
    const a = (e) => {
      e = e.replace("_.webp", "").replace(".avif", "");
      if (e.startsWith("//")) {
        e = "https:" + e;
      } else if (e.startsWith("http:")) {
        e = e.replace("http:", "https:");
      } else if (!e.startsWith("https://")) {
        e = "https://" + e;
      }
      return e;
    };
    for (let l = 0; l < (e.main_img?.length || 0); l++) {
      const t = this.isImageUploaded(s, r, "main", l);
      if (!t) {
        let t = e.main_img[l];
        if (typeof t === "object" && t !== null) {
          if (!t.url) {
            continue;
          }
          t = t.url;
        }
        n.push({
          isBlob: false,
          url: a(t),
          name: `${r}_main_${l}.jpg`,
          type: "main",
        });
      }
    }
    for (let l = 0; l < (e.detail_img?.length || 0); l++) {
      const t = this.isImageUploaded(s, r, "detail", l);
      if (!t) {
        let t = e.detail_img[l];
        if (typeof t === "object" && t !== null) {
          if (!t.url) {
            continue;
          }
          t = t.url;
        }
        n.push({
          isBlob: false,
          url: a(t),
          name: `${r}_detail_${l}.jpg`,
          type: "detail",
        });
      }
    }
    const o = Object.keys(e.sku_img || {});
    for (let l = 0; l < o.length; l++) {
      const t = this.isImageUploaded(s, r, "sku", l);
      if (!t) {
        const t = o[l];
        let i = e.sku_img[t];
        if (typeof i === "object" && i !== null) {
          if (!i.url) {
            continue;
          }
          i = i.url;
        }
        n.push({
          isBlob: false,
          url: a(i),
          name: `${r}_sku_${l}.jpg`,
          type: "sku",
        });
      }
    }
    return n;
  }
  isImageUploaded(e, t, n, r) {
    const i = `${t}_${n}_${r}`;
    const s = e.some((e) => e === i);
    return s;
  }
  processUploadedImages(e, t) {
    const n = e.pic_id;
    const r = Object.keys(e.sku_img || {});
    const i = (e, t) => {
      const n = new RegExp(`_${t}_(\\d+)(?:_\\d+)?\\.`);
      const r = e.match(n);
      if (r && r[1]) {
        return parseInt(r[1], 10);
      }
      try {
        const n = e.split(".");
        if (n.length < 2) {
          throw new Error("文件名格式错误：缺少扩展名");
        }
        const r = n[0];
        const i = r.split("_");
        let s;
        if (t === "main" || t === "detail") {
          s = 2;
        } else {
          if (t !== "sku") {
            throw new Error(`未知的前缀类型: ${t}`);
          }
          s = 2;
        }
        if (i.length <= s) {
          throw new Error(`文件名分段不足：${i.length} <= ${s}`);
        }
        const a = i[s];
        const o = parseInt(a, 10);
        if (isNaN(o)) {
          throw new Error(`索引解析失败：${a} 不是有效数字`);
        }
        return o;
      } catch (i) {
        return 999;
      }
    };
    let s = t
      .filter((e) => e.name.startsWith(n + "_main_"))
      .sort((e, t) => {
        let n = i(e.name, "main");
        let r = i(t.name, "main");
        return n - r;
      })
      .map((e) => ({
        url: e.fullUrl,
      }));
    let a = t
      .filter((e) => e.name.startsWith(n + "_detail_"))
      .sort((e, t) => {
        let n = i(e.name, "detail");
        let r = i(t.name, "detail");
        return n - r;
      })
      .map((e) => ({
        fileId: e.pictureId,
        fileName: e.name,
        folderId: "0",
        pix: e.pixel,
        size: e.sizes + "",
        url: e.fullUrl,
      }));
    let o = {};
    t.filter((e) => e.name.startsWith(n + "_sku_")).forEach((t) => {
      let n = i(t.name, "sku");
      let s = r[n];
      if (s) {
        o[s] = t;
        if (e.sku_img && e.sku_img[s] && t.fullUrl) {
          e.sku_img[s] = t.fullUrl;
        }
      }
    });
    if (s.length > 0) {
      e.main_img = s;
    }
    if (a.length > 0) {
      e.detail_img = a;
    }
    if (Object.keys(o).length > 0) {
      e.sku_extra_img = o;
    }
    e.picture_capacity_flag = false;
    return e;
  }
  _getTbCatIdFromUrl() {
    try {
      const e = typeof location !== "undefined" ? location.href : "";
      const t = e.match(/[?&]catId=(\d+)(?:&|$|#)/);
      const n = t ? t[1] : null;
      return n;
    } catch (e) {
      return null;
    }
  }
  _skuGetTargetSalePropMeta(e) {
    const t = e.saleProp?.props?.pids || [];
    const n = e.saleProp?.props?.subItems || {};
    const r = t.map((e) => n[e]?.label || "").filter(Boolean);
    return {
      pids: t,
      subItems: n,
      labels: r,
    };
  }
  _skuIsSpecialTargetProp(e) {
    return !!e?.structItems && !!(e.structItems.length > 0);
  }
  _skuExpandSynonymNames(e, t) {
    const n = new Set();
    if (e) {
      n.add(e);
    }
    const r = TaobaoPublisher.skuSpecSynonymMap || {};
    const i = t ? r[t] : null;
    const s = (e) => {
      if (e) {
        if (Array.isArray(e)) {
          e.forEach((e) => n.add(e));
        } else {
          n.add(String(e));
        }
      }
    };
    if (i) {
      s(i[e]);
    }
    s(r.common?.[e]);
    return [...n];
  }
  _skuScoreSourceNameToLabel(e, t) {
    let n = 0;
    const r = String(t || "")
      .replace("分类", "")
      .replace("类型", "");
    if (e === t) {
      n += 100;
    } else if (e.includes(r) || r.includes(e)) {
      n += 80;
    } else if (
      (t.includes("颜色") && e.includes("颜色")) ||
      (t.includes("颜色") && e.includes("花型"))
    ) {
      n += 70;
    } else if (
      t.includes("套餐") &&
      (e.includes("款式") || e.includes("套餐") || e.includes("规格"))
    ) {
      n += 60;
    } else if (
      (t.includes("净含量") || t.includes("容量")) &&
      (e.includes("容量") || e.includes("净含量") || e.includes("规格"))
    ) {
      n += 70;
    } else if (
      (e === "规格" &&
        (t.includes("规格") || t.includes("型号") || t.includes("类型"))) ||
      (e === "包装" &&
        (t.includes("包装") || t.includes("款式") || t.includes("套餐")))
    ) {
      n += 92;
    }
    return n;
  }
  _skuIsSourceNameMatchedToTarget(e, t, n, r = {}) {
    const { singleDimStrict: i = false } = r;
    const {
      pids: s,
      subItems: a,
      labels: o,
    } = this._skuGetTargetSalePropMeta(n);
    if (!e || !o.length) {
      return {
        matched: false,
        pid: null,
        label: null,
        matchType: "none",
      };
    }
    if (["taobao", "tmall"].includes(t || "") && i) {
      for (const t of s) {
        const n = a[t]?.label || "";
        if (e === n) {
          return {
            matched: true,
            pid: t,
            label: n,
            matchType: "strict-equals",
          };
        }
      }
      return {
        matched: false,
        pid: null,
        label: null,
        matchType: "strict-equals-fail",
      };
    }
    const l = this._skuExpandSynonymNames(e, t);
    for (const u of s) {
      const e = a[u]?.label || "";
      if (l.some((t) => t === e)) {
        return {
          matched: true,
          pid: u,
          label: e,
          matchType: "synonym",
        };
      }
    }
    let c = {
      score: 0,
      pid: null,
      label: null,
    };
    for (const u of s) {
      const t = a[u]?.label || "";
      let n = this._skuScoreSourceNameToLabel(e, t);
      if (l.some((e) => e.includes(t) || t.includes(e))) {
        n += 95;
      }
      if (n > c.score) {
        c = {
          score: n,
          pid: u,
          label: t,
        };
      }
    }
    if (c.score > 0) {
      return {
        matched: true,
        pid: c.pid,
        label: c.label,
        matchType: "score",
      };
    } else {
      return {
        matched: false,
        pid: null,
        label: null,
        matchType: "none",
      };
    }
  }
  _skuShouldUseCustomSingleDim(e, t) {
    const n = e.sku_sort || [];
    if (n.length !== 1) {
      return false;
    }
    const r = e.platform || "";
    const i = n[0];
    const s = ["taobao", "tmall"].includes(r);
    const a = this._skuIsSourceNameMatchedToTarget(i, r, t, {
      singleDimStrict: s,
    });
    const o = !a.matched;
    return o;
  }
  _skuGuardDimensionOrAbort(e, t) {
    const n = (e.sku_sort || []).length;
    const r = (t.saleProp?.props?.pids || []).length;
    if (n > 0 && r > 0 && n > r) {
      const e = `采集商品规格维数（${n}）超过当前类目支持维数（${r}），无法搬家，请联系客服。`;
      this.showErrorMessage(e);
      throw new Error(e);
    }
  }
  _skuGetPinnedSpecNamesForReduction(e, t) {
    const { pids: n, subItems: r } = this._skuGetTargetSalePropMeta(t);
    const i = e.sku_sort || [];
    const s = n
      .map((e) => ({
        pid: e,
        subItem: r[e],
        label: r[e]?.label || "",
        required: r[e]?.required === true,
        isSpecial: this._skuIsSpecialTargetProp(r[e]),
      }))
      .filter((e) => e.required);
    if (!s.length) {
      return [];
    }
    const a = new Set();
    const o = [];
    for (const l of s) {
      const t = this._skuPickSourceForRequiredColumn(e, l, a, null, null);
      if (t == null) {
        const e = `必填规格【${l.label}】无法匹配采集规格，无法搬家，请联系客服。`;
        this.showErrorMessage(e);
        throw new Error(e);
      }
      a.add(t);
      o.push(i[t]);
    }
    return o;
  }
  _skuReduceDimensionsIfNeeded(e, t) {
    const n = e.sku_sort || [];
    const r = (t.saleProp?.props?.pids || []).length;
    if (!n.length || !r || n.length <= r) {
      return false;
    }
    const i = n.length;
    if (this.progressPopup) {
      this.progressPopup.showCenterDialog(
        "淘宝搬家",
        `sku规格类型正在降维（采集${i}个规格类型，当前类目最多支持${r}个）`,
      );
    }
    const s = this._skuGetPinnedSpecNamesForReduction(e, t);
    const a =
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.reduceSkuDimensionsIfNeeded(
        e,
        {
          targetDim: r,
          pinnedNames: s,
          keyFormat: "auto",
        },
      );
    if (!a.reduced) {
      return false;
    }
    try {
      localStorage.setItem("kdds_taobao_detailData", JSON.stringify(e));
    } catch (o) {}
    this.addSuccessStep("sku规格类型降维成功");
    return true;
  }
  _skuResolveFillStrategy(e) {
    const t = e?.uiType || "";
    if (t === "newMeasurement" && e?.structItems?.length) {
      return "measurement";
    } else if (t === "comboboxSaleProps" || t === "sequentialCombobox") {
      return "comboboxCustom";
    } else if (t === "newColorSelect") {
      return "colorCustom";
    } else if (t === "checkboxSaleProps") {
      return "checkbox";
    } else {
      return "customText";
    }
  }
  _skuAllocCustomValueId(e, t, n) {
    const r = `${t}_${n}`;
    e[r] ||= -parseInt(
      "1093" + (Math.floor(Math.random() * 90000) + 10000),
      10,
    );
    return e[r];
  }
  _skuShouldForceCustomValueId(e) {
    return (
      !!e &&
      !!e.isColumnPlanV5 &&
      ["comboboxCustom", "colorCustom", "customText"].includes(e.fillStrategy)
    );
  }
  _skuPickSourceForRequiredColumn(e, t, n, r, i) {
    const s = e.sku_sort || [];
    const a = e.platform || "";
    const o = [];
    for (let l = 0; l < s.length; l++) {
      if (n.has(l)) {
        continue;
      }
      const e = s[l];
      const c = r ? r(l) : [];
      const u = this._skuExpandSynonymNames(e, a);
      let d = 0;
      d = u.some((e) => e === t.label)
        ? 95
        : this._skuScoreSourceNameToLabel(e, t.label);
      let p = 0;
      if (t.isSpecial && i && c?.length) {
        const e = i(t.subItem, c);
        if (e.compatible && e.type === "measurement") {
          p = 50;
        }
      } else if (!t.isSpecial) {
        p = 10;
      }
      o.push({
        index: l,
        score: d + p,
        nameScore: d,
        valueScore: p,
        srcName: e,
      });
    }
    o.sort((e, t) => t.score - e.score);
    if (o.length && o[0].score > 0) {
      return o[0].index;
    }
    for (let l = 0; l < s.length; l++) {
      if (!n.has(l)) {
        return l;
      }
    }
    return null;
  }
  _skuPickOptionalColumnForSource(e, t, n, r) {
    const i = e.sku_sort || [];
    const s = e.platform || "";
    const a = i[t];
    const o = (n || []).filter((e) => e && !r.has(e.pid));
    if (!a || !o.length) {
      return null;
    }
    const l = this._skuExpandSynonymNames(a, s);
    let c = {
      score: 0,
      col: null,
    };
    for (const d of o) {
      let e = 0;
      if (l.some((e) => e === d.label)) {
        e = 95;
      } else {
        e = this._skuScoreSourceNameToLabel(a, d.label);
        if (l.some((e) => e.includes(d.label) || d.label.includes(e))) {
          e = Math.max(e, 95);
        }
      }
      if (e > c.score) {
        c = {
          score: e,
          col: d,
        };
      }
    }
    if (c.score > 0 && c.col) {
      return {
        col: c.col,
        matchType: "name",
      };
    }
    const u = o[0];
    return {
      col: u,
      matchType: "pids-order",
    };
  }
  _skuBuildColumnPlan(e, t, n = {}) {
    const { getSourceValues: r, checkValueCompatibility: i } = n;
    const { pids: s, subItems: a } = this._skuGetTargetSalePropMeta(t);
    const o = e.sku_sort || [];
    const l = o.length;
    const c = s.length;
    const u = {
      mode: "equal",
      n: l,
      m: c,
      filteredPids: [],
      activePids: [],
      mappings: [],
      requiredBindings: [],
    };
    if (!l || !c) {
      return u;
    }
    const d = s.map((e) => ({
      pid: e,
      subItem: a[e],
      label: a[e]?.label || "",
      required: a[e]?.required === true,
      isSpecial: this._skuIsSpecialTargetProp(a[e]),
      uiType: a[e]?.uiType || "",
    }));
    const p = new Set();
    const h = (e, t, n, r = {}) => {
      u.mappings.push({
        sourceIndex: t,
        sourceName: o[t],
        pid: e,
        subItem: n,
        tbLabel: n?.label || "",
        tbUiType: n?.uiType || "",
        fillStrategy: this._skuResolveFillStrategy(n),
        ...r,
      });
      p.add(t);
    };
    const f = d.some((e) => e.required);
    if (l === c) {
      if (e.sku_dim_reduced) {
        u.mode = "reduced_equal_by_name";
        u.activePids = [...s];
        for (const t of d) {
          const n = this._skuPickSourceForRequiredColumn(e, t, p, r, i);
          if (n == null) {
            let e = null;
            for (let t = 0; t < o.length; t++) {
              if (!p.has(t)) {
                e = t;
                break;
              }
            }
            if (e == null) {
              continue;
            }
            h(t.pid, e, t.subItem, {
              isReducedNameBinding: true,
              matchType: "order-fallback",
            });
          } else {
            h(t.pid, n, t.subItem, {
              isReducedNameBinding: true,
              matchType: "name",
            });
          }
        }
      } else {
        u.mode = "equal";
        u.activePids = [...s];
        for (let e = 0; e < l; e++) {
          h(s[e], e, a[s[e]]);
        }
      }
    } else if (l < c) {
      if (f) {
        u.mode = "surplus_with_required";
        for (const s of d) {
          if (!s.required) {
            continue;
          }
          const t = this._skuPickSourceForRequiredColumn(e, s, p, r, i);
          if (t == null) {
            const e = `必填规格【${s.label}】无法匹配采集规格，无法搬家，请联系客服。`;
            this.showErrorMessage(e);
            throw new Error(e);
          }
          h(s.pid, t, s.subItem, {
            isRequiredBinding: true,
          });
          u.requiredBindings.push({
            pid: s.pid,
            sourceIndex: t,
            label: s.label,
          });
        }
        const t = new Set(u.mappings.map((e) => e.pid));
        const n = s.filter((e) => !t.has(e));
        const a = d.filter((e) => n.includes(e.pid));
        const l = o.map((e, t) => t).filter((e) => !p.has(e));
        const c = new Set();
        for (const r of l) {
          const t = this._skuPickOptionalColumnForSource(e, r, a, c);
          if (t?.col) {
            c.add(t.col.pid);
            h(t.col.pid, r, t.col.subItem, {
              isOptionalBinding: true,
              optionalMatchType: t.matchType,
            });
          }
        }
        u.activePids = u.mappings.map((e) => e.pid);
        u.filteredPids = s.filter((e) => !u.activePids.includes(e));
      } else {
        u.mode = "surplus";
        let e = c - l;
        const t = new Set();
        for (const n of d) {
          if (e <= 0) {
            break;
          }
          if (!n.required && !t.has(n.pid)) {
            if (n.isSpecial) {
              t.add(n.pid);
              u.filteredPids.push(n.pid);
              e--;
            }
          }
        }
        for (const n of d) {
          if (e <= 0) {
            break;
          }
          if (!n.required && !t.has(n.pid)) {
            t.add(n.pid);
            u.filteredPids.push(n.pid);
            e--;
          }
        }
        u.activePids = s.filter((e) => !t.has(e));
        u.activePids.length;
        for (let n = 0; n < l && n < u.activePids.length; n++) {
          h(u.activePids[n], n, a[u.activePids[n]]);
        }
      }
    }
    return u;
  }
  _skuApplyColumnPlanToMapping(e, t, n, r = {}) {
    const {
      getSourceValues: i,
      checkValueCompatibility: s,
      parseMeasurementValue: a,
    } = r;
    const { pids: o } = this._skuGetTargetSalePropMeta(n);
    const l = {};
    const c = [];
    for (const u of e.mappings) {
      const t = i ? i(u.sourceIndex) : [];
      if (!t?.length) {
        continue;
      }
      const n = s
        ? s(u.subItem, t)
        : {
            compatible: true,
            type: "other",
          };
      const r = this._skuIsSpecialTargetProp(u.subItem);
      if (
        r &&
        (e.mode === "equal" ||
          e.mode === "reduced_equal_by_name" ||
          u.isRequiredBinding)
      ) {
        const n = !!a && t.some((e) => a(e, u.subItem.structItems));
        if (!n) {
          const t =
            e.mode === "equal" || e.mode === "reduced_equal_by_name"
              ? `规格【${u.tbLabel}】无法解析采集值（数字+单位），无法搬家，请联系客服。`
              : `必填规格【${u.tbLabel}】无法解析采集值，无法搬家，请联系客服。`;
          this.showErrorMessage(t);
          throw new Error(t);
        }
      }
      l[u.pid] = {
        sourceAttrName: u.sourceName,
        sourceAttrIndex: u.sourceIndex,
        tbLabel: u.tbLabel,
        tbUiType: u.tbUiType,
        tbDataSource: u.subItem?.dataSource || [],
        tbShowUploadImage: u.subItem?.showUploadImage || false,
        tbStructItems: u.subItem?.structItems || [],
        compatibility: n,
        isColumnPlanV5: true,
        fillStrategy: u.fillStrategy,
        isRequiredBinding: !!u.isRequiredBinding,
      };
    }
    c.push(
      ...e.mappings
        .filter((e) => l[e.pid])
        .sort((e, t) => o.indexOf(e.pid) - o.indexOf(t.pid))
        .map((e) => e.pid),
    );
    return {
      _skuAttrMapping: l,
      _matchedPids: c,
    };
  }
  _skuApplyPhase2FallbackMapping({
    detailData: e,
    pids: t,
    subItems: n,
    skuSort: r,
    getSourceValues: i,
    checkValueCompatibility: s,
    _skuAttrMapping: a,
    _matchedPids: o,
    usedPids: l,
  }) {
    if (!r?.length || !t?.length) {
      return;
    }
    const c = new Set(
      Object.values(a || {})
        .map((e) => e.sourceAttrIndex)
        .filter((e) => e != null),
    );
    for (let u = 0; u < r.length; u++) {
      if (c.has(u)) {
        continue;
      }
      const e = r[u];
      const d = i(u);
      if (!d?.length) {
        continue;
      }
      const p = [];
      for (const r of t) {
        if (l.has(r)) {
          continue;
        }
        const e = n[r];
        if (!e) {
          continue;
        }
        const t = this._skuIsSpecialTargetProp(e);
        if (t) {
          const t = s(e, d);
          if (t.compatible && t.type === "measurement") {
            p.push({
              pid: r,
              subItem: e,
              prefer: 1,
            });
          }
        } else {
          p.push({
            pid: r,
            subItem: e,
            prefer: 0,
          });
        }
      }
      p.sort((e, t) => e.prefer - t.prefer);
      const h = p[0];
      if (!h) {
        continue;
      }
      const { pid: f, subItem: m } = h;
      const g = s(m, d);
      a[f] = {
        sourceAttrName: e,
        sourceAttrIndex: u,
        tbLabel: m.label || "",
        tbUiType: m.uiType || "",
        tbDataSource: m.dataSource || [],
        tbShowUploadImage: m.showUploadImage || false,
        tbStructItems: m.structItems || [],
        compatibility: g,
        isPhase2Fallback: true,
      };
      l.add(f);
      o.push(f);
      c.add(u);
    }
  }
  _skuInitSalePropPids(e) {
    let t = e.saleProp?.props?.pids;
    if (!t || !Array.isArray(t) || t.length === 0) {
      t = [];
      for (const n in e) {
        if (n.startsWith("p-") && e[n]?.props?.name?.startsWith("p-")) {
          t.push(e[n].props.name);
        }
      }
      if (t.length > 0) {
        e.saleProp.props ||= {};
        e.saleProp.props.pids = t;
        e.saleProp.props.subItems ||= {};
        for (const n of t) {
          if (e[n]) {
            e.saleProp.props.subItems[n] = e[n].props;
          }
        }
      }
    }
  }
  _skuApplyCategoryAndPlatformSpecialCases(e, t, n) {
    const r = this._getTbCatIdFromUrl();
    const i = ["125336014", "127864005", "125192003"];
    if (i.includes(r) && (e.sku_sort?.length || 0) >= 2) {
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.joinSkuDimensionsToSingle(
        e,
        {
          restore_sku: false,
          target_sku_sort: ["颜色分类"],
          minSourceDim: 2,
        },
      );
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.logSkuKeyDiag(
        "after-join-category",
        e,
      );
    }
    if (r == "50002794") {
      let t = _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__
        .objToList(e.sku_key)[0]
        .key.matchAll(/([-\d]+):([-\d]+)/g)
        .toArray();
      if (t.length == 2) {
        let n = t[1][1];
        let r = {};
        let i = {};
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__
          .objToList(e.sku_price)
          .forEach((e) => (i[e.key.replace(n, "5573946")] = e.value));
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__
          .objToList(e.sku_key)
          .forEach((e) => (r[e.key.replace(n, "5573946")] = e.value));
        e.sku_key = r;
        e.sku_price = i;
      }
    }
    if (e.platform == "douyin" && r == "50012888") {
      for (let o in e.sku_key) {
        e.sku_key[o] = e.sku_key[o];
      }
    }
    if (e.platform == "pinduoduo" && r == "290902") {
      let t = {};
      let n = {};
      let r = [];
      let s = {};
      let a = function () {
        return -parseInt("1093" + (Math.floor(Math.random() * 90000) + 10000));
      };
      let o = 0;
      let l = function () {
        return --o;
      };
      for (let c of Object.keys(e.sku_key)) {
        let o;
        let u = e.sku_key[c];
        let d = s[u[0]] ? s[u[0]] : (s[u[0]] = a());
        let p = s[u[1]] ? s[u[1]] : (s[u[1]] = l());
        o = `1627207:${d};-1:${p};`;
        r.push(o);
        t[o] = u;
        n[o] = e.sku_price[c];
      }
      e.sku_key_list = r;
      e.sku_key = t;
      e.sku_price = n;
    }
    if (
      e.platform == "pinduoduo" &&
      r == "50012869" &&
      e.sku_sort.length == 2
    ) {
      let t = {};
      let n = {};
      let r = [];
      let i = ["1627207"];
      let s = Object.values(e.sku_key)[0];
      if (["带灯", "不带灯"].includes(s[1])) {
        i.push("7945789");
      } else if (["单支装", "对装"].includes(s[1])) {
        i.push("6939376");
      }
      let a = {};
      let o = function () {
        return -parseInt("1093" + (Math.floor(Math.random() * 90000) + 10000));
      };
      for (let l of Object.keys(e.sku_key)) {
        let s;
        let c = e.sku_key[l];
        let u = a[c[0]] ? a[c[0]] : (a[c[0]] = o());
        let d = a[c[1]] ? a[c[1]] : (a[c[1]] = o());
        s = `${i[0]}:${u};${i[1]}:${d};`;
        r.push(s);
        t[s] = c;
        n[s] = e.sku_price[l];
      }
      e.sku_key_list = r;
      e.sku_key = t;
      e.sku_price = n;
    }
    if (
      e.sku_sort.length > n.saleProp.props?.pids.length &&
      n.customSaleProp &&
      ["217313"].includes(r)
    ) {
      let t = {};
      let r = {};
      let i = n.saleProp.props.pids.map((e) => e.replace("p-", ""));
      let s = Array.from(
        {
          length: e.sku_sort.length - n.saleProp.props.pids.length,
        },
        (e, t) => -t - 1 + "",
      );
      let a = {};
      let o = function () {
        return -parseInt("1093" + (Math.floor(Math.random() * 90000) + 10000));
      };
      let l = 0;
      let c = function () {
        return --l;
      };
      for (let n of Object.keys(e.sku_key)) {
        let l = "";
        let u = e.sku_key[n];
        let d = 0;
        for (let e of i) {
          let t = a[u[d]] ? a[u[d]] : (a[u[d]] = o());
          l += `${e}:${t};`;
          d++;
        }
        for (let e of s) {
          let t = a[u[d]] ? a[u[d]] : (a[u[d]] = c());
          l += `${e}:${t};`;
          d++;
        }
        t[l] = u;
        r[l] = e.sku_price[n];
      }
      e.sku_key = t;
      e.sku_price = r;
      delete e.platform;
    }
    if (r == "50009211") {
      for (let o in e.sku_key) {
        let t = e.sku_key[o].map((e) => e.replace("毫安", "mAh"));
        e.sku_key[o] = t;
      }
    }
    if (
      r == "50015471" &&
      ["taobao", "tmall"].includes(e.platform) &&
      e.sku_sort.length == 2
    ) {
      let t = {};
      let n = {};
      for (let r in e.sku_key) {
        let i = r.replace(/^\d+:/, "228740749:");
        t[i] = e.sku_key[r];
        n[i] = e.sku_price[r];
      }
      e.sku_key = t;
      e.sku_price = n;
    }
    if (e.platform == "pinduoduo" && r == "124852006") {
      n.title.props.value = t.title;
      let r = {};
      let i = {};
      let s = ["10004", "1627207", "20879", "12304035", "5919063"];
      let a = {};
      let o = function () {
        return -parseInt("1093" + (Math.floor(Math.random() * 90000) + 10000));
      };
      for (let t of Object.keys(e.sku_key)) {
        let n = "";
        let l = e.sku_key[t];
        let c =
          _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.matchOne(
            l[1],
            /([\d\.]+)/,
            "9",
          ) + "成新";
        let u = [l[0], l[3], c, l[2], "官方标配"];
        let d = [];
        for (let e of u) {
          let t = a[e] ? a[e] : (a[e] = o());
          d.push(t);
        }
        for (let e = 0; e < s.length; e++) {
          n += `${s[e]}:${d[e]};`;
        }
        r[n] = u;
        i[n] = e.sku_price[t];
      }
      e.sku_key = r;
      e.sku_price = i;
      delete e.platform;
    }
    if (
      ["50024678", "201542703"].includes(r) &&
      !["taobao", "tmall"].includes(e.platform)
    ) {
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.mergeSkuKey(
        e,
      );
    }
    if (
      ["122658003"].includes(r) &&
      e.platform === "pinduoduo" &&
      e.sku_sort.length == 3 &&
      e.sku_sort[0].includes("颜色")
    ) {
      let t = {};
      for (let n of Object.keys(e.sku_key)) {
        let r = e.sku_key[n];
        let i = [r[1], r[2], r[0]];
        t[n] = i;
      }
      e.sku_key = t;
      e.sku_sort = [e.sku_sort[1], e.sku_sort[2], e.sku_sort[0]];
    }
    if (
      e.platform === "tmall" &&
      e.sku_sort.length == 3 &&
      JSON.stringify(n.saleProp.props.pids) == '["p-1627207","p-20509"]'
    ) {
      const t = /([-\d]+):([-\d]+)/g;
      let n = Object.keys(e.sku_key)[0];
      let [r, i] = [...(n + "").matchAll(t)].reduce(
        ([e, t], [n, r, i]) => [
          [...e, r],
          [...t, i],
        ],
        [[], []],
      );
      let s = r.findIndex((e) => e == "1627207");
      let a = r.findIndex((e) => e == "20509");
      if (s !== -1 && a !== -1) {
        let n = {};
        let r = {};
        let i = {};
        let o = [];
        for (let l of e.sku_key_list || Object.keys(e.sku_key)) {
          let [c, u] = [...(l + "").matchAll(t)].reduce(
            ([e, t], [n, r, i]) => [
              [...e, r],
              [...t, i],
            ],
            [[], []],
          );
          let d = e.sku_key[l];
          let p = `${c[s]}:${u[s]};${c[a]}:${u[a]};`;
          let h = [d[s], d[a]];
          o.push(p);
          n[p] = h;
          r[p] = e.sku_price[l];
          if (e.sku_subPrice && e.sku_subPrice[l]) {
            i[p] = e.sku_subPrice[l];
          }
        }
        e.sku_key = n;
        e.sku_price = r;
        e.sku_subPrice = i;
        e.sku_key_list = o;
        e.sku_sort = [e.sku_sort[s], e.sku_sort[a]];
      }
    }
    if (
      !e.platform &&
      r == "124852006" &&
      !Object.keys(e.sku_key)[0].includes("5919063")
    ) {
      let t = {};
      let n = {};
      for (let r of Object.keys(e.sku_key)) {
        let i = r + ";5919063:6536025";
        let s = [...e.sku_key[r], "官方标配"];
        t[i] = s;
        n[i] = e.sku_price[r];
      }
      e.sku_key = t;
      e.sku_price = n;
    }
    let s;
    let a = {};
    if (
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
        n,
        "saleProp.props.subItems.p-20549",
      ) &&
      Object.values(e.sku_key)[0].length == 2 &&
      !_goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
        n,
        "saleProp.props.subItems.p-20549.totalTextLengthLimitTip",
        null,
      )
    ) {
      let t;
      let n = e.platform && e.platform != "tmall" ? 0 : 1;
      if (Object.values(e.sku_key)[0][n].includes("码")) {
        s = "child";
        t = /([0-9\.]+)(?:\s*尺)?码/;
      } else {
        s = "adult";
        t = /([0-9\.]+)/;
      }
      for (let r in e.sku_key) {
        let i = e.sku_key[r][n].match(t);
        if (!i) {
          continue;
        }
        let s = i[0];
        let o = e.sku_key[r][n].split(s)[1];
        a[s] =
          _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.matchOne(
            o,
            /^\((.*)\)$/,
            o,
          );
        e.sku_key[r][n] = s;
      }
    }
    return {
      shose_type: s,
      shose_remark: a,
    };
  }
  _skuFillWhenHasSkuComponent(e, t, n, r, i) {
    const s = this._getTbCatIdFromUrl();
    let a = i.shose_type;
    let o = i.shose_remark || {};
    function l() {
      const e =
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
          n,
          "saleProp.props.pids.length",
          0,
        ) || 0;
      const t = Object.keys(n.saleProp?.props?.subItems || {}).length;
      return Math.max(e, t);
    }
    function c() {
      if (e.sku_dim_reduced) {
        return false;
      }
      if (!e.platform || e.platform == "tmall") {
        return false;
      }
      let r = e.sku_sort?.length;
      if (!r || r == 1) {
        return false;
      }
      const i = l();
      if (i > 0 && r > i) {
        return false;
      }
      if (e.platform === "taobao" && r >= 2) {
        const t = Object.keys(e.sku_key || {})[0];
        if (t && typeof t === "string") {
          const e = [...t.matchAll(/([-\d]+):([-\d]+)/g)].length;
          if (e >= r && i >= r) {
            return false;
          }
        }
      }
      const s =
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
          n,
          "saleProp.props.pids.length",
          null,
        );
      return s === 0 && i === 0;
    }
    if (c()) {
      const t = l();
      let r = t > 0 ? t : Object.keys(n.saleProp.props.subItems).length || 1;
      const i =
        e.platform === "pinduoduo" || e.platform === "taobao"
          ? {
              restore_sku: false,
            }
          : {};
      if (e.correct_sku_key) {
        e.sku_key = e.correct_sku_key;
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.mergeSkuKey(
          e,
          r,
          {
            restore_sku: false,
          },
        );
      } else {
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.mergeSkuKey(
          e,
          r,
          i,
        );
      }
      let s = {};
      Object.entries(e.sku_img).forEach(([e, t]) => {
        s[t] = s[t] ? s[t].concat(e) : [e];
      });
      let a = {};
      for (let n in e.sku_extra_img) {
        let t = e.sku_extra_img[n];
        let r = s[t.fullUrl];
        if (r && Array.isArray(r)) {
          for (let e of r) {
            a[e] = t;
          }
        }
      }
      e.sku_extra_img = a;
    }
    t.quantity = 0;
    const u = /([-\d]+):([-\d]+)/g;
    let d = {};
    let p = {};
    let h = {};
    let f = {};
    let m = 0;
    let g = 0;
    let y = [];
    const _ =
      e.sku_dim_joined === true && ["taobao", "tmall"].includes(e.platform);
    const w = Object.keys(e.sku_price)[0] || "";
    const b = w.includes(":") && w.includes(";");
    if (
      !_ &&
      ["taobao", "tmall"].includes(e.platform) &&
      !e.sku_price.default &&
      b
    ) {
      let t = [...(w + "").matchAll(u)];
      if (t.length > 0) {
        let [r, i] = t.reduce(
          ([e, t], [n, r, i]) => [
            [...e, r],
            [...t, i],
          ],
          [[], []],
        );
        let s = n.sku.props.dataSource.map((e) => e.name.replace("p-", ""));
        if (!n.customSaleProp && r[0].length < 3);
        else if (
          r[0].length > 1 &&
          _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
            n,
            "customSaleProp.props.value.0.text",
            null,
          ) == "商品规格"
        ) {
          if (r.length == s.length) {
            let t = r.findIndex((e) => !s.includes(e));
            let n = r.findIndex((e) => e == "1627207");
            if (t > -1 && n > -1) {
              _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.mergeSkuKey(
                e,
                r.length - 1,
                {
                  sort_type: "specified",
                  specified: [
                    [n, t],
                    Array.from(
                      {
                        length: r.length,
                      },
                      (e, t) => t,
                    ).filter((e) => e != n && e != t),
                  ],
                  target_sku_sort: e.sku_sort.filter((e, n) => n != t),
                },
              );
              let i = {};
              let s = {};
              let a = [];
              const o = e.sku_key_list || Object.keys(e.sku_key || {});
              for (let n of o) {
                let r = n
                  .split(";")
                  .filter((e, n) => n != t)
                  .join(";");
                i[r] = e.sku_key[n];
                s[r] = e.sku_price[n];
                a.push(r);
              }
              e.sku_key = i;
              e.sku_price = s;
              e.sku_key_list = a;
            }
          }
        } else {
          r.forEach((t, n) => {
            if (!s.includes(t)) {
              g++;
              e.custom.push(e.sku_sort[n]);
              y.push(n);
            }
          });
        }
      }
    } else if (!_ && b && (!e.platform || e.platform == "tmall")) {
      try {
        let t = [...(w + "").matchAll(u)];
        if (t.length > 0) {
          let [r, i] = t.reduce(
            ([e, t], [n, r, i]) => [
              [...e, r],
              [...t, i],
            ],
            [[], []],
          );
          let s = n.sku.props.dataSource.map((e) => e.name.replace("p-", ""));
          r.forEach((t, n) => {
            if (!s.includes(t)) {
              g++;
              e.custom.push(e.sku_sort[n]);
              y.push(n);
            }
          });
        }
      } catch (M) {}
    }
    if (n.saleProp.props.value === undefined) {
      n.saleProp.props.value = {};
    }
    e.sku_sort ||= [];
    let v = "";
    if (e.productCode_radio == "2") {
      v = e.goods_id;
    } else if (e.productCode_radio == "3") {
      v = e.base_attr.货号 || "";
    }
    t.outerId = v;
    n.outerId.props.value = v;
    (function () {
      try {
        const t = n.saleProp?.props?.pids || [];
        const r = n.saleProp?.props?.subItems || {};
        const i = e.sku_sort || [];
        if (t.length !== 2 || i.length !== 2) {
          return;
        }
        const s = r[t[0]]?.label || "";
        const a = r[t[1]]?.label || "";
        const o = (e, t) => !!e && !!t && (e.includes(t) || t.includes(e));
        const l = o(s, i[0]);
        const c = o(s, i[1]);
        const u = o(a, i[0]);
        const d = o(a, i[1]);
        if (l || c || u || d) {
          return;
        }
        const p = r[t[0]]?.structItems?.length > 0;
        const h = r[t[1]]?.structItems?.length > 0;
        if (!p && !h) {
          return;
        }
        if (p && h) {
          return;
        }
        const f = p ? t[0] : t[1];
        if (p) {
          t[1];
        } else {
          t[0];
        }
        const m = p ? s : a;
        const g = p ? a : s;
        const y = r[f].structItems;
        let _ = e.base_attr?.[m];
        if (!_) {
          for (const n of Object.keys(e.base_attr || {})) {
            if (n.includes(m) || m.includes(n)) {
              _ = e.base_attr[n];
              break;
            }
          }
        }
        if (!_) {
          return;
        }
        let w = "";
        let b = "";
        let v = null;
        const k = y.find((e) => e.uiType === "select" && e.dataSource);
        const S = y.find((e) => e.uiType === "number" || e.uiType === "input");
        if (k && k.dataSource) {
          k.dataSource.map((e) => e.text.toLowerCase());
          const e = _.toLowerCase();
          for (const t of k.dataSource) {
            if (e.includes(t.text.toLowerCase())) {
              b = t.text;
              v = t.value;
              const n = e.indexOf(t.text.toLowerCase());
              w = _.slice(0, n).trim();
              break;
            }
          }
          if (!w) {
            const e = _.match(/[\d.]+/);
            if (e) {
              w = e[0];
              b = k.dataSource[0].text;
              v = k.dataSource[0].value;
            }
          }
        }
        if (!w) {
          return;
        }
        const x = {};
        if (S) {
          x[S.name] = w;
        }
        if (k) {
          x[k.name] = {
            text: b,
            value: v,
          };
        }
        const C = {};
        const E = {};
        const I = {};
        const T = {};
        let A = 0;
        const P = w + b;
        for (const n of Object.keys(e.sku_key || {})) {
          const t = e.sku_key[n];
          if (!t || t.length !== 2) {
            continue;
          }
          const r = t.join("-");
          const i = String(Date.now() + A++);
          C[i] = p ? [P, r] : [r, P];
          if (e.sku_price?.[n]) {
            E[i] = e.sku_price[n];
          }
          for (const n of t) {
            if (e.sku_img?.[n]) {
              I[r] = e.sku_img[n];
              break;
            }
          }
          for (const n of t) {
            if (e.sku_extra_img?.[n]) {
              T[r] = e.sku_extra_img[n];
              break;
            }
          }
        }
        e.sku_sort = p ? [m, g] : [g, m];
        e.sku_key = C;
        e.sku_price = E;
        e.sku_key_list = Object.keys(C);
        if (Object.keys(I).length > 0) {
          e.sku_img = I;
        }
        if (Object.keys(T).length > 0) {
          e.sku_extra_img = T;
        }
        e._skuMismatchHandled = true;
        e._structItemsConfig = {
          pid: f,
          label: m,
          value: w + b,
          structItems: x,
        };
        e.platform ||= "sku_mismatch_handled";
      } catch (M) {}
    })();
    if (e.sku_dim_joined && Array.isArray(e.skuList) && e.skuList.length > 0) {
      const t = e.skuList.length;
      const n = Object.keys(e.sku_key || {}).length;
      const r = Object.keys(e.sku_price || {}).filter(
        (e) => e !== "default",
      ).length;
      if (n < t) {
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.rebuildSkuKeyFromSkuListAfterJoin(
          e,
          e.sku_sort?.[0] || "颜色分类",
        );
      }
      if (r < t) {
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.rebuildSkuPriceFromFullKeysAfterJoin(
          e,
        );
      }
      if (n < t || r < t) {
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.logSkuKeyDiag(
          "fill-entry-after-rebuild",
          e,
        );
      }
    }
    let k =
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getOrderedSkuRowKeys(
        e,
      );
    _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.logSkuKeyDiag(
      "fill-entry",
      e,
      {
        sku_key_list_len: k.length,
      },
    );
    const S = (e) => e.replace(/^;|;$/g, "").split(";").sort().join(";");
    const x = {};
    for (const L of Object.keys(e.sku_price || {})) {
      x[S(L)] = L;
    }
    const C = (t) => {
      if (e.sku_price[t]) {
        return e.sku_price[t];
      }
      const n = x[S(t)];
      if (n) {
        return e.sku_price[n];
      } else {
        return undefined;
      }
    };
    const E = (t) => {
      const n = parseInt(String(e.stock_mode ?? 1), 10) || 1;
      let r = this._resolveSkuStockString(e, t);
      if (n !== 2 && C(t)?.soldOut) {
        r = "0";
      }
      return r;
    };
    let I = false;
    if (e.sku_sort.length === 1) {
      I = this._skuShouldUseCustomSingleDim(e, n);
      if (I && !n.customSaleProp) {
        const e = "当前类目不支持自定义填写规格，无法完成搬家，请联系客服。";
        this.showErrorMessage(e);
        throw new Error(e);
      }
    } else {
      e.sku_sort.length;
    }
    if (e.sku_price.default || n.sku === undefined) {
      const r = parseInt(String(e.stock_mode ?? 1), 10) || 1;
      if (r === 2) {
        t.quantity = parseInt(
          String(
            e.inventory !== undefined &&
              e.inventory !== null &&
              e.inventory !== ""
              ? e.inventory
              : "0",
          ),
          10,
        );
        if (Number.isNaN(t.quantity)) {
          t.quantity = 0;
        }
      } else {
        const n = e.sku_price.default
          ? "default"
          : Object.keys(e.sku_key || {})[0];
        let r = n !== undefined ? parseInt(E(n), 10) : NaN;
        if (Number.isNaN(r)) {
          r = 500;
        }
        t.quantity = r;
      }
      n.quantity.props.value = t.quantity;
      t.price = e.sku_price.default
        ? e.sku_price.default.price
        : Object.values(e.sku_price)[0].price;
    } else if (
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
        n,
        "saleProp.props.uiType",
        null,
      ) == "skuSpeSplit" &&
      e.sku_sort.length == 1 &&
      I
    ) {
      t.sku = [];
      t.customSaleProp = [
        {
          name: "custom_-1",
          value: "custom_-1",
          text: "商品规格",
          uiType: "skuUniqueTitle",
          showUploadImage: true,
          maxPropItems: 1,
          maxValueItems: 600,
          maxValueLength: 128,
          uploadConfig: {
            mediaLocalUpload: false,
            mediaType: "newSucaiSelector",
            maxUpload: "20MB",
            picMaxSize: "20MB",
          },
          items: [],
          itemMessage: {},
        },
      ];
      let r = new Set();
      for (let n of k) {
        let i;
        do {
          i = -Math.floor(Math.random() * 900000000 + 100000000);
        } while (r.has(i));
        r.add(i);
        let s = e.sku_key[n][0];
        let a = "custom_-1";
        let o = {
          cspuId: null,
          action: {
            selected: true,
          },
          skuId: null,
          skuStatus: 1,
          skuStock: 0,
          skuMaterialParamControl: null,
          disabled: null,
          props: [],
          errorInfo: {},
          suggestionInfo: {},
          readonlyFields: [],
          _originalIndex: t.sku.length,
        };
        let l = C(n)?.price;
        if (l) {
          o.skuPrice = l;
          o.skuStock = E(n);
          if (parseInt(String(e.stock_mode ?? 1), 10) !== 2 && C(n)?.soldOut) {
            o.skuStatus = 0;
          }
        } else {
          o.skuPrice = "9999";
          o.skuStock = "0";
          o.skuStatus = 0;
        }
        let c = {
          name: a,
          value: i,
          text: s,
        };
        let u = {
          text: s,
          value: i,
        };
        if (e.sku_extra_img && s in e.sku_extra_img) {
          let t = e.sku_extra_img[s];
          c.img = t.fullUrl;
          c.pix = t.pixel || "800x800";
          u.img = t.fullUrl;
          u.pix = t.pixel || "800x800";
        } else if (e.sku_img && s in e.sku_img) {
          c.img = e.sku_img[s];
          c.pix = "800x800";
          u.img = e.sku_img[s];
          u.pix = "800x800";
        }
        o.props.push(c);
        o.salePropKey = `${a}-${i}`;
        t.sku.push(o);
        t.customSaleProp[0].items.push(u);
      }
      f = t.customSaleProp;
      n.customSaleProp.props.value = t.customSaleProp;
      try {
        const r = (k && k.length > 0 ? k : Object.keys(e.sku_key || {})).filter(
          Boolean,
        );
        const i =
          r.length > 0 &&
          r.every((e) => {
            const t = String(e).split(";")[0].trim();
            return t.startsWith("-1:");
          });
        if (i) {
          const e = n.saleProp?.props?.value;
          const r = (n.saleProp?.props?.pids || []).slice();
          if (e && r.length) {
            for (const t of r) {
              const n = e[t];
              if (n !== undefined && n !== null) {
                if (Array.isArray(n)) {
                  e[t] = [];
                } else if (typeof n === "object" && Array.isArray(n.value)) {
                  e[t] = {
                    ...n,
                    value: [],
                  };
                } else if (typeof n === "object") {
                  e[t] = [];
                }
              }
            }
          }
          if (t.saleProp && t.saleProp !== e && r.length) {
            for (const n of r) {
              const e = t.saleProp[n];
              if (e !== undefined && e !== null) {
                if (Array.isArray(e)) {
                  t.saleProp[n] = [];
                } else if (typeof e === "object" && Array.isArray(e.value)) {
                  t.saleProp[n] = {
                    ...e,
                    value: [],
                  };
                } else if (typeof e === "object") {
                  t.saleProp[n] = [];
                }
              }
            }
          }
        } else {
        }
      } catch (M) {}
      {
        let e = 0;
        for (const t of k) {
          e += parseInt(E(t), 10) || 0;
        }
        t.quantity = e;
        n.quantity.props.value = e;
      }
    } else if (
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
        n,
        "saleProp.props.pids.length",
        null,
      ) === 0
    ) {
      let r = {};
      t.sku = [];
      for (let n in e.sku_key) {
        let i = {
          cspuId: null,
          action: {
            selected: true,
          },
          skuId: 0,
          skuStatus: 1,
          skuQuality: {
            value: "mainSku",
            text: "单品",
            prefilled: true,
            prefilledText: {
              bottom: "<span+style='color:#ff6600'>请确认分类</span>",
            },
          },
          skuUniqueName: "",
          skuMaterialParamControl: null,
          skuCustomize: {
            text: "否",
            value: 0,
          },
          disabled: null,
          skuPicture: [],
          props: [],
          salePropKey: "",
          errorInfo: {},
          _originalIndex: 0,
          skuSpecification: null,
          skuTitle: null,
          readonlyFields: null,
        };
        let s = C(n)?.price;
        if (s) {
          i.skuPrice = s;
          i.skuStock = E(n);
          if (parseInt(String(e.stock_mode ?? 1), 10) !== 2 && C(n)?.soldOut) {
            i.skuStatus = 0;
          }
        } else {
          i.skuPrice = "9999";
          i.skuStock = "0";
          i.skuStatus = 0;
        }
        let a = -parseInt("1093" + (Math.floor(Math.random() * 90000) + 10000));
        let o = e.sku_key[n][0];
        i.skuUniqueName = {
          value: a,
          text: o,
        };
        i.props = [
          {
            value: a,
            text: o,
            name: "skuUniqueName",
          },
        ];
        i.salePropKey = `skuUniqueName-${a}`;
        if (o in e.sku_extra_img) {
          let t = e.sku_extra_img[o];
          let n = {
            url: t.fullUrl,
            pix: t.pixel,
          };
          r[a] = n;
        }
        t.sku.push(i);
      }
      {
        const r = Object.keys(e.sku_key || {});
        let i = 0;
        for (let e = 0; e < r.length; e++) {
          i += parseInt(E(r[e]), 10) || 0;
        }
        t.quantity = i;
        n.quantity.props.value = i;
      }
      localStorage.setItem("custom_img", JSON.stringify(r));
    } else {
      let i;
      let l = {};
      let c = null;
      let _ = {};
      let w = {};
      let b = {};
      let v = new Set();
      let k = [];
      const S = [
        "官方标配",
        "标准版",
        "标配版",
        "套餐一",
        "单品",
        "基础版",
        "入门版",
        "简约版",
        "中配版",
        "简配版",
        "套餐二",
        "套餐三",
        "套餐四",
        "套餐五",
      ];
      const x = (e, t) => {
        const n = (e || []).filter(t);
        if (n.length) {
          return n.reduce((e, t) =>
            String(t.text || "").length > String(e.text || "").length ? t : e,
          );
        } else {
          return null;
        }
      };
      const I = (e, t) => {
        const n = e?.uiType || "";
        const r = e?.dataSource || [];
        const i = e?.structItems || [];
        if (n === "checkboxSaleProps") {
          for (const e of t) {
            const t = e.replace(/【.*?】/g, "").trim();
            const n = x(
              r,
              (n) =>
                n.text === e ||
                n.text === t ||
                n.text.includes(t) ||
                t.includes(n.text),
            );
            if (n) {
              return {
                compatible: true,
                type: "checkbox",
                matchedValue: n,
              };
            }
          }
          return {
            compatible: false,
            type: "checkbox",
          };
        }
        if (n === "newMeasurement" && i.length > 0) {
          const e = i.find((e) => e.uiType === "select" && e.dataSource);
          if (e) {
            e.dataSource.map((e) => e.text.toLowerCase());
            for (const n of t) {
              const t = n.toLowerCase();
              for (const r of e.dataSource) {
                if (t.includes(r.text.toLowerCase())) {
                  const e = n.match(/(\d+(?:\.\d+)?)/);
                  if (e) {
                    return {
                      compatible: true,
                      type: "measurement",
                      number: e[1],
                      unit: r,
                    };
                  }
                }
              }
            }
          }
          return {
            compatible: false,
            type: "measurement",
          };
        }
        if (n === "comboboxSaleProps" || n === "sequentialCombobox") {
          return {
            compatible: true,
            type: "combobox",
          };
        } else {
          return {
            compatible: true,
            type: "other",
          };
        }
      };
      const T = (e, t) => {
        const n = t.find((e) => e.uiType === "select" && e.dataSource);
        const r = (t || []).filter(
          (e) => e.uiType === "number" || e.uiType === "input",
        );
        const i = (t || []).filter((e) => e.uiType === "text");
        if (!n) {
          return null;
        }
        const s = String(e || "").toLowerCase();
        const a = (e) => {
          if (e) {
            const t = n.dataSource.find(
              (t) => t.text.toLowerCase() === String(e).toLowerCase(),
            );
            if (t) {
              return t;
            }
          }
          for (const t of n.dataSource) {
            if (s.includes(t.text.toLowerCase())) {
              return t;
            }
          }
          return n.dataSource.find((e) => e.text === "cm") || n.dataSource[0];
        };
        if (r.length >= 3) {
          const t = String(e || "").match(
            /(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)\s*(m|cm|mm|寸)?/i,
          );
          if (t) {
            const [, e, s, o, l] = t;
            const c = a(l);
            const u = {
              [r[0].name]: e,
            };
            if (i[0]) {
              u[i[0].name] = i[0].value || "x";
            }
            u[r[1].name] = s;
            if (i[1]) {
              u[i[1].name] = i[1].value || "x";
            }
            u[r[2].name] = o;
            u[n.name] = {
              text: c.text,
              value: c.value,
            };
            return {
              structItems: u,
              text: `${e}x${s}x${o}${c.text}`,
            };
          }
        }
        const o = r[0];
        for (const l of n.dataSource) {
          if (s.includes(l.text.toLowerCase())) {
            const t = e.match(/(\d+(?:\.\d+)?)/);
            if (t) {
              const e = {};
              if (o) {
                e[o.name] = t[1];
              }
              e[n.name] = {
                text: l.text,
                value: l.value,
              };
              return {
                structItems: e,
                text: t[1] + l.text,
              };
            }
          }
        }
        return null;
      };
      if (e.sku_sort?.length >= 1 && n.saleProp?.props?.pids?.length >= 1) {
        try {
          n.saleProp.props.pids;
          const t = n.saleProp.props.subItems;
          const r = e.sku_sort;
          const i = e.specList || [];
          const s = (t) => {
            if (t === undefined || t === null || t < 0) {
              return [];
            }
            const n = i.find((e) => e.name === r[t]);
            if (n?.values && Array.isArray(n.values)) {
              return n.values.map((e) => e.name).filter((e) => e);
            }
            const s = new Set();
            const a = e.sku_key || {};
            if (typeof a !== "object" || a === null) {
              return [];
            }
            for (const e of Object.keys(a)) {
              const n = a[e];
              if (Array.isArray(n) && n.length > t && n[t]) {
                s.add(n[t]);
              }
            }
            const o = Array.from(s);
            return o;
          };
          const a = this._skuBuildColumnPlan(e, n, {
            getSourceValues: s,
            checkValueCompatibility: I,
          });
          const o = this._skuApplyColumnPlanToMapping(a, e, n, {
            getSourceValues: s,
            checkValueCompatibility: I,
            parseMeasurementValue: T,
          });
          c = o._skuAttrMapping;
          k = o._matchedPids;
          for (const [e, n] of Object.entries(c)) {
            const r = t[e];
            if (r?.uiType === "checkboxSaleProps" && r.dataSource?.length > 0) {
              const e = r.dataSource;
              const t = i.find((e) => e.name === n.sourceAttrName);
              let a = t?.values?.map((e) => e.name) || s(n.sourceAttrIndex);
              if (!Array.isArray(a)) {
                continue;
              }
              for (const r of a) {
                let t = null;
                t = e.find((e) => e.text === r && !v.has(e.value));
                if (t) {
                  _[r] = {
                    value: t.value,
                    text: t.text,
                    remark: "",
                    matchType: "exact",
                  };
                  v.add(t.value);
                  continue;
                }
                const i = r.replace(/【.*?】/g, "").trim();
                t = e.find((e) => e.text === i && !v.has(e.value));
                if (t) {
                  _[r] = {
                    value: t.value,
                    text: t.text,
                    remark: r,
                    matchType: "keyword",
                  };
                  v.add(t.value);
                  continue;
                }
                t = x(
                  e,
                  (e) =>
                    (e.text.includes(i) || i.includes(e.text)) &&
                    !v.has(e.value),
                );
                if (t) {
                  _[r] = {
                    value: t.value,
                    text: t.text,
                    remark: r,
                    matchType: "contains",
                  };
                  v.add(t.value);
                  continue;
                }
                if (n.isColumnPlanV5 && String(r || "").trim()) {
                  w[r] ||= -parseInt(
                    "1093" + (Math.floor(Math.random() * 90000) + 10000),
                    10,
                  );
                  const e = w[r];
                  _[r] = {
                    value: e,
                    text: r,
                    remark: "",
                    matchType: "custom",
                  };
                  continue;
                }
                let s = null;
                const a =
                  (n.tbLabel && String(n.tbLabel).includes("安装")) ||
                  (n.sourceAttrName &&
                    String(n.sourceAttrName).includes("安装"));
                if (a) {
                  s = e.find((e) => e.text === "上门安装" && !v.has(e.value));
                }
                if (!s) {
                  for (const n of S) {
                    s = e.find((e) => e.text === n && !v.has(e.value));
                    if (s) {
                      break;
                    }
                  }
                }
                if (!s) {
                  const t = e.filter((e) => !v.has(e.value));
                  if (t.length > 0) {
                    s = t[0];
                  }
                }
                if (s) {
                  _[r] = {
                    value: s.value,
                    text: s.text,
                    remark: r,
                    matchType: "default",
                  };
                  v.add(s.value);
                }
              }
            }
            if (r?.uiType === "newMeasurement" && r.structItems?.length > 0) {
              const e = i.find((e) => e.name === n.sourceAttrName);
              let t = e?.values?.map((e) => e.name) || s(n.sourceAttrIndex);
              if (!Array.isArray(t)) {
                continue;
              }
              for (const n of t) {
                const e = T(n, r.structItems);
                if (e) {
                  b[n] = e;
                }
              }
            }
          }
        } catch (M) {
          c = null;
          throw M;
        }
      }
      const O = {
        usedStandardVids: Object.create(null),
        memoPidText: Object.create(null),
      };
      const L = ["taobao", "tmall"].includes(e.platform || "");
      const R = (e) =>
        e !== undefined && e !== null && e !== "" ? String(e) : "";
      const N = (e) => {
        O.usedStandardVids[e] ||= new Set();
        return O.usedStandardVids[e];
      };
      const q = (e, t) => {
        if (!e || typeof e !== "string") {
          return null;
        }
        const n = String(t).replace(/^p-/, "");
        const r = /([-\d]+):([-\d]+)/g;
        let i;
        while ((i = r.exec(e)) !== null) {
          if (String(i[1]) === n) {
            const e = parseInt(i[2], 10);
            if (Number.isNaN(e)) {
              return null;
            } else {
              return e;
            }
          }
        }
        return null;
      };
      const j = (e, t, r) => {
        const i = O.memoPidText;
        const s = `${e}\0${t}`;
        if (i[s] !== undefined) {
          return i[s];
        }
        const a = n.saleProp?.props?.subItems || {};
        const o = a[e];
        const l = o && Array.isArray(o.dataSource) ? o.dataSource : [];
        const c =
          l.length > 0 &&
          l[0] &&
          Object.prototype.hasOwnProperty.call(l[0], "value");
        const u = (e) => {
          i[s] = e;
          return e;
        };
        if (!c) {
          const n = `_2d_flatcat_nods_${e}_${t}`;
          h[n] ||= -parseInt(
            "1093" + (Math.floor(Math.random() * 90000) + 10000),
            10,
          );
          return u(h[n]);
        }
        const d = N(e);
        const p = q(r, e);
        if (p !== null && p < 0) {
          const n = `_2d_negkey_${e}_${t}`;
          h[n] ||= p;
          return u(h[n]);
        }
        if (L && p !== null && p > 0) {
          const e = l.find((e) => R(e.value) === R(p));
          const n = R(p);
          if (e && n && !d.has(n)) {
            const r = String(t || "").trim();
            const i = String(e.text || "").trim();
            if (!r || !i || r === i) {
              d.add(n);
              return u(p);
            }
          }
          if (e && n) {
            d.has(n);
          }
        }
        const f = (e, t) => {
          const n = l.filter((t) => {
            const n = R(t.value);
            return !!n && !d.has(n) && e(t);
          });
          if (!n.length) {
            return null;
          }
          const r = n.reduce((e, t) =>
            String(t.text || "").length > String(e.text || "").length ? t : e,
          );
          d.add(R(r.value));
          return r.value;
        };
        let m = f((e) => e.text === t, "[精确]");
        if (m == null) {
          m = f((e) => {
            const n = (t || "").replace(/【.*?】/g, "").trim();
            return n && e.text === n;
          }, "[去装饰精确]");
        }
        if (m == null) {
          m = f(
            (e) => e.text && t && (e.text.includes(t) || t.includes(e.text)),
            "[包含]",
          );
        }
        if (m == null) {
          m = f((e) => {
            const n = (t || "").replace(/【.*?】/g, "").trim();
            return e.text && n && (e.text.includes(n) || n.includes(e.text));
          }, "[关键词包含]");
        }
        if (m != null) {
          const n = l.find((e) => R(e.value) === R(m));
          const r = String(t || "").trim();
          const i = n ? String(n.text || "").trim() : "";
          if (n && r && i && r !== i && r.length > i.length && r.includes(i)) {
            d.delete(R(m));
            const n = `_2d_overflow_${e}_${t}`;
            h[n] ||= -parseInt(
              "1093" + (Math.floor(Math.random() * 90000) + 10000),
              10,
            );
            return u(h[n]);
          }
        }
        if (m != null) {
          return u(m);
        }
        for (let n = 0; n < l.length; n++) {
          const e = l[n];
          const t = R(e.value);
          if (t && !d.has(t)) {
            d.add(t);
            return u(e.value);
          }
        }
        const g = `_2d_overflow_${e}_${t}`;
        h[g] ||= -parseInt(
          "1093" + (Math.floor(Math.random() * 90000) + 10000),
          10,
        );
        return u(h[g]);
      };
      const F = (t) => {
        const n = e.skuList || [];
        const r = t != null ? String(t) : "";
        return (
          (r &&
            n.find(
              (e) =>
                !!e &&
                ((e.keyPath != null && String(e.keyPath) === r) ||
                  (e.skuId != null && String(e.skuId) === r)),
            )) ||
          null
        );
      };
      const U = (e, t, n, r = "SKU") => {
        const i = t?.sourceAttrName;
        const s = t?.sourceAttrIndex;
        if (i) {
          const t = F(e);
          const n = t && (t.specMapping || t.specs);
          if (n && n[i] != null && String(n[i]).trim() !== "") {
            return n[i];
          }
        }
        if (s != null && Array.isArray(n) && n.length > s) {
          const e = n[s];
          String(e || "").trim();
          return e;
        }
        return "";
      };
      const B = ["taobao", "tmall"].includes(e.platform || "");
      const $ = (e, t) => {
        if (!e || typeof e !== "string") {
          return null;
        }
        const n = String(t).replace(/^p-/, "");
        const r = /([-\d]+):([-\d]+)/g;
        let i;
        while ((i = r.exec(e)) !== null) {
          if (String(i[1]) === n) {
            const e = parseInt(i[2], 10);
            if (Number.isNaN(e)) {
              return null;
            } else {
              return e;
            }
          }
        }
        return null;
      };
      const V = (e, t, r) => {
        const i = n.saleProp?.props?.subItems || {};
        const s = i[e];
        const a = s && Array.isArray(s.dataSource) ? s.dataSource : [];
        const o =
          a.length > 0 &&
          a[0] &&
          Object.prototype.hasOwnProperty.call(a[0], "value");
        const l = (e) =>
          e !== undefined && e !== null && e !== "" ? String(e) : "";
        if (!o) {
          h[t] ||= -parseInt(
            "1093" + (Math.floor(Math.random() * 90000) + 10000),
            10,
          );
          return h[t];
        }
        const c = $(r, e);
        if (c !== null && c < 0) {
          return c;
        }
        if (B && c !== null && c > 0) {
          const e = a.find((e) => l(e.value) === l(c));
          if (e) {
            const n = String(t || "").trim();
            const r = String(e.text || "").trim();
            if (!n || !r || n === r) {
              return c;
            }
          }
        }
        let u = a.find((e) => e.text === t);
        u ||= a.find(
          (e) => e.text && t && (e.text.includes(t) || t.includes(e.text)),
        );
        if (u) {
          return u.value;
        } else {
          h[t] ||= -parseInt(
            "1093" + (Math.floor(Math.random() * 90000) + 10000),
            10,
          );
          return h[t];
        }
      };
      t.sku = [];
      const z =
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getOrderedSkuRowKeys(
          e,
        );
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.logSkuKeyDiag(
        "fill-loop-start",
        e,
        {
          rowKeysToFill: z.length,
        },
      );
      for (const W of z) {
        if (!e.sku_key?.[W]) {
          continue;
        }
        if (!C(W)) {
          continue;
        }
        let w;
        let v = [];
        let S = [];
        let x = e.sku_key[W];
        if (!x) {
          continue;
        }
        var [A, P] = [...W.matchAll(u)].reduce(
          ([e, t], [n, r, i]) => [
            [...e, r],
            [...t, i],
          ],
          [[], []],
        );
        const I = !e.platform || e.platform !== "tmall" || (c && k.length > 0);
        if (I) {
          let t;
          let r;
          let a;
          let o = 0;
          let l = 1;
          let u = 2;
          let d = 3;
          if (
            JSON.stringify(n.saleProp.props.pids) ==
              '["p-1627207","p-20509"]' &&
            e.sku_sort.length == 1
          ) {
            if (!e.sku_sort[0].includes("颜色")) {
              o = 1;
            }
          } else if (e.platform == "douyin" && s == "50012888") {
            l = 4;
          } else if (e.platform == "pinduoduo" && s == "110210") {
            o = 1;
          } else if (
            e.sku_sort.length == 1 &&
            Object.keys(n.saleProp.props.subItems).length > 1
          ) {
            try {
              let e = Object.values(n.saleProp.props.subItems).findIndex(
                (e) => e.name == "p-1627207",
              );
              if (e == -1) {
                e = Object.values(n.saleProp.props.subItems).findIndex(
                  (e) => e.showUploadImage === true,
                );
              }
              if (e != -1) {
                o = e;
              }
            } catch (M) {}
          } else if (
            e.sku_sort.length == 2 &&
            n.saleProp.props.pids.length == 2
          ) {
            try {
              let e = Object.values(n.saleProp.props.subItems).findIndex(
                (e) => e.showUploadImage === true,
              );
              if (e == 1) {
                o = 1;
                l = 0;
              }
            } catch (M) {}
          } else if (e.sku_sort.length == 3) {
            n.saleProp.props.pids.length;
          }
          if (i === undefined) {
            var D;
            let e = n.saleProp.props.pids[o];
            i =
              (D = n.saleProp.props.subItems[e]) === null ||
              D === undefined ||
              !D.showUploadImage;
          }
          if (!n.sku.props.dataSource || n.sku.props.dataSource.length === 0) {
            continue;
          }
          if (o >= n.sku.props.dataSource.length) {
            o = 0;
          }
          let p;
          let f;
          let m;
          let g;
          let y = n.sku.props.dataSource[o].name.match(/\d+/)[0];
          if (n.sku.props.dataSource.length > 1) {
            t = n.sku.props.dataSource[l].name.match(/\d+/)[0];
          }
          if (n.sku.props.dataSource.length > 2) {
            r = n.sku.props.dataSource[u].name.match(/\d+/)[0];
          }
          if (n.sku.props.dataSource.length > 3) {
            a = n.sku.props.dataSource[d].name.match(/\d+/)[0];
          }
          if (x.length == 3) {
            n.saleProp.props.pids;
            let e = [];
            let i = [];
            let s = [];
            if (c && k && k.length > 0) {
              for (const t of k) {
                const n = c[t];
                if (!n) {
                  continue;
                }
                const r = U(W, n, x, "SKU智能匹配v3-3维");
                const a = t.replace("p-", "");
                if (n.tbUiType === "checkboxSaleProps" && _[r]) {
                  const t = _[r];
                  if (!h[`_checkbox_${r}`]) {
                    h[`_checkbox_${r}`] = t.value;
                  }
                  i.push(h[`_checkbox_${r}`]);
                  e.push(r);
                  s.push(a);
                } else if (n.tbUiType === "newMeasurement" && b[r]) {
                  if (!h[`_measurement_${r}`]) {
                    h[`_measurement_${r}`] = -parseInt(
                      "1093" + (Math.floor(Math.random() * 90000) + 10000),
                    );
                  }
                  i.push(h[`_measurement_${r}`]);
                  e.push(r);
                  s.push(a);
                } else if (this._skuShouldForceCustomValueId(n)) {
                  const n = this._skuAllocCustomValueId(
                    h,
                    `_v5_custom_${t}`,
                    r,
                  );
                  i.push(n);
                  e.push(r);
                  s.push(a);
                } else {
                  const n = V(t, r, W);
                  i.push(n);
                  e.push(r);
                  s.push(a);
                }
              }
              A = s;
              P = i;
              x = e;
            } else {
              if (h[x[0]]) {
                f = h[x[0]];
              } else {
                f = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[0]] = f;
              }
              if (h[x[1]]) {
                m = h[x[1]];
              } else {
                m = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[1]] = m;
              }
              if (h[x[2]]) {
                p = h[x[2]];
              } else {
                p = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[2]] = p;
              }
              A = [t, r, y];
              P = [f, m, p];
            }
          } else if (x.length == 2) {
            const t = n.saleProp.props.pids;
            let r = [];
            let i = [];
            let s = [];
            if (c && k && k.length > 0) {
              for (const e of k) {
                const t = c[e];
                if (!t) {
                  continue;
                }
                const n = U(W, t, x, "SKU][V5][2维");
                if (!String(n || "").trim()) {
                  continue;
                }
                const a = e.replace("p-", "");
                if (t.tbUiType === "checkboxSaleProps" && _[n]) {
                  const e = _[n];
                  if (!h[`_checkbox_${n}`]) {
                    h[`_checkbox_${n}`] = e.value;
                  }
                  i.push(h[`_checkbox_${n}`]);
                  r.push(n);
                  s.push(a);
                } else if (
                  t.tbUiType === "checkboxSaleProps" &&
                  t.isColumnPlanV5
                ) {
                  const t = this._skuAllocCustomValueId(
                    h,
                    `_v5_checkbox_${e}`,
                    n,
                  );
                  i.push(t);
                  r.push(n);
                  s.push(a);
                } else if (t.tbUiType === "newMeasurement" && b[n]) {
                  if (!h[`_measurement_${n}`]) {
                    h[`_measurement_${n}`] = -parseInt(
                      "1093" + (Math.floor(Math.random() * 90000) + 10000),
                      10,
                    );
                  }
                  i.push(h[`_measurement_${n}`]);
                  r.push(n);
                  s.push(a);
                } else if (this._skuShouldForceCustomValueId(t)) {
                  const t = this._skuAllocCustomValueId(
                    h,
                    `_v5_custom_${e}`,
                    n,
                  );
                  i.push(t);
                  r.push(n);
                  s.push(a);
                } else {
                  const t = j(e, n, W);
                  i.push(t);
                  r.push(n);
                  s.push(a);
                }
              }
              A = s;
              P = i;
              x = r;
            } else {
              let r;
              let i;
              let s = n.sku.props.dataSource[0]?.name.match(/\d+/)?.[0];
              let a = n.sku.props.dataSource[1]?.name.match(/\d+/)?.[0];
              if (h[x[0]]) {
                r = h[x[0]];
              } else {
                r = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[0]] = r;
              }
              if (h[x[1]]) {
                i = h[x[1]];
              } else {
                i = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[1]] = i;
              }
              let o = "";
              let l = "";
              try {
                const e = n.saleProp.props.subItems;
                if (t && t.length >= 2 && e) {
                  o = e[t[0]]?.label || "";
                  l = e[t[1]]?.label || "";
                }
              } catch (M) {}
              let c = false;
              if (e.sku_sort && e.sku_sort.length >= 2 && o && l) {
                const t = e.sku_sort[0] || "";
                const n = e.sku_sort[1] || "";
                const r = o.includes(n) || n.includes(o);
                const i = o.includes(t) || t.includes(o);
                if (r && !i) {
                  c = true;
                }
              }
              if (c) {
                A = [s, a];
                P = [i, r];
                x = [x[1], x[0]];
              } else {
                A = [s, a];
                P = [r, i];
              }
            }
            f = P[0];
            p = P[1];
          } else if (x.length == 4) {
            n.saleProp.props.pids;
            let e = [];
            let i = [];
            let s = [];
            if (c && k && k.length > 0) {
              for (const t of k) {
                const n = c[t];
                if (!n) {
                  continue;
                }
                const r = U(W, n, x, "SKU智能匹配v3-4维");
                const a = t.replace("p-", "");
                if (n.tbUiType === "checkboxSaleProps" && _[r]) {
                  const t = _[r];
                  if (!h[`_checkbox_${r}`]) {
                    h[`_checkbox_${r}`] = t.value;
                  }
                  i.push(h[`_checkbox_${r}`]);
                  e.push(r);
                  s.push(a);
                } else if (n.tbUiType === "newMeasurement" && b[r]) {
                  if (!h[`_measurement_${r}`]) {
                    h[`_measurement_${r}`] = -parseInt(
                      "1093" + (Math.floor(Math.random() * 90000) + 10000),
                    );
                  }
                  i.push(h[`_measurement_${r}`]);
                  e.push(r);
                  s.push(a);
                } else if (this._skuShouldForceCustomValueId(n)) {
                  const n = this._skuAllocCustomValueId(
                    h,
                    `_v5_custom_${t}`,
                    r,
                  );
                  i.push(n);
                  e.push(r);
                  s.push(a);
                } else {
                  const n = V(t, r, W);
                  i.push(n);
                  e.push(r);
                  s.push(a);
                }
              }
              A = s;
              P = i;
              x = e;
            } else {
              if (h[x[0]]) {
                f = h[x[0]];
              } else {
                f = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[0]] = f;
              }
              if (h[x[1]]) {
                m = h[x[1]];
              } else {
                m = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[1]] = m;
              }
              if (h[x[2]]) {
                g = h[x[2]];
              } else {
                g = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[2]] = g;
              }
              if (h[x[3]]) {
                p = h[x[3]];
              } else {
                p = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[3]] = p;
              }
              A = [t, r, a, y];
              P = [f, m, g, p];
            }
          } else {
            n.saleProp.props.pids;
            if (c && k && k.length > 0) {
              const e = k[0];
              const t = c[e];
              if (t) {
                const n = U(W, t, x, "SKU][V5][1维");
                if (!String(n || "").trim()) {
                  continue;
                }
                const r = e.replace("p-", "");
                if (t.tbUiType === "checkboxSaleProps" && _[n]) {
                  const e = _[n];
                  if (!h[`_checkbox_${n}`]) {
                    h[`_checkbox_${n}`] = e.value;
                  }
                  p = h[`_checkbox_${n}`];
                } else if (t.tbUiType === "newMeasurement" && b[n]) {
                  if (!h[`_measurement_${n}`]) {
                    h[`_measurement_${n}`] = -parseInt(
                      "1093" + (Math.floor(Math.random() * 90000) + 10000),
                      10,
                    );
                  }
                  p = h[`_measurement_${n}`];
                } else if (this._skuShouldForceCustomValueId(t)) {
                  const t = this._skuAllocCustomValueId(
                    h,
                    `_v5_custom_${e}`,
                    n,
                  );
                  p = t;
                } else {
                  const e = t.sourceAttrIndex;
                  let r = null;
                  try {
                    const t = /([-\d]+):([-\d]+)/g;
                    const n = [...W.matchAll(t)];
                    if (n && n.length > e) {
                      const t = parseInt(n[e][2]);
                      if (t < 0) {
                        r = t;
                      }
                    }
                  } catch (M) {}
                  if (r === null) {
                    h[n] ||= -parseInt(
                      "1093" + (Math.floor(Math.random() * 90000) + 10000),
                      10,
                    );
                    r = h[n];
                  }
                  p = r;
                }
                x = [n];
                A = [r];
                P = [p];
              } else {
                if (h[x[0]]) {
                  p = h[x[0]];
                } else {
                  p = -parseInt(
                    "1093" + (Math.floor(Math.random() * 90000) + 10000),
                  );
                  h[x[0]] = p;
                }
                A = [y];
                P = [p];
              }
            } else {
              if (h[x[0]]) {
                p = h[x[0]];
              } else {
                p = -parseInt(
                  "1093" + (Math.floor(Math.random() * 90000) + 10000),
                );
                h[x[0]] = p;
              }
              A = [y];
              P = [p];
            }
          }
        }
        if (g > 0) {
          A = A.filter((e, t) => !y.includes(t));
          P = P.filter((e, t) => !y.includes(t));
          x = x.filter((e, t) => !y.includes(t));
        }
        if (
          e.category &&
          e.category.includes("皮艺床") &&
          e.platform == "pinduoduo"
        ) {
          A = n.sku.props.dataSource.map((e) => e.name.split("-")[1]);
        }
        if (e.platform == "douyin") {
          ["290501"].includes(s);
        }
        for (let t = 0; t < A.length; t++) {
          let l;
          let c = A[t];
          if (!c) {
            continue;
          }
          l =
            e.platform && e.platform !== "tmall"
              ? Math.abs(P[t]) > 999999
                ? -Math.abs(P[t])
                : Math.abs(P[t])
              : P[t] > 0
                ? -P[t]
                : P[t];
          let u = x[t];
          let h = u;
          let f = "";
          const m = `p-${c}`;
          if (_ && _[u]) {
            const e = _[u];
            l = e.value;
            if (e.remark && e.remark.length >= String(e.text || "").length) {
              u = e.remark;
              f = "";
            } else {
              u = e.text;
              f = e.remark || "";
            }
          }
          {
            const e = String(h || "");
            const t = String(u || "");
            if (e.length > t.length && t.length > 0 && e.includes(t)) {
              u = h;
              f = "";
            }
          }
          let g = {
            value: l,
            text: u,
          };
          if (f) {
            g.remark = f;
          }
          p[m] = 0;
          if (h in e.sku_img) {
            if (i) {
              let t = e.sku_extra_img[h];
              if (t) {
                w = {
                  url: t.fullUrl,
                  pix: t.pixel,
                };
              }
            } else {
              S.push({
                url: e.sku_img[h],
              });
              g.img = S[0].url.replace("https:", "");
            }
          }
          let y = {
            id: parseInt(c),
            name: m,
            value: l,
            text: u,
          };
          if (f) {
            y.remark = f;
          }
          if (a && o[h]) {
            g.remark = o[h];
            y.remark = o[h];
          }
          try {
            if (["201835413", "50025801"].includes(s)) {
              let e = u.match(/(\d+)[\*xX](\d+)(m|cm)?/i);
              if (e) {
                let [t, n, r, i] = e;
                i = i || "cm";
                y.text = `${n}x${r}${i}`;
                y.structItems = {
                  "ts-1": n,
                  "ts-2": "x",
                  "ts-3": r,
                  "ts-4": {
                    text: i,
                    value: i === "cm" ? 5 : 1,
                  },
                };
                g.text = y.text;
                g.structItems = y.structItems;
                let s = u.split(y.text);
                g.remark = s.length > 1 ? s[1].trim() : "";
              }
            } else if (
              n.saleProp.props.subItems[`p-${c}`]?.structItems?.length > 2
            ) {
              let e = n.saleProp.props.subItems[`p-${c}`].structItems;
              let t = e.find((e) => e.uiType == "combobox");
              if (t) {
                y.structItems = {};
                y.structItems[t.name] = {
                  text: y.text,
                  value: y.value,
                };
                g.structItems = y.structItems;
              }
            } else if (n.saleProp.props.subItems[`p-${c}`]?.structItems) {
              let t = n.saleProp.props.subItems[`p-${c}`].structItems;
              if (b && b[h]) {
                const e = b[h];
                y.structItems = e.structItems;
                y.text = e.text;
                y.remark = h
                  .replace(e.text, "")
                  .replace(/^[\(\[【]/, "")
                  .replace(/[\)\]】]$/, "")
                  .trim();
                g.text = y.text;
                g.structItems = y.structItems;
                g.remark = y.remark;
              } else if (
                e._skuMismatchHandled &&
                e._structItemsConfig &&
                e._structItemsConfig.pid === `p-${c}`
              ) {
                y.structItems = e._structItemsConfig.structItems;
                y.text = e._structItemsConfig.value;
                y.remark = "";
                g.text = y.text;
                g.structItems = y.structItems;
                g.remark = "";
              } else {
                let e = t.find((e) => e.uiType === "select" && e.dataSource);
                let n = t.find(
                  (e) => e.uiType === "number" || e.uiType === "input",
                );
                if (e && e.dataSource) {
                  let t = e.dataSource.map((e) => e.text.toLowerCase());
                  let r = u.toLowerCase();
                  let i = t.findIndex((e) => r.includes(e));
                  let s = i !== -1 ? e.dataSource[i] : e.dataSource[0];
                  let a = s.text;
                  let o = s.value;
                  let l = r.indexOf(a.toLowerCase());
                  let c =
                    l !== -1
                      ? u.slice(0, l).trim()
                      : u.match(/[\d.]+/)?.[0] || u;
                  let d = l !== -1 ? u.slice(l + a.length).trim() : "";
                  y.structItems = {};
                  if (n) {
                    y.structItems[n.name] = c;
                  }
                  y.structItems[e.name] = {
                    text: a,
                    value: o,
                  };
                  y.text = c + a;
                  y.remark = d;
                  g.text = y.text;
                  g.structItems = y.structItems;
                  g.remark = y.remark;
                }
              }
            }
          } catch (M) {}
          v.push(y);
          if (!r[`p-${c}`]) {
            r[`p-${c}`] = [];
          }
          if (!(u in d)) {
            r[`p-${c}`].push(g);
            const e = `p-${c}`;
            const t =
              _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
                n,
                "saleProp.props.uiType",
                "",
              ) === "skuSpeSplit";
            const i = n[e];
            try {
              if (!t && i?.props) {
                if (i.props.value && i.props.value.selectedSizeGroupId) {
                  i.props.value.value = r[e];
                } else {
                  i.props.value = r[e];
                }
              } else {
                n.saleProp.props.value ||= {};
                const t = n.saleProp.props.value[e];
                if (t && t.selectedSizeGroupId) {
                  n.saleProp.props.value[e] = {
                    ...t,
                    value: r[e],
                  };
                } else {
                  n.saleProp.props.value[e] = r[e];
                }
              }
              d[u] = 0;
            } catch (M) {
              if (!n.saleProp?.props?.value) {
                n.saleProp.props.value = {};
              }
              if (
                n.saleProp.props.value[e] &&
                n.saleProp.props.value[e].selectedSizeGroupId
              ) {
                n.saleProp.props.value[e] = {
                  ...n.saleProp.props.value[e],
                  value: r[e],
                };
              } else {
                n.saleProp.props.value[e] = r[e];
              }
              d[u] = 0;
            }
          }
        }
        if (
          (!e.platform || e.platform == "tmall" || e.platform === "taobao") &&
          g > 0
        ) {
          let t = W.split(";").filter((e, t) => y.includes(t));
          t.forEach((t, n) => {
            let r;
            t.split(":")[0];
            if (f["custom_" + -y[n]] === undefined) {
              m--;
              r = m;
            } else if (
              f["custom_" + -y[n]].items.findIndex(
                (t) => t.text == e.sku_key[W][y[n]],
              ) != -1
            ) {
              r = f["custom_" + -y[n]].items.find(
                (t) => t.text == e.sku_key[W][y[n]],
              ).value;
            } else {
              m--;
              r = m;
            }
            v.push({
              id: -(n + 1),
              name: "custom_" + -y[n],
              value: parseInt(r),
              text: e.sku_key[W][y[n]],
            });
            f["custom_" + -y[n]] ||= {
              name: "custom_" + -y[n],
              text: e.custom[n],
              items: [],
            };
            if (
              f["custom_" + -y[n]].items.findIndex(
                (t) => t.text == e.sku_key[W][y[n]],
              ) == -1
            ) {
              f["custom_" + -y[n]].items.push({
                value: r,
                text: e.sku_key[W][y[n]],
              });
            }
          });
        }
        if (Object.values(f).length) {
          t.customSaleProp = Object.values(f);
          n.customSaleProp.props.value = t.customSaleProp;
        }
        t.saleProp = n.saleProp.props.value;
        let T = [...v].sort((e, t) => t.id - e.id);
        T.map((e) => `${e.id}-${e.value}`).join("_");
        let O = {
          cspuId: 0,
          disabled: false,
          props: v,
          skuPrice: C(W).price,
          skuStock: E(W),
          skuImage: S,
          skuStatus: 1,
          skuQuality: {
            value: "mainSku",
            text: "单品",
            prefilled: true,
            prefilledText: {
              bottom: "<span style='color:#ff6600'>请确认分类</span>",
            },
          },
        };
        if (parseInt(String(e.stock_mode ?? 1), 10) !== 2 && C(W)?.soldOut) {
          O.skuStatus = 0;
        }
        if (
          _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
            n,
            "saleProp.props.uiType",
            null,
          ) == "skuSpeSplit"
        ) {
          delete O.skuImage;
        }
        if (n.sku.props.attributes.sku_mic_price_wall_max_length) {
          O.sku_mic_price_wall_max_length = {
            text: "0-100",
            value: "0-100",
          };
        }
        t.sku.push(O);
        if (w) {
          let e = T.map((e) => `${e.id}-${e.value}`).join("_");
          l[e] = w;
        }
        t.quantity += parseInt(E(W), 10) || 0;
      }
      if (i) {
        localStorage.setItem("custom_img", JSON.stringify(l));
      }
    }
    try {
      if (n.quantity && n.quantity.props) {
        n.quantity.props.value = t.quantity;
      }
    } catch (O) {}
    t.price ||= Math.min(
      Object.values(e.sku_price).map((e) => parseFloat(e.price)),
    );
    if (
      a &&
      _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.getObjectValue(
        n,
        "saleProp.props.subItems.p-20549.subItems",
      ) &&
      Object.values(e.sku_key)[0].length == 2
    ) {
      let e = n.sku.props.dataSource[1].name;
      n.saleProp.props.value[e] =
        a == "adult"
          ? {
              selectedSizeGroupId: {
                text: "欧码",
                value: "29148-men_sneaker",
                subName: "sizeGroup_29148-men_sneaker",
                sizeGroupType: "men_sneaker",
              },
              value: r[e],
            }
          : {
              selectedSizeGroupId: {
                text: "欧码(童鞋)",
                value: "29148-kids_shoes",
                subName: "sizeGroup_29148-kids_shoes",
                sizeGroupType: "kids_shoes",
              },
              value: r[e],
            };
    }
    try {
      if (e.sku_sort.length > 1) {
        let e = [];
        let n = [];
        for (let i in t.saleProp) {
          if (t.saleProp[i].value) {
            e.push(t.saleProp[i].value.map((e) => e.value));
          } else if (Array.isArray(t.saleProp[i])) {
            e.push(t.saleProp[i].map((e) => e.value));
          }
          n.push(i);
        }
        if (g > 0 && t.customSaleProp && Array.isArray(t.customSaleProp)) {
          for (let i of t.customSaleProp) {
            if (i && i.items && Array.isArray(i.items)) {
              e.push(i.items.map((e) => e.value));
            }
          }
        }
        let r = 1;
        for (let t of e) {
          if (t && Array.isArray(t)) {
            r *= t.length;
          }
        }
        if (r !== t.sku.length && e.length > 0 && e[0]) {
          let r = e[0].map((e) => [e]);
          for (let t of e.slice(1)) {
            if (!t || !Array.isArray(t)) {
              continue;
            }
            let e = [];
            for (let n of r) {
              for (let r of t) {
                e.push([...n, r]);
              }
            }
            r = e;
          }
          let i = [];
          for (let e of r) {
            let r = t.sku.find((t) => {
              let n = t.props.map((e) => e.value);
              return (
                lodash__WEBPACK_IMPORTED_MODULE_17___default.isEqual(n, e) ||
                lodash__WEBPACK_IMPORTED_MODULE_17___default.isEqual(
                  n,
                  e.slice().reverse(),
                )
              );
            });
            if (r) {
              i.push(r);
            } else {
              let r = [];
              for (let [i, s] of e.entries()) {
                let e;
                try {
                  e = t.saleProp[n[i]].value || t.saleProp[n[i]];
                } catch (M) {
                  const n = i - Object.keys(t.saleProp).length;
                  if (!t.customSaleProp || !t.customSaleProp[n]) {
                    continue;
                  }
                  e = t.customSaleProp[n].items;
                }
                let a = e?.find((e) => e.value === s);
                if (a) {
                  const e = i - Object.keys(t.saleProp).length;
                  a.name = n[i] || t.customSaleProp?.[e]?.name || "";
                  r.push(a);
                }
              }
              i.push({
                cspuId: 0,
                disabled: false,
                props: r,
                skuPrice: "99999.00",
                skuStock: 0,
                skuStatus: 0,
                skuQuality: {
                  value: "mainSku",
                  text: "单品",
                  prefilled: true,
                  prefilledText: {
                    bottom: "<span style='color:#ff6600'>请确认分类</span>",
                  },
                },
              });
            }
          }
          t.sku = i;
        }
      }
    } catch (M) {}
    try {
      if (Object.values(f).length) {
        localStorage.setItem(
          "custom_value",
          JSON.stringify({
            sku: JSON.stringify(t.sku),
            customSaleProp: JSON.stringify(Object.values(f)),
          }),
        );
      }
      n.sku.props.value = t.sku;
      Object.keys(p).forEach((e) => {
        try {
          var r = n[e].props.subItems;
        } catch (M) {
          return;
        }
        if (r && Array.isArray(r) && r.length !== 0) {
          for (let i of r) {
            if (!r[0].dataSource || r[0].dataSource.length === 0) {
              continue;
            }
            let s = r[0].dataSource[0];
            if (i.name === s.subName) {
              let i = t.saleProp[e];
              t.saleProp[e] = {};
              t.saleProp[e][r[0].name] = s;
              t.saleProp[e].value = i;
              n[e].props.value = t.saleProp[e];
            }
          }
        }
      });
      if (e._skuMismatchHandled && e._structItemsConfig) {
        try {
          const r = e._structItemsConfig;
          const i = r.pid;
          const s = i.replace("p-", "");
          let a = null;
          if (t.sku.length > 0) {
            const e = t.sku[0];
            const n = e.props.find((e) => e.name === i || e.id === parseInt(s));
            if (n) {
              a = n.value;
            }
          }
          const o = [
            {
              text: r.value,
              value:
                a ||
                -parseInt("1093" + (Math.floor(Math.random() * 90000) + 10000)),
              structItems: r.structItems,
            },
          ];
          if (n[i]) {
            n[i].props.value = o;
          }
          t.saleProp[i] = o;
          if (n.saleProp?.props?.value) {
            n.saleProp.props.value[i] = o;
          }
        } catch (M) {}
      }
    } catch (M) {}
    if (e.specifications_radio == "2") {
      t.sku.forEach(
        (e) => (e.skuOuterId = e.props.map((e) => e.text).join("-")),
      );
    }
    if (n.sku?.props?.attributes?.sku_mic_price_wall_max_length) {
      t.sku.forEach((e) => {
        e.sku_mic_price_wall_max_length ||= {
          text: "0-100",
          value: "0-100",
        };
      });
    }
    if (e.skuProperties == "2" && e.customSkuPropertiesText) {
      try {
        let r = Object.values(n.sku.props.attributes);
        const i = e.customSkuPropertiesText.split("\n");
        for (const e of i) {
          let [n, i] = e.split("=");
          if (!n || !i) {
            continue;
          }
          n = n.trim();
          i = i.trim();
          let s = r.find((e) => e.label == n);
          if (s) {
            let e;
            let n = s.name;
            e =
              s.uiType == "select"
                ? s.dataSource.find((e) => e.text == i)
                : s.uiType == "number"
                  ? parseInt(i) + ""
                  : i;
            if (e) {
              t.sku.forEach((t) => {
                t[n] = e;
              });
            }
          }
        }
      } catch (M) {}
    }
    _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.logSkuKeyDiag(
      "fill-done",
      e,
      {
        formValues_sku_count: t.sku?.length,
      },
    );
  }
  _skuFillWhenNoSkuComponent(e, t, n) {
    const r = Object.keys(e.sku_key || {});
    const i = parseInt(String(e.stock_mode ?? 1), 10) || 1;
    let s =
      r.length > 0
        ? this._sumResolvedSkuStocksForKeys(e, r)
        : i === 2
          ? parseInt(
              String(
                e.inventory !== undefined &&
                  e.inventory !== null &&
                  e.inventory !== ""
                  ? e.inventory
                  : "0",
              ),
              10,
            )
          : 500;
    if (Number.isNaN(s)) {
      s = i === 2 ? 0 : 500;
    }
    t.quantity = s;
    n.quantity.props.value = s;
    t.price = JSON.stringify(e.sku_price).match(/"price":"(.*?)"/)[1];
  }
  _skuFinalizeRequiredParamFields(e, t, n) {
    let r = n?.sku?.props?.attributes || {};
    const i = {};
    Object.keys(r).forEach((e) => {
      const t = r[e];
      if (
        t?.label === "SKU分类" ||
        t?.name === "skuQuality" ||
        ((t.required === true || "displayTag" in t) &&
          e.startsWith("skuParam_"))
      ) {
        i[e] = t;
      }
    });
    e.requiredSkuParamFields = i;
    localStorage.setItem("kdds_requiredSkuParamFields", JSON.stringify(i));
  }
  _fillSkuAttributesBody(e, t, n, r) {
    this._skuInitSalePropPids(n);
    const i = !n.sku;
    if (i) {
      this._skuGuardDimensionOrAbort(e, n);
      this._skuFillWhenNoSkuComponent(e, t, n);
    } else {
      const i = this._skuApplyCategoryAndPlatformSpecialCases(e, t, n);
      this._skuReduceDimensionsIfNeeded(e, n);
      this._skuGuardDimensionOrAbort(e, n);
      this._skuFillWhenHasSkuComponent(e, t, n, r, i);
    }
    this._skuFinalizeRequiredParamFields(e, t, n);
    return i;
  }
  _fillSkuAttributes(e, t, n, r) {
    let i = false;
    try {
      i = this._fillSkuAttributesBody(e, t, n, r);
      this.addSuccessStep("填充sku属性");
      if (this.progressPopup) {
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          "填充sku属性完成,继续填充...",
        );
      }
    } catch (s) {
      i = true;
      const e = s?.message || "";
      if (
        e.includes("超过当前类目支持维数") ||
        e.includes("不支持自定义填写规格") ||
        e.includes("无法匹配采集规格")
      ) {
        this.addErrorStep("填充sku属性", e);
      } else {
        this.addErrorStep("填充sku属性", "填充sku属性失败,请重试或联系客服");
      }
    }
    return {
      sku_none: i,
    };
  }
  injectMainShift(e) {
    window.detailData = e;
    window.formValues = Json.models.formValues;
    window.components = Json.components;
    setTimeout(async () => {
      this._blockUserClick();
      try {
        await t();
      } catch (n) {
        localStorage.removeItem("Json");
        localStorage.removeItem("kdds_taobao_detailData");
        localStorage.removeItem("kdds_taobao_fission_end");
        await this._reportBatchAck(
          e,
          "failed",
          `信息填充出错: ${n?.message || "未知错误"}`,
          "fill_blank_exception",
        );
        this.showErrorMessage("保存草稿出错了");
        this.submitErrorCollect(e, n, this.platform);
      } finally {
        this._unblockUserClick();
      }
    }, 200);
    const t = async () => {
      if (this.progressPopup) {
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          "开始解析数据并转换，请勿操作鼠标。耐心等待...",
        );
      }
      const t = this._getTbCatIdFromUrl();
      const i = 120;
      formValues.title =
        _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.truncateOriginalLogic(
          e.title || "",
          i,
        );
      let s = formValues.title.slice(0, 6);
      try {
        formValues.shopping_title[0].value = s;
        components.shopping_title.props.value[0].value = s;
      } catch (C) {}
      const a = (e) =>
        e == null || e === ""
          ? null
          : typeof e === "string"
            ? {
                url: e,
              }
            : typeof e === "object" && e.url
              ? e
              : null;
      let o = (Array.isArray(e.main_img) ? e.main_img : [])
        .map(a)
        .filter(Boolean);
      if (components.images && components.images.props.ratios) {
        formValues.images = {
          "1:1": o,
        };
        formValues.threeToFourImages = {
          "1:1": o,
        };
        formValues.foodImages = {
          "1:1": o,
        };
      } else {
        formValues.images = o;
        formValues.threeToFourImages = o;
        formValues.foodImages = o;
      }
      let l = "";
      let c = [];
      let u = {
        groups: [],
        sellergroups: [],
      };
      let d = "";
      let p = [];
      let h = {
        groups: [],
        sellergroups: [],
      };
      const f = Array.isArray(e.detail_img) ? e.detail_img : [];
      for (let e of f) {
        let t =
          typeof e === "string"
            ? {
                url: e,
              }
            : e && typeof e === "object"
              ? e
              : null;
        if (!t || !t.url) {
          continue;
        }
        const n =
          t.pix != null && String(t.pix).trim() !== ""
            ? String(t.pix)
            : "800x800";
        const r = n.split(/x/i);
        let i = parseInt(r[0], 10);
        let s = parseInt(r[1], 10);
        if (!Number.isFinite(i) || i <= 0) {
          i = 800;
        }
        if (!Number.isFinite(s) || s <= 0) {
          s = 800;
        }
        let a = s < 960 ? s : 960;
        let o = `group${new Date().getTime()}`;
        const d = t.size != null && t.size !== "" ? Number(t.size) : 0;
        const p = t.fileId != null && t.fileId !== "" ? Number(t.fileId) : 0;
        u.groups.push({
          type: "group",
          bizCode: 0,
          hide: false,
          propertyPanelVisible: true,
          level: 1,
          boxStyle: {
            width: 620,
            "background-color": "#ffffff",
            height: a,
          },
          position: "middle",
          groupName: "模块",
          scenario: "wde",
          components: [
            {
              type: "component",
              sellerEditable: true,
              level: 2,
              boxStyle: {
                rotate: 0,
                "z-index": 0,
                top: 0,
                left: 0,
                width: 620,
                "background-image": t.url,
                height: a,
              },
              picMeta: {
                width: i,
                height: s,
                size: d,
                id: p,
              },
              componentName: "图片组件",
              clipType: "rect",
              imgStyle: {
                top: 0,
                left: 0,
                width: 620,
                height: a,
              },
              isEdit: false,
              componentType: "pic",
              componentId: `component${new Date().getTime()}`,
              groupId: o,
              selected: false,
            },
          ],
          groupId: o,
          id: o,
          bizName: "图文模块",
        });
        l += `<img align="absmiddle" src="${t.url}" style="max-width:750px;"/>`;
        c.push({
          size: "",
          type: "image",
          value: t.url,
        });
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          1000,
        );
      }
      let m = e?.detail_text || [];
      if (f.length === 0 && m && m.length > 0) {
        let e = m.join("<br>");
        let t = `group${new Date().getTime()}`;
        h.groups.push({
          type: "group",
          bizCode: 0,
          hide: false,
          propertyPanelVisible: true,
          level: 1,
          boxStyle: {
            "background-color": "#ffffff",
            width: 620,
            height: 200,
          },
          position: "middle",
          groupName: "模块",
          scenario: "wde",
          components: [
            {
              type: "component",
              level: 2,
              sellerEditable: true,
              boxStyle: {
                rotate: 0,
                "z-index": 0,
                top: 0,
                left: 0,
                width: 620,
                "background-color": "transparent",
                height: 200,
              },
              textStyle: {
                color: "#333333",
                value: e,
                "font-weight": "normal",
                "font-size": 14,
                "font-family": "SimHei, STHeiti",
                "font-style": "normal",
                "text-align": "left",
                "text-decoration": "none",
              },
              componentName: "文字组件",
              componentType: "text",
              componentId: `component${new Date().getTime()}`,
              groupId: t,
              selected: false,
            },
          ],
          groupId: t,
          id: t,
          bizName: "图文模块",
        });
        d = `<p>${e}</p>`;
        p.push({
          size: "",
          type: "text",
          value: e,
        });
      }
      try {
        if (f.length == 0 && m.length == 0) {
          throw new Error("无详情图和详情文本，保留原始内容");
        }
        let e = {};
        if (u.groups.length > 0) {
          e = {
            ...e,
            ...u,
          };
        }
        if (h.groups.length > 0) {
          e = {
            ...e,
            ...h,
          };
        }
        formValues.descRepublicOfSell.descPageCommitParam.templateContent =
          JSON.stringify(e);
        components.descRepublicOfSell.props.value.descPageCommitParam =
          formValues.descRepublicOfSell.descPageCommitParam;
      } catch (C) {
        formValues.desc = l + d;
        formValues.wirelessDesc = c.concat(p);
      }
      let g = false;
      let y = {};
      try {
        let i = Object.keys(e.base_attr);
        if (e?.brandSet_radio == "2") {
          e.base_attr.品牌 = "无品牌";
        }
        if (
          components.catProp.props.dataSource.find(
            (e) => e.name == "p-20000",
          ) &&
          e.base_attr.品牌 &&
          !e.base_attr.品牌.includes("苹果")
        ) {
          let i = components.catProp.props.dataSource.find(
            (e) => e.name == "p-20000",
          );
          let s = e.base_attr.品牌;
          let a = await r(s, t);
          let o = a.data.dataSource.map((e) => e.text);
          let l =
            _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.findSimilarStrIndex(
              o,
              s,
            );
          if (l !== null) {
            formValues.catProp["p-20000"] = a.data.dataSource[l];
          }
          try {
            if (i.async?.childrenUrl?.includes("editType=editTypeLog")) {
              let e = await n(
                "https://item.upload.taobao.com/sell/v2/asyncOpt.htm?" +
                  i.async.childrenUrl.split("?")[1],
              );
              let t = e.components.catProp.props.dataSource.find(
                (e) => e.parent == i.name,
              );
              if (t) {
                components.catProp.props.dataSource.push(t);
              }
            }
          } catch (C) {}
        }
        if (
          components.catProp.props.dataSource.find(
            (e) => e.name == "p-149422948",
          ) &&
          e.base_attr.材质成分
        ) {
          const t = components.catProp.props.dataSource.find(
            (e) => e.name == "p-149422948",
          );
          const n = t.dataSource;
          const r = n.map((e) => e.text);
          const i = splitTaobaoMaterialCompositionParts(e.base_attr.材质成分);
          let s = parseTaobaoMaterialCompositionParts(i, n, r);
          s = normalizeTaobaoMaterialListTo100(s, n);
          if (s.length > 0) {
            formValues.catProp["p-149422948"] = s;
          }
        }
        for (let r of components.catProp.props.dataSource) {
          if (t == "124852006" && r.name.startsWith("p-20000")) {
            continue;
          }
          if (r.name == "p-20000" || r.name == "p-149422948") {
            continue;
          }
          let s = "";
          let a =
            _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.findSimilarStrIndex(
              i,
              r.label,
            );
          if (a === null) {
            continue;
          }
          s = e.base_attr[i[a]];
          let o = [];
          if (!r.dataSource) {
            if (r.uiType == "input") {
              formValues.catProp[r.name] = s;
            } else if (r.uiType == "taoSirProp") {
              try {
                let e;
                if (r.expression) {
                  let t = "";
                  for (let e of r.expression) {
                    if (e.type == "input") {
                      t += "\\d+";
                    } else if (e.type == "operator") {
                      t += "\\" + e.text;
                    }
                  }
                  t += `(${r.units.map((e) => e.text).join("|")})`;
                  e = new RegExp(t);
                } else {
                  e = new RegExp(
                    `(\\d+)(${r.units.map((e) => e.text).join("|")})`,
                  );
                }
                let t = s.match(e);
                if (t) {
                  formValues.catProp[r.name] = t[0];
                } else {
                  let e = s.match(/(\d+)/);
                  if (e) {
                    let t = r.units.find((e) => e.value != -1);
                    formValues.catProp[r.name] =
                      e[1] + (t ? t.text : r.units[0].text);
                  }
                }
              } catch (C) {}
            }
            continue;
          }
          for (let e of r.dataSource) {
            if (r.multiple) {
              let t = s.includes(",") ? s.split(",") : s.split(":");
              if (t.indexOf(e.text) != -1) {
                o.push(e);
              }
            } else {
              let e =
                _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.findSimilarStr(
                  r.dataSource.map((e) => e.text),
                  s,
                );
              if (e !== null) {
                formValues.catProp[r.name] = r.dataSource.find(
                  (t) => t.text == e,
                );
                break;
              }
            }
          }
          if (o.length != 0) {
            formValues.catProp[r.name] = o;
          }
          try {
            if (
              (r.required == 1 || ["产地", "省份"].includes(r.label)) &&
              r.async?.childrenUrl?.includes("editType=editTypeLog")
            ) {
              let e = await n(
                "https://item.upload.taobao.com/sell/v2/asyncOpt.htm?" +
                  r.async.childrenUrl.split("?")[1],
              );
              let t = e.components.catProp.props.dataSource.find(
                (e) => e.parent == r.name,
              );
              if (t) {
                components.catProp.props.dataSource.push(t);
              }
            }
          } catch (C) {}
        }
        for (let e of components.catProp.props.dataSource) {
          if (!formValues.catProp[e.name] && e.required) {
            if (e.dataSource) {
              if (e.multiple) {
                formValues.catProp[e.name] = [e.dataSource[0]];
              } else {
                formValues.catProp[e.name] = e.dataSource[0];
              }
            } else {
              formValues.catProp[e.name] = "000";
            }
          }
        }
        components.catProp.props.value = formValues.catProp;
        this.addSuccessStep("填充基本属性");
        this.progressPopup.showCenterDialog(
          "淘宝搬家",
          "填充基本属性完成,继续填充...",
        );
      } catch (C) {
        this.addErrorStep("填充基本属性", "填充基本属性失败,请重试或联系客服");
      }
      const _ = this._fillSkuAttributes(e, formValues, components, y);
      g = _.sku_none;
      let w = {
        生产许可证编号: "生产许可证",
      };
      for (let [n, r] of Object.entries(w)) {
        if (e.base_attr[n]) {
          e.base_attr[r] = e.base_attr[n];
        }
      }
      let b = [
        "foodPrdLicense",
        "foodFactoryName",
        "foodDesignCode",
        "foodFactorySite",
        "foodFactoryContact",
        "foodMix",
        "foodPlanStorage",
        "foodPeriod",
        "foodProduceDate",
        "foodAdditive",
      ];
      b.forEach((t) => {
        try {
          if (e.base_attr[components[t].props.label]) {
            formValues[t] = e.base_attr[components[t].props.label];
          }
          if (
            components[t].props.label.indexOf("配料") != -1 &&
            !formValues[t]
          ) {
            if (e.base_attr[components[t].props.label]) {
              formValues[t] = e.base_attr.配料表;
            }
          }
        } catch (C) {}
      });
      let v = [];
      if (e.freightTemplateId && e.freightTemplateId !== "0") {
        formValues.tbExtractWay = {
          template: {
            value: e.freightTemplateId,
            orderedSFExpress: false,
          },
          value: ["2"],
        };
        components.tbExtractWay.props.value = formValues.tbExtractWay;
        v.push({
          key: "tbExtractWay",
          value: formValues.tbExtractWay,
        });
        try {
          const t =
            (((components.tbExtractWay || {}).props || {}).subItems || [])[0]
              ?.dataSource || [];
          const n = t.find(
            (t) => String(t && t.value) === String(e.freightTemplateId),
          );
          if (
            n &&
            n.areaDesc &&
            String(n.areaDesc).includes("千克") &&
            components.deliverWeight &&
            components.deliverWeight.props
          ) {
            components.deliverWeight.props.required = true;
            components.deliverWeight.props.visible = true;
            components.deliverWeight.props.value = "1";
            formValues.deliverWeight = "1";
            v.push({
              key: "deliverWeight",
              value: formValues.deliverWeight,
            });
          }
        } catch (C) {}
      }
      try {
        if (components.shippingArea && components.shippingArea.props) {
          components.shippingArea.props.value = {
            type: "1",
            warehouseType: "1",
            value: {
              text: "合肥",
              value: "340100",
            },
          };
          formValues.shippingArea = components.shippingArea.props.value;
          v.push({
            key: "shippingArea",
            value: formValues.shippingArea,
          });
        }
      } catch (C) {}
      try {
        if (
          components.multiDiscountPromotion &&
          components.multiDiscountPromotion.props
        ) {
          let t = Number(e.sku_multi_discount);
          if (!Number.isFinite(t) || t <= 0 || t > 10) {
            t = 9.9;
          }
          components.multiDiscountPromotion.props.value = {
            type: 1,
            value: t,
            enable: true,
          };
          formValues.multiDiscountPromotion =
            components.multiDiscountPromotion.props.value;
          v.push({
            key: "multiDiscountPromotion",
            value: formValues.multiDiscountPromotion,
          });
        }
      } catch (C) {}
      try {
        let t = e?.outerId || e?.productOutId || "";
        if (t) {
          formValues.outerId = t;
          v.push({
            key: "outerId",
            value: formValues.outerId,
          });
        }
      } catch (C) {
        let t = e?.outerId || e?.productOutId || "";
        if (t) {
          formValues.outerId = t;
        }
      }
      if (e.video_url && e.video_radio) {
        let e = 60;
        if (this.progressPopup) {
          this.progressPopup.showCenterDialog("淘宝搬家", "正在上传视频...");
        }
        for (let t = 0; t < e; t++) {
          if (localStorage.getItem("upload_video_complete")) {
            localStorage.removeItem("upload_video_complete");
            break;
          }
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            1000,
          );
        }
      }
      try {
        formValues.mainImagesGroup = {
          images: e.main_img,
        };
        components.mainImagesGroup.props.value = {
          images: e.main_img,
        };
        const t = formValues.sku;
        formValues.sku = t;
        components.sku.props.value = t;
      } catch (C) {}
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        1000,
      );
      localStorage.setItem("Json", JSON.stringify(Json));
      if (v.length) {
        localStorage.setItem("custom_value_list", JSON.stringify(v));
      } else {
        localStorage.removeItem("custom_value_list");
      }
      localStorage.setItem("kdds_taobao_detailData", JSON.stringify(e));
      localStorage.setItem("kdds_taobao_fission_end", "true");
      await this.delDraft();
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
      let k = this.getDraftNum();
      if (k === 10) {
        await this.delDraftFunc();
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
      }
      let S = [];
      for (let e = 0; e < 5; e++) {
        const t = `第${e + 1}次`;
        try {
          let e = $('button:contains("保存草稿")');
          if (!e || e.length === 0) {
            this._logDraftTrace(
              "[初始化]",
              "warn",
              {
                flow: "save_draft",
                round: t,
                step: "click_save_button",
                status: "selector_miss",
                selector: 'button:contains("保存草稿")',
                text: "未找到保存草稿按钮（length=0）",
              },
              S,
            );
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
            continue;
          }
          this._logDraftTrace(
            "[初始化]",
            "log",
            {
              flow: "save_draft",
              round: t,
              step: "click_save_button",
              status: "selector_hit",
              selector: 'button:contains("保存草稿")',
              text: `准备点击保存草稿，草稿数量=${this.getDraftNum()}`,
            },
            S,
          );
          e.click();
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            2000,
          );
          const n = this._findAlertDialogByKeywords([
            "草稿箱最大保存",
            "保存失败，失败原因",
          ]);
          if (n) {
            const e = (n.textContent || "").trim();
            if (e.includes("保存失败，失败原因")) {
              if (
                localStorage.getItem("kdds_taobao_save_draft_reload") === "true"
              ) {
                localStorage.removeItem("kdds_taobao_save_draft_reload");
                throw new Error(
                  `${t}：草稿箱保存失败。弹窗出现未知错误："${e.substring(0, 50)}"`,
                );
              }
              this._logDraftTrace(
                "[初始化]",
                "warn",
                {
                  flow: "save_draft",
                  round: t,
                  step: "handle_full_dialog",
                  status: "reload_page",
                  selector: "alertdialog(保存失败，失败原因)",
                  text: e.substring(0, 50),
                  extra: "set_localStorage=kdds_taobao_save_draft_reload",
                },
                S,
              );
              localStorage.setItem("kdds_taobao_save_draft_reload", "true");
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
              window.location.reload();
              return;
            }
            {
              this._logDraftTrace(
                "[初始化]",
                "warn",
                {
                  flow: "save_draft",
                  round: t,
                  step: "handle_full_dialog",
                  status: "need_delete_and_retry",
                  selector: "alertdialog(草稿箱最大保存)",
                  text: e.substring(0, 50),
                },
                S,
              );
              const r =
                this._findDialogButton(n, "删除") || this._findDialogButton(n);
              if (r) {
                r.click();
              }
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                800,
              );
              await this.delDraftFunc();
              await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
                1500,
              );
              continue;
            }
          }
          const r = 10000;
          const i = 500;
          let s = 0;
          while (s < r) {
            const { element: e, selector: t } = this._getDraftStateElement();
            const n = e ? e.textContent.trim() : "";
            if (!n.includes("正在保存")) {
              break;
            }
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
              i,
            );
            s += i;
          }
          const { element: a, selector: o } = this._getDraftStateElement();
          const l = a ? a.textContent.trim() : "";
          const c =
            l.startsWith("最后保存于") ||
            l.startsWith("自动保存于") ||
            l.includes("最后保存于") ||
            l.includes("自动保存于");
          if (!a || !c) {
            this._logDraftTrace(
              "[初始化]",
              "warn",
              {
                flow: "save_draft",
                round: t,
                step: "check_save_state",
                status: "state_mismatch",
                selector: o,
                text: `${l || "(元素不存在)"}，waited=${s}ms`,
              },
              S,
            );
            await this.delDraft();
            await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
            continue;
          }
          const u = await this._ensureDraftListOpen(2500);
          if (!u.opened) {
            this._logDraftTrace(
              "[初始化]",
              "warn",
              {
                flow: "save_draft",
                round: t,
                step: "open_draft_panel",
                status: "selector_miss",
                selector: "draft_panel_button_candidates",
                text: "state-text已成功但草稿面板未成功打开",
                extra: `${this._buildDraftOverlaySnapshot()};openPanelSelector=${u.selector};waited=${u.waited || 0}`,
              },
              S,
            );
            continue;
          }
          const d = this._getDraftListItem();
          const p = d.element;
          if (!p) {
            this._logDraftTrace(
              "[初始化]",
              "warn",
              {
                flow: "save_draft",
                round: t,
                step: "select_draft_item",
                status: "selector_miss",
                selector: "draft_item_candidates",
                text: "草稿面板已打开但未找到可点击草稿标题",
                extra: this._buildDraftOverlaySnapshot(),
              },
              S,
            );
            continue;
          }
          p.click();
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
            300,
          );
          const { dialog: h, waited: f } =
            await this._waitForLoadDraftDialog(2500);
          if (!h) {
            this._logDraftTrace(
              "[初始化]",
              "warn",
              {
                flow: "save_draft",
                round: t,
                step: "confirm_load_draft",
                status: "dialog_not_open",
                selector: 'alertdialog("加载草稿将覆盖页面上您已编辑的内容")',
                text: "点击草稿标题后未出现加载草稿确认弹窗",
                extra: `${this._buildDraftOverlaySnapshot()};waited=${f}`,
              },
              S,
            );
            continue;
          }
          const m =
            this._findDialogButton(h, "加载草稿") ||
            (h ? this._findDialogButton(h) : null) ||
            ($('button:contains("加载草稿")').length > 0
              ? $('button:contains("加载草稿")')[0]
              : null);
          if (!m) {
            this._logDraftTrace(
              "[初始化]",
              "warn",
              {
                flow: "save_draft",
                round: t,
                step: "confirm_load_draft",
                status: "selector_miss",
                selector: 'alertdialog("加载草稿将覆盖页面上您已编辑的内容")',
                text: "确认弹窗已出现但未找到加载草稿按钮",
                extra: this._buildDraftOverlaySnapshot(),
              },
              S,
            );
            continue;
          }
          m.click();
          return;
        } catch (C) {
          const e = C.stack ? C.stack.split("\n")[1]?.trim() : "无";
          this._logDraftTrace(
            "[初始化]",
            "error",
            {
              flow: "save_draft",
              round: t,
              step: "exception",
              status: "exception",
              selector: "-",
              text: `message=${C.message} stack=${e}`,
            },
            S,
          );
          if (
            ((C && C.message) || "").includes(
              "草稿箱保存失败。弹窗出现未知错误",
            )
          ) {
            throw C;
          }
          await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep();
        }
      }
      const x = S.length > 0 ? S.join(" | ") : "无详细记录";
      this.addErrorStep(
        "保存草稿",
        "保存草稿失败。当前草稿数量：" +
          this.getDraftNum() +
          "。请删除草稿箱多余部分再尝试保存或联系客服",
      );
      localStorage.removeItem("Json");
      localStorage.removeItem("custom_value");
      localStorage.removeItem("custom_img");
      localStorage.removeItem("kdds_taobao_detailData");
      localStorage.removeItem("kdds_taobao_fission_end");
      throw new Error(
        "保存草稿出错了,当前草稿数量：" +
          this.getDraftNum() +
          "，失败详情：" +
          x,
      );
    };
    async function n(e) {
      let t = {
        global: Json.models.global,
        title: "",
        globalStock: {
          value: "globalStock_0",
        },
        catProp: formValues.catProp,
      };
      let n = new Headers();
      n.append("content-type", "application/x-www-form-urlencoded");
      let r = new URLSearchParams();
      r.append("jsonBody", JSON.stringify(t));
      r.append("startTraceId", Json.models.global.gpfRenderTrace);
      return new Promise((t, i) => {
        fetch(e, {
          method: "POST",
          body: r,
          headers: n,
        })
          .then((e) => e.json())
          .then((e) => t(e));
      });
    }
    async function r(e, t) {
      const n = t ?? null;
      if (!n) {
        return Promise.reject(new Error("catId 为空"));
      }
      let r = `https://item.upload.taobao.com/sell/v2/asyncOpt.htm?optType=taobaoBrandQuery&queryType=query&catId=${n}`;
      let i = new Headers();
      i.append("content-type", "application/x-www-form-urlencoded");
      let s = new URLSearchParams();
      s.append("keyword", e);
      s.append("pid", "p-20000");
      s.append("queryType", "query");
      s.append("startTraceId", Json.models.global.gpfRenderTrace);
      return new Promise((e, t) => {
        fetch(r, {
          method: "POST",
          body: s,
          headers: i,
        })
          .then((e) => e.json())
          .then((t) => e(t));
      });
    }
  }
  _blockUserClick() {
    if (!this._clickBlocker) {
      this._clickBlocker = (e) => {
        if (e.isTrusted) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      };
      document.addEventListener("click", this._clickBlocker, true);
      document.addEventListener("mousedown", this._clickBlocker, true);
      document.addEventListener("mouseup", this._clickBlocker, true);
    }
  }
  _unblockUserClick() {
    if (this._clickBlocker) {
      document.removeEventListener("click", this._clickBlocker, true);
      document.removeEventListener("mousedown", this._clickBlocker, true);
      document.removeEventListener("mouseup", this._clickBlocker, true);
      this._clickBlocker = null;
    }
  }
  _getSaveDraftButtonElement() {
    const e = $('button:contains("保存草稿")');
    if (e && e.length > 0) {
      return e[0];
    } else {
      return null;
    }
  }
  _getDraftActionGroup() {
    const e = this._getSaveDraftButtonElement();
    if (e) {
      const t = e.closest(".next-btn-group") || e.parentElement;
      if (t) {
        return t;
      }
    }
    return document.querySelector('.next-btn-group, [class*="next-btn-group"]');
  }
  _getDraftStateElement() {
    const e = this._getDraftActionGroup();
    const t = (e && e.parentElement) || document;
    const n = [
      'span[class*="stateText-"]',
      '[class*="stateText-"]',
      ".state-text",
      ".stateText",
      '[class*="stateInfo-"] [class*="stateText-"]',
      '[class*="stateInfo-"] span',
    ];
    for (const s of n) {
      const e = t.querySelector(s) || document.querySelector(s);
      if (e && e.textContent && e.textContent.trim()) {
        return {
          element: e,
          selector: s,
        };
      }
    }
    const r = Array.from(t.querySelectorAll("span"));
    const i = r.find((e) => {
      const t = (e.textContent || "").trim();
      return (
        t.includes("最后保存于") ||
        t.includes("自动保存于") ||
        t.includes("正在保存")
      );
    });
    if (i) {
      return {
        element: i,
        selector: "text-fallback(span)",
      };
    } else {
      return {
        element: null,
        selector: "none",
      };
    }
  }
  _findAlertDialogByKeywords(e = []) {
    const t = Array.from(
      document.querySelectorAll(
        '.next-overlay-wrapper.opened [role="alertdialog"], [role="alertdialog"]',
      ),
    );
    return (
      t.find((t) => {
        const n = (t.textContent || "").trim();
        return e.some((e) => n.includes(e));
      }) || null
    );
  }
  _findDialogButton(e, t = "") {
    if (!e) {
      return null;
    }
    const n = e.querySelector(".next-dialog-footer");
    if (!n) {
      return null;
    }
    const r = Array.from(n.querySelectorAll("button"));
    if (t) {
      const e = r.find((e) => (e.textContent || "").trim().includes(t));
      if (e) {
        return e;
      }
    }
    return n.querySelector(
      "button.next-btn-primary, .next-btn-primary, button",
    );
  }
  _getDraftPanelButton() {
    const e = this._getDraftActionGroup();
    const t = [
      ".next-btn-group button i.next-icon-email",
      '[class*="next-btn-group"] button i.next-icon-email',
      "#struct-buttons button i.next-icon-email",
      ".draft-list-btn",
      '[class*="draft-list-btn"]',
      "button i.next-icon-email",
    ];
    for (const n of t) {
      const t = (e && e.querySelector(n)) || document.querySelector(n);
      if (!t) {
        continue;
      }
      const r = t.tagName === "BUTTON" ? t : t.closest("button");
      if (r) {
        return {
          element: r,
          selector: n,
        };
      }
    }
    return {
      element: null,
      selector: "none",
    };
  }
  _getDraftListOverlay() {
    const e = [
      '.next-overlay-wrapper.opened .next-overlay-inner[class*="draftList-"]',
      '.next-overlay-inner[class*="draftList-"]',
      '.next-overlay-wrapper.opened [class*="draftListContent-"]',
      ".next-overlay-wrapper.opened div.items",
    ];
    for (const t of e) {
      const e = document.querySelector(t);
      if (e) {
        return e;
      }
    }
    return null;
  }
  _getDraftListItem() {
    const e = this._getDraftListOverlay();
    const t = e || document;
    const n = [
      '[class*="draftListItem-"] [class*="draftItemName-"]',
      '[class*="draftItemName-"]',
      '[class*="draftListItem-"]',
      '[class*="draftListItemWrap-"] > div',
      "div.items .draft-item",
      'div.items [class*="draft-item"]',
      "div.items > div > div",
    ];
    for (const r of n) {
      const e = Array.from(t.querySelectorAll(r)).filter(
        (e) => e && (e.textContent || "").trim().length > 0,
      );
      if (e.length > 0) {
        return {
          element: e[0],
          selector: r,
        };
      }
    }
    return {
      element: null,
      selector: "none",
    };
  }
  async _ensureDraftListOpen(e = 2500) {
    const t = this._getDraftListOverlay();
    if (t) {
      return {
        opened: true,
        selector: "already_open",
        viaClick: false,
      };
    }
    const n = this._getDraftPanelButton();
    if (!n.element) {
      return {
        opened: false,
        selector: "draft_panel_button_candidates",
        viaClick: false,
      };
    }
    n.element.click();
    const r = 200;
    let i = 0;
    while (i < e) {
      if (this._getDraftListOverlay()) {
        return {
          opened: true,
          selector: n.selector,
          viaClick: true,
          waited: i,
        };
      }
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        r,
      );
      i += r;
    }
    return {
      opened: false,
      selector: n.selector,
      viaClick: true,
      waited: i,
    };
  }
  async _waitForLoadDraftDialog(e = 2500) {
    const t = 200;
    let n = 0;
    while (n < e) {
      const e = this._findAlertDialogByKeywords([
        "加载草稿将覆盖页面上您已编辑的内容",
      ]);
      if (e) {
        return {
          dialog: e,
          waited: n,
        };
      }
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        t,
      );
      n += t;
    }
    return {
      dialog: null,
      waited: n,
    };
  }
  _getDraftDeleteButton(e = false) {
    const t = this._getDraftListOverlay();
    const n = t || document;
    const r = [
      'a[class*="draftItemDelete-"]',
      '[class*="draftItemDelete-"]',
      "div.items .draft-item a.delete",
      'div.items [class*="draft-item"] a.delete',
      'div.items .draft-item a[class*="delete"]',
      'div.items [class*="draft-item"] a[class*="delete"]',
    ];
    for (const s of r) {
      const t = Array.from(n.querySelectorAll(s)).filter((e) => !!e);
      if (t.length > 0) {
        if (e) {
          return t[0];
        } else {
          return t[t.length - 1];
        }
      }
    }
    const i = Array.from(n.querySelectorAll("a,button,span,div")).find(
      (e) => (e.textContent || "").trim() === "删除",
    );
    return i || null;
  }
  _buildDraftOverlaySnapshot() {
    try {
      const e = document.querySelectorAll(
        ".next-overlay-wrapper.opened",
      ).length;
      const t = document.querySelectorAll(
        '.next-overlay-inner[class*="draftList-"]',
      ).length;
      const n = document.querySelectorAll(
        '[class*="draftListItem-"], div.items .draft-item, div.items [class*="draft-item"]',
      ).length;
      const r = Array.from(document.querySelectorAll('[role="alertdialog"]'));
      const i = r.length;
      const s = r.filter((e) =>
        (e.textContent || "").includes("加载草稿将覆盖页面上您已编辑的内容"),
      ).length;
      const a = r
        .flatMap((e) => Array.from(e.querySelectorAll("button")))
        .filter((e) =>
          (e.textContent || "").trim().includes("加载草稿"),
        ).length;
      const o = $('button:contains("保存草稿")').length;
      const l = document.querySelectorAll(
        '.next-btn-group button i.next-icon-email, [class*="next-btn-group"] button i.next-icon-email',
      ).length;
      return `openedOverlays=${e};draftListOverlays=${t};draftListItems=${n};alertDialogs=${i};loadDraftDialogs=${s};loadDraftBtns=${a};saveDraftBtns=${o};panelBtns=${l}`;
    } catch (e) {
      return `snapshot_error=${e?.message || "unknown"}`;
    }
  }
  _formatDraftTrace(
    e = "",
    {
      flow: t = "save_draft",
      round: n = "-",
      step: r = "-",
      status: i = "info",
      selector: s = "-",
      text: a = "",
      extra: o = "",
    } = {},
  ) {
    const l = (a || "").replace(/\s+/g, " ").trim().slice(0, 120) || "-";
    const c = o ? ` extra=${o}` : "";
    const u = e ? `${e} ` : "";
    return `${u}[草稿追踪] flow=${t} round=${n} step=${r} status=${i} selector=${s || "-"} text="${l}"${c}`;
  }
  _logDraftTrace(e = "", t = "log", n = {}, r = null) {
    const i = this._formatDraftTrace(e, n);
    if (Array.isArray(r)) {
      r.push(i);
    }
    return i;
  }
  getDraftNum() {
    let e = "";
    const t = this._getDraftActionGroup();
    if (t) {
      const n = t.querySelector("i.next-icon-email");
      const r = n ? n.closest("button") : t.querySelector("button");
      if (r) {
        const t = Array.from(r.querySelectorAll("span"));
        const n = t.find((e) => /^\d+$/.test((e.textContent || "").trim()));
        if (n) {
          e = (n.textContent || "").trim();
        }
      }
    }
    if (!e) {
      let t = $('button:contains("保存草稿")');
      let n = t.parents(":nth(1)").find("div.tips");
      e =
        n.html() && n.html().match(/\d+/)
          ? n.html().match(/\d+/)[0]
          : t.parents(":nth(1)").find("button span:nth(0)").text();
    }
    const n = parseInt(e, 10);
    if (isNaN(n)) {
      return 0;
    } else {
      return n;
    }
  }
  async delDraftFunc(e = false) {
    const t = await this._ensureDraftListOpen(2500);
    if (!t.opened) {
      return;
    }
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      1200,
    );
    const n = this._getDraftDeleteButton(e);
    if (n) {
      n.click();
    }
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      1200,
    );
    const r = this._findAlertDialogByKeywords(["确定删除该草稿"]);
    const i = this._findDialogButton(r, "删除") || this._findDialogButton(r);
    if (i) {
      i.click();
    }
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
      2000,
    );
    await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.waitElementGone(
      '.next-overlay-wrapper.opened [role="alertdialog"] .next-dialog-footer .next-btn-primary',
    );
  }
  async delDraft(e = false) {
    let t = this.getDraftNum();
    if (t === 10) {
      for (let n = 0; n < 3; n++) {
        await this.delDraftFunc(e);
        await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
          2000,
        );
        t = this.getDraftNum();
        if (t !== 10) {
          break;
        }
      }
    }
  }
  async getPicturecenterStorage() {
    await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.picturecenter.console.user.storage.query",
        v: "1.0",
        data: {},
        method: "GET",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    let e = true;
    return e;
  }
  async getPublisherProductData(e, t) {
    try {
      let n =
        await _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__.default.getProductByPlatformId(
          t,
          e,
        );
      if (!n?.title && t === "taobao") {
        t = "tmall";
        n =
          await _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__.default.getProductByPlatformId(
            t,
            e,
          );
      }
      return n;
    } catch (n) {
      return null;
    }
  }
  static async loadDefaultForm() {
    if (!TaobaoPublisher._cachedDefaultForm) {
      TaobaoPublisher._loadingPromise ||= (async () => {
        const e = {
          priceTypes: 1,
          type: 1,
          multiplier: 1,
          addition: 0,
          priceType: 2,
          skuUpload: true,
          videoUpload: true,
          md5Value: false,
          skuFilter: "",
          stock: "999",
          productCode: "1",
          specCode: "0",
          freightTemplate: "",
          deliveryTime: "2",
          freightvalue: "",
          shelfMethod: "放入仓库",
          folderId: "0",
          folderName: ["全部图片"],
          folderPath: "全部图片",
        };
        try {
          const t =
            await _goods_manager_application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_12__.default.getCateryData(
              "taobao",
            );
          TaobaoPublisher._cachedDefaultForm =
            t && typeof t === "object"
              ? {
                  ...e,
                  ...t,
                }
              : e;
        } catch (t) {
          TaobaoPublisher._cachedDefaultForm = e;
        }
      })();
      await TaobaoPublisher._loadingPromise;
    }
  }
  static get DEFAULT_SELECT_CATERY_FORM() {
    if (TaobaoPublisher._cachedDefaultForm) {
      return TaobaoPublisher._cachedDefaultForm;
    } else {
      return null;
    }
  }
  async getVideoList() {
    let e = {
      hideInvalidVideo: false,
      name: "",
      pageNum: 1,
      pageSize: 20,
      channels: "[]",
      keyWord: "",
      appKey: "38829",
      type: "mobile",
    };
    let t = await new Promise((t, n) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.seller.content.material.list",
        v: "1.0",
        data: e,
        method: "GET",
        jsonp: true,
        callback: (e) => {
          if (e && e.state) {
            t(e);
          } else {
            n({
              error: new Error(
                "视频查询API响应失败: " + (e?.msg || "未知错误"),
              ),
              response: e,
            });
          }
        },
      });
    });
    return t;
  }
  async uploadVideo(e, t) {
    e = e.replace("http://", "https://");
    let n = (await this.checkVideoRedirect(e)) || e;
    let r =
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.Browser_axios_blob(
        n,
      );
    if (!r) {
      throw new Error("视频下载为空，检查视频地址是否已失效");
    }
    const i = await r.arrayBuffer();
    let s = r.size;
    const a = await (0,
    _goods_manager_utils_crypto__WEBPACK_IMPORTED_MODULE_18__.Iu)(i);
    let o = await this.videoUploadInit(s, t);
    let {
      fileId: l,
      requestId: c,
      uploadId: u,
      uploadUrlList: d,
      publicKey: p,
    } = o?.data?.model;
    const h = JSON.stringify({
      md5: a,
      fileSize: s,
    });
    const f = (0, _goods_manager_utils_crypto__WEBPACK_IMPORTED_MODULE_18__.iR)(
      h,
      p,
    );
    let m;
    let g = await this.videoSecondUpload(f, c, u);
    let y = g?.data?.model?.secondUpload;
    y = this.toBool(y);
    if (y) {
      l = g.data.model.fileId;
      m = g.data.model.ossUrl;
    } else {
      let e = [];
      for (let n = 0; n < d.length; n++) {
        let t = d[n].url.replace("http://", "https://");
        let i = r.slice(n * 1024 * 1024 * 2, (n + 1) * 1024 * 1024 * 2);
        let { md5: s } = await this.putVideoToOss(t, i);
        e.push(
          JSON.stringify({
            partNumber: n + 1,
            md5: s.replaceAll('"', ""),
          }),
        );
      }
      let t = await this.videoUploadComplete(u, e);
      l = t.model.fileId;
      m = t.model.ossUrl;
    }
    await this.aiprocessApiUploadtoken();
    let _;
    let w = await this.aiprocessApiJobSubmit(l);
    let { jobId: b, outerId: v } = w.data;
    await this.aiprocessApiStats(l, b);
    while (1) {
      _ = await this.aiprocessApiJobQuery(l, b);
      if (_?.data?.results) {
        let e = _?.data?.results || [];
        if (e.length > 0 && e[0]?.success === "true") {
          break;
        }
      }
      await _goods_manager_utils_web_webUtils__WEBPACK_IMPORTED_MODULE_15__.sleep(
        3000,
      );
    }
    let k = _.data.results[0].value;
    let S = JSON.parse(k);
    await this.aiprocessApiStats2(l, b, k);
    let x = {
      height: S.height,
      width: S.width,
      url: S.images[0],
    };
    await this.sellerContentVideoPublish(l, t, x);
  }
  async videoUploadInit(e, t) {
    let n = {
      bizCode: "s_upload_tbs_vsucai",
      fileSize: e,
      mimeType: "video/mp4",
      localFileName: t,
      sdkVersion: "0.6.0-beta.12",
    };
    let r = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.video.upload.init.taobao",
        v: "1.0",
        data: n,
        method: "GET",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return r;
  }
  async videoSecondUpload(e, t, n) {
    let r = {
      bizCode: "s_upload_tbs_vsucai",
      authorization: e,
      requestId: t,
      uploadId: n,
      sdkVersion: "0.6.0-beta.12",
    };
    let i = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.video.second.upload.taobao",
        v: "1.0",
        data: r,
        method: "POST",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return i;
  }
  async putVideoToOss(e, t) {
    return new Promise((n, r) => {
      const i = new XMLHttpRequest();
      i.open("PUT", e, true);
      i.onreadystatechange = function () {
        if (i.readyState === 4) {
          if (i.status >= 200 && i.status < 300) {
            const e = i.getResponseHeader("Etag");
            n({
              data: i.response,
              md5: e,
              xhr: i,
            });
          } else {
            r(new Error(i.statusText));
          }
        }
      };
      i.onerror = function () {
        r(new Error("网络错误"));
      };
      i.send(t);
    });
  }
  async videoUploadComplete(e, t) {
    let n = {
      bizCode: "s_upload_tbs_vsucai",
      uploadId: e,
      partList: JSON.stringify(t),
      sdkVersion: "0.6.0-beta.12",
    };
    let r = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.video.upload.complete.taobao",
        v: "1.0",
        data: n,
        method: "POST",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return r;
  }
  async aiprocessApiUploadtoken() {
    let e = {
      bizLine: "tbs_vsucai",
      sdkVersion: "1.4.2",
    };
    let t = await new Promise((t, n) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.cp.aiprocess.api.uploadtoken",
        v: "1.0",
        data: e,
        method: "POST",
        jsonp: true,
        callback: (e) => {
          if (e && e.state) {
            t(e);
          } else {
            n({
              error: new Error("API响应失败: " + (e?.msg || "未知错误")),
              response: e,
            });
          }
        },
      });
    });
    return t;
  }
  async aiprocessApiJobSubmit(e) {
    let t = {
      bizLine: "tbs_vsucai",
      fileId: e,
      mediaType: "VIDEO",
      functions: JSON.stringify([
        {
          code: "intelligent_cover_rec",
          extraInput: {
            selectNum: 1,
            algoMode: "light",
          },
        },
      ]),
      sdkVersion: "1.4.2",
    };
    let n = await new Promise((e, n) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.cp.aiprocess.api.job.submit",
        v: "1.0",
        data: t,
        method: "POST",
        jsonp: true,
        callback: (t) => {
          if (t && t.state) {
            e(t);
          } else {
            n({
              error: new Error("API响应失败: " + (t?.msg || "未知错误")),
              response: t,
            });
          }
        },
      });
    });
    return n;
  }
  async aiprocessApiStats(e, t) {
    let n = {
      action: "submited",
      bizLine: "tbs_vsucai",
      from: "",
      edgeType: "cloud",
      fileId: e,
      jobId: t,
      extraData: "",
      calcResultCode: "",
      funcCodes: "intelligent_cover_rec",
      adoptFuncCodes: "intelligent_cover_rec",
      rtInMs: "",
      edgeCalcResult: '""',
      pageUrl:
        "https://myseller.taobao.com/home.htm/material-center/mine-material/sucai-video",
      os: "Windows",
      osVersion: "10",
      browser: "Chrome",
      browserVersion: "136.0.0.0",
      sdkVersion: "1.4.2",
    };
    let r = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.cp.aiprocess.api.stats",
        v: "1.0",
        data: n,
        method: "POST",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return r;
  }
  async aiprocessApiJobQuery(e, t) {
    let n = {
      fileId: e,
      jobId: t,
      bizLine: "tbs_vsucai",
    };
    let r = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.cp.aiprocess.api.job.query",
        v: "1.0",
        data: n,
        method: "POST",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return r;
  }
  async aiprocessApiStats2(e, t, n) {
    let r = {
      action: "processed",
      bizLine: "tbs_vsucai",
      from: "",
      edgeType: "cloud",
      fileId: e,
      jobId: t,
      extraData: "",
      calcResultCode: "TRUE",
      funcCodes: "intelligent_cover_rec",
      adoptFuncCodes: "intelligent_cover_rec",
      rtInMs: "4250",
      edgeCalcResult: n,
      pageUrl:
        "https://myseller.taobao.com/home.htm/material-center/mine-material/sucai-video",
      os: "Windows",
      osVersion: "10",
      browser: "Chrome",
      browserVersion: "136.0.0.0",
      sdkVersion: "1.4.2",
    };
    let i = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.cp.aiprocess.api.stats",
        v: "1.0",
        data: r,
        method: "POST",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return i;
  }
  async sellerContentVideoPublish(e, t, n) {
    let r = function (e = 12) {
      return Math.floor(Math.random() * Math.pow(10, e));
    };
    let i = {
      ugc_scene: "pcWe",
      umi_pub_session: r(14),
    };
    let s = {
      triggerName: "submit",
      formName: "tb_seller_vsucai_publish",
      from: "sucai_video",
      serverData: {
        __native_uuid__: r(14),
      },
      data: {
        userRole: "seller",
        publishType: "video",
        title: t,
        media: [
          {
            fileId: e,
            title: t,
            mediaType: "video",
          },
          {
            height: n.height,
            url: n.url,
            width: n.width,
            mediaType: "cover",
          },
        ],
        item: [],
      },
    };
    let a = {
      request: JSON.stringify(s),
      params: JSON.stringify(i),
    };
    let o = await new Promise((e, t) => {
      (0, _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_13__.ML)({
        api: "mtop.taobao.seller.content.video.publish",
        v: "1.0",
        data: a,
        method: "POST",
        jsonp: true,
        callback: (n) => {
          if (n && n.state) {
            e(n);
          } else {
            t({
              error: new Error("API响应失败: " + (n?.msg || "未知错误")),
              response: n,
            });
          }
        },
      });
    });
    return o;
  }
}
(0,
_Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__.A)(
  TaobaoPublisher,
  "_cachedDefaultForm",
  null,
);
(0,
_Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__.A)(
  TaobaoPublisher,
  "_loadingPromise",
  null,
);
(0,
_Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__.A)(
  TaobaoPublisher,
  "LOCALSTORAGE_KEYS",
  {
    DETAILDATA: "kdds_taobao_detailData",
    FISSION_END: "kdds_taobao_fission_end",
    CLOSE_LOAD: "kdds_taobao_close_load",
    MOVE_DETAILS: "kdds_taobao_move_details",
    DEBUG_DETAILS: "kdds_taobao_debug_details",
    PROGRESS_DIALOG_STATE: "kdds_taobao_progress_dialog_state",
    CLOSE_LOAD_IMG: "kdds_taobao_close_load_img",
  },
);
(0,
_Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__.A)(
  TaobaoPublisher,
  "DEBUG_MODE",
  false,
);
(0,
_Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__.A)(
  TaobaoPublisher,
  "DEBUG_SKIP_DRAFT_NAVIGATION",
  true,
);
(0,
_Volumes_dji_work_cj2025_web_node_modules_babel_runtime_helpers_esm_defineProperty_js__WEBPACK_IMPORTED_MODULE_20__.A)(
  TaobaoPublisher,
  "skuSpecSynonymMap",
  {
    common: {
      颜色: ["颜色分类", "规格", "款式"],
      尺码: ["尺寸", "型号", "规格"],
    },
    pinduoduo: {
      颜色: "规格",
      尺码: "型号",
    },
    tmall: {},
    taobao: {},
    jd: {},
  },
);
exports.A = TaobaoPublisher;

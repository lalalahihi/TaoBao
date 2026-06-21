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
var _base_BaseCollector_js__WEBPACK_IMPORTED_MODULE_8__ = require("./3163.js");
var _models_ProductData_js__WEBPACK_IMPORTED_MODULE_9__ = require("./9762.js");
var _application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_10__ = require("./5250.js");
var _utils_utilsTaobao__WEBPACK_IMPORTED_MODULE_11__ = require("./2224.js");
var _utils_utilsUrl__WEBPACK_IMPORTED_MODULE_12__ = require("./491.js");
function normalize1688CanBookCount(e) {
  if (e == null) {
    return 200;
  }
  if (typeof e === "string" && e.trim() === "") {
    return 200;
  }
  const t = Number(e);
  if (Number.isFinite(t)) {
    if (t === 0) {
      return 0;
    } else {
      return Math.max(0, Math.trunc(t));
    }
  } else {
    return 200;
  }
}
function clone1688PieceWeightScale(e) {
  if (e == null || typeof e !== "object") {
    return null;
  }
  const t = e;
  const n = t.columnList;
  const r = t.pieceWeightScaleInfo;
  const i = Array.isArray(n)
    ? n.map((e) =>
        e && typeof e === "object"
          ? {
              ...e,
            }
          : {},
      )
    : [];
  const s = Array.isArray(r)
    ? r.map((e) =>
        e && typeof e === "object"
          ? {
              ...e,
            }
          : {},
      )
    : [];
  if (i.length === 0 && s.length === 0) {
    return null;
  } else {
    return {
      columnList: i,
      pieceWeightScaleInfo: s,
    };
  }
}
function freightKgToGramsInt(e) {
  const t = Number(e);
  if (!Number.isFinite(t) || t <= 0) {
    return null;
  } else {
    return Math.round(t * 1000);
  }
}
function normalizePieceWeightScaleRowWeightGram(e) {
  const t = Number(e);
  if (Number.isFinite(t)) {
    return Math.round(Math.max(0, t));
  } else {
    return 0;
  }
}
function isValidPieceWeightScaleMatrixPayload(e) {
  return (
    !!e &&
    !!Array.isArray(e.pieceWeightScaleInfo) &&
    !!(e.pieceWeightScaleInfo.length > 0)
  );
}
const PIECE_WEIGHT_ITEM_MODE_COLUMN_LIST = [
  {
    label: "长(cm)",
    name: "length",
    precision: 2,
  },
  {
    label: "宽(cm)",
    name: "width",
    precision: 2,
  },
  {
    label: "高(cm)",
    name: "height",
    precision: 2,
  },
  {
    label: "体积(cm³)",
    name: "volume",
    precision: 3,
  },
  {
    label: "重量(g)",
    name: "weight",
    precision: 0,
  },
];
function buildSyntheticSkuDimensionColumns(e) {
  const t = [];
  if (Array.isArray(e)) {
    e.forEach((e, n) => {
      t.push({
        label: String(e ?? ""),
        name: `sku${n + 1}`,
        precision: 0,
      });
    });
    return t;
  } else {
    return t;
  }
}
function buildSyntheticColumnListForSkuWeight(e) {
  return [
    ...buildSyntheticSkuDimensionColumns(e),
    {
      label: "长(cm)",
      name: "length",
      precision: 2,
    },
    {
      label: "宽(cm)",
      name: "width",
      precision: 2,
    },
    {
      label: "高(cm)",
      name: "height",
      precision: 2,
    },
    {
      label: "体积(cm³)",
      name: "volume",
      precision: 3,
    },
    {
      label: "重量(g)",
      name: "weight",
      precision: 0,
    },
  ];
}
function getSkuKeyPartsForPieceWeight(e, t) {
  if (!e || typeof e !== "object") {
    return null;
  }
  if (Object.prototype.hasOwnProperty.call(e, t)) {
    const n = e[t];
    if (Array.isArray(n)) {
      return n;
    } else {
      return null;
    }
  }
  const n = Number(t);
  if (Number.isFinite(n) && Object.prototype.hasOwnProperty.call(e, n)) {
    const t = e[n];
    if (Array.isArray(t)) {
      return t;
    } else {
      return null;
    }
  }
  return null;
}
function finalizePieceWeightScaleFromApiPayload(e) {
  const t = Array.isArray(e.columnList)
    ? e.columnList.map((e) =>
        e && typeof e === "object"
          ? {
              ...e,
            }
          : {},
      )
    : [];
  const n = (e.pieceWeightScaleInfo || []).map((e) => {
    if (!e || typeof e !== "object") {
      return {};
    }
    const t = {
      ...e,
    };
    if (t.skuId != null) {
      t.skuId = String(t.skuId);
    }
    if (Object.prototype.hasOwnProperty.call(t, "weight")) {
      t.weight = normalizePieceWeightScaleRowWeightGram(t.weight);
    }
    return t;
  });
  return {
    columnList: t,
    pieceWeightScaleInfo: n,
  };
}
function buildPieceWeightScaleInfoFromSkuWeight(e, t, n) {
  const r = [];
  if (!e || typeof e !== "object") {
    return r;
  }
  for (const i of Object.keys(e)) {
    const s = String(i);
    const a = freightKgToGramsInt(e[i]);
    if (a == null) {
      continue;
    }
    const o = {
      skuId: s,
      weight: a,
    };
    const l = getSkuKeyPartsForPieceWeight(t, s);
    if (Array.isArray(n) && l && l.length) {
      n.forEach((e, t) => {
        const n = `sku${t + 1}`;
        const r = l[t];
        if (r !== undefined && r !== null) {
          o[n] = r;
        }
      });
    }
    r.push(o);
  }
  return r;
}
function resolve1688PieceWeightScalePurchasePayload(e, t, n) {
  const r = e?.detailDescription;
  const i = r && typeof r === "object" ? r.freightInfo : null;
  const s = r && typeof r === "object" ? r.pieceWeightScale : null;
  const a = clone1688PieceWeightScale(s);
  if (isValidPieceWeightScaleMatrixPayload(a)) {
    const { columnList: e, pieceWeightScaleInfo: t } =
      finalizePieceWeightScaleFromApiPayload(a);
    return {
      applyMode: "sku",
      weightSource: "pieceWeightScale",
      columnList: e,
      pieceWeightScaleInfo: t,
    };
  }
  const o = i && typeof i === "object" ? i.unitWeight : undefined;
  const l = freightKgToGramsInt(o);
  if (l != null) {
    return {
      applyMode: "item",
      weightSource: "unitWeight",
      columnList: PIECE_WEIGHT_ITEM_MODE_COLUMN_LIST.map((e) => ({
        ...e,
      })),
      pieceWeightScaleInfo: [
        {
          weight: l,
        },
      ],
    };
  }
  const c = i && typeof i === "object" ? i.skuWeight : null;
  if (c && typeof c === "object" && Object.keys(c).length > 0) {
    const e = buildPieceWeightScaleInfoFromSkuWeight(c, t, n);
    if (e.length === 0) {
      return null;
    } else {
      return {
        applyMode: "sku",
        weightSource: "skuWeight",
        columnList: buildSyntheticColumnListForSkuWeight(n).map((e) => ({
          ...e,
        })),
        pieceWeightScaleInfo: e,
      };
    }
  }
  return null;
}
class Alibaba1688Collector
  extends _base_BaseCollector_js__WEBPACK_IMPORTED_MODULE_8__.A
{
  constructor() {
    super();
    this.platform = "1688";
    this.platformName = "阿里巴巴1688";
    this.supportedDomains = ["detail.1688.com"];
    this.apiEnabled = true;
  }
  canCollect(e) {
    const t = [
      /detail\.1688\.com\/offer\/\d+\.html/,
      /m\.1688\.com\/offer\/\d+\.html/,
      /app\.1688\.com\/offer\/\d+/,
    ];
    return t.some((t) => t.test(e));
  }
  async collect(e = {}) {
    try {
      const e = await this.extractWindowContextData();
      if (!e) {
        throw new Error(
          "无法获取商品数据 - 请检查当前页面商品是否已加载完毕！",
        );
      }
      const r = new _models_ProductData_js__WEBPACK_IMPORTED_MODULE_9__.A();
      r.platform = this.platform;
      r.sourceUrl = window.location.href;
      r.collectedAt = new Date().toISOString();
      let i = null;
      let s = null;
      let a = null;
      let o = null;
      let l = false;
      let c = null;
      if (e.offerDetail) {
        c = e;
        i = e.offerDetail;
        s = e.tradeModel;
        a = e.sellerModel;
        o = {
          skuProps: i.skuProps,
          skuInfoMap: s.skuMap,
        };
        l = true;
      } else {
        if (!e.tempModel) {
          throw new Error("无法识别的1688页面数据结构");
        }
        c = e;
        i = {
          offerId: e.tempModel.offerId,
          subject: e.tempModel.offerTitle,
          leafCategoryId: e.tempModel.postCategoryId,
          leafCategoryName: e.tempModel.postCategoryName || "",
          mainImageList: e.images,
          wirelessVideo: e.wirelessVideo || {},
          detailUrl: e.detailUrl || "",
          featureAttributes: [],
          skuProps: e.skuModel?.skuProps || [],
        };
        s = {
          minPrice: e.skuModel?.skuPriceScale?.split("-")[0],
          maxPrice: e.skuModel?.skuPriceScale?.split("-")[1],
          priceDisplay: e.skuModel?.skuPriceScale,
          skuMap: e.skuModel?.skuInfoMap,
        };
        a = e.sellerModel || e.frontSellerMemberModel || {};
        o = e.skuModel;
        l = false;
      }
      r.productId = i.offerId || this.extractProductId();
      r.title = i.subject;
      r.price =
        s.minPrice || (s.priceDisplay ? s.priceDisplay.split("-")[0] : "0");
      r.originalPrice =
        s.maxPrice || (s.priceDisplay ? s.priceDisplay.split("-")[0] : "0");
      r.categoryId = i.leafCategoryId;
      if (i.leafCategoryId) {
        try {
          const e = await this.getCategory(i.leafCategoryId);
          r.categoryName = e || i.leafCategoryName || "";
        } catch (t) {
          r.categoryName = i.leafCategoryName || "";
        }
      } else {
        r.categoryName = "";
      }
      r.salesCount = this.parseProductSaleCount(s.saleCount || "");
      r.shipFrom = "";
      r.shopId = a.memberId || a.userId || a.frontSellerUserId || "";
      r.shopName = a.companyName || a.loginId || a.frontSellerLoginId || "";
      if (!r.shopName) {
        const e =
          document.querySelector(".company-name a") ||
          document.querySelector(".seller-company-name") ||
          document.querySelector('[class*="companyName"]');
        if (e) {
          r.shopName = e.textContent.trim();
        }
      }
      r.productUrl = window.location.href;
      let u = [];
      i.mainImageList.forEach((e) => {
        u.push({
          type: "image",
          url: e.fullPathImageURI,
        });
      });
      if (i.wirelessVideo.videoUrls) {
        u.push({
          type: "video",
          url:
            i.wirelessVideo.videoUrls.ios || i.wirelessVideo.videoUrls.android,
          cover: i.wirelessVideo.coverUrl,
        });
      }
      r.mainMedia = u;
      let d = await this.getDetailImages(i.detailUrl);
      let p = d || {
        text: "",
        html: "",
        images: [],
        videos: [],
      };
      r.description = p;
      let h = {};
      i.featureAttributes.forEach((e) => {
        h[e.name] = e.value;
      });
      r.parameters = h;
      let f = s.skuMap || o?.skuInfoMap;
      if (f && !Array.isArray(f) && typeof f === "object") {
        const e = [];
        for (const t in f) {
          const n = f[t];
          e.push({
            ...n,
            specAttrs: t.replace(/>/g, "&gt;"),
          });
        }
        f = e;
      }
      let m = i.skuProps || o?.skuProps;
      let g = [];
      let y = [];
      let _ = {};
      let w = {};
      let b = {};
      let v = {};
      let k = [];
      if (m && m.length > 0) {
        let e = m[0].value;
        e.forEach((e) => {
          if (e.imageUrl) {
            v[e.name] = e.imageUrl;
          }
        });
      }
      if (Array.isArray(f) && f.length > 0) {
        for (let t of f) {
          const e = t.skuId ?? t.specId;
          _[e] = t.specAttrs.split("&gt;");
          const n = s.priceDisplay ? s.priceDisplay.split("-")[0] : r.price;
          w[e] = {
            price: t.discountPrice || t.price || n,
          };
        }
      }
      if (!Array.isArray(f) || f.length === 0) {
        w.default = {
          price: s.priceDisplay ? s.priceDisplay.split("-")[0] : r.price,
        };
      }
      if (m && m.length > 1) {
        let e = m.map((e) => e.value.map((e) => e.name));
        let t = [];
        for (let r in _) {
          t.push({
            key: r,
            value: _[r],
          });
        }
        t.sort((t, n) => {
          let r =
            t.value[0] !== n.value[0]
              ? e[0].indexOf(t.value[0]) - e[0].indexOf(n.value[0])
              : e[1].indexOf(t.value[1]) - e[1].indexOf(n.value[1]);
          return r;
        });
        _ = {};
        let n = w;
        w = {};
        for (let r of t) {
          _[r.key] = r.value;
          w[r.key] = n[r.key];
        }
      } else if (m && m.length === 1) {
        let e = m[0].value.map((e) => e.name);
        let t = [];
        for (let r in _) {
          t.push({
            key: r,
            value: _[r],
          });
        }
        t.sort((t, n) => e.indexOf(t.value[0]) - e.indexOf(n.value[0]));
        _ = {};
        let n = w;
        w = {};
        for (let r of t) {
          _[r.key] = r.value;
          w[r.key] = n[r.key];
        }
      }
      if (m) {
        for (let [t, n] of Object.entries(m)) {
          let e = n.prop;
          k.push(e);
        }
      }
      b = w;
      if (m && m.length > 0) {
        m.forEach((e) => {
          const t = e.value.map((e) => ({
            name: e.name,
          }));
          g.push({
            name: e.prop,
            values: t,
          });
        });
      }
      if (Array.isArray(f) && f.length > 0) {
        f.forEach((e) => {
          const t = e.skuId ?? e.specId;
          const n = {};
          const i = [];
          const s = _[t];
          if (s && k) {
            k.forEach((e, t) => {
              if (s[t] !== undefined) {
                n[e] = s[t];
                i.push(s[t]);
              }
            });
          }
          const a = normalize1688CanBookCount(e.canBookCount);
          y.push({
            skuId: t,
            skuName: i.join(" + "),
            price: w[t]?.price || r.price,
            stock: a,
            selected: true,
            specMapping: n,
          });
        });
      }
      let S = {};
      if (Array.isArray(f) && f.length > 0) {
        for (const t of y) {
          const e = String(t.skuId);
          S[e] = {
            stock: String(t.stock),
            skuId: e,
          };
        }
      }
      r.sku_key = _;
      r.sku_price = w;
      r.sku_subPrice = b;
      r.sku_img = v;
      r.sku_sort = k;
      r.specList = g;
      r.skuList = y;
      r.sku_stock = S;
      {
        const t = resolve1688PieceWeightScalePurchasePayload(e, _, k);
        if (t) {
          r.purchaseNotes = {
            ...r.purchaseNotes,
            pieceWeightScale: t,
          };
        }
      }
      try {
        r.purchaseNotes.unitMmeasurement = s?.unit || "个";
      } catch (t) {}
      try {
        r.collectStatus = "completed";
        r.collectTime = new Date().toISOString();
        await _application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_10__.default.saveProductData(
          r,
          2880,
        );
        await _application_services_StorageService_js__WEBPACK_IMPORTED_MODULE_10__.default.setProductId(
          this.platform || "1688",
          r.productId,
        );
      } catch (n) {
        r.addWarning("数据保存失败: " + n.message, "storage");
      }
      return r;
    } catch (t) {
      this.reportError("1688_COLLECTION_FAILED", t.message, {
        url: window.location.href,
        productId: this.extractProductId(),
      });
      throw t;
    }
  }
  async getCategory(e) {
    try {
      return new Promise((t, n) => {
        (0, _utils_utilsUrl__WEBPACK_IMPORTED_MODULE_12__.apiGet)(
          "/plugin/api/move/getAliProductCategory",
          {
            categoryId: e,
          },
          (e) => {
            try {
              if (e.state) {
                t(e.data.intact_cate_name);
              } else {
                t("");
              }
            } catch (n) {
              t("");
            }
          },
        );
      });
    } catch (t) {
      return "";
    }
  }
  parseProductSaleCount(e) {
    if (e) {
      if (isNaN(parseInt(e))) {
        if (e.indexOf("万+") > -1) {
          return parseInt(e.replace("万+", "")) * 10000;
        } else if (e.indexOf("万") > -1) {
          return parseInt(e.replace("万", "")) * 10000;
        } else {
          return parseInt(e.replace(/[^0-9]/g, ""));
        }
      } else {
        return parseInt(e);
      }
    } else {
      return 0;
    }
  }
  async getDetailImages(e) {
    if (e && e.startsWith("http")) {
      try {
        const t = await this.getDetailImagesByUrl(e);
        if (t && t.images && t.images.length > 0) {
          return t;
        }
      } catch (t) {}
    }
    return await this.getDetailImagesByDOM();
  }
  async getDetailImagesByUrl(e) {
    if (!e.startsWith("https")) {
      e = "https:" + e;
    }
    const t = new AbortController();
    const n = setTimeout(() => {
      t.abort();
    }, 10000);
    try {
      const i = await fetch(e, {
        signal: t.signal,
        method: "GET",
        headers: {
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        },
      });
      clearTimeout(n);
      if (!i.ok) {
        throw new Error(`HTTP ${i.status}: ${i.statusText}`);
      }
      const s = await i.text();
      let a = "";
      const o = s.match(/var\s+offer_details\s*=\s*({.*?});/s);
      if (o) {
        try {
          const e = JSON.parse(o[1]);
          a = e.content || "";
        } catch (r) {
          a = s;
        }
      } else {
        a = s;
      }
      let l = new DOMParser();
      let c = l.parseFromString(a.replaceAll("\\", ""), "text/html");
      let u = [...c.querySelectorAll("img")].map((e) => e.src);
      let d = [];
      u.forEach((e, t) => {
        const n = e.split("?")[0].split("#")[0];
        const r = n.split(".").pop().toLowerCase();
        if (r !== "gif") {
          if (e.startsWith("//")) {
            e = "https:" + e;
          } else if (!e.startsWith("http")) {
            e = "https://" + e;
          }
          d.push(e);
        }
      });
      d = [...new Set(d)];
      let p = {
        text: "",
        html: a,
        images: d,
        videos: [],
      };
      return p;
    } catch (i) {
      clearTimeout(n);
      throw i.name === "AbortError" ? new Error("请求超时（10秒）") : i;
    }
  }
  async getDetailImagesByDOM() {
    try {
      const e =
        document.querySelector("#description") ||
        document.querySelector(".module-od-product-description");
      if (e) {
        e.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        await new Promise((e) => setTimeout(e, 500));
      }
      await this.scrollToBottomAndWait();
      await new Promise((e) => setTimeout(e, 1000));
      let t = [];
      const n = document.querySelector(".html-description");
      if (n && n.shadowRoot) {
        const e = n.shadowRoot.querySelectorAll("img");
        e.forEach((e, n) => {
          let r = e.src || e.getAttribute("src") || e.getAttribute("data-src");
          if (r) {
            const e = r.toLowerCase();
            if (!e.endsWith(".gif") && !e.includes("loading")) {
              t.push(r);
            }
          }
        });
        t.length;
      }
      if (t.length === 0) {
        const e = document.querySelectorAll(".content-detail img");
        if (e.length > 0) {
          e.forEach((e) => {
            const n = e.src || e.getAttribute("src");
            if (n) {
              t.push(n);
            }
          });
        }
        const n = document.querySelectorAll(".custom-content img");
        if (n.length > 0) {
          n.forEach((e) => {
            const n = e.src || e.getAttribute("src");
            if (n) {
              t.push(n);
            }
          });
        }
        if (t.length === 0) {
          const e = document.querySelectorAll("#detailContentContainer img");
          if (e.length > 0) {
            e.forEach((e) => {
              const n = e.src || e.getAttribute("src");
              if (n) {
                t.push(n);
              }
            });
          }
        }
        const r = document.querySelectorAll(
          "#detailContentContainer table img",
        );
        t = t.filter((e) => ![...r].find((t) => t.src === e));
      }
      let r = [];
      t.forEach((e, t) => {
        const n = e.split("?")[0].split("#")[0];
        const i = n.split(".").pop().toLowerCase();
        if (i !== "gif") {
          if (e.startsWith("//")) {
            e = "https:" + e;
          } else if (!e.startsWith("http")) {
            e = "https://" + e;
          }
          r.push(e);
        }
      });
      r = [...new Set(r)];
      r.length;
      return {
        text: "",
        html: "",
        images: r,
        videos: [],
      };
    } catch (e) {
      return {
        text: "",
        html: "",
        images: [],
        videos: [],
      };
    }
  }
  async scrollToBottomAndWait() {
    try {
      const e = document.documentElement.scrollTop || document.body.scrollTop;
      const t = Math.max(
        document.body.scrollHeight,
        document.body.offsetHeight,
        document.documentElement.clientHeight,
        document.documentElement.scrollHeight,
        document.documentElement.offsetHeight,
      );
      const n = 5;
      const r = t / n;
      for (let i = 1; i <= n; i++) {
        const e = Math.min(r * i, t);
        window.scrollTo({
          top: e,
          behavior: "smooth",
        });
        await new Promise((e) => setTimeout(e, 800));
      }
      await new Promise((e) => setTimeout(e, 2000));
      window.scrollTo({
        top: e,
        behavior: "smooth",
      });
      await new Promise((e) => setTimeout(e, 500));
    } catch (e) {}
  }
  async executeQuickCollectTest(e = {}) {
    try {
      const t = await this.collect({
        includeImages: e.includeImages !== false,
        includeSku: e.includeSku !== false,
        includeDetail: e.includeDetail !== false,
        includeParams: true,
      });
      if (!t) {
        throw new Error("采集器返回了空数据");
      }
      return t;
    } catch (t) {
      throw new Error(`阿里巴巴1688无法采集: ${t.message}`);
    }
  }
  async extractWindowContextData() {
    let rawData = null;
    try {
      if (
        window.context &&
        window.context.result &&
        window.context.result.global &&
        window.context.result.global.globalData &&
        window.context.result.global.globalData.model
      ) {
        rawData = window.context.result.global.globalData.model;
        return rawData;
      }
      if (!rawData) {
        const scripts = document.getElementsByTagName("script");
        for (let i = 0; i < scripts.length; i++) {
          const scriptText = scripts[i].innerText || scripts[i].textContent;
          if (scriptText && scriptText.includes("window.context=")) {
            const match = scriptText.match(
              /window\.context\s*=\s*\((function[\s\S]+?)\)\(([\s\S]+?)\);/,
            );
            if (match) {
              try {
                const funcStr = match[1];
                const argsStr = match[2];
                window.context = eval("(" + funcStr + ")(" + argsStr + ")");
                if (
                  window.context &&
                  window.context.result &&
                  window.context.result.global &&
                  window.context.result.global.globalData &&
                  window.context.result.global.globalData.model
                ) {
                  rawData = window.context.result.global.globalData.model;
                  return rawData;
                }
              } catch (evalError) {
                continue;
              }
            }
          }
        }
      }
      if (!rawData) {
        let t = window.__INIT_DATA;
        if (!t) {
          const n = document.getElementsByTagName("script");
          for (let r = 0; r < n.length; r++) {
            const i = n[r].innerText || n[r].textContent;
            if (i && i.includes("window.__INIT_DATA=")) {
              try {
                const e = i.split("window.__INIT_DATA=")[1];
                t = JSON.parse(e);
                break;
              } catch (e) {
                continue;
              }
            }
          }
        }
        if (t) {
          if (typeof t === "string") {
            t = JSON.parse(t);
          }
          rawData = t.globalData || t;
          return rawData;
        }
      }
      return rawData || null;
    } catch (error) {
      return null;
    }
  }
  getNestedValue(e, t, n = null) {
    if (!e || !t) {
      return null;
    }
    const r = this._getNestedValueSingle(e, t);
    if (r !== null && r !== undefined) {
      return r;
    }
    if (n) {
      const t = this._getNestedValueSingle(e, n);
      if (t !== null && t !== undefined) {
        return t;
      }
    }
    return null;
  }
  _getNestedValueSingle(e, t) {
    if (!e || !t) {
      return null;
    }
    try {
      return t
        .split(".")
        .reduce((e, t) => (e && e[t] !== undefined ? e[t] : null), e);
    } catch (n) {
      return null;
    }
  }
  decodeHtmlEntities(e) {
    if (!e || typeof e !== "string") {
      return e;
    }
    try {
      const t = document.createElement("textarea");
      t.innerHTML = e;
      const n = t.value;
      return n;
    } catch (t) {
      return e
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " ");
    }
  }
  extractProductId() {
    const e =
      window.location.href.match(/\/offer\/(\d+)\.html/) ||
      window.location.href.match(/offerId=(\d+)/);
    if (e) {
      return e[1];
    } else {
      return null;
    }
  }
}
exports.A = Alibaba1688Collector;

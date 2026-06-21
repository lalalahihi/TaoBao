require.d(exports, {
  $g: function () {
    return extractMainVideoMediaFromWare;
  },
  Ku: function () {
    return resolveJdProduct;
  },
  OF: function () {
    return jdOriginalImageUrl;
  },
  PS: function () {
    return extractMainImageUrlsFromWare;
  },
  V8: function () {
    return parseGraphicInterceptorElement;
  },
  Wp: function () {
    return extractVideoUrlsFromWare;
  },
  is: function () {
    return extractDetailVideoUrlsFromGraphicData;
  },
});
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
var _jd_utils__WEBPACK_IMPORTED_MODULE_8__ = require("./2340.js");
function jdOriginalImageUrl(e) {
  if (e && typeof e === "string") {
    return e.trim().replace(/\.(avif|webp)$/i, "");
  } else {
    return "";
  }
}
function cleanUrlList(e) {
  if (!Array.isArray(e)) {
    return [];
  }
  const t = [];
  const n = new Set();
  e.forEach((e) => {
    const r = jdOriginalImageUrl(e);
    if (r && !n.has(r)) {
      n.add(r);
      t.push(r);
    }
  });
  return t;
}
function cleanSkuImages(e) {
  if (Array.isArray(e)) {
    return e
      .map((e) => ({
        ...e,
        imgUrl: jdOriginalImageUrl(e.imgUrl || e.imageUrl || ""),
        name: e.name ?? "",
      }))
      .filter((e) => e.imgUrl);
  } else {
    return [];
  }
}
const CACHE_TTL_MS = 86400000;
const CACHE_KEY_PREFIX = "jd_pc_detail_res_v1";
function buildCacheKey(e, t, n) {
  const r = t ? String(t) : "default";
  return `${CACHE_KEY_PREFIX}_${e}_${r}_${n ? "d1" : "d0"}`;
}
async function readCache(e) {
  try {
    const t = (await Promise.resolve().then(require.bind(require, 1264)))
      .default;
    return await t.get(e);
  } catch (t) {
    return null;
  }
}
async function writeCache(e, t) {
  try {
    const n = (await Promise.resolve().then(require.bind(require, 1264)))
      .default;
    await n.set(e, t, CACHE_TTL_MS);
  } catch (n) {}
}
function getPageConfigFromDom() {
  try {
    const scripts = document.querySelectorAll("script");
    for (let i = 0; i < scripts.length; i++) {
      const script = scripts[i];
      if (script.textContent && script.textContent.includes("pageConfig")) {
        const match = script.textContent.match(
          /pageConfig\s*=\s*({[\s\S]*?});/,
        );
        if (match && match[1]) {
          try {
            return eval("(" + match[1] + ")");
          } catch (e) {}
        }
      }
    }
  } catch (e) {}
  return null;
}
function parseSkuIdFromUrl(e) {
  if (!e) {
    return "";
  }
  const t = e.match(/\/(\d+)\.html/) || e.match(/product\/(\d+)/);
  if (t) {
    return String(t[1]);
  } else {
    return "";
  }
}
function normalizeImgUrl(e) {
  if (!e || typeof e !== "string") {
    return "";
  }
  const t = e.trim();
  if (!t) {
    return "";
  }
  let n = "";
  n =
    t.startsWith("http://") || t.startsWith("https://")
      ? t
      : t.startsWith("//")
        ? `https:${t}`
        : `https://img10.360buyimg.com/imgzone/${t.replace(/^\//, "")}`;
  return jdOriginalImageUrl(n);
}
function normalizeSkuButtonUrl(e) {
  if (!e) {
    return "";
  }
  let t = "";
  t = e.startsWith("http")
    ? e
    : e.startsWith("//")
      ? `https:${e}`
      : `https://img13.360buyimg.com/pcpubliccms/s720x720_${e}`;
  return jdOriginalImageUrl(t);
}
function extractMainImageUrlsFromWare(e) {
  const t =
    e && e.mainImageVO && Array.isArray(e.mainImageVO.carouselArea)
      ? e.mainImageVO.carouselArea
      : [];
  const n = [];
  const r = new Set();
  t.forEach((e) => {
    const t = normalizeImgUrl(e && e.imageUrl);
    if (t && !r.has(t)) {
      r.add(t);
      n.push(t);
    }
  });
  return n;
}
function extractSkuImagesFromWare(e) {
  const t = e && e.colorSizeVO;
  const n = t && Array.isArray(t.colorSizeList) ? t.colorSizeList : [];
  const r = [];
  n.forEach((e) => {
    const t = e.buttons || [];
    t.forEach((e) => {
      const t = e.fullImageUrl || "";
      if (t) {
        r.push({
          imgUrl: normalizeSkuButtonUrl(t),
          name: e.text || "",
        });
      }
    });
  });
  return r;
}
function extractVideoUrlsFromWare(e) {
  const t =
    e && e.mainImageVO && Array.isArray(e.mainImageVO.carouselArea)
      ? e.mainImageVO.carouselArea
      : [];
  const n = [];
  const r = new Set();
  t.forEach((e) => {
    const t = e && e.videos;
    if (Array.isArray(t)) {
      t.forEach((e) => {
        const t = e && e.playUrl;
        if (t && !r.has(t)) {
          r.add(t);
          n.push(String(t).trim());
        }
      });
    }
  });
  return n;
}
function extractMainVideoMediaFromWare(e) {
  const t =
    e && e.mainImageVO && Array.isArray(e.mainImageVO.carouselArea)
      ? e.mainImageVO.carouselArea
      : [];
  const n = [];
  const r = new Set();
  t.forEach((e) => {
    const t = e && e.videos;
    if (Array.isArray(t)) {
      t.forEach((e) => {
        const t = e && e.playUrl;
        if (!t || r.has(t)) {
          return;
        }
        r.add(t);
        let i = "";
        if (e.cover) {
          const t = String(e.cover).trim();
          i = jdOriginalImageUrl(
            t.startsWith("http") ? t : t.startsWith("//") ? `https:${t}` : t,
          );
        }
        n.push({
          type: "video",
          url: String(t).trim(),
          cover: i,
        });
      });
    }
  });
  return n;
}
function extractDetailImageUrlsFromGraphicHtml(e) {
  if (!e || typeof e !== "string") {
    return [];
  }
  const t = [];
  const n = new Set();
  const r = (e) => {
    const r = jdOriginalImageUrl(e);
    if (r && !n.has(r)) {
      n.add(r);
      t.push(r);
    }
  };
  const i = /background-image\s*:\s*url\s*\(\s*['"]?([^'")\s]+)['"]?\s*\)/gi;
  let s;
  while ((s = i.exec(e)) !== null) {
    let e = s[1];
    if (e.startsWith("//")) {
      e = `https:${e}`;
    } else if (!e.startsWith("http")) {
      e = `https:${e.startsWith("/") ? "" : "//"}${e.replace(/^\/\//, "")}`;
    }
    r(e);
  }
  const a = e.match(
    /id\s*=\s*["']zbViewWeChatMiniImages["'][^>]*value\s*=\s*["']([^"']+)["']/i,
  );
  if (a && a[1]) {
    a[1].split(",").forEach((e) => {
      const t = e.trim();
      if (!t) {
        return;
      }
      const n = t.startsWith("http")
        ? t
        : `https://img30.360buyimg.com${t.startsWith("/") ? "" : "/"}${t.replace(/^\//, "")}`;
      r(n);
    });
  }
  return t;
}
function decodeJdEscapedUrl(e) {
  if (e && typeof e === "string") {
    return e
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .trim();
  } else {
    return "";
  }
}
function pushVideoUrl(e, t, n) {
  const r = decodeJdEscapedUrl(String(n));
  if (!r) {
    return;
  }
  if (!/^https?:\/\//i.test(r) && !r.startsWith("//")) {
    return;
  }
  const i = r.startsWith("//") ? `https:${r}` : r;
  if (!t.has(i)) {
    t.add(i);
    e.push(i);
  }
}
function extractPlayUrlsFromGraphicDataDeep(e) {
  if (!e || typeof e !== "object") {
    return [];
  }
  const t = [];
  const n = new Set();
  const r = (e, i) => {
    if (!!e && !(i > 30)) {
      if (typeof e === "object") {
        if (typeof e.playUrl === "string") {
          pushVideoUrl(t, n, e.playUrl);
        }
        if (Array.isArray(e)) {
          e.forEach((e) => r(e, i + 1));
        } else {
          Object.keys(e).forEach((t) => {
            if (t !== "graphicContent") {
              r(e[t], i + 1);
            }
          });
        }
      }
    }
  };
  r(e, 0);
  return t;
}
function extractPlayUrlsFromGraphicResponseString(e) {
  if (!e || typeof e !== "string") {
    return [];
  }
  const t = [];
  const n = new Set();
  const r = /"playUrl"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  let i;
  while ((i = r.exec(e)) !== null) {
    try {
      const e = JSON.parse(`"${i[1]}"`);
      pushVideoUrl(t, n, e);
    } catch (s) {
      pushVideoUrl(t, n, i[1].replace(/\\"/g, '"'));
    }
  }
  return t;
}
function extractDetailVideoUrlsFromGraphicData(e) {
  if (!e || typeof e !== "object") {
    return [];
  }
  const t = [];
  const n = new Set();
  const r = (e) => pushVideoUrl(t, n, e);
  if (Array.isArray(e._playUrlsFallback)) {
    e._playUrlsFallback.forEach((e) => r(e));
  }
  const i = e.tencentVideo;
  if (i && typeof i === "object") {
    if (i.playUrl) {
      r(i.playUrl);
    }
    if (i.url) {
      r(i.url);
    }
    if (Array.isArray(i.videoList)) {
      i.videoList.forEach(
        (e) => e && (e.playUrl || e.url) && r(e.playUrl || e.url),
      );
    }
  }
  if (Array.isArray(e.detailVideoList)) {
    e.detailVideoList.forEach((e) => {
      if (e) {
        if (typeof e === "string") {
          r(e);
        } else if (e.playUrl || e.url) {
          r(e.playUrl || e.url);
        }
      }
    });
  }
  extractPlayUrlsFromGraphicDataDeep(e).forEach((e) => {
    if (!t.includes(e)) {
      t.push(e);
    }
  });
  return t;
}
function extractDetailVideoUrlsFromGraphicHtml(e) {
  if (!e || typeof e !== "string") {
    return [];
  }
  const t = [];
  const n = new Set();
  const r = (e) => {
    const r = decodeJdEscapedUrl(String(e));
    if (!r) {
      return;
    }
    let i = r;
    if (i.startsWith("//")) {
      i = `https:${i}`;
    }
    if (/^https?:\/\//i.test(i)) {
      if (!n.has(i)) {
        n.add(i);
        t.push(i);
      }
    }
  };
  const i = /<video[^>]+src=["']([^"']+)["']/gi;
  const s = /<source[^>]+src=["']([^"']+)["']/gi;
  let a;
  while ((a = i.exec(e)) !== null) {
    r(a[1]);
  }
  while ((a = s.exec(e)) !== null) {
    r(a[1]);
  }
  return t;
}
function parseGraphicInterceptorElement(e) {
  if (!e) {
    return null;
  }
  const t = (e.textContent || "").trim();
  if (!t) {
    return null;
  }
  try {
    const e = JSON.parse(t);
    const r = e.responseData;
    if (r == null) {
      return null;
    }
    if (typeof r === "object") {
      return r;
    }
    if (typeof r === "string") {
      try {
        return JSON.parse(r);
      } catch (n) {
        const e = extractPlayUrlsFromGraphicResponseString(r);
        if (e.length === 0) {
          return null;
        } else {
          return {
            code: 200,
            message: "fallback_regex",
            data: {
              graphicContent: "<!-- kdcm-fallback -->",
              _playUrlsFallback: e,
            },
          };
        }
      }
    }
    return null;
  } catch (r) {
    return null;
  }
}
function scrollToTriggerPcDetailLoad() {
  const e = document.documentElement;
  const t = Math.max(
    document.body.scrollHeight,
    e.scrollHeight,
    window.innerHeight,
  );
  window.scrollTo({
    top: t,
    behavior: "smooth",
  });
  setTimeout(() => {
    window.scrollTo({
      top: Math.max(t, document.body.scrollHeight),
      behavior: "auto",
    });
  }, 600);
}
function scrollBackToTopAfterDetail() {
  try {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }, 400);
  } catch (e) {}
}
function waitForPcItemGetWareGraphic(e = {}) {
  const t = e.timeoutMs ?? 20000;
  const n = e.intervalMs ?? 400;
  const r = e.selector || "#pc_item_getWareGraphic";
  return new Promise((e) => {
    const i = Date.now();
    const s = () => {
      const a = document.querySelector(r);
      if (a) {
        const t = parseGraphicInterceptorElement(a);
        const n = t && t.data;
        const r = n && n.graphicContent;
        const i =
          n &&
          (extractDetailVideoUrlsFromGraphicData(n).length > 0 ||
            (Array.isArray(n._playUrlsFallback) &&
              n._playUrlsFallback.length > 0));
        const s = r && String(r).length > 10;
        if (t && t.code === 200 && (s || i)) {
          e(t);
          return;
        }
      }
      if (Date.now() - i >= t) {
        e(null);
      } else {
        setTimeout(s, n);
      }
    };
    s();
  });
}
function buildWareBusinessBody(e, t) {
  const n = e && (e.skuid ?? e.skuId);
  const r =
    e && Array.isArray(e.cat) ? e.cat.join(",") : String((e && e.cat) || "");
  const i =
    (e && e.paramJson) ||
    JSON.stringify({
      platform2: "1",
      specialAttrStr: "p0ppppppppp2pppppppppppppppp",
      skuMarkStr: "00",
    });
  return {
    skuId: n,
    cat: r,
    area: t || "18_1482_48942_49052",
    shopId: (e && e.shopId) || "",
    venderId: (e && e.venderId) || "",
    paramJson: typeof i === "string" ? i : JSON.stringify(i),
    num: (e && e.countNum) || "1",
    bbTraffic: "",
    canvasType: 1,
    giftServiceIsSelected: "",
    customInfoId: "",
    sfTime: "1,0,0",
  };
}
function fetchPcDetailpageWareBusiness(e, t) {
  const n = buildWareBusinessBody(e, t);
  return new Promise((e) => {
    (0, _jd_utils__WEBPACK_IMPORTED_MODULE_8__.Se)({
      appid: "pc-item-soa",
      functionId: "pc_detailpage_wareBusiness",
      client: "pc",
      clientVersion: "1.0.0",
      body: n,
      options: {
        needUuid: true,
        needEidToken: true,
        needH5st: true,
        timeout: 20000,
      },
      success: (t) => {
        let n = t;
        if (typeof t === "string") {
          try {
            n = JSON.parse(t);
          } catch (r) {
            e(null);
            return;
          }
        }
        e(n || null);
      },
      error: () => e(null),
    });
  });
}
const WARE_BUSINESS_CACHE_TTL = 86400000;
const WARE_BUSINESS_CACHE_PREFIX = "jd_ware_pc_business_v1";
function buildWareBusinessCacheKey(e, t) {
  const n = String(e);
  const r = t ? String(t).replace(/[^a-zA-Z0-9_-]/g, "_") : "default";
  return `${WARE_BUSINESS_CACHE_PREFIX}_${n}_${r}`;
}
async function getWareBusinessCached(e, t, n = {}) {
  const r = n.useCache !== false;
  const i = e && (e.skuid ?? e.skuId);
  if (!i) {
    return null;
  }
  const s = buildWareBusinessCacheKey(i, t);
  if (r) {
    try {
      const e = (await Promise.resolve().then(require.bind(require, 1264)))
        .default;
      const t = await e.get(s);
      if (t && typeof t === "object") {
        return t;
      }
    } catch (o) {}
  }
  const a = await fetchPcDetailpageWareBusiness(e, t);
  if (a && r) {
    try {
      const e = (await Promise.resolve().then(require.bind(require, 1264)))
        .default;
      await e.set(s, a, WARE_BUSINESS_CACHE_TTL);
    } catch (o) {}
  }
  return a;
}
function resolveJdProduct(e) {
  let t =
    e && typeof e === "object"
      ? {
          ...e,
        }
      : {};
  const n = getPageConfigFromDom();
  const r = n && n.product;
  if (r && typeof r === "object") {
    t = {
      ...r,
      ...t,
    };
  }
  if (!t.skuid && !t.skuId) {
    const e = parseSkuIdFromUrl(
      typeof window !== "undefined" ? window.location.href : "",
    );
    if (e) {
      t.skuid = e;
    }
  }
  return t;
}
async function collectPcDetailResources(e = {}) {
  const t = typeof e.onStatus === "function" ? e.onStatus : () => {};
  const n = e.useCache !== false;
  const r = resolveJdProduct(e.pageDataProduct);
  const i = e.areaId || "";
  const s = !!e.needDetailGraphic;
  if (!r || (!r.skuid && !r.skuId)) {
    t("缺少商品 SKU，无法请求接口");
    return {
      allImages: [],
      skuImages: [],
      detailImages: [],
      productVideos: [],
      detailGraphicVideos: [],
      wareData: null,
    };
  }
  const a = String(r.skuid ?? r.skuId);
  const o = buildCacheKey(a, i, s);
  const l = buildCacheKey(a, i, true);
  if (n) {
    let e = await readCache(o);
    if (!e && !s) {
      e = await readCache(l);
    }
    if (e && typeof e === "object") {
      const n =
        !s ||
        (Array.isArray(e.detailImages) && e.detailImages.length > 0) ||
        (Array.isArray(e.detailGraphicVideos) &&
          e.detailGraphicVideos.length > 0);
      if (n) {
        t("已使用本地缓存（24 小时内有效）");
        return {
          allImages: cleanUrlList(e.allImages || []),
          skuImages: cleanSkuImages(e.skuImages || []),
          detailImages: cleanUrlList(e.detailImages || []),
          productVideos: Array.isArray(e.productVideos)
            ? [...e.productVideos]
            : [],
          detailGraphicVideos: Array.isArray(e.detailGraphicVideos)
            ? [...e.detailGraphicVideos]
            : [],
          wareData: null,
          fromCache: true,
        };
      }
    }
  }
  t("正在获取商品主图与规格数据...");
  const c = await getWareBusinessCached(r, i, {
    useCache: n,
  });
  let u = [];
  let d = [];
  let p = [];
  if (c) {
    u = extractMainImageUrlsFromWare(c);
    d = extractSkuImagesFromWare(c);
    p = extractVideoUrlsFromWare(c);
  }
  let h = [];
  let f = [];
  const m = (c && extractVideoUrlsFromWare(c)) || [];
  if (s) {
    t("正在加载详情区域以获取详情图...");
    scrollToTriggerPcDetailLoad();
    const n = await waitForPcItemGetWareGraphic({
      timeoutMs: e.graphicWaitMs ?? 22000,
      intervalMs: e.graphicPollMs ?? 400,
    });
    scrollBackToTopAfterDetail();
    if (n && n.data) {
      const e = new Set(p);
      if (n.data.graphicContent) {
        h = extractDetailImageUrlsFromGraphicHtml(n.data.graphicContent);
        extractDetailVideoUrlsFromGraphicHtml(n.data.graphicContent).forEach(
          (t) => {
            if (t) {
              e.add(t);
            }
          },
        );
      }
      extractDetailVideoUrlsFromGraphicData(n.data).forEach((t) => {
        if (t) {
          e.add(t);
        }
      });
      p = [...e];
      const t = new Set();
      extractDetailVideoUrlsFromGraphicData(n.data).forEach(
        (e) => e && t.add(e),
      );
      if (n.data.graphicContent) {
        extractDetailVideoUrlsFromGraphicHtml(n.data.graphicContent).forEach(
          (e) => e && t.add(e),
        );
      }
      const r = new Set(m);
      f = [...t].filter((e) => !r.has(e));
    } else {
      t("未等到详情拦截数据，可稍后重试或检查插件规则");
    }
  }
  u = cleanUrlList(u);
  d = cleanSkuImages(d);
  h = cleanUrlList(h);
  const g = {
    allImages: u,
    skuImages: d,
    detailImages: h,
    productVideos: p,
    detailGraphicVideos: f,
  };
  if (n) {
    await writeCache(o, g);
  }
  return {
    ...g,
    wareData: c,
    fromCache: false,
  };
}
var __WEBPACK_DEFAULT_EXPORT__ = {
  getPageConfigFromDom: getPageConfigFromDom,
  parseSkuIdFromUrl: parseSkuIdFromUrl,
  resolveJdProduct: resolveJdProduct,
  jdOriginalImageUrl: jdOriginalImageUrl,
  extractMainImageUrlsFromWare: extractMainImageUrlsFromWare,
  extractSkuImagesFromWare: extractSkuImagesFromWare,
  extractVideoUrlsFromWare: extractVideoUrlsFromWare,
  extractMainVideoMediaFromWare: extractMainVideoMediaFromWare,
  extractDetailImageUrlsFromGraphicHtml: extractDetailImageUrlsFromGraphicHtml,
  decodeJdEscapedUrl: decodeJdEscapedUrl,
  extractDetailVideoUrlsFromGraphicData: extractDetailVideoUrlsFromGraphicData,
  extractDetailVideoUrlsFromGraphicHtml: extractDetailVideoUrlsFromGraphicHtml,
  extractPlayUrlsFromGraphicDataDeep: extractPlayUrlsFromGraphicDataDeep,
  extractPlayUrlsFromGraphicResponseString:
    extractPlayUrlsFromGraphicResponseString,
  parseGraphicInterceptorElement: parseGraphicInterceptorElement,
  scrollToTriggerPcDetailLoad: scrollToTriggerPcDetailLoad,
  scrollBackToTopAfterDetail: scrollBackToTopAfterDetail,
  waitForPcItemGetWareGraphic: waitForPcItemGetWareGraphic,
  fetchPcDetailpageWareBusiness: fetchPcDetailpageWareBusiness,
  getWareBusinessCached: getWareBusinessCached,
  collectPcDetailResources: collectPcDetailResources,
};

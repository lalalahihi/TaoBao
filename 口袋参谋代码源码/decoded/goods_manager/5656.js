require.d(exports, {
  A: function () {
    return j;
  },
  m: function () {
    return c;
  },
});
require("./4114.js");
var r = require("./5282.js");
var i = require("./8287.js");
var s = require("./2224.js");
var a = require("./8174.js");
var o = require("./7011.js");
const l = {
  id: "0",
  name: "全部图片",
  childrens: [],
};
const c = [
  {
    value: "today",
    label: "当日发",
  },
  {
    value: "24h",
    label: "24小时发货",
  },
  {
    value: "48h",
    label: "48小时发货",
  },
  {
    value: "72h",
    label: "72小时发货",
  },
  {
    value: "4day",
    label: "4天发货",
  },
  {
    value: "5day",
    label: "5天发货",
  },
  {
    value: "6day",
    label: "6天发货",
  },
  {
    value: "7day",
    label: "7天发货",
  },
  {
    value: "10day",
    label: "10天发货",
  },
  {
    value: "15day",
    label: "15天发货",
  },
];
const u = {
  taobao: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "24h",
      label: "24小时发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
    {
      value: "custom",
      label: "自定义天数",
    },
  ],
  tmall: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "24h",
      label: "24小时发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
    {
      value: "custom",
      label: "自定义天数",
    },
  ],
  pinduoduo: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "24h",
      label: "24小时发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
  ],
  jd: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "24h",
      label: "24小时发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
    {
      value: "3day",
      label: "3天发货",
    },
    {
      value: "5day",
      label: "5天发货",
    },
    {
      value: "7day",
      label: "7天发货",
    },
  ],
  douyin: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "tomorrow",
      label: "次日发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
  ],
  xiaohongshu: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "24h",
      label: "24小时发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
  ],
  kuaishou: [
    {
      value: "today",
      label: "今日发",
    },
    {
      value: "24h",
      label: "24小时发",
    },
    {
      value: "48h",
      label: "48小时发",
    },
  ],
  weidian: [],
  xianyu: [],
  1688: c,
};
const d = {
  taobao: [
    {
      value: "warehouse",
      label: "放入仓库",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  tmall: [
    {
      value: "warehouse",
      label: "放入仓库",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  pinduoduo: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  jd: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
    {
      value: "warehouse",
      label: "放入仓库",
    },
  ],
  douyin: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
    {
      value: "warehouse",
      label: "放入仓库",
    },
  ],
  xiaohongshu: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  weidian: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  kuaishou: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  xianyu: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
  1688: [
    {
      value: "draft",
      label: "保存草稿",
    },
    {
      value: "online",
      label: "立即上架",
    },
  ],
};
const p = {
  taobao: true,
  tmall: false,
  pinduoduo: true,
  jd: true,
  douyin: true,
  xiaohongshu: true,
  weidian: true,
  kuaishou: true,
  xianyu: false,
  1688: false,
};
function h(e, t = "请求失败") {
  if (e) {
    if (typeof e === "string") {
      return e || t;
    } else if (e.msg) {
      return String(e.msg);
    } else if (e.message) {
      return String(e.message);
    } else {
      return t;
    }
  } else {
    return t;
  }
}
async function f(e) {
  try {
    const t = await e();
    return {
      freightTemplateList: t,
      freightErrorMsg: "",
    };
  } catch (t) {
    return {
      freightTemplateList: [],
      freightErrorMsg: h(t),
    };
  }
}
function m(e = [], t = {}) {
  const n = t.id || "id";
  const r = t.name || "name";
  return (Array.isArray(e) ? e : [])
    .map((e) => {
      const t = e && e[n] != null ? String(e[n]) : "";
      const i = e && e[r] != null ? String(e[r]) : "";
      if (t && i) {
        return {
          id: t,
          name: i,
        };
      } else {
        return null;
      }
    })
    .filter(Boolean);
}
function g(e) {
  const t = Array.isArray(e) ? e : [];
  const n = t
    .map((e) => {
      if (!e || typeof e !== "object") {
        return null;
      }
      const t = e.id ?? e.folderId ?? e.cateId ?? e.value;
      const n = e.name ?? e.folderName ?? e.cateName ?? e.label;
      if (t == null || n == null) {
        return null;
      }
      const r = e.childrens ?? e.children ?? e.cateList;
      return {
        id: String(t),
        name: String(n),
        childrens: g(r),
      };
    })
    .filter(Boolean);
  return n;
}
function y(e) {
  const t = g(e);
  if (t.length) {
    if (t[0].id === l.id) {
      return t;
    } else {
      return [l, ...t];
    }
  } else {
    return [l];
  }
}
function _({
  url: e,
  method: t = "GET",
  headers: n = {},
  data: r,
  dataType: i = "json",
}) {
  return new Promise((s, a) => {
    if (window.$ && typeof window.$.ajax === "function") {
      window.$.ajax({
        url: e,
        type: t,
        headers: n,
        data:
          r == null ? undefined : typeof r === "string" ? r : JSON.stringify(r),
        dataType: i,
        contentType: t === "GET" ? undefined : "application/json",
        xhrFields: {
          withCredentials: true,
        },
        crossDomain: true,
        success: (e) => s(e),
        error: (e, t, n) => a(new Error(n || t || "请求失败")),
      });
    } else {
      a(new Error("jQuery ajax 不可用"));
    }
  });
}
function w(e) {
  return new Promise((t, n) => {
    if (window.$ && typeof window.$.ajax === "function") {
      window.$.ajax({
        url: e,
        type: "GET",
        dataType: "text",
        xhrFields: {
          withCredentials: true,
        },
        success: (e) => t(e),
        error: (e, t, r) => n(new Error(r || t || "请求失败")),
      });
    } else {
      n(new Error("jQuery ajax 不可用"));
    }
  });
}
async function b() {
  const e = await w(
    "https://adpmanager.taobao.com/user/template_list.htm?currency=&toolAuth=cm-tool-manage",
  );
  const t = new DOMParser().parseFromString(e || "", "text/html");
  const n = [...t.querySelectorAll("script")].find((e) =>
    e.innerHTML.includes("listData"),
  );
  if (!n) {
    return [];
  }
  const r = new Function(
    `${n.innerHTML}\nreturn typeof listData !== 'undefined' ? listData : null;`,
  )();
  const i =
    r && r.allData && Array.isArray(r.allData.tables) ? r.allData.tables : [];
  return m(
    i.map((e) => ({
      id: e && e.templateId,
      name: e && e.title && e.title.name,
    })),
  );
}
async function v() {
  const e = window.location.origin;
  const t = await r.au.getCurrentCookies(e);
  const n = t && t.find((e) => e.name === "_tb_token_")?.value;
  if (!n) {
    return [l];
  }
  const i = `https://stream.taobao.com/api/get_folders.api?_input_charset=utf-8&parentFolderId=&sort=0&appkey=tu&_tb_token_=${n}`;
  const s = await _({
    url: i,
    method: "GET",
  });
  const a =
    s && s.object && Array.isArray(s.object.childrens)
      ? s.object.childrens
      : [];
  return y(a);
}
function k(e) {
  return new Promise((t, n) => {
    try {
      (0, s.ML)({
        ...e,
        callback: (e) => t(e || {}),
        error: (e) => n(e || new Error("AjaxH5 请求失败")),
      });
    } catch (r) {
      n(r);
    }
  });
}
async function S() {
  const e = await k({
    api: "mtop.taobao.picturecenter.console.dir.query",
    v: "1.0",
    data: {},
    method: "GET",
    jsonp: true,
    platform: "tmall",
  });
  const t = e && e.data && e.data.dirs;
  const n = t && Array.isArray(t.children) ? t.children : [];
  const r = g(n);
  const i = r.length
    ? [
        {
          ...l,
        },
        ...r,
      ]
    : [l];
  return i;
}
async function x() {
  const e = await (0, o.uv)({
    appId: "JJZ621CAGWRTEBI2Q0FH",
    api: "dsm.seller.delivery.center.FreightTemplateDsmService.queryFreightList",
    v: "1.0",
    body: {},
    headers: {
      referer:
        "https://shop.jd.com/jdm/trade/delivery/freightTemplate/TempList",
      origin: "https://shop.jd.com",
      "x-requested-with": "XMLHttpRequest",
    },
    baseUrl: "https://sff.jd.com/api",
    options: {
      signAppId: "0248a",
      signVersion: "ParamsSign_4",
      cookieUrl: "https://shop.jd.com/",
    },
  });
  const t = e && Array.isArray(e.data) ? e.data : [];
  return m(
    t.map((e) => ({
      id: e.id || e.templateId,
      name: e.templateName || e.name,
    })),
  );
}
async function C() {
  const e = await (0, o.uv)({
    appId: "YYGSNPYN2EN5LVUEWU4Y",
    api: "dsm.media.image.imageCategoryService.getCategory",
    v: "1.0",
    body: {
      accessContext: {
        source: "web",
      },
      parentCateId: 0,
    },
    headers: {
      referer: "https://imgzone.shop.jd.com/",
      origin: "https://imgzone.shop.jd.com",
      "x-rp-client": "h5_1.0.0",
    },
    baseUrl: "https://sff.jd.com/api",
    options: {
      signAppId: "0248a",
      signVersion: "ParamsSign_4",
      cookieUrl: "https://shop.jd.com/",
    },
  });
  return y(e && Array.isArray(e.data) ? e.data : []);
}
async function E() {
  const e = await (0, a.gT)();
  const t = {
    "Anti-Content": e,
    "Content-Type": "application/json",
  };
  const n = await _({
    url: "https://mms.pinduoduo.com/express_inf/cost_template/get_platform_template",
    method: "POST",
    headers: t,
    data: {
      sourceKey: "MMS_GOODS",
      requestScene: "goodsPublish",
      platformTemplateType: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    },
  }).catch(() => null);
  const r = await _({
    url: "https://mms.pinduoduo.com/express_inf/cost_template/get_list",
    method: "POST",
    headers: t,
    data: {
      goodsCatIdInfo: {
        catId1: 239,
        catId2: 7283,
        catId3: 7315,
        catId4: 0,
      },
      sourceKey: "BAPP_MMS_GOODS_PUBLISH",
      showSimpleList: true,
      pageSize: 2000,
      needReturnCurrentCostTemplate: 1,
    },
  }).catch(() => null);
  const i = [];
  if (n && n.result && Array.isArray(n.result.list)) {
    i.push(...n.result.list);
  }
  if (r && r.result && Array.isArray(r.result.list)) {
    i.push(...r.result.list);
  }
  return m(
    i.map((e) => ({
      id: e.costTemplateId,
      name: e.costTemplateName,
    })),
  );
}
async function I() {
  const e = await (0, a.gT)();
  const t = await _({
    url: "https://mms.pinduoduo.com/garner/mms/dir/dirListV2",
    method: "POST",
    headers: {
      "Anti-Content": e,
      "Content-Type": "application/json",
    },
    data: {
      parent_dir_id: 0,
    },
  });
  const n = t && t.success && Array.isArray(t.result) ? t.result : [];
  const r = n.map((e) => ({
    id: e.id,
    name: e.name,
    childrens: [],
  }));
  return y(r);
}
function T(e) {
  const t =
    /<script[^>]*>\s*window\["__SSR_CONFIG_ECOM_FXG_ADMIN"\]\s*=\s*(\{[\s\S]*?\})\s*<\/script>/i;
  const n = (e || "").match(t);
  if (!n || !n[1]) {
    return null;
  }
  const r = n[1];
  const i = r.indexOf('"userData"');
  if (i === -1) {
    return null;
  }
  const s = r.indexOf(":", i);
  const a = r.indexOf("{", s);
  if (s === -1 || a === -1) {
    return null;
  }
  let o = 1;
  let l = a + 1;
  while (l < r.length && o > 0) {
    if (r[l] === "{") {
      o += 1;
    }
    if (r[l] === "}") {
      o -= 1;
    }
    l += 1;
  }
  const c = r.substring(a, l);
  const u = JSON.parse(c);
  if (u && u.user) {
    return u.user;
  } else {
    return null;
  }
}
function A(e) {
  const t = (e || "").split(";");
  let n = "";
  for (const a of t) {
    const e = String(a || "").trim();
    if (e.startsWith("s_v_web_id=")) {
      n = e.split("=")[1] || "";
      break;
    }
  }
  const r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789=";
  let i = "";
  for (let a = 0; a < 128; a += 1) {
    i += r[Math.floor(Math.random() * r.length)];
  }
  const s = String(Date.now()).slice(5) + String(Math.random()).slice(2, 6);
  return {
    verifyFp: n,
    msToken: i,
    lid: s,
  };
}
async function P() {
  const e = await w("https://fxg.jinritemai.com/ffa/mshop/");
  const t = T(e);
  if (!t || !t.token) {
    return [];
  }
  const n = document.cookie || "";
  const r = A(n);
  const i = {
    page: 1,
    pageSize: 100,
    appid: 1,
    __token: t.token,
    _bid: "ffa_order",
    aid: 4272,
    _lid: r.lid,
    verifyFp: r.verifyFp,
    fp: r.verifyFp,
    msToken: r.msToken,
  };
  const s = Object.keys(i)
    .map((e) => `${e}=${encodeURIComponent(i[e])}`)
    .join("&");
  const a = `https://fxg.jinritemai.com/freight/template/getShopFreightTemplate?${s}`;
  const o = await _({
    url: a,
    method: "GET",
    headers: {
      "x-tt-from-appid": "ffa-order",
      "x-tt-from-end": "PC",
      "x-tt-from-page": "https://fxg.jinritemai.com/ffa/g/list",
      cookie: n,
    },
  });
  if (!o || o.code !== 0 || !o.data || typeof o.data !== "object") {
    return [];
  }
  const l = Object.values(o.data);
  return m(
    l.map((e) => ({
      id: e.template_id || e.id,
      name: e.template_name,
    })),
  );
}
function D(e) {
  return new Promise((t) => {
    (0, i.zJ)({
      type: "get_current_cookies",
      data: {
        url: e,
      },
      fun: (e) => {
        const n =
          e &&
          e.result &&
          (e.result.args || (e.result.result && e.result.result.args));
        t(Array.isArray(n) ? n : []);
      },
    });
  });
}
async function M() {
  const e = await D("https://store.weixin.qq.com");
  const t = e.find((e) => e.name === "biz_magic")?.value;
  if (!t) {
    return [];
  }
  const n = e.map((e) => `${e.name}=${e.value}`).join("; ");
  const r = await _({
    url: "https://store.weixin.qq.com/api/trade/getFreightTemplateList",
    method: "GET",
    headers: {
      Biz_magic: t,
      cookie: n,
    },
  });
  const i =
    r && r.success && Array.isArray(r.freightTemplateList)
      ? r.freightTemplateList
      : [];
  return m(
    i.map((e) => ({
      id: e.templateId,
      name: e.name,
    })),
  );
}
async function O() {
  const e = await _({
    url: "https://s.kwaixiaodian.com/rest/pc/product/manage/item/publish/asyncOpt?asyncOpt=asyncExpressTemplateListQuery",
    method: "POST",
    data: {
      limit: 100,
      model: "add",
      step: 1,
      offset: 0,
      keyword: "",
    },
  });
  const t = e && Array.isArray(e.object) ? e.object : [];
  return m(
    t.map((e) => ({
      id: e.id || e.expressTemplateId || e.templateId,
      name: e.name || e.templateName,
    })),
  );
}
async function L() {
  const e = await _({
    url: "https://ark.xiaohongshu.com/api/edith/logistics_tool/template/get_list?page_index=1&page_size=20",
    method: "GET",
  });
  const t =
    e && e.success && e.data && Array.isArray(e.data.templates)
      ? e.data.templates
      : [];
  return m(
    t.map((e) => ({
      id: e.templateId,
      name: e.templateName,
    })),
  );
}
function R(e) {
  if (!e) {
    return null;
  }
  const t = {
    id: String(e.id || "0"),
    name: String(e.name || "我的图片"),
    childrens: [],
  };
  if (Array.isArray(e.childrenDirectoryManageable)) {
    t.childrens = e.childrenDirectoryManageable
      .map((e) => {
        if (typeof e === "string") {
          try {
            return JSON.parse(e);
          } catch (t) {
            return null;
          }
        }
        return e;
      })
      .filter(Boolean)
      .map((e) => R(e))
      .filter(Boolean);
  }
  return t;
}
async function N() {
  const e = await _({
    url: "https://ark.xiaohongshu.com/api/edith/product/material_space/get_directory",
    method: "POST",
    data: {
      sellerId: "",
      option: {
        withEntireTree: true,
      },
    },
  });
  const t = e && e.success && e.data ? e.data.directoryManageable : null;
  const n = R(t);
  return y(n ? [n] : []);
}
const q = {
  async taobao() {
    const [e, t] = await Promise.all([f(b), v().catch(() => [l])]);
    return {
      ...e,
      imageSpaceTree: t,
    };
  },
  async tmall() {
    const e = await S().catch(() => [l]);
    return {
      freightTemplateList: [],
      freightErrorMsg: "",
      imageSpaceTree: e,
    };
  },
  async pinduoduo() {
    const [e, t] = await Promise.all([f(E), I().catch(() => [l])]);
    return {
      ...e,
      imageSpaceTree: t,
    };
  },
  async jd() {
    const [e, t] = await Promise.all([f(x), C().catch(() => [l])]);
    return {
      ...e,
      imageSpaceTree: t,
    };
  },
  async douyin() {
    const e = await f(P);
    return {
      ...e,
      imageSpaceTree: [l],
    };
  },
  async xiaohongshu() {
    const [e, t] = await Promise.all([f(L), N().catch(() => [l])]);
    return {
      ...e,
      imageSpaceTree: t,
    };
  },
  async weidian() {
    const e = await f(M);
    return {
      ...e,
      imageSpaceTree: [l],
    };
  },
  async kuaishou() {
    const e = await f(O);
    return {
      ...e,
      imageSpaceTree: [l],
    };
  },
  async xianyu() {
    return {
      freightTemplateList: [],
      freightErrorMsg: "",
      imageSpaceTree: [l],
    };
  },
  async 1688() {
    return {
      freightTemplateList: [],
      freightErrorMsg: "",
      imageSpaceTree: [l],
    };
  },
};
async function j(e) {
  const t = (e || "").trim();
  const n = q[t];
  const r = n
    ? await n()
    : {
        freightTemplateList: [],
        freightErrorMsg: "",
        imageSpaceTree: [l],
      };
  const i = p[t] === true;
  const s = {
    freightTemplateList: r.freightTemplateList || [],
    freightErrorMsg: r.freightErrorMsg || "",
    freightSupported: i,
    imageSpaceTree: r.imageSpaceTree || [l],
    deliveryTimeList: u[t] || [],
    listingMethodList: d[t] || [],
  };
  return s;
}

require.d(exports, {
  A: function () {
    return w;
  },
});
var r = require("./2473.js");
require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var i = require("./6169.js");
var s = require("./8174.js");
require("./5282.js");
var a = require("./5250.js");
require("./2655.js");
var o = require("./8182.js");
require("./491.js");
var l = require("./7700.js");
var c = require("./2543.js");
var u = c;
require("./9264.js");
async function d() {
  await o.sleep();
  let e = 0;
  while (!document.body.innerHTML.includes("商品详情") && e < 60) {
    if (document.body.innerHTML.includes("别紧张，试试刷新页面或返回首页")) {
      window.location.reload();
      return;
    }
    await o.sleep(1000);
    e++;
  }
  const t = document.querySelector('div[class^="MDL_innerWrapper_"]');
  if (t) {
    try {
      t.querySelector(
        'svg[data-testid="beast-core-modal-icon-close"]',
      )?.parentElement?.click();
      await o.sleep(300);
    } catch (n) {}
  }
}
async function p(e, t) {
  if (t.selectTime !== undefined && t.selectTime !== "") {
    try {
      const n = document.querySelectorAll("#shipment_limit_second label");
      let r = null;
      let i = "";
      for (let e = 0; e < n.length; e++) {
        const s = n[e];
        const a = s.querySelector('div[class*="textWrapper"]');
        if (!a) {
          continue;
        }
        const o = a.textContent.trim();
        if (t.selectTime === "today" && o.includes("当日")) {
          r = s;
          i = o;
          break;
        }
        if (t.selectTime === "24h" && o.includes("24小时")) {
          r = s;
          i = o;
          break;
        }
        if (t.selectTime === "48h" && o.includes("48小时")) {
          r = s;
          i = o;
          break;
        }
      }
      if (!r) {
        for (let e = 0; e < n.length; e++) {
          const t = n[e];
          const s = t.querySelector('div[class*="textWrapper"]');
          if (s && s.textContent.includes("48小时")) {
            r = t;
            i = s.textContent.trim();
            break;
          }
        }
      }
      if (r) {
        r.click();
        e.addSuccessStep("设置物流信息");
      } else {
        e.addErrorStep("设置物流信息", "未找到发货时间选项", false);
      }
    } catch (n) {
      e.addErrorStep("设置物流信息", n.message, false);
    }
  }
}
function h() {
  try {
    return (
      typeof process !== "undefined" && {
        NODE_ENV: "production",
        BASE_URL: "/",
      } &&
      true
    );
  } catch (e) {
    return false;
  }
}
function f(e) {
  if (!h()) {
    e.getDevInstance = function () {
      window.__KMDS_PDD_DEV_PUBLISHER__ ||= new e();
      return window.__KMDS_PDD_DEV_PUBLISHER__;
    };
    e.prototype.devEnsureProgressUi = async function () {
      const t = e.getDevInstance();
      if (!t.progressPopup) {
        await t.initPopup();
        try {
          t.progressPopup.hideCenterDialog();
        } catch (n) {}
      }
      t.progressPopup.clearSteps();
      t.progressPopup.show(false);
      return t;
    };
    e.prototype.devPrepareDetailDataLikeStartBackfill = async function (t) {
      const n = t && typeof t === "object" ? JSON.parse(JSON.stringify(t)) : {};
      let r = e.DEFAULT_SELECT_CATERY_FORM || {};
      try {
        const { mergedConfig: e, moveConfigMeta: t } =
          await this.resolveMoveConfigForPlatform("pinduoduo", {
            productData: n,
          });
        r = this.normalizePddMoveConfig(e || r || {});
      } catch (a) {
        r = this.normalizePddMoveConfig(r || {});
      }
      const i = this.resolveMainImagesBySourceMode(n, r.main_image_source_mode);
      n.main_img = i;
      n.detail_img =
        (this.isDetailImageUploadEnabled(r) && n.description?.images) || [];
      const s = this.convertToDetailData(n, r);
      return {
        detailData: s,
        config: r,
      };
    };
    e.prototype.devResolveDetailData = async function (e, t = "auto") {
      if (!e || typeof e !== "object") {
        throw new Error("JSON 不是对象");
      }
      if (t === "caiji") {
        return this.devPrepareDetailDataLikeStartBackfill(e);
      }
      const n =
        t === "detail" ||
        (t === "auto" &&
          e.movingConfig != null &&
          (e.goods_id || e.productId) &&
          Array.isArray(e.main_img) &&
          e.main_img.length > 0);
      const r =
        t === "auto" &&
        (e.productId || e.goods_id) &&
        e.title &&
        e.sku_key &&
        typeof e.sku_key === "object" &&
        Object.keys(e.sku_key).length > 0 &&
        Array.isArray(e.sku_sort) &&
        e.sku_sort.length > 0;
      if (n || r) {
        const t = JSON.parse(JSON.stringify(e));
        t.custom ||= [];
        if (!t.goods_id && t.productId) {
          t.goods_id = t.productId;
        }
        const n = this.normalizePddMoveConfig(t.movingConfig || {});
        return {
          detailData: t,
          config: n,
        };
      }
      return this.devPrepareDetailDataLikeStartBackfill(e);
    };
    e.prototype.devPersistDetailDataToStorage = async function (e) {
      const t = e && typeof e === "object" ? e : {};
      try {
        localStorage.setItem("goodsDetail", JSON.stringify(t));
        await a.default.savePddProductData(t, 2880);
      } catch (n) {
        throw n;
      }
    };
    e.prototype.devRunFillStep = async function (e, t, n) {
      const r = await this.devEnsureProgressUi();
      const i = JSON.parse(JSON.stringify(t));
      const s =
        n && typeof n === "object"
          ? this.normalizePddMoveConfig(n)
          : this.normalizePddMoveConfig(i.movingConfig || {});
      if (i.imageStorage) {
        r.imageFolderId = i.imageStorage;
      }
      r.uploadedCount = r.uploadedCount || 0;
      r.uploadRetryCount = r.uploadRetryCount || 0;
      const a = {
        waitPageReady: () => r.devWaitGoodsDetailPageReady(),
        uploadMainVideoIfAny: async () => {
          const e = i.video_url && i.video_radio;
          if (e) {
            await r.uploadMainVideo(i);
          }
        },
        uploadImages: () => r.uploadAllImages(i),
        fillTitleAttr: () => r.fillTitleAndAttributes(i),
        fillShipment: () => r.fillShipmentDeliveryTimeIfNeeded(i),
        applyPrice: () => r.applyPriceConfig(i),
        applySkuFilter: () => r.applySkuFilter(i),
        applyPriceAndSkuFilter: async () => {
          await r.applyPriceConfig(i);
          await r.applySkuFilter(i);
        },
        fillSku: () => r.fillSkuOnPage(i),
        persistStorage: () => r.devPersistDetailDataToStorage(i),
        testFillSkuPrice: async () => {
          const e = localStorage.getItem("kdds_pdd_requestBody");
          if (!e || !e.trim()) {
            throw new Error(
              "localStorage 无 kdds_pdd_requestBody：请先在发布页触发含 skus 的保存/校验请求（或任一写入该键的流程）",
            );
          }
          let t;
          try {
            t = JSON.parse(e);
          } catch (s) {
            throw new Error(`kdds_pdd_requestBody 非合法 JSON：${s.message}`);
          }
          if (!t.skus || !Array.isArray(t.skus) || t.skus.length === 0) {
            throw new Error(
              "requestBody.skus 为空：当前缓存的请求体不适用填价测试",
            );
          }
          const n = JSON.parse(JSON.stringify(t));
          r.fillSkuPriceData(n, i);
          try {
            localStorage.setItem("kdds_pdd_requestBody", JSON.stringify(n));
          } catch (a) {}
          (n.skus || []).slice(0, 3).map((e) => ({
            spec: e.spec,
            price: e.price,
            multi_price: e.multi_price,
            quantity: e.quantity,
            quantity_delta: e.quantity_delta,
          }));
        },
        startFillFull: () => r.startFill(i, s),
      };
      const o = a[e];
      if (!o) {
        throw new Error("未知步骤: " + e);
      }
      await o();
      return {
        step: e,
        productId: i.productId || i.goods_id,
      };
    };
  }
}
async function m() {
  try {
    const e = await (0, s.gT)();
    return e || "";
  } catch (e) {
    return "";
  }
}
function g(e) {
  if (e === 1 || e === "1") {
    return 1;
  }
  if (e === 2 || e === "2") {
    return 2;
  }
  const t = Number(e);
  if (t === 1) {
    return 1;
  } else {
    return 2;
  }
}
function y(e, t = {}) {
  let n = e || "";
  if (!n) {
    return "标题读取失败，请检查商品标题";
  }
  const r = (t.title_filter_words || "").trim();
  if (r) {
    const e = r.split(/\s+/).filter(Boolean);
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
  return n;
}
class _ extends i.A {
  constructor() {
    super("pinduoduo");
    this.platform = "pinduoduo";
    this.displayName = "拼多多商家版";
    this.platformName = "拼多多";
    this.supportedDomains = ["mms.pinduoduo.com"];
    this.publishUrls = [
      "https://mms.pinduoduo.com/goods/category",
      "https://mms.pinduoduo.com/goods/goods_add/index",
    ];
    this.setupMessageListener();
  }
  setupMessageListener() {
    window.addEventListener("message", async (e) => {
      if (e.source !== window) {
        return;
      }
      const t = e.data;
      if (t && t.type === "pdd_transform_request") {
        try {
          const e = await this.transformRequestBody(
            t.requestBody,
            t.goodsDetail,
          );
          window.postMessage(
            {
              type: "pdd_transform_response",
              messageId: t.messageId,
              requestBody: e,
              source: "kdcm_pdd_publisher",
            },
            "*",
          );
        } catch (n) {
          window.postMessage(
            {
              type: "pdd_transform_response",
              messageId: t.messageId,
              error: n.message,
              source: "kdcm_pdd_publisher",
            },
            "*",
          );
        }
      }
      if (t && t.type === "pdd_save_to_indexeddb") {
        (async () => {
          try {
            await a.default.savePddProductData(t.data, 2880);
            window.postMessage(
              {
                type: "pdd_save_indexeddb_response",
                messageId: t.messageId,
                success: true,
                source: "kdcm_pdd_publisher",
              },
              "*",
            );
          } catch (n) {
            window.postMessage(
              {
                type: "pdd_save_indexeddb_response",
                messageId: t.messageId,
                success: false,
                error: n.message,
                source: "kdcm_pdd_publisher",
              },
              "*",
            );
          }
        })();
      }
    });
    if (
      typeof chrome !== "undefined" &&
      chrome.runtime &&
      chrome.runtime.onMessage
    ) {
      const e = this;
      chrome.runtime.onMessage.addListener((t, n, r) => {
        if (t.type === "pdd_get_goods_detail") {
          try {
            const e = localStorage.getItem("goodsDetail");
            r(e ? JSON.parse(e) : null);
          } catch (i) {
            r(null);
          }
          return true;
        }
        if (t.type === "pdd_update_goods_detail") {
          try {
            localStorage.setItem("goodsDetail", JSON.stringify(t.data));
            r(true);
          } catch (i) {
            r(false);
          }
          return true;
        }
        if (t.type === "pdd_transform_request_body") {
          (async () => {
            try {
              const n = await e.transformRequestBody(
                t.requestBody,
                t.goodsDetail,
              );
              r({
                success: true,
                requestBody: n,
              });
            } catch (n) {
              r({
                success: false,
                error: n.message,
              });
            }
          })();
          return true;
        }
        if (t.type === "pdd_save_to_indexeddb") {
          (async () => {
            try {
              await a.default.savePddProductData(t.data, 60);
              r({
                success: true,
              });
            } catch (i) {
              r({
                success: false,
                error: i.message,
              });
            }
          })();
          return true;
        }
        if (t.type === "pdd_get_from_indexeddb") {
          (async () => {
            try {
              const e = await a.default.getPddProductData();
              r({
                success: true,
                data: e,
              });
            } catch (i) {
              r({
                success: false,
                error: i.message,
                data: null,
              });
            }
          })();
          return true;
        }
        if (t.type === "pdd_get_cookies") {
          try {
            const e = document.cookie;
            r(e);
          } catch (i) {
            r("");
          }
          return true;
        }
        return (
          t.type === "pdd_send_modified_request" &&
          ((async () => {
            try {
              const e = await fetch(t.url, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "Anti-Content": t.antiContent || "",
                },
                body: JSON.stringify(t.requestBody),
                credentials: "include",
              });
              const n = await e.json();
              r({
                success: n?.success || false,
                status: e.status,
                error_msg: n?.error_msg || "",
                result: n,
              });
            } catch (e) {
              r({
                success: false,
                error: e.message,
              });
            }
          })(),
          true)
        );
      });
    }
  }
  canPublish(e = window.location.href) {
    return (
      e.includes("mms.pinduoduo.com/goods/category") ||
      e.includes("mms.pinduoduo.com/goods/goods_add/index")
    );
  }
  isValidTextInput(e) {
    if (!e || e.type === "file") {
      return false;
    }
    const t = e.getAttribute("placeholder") || "";
    const n = ["请输入", "输入或选择", "自定义", "选择或输入"];
    return n.some((e) => t.includes(e));
  }
  filterValidTextInputs(e) {
    return Array.from(e).filter((e) => this.isValidTextInput(e));
  }
  async publish(e, t = {}) {
    await _.loadDefaultForm();
  }
  getPublishUrl() {
    return "https://mms.pinduoduo.com/goods/category";
  }
  async runDebugTest(e = {}) {
    const t = window.location.href;
    new URLSearchParams(window.location.search);
    await _.loadDefaultForm();
    if (t.includes("mms.pinduoduo.com/goods/category")) {
      await this.insertCategoryConfigCard();
      await this.fillCategory();
      this.startUrlMonitor();
    } else if (t.includes("mms.pinduoduo.com/goods/goods_add/index")) {
      await this.startBackfill();
    }
    return {
      platform: this.platform,
      pageType: "publish",
      message: "拼多多发布器调试测试基础框架已就绪",
      options: e,
      timestamp: new Date().toISOString(),
    };
  }
  startUrlMonitor() {
    if (this._urlMonitorStarted) {
      return;
    }
    this._urlMonitorStarted = true;
    this._lastUrl = window.location.href;
    window.addEventListener("popstate", () => {
      this.handleUrlChange();
    });
    const e = history.pushState;
    const t = history.replaceState;
    const n = this;
    history.pushState = function (...t) {
      e.apply(this, t);
      n.handleUrlChange();
    };
    history.replaceState = function (...e) {
      t.apply(this, e);
      n.handleUrlChange();
    };
    this._urlCheckInterval = setInterval(() => {
      if (window.location.href !== this._lastUrl) {
        this.handleUrlChange();
      }
    }, 500);
  }
  async handleUrlChange() {
    const e = window.location.href;
    if (e !== this._lastUrl) {
      this._lastUrl = e;
      if (e.includes("mms.pinduoduo.com/goods/goods_add/index")) {
        this.stopUrlMonitor();
        await o.sleep(2000);
        await this.startBackfill();
      }
    }
  }
  stopUrlMonitor() {
    if (this._urlCheckInterval) {
      clearInterval(this._urlCheckInterval);
      this._urlCheckInterval = null;
    }
    this._urlMonitorStarted = false;
  }
  async uploadMainImgForLocal(e) {
    this.updateWorkingText("正在上传商品主图...");
    try {
      let t = e.mainMedia
        ? e.mainMedia.filter((e) => e.type === "image").map((e) => e.url)
        : [];
      if (t.length <= 0) {
        return;
      }
      t = t.slice(0, 10);
      const n = t.length;
      let r = e.goods_id || e.productId || "unk";
      let i = r;
      let s = [];
      for (let e = 0; e < t.length; e++) {
        let n = {
          url: t[e],
          name: `${i}_main_${e}`,
          type: "main",
          index: e,
        };
        s.push(n);
      }
      let a = await this.queryUploadedImages(r + "_main", t.length);
      if (a.length > 0) {
        const e = new Set(a.map((e) => e.name));
        s.length;
        s = s.filter((t) => {
          const n = e.has(t.name);
          return !n;
        });
      }
      if (s.length > 0) {
        for (let e = 0; e < s.length; e++) {
          const t = s[e];
          await this.uploadSingleImage(t.url, t.name, t.type);
        }
      }
      let l = $('span:contains("图片空间上传")');
      if (!l) {
        const e = document.querySelectorAll("button");
        const t = Array.from(e).filter((e) => {
          const t = e.textContent || e.innerText;
          return t.includes("图片空间上传");
        });
        if (!t) {
          return;
        }
        l = t;
      }
      l.click();
      await o.sleep();
      const c = await this.findPopupSimple(
        ".MDL_container_5-178-0",
        ".MDL_header_5-178-0",
        "图片空间",
      );
      if (!c) {
        return;
      }
      const u = c.querySelector(
        'input[type="text"][placeholder="请输入图片名称"]',
      );
      if (!u) {
        return;
      }
      const d = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      ).set;
      d.call(u, `${i}_main`);
      u.dispatchEvent(
        new Event("input", {
          bubbles: true,
          cancelable: true,
        }),
      );
      const p = $('.MDL_container_5-178-0 div:contains("查询")');
      if (p) {
        p.click();
      }
      await o.sleep(1500);
      const h = c.querySelectorAll(".Scrollbar_wrapper_5-178-0 img");
      for (let e = 0; e < n; e++) {
        const t = h[e];
        if (t) {
          t?.click();
          await o.sleep(300);
        }
      }
      const f = c.querySelectorAll("button");
      const m = Array.from(f).filter((e) => {
        const t = e.textContent || e.innerText;
        return t.includes("确认") || t.includes("确");
      });
      if (m) {
        m[0].click();
      }
      this.addSuccessStep("主图上传", "上传主图成功");
    } catch (t) {
      this.addErrorStep("主图上传", "上传主图失败");
    }
  }
  async findPopupSimple(e, t, n) {
    const r = document.querySelectorAll(`${e}`);
    for (const i of r) {
      const e = i.querySelector(`${t}`);
      if (e && (e.textContent || e.innerText).trim() === n.trim()) {
        return i;
      }
    }
    return null;
  }
  resolvePddCategorySearchKeywords(e, t = {}) {
    const n = String(t.category_custom_name || "").trim();
    if (String(t.category_type) === "2" && n) {
      return n;
    }
    const r = e?.categoryName || e?.title || "";
    return r;
  }
  async setReactInputValue(e, t) {
    if (!e) {
      return;
    }
    e.focus();
    const n = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    n.call(e, t);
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
    await o.sleep(500);
  }
  async trySelectFirstPddCategorySearchItem(e, t = {}) {
    const n = t.timeoutMs ?? 3000;
    const r = t.intervalMs ?? 500;
    if (!e) {
      return false;
    }
    e.focus();
    e.click();
    await o.sleep(300);
    const i = Date.now();
    while (Date.now() - i < n) {
      const t = document.querySelectorAll('li[class^="SPP_searchItem_"]');
      if (t.length > 0) {
        t[0].click();
        await o.sleep(300);
        (t[0].innerText || t[0].textContent || "").trim();
        return true;
      }
      e.click();
      await o.sleep(r);
    }
    return false;
  }
  buildPddCategoryPageBaseAttr(e) {
    const t = {};
    if (e?.parameters && typeof e.parameters === "object") {
      Object.assign(t, e.parameters);
    }
    if (e?.baseAttr && typeof e.baseAttr === "object") {
      Object.assign(t, e.baseAttr);
    }
    if (e?.base_attr && typeof e.base_attr === "object") {
      Object.assign(t, e.base_attr);
    }
    return t;
  }
  async waitForPddCategoryPropertyArea(e = 3000, t = 200) {
    const n = Date.now();
    while (Date.now() - n < e) {
      const e = document.querySelectorAll(".propertys-area .property-item");
      if (e.length > 0) {
        return true;
      }
      await o.sleep(t);
    }
    return false;
  }
  _resolvePddCategoryPropertyFillValue(e, t, n = {}) {
    if (e === "品牌") {
      const e = String(n.brand_type);
      if (e === "2") {
        return "无品牌";
      }
      if (e === "3") {
        return "OTHER";
      }
      if (e === "4") {
        const e = String(n.brand_custom_name || "").trim();
        if (e) {
          return `${e},无品牌`;
        } else {
          return "无品牌";
        }
      }
      return t || "无品牌";
    }
    return t || "待完善";
  }
  _parsePddCatPropCandidates(e) {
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
  _getPddCategoryPropertyItemInput(e) {
    const t = e.querySelector(
      '[data-testid="beast-core-select"] input[data-testid="beast-core-select-htmlInput"]',
    );
    if (t) {
      return {
        input: t,
        isCombobox: true,
      };
    }
    const n = e.querySelector(
      'input[data-testid="beast-core-input-htmlInput"]',
    );
    if (n) {
      return {
        input: n,
        isCombobox: false,
      };
    } else {
      return null;
    }
  }
  _getPddCategoryPropertyCurrentValue(e, t, n) {
    if (n) {
      const n = e.querySelector('[class^="IPT_mirror_"]');
      const r = (n?.textContent || "").trim();
      if (r && r !== "请选择") {
        return r;
      }
      const i = (t?.value || "").trim();
      if (i && i !== "请选择") {
        return i;
      } else {
        return "";
      }
    }
    return (t?.value || "").trim();
  }
  _pddQueryOpenSelectDropdownOptions() {
    const e = document.querySelector('ul[class^="ST_dropdownPanel_"]');
    if (e) {
      return Array.from(e.querySelectorAll("li")).filter((e) => {
        const t = (e.innerText || e.textContent || "").trim();
        return !!t && !t.includes("搜索无结果");
      });
    } else {
      return [];
    }
  }
  _pddPickSelectOption(e, t) {
    if (!e?.length || t == null || t === "") {
      return null;
    }
    const n = String(t).trim();
    if (!n) {
      return null;
    }
    for (const r of e) {
      const e = (r.innerText || r.textContent || "").trim();
      if (e === n) {
        return r;
      }
    }
    for (const r of e) {
      const e = (r.innerText || r.textContent || "").trim();
      if (e && (e.includes(n) || n.includes(e))) {
        return r;
      }
    }
    return null;
  }
  _pddPickFirstSelectOption(e, t) {
    if (!e?.length) {
      return null;
    }
    if (t === "品牌") {
      for (const n of e) {
        const e = (n.innerText || n.textContent || "").trim();
        if (e.includes("无品牌")) {
          return n;
        }
      }
    }
    return e[0];
  }
  _pddRemoveOpenSelectDropdown() {
    const e = document.querySelector('ul[class^="ST_dropdownPanel_"]');
    if (e?.parentNode) {
      try {
        e.parentNode.removeChild(e);
      } catch (t) {}
    }
  }
  async _fillPddCategoryPropertySelect(e, t, n, r) {
    const i = this._parsePddCatPropCandidates(t);
    if (!i.length) {
      return;
    }
    try {
      e.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    } catch (l) {}
    await o.sleep(100);
    for (const c of i) {
      e.click();
      await o.sleep(200);
      let t = this._pddQueryOpenSelectDropdownOptions();
      if (!t.length) {
        r.call(e, c);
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
        await o.sleep(300);
        e.click();
        await o.sleep(200);
        t = this._pddQueryOpenSelectDropdownOptions();
      }
      if (!t.length) {
        continue;
      }
      let i = this._pddPickSelectOption(t, c);
      i ||= this._pddPickFirstSelectOption(t, n);
      if (i) {
        i.click();
        await o.sleep(300);
        this._pddRemoveOpenSelectDropdown();
        return;
      }
    }
    e.click();
    await o.sleep(200);
    const s = this._pddQueryOpenSelectDropdownOptions();
    const a = this._pddPickFirstSelectOption(s, n);
    if (a) {
      a.click();
      await o.sleep(300);
    }
    this._pddRemoveOpenSelectDropdown();
  }
  async _fillPddCategoryPropertyText(e, t, n) {
    e.focus();
    await o.sleep(100);
    n.call(e, t);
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
    await o.sleep(100);
    e.blur();
    await o.sleep(200);
  }
  async fillPddCategoryPageAttributes(e, t = {}) {
    const n = await this.waitForPddCategoryPropertyArea(3000, 200);
    if (!n) {
      return;
    }
    const r = this.buildPddCategoryPageBaseAttr(e);
    const i = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    const s = 3;
    const a = 500;
    for (let l = 0; l < s; l++) {
      const e = document.querySelectorAll(".propertys-area .property-item");
      if (e.length === 0) {
        break;
      }
      let n = 0;
      for (const s of e) {
        const e = s.querySelector(".property-item-label");
        if (!e) {
          continue;
        }
        const l = !!e.querySelector(".text-danger");
        const c = (e.textContent || "")
          .replace(/\*\s*/g, "")
          .replace(/\s+/g, " ")
          .trim();
        if (!c) {
          continue;
        }
        const u = this._getPddCategoryPropertyItemInput(s);
        if (!u?.input) {
          continue;
        }
        const { input: d, isCombobox: p } = u;
        const h = this._getPddCategoryPropertyCurrentValue(s, d, p);
        if (h) {
          continue;
        }
        const f = String(r[c] || "").trim();
        if (!l && !f && p) {
          continue;
        }
        const m = this._resolvePddCategoryPropertyFillValue(c, f, t);
        if (p) {
          await this._fillPddCategoryPropertySelect(d, m, c, i);
        } else {
          await this._fillPddCategoryPropertyText(d, m, i);
        }
        const g = this._getPddCategoryPropertyCurrentValue(s, d, p);
        if (g && g !== h) {
          n++;
        }
        await o.sleep(a);
      }
      if (n === 0) {
        break;
      }
    }
  }
  async fillCategory() {
    let e = false;
    let t = await this.loadProductData();
    if (t && t?.productId && t?.title) {
      e = true;
    }
    if (e) {
      if (!this.progressPopup) {
        await this.initPopup(false);
        this.addSuccessStep("初始化成功", "初始化成功，开始处理数据...");
      }
      if (document.querySelector('div[class^="category_v4_catePanel"]')) {
        localStorage.setItem("pdd_is_category_v4", "1");
      } else {
        localStorage.removeItem("pdd_is_category_v4");
      }
      const e = await this.waitForElements(
        ' #pdd-app-skeleton-main-content  div[class^="TAB_outerWrapper_5"] div[data-testid="beast-core-tab-itemLabel-wrapper"] ',
        5000,
        500,
      );
      if (e) {
        const t = e[1];
        if (t) {
          t.click();
        }
      }
      let r = {};
      try {
        const e = await this.resolveMoveConfigForPlatform("pinduoduo", {
          productData: t,
        });
        r = e?.mergedConfig || {};
      } catch (n) {}
      const i = document.querySelector('input[class^="IPT_input_"]');
      const s = !!i && !!String(i.placeholder || "").includes("商品标题组成");
      let a = "";
      a = s ? t.title || "" : this.resolvePddCategorySearchKeywords(t, r);
      if (i && a) {
        i.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        await new Promise((e) => setTimeout(e, 300));
        if (s) {
          await this.uploadMainImgForLocal(t);
          this.updateWorkingText("正在填写商品标题...");
        } else {
          this.updateWorkingText("正在填写类目...");
        }
        await this.setReactInputValue(i, a);
        if (s) {
          i.blur();
          await o.sleep(100);
          document.body.click();
        } else {
          const e = await this.trySelectFirstPddCategorySearchItem(i);
          if (e) {
            this.updateWorkingText("正在填写类目属性...");
            await this.fillPddCategoryPageAttributes(t, r);
          }
        }
      }
      if (this.progressPopup) {
        this.progressPopup.hideCenterDialog();
        const e = "请手动确认类目，并点击“下一步”按钮。";
        if (s) {
          this.addSuccessStep("标题填写成功", e);
        } else {
          this.addSuccessStep("类目处理完成", `已尝试自动选择类目，${e}`);
        }
      }
      await this.notifyPopUp();
    }
  }
  async startBackfill() {
    let e = false;
    let t = await this.loadProductData();
    if (t && t?.productId && t?.title) {
      e = true;
    }
    let n = null;
    try {
      n = await a.default.getPddProductData();
      if (!n) {
        const e = localStorage.getItem("goodsDetail");
        if (e) {
          n = JSON.parse(e);
        }
      }
    } catch (r) {
      try {
        const e = localStorage.getItem("goodsDetail");
        if (e) {
          n = JSON.parse(e);
        }
      } catch (i) {}
    }
    if (n && n.fill_price_complete !== undefined) {
      if (!this.progressPopup) {
        await this.initPopup();
      }
      if (n.fill_price_complete === true) {
        this.addSuccessStep("填充SKU价格、图片");
      } else {
        this.addErrorStep("填充SKU价格、图片", "填充失败，请检查数据", false);
      }
      await this.updateExecuteStatus("complete");
      try {
        await a.default.clearPddProductData();
      } catch (r) {}
      localStorage.removeItem("goodsDetail");
      try {
        const e =
          "goods_manager_execute_productData_" + (this.platform || "pinduoduo");
        await a.default.removeCachedData(e);
      } catch (r) {}
      if (this.progressPopup) {
        this.progressPopup.hideCenterDialog();
        this.progressPopup.show();
        this.addSuccessStep("搬家任务完成");
      }
      this.submitMoveResult(
        this.progressPopup ? this.progressPopup.getState() : null,
        n,
        this.platform,
      );
      if (n.movingConfig && n.movingConfig.uploadMethod === "2") {
        await o.sleep(2000);
        const e = document.querySelector(".goods-footer button");
        if (e && e.textContent.includes("提交并上架")) {
          e.click();
        }
      }
    } else if (e) {
      if (window.__CJ_PDD_PUBLISHER_RUNNING) {
        return;
      }
      window.__CJ_PDD_PUBLISHER_RUNNING = true;
      await this.updateExecuteStatus("run");
      if (this.progressPopup) {
        this.restorePopupState();
      } else {
        await this.initPopup();
      }
      this.progressPopup.addStep("解析数据", true);
      this.progressPopup.showCenterDialog(
        "拼多多搬家",
        "解析数据成功，开始处理数据...",
      );
      let e = _.DEFAULT_SELECT_CATERY_FORM || {};
      try {
        const { mergedConfig: n, moveConfigMeta: r } =
          await this.resolveMoveConfigForPlatform("pinduoduo", {
            productData: t,
          });
        e = this.normalizePddMoveConfig(n || e || {});
      } catch (r) {
        e = this.normalizePddMoveConfig(e || {});
      }
      let n = this.resolveMainImagesBySourceMode(t, e.main_image_source_mode);
      t.main_img = n;
      t.detail_img =
        (this.isDetailImageUploadEnabled(e) && t.description?.images) || [];
      let i = this.convertToDetailData(t, e);
      await this.startFill(i, e);
    }
  }
  toBool(e) {
    return e === true || e === "true";
  }
  normalizePddMoveConfig(e = {}) {
    const t =
      e.detail_image_upload !== false &&
      e.detail_image_upload !== "false" &&
      e.detail_image_upload !== 0 &&
      e.detail_image_upload !== "0";
    const n = Number(e.stock_mode) === 2 ? 2 : 1;
    const r = n === 2 ? String(parseInt(e.stock_custom_value, 10) || 0) : "";
    const i = String(
      e.listing_method || e.shelfMethod || e.shelf_method || "",
    ).trim();
    const s = i === "online" || i === "立即上架" ? "online" : "draft";
    const a = Number(e.product_code_mode ?? e.productCode ?? 1);
    let o = "1";
    if (a === 2) {
      o = "2";
    } else if (a === 3) {
      o = "4";
    } else if (a === 4) {
      o = "3";
    }
    const l = Number(e.spec_code_mode ?? e.specCode ?? 1);
    const c = l === 2 ? "1" : "0";
    const u = String(e.image_space_id || e.folderId || "0");
    const d = e.image_space_full_name || e.folderPath || "";
    const p = Array.isArray(e.folderName)
      ? e.folderName
      : d
        ? String(d).split("/").filter(Boolean)
        : e.folderName || [];
    const h = Number(e.main_image_size_mode ?? e.mainImage_radio ?? 1);
    const f = h === 2 ? "800x800" : "original";
    const m = Number(e.main_image_source_mode ?? 3);
    const y = g(e.pdd_single_buy_rule_type);
    const _ = Number.parseFloat(e.pdd_single_buy_percent);
    const w = Number.parseFloat(e.pdd_single_buy_fixed_yuan);
    const b = Number(e.sku_image_mode ?? 1);
    const v = e.skuUpload ?? e.sku_upload;
    let k = true;
    if (b === 4) {
      k = false;
    } else if (v !== undefined && v !== null) {
      k = v !== false && v !== "false" && v !== 0 && v !== "0";
    }
    return {
      ...e,
      type: e.price_type ?? e.type ?? 1,
      multiplier: e.price_multiplier ?? e.multiplier ?? 1,
      addition: e.price_addition ?? e.addition ?? 0,
      priceType: e.price_decimal_mode ?? e.priceType ?? 2,
      mainImage_radio: String(h === 2 ? 2 : 1),
      imageSize: f,
      main_image_size_mode: h,
      main_image_source_mode: m,
      md5Value: e.md5Value ?? e.main_image_encrypt ?? e.imageMd5 ?? false,
      videoUpload: e.videoUpload ?? e.main_image_video ?? true,
      skuUpload: k,
      sku_image_mode: b,
      detail_image_upload: t,
      stock: r,
      stock_mode: n,
      productCode: o,
      product_code_mode: o,
      specCode: c,
      listing_method: s === "online" ? "online" : "draft",
      shelfMethod: s,
      releases_radio: s === "online" ? "0" : "1",
      uploadMethod: s === "online" ? "2" : "1",
      deliveryTime:
        e.delivery_time || e.deliveryTime || e.delivery_time_mode || "48h",
      freightTemplateId: String(
        e.freight_template_id || e.freightTemplateId || e.freightTemplate || "",
      ),
      freightTemplate: String(e.freight_template_id || e.freightTemplate || ""),
      folderId: u,
      folderName: p,
      folderPath: d,
      image_space_id: u,
      image_space_full_name: d,
      pdd_single_buy_rule_type: y,
      pdd_single_buy_percent: Number.isFinite(_) ? _ : 20,
      pdd_single_buy_fixed_yuan: Number.isFinite(w) ? w : 1,
    };
  }
  enrichSkuPriceStockFromGoods(e) {
    if (!e || typeof e !== "object") {
      return;
    }
    const t = e.sku_price;
    if (!t || typeof t !== "object") {
      return;
    }
    const n = new Map();
    if (Array.isArray(e.skuList)) {
      for (const s of e.skuList) {
        if (s && s.skuId != null) {
          n.set(String(s.skuId), s);
        }
      }
    }
    const r = e.sku_stock;
    const i =
      r &&
      typeof r === "object" &&
      !Array.isArray(r) &&
      Object.keys(r).length > 0;
    for (const [s, a] of Object.entries(t)) {
      if (!a || typeof a !== "object") {
        continue;
      }
      const e =
        (a.stock != null && a.stock !== "") ||
        (a.quantity != null && a.quantity !== "") ||
        (a.inventory != null && a.inventory !== "");
      if (e) {
        continue;
      }
      if (i && r[s] != null) {
        const e = r[s];
        a.stock =
          typeof e === "object" && e != null && e.stock != null ? e.stock : e;
        continue;
      }
      const t = n.get(String(s));
      if (t) {
        const e = t.stock ?? t.quantity ?? t.inventory;
        if (e != null && e !== "") {
          a.stock = e;
        }
      }
    }
  }
  computePddFallbackInventory(e) {
    if (!e) {
      return null;
    }
    if (e.inventory != null && e.inventory !== "") {
      const t = parseInt(String(e.inventory), 10);
      if (!isNaN(t)) {
        return t;
      }
    }
    if (Array.isArray(e.skuList) && e.skuList.length) {
      const t = [];
      for (const n of e.skuList) {
        const e = n && (n.stock ?? n.quantity ?? n.inventory);
        if (e != null && e !== "") {
          const n = parseInt(String(e), 10);
          if (!isNaN(n)) {
            t.push(n);
          }
        }
      }
      if (t.length) {
        return Math.max(...t);
      }
    }
    return null;
  }
  resolvePddInventoryString(e, t) {
    if (Number(e.stock_mode) === 2) {
      return String(parseInt(String(e.stock ?? 0), 10) || 0);
    }
    const n = this.computePddFallbackInventory(t);
    if (n != null) {
      return String(n);
    } else {
      return "999";
    }
  }
  resolveNoSpecStock(e) {
    if (!e) {
      return 999;
    }
    const t = e.movingConfig || {};
    const n = Number(t.stock_mode ?? e.stock_mode ?? 1);
    if (n === 2) {
      const n = t.inventory ?? e.inventory;
      if (n != null && n !== "") {
        const e = parseInt(String(n), 10);
        if (!isNaN(e)) {
          return e;
        }
      }
      return 0;
    }
    const r = e.sku_stock || {};
    const i = r.default;
    if (i != null) {
      if (typeof i === "object") {
        const e = i.stock ?? i.quantity ?? i.inventory;
        if (e != null && e !== "") {
          const t = parseInt(String(e), 10);
          if (!isNaN(t)) {
            return t;
          }
        }
      } else {
        const e = parseInt(String(i), 10);
        if (!isNaN(e)) {
          return e;
        }
      }
    }
    const s = e.sku_price?.default;
    if (s && typeof s === "object") {
      const e = s.stock ?? s.quantity ?? s.inventory;
      if (e != null && e !== "") {
        const t = parseInt(String(e), 10);
        if (!isNaN(t)) {
          return t;
        }
      }
    }
    return 999;
  }
  resolveNoSpecPriceRecord(e) {
    if (!e) {
      return null;
    }
    const t = e.price_detail?.default;
    if (t != null) {
      if (typeof t === "object") {
        return {
          ...t,
        };
      } else {
        return {
          price: t,
        };
      }
    }
    const n = e.sku_price?.default;
    if (n != null) {
      if (typeof n === "object") {
        return {
          ...n,
        };
      } else {
        return {
          price: n,
        };
      }
    } else if (e.price != null && e.price !== "") {
      return {
        price: e.price,
      };
    } else {
      return null;
    }
  }
  fillNoSpecSkuPriceDataInRequest(e, t, n, r) {
    const i = this.resolveNoSpecPriceRecord(t);
    if (!i) {
      return;
    }
    const s = this.resolveNoSpecStock(t);
    const a = {
      ...i,
      stock: i.stock != null && i.stock !== "" ? i.stock : s,
    };
    let o = 0;
    let l = 0;
    for (const c of n) {
      if (c.spec && c.spec.length > 0) {
        continue;
      }
      const e = this.extractPrice(a);
      const [t, n] = this.priceToFenAndYuan(e);
      const i = this.computePddSingleBuyYuan(e, r);
      const [u, d] = this.priceToFenAndYuan(i);
      const p = this.extractStock(a, s);
      c.multi_price = t;
      c.multi_price_in_yuan = n;
      c.price = u;
      c.price_in_yuan = d;
      c.is_onsale = 1;
      delete c.quantity;
      c.quantity_delta = p;
      o = Math.max(o, e);
      l++;
    }
    if (l === 0 && n.length > 0) {
      const e = n[0];
      const t = this.extractPrice(a);
      const [i, l] = this.priceToFenAndYuan(t);
      const c = this.computePddSingleBuyYuan(t, r);
      const [u, d] = this.priceToFenAndYuan(c);
      const p = this.extractStock(a, s);
      e.multi_price = i;
      e.multi_price_in_yuan = l;
      e.price = u;
      e.price_in_yuan = d;
      e.is_onsale = 1;
      delete e.quantity;
      e.quantity_delta = p;
      o = Math.max(o, t);
    }
    if (o > 0) {
      const [t, n] = this.priceToFenAndYuan(o + 2);
      e.market_price = t;
      e.market_price_in_yuan = n;
    }
  }
  computePddSingleBuyYuan(e, t = {}) {
    const n = Number.parseFloat(e);
    if (!Number.isFinite(n)) {
      return 0;
    }
    const r = g(t.pdd_single_buy_rule_type);
    if (r === 2) {
      const e = Number.parseFloat(t.pdd_single_buy_fixed_yuan);
      const r = Number.isFinite(e) ? e : 1;
      return Math.max(0, n + r);
    }
    const i = Number.parseFloat(t.pdd_single_buy_percent);
    const s = (Number.isFinite(i) ? i : 20) / 100;
    return Math.max(0, n * (1 + s));
  }
  resolveMainImagesBySourceMode(e = {}, t = 3) {
    const n = Array.isArray(e.mainMedia) ? e.mainMedia : [];
    const r = n
      .filter((e) => e.type === "image")
      .map((e) => e.url)
      .filter(Boolean);
    const i = n
      .filter((e) => e.type === "mobile_image")
      .map((e) => e.url)
      .filter(Boolean);
    const s = Number(t || 3);
    if (s === 1) {
      if (r.length > 0) {
        return r;
      } else {
        return i;
      }
    } else if (i.length > 0) {
      return i;
    } else {
      return r;
    }
  }
  isDetailImageUploadEnabled(e = {}) {
    const t = e?.detail_image_upload ?? e?.movingConfig?.detail_image_upload;
    return t !== false && t !== "false" && t !== 0 && t !== "0";
  }
  preprocessTitleByMoveConfig(e, t = {}) {
    return y(e, t);
  }
  async devWaitGoodsDetailPageReady() {
    return d();
  }
  async fillShipmentDeliveryTimeIfNeeded(e) {
    return p(this, e);
  }
  async startFill(e, t) {
    try {
      window.onbeforeunload = null;
      const e = document.createElement("script");
      e.textContent = "(function(){ window.onbeforeunload = null; })()";
      document.body.appendChild(e);
      e.remove();
    } catch (n) {}
    setTimeout(() => {
      try {
        window.onbeforeunload = null;
        const e = document.createElement("script");
        e.textContent = "(function(){ window.onbeforeunload = null; })()";
        document.body.appendChild(e);
        e.remove();
      } catch (n) {}
    }, 3000);
    await this.devWaitGoodsDetailPageReady();
    if (e.imageStorage) {
      this.imageFolderId = e.imageStorage;
    }
    this.uploadedCount = 0;
    this.uploadRetryCount = 0;
    try {
      e.pdd_move_cateName =
        document.querySelector("#goods-category .sort-name ")?.innerText || "";
      e.move_platform_cateName =
        document.querySelector("#goods-category .sort-name ")?.innerText || "";
      let t = false;
      const n = e.video_url && e.video_radio;
      if (n) {
        this.updateWorkingText("正在上传主图视频");
        this.uploadVideoPromise = await this.uploadMainVideo(e)
          .then(() => {
            t = true;
            this.addSuccessStep("主图视频上传");
          })
          .catch((t) => {
            e.video_upload = {
              video_name: "error",
              check_comment: t.message,
            };
            this.addErrorStep("主图视频上传", t.message, false);
          });
      }
      this.updateWorkingText("正在上传图片");
      try {
        await this.uploadAllImages(e);
        this.addSuccessStep("图片上传");
      } catch (r) {
        this.addErrorStep("图片上传", r.message, false);
      }
      this.updateWorkingText("正在填充标题及属性");
      try {
        await this.fillTitleAndAttributes(e);
        this.addSuccessStep("填充标题及属性");
      } catch (r) {
        this.addErrorStep("填充标题及属性", r.message, false);
      }
      if (n && !t) {
        const e = 10;
        for (let n = 0; n < e && !t; n++) {
          await o.sleep(2000);
        }
      }
      await this.fillShipmentDeliveryTimeIfNeeded(e);
      await this.applyPriceConfig(e);
      await this.applySkuFilter(e);
      this.updateWorkingText("正在填充SKU规格");
      await this.fillSkuOnPage(e);
    } catch (i) {
      this.addErrorStep("整体流程", i?.message || String(i));
    } finally {
      window.__CJ_PDD_PUBLISHER_RUNNING &&= false;
      if (this.progressPopup) {
        this.progressPopup.hideCenterDialog();
      }
    }
  }
  updateWorkingText(e) {
    if (this.progressPopup) {
      this.progressPopup.showCenterDialog("拼多多搬家", e);
    }
  }
  async applyPriceConfig(e) {
    if (!e || typeof e !== "object") {
      return;
    }
    const t = e.movingConfig;
    if (t && typeof t === "object") {
      if (e.priceTypes == null && t.priceTypes != null) {
        e.priceTypes = t.priceTypes;
      }
      if (e.num1 == null && t.num1 != null) {
        e.num1 = t.num1;
      }
      if (e.num2 == null && t.num2 != null) {
        e.num2 = t.num2;
      }
      if (e.digit == null && t.digit != null) {
        e.digit = t.digit;
      }
    }
    if (
      !e.sku_price ||
      typeof e.sku_price !== "object" ||
      !!Array.isArray(e.sku_price)
    ) {
      e.sku_price = {};
    }
    let n = parseInt(e.priceTypes, 10);
    if (!Number.isFinite(n)) {
      n = 1;
    }
    let r = Number.parseFloat(e.num1);
    if (!Number.isFinite(r)) {
      r = 1;
    }
    let i = Number.parseFloat(e.num2);
    if (!Number.isFinite(i)) {
      i = 0;
    }
    let s = parseInt(e.digit, 10);
    if (!Number.isFinite(s) || s < 0) {
      s = 2;
    }
    s = Math.min(s, 6);
    e.priceTypes = String(n);
    e.num1 = r;
    e.num2 = i;
    e.digit = s;
    const o = s;
    const l = "*";
    if (
      n === 2 &&
      e.sku_subPrice &&
      typeof e.sku_subPrice === "object" &&
      !Array.isArray(e.sku_subPrice) &&
      Object.keys(e.sku_subPrice).length > 0
    ) {
      const t = e.sku_price;
      const n = e.sku_subPrice;
      if (Object.keys(n).length !== Object.keys(t).length) {
        e.sku_subPrice = {
          ...t,
          ...n,
        };
      }
      e.sku_price = {
        ...e.sku_subPrice,
      };
    }
    let c = 0;
    for (const a of Object.keys(e.sku_price)) {
      const t = e.sku_price[a];
      if (!t || t.price === undefined || t.price === "") {
        continue;
      }
      const n = Number.parseFloat(t.price);
      if (!Number.isFinite(n)) {
        continue;
      }
      let s;
      s =
        r <= 0
          ? (n + i).toFixed(o)
          : l === "*"
            ? (n * r + i).toFixed(o)
            : (n / r + i).toFixed(o);
      t.price = s;
      c++;
    }
    if (c === 0) {
      Object.keys(e.sku_price).length;
    }
    Object.keys(e.sku_price).length;
    if (t && typeof t === "object") {
      t.priceTypes = e.priceTypes;
      t.num1 = r;
      t.num2 = i;
      t.digit = s;
    }
    try {
      localStorage.setItem("goodsDetail", JSON.stringify(e));
      await a.default.savePddProductData(e, 2880);
    } catch (u) {}
  }
  async applySkuFilter(e) {
    const t = e.filterWords;
    if (!t) {
      return;
    }
    if (!e.sku_key || typeof e.sku_key !== "object") {
      e.sku_key = {};
    }
    if (!e.sku_img || typeof e.sku_img !== "object") {
      e.sku_img = {};
    }
    const n = t.split(" ").filter((e) => e);
    for (const [i, s] of Object.entries(e.sku_key)) {
      e.sku_key[i] = s.map((e) => {
        for (const t of n) {
          e = e.replaceAll(t, "");
        }
        return e;
      });
    }
    for (const [i, s] of Object.entries(e.sku_img)) {
      let t = i;
      for (const e of n) {
        t = t.replaceAll(e, "");
      }
      if (t !== i) {
        e.sku_img[t] = s;
      }
    }
    try {
      localStorage.setItem("goodsDetail", JSON.stringify(e));
      await a.default.savePddProductData(e, 2880);
    } catch (r) {}
  }
  async loadProductData() {
    try {
      const e =
        "goods_manager_execute_productData_" + (this.platform || "pinduoduo");
      const t = await a.default.getCachedData(e);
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
  async initPopup(e = true) {
    this.progressPopup = new l.A({
      logo: "https://file.dianshangjiaofu.com/image/1713771174763/newhome40.png",
      title: "拼多多搬家",
      contactInfo: {
        qrcode:
          "https://file.dianshangjiaofu.com/image/1747209196182/20250514-155259.jpg",
        phone: "400-123-4567",
        qq: "123456789",
        wechat: "customer_service",
      },
    });
    if (e) {
      this.restorePopupState();
    }
    this.progressPopup.show();
    this.progressPopup.showCenterDialog("拼多多搬家", "正在初始化...", true);
    return this.progressPopup;
  }
  savePopupState() {
    if (!this.progressPopup) {
      return;
    }
    const e = this.progressPopup.getState();
    const t = _.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
    localStorage.setItem(t, JSON.stringify(e));
  }
  restorePopupState() {
    const e = _.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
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
    const e = _.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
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
  convertToDetailData(e, t) {
    t = this.normalizePddMoveConfig(t || {});
    this.enrichSkuPriceStockFromGoods(e);
    const n = this.resolvePddInventoryString(t, e);
    let r = 0;
    if (e?.price && e.price !== "") {
      r = parseFloat(e.price || 0);
    } else if (e.skuList && e.skuList.length > 0) {
      r = parseFloat(e.skuList[0].price || 0);
    }
    let i = {};
    if (e.parameters) {
      Object.assign(i, e.parameters);
    } else if (e.baseAttr) {
      Object.assign(i, e.baseAttr);
    }
    if (i.面料名称 && !i.面料俗称) {
      i.面料俗称 = i.面料名称;
    }
    if (i.影像分辨率 && !i.分辨率) {
      i.分辨率 = i.影像分辨率;
    }
    i.拍摄角度 &&= i.拍摄角度.replace("°", "");
    if (i.版型 && !i.服装版型) {
      i.服装版型 = i.版型;
    }
    if (i.产品类别 && !i.产品类型) {
      i.产品类型 = i.产品类别;
    }
    if (i.规格 && !i.规格类型) {
      let e = i.规格;
      if (e.includes("正常")) {
        e = "常规单品";
      }
      i.规格类型 = e;
    }
    if (i.非特化妆品备案证号 && !i.化妆品批准文号) {
      i.化妆品批准文号 = i.非特化妆品备案证号;
    }
    if (i.鞋制作工艺 && !i.制作工艺) {
      i.制作工艺 = i.鞋制作工艺.replace("鞋", "");
    }
    if (i.可否伸缩 && !i.是否可伸缩) {
      i.是否可伸缩 = i.可否伸缩.includes("不") ? "不可伸缩" : "可伸缩";
    }
    if (i.鞋垫材质) {
      let e = i.鞋垫材质;
      if (e.includes("羊毛")) {
        e = "羊毛";
      } else if (e.includes("羊绒")) {
        e = "羊绒";
      }
      i.鞋垫材质 = e;
    }
    if (i.鞋底材质) {
      let e = i.鞋底材质;
      if (e.includes("聚氨酯")) {
        e = "PU";
      }
      i.鞋底材质 = e;
    }
    if (i.内里材质 && !i.鞋面内里材质) {
      let e = i.内里材质;
      if (e.includes("羊毛")) {
        e = "羊毛";
      } else if (e.includes("羊绒")) {
        e = "羊绒";
      }
      i.鞋面内里材质 = e;
    }
    let s = [];
    if (e.description && e.description.text) {
      s.push(e.description.text);
    }
    let a = false;
    let o = "";
    let l = "";
    let c = [];
    e.mainMedia?.forEach((e) => {
      if (e.type === "video") {
        a = true;
        o = e.url;
        l = e.cover;
        c.push(e.url);
        c.push(e.cover);
      }
    });
    let u = {
      0: ["0"],
    };
    if (t.folderId !== "0") {
      u = {};
      u[t.folderId] = t.folderName || [];
    }
    let d = {
      freightTemplate: t.freightTemplate || "",
      deliveryTime: t.deliveryTime || "",
    };
    const p = this.preprocessTitleByMoveConfig(e.title || "", t);
    let h = {
      mainImage_radio: t.imageSize === "original" ? "1" : "2",
      img_radio: this.toBool(t.md5Value),
      priceTypes: t.type || "1",
      num1: parseFloat(t.multiplier || 1),
      num2: parseFloat(t.addition || 0),
      digit: parseInt(t.priceType || 2),
      shelfMethod: t.shelfMethod,
      releases_radio: t.shelfMethod === "online" ? "0" : "1",
      uploadMethod: t.shelfMethod === "online" ? "2" : "1",
      specifications_radio: t.specCode || "1",
      productCode_radio: t.productCode || "1",
      sku_multi_discount: t.sku_multi_discount || 9.9,
      freightTemplateId: t.freightTemplateId || "",
      template: t.freightTemplateId || "",
      selectTime: t.deliveryTime || "24h",
      inventory: n,
      stock_mode: Number(t.stock_mode) === 2 ? 2 : 1,
      deliveryTime: t.deliveryTime || "",
      folderId: t?.folderId || "0",
      folderName: t?.folderName || [],
      folderPath: t?.folderPath || "",
      imageStorage: t?.folderId || "",
      imageDirPath: u,
      videoUrl: a ? o : "",
      video_url: a ? o : "",
      video_radio: this.toBool(t.videoUpload),
      detail_image_upload: this.isDetailImageUploadEnabled(t),
      filterWords: t.sku_filter_words || t.skuFilter || "",
      imageSize: t.imageSize || "original",
      skuUpload: this.toBool(t.skuUpload),
      sku_image_mode: Number(t.sku_image_mode ?? 1),
      pdd_single_buy_rule_type: g(t.pdd_single_buy_rule_type),
      pdd_single_buy_percent: Number.isFinite(
        Number.parseFloat(t.pdd_single_buy_percent),
      )
        ? Number.parseFloat(t.pdd_single_buy_percent)
        : 20,
      pdd_single_buy_fixed_yuan: Number.isFinite(
        Number.parseFloat(t.pdd_single_buy_fixed_yuan),
      )
        ? Number.parseFloat(t.pdd_single_buy_fixed_yuan)
        : 1,
    };
    const f = {
      pdd_move_cateName: "",
      title: p,
      productId: e.productId || "",
      goods_id: e.productId || "",
      goods_url: e.productUrl || "",
      platform: e.platform || "tmall",
      category: e.categoryName || "",
      categoryName: e.categoryName || "",
      category_id: e.categoryId,
      category_name: e.categoryName,
      main_img: e.main_img || [],
      detail_img: e.detail_img || [],
      detail_text: s,
      sku_img: e.sku_img || {},
      sku_extra_img: {},
      shopName: e.shopName || "",
      presetSettings: d,
      base_attr: i,
      mainImage_radio: t.imageSize === "original" ? "1" : "2",
      img_radio: this.toBool(t.md5Value),
      sku_sort: e.sku_sort || [],
      sku_price: e.sku_price || {},
      sku_subPrice: e.sku_subPrice || {},
      sku_radio: this.toBool(e.sku_radio),
      sku_stock: e.sku_stock || {},
      specList: e.specList || [],
      skuList: e.skuList || [],
      price: r,
      priceTypes: t.type || "1",
      num1: parseFloat(t.multiplier || 1),
      num2: parseFloat(t.addition || 0),
      digit: parseInt(t.priceType || 2),
      location: e.shipFrom || "",
      batchMoving: false,
      releases_radio: t.shelfMethod === "online" ? "0" : "1",
      uploadMethod: t.shelfMethod === "online" ? "2" : "1",
      shelfMethod: t.shelfMethod,
      specifications_radio: t.specCode || "1",
      sku_key: e.sku_key || {},
      moveDetails: [],
      custom: [],
      productCode_radio: t.productCode || "1",
      freightTemplateId: t.freightTemplateId || "",
      template: t.freightTemplateId || "",
      selectTime: t.deliveryTime || "24h",
      inventory: n,
      stock_mode: Number(t.stock_mode) === 2 ? 2 : 1,
      deliveryTime: t.deliveryTime || "",
      folderId: t?.folderId || "0",
      folderName: t?.folderName || [],
      folderPath: t?.folderPath || "",
      imageStorage: t?.folderId || "",
      imageDirPath: u,
      video: c || [],
      videoUrl: a ? o : "",
      video_url: a ? o : "",
      video_radio: this.toBool(t.videoUpload),
      detail_image_upload: this.isDetailImageUploadEnabled(t),
      filterWords: t.skuFilter || "",
      imageSize: t.imageSize || "original",
      skuUpload: this.toBool(t.skuUpload),
      sku_image_mode: Number(t.sku_image_mode ?? 1),
      pdd_single_buy_rule_type: g(t.pdd_single_buy_rule_type),
      pdd_single_buy_percent: Number.isFinite(
        Number.parseFloat(t.pdd_single_buy_percent),
      )
        ? Number.parseFloat(t.pdd_single_buy_percent)
        : 20,
      pdd_single_buy_fixed_yuan: Number.isFinite(
        Number.parseFloat(t.pdd_single_buy_fixed_yuan),
      )
        ? Number.parseFloat(t.pdd_single_buy_fixed_yuan)
        : 1,
      movingConfig: h,
      sku_multi_discount: t.sku_multi_discount || 9.9,
    };
    return f;
  }
  async getPublisherProductData(e, t) {
    try {
      let n = await a.default.getProductByPlatformId(t, e);
      if (!n?.title && t === "taobao") {
        t = "tmall";
        n = await a.default.getProductByPlatformId(t, e);
      }
      return n;
    } catch (n) {
      return null;
    }
  }
  async updateExecuteStatus(e) {
    try {
      const t =
        "goods_manager_execute_productData_" + (this.platform || "pinduoduo");
      const n = await a.default.getCachedData(t);
      if (n) {
        n.status = e;
        n.timestamp = new Date().toISOString();
        await a.default.cacheData(t, n, 1440);
      }
    } catch (t) {}
  }
  static async loadDefaultForm() {
    if (!_._cachedDefaultForm) {
      _._loadingPromise ||= (async () => {
        const e = {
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
          freightTemplateList: [],
          freightTemplateId: "",
          freightTemplateName: "全国包邮",
          freightTemplateObj: {},
          deliveryTime: "48h",
          freightvalue: "",
          shelfMethod: "draft",
          folderId: "0",
          folderName: ["全部图片"],
          folderPath: "全部图片",
          pdd_single_buy_rule_type: 2,
          pdd_single_buy_percent: 20,
          pdd_single_buy_fixed_yuan: 1,
        };
        try {
          const t = await a.default.getCateryData(this.platform || "pinduoduo");
          _._cachedDefaultForm =
            t && typeof t === "object"
              ? {
                  ...e,
                  ...t,
                }
              : e;
        } catch (t) {
          _._cachedDefaultForm = e;
        }
      })();
      await _._loadingPromise;
    }
  }
  static get DEFAULT_SELECT_CATERY_FORM() {
    if (_._cachedDefaultForm) {
      return _._cachedDefaultForm;
    } else {
      return null;
    }
  }
  async insertCategoryConfigCard() {
    try {
      const e = "mms.pinduoduo.com/goods/category";
      if (!window.location.href.includes(e)) {
        return;
      }
      const t = await this.waitForElements(
        ' #pdd-app-skeleton-main-content  div[class^="TAB_outerWrapper_5"] div[data-testid="beast-core-tab-itemLabel-wrapper"] ',
        5000,
        500,
      );
      if (t) {
        const e = t[1];
        if (e) {
          e.click();
        }
      }
      if (document.getElementById("cj-select-catery-panel")) {
        return;
      }
      let r = null;
      const i = 10000;
      const s = Date.now();
      while (!r && Date.now() - s < i) {
        r = document.querySelector(
          "#pdd-app-skeleton-main-content .cate-container-v2 .main-content-wrapper ",
        );
        if (!r) {
          r = document.querySelector(
            "#pdd-app-skeleton-main-content .cate-container-v3 ",
          );
          if (!r) {
            r = document.querySelector(
              "#pdd-app-skeleton-main-content .category_v4_catePanel__1aW8j ",
            );
            if (!r) {
              await o.sleep(500);
            }
          }
        }
      }
      if (!r) {
        return;
      }
      const a = document.createElement("div");
      a.id = "cj-select-catery-panel";
      a.style.cssText =
        "\n        margin: 24px 0;\n        background: #fff;\n        border-radius: 8px;\n        box-shadow: 0 4px 24px rgba(0,0,0,0.10);\n        padding: 0;\n        min-width: 380px;\n      ";
      r.insertBefore(a, r.firstChild);
      let l = window.Vue;
      if (!l) {
        l = (await Promise.resolve().then(require.t.bind(require, 4932, 23)))
          .default;
        window.Vue = l;
      }
      const c = (await Promise.resolve().then(require.bind(require, 9087)))
        .default;
      if (window.ELEMENT && l && !l.prototype.$ELEMENT) {
        l.use(window.ELEMENT);
      }
      const u = new l({
        render: (e) => e(c),
      });
      u.$mount();
      a.appendChild(u.$el);
    } catch (e) {}
  }
  async waitForElement(e, t = 10000, n = 200) {
    const r = Date.now();
    while (Date.now() - r < t) {
      const t = document.querySelector(e);
      if (t) {
        return t;
      }
      await o.sleep(n);
    }
    return null;
  }
  async waitForElements(e, t = 10000, n = 200) {
    const r = Date.now();
    while (Date.now() - r < t) {
      const t = document.querySelectorAll(e);
      if (t) {
        return t;
      }
      await o.sleep(n);
    }
    return null;
  }
  getCookies(e) {
    const t = `; ${document.cookie}`;
    const n = t.split(`; ${e}=`);
    if (n.length === 2) {
      return n.pop().split(";").shift();
    } else {
      return null;
    }
  }
  getCookieString() {
    return document.cookie;
  }
  async downloadImage(e) {
    return await o.Browser_axios_blob(e);
  }
  async resizeImage(e, t, n) {
    return new Promise((r) => {
      const i = new Image();
      i.src = URL.createObjectURL(e);
      i.onload = async () => {
        const e = document.createElement("canvas");
        const s = e.getContext("2d");
        e.width = t;
        e.height = n;
        s.fillStyle = "white";
        s.fillRect(0, 0, e.width, e.height);
        const a = Math.min(t / i.naturalWidth, n / i.naturalHeight);
        const o = i.naturalWidth * a;
        const l = i.naturalHeight * a;
        const c = (t - o) / 2;
        const u = (n - l) / 2;
        s.drawImage(i, c, u, o, l);
        e.toBlob(
          (e) => {
            r(e);
          },
          "image/jpeg",
          0.9,
        );
      };
    });
  }
  async processImageForPdd(e, t = "main") {
    return new Promise((n) => {
      const r = new Image();
      r.src = URL.createObjectURL(e);
      r.onload = async () => {
        const i = r.naturalWidth;
        const s = r.naturalHeight;
        if (
          t === "main" &&
          i >= 480 &&
          (i === s || Math.floor((i / s) * 100) === 75) &&
          i <= 1500 &&
          s <= 1500
        ) {
          n(e);
          return;
        }
        if (t === "sku" && i >= 480 && i === s) {
          n(e);
          return;
        }
        const a = document.createElement("canvas");
        const o = a.getContext("2d");
        if (i < 480) {
          a.width = 480;
          a.height = 480;
          o.drawImage(r, 0, 0, i, s, 0, 0, 480, 480);
        } else {
          const e = Math.min(Math.max(i, s), 1500);
          a.width = e;
          a.height = e;
          o.fillStyle = "white";
          o.fillRect(0, 0, e, e);
          const t = Math.min(e / i, e / s);
          const n = i * t;
          const l = s * t;
          const c = (e - n) / 2;
          const u = (e - l) / 2;
          o.drawImage(r, c, u, n, l);
        }
        a.toBlob(
          (e) => {
            n(e);
          },
          "image/jpeg",
          0.9,
        );
      };
    });
  }
  async compressImage(e) {
    return new Promise((t) => {
      const n = new Image();
      n.src = URL.createObjectURL(e);
      n.onload = async () => {
        const e = document.createElement("canvas");
        const r = e.getContext("2d");
        e.width = n.naturalWidth;
        e.height = n.naturalHeight;
        r.drawImage(n, 0, 0);
        let i;
        let s = 0.9;
        do {
          i = await new Promise((t) => e.toBlob(t, "image/jpeg", s));
          s -= 0.1;
          if (s < 0.1) {
            s = 0.1;
            break;
          }
        } while (i.size > 3145728);
        t(i);
      };
    });
  }
  async modifyImageMd5(e) {
    return new Promise((t) => {
      const n = new Image();
      n.src = URL.createObjectURL(e);
      n.onload = () => {
        const e = document.createElement("canvas");
        const r = e.getContext("2d");
        e.width = n.naturalWidth;
        e.height = n.naturalHeight;
        r.drawImage(n, 0, 0);
        const i = r.getImageData(0, 0, e.width, e.height);
        const s = Math.floor((Math.random() * i.data.length) / 4) * 4;
        i.data[s + 3] = Math.floor(Math.random() * 5) + 250;
        r.putImageData(i, 0, 0);
        e.toBlob(
          (e) => {
            t(e);
          },
          "image/jpeg",
          0.95,
        );
      };
    });
  }
  async gifToStatic(e) {
    return new Promise((t) => {
      const n = new Image();
      n.src = URL.createObjectURL(e);
      n.onload = () => {
        const e = document.createElement("canvas");
        const r = e.getContext("2d");
        e.width = n.naturalWidth;
        e.height = n.naturalHeight;
        r.drawImage(n, 0, 0);
        e.toBlob(
          (e) => {
            t(e);
          },
          "image/jpeg",
          0.9,
        );
      };
    });
  }
  async getUploadSignature() {
    const e = await m();
    const t = await fetch(
      "https://mms.pinduoduo.com/galerie/business/get_signature",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Anti-Content": e,
        },
        body: JSON.stringify({
          bucket_tag: "mms-material-img",
        }),
      },
    );
    const n = await t.json();
    return n.result.signature;
  }
  async uploadSingleImage(e, t, n = "detail") {
    let r = await this.downloadImage(e);
    if (!r) {
      return null;
    }
    if (r.size < 5000) {
      return null;
    }
    r.size;
    if (e.endsWith("gif")) {
      try {
        r = await this.gifToStatic(r);
      } catch (i) {}
    }
    if (n === "main") {
      if (this.detailData?.mainImage_radio === "2") {
        r = await this.CropImageRatioOne(r, 800, 800, "3m");
      } else {
        const e = {
          minWidth: 480,
          minHeight: 480,
        };
        let t = "1:1";
        const n = await new Promise((e) => {
          const t = new Image();
          const n = URL.createObjectURL(new Blob([r]));
          t.onload = () => {
            URL.revokeObjectURL(n);
            e({
              w: t.naturalWidth,
              h: t.naturalHeight,
            });
          };
          t.onerror = () => {
            URL.revokeObjectURL(n);
            e({
              w: 0,
              h: 0,
            });
          };
          t.src = n;
        });
        if (n.w > 0 && n.h > 0) {
          const e = n.w / n.h;
          const r = 0.02;
          if (Math.abs(e - 3 / 4) <= r) {
            t = "3:4";
          }
        }
        r = await this.CropImageRatioCustomize(r, t, e, "3m");
      }
    } else if (n === "sku") {
      r = await this.CropImageRatioOne(r, 480, 480, "3m");
    } else if (n === "detail") {
      r = await this.CropImageRatio(r, 480, 480, "3m", ">=", ">=");
    }
    if (this.detailData?.img_radio) {
      r = await this.modifyImageMd5(r);
    }
    return await this.uploadToPddCdn(r, t, n);
  }
  async uploadToPddCdn(e, t, n) {
    await o.sleep(500 + Math.random() * 1000);
    const r = await this.getUploadSignature();
    const i = new FormData();
    i.append("image", e, t);
    i.append("upload_sign", r);
    const s = await fetch("https://file.pinduoduo.com/v3/store_image", {
      method: "POST",
      body: i,
    });
    const a = await s.json();
    if (a.error_msg) {
      return null;
    }
    const l = a.url;
    const c = await this.createFileRecord(l, t);
    await o.sleep(500 + Math.random() * 1000);
    if (c.result) {
      this.uploadedCount++;
      return await this.queryFileDetail(c.result, l);
    } else if (
      c.error_msg &&
      c.error_msg.includes("稍后重试") &&
      (this.uploadRetryCount++,
      await o.sleep(2000),
      this.uploadRetryCount <= 10)
    ) {
      return await this.uploadToPddCdn(e, t, n);
    } else {
      return null;
    }
  }
  async createFileRecord(e, t) {
    const n = await m();
    const r = {
      create_time: Date.now(),
      extension: "jpeg",
      name: t,
      url: e,
    };
    if (this.imageFolderId) {
      r.dir_id_list = [this.imageFolderId];
    }
    const i = await fetch("https://mms.pinduoduo.com/garner/mms/file/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Anti-Content": n,
      },
      body: JSON.stringify(r),
    });
    return await i.json();
  }
  async queryFileDetail(e, t) {
    const n = await m();
    const r = await fetch(
      "https://mms.pinduoduo.com/garner/mms/file/queryFileDetail",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Anti-Content": n,
        },
        body: JSON.stringify({
          file_id: e,
          file_url: t,
        }),
      },
    );
    const i = await r.json();
    return i.result;
  }
  async queryUploadedImages(e, t, n = 60) {
    const r = await m();
    let i = e;
    if (t > n) {
      i = e + "1";
    }
    const s = {
      order_by: "create_time desc",
      page: 1,
      page_size: n,
      file_name: i,
      file_type_desc: "pic",
      check_status_list: [2, 1],
    };
    if (this.imageFolderId) {
      s.dir_id = this.imageFolderId;
    }
    const a = await fetch("https://mms.pinduoduo.com/garner/mms/file/list", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Anti-Content": r,
      },
      body: JSON.stringify(s),
    });
    const o = await a.json();
    let l = o.result.list || [];
    if (t > n) {
      const r = Math.ceil(t / n);
      for (let t = 2; t <= r; t++) {
        i = e + t.toString();
        s.file_name = i;
        const n = await fetch(
          "https://mms.pinduoduo.com/garner/mms/file/list",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Anti-Content": await m(),
            },
            body: JSON.stringify(s),
          },
        );
        const r = await n.json();
        l.push(...(r.result.list || []));
      }
    }
    return u.uniqBy(l, "name");
  }
  async uploadAllImages(e) {
    this.detailData = e;
    let t = e.goods_id;
    if (e.platform === "xiaohongshu") {
      t = t.match(/(\d+)/g).join("");
      e.goods_id = t;
    }
    if (!this.isDetailImageUploadEnabled(e)) {
      e.detail_img = [];
    }
    e.detail_img = e.detail_img.slice(0, 50);
    e.main_img = e.main_img.slice(0, 10);
    if (e.imageStorage) {
      this.imageFolderId = e.imageStorage;
    }
    let n = e.sku_img_all
      ? Array.from(
          new Set([
            ...Object.values(e.sku_img),
            ...Object.values(e.sku_img_all),
          ]),
        )
      : Array.from(new Set(Object.values(e.sku_img)));
    n = this.toBool(e.skuUpload) ? n.filter((e) => !!e).sort() : [];
    const r = e.main_img.length + e.detail_img.length + n.length;
    let i = await this.queryUploadedImages(t, r);
    e.img_multiplexing = true;
    for (let f = 0; f < 4; f++) {
      if (i.length >= r) {
        break;
      }
      await this.doUploadImages(e, i, r);
      const n = f === 0 ? 10000 : 5000;
      await o.sleep(n);
      i = await this.queryUploadedImages(t, r);
    }
    const s = i
      .filter((e) => e.name.includes("_main_"))
      .sort(
        (e, t) =>
          parseInt(e.name.split("_")[2]) - parseInt(t.name.split("_")[2]),
      )
      .map((e) => ({
        url: e.url,
        type: 1,
        file_id: e.id,
      }));
    const a = i
      .filter((e) => e.name.includes("_detail_"))
      .sort((e, t) => {
        const n = e.name.split("_");
        const r = t.name.split("_");
        const i = parseInt(n[2]);
        const s = parseInt(r[2]);
        if (i !== s) {
          return i - s;
        } else if (n.length > 3 && r.length > 3) {
          return parseInt(n[3]) - parseInt(r[3]);
        } else {
          return 0;
        }
      })
      .map((e) => ({
        url: e.url,
        type: 2,
        file_id: null,
      }));
    if (a.length === 0) {
      e.detail_img.length;
    }
    e.gallery = [...s, ...a];
    let l = [];
    if (a.length > 0) {
      l = i
        .filter((e) => e.name.includes("_detail_"))
        .sort((e, t) => {
          const n = parseInt((e.name.match(/_detail_(\d+)$/) || [])[1] ?? "0");
          const r = parseInt((t.name.match(/_detail_(\d+)$/) || [])[1] ?? "0");
          return n - r;
        })
        .map((e) => ({
          type: "image",
          content_list: [
            {
              img_url: e.url,
              file_id: e.id,
              height: e.extra_info?.height,
              width: e.extra_info?.width,
            },
          ],
        }));
    } else {
      e.detail_img.length;
    }
    if (l.length > 0) {
      const t = await this.saveDecorationFloor(l);
      const n = t?.floor_list;
      if (n && n.length > 0) {
        e.floor_list = n;
      } else {
        const t = await this.queryDecorationFloor();
        if (t && t.length > 0) {
          e.floor_list = t;
        } else {
          e.floor_list = l;
        }
      }
      e.preview_url = await this.getDecorationPreview();
    }
    const c = `pdd_special_img_func_${e.goods_id}`;
    const u = localStorage.getItem("pdd_is_category_v4") === "1";
    if (u) {
      if (!localStorage.getItem(c)) {
        localStorage.setItem(c, "1");
        try {
          window.onbeforeunload = null;
          const e = document.createElement("script");
          e.textContent = "(function(){ window.onbeforeunload = null; })()";
          document.body.appendChild(e);
          e.remove();
          window.addEventListener(
            "beforeunload",
            function e(t) {
              t.stopImmediatePropagation();
              delete t.returnValue;
              window.removeEventListener("beforeunload", e, {
                capture: true,
              });
            },
            {
              capture: true,
            },
          );
        } catch (h) {}
        location.reload();
        return;
      }
      localStorage.removeItem(c);
      localStorage.removeItem("pdd_is_category_v4");
    }
    const d = i.filter((e) => e.name.includes("sku"));
    const p = {};
    for (const [o, f] of n.entries()) {
      p[f] = d.find((e) => e.name.endsWith(`_sku_${o}`));
    }
    p.main_img = i.find((e) => e.name.includes("_main_"));
    e.upload_img_list = p;
    e.img_all_list = i;
    await this.updateProductData(e);
  }
  async updateProductData(e) {
    try {
      localStorage.setItem("goodsDetail", JSON.stringify(e));
      await a.default.savePddProductData(e, 2880);
    } catch (t) {}
  }
  async doUploadImages(e, t, n, r = 60) {
    const i = e.goods_id;
    let s = 1;
    let a = 0;
    let l = i;
    if (n > r) {
      l = i + s.toString();
    }
    const c = 5;
    this.uploadedCount = 0;
    const u = () => {
      if (n > r && ++a > r) {
        a = 1;
        s++;
        l = i + s.toString();
      }
    };
    const d = (e, n) => {
      if (t.length === 0) {
        return false;
      }
      const r = new RegExp(`_${e}_${n}$`);
      return t.some((e) => r.test(e.name));
    };
    const p = [];
    for (let o = 0; o < e.main_img.length; o++) {
      u();
      if (!d("main", o)) {
        p.push({
          url: e.main_img[o],
          name: `${l}_main_${o}`,
          type: "main",
        });
      }
    }
    for (let o = 0; o < e.detail_img.length; o++) {
      u();
      if (!d("detail", o)) {
        p.push({
          url: e.detail_img[o],
          name: `${l}_detail_${o}`,
          type: "detail",
        });
      }
    }
    let h = e.sku_img_all
      ? Array.from(
          new Set([
            ...Object.values(e.sku_img),
            ...Object.values(e.sku_img_all),
          ]),
        )
      : Array.from(new Set(Object.values(e.sku_img)));
    h = this.toBool(e.skuUpload) ? h.filter((e) => !!e).sort() : [];
    for (let o = 0; o < h.length; o++) {
      u();
      if (!d("sku", o)) {
        p.push({
          url: h[o],
          name: `${l}_sku_${o}`,
          type: "sku",
        });
      }
    }
    const f = p.length;
    p.filter((e) => e.type === "detail").length;
    p.filter((e) => e.type === "main").length;
    p.filter((e) => e.type === "sku").length;
    const m = setInterval(() => {
      this.updateWorkingText(
        `正在上传图片${t.length > 0 ? "(补充)" : ""} ${this.uploadedCount}/${f}`,
      );
    }, 300);
    for (let g = 0; g < p.length; g += c) {
      const e = p.slice(g, g + c);
      await Promise.all(
        e.map(async (e) => {
          try {
            return await this.uploadSingleImage(e.url, e.name, e.type);
          } catch (t) {}
        }),
      );
      await o.sleep(1000 + Math.random() * 1000);
    }
    clearInterval(m);
  }
  async saveDecorationFloor(e) {
    const t = await m();
    const n = location.href.match(/[?&]id=(\d+)/)?.[1];
    const r = location.href.match(/[?&]goods_id=(\d+)/)?.[1];
    if (!n || !r) {
      return null;
    }
    const i = await fetch(
      "https://mms.pinduoduo.com/gorse/mms/goods/decoration/commit/save",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Anti-Content": t,
        },
        body: JSON.stringify({
          goods_commit_id: n,
          goods_id: r,
          decoration_floor_list: e,
        }),
      },
    );
    const s = await i.json();
    const a = s.result;
    return a;
  }
  async queryDecorationFloor() {
    const e = await m();
    const t = location.href.match(/[?&]id=(\d+)/)?.[1];
    const n = location.href.match(/[?&]goods_id=(\d+)/)?.[1];
    const r = await fetch(
      "https://mms.pinduoduo.com/gorse/mms/goods/decoration/commit/query/V2",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Anti-Content": e,
        },
        body: JSON.stringify({
          goods_commit_id: t,
          goods_id: n,
        }),
      },
    );
    const i = await r.json();
    const s = i.result?.floor_list;
    return s;
  }
  async getDecorationPreview() {
    const e = await m();
    const t = location.href.match(/[?&]id=(\d+)/)?.[1];
    const n = location.href.match(/[?&]goods_id=(\d+)/)?.[1];
    const r = await fetch(
      "https://mms.pinduoduo.com/gorse/mms/goods/decoration/preview",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": " max-age=0",
          "Anti-Content": e,
        },
        body: JSON.stringify({
          goods_commit_id: t,
          goods_id: n,
        }),
      },
    );
    const i = await r.json();
    return i.result?.preview_url;
  }
  async processVideoAspectRatio(e) {
    return new Promise((t, n) => {
      let r = false;
      try {
        const n = document.createElement("video");
        const i = URL.createObjectURL(e);
        n.src = i;
        n.muted = true;
        n.preload = "metadata";
        const s = setTimeout(() => {
          if (!r) {
            r = true;
            URL.revokeObjectURL(i);
            t(e);
          }
        }, 5000);
        n.onloadedmetadata = () => {
          if (!r) {
            try {
              const a = n.videoWidth;
              const o = n.videoHeight;
              const l = a / o;
              const c = 16 / 9;
              r = true;
              clearTimeout(s);
              URL.revokeObjectURL(i);
              if (Math.abs(l - c) < 0.05) {
                t(e);
                return;
              }
              t(e);
            } catch (a) {
              if (!r) {
                r = true;
                clearTimeout(s);
                URL.revokeObjectURL(i);
                t(e);
              }
            }
          }
        };
        n.onerror = (n) => {
          if (!r) {
            r = true;
            clearTimeout(s);
            URL.revokeObjectURL(i);
            t(e);
          }
        };
      } catch (i) {
        if (!r) {
          r = true;
          t(e);
        }
      }
    });
  }
  async selectMainVideo(e) {
    try {
      const t = await m();
      let n = {
        if_query_dir: true,
        order_by: "create_time desc",
        dir_id: 0,
        page: 1,
        page_size: 10,
        file_param: {
          file_name: e,
          file_type_desc: "video",
        },
        dir_param: {
          dir_name: e,
        },
      };
      const r = await fetch(
        "https://mms.pinduoduo.com/garner/mms/file/dir_list",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Anti-Content": t,
          },
          body: JSON.stringify(n),
        },
      );
      const i = await r.json();
      if (!i.success || !i.result) {
        return null;
      }
      const s = i.result.file_list;
      if (!s || s.length === 0) {
        return null;
      }
      const a = e.replace(/\.[^.]+$/, "");
      const o = s.find((e) => e.name === a);
      if (o) {
        if (o.check_status !== 2) {
          return null;
        } else {
          return o;
        }
      } else {
        return null;
      }
    } catch (t) {
      return null;
    }
  }
  async uploadMainVideo(e) {
    if (!e.video_url) {
      return null;
    }
    try {
      const t = e.productId || e.goods_id || "unknown";
      const n = `${t}_video.mp4`;
      const r = await this.selectMainVideo(n);
      if (r) {
        e.video_upload = r;
        return r;
      }
      let i = (await this.checkVideoRedirect(e.video_url)) || e.video_url;
      e.video_url = i;
      const s = await this.getVideoUploadSignature();
      await this.initVideoUpload(n, s);
      const a = await this.uploadVideoChunks(e.video_url, n, s);
      await o.sleep(2000);
      const l = await this.selectMainVideo(n);
      if (l) {
        e.video_upload = l;
        return l;
      } else {
        e.video_upload = a;
        return a;
      }
    } catch (t) {
      throw t;
    }
  }
  async getVideoUploadSignature() {
    try {
      const e = await m();
      const t = await fetch(
        "https://mms.pinduoduo.com/galerie/business/get_signature",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Anti-Content": e,
          },
          body: JSON.stringify({
            bucket_tag: "detail",
          }),
        },
      );
      const n = await t.json();
      if (!n.result || !n.result.signature) {
        throw new Error("签名获取失败: 响应数据中没有signature");
      }
      return n.result.signature;
    } catch (e) {
      throw e;
    }
  }
  async initVideoUpload(e, t) {
    try {
      const n = await m();
      const r = {
        content_type: "video/mp4",
        file_name: e,
        headers: {
          "x-cos-meta-object-set-callback": "a2ad157608ad78f6bcda5359f24fcc1b",
        },
        upload_sign: t,
      };
      const i = await fetch(
        "https://file.pinduoduo.com/api/galerie/cos_large_file/upload_init",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Anti-Content": n,
          },
          body: JSON.stringify(r),
        },
      );
      const s = await i.json();
      if (!s.success) {
        throw new Error(`初始化上传失败: ${JSON.stringify(s)}`);
      }
      return s.success;
    } catch (n) {
      throw n;
    }
  }
  async uploadVideoChunks(e, t, n) {
    try {
      let r = await this.downloadImage(e);
      r = await this.processVideoAspectRatio(r);
      const i = 5242880;
      const s = r.size;
      const a = Math.ceil(s / i);
      for (let e = 0; e < a; e++) {
        const o = e * i;
        let l = o + i;
        if (l > s) {
          l = s;
        }
        const c = r.slice(o, l);
        const u = e + 1;
        const d = new FormData();
        d.append("part_file1", c, t);
        d.append("upload_sign", n);
        d.append("total_part_num", `${a}`);
        d.append("part_num1", `${u}`);
        const p = await fetch(
          "https://file.pinduoduo.com/api/galerie/cos_large_file/upload_part",
          {
            method: "POST",
            body: d,
          },
        );
        if (!p.ok) {
          await p.text();
          throw new Error(`分片 ${u} 上传失败: ${p.status}`);
        }
      }
      const l = await fetch(
        "https://file.pinduoduo.com/api/galerie/cos_large_file/upload_complete",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            upload_sign: n,
          }),
        },
      );
      const c = await l.json();
      const u = c.download_url;
      if (!u) {
        throw new Error("视频上传错误: 没有返回download_url");
      }
      const d = await this.createVideoRecord(u, t);
      let p;
      let h = 0;
      do {
        h++;
        p = await this.queryVideoDetail(d.file_id, u);
        if (p.fail_reason) {
          throw new Error(p.fail_reason);
        }
        if (p.check_comment === null) {
          await o.sleep(2000);
        }
      } while (p.check_comment === null);
      return p;
    } catch (r) {
      throw r;
    }
  }
  async createVideoRecord(e, t) {
    const n = await m();
    const r = await fetch(
      "https://mms.pinduoduo.com/garner/mms/file/createVideo",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Anti-Content": n,
        },
        body: JSON.stringify({
          extension: "mp4",
          name: t,
          url: e,
        }),
      },
    );
    const i = await r.json();
    return i.result;
  }
  async queryVideoDetail(e, t) {
    const n = await m();
    const r = await fetch(
      "https://mms.pinduoduo.com/garner/mms/file/queryFileDetail",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Anti-Content": n,
        },
        body: JSON.stringify({
          file_id: e,
          file_url: t,
        }),
      },
    );
    const i = await r.json();
    return i.result;
  }
  normalizeOrigin(e) {
    if (!e) {
      return e;
    }
    const t = [
      "北京",
      "天津",
      "上海",
      "重庆",
      "河北",
      "山西",
      "辽宁",
      "吉林",
      "黑龙江",
      "江苏",
      "浙江",
      "安徽",
      "福建",
      "江西",
      "山东",
      "河南",
      "湖北",
      "湖南",
      "广东",
      "海南",
      "四川",
      "贵州",
      "云南",
      "陕西",
      "甘肃",
      "青海",
      "台湾",
      "内蒙古",
      "广西",
      "西藏",
      "宁夏",
      "新疆",
      "香港",
      "澳门",
    ];
    for (const n of t) {
      if (e.includes(n)) {
        return "中国大陆";
      }
    }
    if (e.includes("中国") || e.includes("大陆")) {
      return "中国大陆";
    } else {
      return e;
    }
  }
  convertWarrantyToDays(e) {
    if (!e) {
      return e;
    }
    if (/^\d+$/.test(e)) {
      return e;
    }
    const t = e.match(/(\d+(?:\.\d+)?)\s*(年|月|周|天|日)/);
    if (!t) {
      return "";
    }
    const n = parseFloat(t[1]);
    const r = t[2];
    let i;
    switch (r) {
      case "年":
        i = Math.round(n * 365);
        break;
      case "月":
        i = Math.round(n * 30);
        break;
      case "周":
        i = Math.round(n * 7);
        break;
      case "天":
      case "日":
        i = Math.round(n);
        break;
      default:
        return "";
    }
    return String(i);
  }
  async fillTitleAndAttributes(e, t = true, n = []) {
    if (t) {
      _.filledAttrNames = [];
    }
    if (t) {
      const t = document
        .querySelector('div[class^="IPT_inputBlockCell_"]')
        ?.querySelector("input");
      if (t) {
        t.click();
        while (this.getChineseEnglishLength(e.title) > 60) {
          e.title = e.title.slice(0, -1);
        }
        const n = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          "value",
        ).set;
        n.call(t, e.title);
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
      }
    }
    const r = document.querySelector(".goods-propertys");
    if (!r) {
      return;
    }
    const i = r.getElementsByClassName("property-list");
    if (!i || i.length === 0) {
      return;
    }
    if (e.base_attr) {
      e.base_attr.产地 &&= this.normalizeOrigin(e.base_attr.产地);
      const t = ["保质期", "质保期", "保修期"];
      for (const n of t) {
        e.base_attr[n] &&= this.convertWarrantyToDays(e.base_attr[n]);
      }
    }
    let s = true;
    for (let a = 0; a < 3; a++) {
      const t = Object.keys(e.base_attr || {});
      for (let r = 0; r < i.length; r++) {
        let a;
        let l = i[r].children[0]?.children[0]?.textContent || "";
        if (l.startsWith("重要")) {
          l = l.replace("重要", "");
        }
        if (l.startsWith("*")) {
          l = l.replace("*", "");
        }
        l = l.trim();
        if (!n.includes(l)) {
          if (s) {
            a = t.find((e) => e === l);
          } else {
            const e = o.findSimilarStrIndex(t, l);
            if (e !== null) {
              a = t[e];
            }
          }
          if (
            a &&
            (n.push(l),
            await this.fillSingleAttribute(a, i[r], e),
            l === "ISBN编号")
          ) {
            const e = await o.waitElement(
              'div[data-testid="beast-core-modal-container"]',
              document,
              4,
              false,
            );
            if (e) {
              e.querySelector("button")?.click();
            }
          }
        }
      }
      s = false;
    }
    if (t) {
      await this.fillTitleAndAttributes(e, false, n);
      for (let t = 0; t < i.length; t++) {
        if (i[t].querySelector('span[class^="Form_itemRequired"]')) {
          const r = i[t].children[0]?.children[0]?.textContent || "";
          if (!n.includes(r.replace("重要", "").replace("*", "").trim())) {
            await this.fillSingleAttribute("", i[t], e, true);
          }
        }
      }
    }
  }
  getChineseEnglishLength(e) {
    let t = 0;
    for (let n = 0; n < e.length; n++) {
      t += e.charCodeAt(n) > 127 ? 2 : 1;
    }
    return t;
  }
  async fillSingleAttribute(e, t, n, r = false) {
    if (e === "适用场景") {
      return;
    }
    const i = t.getElementsByTagName("input");
    if (i.length === 0) {
      return;
    }
    const s = t.children[0]?.children[0]?.textContent || "";
    if (r) {
      if (_.filledAttrNames.includes(s)) {
        return;
      }
    } else {
      _.filledAttrNames.push(s);
    }
    if (!r) {
      if (
        (i[0].disabled || (i[0].value !== "" && s !== e)) &&
        i[0].value !== "on"
      ) {
        return;
      }
      if (i[0].parentElement?.previousElementSibling) {
        return;
      }
    }
    const a = r ? "000" : n.base_attr?.[e] || "";
    if (i[0].type !== "checkbox") {
      if (i[0].dataset.testid !== "beast-core-input-htmlInput") {
        if (i[0].dataset.testid === "beast-core-select-htmlInput") {
          i[0].click();
          await o.sleep(100);
          let e = r ? "" : a.replaceAll("，", ",");
          e = e.includes(",") ? e.split(",") : [e];
          for (let n of e) {
            n = n.replace(/\([^)]*\)|（[^）]*）/g, "");
            i[0].value = n;
            i[0].dispatchEvent(
              new Event("input", {
                bubbles: true,
                cancelable: true,
              }),
            );
            await o.sleep(400);
            i[0].click();
            await o.sleep(100);
            const e = document.querySelector('ul[class^="ST_dropdownPanel_"]');
            if (!e) {
              continue;
            }
            const t = e.querySelectorAll("li");
            const r =
              t[0]?.dataset.checked !== undefined &&
              t[0]?.dataset.checked !== "true";
            if (r) {
              let e = false;
              for (const r of t) {
                const t = r.innerText.replace(/\([^)]*\)|（[^）]*）/g, "");
                if (t === n) {
                  r.click();
                  e = true;
                  break;
                }
              }
              if (!e) {
                i[0].value = n;
                i[0].dispatchEvent(
                  new Event("change", {
                    bubbles: true,
                    cancelable: false,
                  }),
                );
                await o.sleep(300);
                const t = document.querySelector(
                  'ul[class^="ST_dropdownPanel_"]',
                );
                if (t) {
                  const n = t.querySelector("li");
                  if (n && !n.innerText.includes("搜索无结果")) {
                    n.click();
                    e = true;
                  }
                }
              }
              if (!e && t.length > 0) {
                t[0].click();
              }
            } else if (t.length > 0) {
              const e = t[0];
              const r = e.innerText;
              if (r.includes("搜索无结果")) {
                i[0].value = "";
                i[0].dispatchEvent(
                  new Event("change", {
                    bubbles: true,
                    cancelable: false,
                  }),
                );
                await o.sleep(100);
                i[0].click();
                await o.sleep(100);
                const e = document.querySelector(
                  'ul[class^="ST_dropdownPanel_"]',
                );
                if (e) {
                  const t = e.querySelectorAll("li");
                  let r = false;
                  for (const e of t) {
                    const t = e.innerText.replace(/\([^)]*\)|（[^）]*）/g, "");
                    if (t === n || t.includes(n) || n.includes(t)) {
                      e.click();
                      r = true;
                      break;
                    }
                  }
                  if (!r && t.length > 0) {
                    t[0].click();
                  }
                }
              } else {
                e.click();
              }
            }
            i[0].blur();
          }
          const t = document.querySelector('ul[class^="ST_dropdownPanel_"]');
          if (t) {
            if (
              i[0]
                .closest("span")
                ?.className.startsWith("ST_selectValueMultiple_")
            ) {
              t.parentElement?.remove();
            } else {
              t.remove();
            }
          }
          await o.sleep(300);
          document.querySelector(".propertys-warmtip")?.click();
          await o.sleep(300);
        }
      } else {
        let e = r ? "000" : a;
        let n = t.querySelectorAll(
          'input[data-testid="beast-core-input-htmlInput"]',
        );
        const i = t.querySelector('div[class^="IPT_appendCell"]');
        if (i) {
          e = e.split(i.innerText)[0];
        } else {
          const n = t.querySelector(
            'input[data-testid="beast-core-select-htmlInput"]',
          );
          if (n) {
            n.click();
            await o.sleep(100);
            const t = document.querySelector('ul[class^="ST_dropdownPanel_"]');
            if (t) {
              const n = t.querySelectorAll("li");
              for (const t of n) {
                if (e.endsWith(t.innerText)) {
                  e = e.split(t.innerText)[0];
                  t.click();
                  break;
                }
              }
              t.remove();
            }
          }
          const r = document.querySelector('ul[class^="ST_dropdownPanel_"]');
          if (r) {
            r.remove();
          }
        }
        let s;
        if (n.length === 1) {
          s = [e];
        } else {
          const n = t.querySelector(".icon-split");
          const r = n?.innerText?.toLowerCase() || "x";
          s = e.toLowerCase().split(r);
        }
        for (let t = 0; t < n.length; t++) {
          const e = n[t];
          const r = s[t] || "";
          e.focus();
          e.value = r;
          e.setAttribute("value", r);
          e.dispatchEvent(
            new Event("change", {
              bubbles: true,
              cancelable: false,
            }),
          );
          e.blur();
        }
      }
    } else {
      if (r) {
        i[0].click();
      }
      for (const e of i) {
        if (e.parentElement?.nextElementSibling?.textContent === a) {
          if (!e.checked) {
            e.click();
          }
          break;
        }
      }
    }
  }
  async selectDropdownOption(e) {
    const t = document.querySelector('ul[class^="ST_dropdownPanel_"]');
    if (!t) {
      return false;
    }
    const n = t.querySelectorAll("li");
    for (const s of n) {
      const t = s.innerText.replace(/\([^)]*\)|（[^）]*）/g, "");
      if (t === e || t.includes(e) || e.includes(t)) {
        s.click();
        await o.sleep(100);
        return true;
      }
    }
    const r = Array.from(n).map((e) => e.innerText);
    const i = o.findSimilarStrIndex(r, e);
    return i !== null && (n[i].click(), await o.sleep(100), true);
  }
  cleanSkuName(e, t = true) {
    e = e.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s【】.()\\/\-*+）（#%':]/g, "");
    e = e.replace(/\s+/g, " ").trim();
    const n = 40;
    if (e.length > n && t) {
      e = e.slice(0, n - 2).trim() + Math.floor(Math.random() * 100);
    }
    return e;
  }
  cleanSkuMatchKey(e) {
    if (!e || typeof e !== "string") {
      e = e == null ? "" : String(e);
    }
    let t = e.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s【】.()\\/\-*+）（#%':]/g, "");
    t = t.replace(/\s+/g, " ").trim();
    t = t.replace(/×|╳/g, "*").replace(/\uFF0A/g, "*");
    const n = 80;
    if (t.length > n) {
      t = t.slice(0, n).trim();
    }
    return t;
  }
  buildStablePriceDetailForFill(e) {
    const t = e.sku_sort || [];
    const n = e.sku_key || {};
    const r = e.sku_price || {};
    let i = t.length;
    const s = Object.keys(n)[0];
    const a = s ? n[s] : null;
    if ((i <= 0 || i > 2) && Array.isArray(a) && a.length) {
      i = a.length >= 2 ? 2 : 1;
    }
    if (i <= 0 || i > 2) {
      return null;
    }
    const o = e.sku_key_list?.length ? e.sku_key_list : Object.keys(n);
    const l = {};
    if (i === 1) {
      for (const e of o) {
        const t = n[e];
        if (!Array.isArray(t) || t.length < 1) {
          continue;
        }
        const i = r[e];
        if (i === undefined || i === null) {
          continue;
        }
        const s = this.cleanSkuMatchKey(t[0]);
        if (!s) {
          continue;
        }
        const a =
          typeof i === "object" && i !== null
            ? i
            : {
                price: i,
              };
        l[s] = a;
      }
      if (Object.keys(l).length) {
        return l;
      } else {
        return null;
      }
    }
    for (const c of o) {
      const e = n[c];
      if (!Array.isArray(e) || e.length < 2) {
        continue;
      }
      const t = r[c];
      if (t === undefined || t === null) {
        continue;
      }
      const i = this.cleanSkuMatchKey(e[0]);
      const s = this.cleanSkuMatchKey(e[1]);
      if (!i || !s) {
        continue;
      }
      const a =
        typeof t === "object" && t !== null
          ? t
          : {
              price: t,
            };
      l[i] ||= {};
      l[i][s] = a;
    }
    if (Object.keys(l).length) {
      return l;
    } else {
      return null;
    }
  }
  isEmptyPriceDetailTable(e) {
    if (!e || typeof e !== "object") {
      return true;
    }
    for (const t of Object.keys(e)) {
      const n = e[t];
      if (n && typeof n === "object") {
        if (n.price !== undefined) {
          return false;
        }
        for (const e of Object.keys(n)) {
          const t = n[e];
          if (t && typeof t === "object" && t.price !== undefined) {
            return false;
          }
        }
      }
    }
    return true;
  }
  dimMatchSkuToSpec(e, t) {
    const n = String(e ?? "");
    const r = String(t ?? "");
    if (!n || !r) {
      return false;
    }
    if (n === r) {
      return true;
    }
    const i = this.cleanSkuMatchKey(n);
    const s = this.cleanSkuMatchKey(r);
    return (
      !!i && !!s && (i === s || this.fuzzyMatch(i, s) || this.fuzzyMatch(n, r))
    );
  }
  findTwoDimPriceFromSkuMatrixUnordered(e, t) {
    const n = e.sku_price || {};
    const r = e.sku_key || {};
    const i = e.sku_key_list?.length ? e.sku_key_list : Object.keys(r);
    const s = t[0] || "";
    const a = t[1] || "";
    if (!s || !a) {
      return null;
    }
    for (const o of i) {
      const e = r[o];
      if (!Array.isArray(e) || e.length < 2) {
        continue;
      }
      const t = e[0];
      const i = e[1];
      const l = this.dimMatchSkuToSpec(t, s) && this.dimMatchSkuToSpec(i, a);
      const c = this.dimMatchSkuToSpec(t, a) && this.dimMatchSkuToSpec(i, s);
      if (!l && !c) {
        continue;
      }
      const u = n[o];
      if (u !== undefined && u !== null) {
        if (typeof u === "object" && u !== null) {
          return u;
        } else {
          return {
            price: u,
          };
        }
      }
    }
    return null;
  }
  normalizeSkuPriceRecord(e) {
    if (e == null || e === "") {
      return null;
    } else if (typeof e === "object" && e.price !== undefined) {
      return e;
    } else if (typeof e === "number" || typeof e === "string") {
      return {
        price: e,
      };
    } else {
      return null;
    }
  }
  isSkuPriceLeaf(e) {
    return (
      !!e &&
      typeof e === "object" &&
      !!Object.prototype.hasOwnProperty.call(e, "price")
    );
  }
  collectSpecTextsFromPddSku(e) {
    const t = e && Array.isArray(e.spec) ? e.spec : [];
    const n = [];
    for (const r of t) {
      if (!r || typeof r !== "object") {
        continue;
      }
      const e = [
        "spec_name",
        "spec_value",
        "value",
        "name",
        "text",
        "label",
        "alias",
      ]
        .map((e) => r[e])
        .find((e) => e != null && String(e).trim() !== "");
      if (e != null) {
        n.push(String(e).trim());
      }
    }
    return n;
  }
  findTwoDimPriceByCombinedSingleSpec(e, t) {
    if (!t || typeof t !== "string") {
      return null;
    }
    const n = t.trim();
    if (!n) {
      return null;
    }
    const r = e.sku_price || {};
    const i = e.sku_key || {};
    const s = e.sku_key_list?.length ? e.sku_key_list : Object.keys(i);
    const a = this.cleanSkuMatchKey(n);
    for (const o of s) {
      const e = i[o];
      if (!Array.isArray(e) || e.length < 2) {
        continue;
      }
      const t = String(e[0] || "").trim();
      const s = String(e[1] || "").trim();
      if (!t || !s) {
        continue;
      }
      const l = [
        this.cleanSkuMatchKey(`${t} ${s}`),
        this.cleanSkuMatchKey(`${t}/${s}`),
        this.cleanSkuMatchKey(`${t}；${s}`),
        this.cleanSkuMatchKey(`${t},${s}`),
      ].filter(Boolean);
      if (l.some((e) => e && e === a)) {
        return this.normalizeSkuPriceRecord(r[o]);
      }
      if (this.dimMatchSkuToSpec(t, n) && this.dimMatchSkuToSpec(s, n)) {
        return this.normalizeSkuPriceRecord(r[o]);
      }
    }
    return null;
  }
  findTwoDimPriceByFirstDimOrdinal(e, t, n) {
    if (!t || typeof t !== "string" || !n || !n.perSpec1) {
      return null;
    }
    const r = e.sku_key || {};
    const i = e.sku_price || {};
    const s = e.sku_key_list?.length ? e.sku_key_list : Object.keys(r);
    const a = new Map();
    s.forEach((e, t) => a.set(e, t));
    const o = this.cleanSkuMatchKey(t);
    const l = [];
    const c = [];
    for (const h of s) {
      const e = r[h];
      if (!Array.isArray(e) || e.length < 2) {
        continue;
      }
      const n = this.cleanSkuMatchKey(e[0]);
      if (n && o && n === o) {
        l.push(h);
      } else if (this.dimMatchSkuToSpec(e[0], t)) {
        c.push(h);
      }
    }
    const u = l.length ? l : c;
    if (u.length === 0) {
      return null;
    }
    u.sort((e, t) => (a.get(e) || 0) - (a.get(t) || 0));
    if (u.length === 1) {
      return this.normalizeSkuPriceRecord(i[u[0]]);
    }
    const d = o || this.cleanSkuMatchKey(t);
    const p = n.perSpec1.get(d) || 0;
    n.perSpec1.set(d, p + 1);
    if (p < u.length) {
      return this.normalizeSkuPriceRecord(i[u[p]]);
    } else {
      return null;
    }
  }
  pickSingleNestedPriceLeaf(e) {
    if (!e || typeof e !== "object") {
      return null;
    }
    if (this.isSkuPriceLeaf(e)) {
      return e;
    }
    const t = Object.values(e).filter((e) => this.isSkuPriceLeaf(e));
    if (t.length === 1) {
      return t[0];
    } else {
      return null;
    }
  }
  getOrderedSkuKeyIdsWithPrice(e) {
    const t = e.sku_key || {};
    const n = e.sku_price || {};
    let r = e.sku_key_list?.length ? e.sku_key_list.slice() : Object.keys(t);
    if (!e.sku_key_list?.length) {
      const e = r.every((e) => /^-?\d+$/.test(String(e)));
      if (!e) {
        r = r
          .slice()
          .sort((e, t) => String(e).localeCompare(String(t), "zh-Hans-CN"));
      }
    }
    return r.filter((e) => t[e] != null && this.normalizeSkuPriceRecord(n[e]));
  }
  specTextsLookLikeRowCodePlaceholders(e) {
    const t = (e || []).map((e) => String(e || "").trim()).filter(Boolean);
    return t.length !== 0 && t.every((e) => /^[0-9]{1,12}$/.test(e));
  }
  fuzzyMatchPriceDetailLeafOnly(e, t, n) {
    if (!e || typeof e !== "object") {
      return null;
    }
    for (const r of Object.keys(e)) {
      const i = this.cleanSpecName(r);
      if (
        i !== n &&
        i !== t &&
        !r.includes(t) &&
        !t.includes(r) &&
        !i.includes(n) &&
        !n.includes(i)
      ) {
        continue;
      }
      const s = e[r];
      if (this.isSkuPriceLeaf(s)) {
        return s;
      }
      const a = this.pickSingleNestedPriceLeaf(s);
      if (a) {
        return a;
      }
    }
    return null;
  }
  getPageAddSpecTypeButton() {
    return (
      document.querySelector(".goods-sku-row .goods-sku-box button") ||
      document.querySelector(".goods-sku-box.goods-spec>button") ||
      document.querySelector(".goods-sku-box>button")
    );
  }
  parsePageSpecTypeCounter(e) {
    const t = (e?.innerText || "").replace(/\s/g, "");
    const n = t.match(/添加规格类型\((\d+)\/(\d+)\)/);
    if (n) {
      return {
        current: parseInt(n[1], 10),
        max: parseInt(n[2], 10),
      };
    } else {
      return null;
    }
  }
  getPageSpecCapacity(e = 0) {
    const t = this.getPageAddSpecTypeButton();
    const n = this.parsePageSpecTypeCounter(t);
    if (n) {
      if (e > 0) {
        return e + n.max;
      } else {
        return n.max;
      }
    }
    const r =
      document.querySelector(".goods-sku-box.goods-spec .goods-spec-tips span")
        ?.innerText || "";
    const i = r.match(/最多添加(\d+)个/);
    if (i) {
      return parseInt(i[1], 10);
    } else if (
      (t?.innerText || "").replace(/\s/g, "").trim() === "添加规格类型"
    ) {
      return 4;
    } else if (e > 0) {
      return e;
    } else {
      return 4;
    }
  }
  isPlainAddSpecTypeButton(e) {
    return (e?.innerText || "").replace(/\s/g, "").trim() === "添加规格类型";
  }
  getPinnedSpecNamesFromFixedPage(e, t) {
    const n = Array.from(t || []).filter((e) =>
      this.isFixedPackageSpecContainer(e),
    );
    if (n.length === 0) {
      return [];
    }
    const r = e.specList || [];
    if (!r.length) {
      return [];
    }
    const { matches: i } = this.matchContainersToSpecList(n, r);
    return i
      .filter((e) => e.matched && e.sourceSpecName)
      .map((e) => e.sourceSpecName);
  }
  getSpecUniqueValueCount(e, t) {
    const n = (e.sku_sort || []).indexOf(t);
    if (n < 0) {
      return 0;
    }
    const r = new Set();
    for (const i of Object.values(e.sku_key || {})) {
      if (!Array.isArray(i) || i[n] == null) {
        continue;
      }
      const e = String(i[n]).trim();
      if (e) {
        r.add(e);
      }
    }
    return r.size;
  }
  getSkuPriceNumber(e, t) {
    const n = e.sku_price?.[t];
    if (n == null || n === "") {
      return -Infinity;
    }
    if (typeof n === "object") {
      const e = parseFloat(n.price);
      if (Number.isFinite(e)) {
        return e;
      } else {
        return -Infinity;
      }
    }
    const r = parseFloat(n);
    if (Number.isFinite(r)) {
      return r;
    } else {
      return -Infinity;
    }
  }
  pickHigherPriceSkuKeyId(e, t, n) {
    const r = this.getSkuPriceNumber(e, t);
    const i = this.getSkuPriceNumber(e, n);
    if (i > r) {
      return n;
    } else {
      return t;
    }
  }
  pickSpecNamesToKeepByValueCount(e, t, n) {
    const r = e.sku_sort || [];
    const i = new Set(t || []);
    const s = r.filter((e) => !i.has(e));
    if (s.length <= n) {
      return r.filter((e) => i.has(e) || s.includes(e));
    }
    const a = s.map((t) => ({
      name: t,
      count: this.getSpecUniqueValueCount(e, t),
      index: r.indexOf(t),
    }));
    a.sort((e, t) => t.count - e.count || e.index - t.index);
    const o = new Set(a.slice(0, n).map((e) => e.name));
    const l = new Set([...i, ...o]);
    return r.filter((e) => l.has(e));
  }
  rebuildSpecListFromSkuKey(e) {
    const t = e.sku_sort || [];
    const n = [];
    for (let r = 0; r < t.length; r++) {
      const i = new Set();
      const s = [];
      for (const t of Object.values(e.sku_key || {})) {
        if (!Array.isArray(t) || r >= t.length) {
          continue;
        }
        const e = String(t[r] || "").trim();
        if (e && !i.has(e)) {
          i.add(e);
          s.push({
            name: e,
            value: e,
            image: "",
          });
        }
      }
      n.push({
        name: t[r],
        values: s,
      });
    }
    e.specList = n;
  }
  dropSkuDimensionsAndMergeCollisions(e, t) {
    const n = e.sku_sort || [];
    if (!t?.length || t.length >= n.length) {
      return false;
    }
    const r = t.map((e) => n.indexOf(e)).filter((e) => e >= 0);
    const i = n.filter((e) => !t.includes(e));
    const s = new Map();
    for (const [p, h] of Object.entries(e.sku_key || {})) {
      if (!Array.isArray(h)) {
        continue;
      }
      const e = r.map((e) => (h[e] != null ? String(h[e]).trim() : ""));
      const t = e.join("");
      if (!s.has(t)) {
        s.set(t, []);
      }
      s.get(t).push({
        id: p,
        newVals: e,
      });
    }
    Object.keys(e.sku_key || {}).length;
    const a = {};
    const o = {};
    const l = {};
    const c = {};
    const u = {};
    const d = [];
    for (const p of s.values()) {
      let t = p[0];
      for (let r = 1; r < p.length; r++) {
        const n = this.pickHigherPriceSkuKeyId(e, t.id, p[r].id);
        if (n === p[r].id) {
          t = p[r];
        }
      }
      const n = t.id;
      d.push(n);
      a[n] = t.newVals;
      if (e.sku_price?.[n] != null) {
        o[n] =
          typeof e.sku_price[n] === "object"
            ? {
                ...e.sku_price[n],
              }
            : e.sku_price[n];
      }
      if (e.sku_stock?.[n] != null) {
        l[n] = e.sku_stock[n];
      }
      if (e.sku_subPrice?.[n] != null) {
        c[n] = e.sku_subPrice[n];
      }
      if (e.sku_img_all?.[n] != null) {
        u[n] = e.sku_img_all[n];
      }
    }
    e.sku_sort = [...t];
    e.sku_key = a;
    e.sku_price = o;
    e.sku_stock = l;
    if (Object.keys(c).length) {
      e.sku_subPrice = c;
    }
    e.sku_img_all &&= u;
    if (Array.isArray(e.sku_key_list) && e.sku_key_list.length) {
      const t = new Set(d);
      e.sku_key_list = e.sku_key_list.filter((e) => t.has(e));
    }
    this.syncSkuListAfterDimensionReduction(e, d, i);
    this.rebuildSpecListFromSkuKey(e);
    return true;
  }
  syncSkuListAfterDimensionReduction(e, t, n) {
    if (!Array.isArray(e.skuList)) {
      return;
    }
    const r = new Set(t);
    const i = new Set(n || []);
    e.skuList = e.skuList
      .filter((e) => {
        const t = e.keyPath;
        return t != null && r.has(t);
      })
      .map((t) => {
        const n = t.keyPath;
        const r = e.sku_price?.[n];
        const s = {
          ...(t.specMapping || {}),
        };
        for (const e of i) {
          delete s[e];
        }
        const a = e.sku_key?.[n];
        return {
          ...t,
          specMapping: s,
          price:
            r && typeof r === "object" && r.price != null
              ? String(r.price)
              : t.price,
          stock:
            r && typeof r === "object" && r.stock != null ? r.stock : t.stock,
          skuName: Array.isArray(a) ? a.join(" + ") : t.skuName,
        };
      });
  }
  async persistDetailDataAfterSkuReduction(e) {
    try {
      localStorage.setItem("goodsDetail", JSON.stringify(e));
      await a.default.savePddProductData(e, 2880);
    } catch (t) {}
  }
  async reduceSkuDimensionsIfNeeded(e, t, n = {}) {
    const r = e.sku_sort || [];
    if (r.length === 0) {
      return false;
    }
    const i = Array.from(t || []).filter((e) =>
      this.isFixedPackageSpecContainer(e),
    );
    const s = i.length;
    const a = n.targetTotalCount ?? this.getPageSpecCapacity(s);
    const o = this.getPinnedSpecNamesFromFixedPage(e, t);
    const l = Math.max(0, a - o.length);
    const c = r.filter((e) => !o.includes(e));
    if (c.length <= l) {
      return false;
    }
    const u = r.length;
    this.backupSkuOrderBeforePddReorder(e);
    this.updateWorkingText(
      `sku规格类型正在降维（采集${u}个规格类型，当前最多支持${a}个）`,
    );
    const d = this.pickSpecNamesToKeepByValueCount(e, o, l);
    this.dropSkuDimensionsAndMergeCollisions(e, d);
    e.sku_dim_reduced = true;
    e.force_check = true;
    await this.persistDetailDataAfterSkuReduction(e);
    this.addSuccessStep("sku规格类型降维成功");
    return true;
  }
  async fillSkuOnPage(e) {
    const t = document.querySelector(".sort-name")?.innerText || "";
    while (1) {
      const e =
        o.findElementByText("span", "删除规格类型") ||
        o.findElementByText("a", "删除规格类型");
      if (!e) {
        break;
      }
      e.click();
      const t = await o.waitElement(
        'div[class^="MDL_innerWrapper"] button',
        document,
        2,
        false,
      );
      if (t) {
        t.click();
        await o.sleep(500);
      }
    }
    let n = document.querySelectorAll(".goods-sku-box .property-container-v2");
    const r = document.querySelectorAll(
      ".goods-sku-box .property-container-v2 .property-name-title",
    );
    if (n.length === 0) {
      n = document.querySelectorAll(".goods-sku-box .goods-spec-row");
    }
    try {
      if (e.sku_sort.length === 0) {
        await this.fillNoSkuPrice(e.sku_price.default?.price || e.price, e);
        return;
      }
      if (
        (r.length === 2 &&
          r[0].innerText === "颜色分类" &&
          r[1].innerText === "尺码") ||
        (n.length === 2 &&
          n[0].textContent.startsWith("颜色") &&
          o.Data_str_match_isok(n[1].textContent, "尺码|鞋码")) ||
        (o.Data_str_match_isok(t, "(男装|女装|鞋|童装|睡衣|家居服)") &&
          n.length > 0 &&
          n[0].textContent.startsWith("颜色分类"))
      ) {
        await this.fillClothesShoesSku(e);
        return;
      }
      await this.reduceSkuDimensionsIfNeeded(e, n);
      if (n.length === 0) {
        const t = this.getPageAddSpecTypeButton();
        if (t?.innerText.includes("添加规格类型")) {
          const n = this.getPageSpecCapacity(0);
          if (this.isPlainAddSpecTypeButton(t)) {
            await this.fillSkuWithAddType(e, n);
          } else {
            await this.fillGeneralSku(e);
          }
          return;
        }
      }
      if (e.sku_sort.length > 2) {
        if (n.length === 0) {
          await this.fillGeneralSku(e);
        } else if (this.isFixedPlusAddableSkuPage(e)) {
          await this.fillFixedAndAddableSku(e);
        } else if (this.canFillAllSpecsOnFixedPageWithoutMerge(e, n)) {
          await this.fillGeneralSku(e);
        } else {
          if (
            !(
              document.querySelectorAll(
                ".goods-sku-box .property-container-v2.package",
              ).length > 2
            )
          ) {
            throw new Error("SKU规格数量超过平台限制，无法填充");
          }
          await this.fillComplexSku(e);
        }
        return;
      }
      if (
        document
          .querySelector(".goods-sku-box.goods-spec")
          ?.innerText.includes("添加规格类型(0/2)")
      ) {
        await this.fillGeneralSku(e);
      } else if (n.length > 0) {
        if (e.sku_sort.length > n.length) {
          await this.reduceSkuDimensionsIfNeeded(e, n);
        }
        await this.fillComplexSku(e);
      }
    } catch (i) {
      if (i?.code === "SKU_SPEC_MISMATCH") {
        return;
      }
      this.addErrorStep("填充SKU规格", i.message, false);
      document.querySelectorAll(".goods-footer button")[1]?.click();
      await o.sleep(2000);
    }
  }
  async fillNoSkuPrice(e, t) {
    const n = this.resolveNoSpecStock(t);
    const r = t.movingConfig || {};
    this.computePddSingleBuyYuan(e, r).toFixed(2);
    const i = {
      default: {
        price: e,
        stock: n,
      },
    };
    const s = t.upload_img_list || {};
    await this.fillPriceTable(t, i, s);
  }
  async fillInputWithRetry(e, t) {
    if (e) {
      do {
        e.focus();
        e.value = t;
        e.setAttribute("value", t);
        e.dispatchEvent(
          new Event("change", {
            bubbles: true,
            cancelable: false,
          }),
        );
        e.blur();
        await o.sleep(10);
        if (e.value === t) {
          break;
        }
        try {
          if (parseFloat(e.value) === parseFloat(t)) {
            break;
          }
        } catch (n) {}
      } while (1);
    }
  }
  async fillInput(e, t) {
    if (e) {
      e.focus();
      e.click();
      e.value = t;
      e.setAttribute("value", t);
      e.dispatchEvent(
        new Event("change", {
          bubbles: true,
          cancelable: false,
        }),
      );
      e.dispatchEvent(
        new Event("blur", {
          bubbles: true,
          cancelable: false,
        }),
      );
      await o.sleep(300);
      e.click();
      e.blur();
      await o.sleep(300);
    }
  }
  async fillClothesShoesSku(e) {
    const t = document.querySelector(".sort-name")?.innerText || "";
    let n = "clothes";
    if (t.includes("鞋")) {
      n = "shoes";
    } else if (t.includes("童装")) {
      n = "c_clothes";
    } else if (t.includes("文胸")) {
      n = "bra";
    }
    document.querySelector("#goods-spec-sku")?.scrollIntoView();
    if (e.sku_sort.length > 2 && e.platform !== "pinduoduo") {
      e.sku_sort = e.sku_sort.slice(0, 2);
    }
    const r = e.sku_key;
    const i = e.sku_price;
    const s = e.sku_sort;
    let a = [];
    let l = [];
    let c = [];
    const u = {};
    let d;
    d =
      n === "clothes"
        ? /(^\d+\/\d+[A-G])|(^\d*[SMLX]+)|(^\d+)|(均码)/
        : n === "bra"
          ? /(\d+[A-Z])/
          : /([0-9.]+)/;
    const p = {};
    let h;
    if (Object.values(r)[0]?.length > 1) {
      for (const o of e.sku_key_list || Object.keys(r)) {
        let t = r[o];
        let n = "";
        let f = "";
        if (t.length > 2 && e.platform !== "pinduoduo") {
          t = t.slice(0, 2);
        }
        if (s && s[0]?.includes("颜色")) {
          n = t[0];
          f = t[1];
        } else {
          n = t[1];
          f = t[0];
        }
        const m = this.cleanSkuName(f);
        const g = f?.split("【")[0].match(d);
        if (h === undefined) {
          h = !!g;
        }
        if (g && h === true) {
          const e = f;
          f = g[0];
          if (e !== f) {
            const t = e.split(f);
            const n = t[t.length - 1].replace(/[【】]/g, "").trim();
            if (n) {
              u[f] = this.cleanSkuName(n);
            }
          }
        } else {
          f = this.cleanSkuName(f);
        }
        const y = n;
        n = this.cleanSkuName(n);
        a.push(n);
        l.push(f);
        c.push(m);
        if (e.sku_img[y]) {
          e.sku_img[n] = e.sku_img[y];
        }
        p[n] ||= {};
        if (t.length === 2) {
          p[n][f] = i[o];
        } else if (t.length > 2) {
          p[n][f] ||= {};
          p[n][f][t[2]] = i[o];
        }
        if (e.sku_img_all) {
          if (t.length > 2) {
            p[n][f][t[2]].img_url = e.sku_img_all[o];
          } else {
            p[n][f].img_url = e.sku_img_all[o];
          }
        }
      }
    } else {
      for (const o of e.sku_key_list || Object.keys(r)) {
        const t = r[o];
        let n = "";
        let f = "";
        if (s && s[0]?.includes("颜色")) {
          n = t[0];
        } else {
          try {
            f = t[0].match(d)?.[1] || "";
          } catch {
            n = t[0];
          }
        }
        if (n) {
          const t = n;
          n = this.cleanSkuName(n);
          a.push(n);
          p[n] = i[o];
          e.sku_img[n] = e.sku_img[t];
        } else {
          const e = this.cleanSkuName(t[0]);
          const n = f.split("【")[0].match(d);
          if (h === undefined) {
            h = !!n;
          }
          if (n && h === true) {
            const e = f;
            f = n[0];
            if (e !== f) {
              const t = e.split(f);
              u[f] = t[t.length - 1].replace(/[【】]/g, "").trim();
            }
          } else {
            f = this.cleanSkuName(f);
          }
          l.push(f);
          c.push(e);
          p[f] = i[o];
        }
      }
    }
    a = [...new Set(a)];
    l = [...new Set(l)];
    c = [...new Set(c)];
    let f = e.upload_img_list || {};
    let m = document.querySelectorAll(
      "#stand_spec .goods-sku-box .property-container-v2",
    );
    if (m.length === 0) {
      m = document.querySelectorAll(".goods-sku-box .property-container-v2");
    }
    if (m.length === 0) {
      throw new Error("未找到规格容器，无法填充SKU");
    }
    const g = m[0];
    if (g && a.length > 0) {
      for (const t of a) {
        let e = null;
        const n = this.filterValidTextInputs(
          g.querySelectorAll('div[class^="Grid_row_"] input'),
        );
        if (n.length > 0) {
          e = n[n.length - 1];
        }
        if (!e) {
          const t = this.filterValidTextInputs(
            g.querySelectorAll(".custom-input-container input"),
          );
          if (t.length > 0) {
            e = t[t.length - 1];
          }
        }
        if (e) {
          await this.fillSkuInput(e, t);
        }
      }
      const e = this.filterValidTextInputs(
        g.querySelectorAll('div[class^="Grid_row_"] input'),
      );
      if (e.length > 0) {
        e[e.length - 1].focus();
      }
    }
    const y = m[1];
    if (y && l.length > 0) {
      if (n === "clothes") {
        const e = y.querySelectorAll('div[class^="RDG_outerWrapper_"] label');
        const t = ["通用", "中国码", "欧码", "均码"];
        let n;
        for (const r of l) {
          const e = r.match(d);
          if (e) {
            for (let r = 0; r < e.length; r++) {
              if (e[r + 1]) {
                n = t[r];
                break;
              }
            }
            if (n) {
              break;
            }
          }
        }
        if (n) {
          for (const r of e) {
            if (r.innerText === n) {
              r.click();
              await o.sleep(300);
              break;
            }
          }
        }
      }
      const e =
        'input[placeholder*="请输入"], input[placeholder*="输入"], input[placeholder*="自定义"]';
      const t = y.querySelector(e);
      if (t) {
        for (const n of c) {
          const t = [...y.querySelectorAll(e)];
          const r = t.filter((e) => !e.value).pop() || t[t.length - 1];
          if (r) {
            await this.fillSkuInput(r, n);
          }
        }
      } else {
        const e = y.querySelectorAll(".package-item-container:not(.custom)");
        const t = [];
        for (const s of e) {
          const e =
            s.querySelector(".check-wrapper")?.textContent?.trim() || "";
          t.push(e);
        }
        const n = y.querySelector(".package-item-container.custom");
        const r = n?.querySelector('input[placeholder*="自定义"]') || null;
        const i = n?.querySelector('input[type="checkbox"]') || null;
        for (const s of l) {
          const n = t.findIndex((e) => e === s);
          if (n > -1) {
            const t = e[n];
            const r = t.querySelector('input[type="checkbox"]');
            if (r && (r.click(), await o.sleep(300), u[s])) {
              const e = t.querySelectorAll("input")[1];
              if (e) {
                await this.fillSkuExtraInput(e, u[s]);
              }
            }
          } else if (r) {
            if (i && !i.checked) {
              i.click();
              await o.sleep(200);
            }
            await this.fillSkuInput(r, s);
          }
        }
      }
    }
    if (e.sku_sort.length > 2) {
      const e = document.querySelector(".goods-sku-box>button");
      if (e) {
        e.click();
        await o.sleep(300);
        const t = document.querySelector(".custom-standard");
        if (t) {
          t.querySelector("input")?.click();
          await o.sleep(100);
          const e = document.querySelector('ul[class^="ST_dropdownPanel_"]');
          if (e) {
            const t = e.querySelectorAll("li");
            let n = false;
            for (const e of t) {
              const t = e.innerText.split("\n")[0];
              if (t === s[2] || t.includes(s[2]) || s[2].includes(t)) {
                e.click();
                n = true;
                break;
              }
            }
            if (!n) {
              t[0]?.click();
            }
          }
          let n = Object.values(r)
            .map((e) => e[2])
            .filter((e) => e);
          n = [...new Set(n)];
          for (const r of n) {
            const e = this.filterValidTextInputs(
              t.querySelectorAll('div[class^="Grid_row_"] input'),
            );
            if (e.length > 0) {
              const t = e[e.length - 1];
              await this.fillSkuInput(t, r);
            }
          }
        }
      }
    }
    const _ = document.querySelector(
      'a[data-tracking-impr-viewid="disable_size_chart"]',
    );
    if (_) {
      _.click();
      await o.sleep(500);
      const e = [...document.querySelectorAll("button")].find(
        (e) => e.innerText === "确认停用",
      );
      if (e) {
        e.click();
        await o.sleep(500);
      }
    }
    await this.fillPriceTable(e, p, f);
  }
  async fillSkuInput(e, t) {
    if (!e || !t) {
      return;
    }
    const n = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    ).set;
    e.focus();
    e.click();
    n.call(e, t);
    e.dispatchEvent(
      new Event("input", {
        bubbles: true,
      }),
    );
    e.dispatchEvent(
      new Event("change", {
        bubbles: true,
        cancelable: false,
      }),
    );
    e.dispatchEvent(
      new Event("blur", {
        bubbles: true,
        cancelable: false,
      }),
    );
    await o.sleep(300);
    e.click();
    e.blur();
    await o.sleep(300);
  }
  async fillSkuExtraInput(e, t) {
    if (e) {
      e.focus();
      e.value = t;
      e.setAttribute("value", t);
      e.dispatchEvent(
        new Event("change", {
          bubbles: true,
          cancelable: false,
        }),
      );
      e.blur();
      await o.sleep(100);
    }
  }
  async buildPriceDetail(e, t) {
    const n = {};
    let r = [];
    let i = [];
    const s = e.sku_key;
    const a = e.sku_price;
    const o = t.length;
    if (o === 0) {
      return {
        price_detail: {},
        attr1_list: [],
        attr2_list: [],
      };
    }
    if (o === 1) {
      for (const c of e.sku_key_list || Object.keys(s)) {
        const t = s[c];
        const i = this.cleanSkuName(t[0]);
        r.push(i);
        n[i] = a[c];
        if (e.sku_img_all) {
          n[i].img_url = e.sku_img_all[c];
        }
      }
    } else if (o === 2) {
      for (const t of e.sku_key_list || Object.keys(s)) {
        const o = s[t];
        const l = this.cleanSkuName(o[0]);
        const c = this.cleanSkuName(o[1]);
        r.push(l);
        i.push(c);
        n[l] ||= {};
        n[l][c] = a[t];
        if (e.sku_img_all) {
          n[l][c].img_url = e.sku_img_all[t];
        }
      }
      r = [...new Set(r)];
      i = [...new Set(i)];
    } else {
      const t = new Set();
      const n = new Set();
      for (const r of e.sku_key_list || Object.keys(s)) {
        const e = s[r];
        if (e[0]) {
          t.add(this.cleanSkuName(e[0]));
        }
        if (e[1]) {
          n.add(this.cleanSkuName(e[1]));
        }
      }
      r = Array.from(t);
      i = Array.from(n);
    }
    const l = {};
    for (const [c, u] of Object.entries(e.sku_img || {})) {
      l[this.cleanSkuName(c)] = u;
    }
    e.sku_img = l;
    return {
      price_detail: n,
      attr1_list: r,
      attr2_list: i,
    };
  }
  async uploadSkuImages(e) {
    if (e.upload_img_list) {
      return e.upload_img_list;
    } else {
      return {};
    }
  }
  async fillPriceTable(e, t, n) {
    if (e.fill_price_complete !== undefined) {
      return;
    }
    try {
      const e = localStorage.getItem("goodsDetail");
      if (e) {
        const t = JSON.parse(e);
        if (t.fill_price_complete !== undefined) {
          return;
        }
      }
    } catch (l) {}
    try {
      const e = await a.default.getPddProductData();
      if (e && e.fill_price_complete !== undefined) {
        return;
      }
    } catch (l) {}
    e.price_detail = t;
    e.upload_img_list = n;
    e.fill_sort_complete = true;
    e.fill_price_complete = undefined;
    e.anti_content = await m();
    try {
      localStorage.setItem("goodsDetail", JSON.stringify(e));
      localStorage.setItem("kdds_debug_goodsDetail", JSON.stringify(e));
      await a.default.savePddProductData(e, 2880);
    } catch (l) {}
    this.addSuccessStep("填充SKU规格");
    try {
      const r = {
        ...e,
        price_detail: t,
        upload_img_list: n,
        fill_sort_complete: true,
        fill_price_complete: undefined,
        anti_content: e.anti_content,
        movingConfig: e.movingConfig,
        gallery: e.gallery,
        floor_list: e.floor_list,
        sku_sort: e.sku_sort,
        sku_key: e.sku_key,
        img_all_list: n,
      };
      (r.gallery || []).filter((e) => e?.type === 1).length;
      const i = (r.gallery || []).filter((e) => e?.type === 2).length;
      if (i === 0) {
        e.detail_img;
      }
      await new Promise((e, t) => {
        chrome.runtime.sendMessage(
          {
            type: "pdd_set_hijack_flag",
            goodsDetail: r,
            data: {
              goodsDetail: r,
            },
          },
          (n) => {
            if (chrome.runtime.lastError) {
              t(chrome.runtime.lastError);
            } else if (n && n.success) {
              e(n);
            } else {
              t(new Error(n?.error || "未知错误"));
            }
          },
        );
      });
    } catch (l) {}
    const r = e.movingConfig || {};
    const i =
      r.debug_pdd_skip_next_step === true ||
      e.debug_pdd_skip_next_step === true ||
      (typeof URLSearchParams !== "undefined" &&
        new URLSearchParams(window.location.search).get("cjDebugSku") === "1");
    if (i) {
      try {
        localStorage.setItem("goodsDetail", JSON.stringify(e));
        localStorage.setItem("kdds_debug_goodsDetail", JSON.stringify(e));
        await a.default.savePddProductData(e, 2880);
      } catch (l) {}
      const t =
        document.querySelectorAll(".goods-footer button")[1] ||
        [...document.querySelectorAll(".goods-footer button")].find((e) =>
          (e.textContent || "").includes("保存"),
        );
      if (t) {
        t.click();
      }
      return;
    }
    const s = document.querySelectorAll(".goods-footer button");
    if (s.length > 1) {
      s[1].click();
    } else {
      const e =
        document.querySelector(".goods-footer button:nth-child(2)") ||
        document.querySelector('button[data-testid*="next"]') ||
        [...document.querySelectorAll("button")].find((e) =>
          e.innerText.includes("下一步"),
        );
      if (e) {
        e.click();
      }
    }
    await o.sleep(100000);
  }
  findPriceData(e, t, n) {
    if (!e || !t || t.length === 0) {
      return null;
    }
    if (t.length === 1) {
      const n = t[0];
      if (e[n]) {
        return e[n];
      }
      for (const [t, r] of Object.entries(e)) {
        if (n.includes(t) || t.includes(n)) {
          return r;
        }
      }
    }
    if (t.length >= 2) {
      const n = t[0];
      const r = t[1];
      if (e[n]?.[r]) {
        return e[n][r];
      }
      if (e[r]?.[n]) {
        return e[r][n];
      }
      for (const [t, i] of Object.entries(e)) {
        if (typeof i !== "object" || i.price !== undefined) {
          continue;
        }
        const e = n.includes(t) || t.includes(n);
        for (const [t, n] of Object.entries(i)) {
          const i = r.includes(t) || t.includes(r);
          if (e && i) {
            return n;
          }
        }
      }
    }
    return null;
  }
  async fillPriceInputWithRetry(e, t) {
    if (!e) {
      return false;
    }
    let n = 0;
    const r = 5;
    while (n < r) {
      e.focus();
      e.value = t;
      e.setAttribute("value", t);
      e.dispatchEvent(
        new Event("change", {
          bubbles: true,
          cancelable: false,
        }),
      );
      e.blur();
      await o.sleep(50);
      if (e.value === t) {
        return true;
      }
      try {
        if (parseFloat(e.value) === parseFloat(t)) {
          return true;
        }
      } catch (i) {}
      n++;
    }
    return false;
  }
  matchSpecType(e, t) {
    if (e === t) {
      return {
        matched: true,
        score: 100,
      };
    }
    const n = _.SPEC_TYPE_MAPPING[e];
    if (n && n.includes(t)) {
      return {
        matched: true,
        score: 90,
      };
    }
    if (e.includes(t) || t.includes(e)) {
      return {
        matched: true,
        score: 70,
      };
    }
    const r = Object.values(_.SPEC_TYPE_MAPPING).flat();
    const i = o.findSimilarStrIndex(r, t);
    if (i !== null && i >= 0) {
      const e = r[i];
      if (n && n.includes(e)) {
        return {
          matched: true,
          score: 60,
        };
      }
    }
    return {
      matched: false,
      score: 0,
    };
  }
  extractExistingSpecTypes(e) {
    const t = [];
    for (const n of e) {
      let e = null;
      const r = n.querySelector(".property-name-title");
      if (r) {
        e = r.innerText.trim();
      }
      if (!e) {
        const t = n.querySelector(
          'input[data-testid="beast-core-select-htmlInput"]',
        );
        if (t) {
          e = t.value.trim();
        }
      }
      if (!e) {
        const t = n.querySelector(".goods-spec-title, .spec-label, label");
        if (t) {
          e = t.innerText.trim();
        }
      }
      if (e) {
        t.push({
          name: e,
          container: n,
        });
      }
    }
    return t;
  }
  getSpecContainerTitle(e) {
    if (!e) {
      return "";
    }
    const t = e.querySelector(".property-name-title");
    if (t?.innerText) {
      return t.innerText.trim();
    }
    const n = e.querySelector(
      '.goods-spec-title input[data-testid="beast-core-select-htmlInput"], input[data-testid="beast-core-select-htmlInput"]',
    );
    if (n?.value) {
      return String(n.value).trim();
    }
    const r = e.querySelector(
      ".goods-spec-title, .goods-spec-title span, .spec-label, label",
    );
    if (r?.innerText) {
      return r.innerText.trim();
    } else {
      return "";
    }
  }
  detectSpecContainerDomType(e) {
    if (e) {
      if (
        e.classList.contains("custom-standard") &&
        e.querySelector('.goods-spec-title [data-testid="beast-core-select"]')
      ) {
        return "addable-select";
      } else if (
        e.querySelector(".package-item-container:not(.custom) .check-wrapper")
      ) {
        return "preset-checkbox";
      } else if (e.querySelector(".package-item-container.custom.standard")) {
        return "custom-input";
      } else {
        return "text-input";
      }
    } else {
      return "text-input";
    }
  }
  isFixedPackageSpecContainer(e) {
    return (
      e?.classList.contains("property-container-v2") &&
      e.classList.contains("package") &&
      !e.classList.contains("custom-standard")
    );
  }
  isFixedSpecRequired(e) {
    if (!e) {
      return false;
    }
    const t = e.querySelector('[class*="Grid_row"]') || e;
    return !!t.querySelector(".icon-required, .Form_itemRequired_5-188-0");
  }
  collectPageSpecPlan(e) {
    let t = e;
    if (!t || t.length === 0) {
      t = document.querySelectorAll(
        "#stand_spec .goods-sku-box .property-container-v2, .goods-sku-box .property-container-v2",
      );
    }
    const n = [];
    Array.from(t).forEach((e, t) => {
      const r = this.getSpecContainerTitle(e);
      if (!r) {
        return;
      }
      const i = this.detectSpecContainerDomType(e);
      const s = this.isFixedPackageSpecContainer(e);
      const a = !!e.querySelector(
        '[data-testid="beast-core-select"][class*="IPT_selectBorderRadius"], .IPT_selectBorderRadius_5-188-0',
      );
      const o = e.querySelector('div[class^="IPT_appendCell"]');
      const l = o?.innerText?.trim() || null;
      n.push({
        index: t,
        pageName: r,
        container: e,
        domType: i,
        isFixed: s,
        hasUnitSelect: a,
        fixedUnit: l,
        isRequired: this.isFixedSpecRequired(e),
      });
    });
    return n;
  }
  getSpecListValues(e, t) {
    const n = (e.specList || []).find((e) => e.name === t);
    if (!n?.values?.length) {
      return [];
    }
    const r = new Set();
    const i = [];
    for (const s of n.values) {
      const e = (s.name || s.value || "").trim();
      if (e && !r.has(e)) {
        r.add(e);
        i.push(e);
      }
    }
    return i;
  }
  resolveAddableSpecDropdownTargets(e) {
    const t = String(e || "").trim();
    const n = ["颜色", "款式", "型号"];
    if (/分类|颜色|色号|款式|型号/.test(t)) {
      return n;
    }
    const r = _.SPEC_TYPE_MAPPING[t];
    if (r?.length) {
      return [...new Set([...r, ...n])];
    } else {
      return [t, ...n];
    }
  }
  matchContainersToSpecList(e, t) {
    const n = t || [];
    const r = new Set();
    const i = [];
    for (const a of e) {
      const e = this.getSpecContainerTitle(a);
      let t = null;
      let s = 0;
      for (const i of n) {
        if (r.has(i.name)) {
          continue;
        }
        const n = this.matchSpecType(i.name, e);
        if (n.matched && n.score > s) {
          t = i;
          s = n.score;
        }
      }
      if (t) {
        r.add(t.name);
        i.push({
          matched: true,
          pageName: e,
          sourceSpecName: t.name,
          container: a,
          values: this.getSpecListValuesFromSpec(t),
          domType: this.detectSpecContainerDomType(a),
          hasUnitSelect: !!a.querySelector(
            '[data-testid="beast-core-select"][class*="IPT_selectBorderRadius"], .IPT_selectBorderRadius_5-188-0',
          ),
          fixedUnit:
            a
              .querySelector('div[class^="IPT_appendCell"]')
              ?.innerText?.trim() || null,
        });
      } else {
        i.push({
          matched: false,
          pageName: e,
          container: a,
        });
      }
    }
    const s = n.filter((e) => !r.has(e.name));
    return {
      matches: i,
      remaining: s,
    };
  }
  getSpecListValuesFromSpec(e) {
    if (e?.values) {
      return e.values
        .map((e) => (e.name || e.value || "").trim())
        .filter(Boolean);
    } else {
      return [];
    }
  }
  isFixedPlusAddableSkuPage(e) {
    const t = e.specList || [];
    if (t.length === 0) {
      return false;
    }
    const n = document.querySelectorAll(
      "#stand_spec .goods-sku-box .property-container-v2.package, .goods-sku-box .property-container-v2.package",
    );
    if (n.length === 0) {
      return false;
    }
    const r =
      document.querySelector(".goods-sku-box>button") ||
      document.querySelector(".goods-sku-row .goods-sku-box button");
    if (!r?.innerText.includes("添加规格类型")) {
      return false;
    }
    const { remaining: i } = this.matchContainersToSpecList(Array.from(n), t);
    return i.length > 0;
  }
  canFillAllSpecsOnFixedPageWithoutMerge(e, t) {
    const n = e.specList || [];
    if (n.length <= 2) {
      return false;
    }
    const r = Array.from(t).filter((e) => this.isFixedPackageSpecContainer(e));
    if (r.length === 0) {
      return false;
    }
    if (n.length !== r.length) {
      return false;
    }
    const { matches: i, remaining: s } = this.matchContainersToSpecList(r, n);
    return s.length === 0 && i.every((e) => e.matched);
  }
  abortSkuSpecTypeMismatch(e) {
    const t = e || _.SKU_SPEC_MISMATCH_MSG;
    if (this.progressPopup) {
      this.progressPopup.showCenterDialog("拼多多搬家", t);
    }
    this.addErrorStep("填充SKU规格", t, false);
    const n = new Error(t);
    n.code = "SKU_SPEC_MISMATCH";
    throw n;
  }
  parseNumericSpecValue(e) {
    if (e == null) {
      return "";
    }
    const t = String(e).match(/(\d+(?:\.\d+)?)/);
    if (t) {
      return t[1];
    } else {
      return String(e).trim();
    }
  }
  normalizeSkuValueForPddPage(e, t) {
    const n = t == null ? "" : String(t).trim();
    if (n) {
      if (e.hasUnitSelect || e.fixedUnit === "cm") {
        return this.parseNumericSpecValue(n);
      } else {
        return this.cleanSkuName(n);
      }
    } else {
      return n;
    }
  }
  backupSkuOrderBeforePddReorder(e) {
    e.source_sku_sort ||= [...(e.sku_sort || [])];
    if (!e.source_sku_key) {
      try {
        e.source_sku_key = JSON.parse(JSON.stringify(e.sku_key || {}));
      } catch (t) {
        e.source_sku_key = {
          ...(e.sku_key || {}),
        };
      }
    }
  }
  reorderSkuDataByPageOrder(e, t) {
    if (!t?.length) {
      return;
    }
    this.backupSkuOrderBeforePddReorder(e);
    const n = e.specList || [];
    const r = e.sku_sort || [];
    const i = new Map();
    r.forEach((e, t) => {
      if (!i.has(e)) {
        i.set(e, t);
      }
    });
    const s = t.map((e) => e.pageName);
    const a = {};
    for (const [o, l] of Object.entries(e.sku_key || {})) {
      if (!Array.isArray(l)) {
        continue;
      }
      const e = t.map((e) => {
        let t = i.get(e.sourceSpecName);
        if (t == null && n.length) {
          t = n.findIndex((t) => t.name === e.sourceSpecName);
        }
        const r = t >= 0 && t < l.length ? l[t] : "";
        return this.normalizeSkuValueForPddPage(e, r);
      });
      a[o] = e;
    }
    e.sku_sort = s;
    e.pdd_sku_sort = [...s];
    e.sku_key = a;
    e.pdd_fill_plan = t.map((e) => ({
      pageName: e.pageName,
      sourceSpecName: e.sourceSpecName,
    }));
  }
  async selectPortalDropdownOption(e) {
    const t = (e || []).map((e) => String(e).trim()).filter(Boolean);
    let n =
      document.querySelector('ul[class^="ST_dropdownPanel_"]') ||
      document.querySelector(
        '[data-testid="beast-core-portal"] ul[role="listbox"]',
      );
    n ||= await o.waitElement(
      'ul[class^="ST_dropdownPanel_"], [data-testid="beast-core-portal"] ul[role="listbox"]',
      document,
      3,
      false,
    );
    if (!n) {
      throw new Error("未找到规格类型下拉菜单");
    }
    const r = n.querySelectorAll('li[role="option"], li');
    if (!r.length) {
      throw new Error("规格类型下拉菜单为空");
    }
    for (const a of t) {
      for (const e of r) {
        const t = (e.querySelector("span")?.innerText || e.innerText || "")
          .split("\n")[0]
          .trim();
        if (t === a) {
          e.click();
          await o.sleep(200);
          return t;
        }
      }
    }
    const i = r[0];
    const s = (i.querySelector("span")?.innerText || i.innerText || "")
      .split("\n")[0]
      .trim();
    i.click();
    await o.sleep(200);
    return s;
  }
  async selectUnitInSpecContainer(e, t) {
    if (!e || !t) {
      return;
    }
    const n = e.querySelector('[data-testid="beast-core-select-header"]');
    if (!n) {
      return;
    }
    const r = e.querySelector(
      'input[data-testid="beast-core-select-htmlInput"]',
    );
    if (r?.value !== t) {
      n.click();
      await o.sleep(200);
      await this.selectPortalDropdownOption([t]);
      await o.sleep(200);
    }
  }
  async fillPresetCheckboxSpec(e, t) {
    const n = new Set((t || []).map((e) => String(e).trim()).filter(Boolean));
    const r = e.querySelectorAll(".package-item-container:not(.custom)");
    for (const i of r) {
      const e = i.querySelector(".check-wrapper")?.textContent?.trim() || "";
      if (!e || !n.has(e)) {
        continue;
      }
      const t = i.querySelector('input[type="checkbox"]');
      if (t && !t.checked) {
        t.click();
        await o.sleep(300);
      }
    }
  }
  async fillCustomInputSpecValues(e, t, n = {}) {
    const r = (t || []).map((e) => String(e).trim()).filter(Boolean);
    if (!r.length) {
      return;
    }
    const i = n.preferUnit || null;
    const s = n.useNumeric !== false;
    const a = e.querySelector(
      '.package-item-container.custom input[type="checkbox"], .custom-input-container input[type="checkbox"]',
    );
    if (a && !a.checked) {
      a.click();
      await o.sleep(200);
    }
    if (i) {
      await this.selectUnitInSpecContainer(e, i);
    }
    const l = () => {
      let t = this.filterValidTextInputs(
        e.querySelectorAll('input[data-testid="beast-core-input-htmlInput"]'),
      );
      if (t.length === 0) {
        t = this.filterValidTextInputs(
          e.querySelectorAll(".custom-input-container input"),
        );
      }
      return t;
    };
    for (let o = 0; o < r.length; o++) {
      let e = r[o];
      if (s && (i || n.fixedUnit === "cm")) {
        e = this.parseNumericSpecValue(e);
      }
      if (o > 0) {
        await new Promise((e) => {
          const t = Date.now();
          const n = () => {
            if (l().length > o || Date.now() - t > 8000) {
              e();
            } else {
              setTimeout(n, 100);
            }
          };
          n();
        });
      }
      const t = l();
      const a = t[t.length - 1];
      if (a) {
        await this.fillSkuInput(a, e);
      }
    }
    if (document.activeElement?.tagName === "INPUT") {
      document.activeElement.blur();
    }
    await o.sleep(200);
  }
  async fillSpecContainerByDomType(e, t, n = {}) {
    const r = n.domType || this.detectSpecContainerDomType(e);
    const i = {
      preferUnit: n.preferUnit,
      fixedUnit: n.fixedUnit,
      useNumeric: n.useNumeric,
    };
    if (r === "preset-checkbox") {
      await this.fillPresetCheckboxSpec(e, t);
      return;
    }
    if (r === "custom-input") {
      if (i.preferUnit == null && n.hasUnitSelect) {
        i.preferUnit = "cm";
      }
      await this.fillCustomInputSpecValues(e, t, i);
      return;
    }
    const s = e.querySelector(".custom-package") || e;
    await this.fillCustomInputSpecValues(s, t, {
      preferUnit: i.preferUnit,
      fixedUnit: i.fixedUnit,
      useNumeric: false,
    });
  }
  async clickAddSpecTypeButton() {
    const e =
      document.querySelector(".goods-sku-box>button") ||
      document.querySelector(".goods-sku-row .goods-sku-box button");
    if (!e?.innerText.includes("添加规格类型")) {
      throw new Error("未找到「添加规格类型」按钮");
    }
    e.click();
    await o.sleep(500);
  }
  async addAndFillDynamicSpecType(e, t) {
    const n = t.name;
    const r = this.getSpecListValuesFromSpec(t);
    await this.clickAddSpecTypeButton();
    const i = document.querySelectorAll(
      "#stand_spec .goods-sku-box .property-container-v2, .goods-sku-box .property-container-v2",
    );
    const s = i[i.length - 1];
    if (!s) {
      throw new Error("添加规格类型后未找到新规格容器");
    }
    const a = s.querySelector('[data-testid="beast-core-select-header"]');
    if (a) {
      a.click();
      await o.sleep(300);
      const e = this.resolveAddableSpecDropdownTargets(n);
      const t = await this.selectPortalDropdownOption(e);
      await o.sleep(400);
      const i = s.querySelector(".custom-package") || s;
      await this.fillSpecContainerByDomType(i, r, {
        domType: "text-input",
      });
      return {
        pageName: t,
        sourceSpecName: n,
        container: s,
        domType: "addable-select",
        hasUnitSelect: false,
        fixedUnit: null,
      };
    }
    await this.fillSpecContainerByDomType(s, r);
    return {
      pageName: n,
      sourceSpecName: n,
      container: s,
      domType: this.detectSpecContainerDomType(s),
      hasUnitSelect: false,
      fixedUnit: null,
    };
  }
  async fillFixedAndAddableSku(e) {
    document.querySelector("#goods-spec-sku")?.scrollIntoView();
    const t = e.specList || [];
    if (!t.length) {
      this.abortSkuSpecTypeMismatch();
    }
    const n = document.querySelectorAll(
      "#stand_spec .goods-sku-box .property-container-v2.package, .goods-sku-box .property-container-v2.package",
    );
    if (n.length === 0) {
      this.abortSkuSpecTypeMismatch();
    }
    const r = this.collectPageSpecPlan(n);
    const { matches: i, remaining: s } = this.matchContainersToSpecList(
      r.map((e) => e.container),
      t,
    );
    const a = i.filter((e) => !e.matched);
    if (a.length > 0) {
      const e = a.map((e) => e.pageName).join("、");
      this.abortSkuSpecTypeMismatch(
        `${_.SKU_SPEC_MISMATCH_MSG}（页面固定规格未匹配：${e}）`,
      );
    }
    const l = [];
    for (const o of i) {
      const e = r.find((e) => e.container === o.container) || {};
      const t = {
        domType: o.domType,
        hasUnitSelect: e.hasUnitSelect || o.hasUnitSelect,
        fixedUnit: e.fixedUnit || o.fixedUnit,
        preferUnit: e.hasUnitSelect ? "cm" : null,
      };
      await this.fillSpecContainerByDomType(o.container, o.values, t);
      l.push({
        pageName: o.pageName,
        sourceSpecName: o.sourceSpecName,
        hasUnitSelect: !!t.hasUnitSelect,
        fixedUnit: t.fixedUnit,
      });
    }
    for (const o of s) {
      const t = await this.addAndFillDynamicSpecType(e, o);
      l.push({
        pageName: t.pageName,
        sourceSpecName: t.sourceSpecName,
        hasUnitSelect: false,
        fixedUnit: null,
      });
    }
    await o.sleep(500);
    await this.handleBookIsbn(e);
    if ((e.sku_sort || []).length > 2) {
      this.reorderSkuDataByPageOrder(e, l);
    }
    const { price_detail: c } = await this.buildPriceDetail(e, e.sku_sort);
    const u = e.upload_img_list || {};
    await this.fillPriceTable(e, c, u);
  }
  resolveTwoDimAttrListsForPddContainers(e, t, n, r) {
    const i = n || [];
    const s = r || [];
    const a = [i, s];
    if (!e || e.length < 2 || !t || t.length < 2) {
      return [i, s];
    }
    const o = (e) => {
      if (!e) {
        return null;
      }
      const t = String(e).trim();
      if (/颜色|色号|颜色分类/.test(t)) {
        return "color";
      } else if (/尺码|鞋码|尺寸|大小/.test(t)) {
        return "size";
      } else {
        return null;
      }
    };
    const l = (e) => {
      if (!e) {
        return null;
      }
      const t = String(e);
      if (t.includes("颜色") || t.includes("色号")) {
        return "color";
      } else if (/尺码|鞋码|尺寸|大小/.test(t)) {
        return "size";
      } else {
        return null;
      }
    };
    const c = (e) => {
      const t = e.querySelector(".property-name-title");
      if (t?.innerText) {
        return t.innerText.trim();
      }
      const n = e.querySelector(
        'input[data-testid="beast-core-select-htmlInput"]',
      );
      if (n?.value) {
        return String(n.value).trim();
      } else {
        return "";
      }
    };
    const u = [[], []];
    for (let d = 0; d < 2; d++) {
      const n = o(c(e[d]));
      let r = -1;
      if (n) {
        for (let e = 0; e < 2; e++) {
          if (l(t[e]) === n) {
            r = e;
            break;
          }
        }
      }
      if (r < 0) {
        return [i, s];
      }
      u[d] = a[r];
    }
    return u;
  }
  matchSpecsToExisting(e, t) {
    const n = [];
    for (let r = 0; r < e.length; r++) {
      const i = e[r];
      let s = null;
      let a = 0;
      for (const e of t) {
        const t = this.matchSpecType(i, e.name);
        if (t.matched && t.score > a) {
          s = e;
          a = t.score;
        }
      }
      if (s) {
        n.push({
          sourceSpec: i,
          targetSpec: s.name,
          container: s.container,
          matched: true,
          score: a,
          index: r,
        });
      } else {
        n.push({
          sourceSpec: i,
          targetSpec: null,
          container: null,
          matched: false,
          score: 0,
          index: r,
        });
      }
    }
    return n;
  }
  async fillMatchedSpecType(e, t) {
    const n = () => {
      const t = this.filterValidTextInputs(
        e.querySelectorAll('input[data-testid="beast-core-input-htmlInput"]'),
      );
      if (t.length > 0) {
        return t[t.length - 1];
      } else {
        return null;
      }
    };
    for (const i of t) {
      const e = n();
      if (!e) {
        break;
      }
      await this.fillSkuInput(e, i);
      await o.sleep(300);
    }
    const r = n();
    if (r) {
      r.focus();
    }
  }
  async fillWithExistingSpecTypes(e, t) {
    const n = Array.from(t || []);
    if (n.length === 0) {
      return false;
    }
    const r = e.specList || [];
    const i = r.length > 0;
    if (i) {
      const { matches: t, remaining: i } = this.matchContainersToSpecList(n, r);
      if (i.length > 0 || !t.every((e) => e.matched));
      else if (t.length === r.length) {
        const n = [];
        for (const e of t) {
          const t = this.collectPageSpecPlan([e.container])[0] || {};
          const r = {
            domType: e.domType || t.domType,
            hasUnitSelect: t.hasUnitSelect,
            fixedUnit: t.fixedUnit,
            preferUnit: t.hasUnitSelect ? "cm" : null,
          };
          if (r.domType !== "text-input" || t.hasUnitSelect) {
            await this.fillSpecContainerByDomType(e.container, e.values, r);
          } else {
            await this.fillMatchedSpecType(e.container, e.values);
          }
          n.push({
            pageName: e.pageName,
            sourceSpecName: e.sourceSpecName,
            hasUnitSelect: !!t.hasUnitSelect,
            fixedUnit: t.fixedUnit,
          });
        }
        await this.handleBookIsbn(e);
        if ((e.sku_sort || []).length > 2) {
          this.reorderSkuDataByPageOrder(e, n);
        }
        const { price_detail: r } = await this.buildPriceDetail(e, e.sku_sort);
        const i = e.upload_img_list || {};
        await this.fillPriceTable(e, r, i);
        return true;
      }
    }
    const s = this.extractExistingSpecTypes(t);
    if (s.length === 0) {
      return false;
    }
    const a = this.matchSpecsToExisting(e.sku_sort, s);
    const o = a.some((e) => e.matched);
    if (!o) {
      return false;
    }
    const {
      price_detail: l,
      attr1_list: c,
      attr2_list: u,
    } = await this.buildPriceDetail(e, e.sku_sort);
    const d = e.upload_img_list || {};
    for (const p of a) {
      if (!p.matched) {
        continue;
      }
      let t;
      if (p.index === 0) {
        t = c;
      } else if (p.index === 1) {
        t = u;
      } else {
        if (!i) {
          continue;
        }
        {
          t = this.getSpecListValues(e, p.sourceSpec);
          const n = this.detectSpecContainerDomType(p.container);
          if (n !== "text-input") {
            await this.fillSpecContainerByDomType(p.container, t, {
              domType: n,
              preferUnit: n === "custom-input" ? "cm" : null,
            });
            continue;
          }
        }
      }
      await this.fillMatchedSpecType(p.container, t);
    }
    await this.handleBookIsbn(e);
    await this.fillPriceTable(e, l, d);
    return true;
  }
  async fillGeneralSku(e) {
    document.querySelector("#goods-spec-sku")?.scrollIntoView();
    const t = e.sku_sort;
    if (t.length === 0) {
      await this.fillNoSkuPrice(e.sku_price.default?.price || e.price, e);
      return;
    }
    let n = document.querySelectorAll(
      "#stand_spec .goods-sku-box .property-container-v2",
    );
    if (n.length === 0) {
      n = document.querySelectorAll(".goods-sku-box .property-container-v2");
      if (n.length === 0) {
        n = document.querySelectorAll(".goods-sku-box .goods-spec-row");
      }
    }
    if (n.length > 0) {
      const t = await this.fillWithExistingSpecTypes(e, n);
      if (t) {
        return;
      }
      {
        const t = document.querySelector(".goods-sku-box>button");
        if (
          t &&
          t.innerText.includes("添加规格类型") &&
          this.isPlainAddSpecTypeButton(t)
        ) {
          await this.fillSkuWithAddType(e, this.getPageSpecCapacity(0));
          return;
        }
      }
    }
    for (let p = 0; p < t.length; p++) {
      const n = document.querySelector(".goods-sku-box.goods-spec>button");
      if (n && !n.disabled) {
        n.click();
        await o.sleep(300);
      }
      const r = document.querySelectorAll(
        ".goods-sku-box.goods-spec .goods-spec-row",
      );
      const i = r[p]?.querySelector("input");
      if (i) {
        i.click();
        await o.sleep(100);
        const n = document.querySelector('ul[class^="ST_dropdownPanel_"]');
        if (n) {
          const r = n.querySelectorAll("li");
          let i = false;
          let s = null;
          let a = "";
          for (const e of r) {
            const n = e.innerText.split("\n")[0];
            if (n === t[p] || n.includes(t[p]) || t[p].includes(n)) {
              s = e;
              a = "exact";
              i = true;
              break;
            }
          }
          if (!i && r.length > 0) {
            const e = Array.from(r).map((e) => e.innerText.split("\n")[0]);
            const n = o.findSimilarStrIndex(e, t[p]);
            if (n !== null && n >= 0 && n < r.length) {
              s = r[n];
              a = "fuzzy";
              i = true;
            }
          }
          if (!i && r.length > 0) {
            s = r[0];
            a = "default";
            e.force_check = true;
          }
          if (s) {
            s.click();
          } else {
            e.force_check = true;
          }
        }
      }
    }
    if (e.sku_img && Object.keys(e.sku_img).length > 0) {
      const e = document.querySelectorAll(".goods-sku-box .goods-spec-check");
      if (e && e.length > 0) {
        const t = document.querySelectorAll(
          ".goods-sku-box .goods-spec-check .CBX_active_5-178-0",
        );
        if (!t || t.length == 0) {
          const t = e[0];
          if (t) {
            const e = t.querySelector("label");
            if (e) {
              e.click();
              await o.sleep(200);
            }
          }
        }
      }
    }
    const {
      price_detail: r,
      attr1_list: i,
      attr2_list: s,
    } = await this.buildPriceDetail(e, t);
    const a = e.upload_img_list || {};
    await o.sleep(500);
    n = document.querySelectorAll(
      "#stand_spec .goods-sku-box .property-container-v2",
    );
    if (n.length === 0) {
      n = document.querySelectorAll(".goods-sku-box .property-container-v2");
      if (n.length === 0) {
        n = document.querySelectorAll(".goods-sku-box .goods-spec-row");
      }
    }
    const l =
      t.length === 2
        ? this.resolveTwoDimAttrListsForPddContainers(n, t, i, s)
        : [i, s];
    const c = l[0];
    const u = l[1];
    const d = n[0];
    if (d && c.length > 0) {
      for (const t of c) {
        let e = this.filterValidTextInputs(
          d.querySelectorAll('div[class^="Grid_row_"] input'),
        );
        if (e.length === 0) {
          e = this.filterValidTextInputs(
            d.querySelectorAll(".custom-input-container input"),
          );
        }
        const n = e[e.length - 1];
        if (n) {
          await this.fillSkuInput(n, t);
        }
      }
      const e = this.filterValidTextInputs(
        d.querySelectorAll('div[class^="Grid_row_"] input'),
      );
      if (e.length > 0) {
        e[e.length - 1].focus();
      }
    }
    if (t.length === 2) {
      const e = n[1];
      if (e && u.length > 0) {
        for (const n of u) {
          let t = this.filterValidTextInputs(
            e.querySelectorAll('div[class^="Grid_row_"] input'),
          );
          if (t.length === 0) {
            t = this.filterValidTextInputs(
              e.querySelectorAll(".custom-input-container input"),
            );
          }
          const r = t[t.length - 1];
          if (r) {
            await this.fillSkuInput(r, n);
          }
        }
        const t = this.filterValidTextInputs(
          e.querySelectorAll('div[class^="Grid_row_"] input'),
        );
        if (t.length > 0) {
          t[t.length - 1].focus();
        }
      }
    }
    await this.handleBookIsbn(e);
    await this.fillPriceTable(e, r, a);
  }
  async handleBookIsbn(e) {
    const t = document.querySelector(".sort-name")?.innerText || "";
    if (!o.Data_str_match_isok(t, "书籍/杂志/报纸")) {
      return;
    }
    if (!e.base_attr?.ISBN编号) {
      return;
    }
    const n = document.querySelector(".sku-list .sku-edit-btn a");
    if (!n) {
      return;
    }
    n.click();
    await o.waitElement('div[class^="MDL_innerWrapper"]');
    const r = document.querySelector('input[label="ISBN编号"]');
    if (r) {
      await this.fillSkuInput(r, e.base_attr.ISBN编号);
    }
    await o.sleep(300);
    const i = document.querySelector(
      'div[class^="MDL_innerWrapper"] div[class^="MDL_bottom"] button',
    );
    if (i) {
      i.click();
      await o.waitElementGone('div[class^="MDL_innerWrapper"]');
    }
  }
  async fillSkuWithAddType(e, t) {
    const n = document.querySelectorAll(
      ".goods-sku-box .property-container-v2, .goods-sku-box .goods-spec-row",
    );
    t = t ?? this.getPageSpecCapacity(0);
    await this.reduceSkuDimensionsIfNeeded(e, n, {
      targetTotalCount: t,
    });
    const r = e.sku_sort;
    const i = r.length;
    for (let s = 0; s < i; s++) {
      await this.addSingleSpecType(e, s);
    }
    await this.enableSpecImageIfNeeded(e);
    await this.fillSpecValuesAndPrices(e);
  }
  async addSingleSpecType(e, t) {
    const n = e.sku_sort[t];
    const r = document.querySelector(".goods-sku-box>button");
    if (!r || !r.innerText.includes("添加规格类型") || r.disabled) {
      throw new Error('未找到"添加规格类型"按钮');
    }
    r.click();
    await o.sleep(500);
    const i = document.querySelectorAll(
      ".goods-sku-box .property-container-v2, .goods-sku-box .goods-spec-row",
    );
    const s = i[i.length - 1];
    if (!s) {
      throw new Error(`未找到第 ${t + 1} 个规格容器`);
    }
    const a = s.querySelector('[data-testid="beast-core-select"]');
    if (!a) {
      throw new Error(`未找到第 ${t + 1} 个规格类型选择器`);
    }
    const l = a.querySelector('[data-testid="beast-core-select-header"]');
    if (!l) {
      throw new Error(`未找到第 ${t + 1} 个规格类型选择器头部`);
    }
    l.click();
    await o.sleep(300);
    await this.selectMatchingSpecType(n, e);
    await o.sleep(300);
  }
  async selectMatchingSpecType(e, t) {
    const n = document.querySelector('ul[class^="ST_dropdownPanel_"]');
    if (!n) {
      throw new Error("未找到规格类型下拉菜单");
    }
    const r = n.querySelectorAll("li");
    if (r.length === 0) {
      throw new Error("规格类型下拉菜单为空");
    }
    let i = null;
    let s = "";
    for (const a of r) {
      const t = a.innerText.split("\n")[0].trim();
      if (t === e) {
        i = a;
        s = "exact";
        break;
      }
    }
    if (!i) {
      for (const a of r) {
        const t = a.innerText.split("\n")[0].trim();
        if (t.includes(e) || e.includes(t)) {
          i = a;
          s = "contains";
          break;
        }
      }
    }
    if (!i) {
      const t = Array.from(r).map((e) => e.innerText.split("\n")[0].trim());
      const n = o.findSimilarStrIndex(t, e);
      if (n !== null && n >= 0) {
        i = r[n];
        s = "fuzzy";
      }
    }
    if (!i) {
      i = r[0];
      s = "default";
      r[0].innerText.split("\n")[0].trim();
      t.force_check = true;
    }
    if (i) {
      i.click();
      await o.sleep(200);
    }
  }
  async enableSpecImageIfNeeded(e) {
    if (!e.sku_img || Object.keys(e.sku_img).length === 0) {
      return;
    }
    const t = document.querySelectorAll(".goods-sku-box .goods-spec-check");
    if (!t || t.length === 0) {
      return;
    }
    const n = document.querySelector(
      ".goods-sku-box .goods-spec-check .CBX_active_5-178-0",
    );
    if (n) {
      return;
    }
    const r = t[0];
    const i = r.querySelector("label");
    if (i) {
      i.click();
      await o.sleep(300);
    }
  }
  async fillSpecValuesAndPrices(e) {
    const t = e.sku_sort;
    const {
      price_detail: n,
      attr1_list: r,
      attr2_list: i,
    } = await this.buildPriceDetail(e, t);
    await o.sleep(800);
    let s = document.querySelectorAll(
      ".goods-sku-box .property-container-v2.custom-standard",
    );
    if (s.length === 0) {
      s = document.querySelectorAll(
        ".goods-sku-box .property-container-v2, .goods-sku-box .goods-spec-row",
      );
    }
    const a =
      t.length === 2
        ? this.resolveTwoDimAttrListsForPddContainers(s, t, r, i)
        : [r, i];
    if (s.length > 0 && a[0].length > 0) {
      await this.fillSingleSpec(s[0], a[0], 1);
    }
    if (s.length > 1 && t.length === 2 && a[1].length > 0) {
      await this.fillSingleSpec(s[1], a[1], 2);
    }
    if (s.length > 2 && t.length > 2) {
      const t = this.extractSpecValues(e, 2);
      if (t.length > 0) {
        await this.fillSingleSpec(s[2], t, 3);
      }
    }
    if (s.length > 3 && t.length > 3) {
      const t = this.extractSpecValues(e, 3);
      if (t.length > 0) {
        await this.fillSingleSpec(s[3], t, 4);
      }
    }
    await this.handleBookIsbn(e);
    await new Promise((e) => {
      const t = Date.now();
      const n = () => {
        const r = document.querySelectorAll(
          '.sku-table tbody tr, .goods-sku-price-table tr, [class*="skuTable"] tr, [class*="sku-price"] tr',
        );
        if (r.length > 0) {
          e(true);
        } else if (Date.now() - t > 8000) {
          e(false);
        } else {
          setTimeout(n, 300);
        }
      };
      n();
    });
    const l = e.upload_img_list || {};
    await this.fillPriceTable(e, n, l);
  }
  async fillSingleSpec(e, t, n) {
    const r = () => {
      let t = this.filterValidTextInputs(
        e.querySelectorAll('div[class^="Grid_row_"] input'),
      );
      if (t.length === 0) {
        t = this.filterValidTextInputs(
          e.querySelectorAll(".custom-input-container input"),
        );
      }
      return t;
    };
    for (let i = 0; i < t.length; i++) {
      const e = t[i];
      if (i > 0) {
        await new Promise((e) => {
          const t = Date.now();
          const n = 10000;
          const s = () => {
            const a = r();
            if (a.length > i) {
              e(true);
            } else if (Date.now() - t > n) {
              e(false);
            } else {
              setTimeout(s, 100);
            }
          };
          s();
        });
      }
      const n = r();
      const s = n[n.length - 1] || null;
      if (s) {
        await this.fillSkuInput(s, e);
      }
    }
    await o.sleep(100);
    if (document.activeElement && document.activeElement.tagName === "INPUT") {
      document.activeElement.blur();
    }
    await o.sleep(200);
  }
  extractSpecValues(e, t) {
    const n = e.sku_sort[t];
    const r = e.specList.find((e) => e.name === n);
    if (r) {
      return r.values.map((e) => e.name);
    } else {
      return [];
    }
  }
  async fillComplexSku(e) {
    if (e.sku_sort.length > 2) {
      const t = document.querySelectorAll(
        ".goods-sku-box .property-container-v2, .goods-sku-box .goods-spec-row",
      );
      await this.reduceSkuDimensionsIfNeeded(e, t, {
        targetTotalCount: 2,
      });
    }
    await this.fillGeneralSku(e);
  }
  async transformRequestBody(e, t) {
    if (t) {
      (t.gallery || []).filter((e) => e?.type === 1).length;
      (t.gallery || []).filter((e) => e?.type === 2).length;
    } else {
    }
    this.fillImageData(e, t);
    this.fillSkuPriceData(e, t);
    this.fillShippingConfig(e, t);
    localStorage.setItem("kdds_pdd_requestBody", JSON.stringify(e));
    return e;
  }
  fillImageData(e, t) {
    if (t) {
      if (t.gallery && t.gallery.length > 0) {
        (e.gallery || []).filter((e) => e?.type === 1).length;
        (e.gallery || []).filter((e) => e?.type === 2).length;
        (t.gallery || []).filter((e) => e?.type === 1).length;
        (t.gallery || []).filter((e) => e?.type === 2).length;
        e.gallery = t.gallery;
      }
      if (t.floor_list && t.floor_list.length > 0) {
        e.decorationDetail = t.floor_list;
      }
      if (t.preview_url) {
        e.decorationPreview = t.preview_url;
      }
      if (t.video_upload && t?.video_upload?.check_comment === "通过") {
        let n = [];
        n.push(t.video_upload);
        let r = e.gallery;
        let i = {
          file_id: t.video_upload.id,
          height: t.video_upload?.extra_info.height,
          type: 6,
          url: t.video_upload?.extra_info?.video_cover_url,
          video_url: t.video_upload.url,
          width: t.video_upload?.extra_info.width,
        };
        r.push(i);
        e.gallery = r;
        e.carousel_video = n;
      }
    }
  }
  fillSkuPriceData(e, t) {
    const n = e.skus;
    const r = t.price_detail;
    const i = t.upload_img_list || t.img_all_list || {};
    const s = t.sku_sort || [];
    const a = t.movingConfig || {};
    const o = {
      pdd_single_buy_rule_type:
        a.pdd_single_buy_rule_type ?? t.pdd_single_buy_rule_type,
      pdd_single_buy_percent:
        a.pdd_single_buy_percent ?? t.pdd_single_buy_percent,
      pdd_single_buy_fixed_yuan:
        a.pdd_single_buy_fixed_yuan ?? t.pdd_single_buy_fixed_yuan,
    };
    const l = t.sku_price || {};
    const c = t.sku_key || {};
    const u = s.length > 2;
    const d =
      !u && Object.keys(c).length > 0
        ? this.buildStablePriceDetailForFill(t)
        : null;
    let p = null;
    if (!u) {
      if (d && !this.isEmptyPriceDetailTable(d)) {
        p = d;
      } else if (r && !this.isEmptyPriceDetailTable(r)) {
        p = r;
      }
    }
    const h = parseInt(a.inventory || t.inventory || 999);
    if (!n) {
      return;
    }
    let f = "";
    if (a.productCode_radio === "2") {
      f = t.goods_id || t.productId || "";
    } else if (a.productCode_radio === "3") {
      f = (t.base_attr && t.base_attr.货号) || "";
    } else if (a.productCode_radio === "4") {
      f = String(t.goods_url || t.productUrl || "").trim();
    }
    e.out_goods_sn = f;
    if (s.length === 0) {
      this.fillNoSpecSkuPriceDataInRequest(e, t, n, o);
      return;
    }
    if (u && Object.keys(l).length === 0) {
      return;
    }
    const m = !u && Object.keys(l).length > 0 && Object.keys(c).length > 0;
    if (!u && !p && !m) {
      return;
    }
    const g = n.filter((e) => e.spec && e.spec.length > 0);
    const y =
      g.length > 0 &&
      g.every((e) =>
        this.specTextsLookLikeRowCodePlaceholders(
          this.collectSpecTextsFromPddSku(e),
        ),
      );
    const _ = !u && m ? this.getOrderedSkuKeyIdsWithPrice(t) : [];
    const w = !u && m && y && _.length > 0 && _.length === g.length;
    let b = 0;
    const v = {
      perSpec1: new Map(),
    };
    let k = 0;
    for (const S of n) {
      if (!S.spec || S.spec.length === 0) {
        continue;
      }
      const e = this.collectSpecTextsFromPddSku(S);
      const n = e[0] || "";
      const r = e[1] || "";
      const a = e;
      const d = this.cleanSpecName(n);
      const f = this.cleanSpecName(r);
      let g = null;
      let y = null;
      if (u) {
        const e = this.findPriceDataForMultiDimensionalSku(l, c, a, s);
        if (e) {
          g = e.priceData;
          y = e.matchedKey;
        }
      } else if (w) {
        const e = _[b++];
        g = this.normalizeSkuPriceRecord(l[e]);
      } else {
        const i = Object.keys(c)[0];
        const o = i ? c[i] : null;
        const l = Array.isArray(o) && o.length >= 2;
        const u = e.filter(Boolean).length === 1 && l;
        if (u && e[0]) {
          g = this.findTwoDimPriceByCombinedSingleSpec(t, e[0]);
        }
        if (!g && u && e[0]) {
          g = this.findTwoDimPriceByFirstDimOrdinal(t, e[0], v);
        }
        g ||= this.findPriceDataForSkuFuzzy(p || {}, n, r, d, f, s);
        if (!g && m && a.filter(Boolean).length >= 2 && l) {
          g = this.findTwoDimPriceFromSkuMatrixUnordered(t, a);
        }
      }
      let x = null;
      let C = "";
      if (u) {
        C = this.resolveColorSpecValueForSkuImage(t, e, s);
        const a = [];
        if (C) {
          a.push(C);
          const e = this.cleanSpecName(C);
          if (e && e !== C) {
            a.push(e);
          }
        }
        x = this.findSkuImageInfoFuzzy(t, i, n, r, d, f, a);
        if (!x && y) {
          x = this.findSkuImageInfoBySkuListKey(t, i, y);
        }
      } else {
        x = this.findSkuImageInfoFuzzy(t, i, n, r, d, f);
      }
      if (g) {
        const e = this.extractPrice(g);
        const [t, n] = this.priceToFenAndYuan(e);
        const r = this.computePddSingleBuyYuan(e, o);
        const [i, s] = this.priceToFenAndYuan(r);
        S.multi_price = t;
        S.multi_price_in_yuan = n;
        S.price = i;
        S.price_in_yuan = s;
        let l = this.extractStock(g, h);
        delete S.quantity;
        S.quantity_delta = l;
        k = Math.max(k, e);
        a.join("/");
      } else {
        S.is_onsale = 0;
        delete S.quantity;
        S.quantity_delta = 0;
        S.multi_price = 0;
        S.multi_price_in_yuan = "0";
        S.price = 0;
        S.price_in_yuan = "0";
        a.join("/");
      }
      if (x) {
        const e = x.url || x.transcode_url;
        const t = x.id || x.file_id;
        if (e) {
          S.thumb_url = e;
          if (t) {
            S.thumb_url_file_id = t;
          }
          if (u) {
            if (!C) {
              a.join("/");
            }
          }
        }
      }
    }
    if (k > 0) {
      const [t, n] = this.priceToFenAndYuan(k + 2);
      e.market_price = t;
      e.market_price_in_yuan = n;
    }
  }
  cleanSpecName(e) {
    if (e) {
      return this.cleanSkuMatchKey(e);
    } else {
      return "";
    }
  }
  findPriceDataForMultiDimensionalSku(e, t, n, r) {
    const i = n.map((e) => this.cleanSpecName(e));
    for (const [s, a] of Object.entries(t)) {
      if (a.length !== n.length) {
        continue;
      }
      let t = true;
      for (let e = 0; e < a.length; e++) {
        const r = a[e];
        const s = this.cleanSpecName(r);
        const o = n[e];
        const l = i[e];
        const c =
          r === o ||
          s === o ||
          r === l ||
          s === l ||
          this.fuzzyMatch(r, o) ||
          this.fuzzyMatch(s, l);
        if (!c) {
          t = false;
          break;
        }
      }
      if (t) {
        const t = e[s];
        return {
          priceData: t,
          matchedKey: s,
        };
      }
    }
    return null;
  }
  isColorLikeSpecTypeName(e) {
    return !!e && /颜色|色号|分类|款式|花色/.test(String(e));
  }
  resolveColorSpecIndex(e) {
    if (!Array.isArray(e)) {
      return -1;
    }
    for (let t = 0; t < e.length; t++) {
      if (this.isColorLikeSpecTypeName(e[t])) {
        return t;
      }
    }
    return -1;
  }
  resolveColorSpecValueForSkuImage(e, t, n) {
    const r = (t || []).map((e) => String(e || "").trim()).filter(Boolean);
    if (!r.length) {
      return "";
    }
    const i = this.resolveColorSpecIndex(n);
    if (i >= 0 && i < r.length && r[i]) {
      return r[i];
    }
    const s = e.sku_img || {};
    for (const o of r) {
      if (s[o]) {
        return o;
      }
      const e = this.cleanSpecName(o);
      for (const t of Object.keys(s)) {
        if (t === o || this.cleanSpecName(t) === e || this.fuzzyMatch(t, o)) {
          return t;
        }
      }
    }
    const a = e.skuList || [];
    for (const o of r) {
      for (const e of a) {
        const t = e.specMapping || {};
        for (const [e, n] of Object.entries(t)) {
          if (!this.isColorLikeSpecTypeName(e)) {
            continue;
          }
          const t = String(n || "").trim();
          if (t && (t === o || this.fuzzyMatch(t, o))) {
            return t;
          }
        }
      }
    }
    return "";
  }
  findSkuImageInfoBySkuListKey(e, t, n) {
    if (!n || !t) {
      return null;
    }
    const r = e.skuList || [];
    const i = r.find((e) => e.keyPath === n || String(e.skuId) === String(n));
    if (!i?.image) {
      return null;
    }
    const s = t[i.image];
    if (s) {
      if (typeof s === "object") {
        return s;
      } else {
        return {
          url: s,
        };
      }
    } else {
      return null;
    }
  }
  fuzzyMatch(e, t) {
    return !!e && !!t && (e.includes(t) || t.includes(e));
  }
  findPriceDataForSkuFuzzy(e, t, n, r, i, s) {
    if (s.length <= 1 || !n) {
      let n = e[t];
      if (this.isSkuPriceLeaf(n)) {
        return n;
      }
      const i = this.pickSingleNestedPriceLeaf(n);
      if (i) {
        return i;
      }
      n = e[r];
      if (this.isSkuPriceLeaf(n)) {
        return n;
      }
      const s = this.pickSingleNestedPriceLeaf(n);
      return s || this.fuzzyMatchPriceDetailLeafOnly(e, t, r);
    }
    if (e[t] && typeof e[t] === "object") {
      if (e[t][n]) {
        return e[t][n];
      }
      if (e[t][i]) {
        return e[t][i];
      }
    }
    if (e[r] && typeof e[r] === "object") {
      if (e[r][n]) {
        return e[r][n];
      }
      if (e[r][i]) {
        return e[r][i];
      }
    }
    if (e[n] && typeof e[n] === "object") {
      if (e[n][t]) {
        return e[n][t];
      }
      if (e[n][r]) {
        return e[n][r];
      }
    }
    if (e[i] && typeof e[i] === "object") {
      if (e[i][t]) {
        return e[i][t];
      }
      if (e[i][r]) {
        return e[i][r];
      }
    }
    const a = this.fuzzyMatchKey(Object.keys(e), t, r);
    if (a && e[a] && typeof e[a] === "object") {
      const t = this.fuzzyMatchKey(Object.keys(e[a]), n, i);
      if (t) {
        return e[a][t];
      }
    }
    return null;
  }
  fuzzyMatchPriceDetail(e, t, n) {
    for (const r of Object.keys(e)) {
      const i = this.cleanSpecName(r);
      if (i === n || i === t) {
        return e[r];
      }
      if (r.includes(t) || t.includes(r) || i.includes(n) || n.includes(i)) {
        return e[r];
      }
    }
    return null;
  }
  fuzzyMatchKey(e, t, n) {
    if (e.includes(t)) {
      return t;
    }
    if (e.includes(n)) {
      return n;
    }
    for (const r of e) {
      const e = this.cleanSpecName(r);
      if (e === n || e === t) {
        return r;
      }
    }
    for (const r of e) {
      const e = this.cleanSpecName(r);
      if (r.includes(t) || t.includes(r) || e.includes(n) || n.includes(e)) {
        return r;
      }
    }
    return null;
  }
  findSkuImageInfoFuzzy(e, t, n, r, i, s, a = []) {
    const o = e.sku_img || {};
    const l = [];
    const c = new Set();
    const u = (e) => {
      const t = e == null ? "" : String(e).trim();
      if (t && !c.has(t)) {
        c.add(t);
        l.push(t);
      }
    };
    const d = Array.isArray(a) ? a : [a];
    for (const p of d) {
      u(p);
    }
    u(n);
    u(i);
    u(r);
    u(s);
    for (const p of l) {
      const e = o[p];
      if (e) {
        const n = t[e];
        if (n) {
          if (typeof n === "object") {
            return n;
          } else {
            return {
              url: n,
            };
          }
        }
      }
    }
    for (const p of l) {
      if (t[p]) {
        const e = t[p];
        if (typeof e === "object") {
          return e;
        } else {
          return {
            url: e,
          };
        }
      }
    }
    for (const [p, h] of Object.entries(o)) {
      const e = this.cleanSpecName(p);
      for (const n of l) {
        if (p.includes(n) || n.includes(p) || e.includes(n) || n.includes(e)) {
          const e = t[h];
          if (e) {
            if (typeof e === "object") {
              return e;
            } else {
              return {
                url: e,
              };
            }
          }
        }
      }
    }
    return null;
  }
  fillShippingConfig(e, t) {
    const n = t.movingConfig || {};
    if (n.template) {
      e.cost_template_id = n.template;
      e.is_default_template_id = 1;
    }
    if (n.selectTime) {
      const t = n.selectTime;
      let r = 86400;
      if (t === "today" || t === "1" || t === "24h" || t === "2") {
        r = 86400;
      } else if (t === "48h" || t === "3") {
        r = 172800;
      }
      e.shipment_limit_second = r;
    }
    let r = t?.sku_multi_discount || n?.sku_multi_discount;
    let i = typeof r !== "number" || isNaN(r) ? 9.9 : r;
    if (i < 5 || i > 9.9) {
      i = 9.9;
    }
    e.two_pieces_discount = Math.round(i * 10);
  }
  extractPrice(e) {
    if (typeof e === "object" && e.price !== undefined) {
      return parseFloat(e.price);
    } else if (typeof e === "number") {
      return e;
    } else if (typeof e === "string") {
      return parseFloat(e);
    } else {
      return 0;
    }
  }
  extractStock(e, t) {
    if (typeof e === "object" && e) {
      if (e.stock !== undefined && e.stock !== "") {
        return parseInt(String(e.stock), 10) || t;
      }
      if (e.quantity !== undefined && e.quantity !== "") {
        return parseInt(String(e.quantity), 10) || t;
      }
      if (e.inventory !== undefined && e.inventory !== "") {
        return parseInt(String(e.inventory), 10) || t;
      }
    }
    return t;
  }
  priceToFenAndYuan(e) {
    const t = Math.round(Number.parseFloat(e) * 100);
    let n;
    if (t < 10) {
      n = `0.0${t}`;
    } else {
      const e = `${t}`;
      const r = e.slice(0, -2) || "0";
      const i = e.slice(-2);
      n = `${Number.parseFloat(`${r}.${i}`)}`;
    }
    return [t, n];
  }
}
(0, r.A)(_, "_cachedDefaultForm", null);
(0, r.A)(_, "_loadingPromise", null);
(0, r.A)(_, "LOCALSTORAGE_KEYS", {
  DEV_PANEL_JSON: "kdds_pdd_move_dev_panel_json",
  DETAILDATA: "kdds_pinduoduo_detailData",
  FISSION_END: "kdds_pinduoduo_fission_end",
  CLOSE_LOAD: "kdds_pinduoduo_close_load",
  MOVE_DETAILS: "kdds_pinduoduo_move_details",
  DEBUG_DETAILS: "kdds_pinduoduo_debug_details",
  PROGRESS_DIALOG_STATE: "kdds_pinduoduo_progress_dialog_state",
  CLOSE_LOAD_IMG: "kdds_pinduoduo_close_load_img",
});
(0, r.A)(_, "specialCharactersArray", [
  "\\",
  ":",
  "*",
  "?",
  '"',
  "<",
  ">",
  "|",
  "[",
  "]",
  "｜",
  "、",
  "～",
  "~",
  "`",
  "·",
]);
(0, r.A)(_, "SPEC_TYPE_MAPPING", {
  颜色分类: ["色号", "颜色", "款式", "颜色分类"],
  分类: ["颜色", "颜色分类", "色号", "款式", "型号"],
  尺码: ["尺码", "规格", "大小", "尺寸"],
  鞋码: ["尺码", "鞋码", "尺寸", "大小"],
  净含量: ["净含量", "容量", "规格"],
  口味: ["口味", "味道", "风味"],
  套餐: ["套餐", "套餐类型", "组合"],
  材质: ["材质", "面料", "材料"],
  规格: ["规格", "型号", "尺寸"],
  包装: ["包装", "包装方式"],
});
(0, r.A)(_, "filledAttrNames", []);
(0, r.A)(
  _,
  "SKU_SPEC_MISMATCH_MSG",
  "当前规格类型与采集商品规格类型完全不一致，请你联系客服进行兼容或者重新选择新的类目。",
);
f(_);
var w = _;
if (
  typeof window !== "undefined" &&
  (window.location.href.includes("mms.pinduoduo.com") ||
    window.location.href.includes("yangkeduo.com") ||
    window.location.href.includes("pinduoduo.com"))
) {
  window.__PDD_PUBLISHER_INSTANCE ||= new _();
}

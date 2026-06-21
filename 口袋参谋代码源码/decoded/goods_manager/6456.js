require.d(exports, {
  A: function () {
    return _;
  },
});
var r = require("./2473.js");
require("./4114.js");
require("./6573.js");
require("./8100.js");
require("./7936.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
require("./7467.js");
require("./4732.js");
require("./9577.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var i = require("./6169.js");
var s = require("./5250.js");
require("./2655.js");
var a = require("./8182.js");
require("./491.js");
var o = require("./7700.js");
var l = require("./2224.js");
var c = require("./9820.js");
require("./2543.js");
function u() {
  const e = document.querySelector(".sell-sku-inner-table-new");
  if (!e) {
    return null;
  }
  const t = Object.keys(e).find(
    (e) =>
      e.startsWith("__reactFiber") || e.startsWith("__reactInternalInstance"),
  );
  if (t) {
    return {
      table: e,
      rootFiber: e[t],
    };
  } else {
    return null;
  }
}
function d(e) {
  let t = e;
  let n = null;
  let r = -1;
  let i = 0;
  const s = 60;
  while (t && i < s) {
    const e = t.memoizedProps;
    if (e && Array.isArray(e.dataSource) && e.dataSource.length > 0) {
      let i = e.dataSource.length;
      if (e.name === "sku") {
        i += 1000000;
      }
      if (e.primaryKey === "skuId") {
        i += 500000;
      }
      if (i > r) {
        r = i;
        n = t;
      }
    }
    t = t.return;
    i++;
  }
  if (n && n.memoizedProps) {
    return {
      fiber: n,
      props: n.memoizedProps,
    };
  } else {
    return null;
  }
}
function p(e, t) {
  if (e && t && typeof t === "object") {
    Object.keys(t).forEach((n) => {
      e[n] = t[n];
    });
  }
}
function h() {
  const e = u();
  if (!e) {
    return null;
  }
  let t = d(e.rootFiber);
  if (!t) {
    return null;
  }
  function n() {
    const e = u();
    if (!e) {
      return null;
    }
    const n = d(e.rootFiber);
    if (n) {
      t = n;
      return t.props;
    } else {
      return null;
    }
  }
  function r(e, t) {
    const r = n();
    if (!r) {
      return false;
    }
    const i = r.dataSource;
    if (e < 0 || e >= i.length) {
      return false;
    }
    const s = i[e];
    p(s, t);
    const a = r.value;
    if (Array.isArray(a) && a[e] && a[e] !== s) {
      p(a[e], t);
    }
    return true;
  }
  function i(e, t) {
    const i = n();
    if (!i) {
      return false;
    }
    const s = String(e);
    const a = i.dataSource.findIndex((e) => e && String(e.skuId) === s);
    return a !== -1 && r(a, t);
  }
  function s(e) {
    if (!e || e.size === 0) {
      return {
        touchedIds: new Set(),
      };
    }
    const t = n();
    if (!t || !Array.isArray(t.dataSource)) {
      return null;
    }
    const r = t.dataSource;
    const i = Array.isArray(t.value) ? t.value : null;
    const s = new Set();
    for (let n = 0; n < r.length; n++) {
      const t = r[n];
      if (!t || t.skuId == null) {
        continue;
      }
      const a = String(t.skuId);
      const o = e.get(a);
      if (o) {
        p(t, o);
        if (i && i[n] && i[n] !== t) {
          p(i[n], o);
        }
        s.add(a);
      }
    }
    return {
      touchedIds: s,
    };
  }
  function a(e, t) {
    const r = n();
    if (!r || !Array.isArray(r.dataSource)) {
      return null;
    }
    const i = r.dataSource;
    const s = Array.isArray(r.value) ? r.value : null;
    const a = new Map();
    if (Array.isArray(e)) {
      for (let n = 0; n < e.length; n++) {
        const t = e[n];
        if (t && t.skuId != null) {
          a.set(String(t.skuId), t);
        }
      }
    }
    const o = new Set();
    const l = new Set();
    const c = i.length;
    const u = Array.isArray(e) && e.length === c && c > 0;
    for (let n = 0; n < c; n++) {
      const r = i[n];
      if (!r) {
        continue;
      }
      const c = r.skuId != null ? String(r.skuId) : "";
      let d = null;
      if (u && n < e.length) {
        const t = e[n];
        const r = t && t.skuId != null ? String(t.skuId) : "";
        if (c && r && c !== r) {
          d = a.get(c) || null;
          if (!d) {
            continue;
          }
        } else {
          d = t;
        }
      } else {
        if (r.skuId == null) {
          continue;
        }
        d = e[n];
        if (!d || String(d.skuId) !== String(r.skuId)) {
          d = a.get(String(r.skuId));
        }
      }
      if (!d) {
        continue;
      }
      const h = t(d, n);
      if (h && typeof h === "object") {
        p(r, h);
        if (s && s[n] && s[n] !== r) {
          p(s[n], h);
        }
        l.add(n);
        if (r.skuId != null) {
          o.add(String(r.skuId));
        }
      }
    }
    return {
      touchedIds: o,
      touchedListIndices: l,
      rowCount: c,
      indexAligned: u,
    };
  }
  return {
    refresh: n,
    patchByIndex: r,
    patchBySkuId: i,
    batchPatchBySkuIdMap: s,
    batchPatchAllDataSourceRows: a,
    getProps: () => t.props,
    getDataSourceLength: () =>
      t.props && t.props.dataSource ? t.props.dataSource.length : 0,
  };
}
const f = 9;
const m = 20;
function g(e, t = {}) {
  let n = e || "";
  if (!n) {
    return "标题读取失败，请检查商品标题";
  }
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
  return n;
}
class y extends i.k {
  constructor() {
    super();
    (0, r.A)(this, "_tmallXlsxLoadPromise", null);
    this.platform = "tmall";
    this.platformName = "天猫";
    this.supportedDomains = [
      "upload.taobao.com",
      "sell.taobao.com",
      "sell.publish.tmall.com",
    ];
    this.publishUrls = [
      "https://sell.publish.tmall.com/tmall/ai/category.htm",
      "https://sell.publish.tmall.com/tmall/publish.htm",
      "https://sell.publish.tmall.com/tmall/success.htm",
    ];
    this.keyPositionArray = [];
  }
  async publish(e, t = {}) {}
  async runDebugTest(e = {}) {
    const t = window.location.href;
    new URLSearchParams(window.location.search);
    await y.loadDefaultForm();
    try {
      if (t.includes("sell.publish.tmall.com/tmall/ai/category.htm")) {
        const e = document.querySelector(
          "#root .sell-component-ai-category-bootstrap .sell-component-ai-category-bootstrap-block",
        );
        if (e) {
          const t = e.querySelector("button");
          if (t) {
            t.click();
            a.sleep();
          }
        }
        await this.handleCategoryPage();
      } else if (t.includes("/tmall/publish.htm")) {
        await this.fillForm();
      } else if (t.includes("sell.publish.tmall.com/tmall/success.htm")) {
        await this.handleSuccessPage();
      }
    } catch (n) {
      await this._reportBatchAckFromLocalStorage(
        "failed",
        `流程异常终止: ${n?.message || "未知错误"}`,
        "runtime_exception",
      );
      throw n;
    }
    return {
      platform: this.platform,
      pageType: "publish",
      message: "天猫发布器调试测试基础框架已就绪",
      options: e,
      timestamp: new Date().toISOString(),
    };
  }
  async loadProductData() {
    try {
      const e = "goods_manager_execute_productData_tmall";
      const t = await s.default.getCachedData(e);
      if (!t) {
        return null;
      }
      const n = t.cjProductId;
      const r = t.cjPt;
      const i = t.status;
      if (i === "complete") {
        return null;
      }
      const a = await this.getPublisherProductData(n, r);
      return a || null;
    } catch (e) {
      return null;
    }
  }
  async getPublisherProductData(e, t) {
    try {
      let n = await s.default.getProductByPlatformId(t, e);
      if (!n?.title && t === "taobao") {
        t = "tmall";
        n = await s.default.getProductByPlatformId(t, e);
      }
      return n;
    } catch (n) {
      return null;
    }
  }
  async updateExecuteStatus(e) {
    try {
      const t = "goods_manager_execute_productData_tmall";
      const n = await s.default.getCachedData(t);
      if (n) {
        n.status = e;
        n.timestamp = new Date().toISOString();
        await s.default.cacheData(t, n, 1440);
      }
    } catch (t) {}
  }
  async fillForm() {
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
        "天猫搬家",
        "初始化成功，开始处理数据...",
      );
      await this.progressPopup.show(false);
      if (t.custom == undefined) {
        t.custom = [];
      }
      let e;
      e = t.productId ? t.productId : Date.now();
      const { mergedConfig: n, moveConfigMeta: r } =
        await this.resolveMoveConfigForPlatform("tmall", {
          productData: t,
        });
      const i = this.normalizeTmallMoveConfig(n || {});
      const s = Array.isArray(t.mainMedia) ? t.mainMedia : [];
      const a = s
        .filter((e) => e.type === "image")
        .map((e) => e.url)
        .filter(Boolean);
      const o = s
        .filter((e) => e.type === "mobile_image")
        .map((e) => e.url)
        .filter(Boolean);
      const l = s.some((e) => e && e.type === "video");
      const c = parseInt(i.main_image_source_mode || 3, 10);
      const u = this._buildTmallSquareMainUrlsFromMainMediaTimeline(s, 5);
      if (c === 1) {
        t.main_img = a.slice(0, 5);
      } else {
        const e = l && a.length >= 3;
        t.main_img = e
          ? u.length > 0
            ? u
            : a.slice(0, 5)
          : o.length > 0
            ? o.slice(0, 5)
            : a.length > 0
              ? a.slice(0, 5)
              : u;
      }
      const d = o.slice(0, 5);
      t.main_img_mobile = this._normalizeMainImgMobileUrls(d, t.main_img, 5);
      t.detail_img =
        i.detail_image_upload === false ? [] : t.description?.images || [];
      if (i.shipping_method) {
        t.shippingMethod = i.shipping_method;
      }
      t.sku_radio = t.sku_sort && t.sku_sort.length > 1;
      t.pic_id = e;
      t.goods_id = t.productId;
      let p = this.convertToDetailData(t, i);
      await this.startFill(p);
    }
  }
  async startFill(e) {
    Date.now();
    if (!e.goods_id) {
      e.productId;
    }
    e.main_img;
    e.detail_img;
    if (e.sku_img) {
      Object.keys(e.sku_img).length;
    }
    try {
      await new Promise((e) => {
        if (
          document.readyState === "complete" ||
          document.readyState === "interactive"
        ) {
          e();
        } else {
          document.addEventListener("DOMContentLoaded", e);
        }
      });
      e.move_platform_cateName = document.querySelector(
        "#struct-category .path-name",
      )?.innerText;
      await this.handleImgUrl(e);
      await this.uploadAllImages(e);
      await a.sleep();
      await this.fillBasicInformation(e);
      await a.sleep();
      await this.fillFoodSecurity(e);
      await a.sleep();
      await this.fillDescription(e);
      await a.sleep();
      await this.fillSalesInformation(e);
      this.progressPopup.hideCenterDialog();
      const t = document.getElementById("kdds-progress-bar");
      if (t && t.classList.contains("collapsed")) {
        this.progressPopup.toggle();
      }
      this.addSuccessStep("搬家任务完成", "商品信息已填写完成，请仔细核对");
      this.submitMoveResult(
        this.progressPopup ? this.progressPopup.getState() : null,
        e,
        this.platform,
      );
      if (this.toBool(e.isBatch)) {
        await this.submitBatchPublish(e);
      } else {
        await this.updateExecuteStatus("complete");
      }
    } catch (t) {
      this.addErrorStep("搬家失败", t.message, true);
      this.submitErrorCollect(e, t, this.platform);
      await this._reportBatchAck(
        e,
        "failed",
        `信息填充出错: ${t?.message || "未知错误"}`,
        "fill_blank_exception",
      );
      await this.updateExecuteStatus("error");
      throw t;
    }
  }
  async submitBatchPublish(e) {
    const t = document.querySelector(
      '#struct-buttons button[_id="button-submit"]',
    );
    if (!t) {
      this.addErrorStep("提交商品信息", "未找到提交按钮，请手动检查", false);
      await this._reportBatchAck(
        e,
        "failed",
        "未找到提交按钮，请手动检查",
        "submit_button_missing",
      );
      return;
    }
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在提交商品信息...",
      true,
    );
    t.click();
    await this._waitAndReportSubmitResult(e);
  }
  async handleSuccessPage() {
    try {
      const e =
        localStorage.getItem(y.LOCALSTORAGE_KEYS.DETAILDATA) ||
        localStorage.getItem(y.LOCALSTORAGE_KEYS.DETAILDATA_LEGACY);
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
      await this.updateExecuteStatus("complete");
      [
        y.LOCALSTORAGE_KEYS.DETAILDATA,
        y.LOCALSTORAGE_KEYS.DETAILDATA_LEGACY,
        y.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE,
      ]
        .filter(Boolean)
        .forEach((e) => localStorage.removeItem(e));
      await a.sleep(1500);
      window.close();
    } catch (e) {}
  }
  async _reportBatchAck(e, t, n, r = "") {
    if (e && this.toBool(e.isBatch)) {
      try {
        await c.A.report({
          taskId: e.batchTaskId || "",
          productRowId: e.productRowId || 0,
          targetPlatform: e.targetPlatform || "tmall",
          status: t,
          message: n,
          closeReason: r,
        });
      } catch (i) {}
    }
  }
  async _reportBatchAckFromLocalStorage(e, t, n = "") {
    try {
      const r =
        localStorage.getItem(y.LOCALSTORAGE_KEYS.DETAILDATA) ||
        localStorage.getItem(y.LOCALSTORAGE_KEYS.DETAILDATA_LEGACY);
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
      await a.sleep(n);
      const t = [];
      const r = document.querySelectorAll(
        "#struct-globalMessage .next-message-error, .next-message.next-message-error",
      );
      r.forEach((e) => {
        const n = (e.textContent || "").trim();
        if (n) {
          t.push(n);
        }
      });
      const i = document.querySelectorAll(
        ".error-board .error-msg, .sell-component-info-wrapper-msg-content.error, .next-form-item-help",
      );
      i.forEach((e) => {
        const n = (e.textContent || "").trim();
        if (n) {
          t.push(n);
        }
      });
      if (t.length) {
        const n = Array.from(new Set(t)).join("；");
        await this._reportBatchAck(
          e,
          "failed",
          n || "提交失败",
          "submit_validation_failed",
        );
        return;
      }
    }
    const i = Math.round(t / 1000);
    const s = `提交后 ${i}s 内未检测到成功跳转，请手动检查当前页面`;
    await this._reportBatchAck(e, "failed", s, "timeout");
  }
  async checkImageSpace() {
    try {
      const e = await new Promise((e, t) => {
        (0, l.ML)({
          api: "mtop.taobao.picturecenter.console.user.storage.query",
          v: "1.0",
          data: {},
          method: "GET",
          jsonp: true,
          platform: "tmall",
          callback: (t) => {
            e(t);
          },
          error: (e) => {
            t(e);
          },
        });
      });
      if (e && e.state) {
        const t = e.data.storageAmount;
        const n = e.data.storageUsed;
        const r = (t - n) / 1024 / 1024;
        return !(r < 50);
      }
      return true;
    } catch (e) {
      return true;
    }
  }
  async uploadAllImages(e) {
    Date.now();
    try {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在统一上传图片...",
        true,
      );
      const n = e.goods_id;
      const r = [];
      let i = 0;
      const s = e.main_img.slice(0, 5);
      for (let t = 0; t < s.length; t++) {
        const a = await this.processImageComplete(s[t], "main", e);
        if (a) {
          r.push({
            gIndex: i++,
            index: t,
            name: `${n}_main_img_${t}`,
            old_url: s[t],
            data: a instanceof ArrayBuffer ? a.slice(0) : a,
            type: "main",
          });
        }
      }
      const o = Array.isArray(e.main_img_mobile)
        ? e.main_img_mobile.slice(0, 5)
        : [];
      const l = new Set();
      for (let t = 0; t < o.length; t++) {
        let a = o[t];
        let c = await this.processImageComplete(a, "main_mobile", e);
        if (!c) {
          continue;
        }
        let u = this._fingerprintArrayBuffer(c);
        if (l.has(u)) {
          const n = new Set([a]);
          let r = false;
          const i = s.length;
          const o = [];
          const d = new Set();
          for (let e = 0; i > 0 && e < i; e++) {
            const n = s[(t + e) % i];
            if (n && !d.has(n)) {
              d.add(n);
              o.push(n);
            }
          }
          for (const t of o) {
            if (!t || n.has(t)) {
              continue;
            }
            n.add(t);
            const i = await this.processImageComplete(t, "main_mobile", e);
            if (!i) {
              continue;
            }
            const s = this._fingerprintArrayBuffer(i);
            if (!l.has(s)) {
              c = i;
              a = t;
              u = s;
              r = true;
              break;
            }
          }
        }
        l.add(u);
        r.push({
          gIndex: i++,
          index: t,
          name: `${n}_mobile_main_img_${t}`,
          old_url: a,
          data: c instanceof ArrayBuffer ? c.slice(0) : c,
          type: "main",
        });
      }
      o.length;
      let c = 0;
      if (this.isDetailImageUploadEnabled(e)) {
        const t = (Array.isArray(e.detail_img) ? e.detail_img : []).filter(
          (e) => typeof e === "string" && !e.toLowerCase().endsWith(".gif"),
        );
        for (const s of t) {
          const t = await this.processImageComplete(s, "detail", e);
          if (t) {
            r.push({
              gIndex: i++,
              index: c,
              name: `${n}_detail_img_${c}`,
              old_url: s,
              data: t instanceof ArrayBuffer ? t.slice(0) : t,
              type: "detail",
            });
            c++;
          }
        }
      }
      const u = e.sku_img || {};
      const d = Object.keys(u);
      let p = 0;
      for (const t of d) {
        const s = u[t];
        const o = await this.processImageComplete(s, "sku", e);
        if (o) {
          const e = a.hashString(t);
          r.push({
            gIndex: i++,
            index: p,
            name: `${n}_sku_img_${e}`,
            old_url: s,
            data: o instanceof ArrayBuffer ? o.slice(0) : o,
            type: "sku",
          });
          p++;
        }
      }
      let h = 0;
      if (this.isTmallSkuSearchImageUploadEnabled(e)) {
        this._ensureSkuInfoForSearchMainFromSkuListAndSkuImg(e);
        const t =
          e.sku_info && typeof e.sku_info === "object" ? e.sku_info : {};
        for (const s of Object.keys(t)) {
          const o = t[s];
          const l =
            o && o.skuSearchImg && typeof o.skuSearchImg === "object"
              ? o.skuSearchImg.searchImg
              : null;
          if (!l || typeof l !== "string") {
            continue;
          }
          const c = await this.processImageComplete(l, "sku", e);
          if (!c) {
            continue;
          }
          const u = a.hashString(String(s));
          r.push({
            gIndex: i++,
            index: h,
            name: `${n}_sku_search_img_${u}`,
            old_url: l,
            data: c instanceof ArrayBuffer ? c.slice(0) : c,
            type: "sku",
          });
          h++;
        }
      }
      const f = {
        main: 0,
        detail: 0,
        sku: 0,
      };
      r.forEach((e) => {
        if (f[e.type] !== undefined) {
          f[e.type]++;
        }
      });
      let m = r;
      try {
        const e = await this.queryUploadedImages(n);
        if (e && e.fileList && e.fileList.length > 0) {
          const t = e.fileList.map((e) => e.name);
          m = r.filter((e) => {
            const n = this._isImageAlreadyUploaded(t, e.name);
            return !n;
          });
          r.length;
          m.length;
          const n = {
            main: 0,
            detail: 0,
            sku: 0,
          };
          m.forEach((e) => {
            if (n[e.type] !== undefined) {
              n[e.type]++;
            }
          });
        }
      } catch (t) {
        this.addErrorStep(
          "查询图片空间",
          t.message || "图片空间查询失败，请稍后再试！",
          true,
        );
        throw new Error(t.message || "图片空间查询失败，请稍后再试！");
      }
      if (m.length > 0) {
        const t = a.findElementByText(
          "div",
          "图片",
          document.getElementById("lite-decoration-editor"),
        );
        if (t) {
          t.click();
          await a.sleep(1500);
        }
        await this.uploadImageViaIframe(e, m);
        let r = await this.verifyUploadedImagesByNames(n, m, 2, 1200);
        if (
          !r.success &&
          (await this.uploadImageViaIframe(e, r.missingImages),
          (r = await this.verifyUploadedImagesByNames(
            n,
            r.missingImages,
            2,
            1200,
          )),
          !r.success)
        ) {
          this.addErrorStep(
            "统一上传图片",
            `图片上传未完成，仍缺失 ${r.missingImages.length} 张`,
            true,
          );
          return;
        }
        this.addSuccessStep("统一上传图片", `成功上传 ${m.length} 张图片`);
      } else {
        this.addSuccessStep("统一上传图片", "所有图片已存在，跳过上传");
      }
    } catch (t) {
      this.addErrorStep("统一上传图片", t.message, true);
      throw t;
    }
  }
  async processImageComplete(e, t, n) {
    try {
      const r = await a.downloadImageBlob(e);
      if (!r) {
        return null;
      }
      const i = await this.processImageByType(r, t, n);
      return await i.arrayBuffer();
    } catch (r) {
      return null;
    }
  }
  async processImageByType(e, t, n) {
    const r = n.movingConfig?.img_radio || n.img_radio || false;
    if (t === "main_mobile") {
      const t = 0.02;
      const { width: n, height: i } = await a.getImgSize(e);
      if (!n || !i) {
        let t = e;
        if (r) {
          t = await a.changeImageMd5(t);
        }
        return t;
      }
      const s = n / i;
      const o = Math.abs(s - 1) <= t;
      const l = Math.abs(s - 3 / 4) <= t;
      const c = Math.abs(s - 4 / 3) <= t;
      if (o || l || c) {
        let t = e;
        if (r) {
          t = await a.changeImageMd5(t);
        }
        return t;
      }
      const u = Math.max(n, i) / Math.min(n, i);
      const d = Math.min(n, i);
      if (u <= 2.15 && d >= 400) {
        let t = e;
        if (r) {
          t = await a.changeImageMd5(t);
        }
        return t;
      }
      let p = await this.CropImageRatioCustomize(
        e,
        "3:4",
        {
          minWidth: 750,
          minHeight: 1000,
        },
        "5m",
      );
      if (r) {
        p = await a.changeImageMd5(p);
      }
      return p;
    }
    if (t === "main" || t === "sku") {
      const i = n.movingConfig?.mainImage_radio || "1";
      const s = 0.02;
      if (i === "2") {
        let t = await this.CropImageRatioCustomize(
          e,
          "1:1",
          {
            minWidth: 800,
            minHeight: 800,
            maxWidth: 800,
            maxHeight: 800,
          },
          "5m",
        );
        if (r) {
          t = await a.changeImageMd5(t);
        }
        return t;
      }
      const { width: o, height: l } = await a.getImgSize(e);
      if (!o || !l) {
        let t = e;
        if (r) {
          t = await a.changeImageMd5(t);
        }
        return t;
      }
      const c = o / l;
      const u = Math.abs(c - 1) <= s;
      const d = Math.abs(c - 3 / 4) <= s;
      const p = Math.abs(c - 4 / 3) <= s;
      if (u || d || p) {
        let t = e;
        if (r) {
          t = await a.changeImageMd5(t);
        }
        return t;
      }
      if (t === "main") {
        const t = Math.max(o, l) / Math.min(o, l);
        const n = Math.min(o, l);
        if (t <= 2.15 && n >= 400) {
          let t = e;
          if (r) {
            t = await a.changeImageMd5(t);
          }
          return t;
        }
      }
      let h = await this.CropImageRatioCustomize(
        e,
        "1:1",
        {
          minWidth: 800,
          minHeight: 800,
        },
        "5m",
      );
      if (r) {
        h = await a.changeImageMd5(h);
      }
      return h;
    }
    if (t === "detail") {
      const { width: t } = await a.getImgSize(e);
      let n = e;
      if (r) {
        n = await a.changeImageMd5(e);
      }
      return n;
    }
    return e;
  }
  async cropDetailImage(e, t) {
    return await this.processImageComplete(e, "detail", t);
  }
  async queryUploadedImages(e) {
    try {
      const t = String(e);
      let n = 1;
      let r = [];
      let i = null;
      let s = 0;
      const o = 3;
      while (1) {
        const e = {
          key: t.slice(0, 9),
          page: n,
          orderBy: "0",
          deleted: 0,
          status: 0,
          ignoreCat: 1,
          clientType: 0,
          type: 1,
          skipPermissionCheck: false,
        };
        const c = await new Promise((t, n) => {
          (0, l.ML)({
            api: "mtop.taobao.picturecenter.console.file.query",
            v: "1.0",
            data: e,
            method: "GET",
            jsonp: true,
            platform: "tmall",
            callback: (e) => {
              if (e && e.code === "USER_CANCELLED") {
                n(new Error(e.msg || "用户取消滑块验证"));
              } else if (
                !e ||
                (e.code !== "SESSION_EXPIRED" && e.code !== "LOGIN_EXPIRED")
              ) {
                t(e);
              } else {
                n(new Error(e.msg || "登录已失效，请重新登录"));
              }
            },
          });
        });
        if (!c || c.state === false) {
          s++;
          if (s >= o) {
            throw new Error(
              `图片空间查询失败: ${c?.msg || "未知错误"}，请稍后再试！`,
            );
          }
          await a.sleep(2000);
          continue;
        }
        s = 0;
        if (!c.data) {
          s++;
          if (s >= o) {
            throw new Error(
              "图片空间查询失败: 响应数据格式不正确，请稍后再试！",
            );
          }
          await a.sleep(2000);
          continue;
        }
        const u = a.getObjectValue(c, "data.fileModule", []);
        if (Array.isArray(u)) {
          i = c;
          r = r.concat(u);
          if (u.length < 72) {
            break;
          }
          n++;
          await a.sleep(500);
        } else {
          s++;
          if (s >= o) {
            throw new Error("图片空间查询失败: 数据格式异常，请稍后再试！");
          }
          await a.sleep(2000);
        }
      }
      return {
        data: i?.data,
        fileList: r,
      };
    } catch (t) {
      throw t;
    }
  }
  _isImageAlreadyUploaded(e = [], t = "") {
    if (!t || !Array.isArray(e) || e.length === 0) {
      return false;
    }
    const n = String(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const r = new RegExp(`^${n}\\.(?:jpg|png|gif)$`, "i");
    return e.some((e) => r.test(String(e || "").trim()));
  }
  async verifyUploadedImagesByNames(e, t = [], n = 2, r = 1200) {
    if (!Array.isArray(t) || t.length === 0) {
      return {
        success: true,
        missingImages: [],
      };
    }
    let i = t;
    for (let s = 0; s < n; s++) {
      const o = await this.queryUploadedImages(e);
      const l = (o?.fileList || []).map((e) => e?.name).filter(Boolean);
      const c = t.filter((e) => !this._isImageAlreadyUploaded(l, e?.name));
      if (c.length === 0) {
        return {
          success: true,
          missingImages: [],
        };
      }
      i = c;
      if (s < n - 1) {
        await a.sleep(r);
      }
    }
    return {
      success: false,
      missingImages: i,
    };
  }
  _buildTmallSquareMainUrlsFromMainMediaTimeline(e, t = 5) {
    const n = Array.isArray(e) ? e : [];
    const r = [];
    const i = new Set();
    const s = (e) => {
      if (!e || typeof e !== "string" || !e.trim()) {
        return;
      }
      const t = this._mainImgMobileUrlDedupeKey(e);
      if (!i.has(t)) {
        i.add(t);
        r.push(e.trim());
      }
    };
    for (const a of n) {
      if (
        a &&
        a.type &&
        (a.type === "image" && a.url
          ? s(a.url)
          : a.type === "video" && a.cover && s(a.cover),
        r.length >= t)
      ) {
        break;
      }
    }
    return r;
  }
  _mainImgMobileUrlDedupeKey(e) {
    if (!e || typeof e !== "string") {
      return "";
    }
    try {
      let t = e.trim();
      if (t.startsWith("//")) {
        t = `https:${t}`;
      }
      const n = new URL(t);
      return `${n.hostname.toLowerCase()}|${n.pathname}`;
    } catch {
      return e.trim();
    }
  }
  _fingerprintArrayBuffer(e) {
    if (!(e instanceof ArrayBuffer) || e.byteLength === 0) {
      return "0:0";
    }
    const t = Math.min(96, e.byteLength);
    const n = new Uint8Array(e, 0, t);
    let r = e.byteLength >>> 0;
    for (let i = 0; i < t; i++) {
      r = (Math.imul(r, 31) + n[i]) | 0;
    }
    return `${e.byteLength}:${r}`;
  }
  _normalizeMainImgMobileUrls(e, t, n = 5) {
    const r = (Array.isArray(e) ? e : [])
      .filter((e) => typeof e === "string" && e.trim())
      .slice(0, n);
    const i = (Array.isArray(t) ? t : [])
      .filter((e) => typeof e === "string" && e.trim())
      .slice(0, n * 2);
    const s = [];
    const a = new Set();
    const o = new Set();
    const l = (e) => this._mainImgMobileUrlDedupeKey(e);
    const c = (e) => e && (a.has(e) || o.has(l(e)));
    const u = (e) => {
      a.add(e);
      o.add(l(e));
    };
    const d = (e) => {
      const t = i.length;
      for (let n = 0; n < t; n++) {
        const r = i[(e + n) % t];
        if (r && !c(r)) {
          return r;
        }
      }
      return "";
    };
    for (let p = 0; p < n; p++) {
      const e = r[p];
      let t = "";
      t = e && !c(e) ? e : d(p);
      if (t) {
        u(t);
        s.push(t);
      }
    }
    return s;
  }
  async handleImgUrl(e) {
    const t = (e) => e.replace(/\.avif$/, "").replace(/\.webp($|\?)/, ".jpg$1");
    e.main_img = e.main_img.map(t);
    e.detail_img = e.detail_img.map(t);
    if (Array.isArray(e.main_img_mobile) && e.main_img_mobile.length > 0) {
      e.main_img_mobile = e.main_img_mobile.map(t);
    }
    Object.entries(e.sku_img).forEach(([n, r]) => {
      e.sku_img[n] = t(r);
    });
    e.detail_img = e.detail_img.filter(
      (e) => typeof e === "string" && !e.toLowerCase().endsWith(".gif"),
    );
  }
  checkImgSize(e, t) {
    return new Promise((n) => {
      let r = new Image();
      r.src = URL.createObjectURL(new Blob([e]));
      r.onload = async () => {
        let i = r.naturalWidth;
        let s = r.naturalHeight;
        let a = document.createElement("canvas");
        let o = a.getContext("2d");
        if (t == "detail") {
          if (i === 750) {
            n(e);
            return;
          }
          {
            let e = 750;
            let t = (s * e) / i;
            a.width = e;
            a.height = t;
            o.drawImage(r, 0, 0, i, s, 0, 0, a.width, a.height);
          }
        } else if (t == "main" || t == "sku") {
          let e;
          let t;
          if (i > s) {
            e = 750;
            t = (s * e) / i;
          } else {
            t = 750;
            e = (i * t) / s;
          }
          a.width = 750;
          a.height = 750;
          o.fillStyle = "white";
          o.fillRect(0, 0, 750, 750);
          let n = (750 - e) / 2;
          let l = (750 - t) / 2;
          o.drawImage(r, 0, 0, i, s, n, l, e, t);
        }
        const l = await new Promise((e) => {
          a.toBlob(e, "image/jpeg", 0.9);
        });
        n(l);
      };
    });
  }
  async fillBasicInformation(e) {
    try {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在填充基础信息...",
        true,
      );
      let r = await a.waitForElement(
        () =>
          document.querySelector(
            "#struct-title span.input-wrap input,#struct-title span.content input",
          ),
        5,
        false,
      );
      r ||= document.querySelector(
        "#struct-title span.next-medium input,#struct-title input",
      );
      const i = (e) => {
        let t = 0;
        for (let n = 0; n < e.length; n++) {
          t += e.charCodeAt(n) > 255 ? 2 : 1;
        }
        return t;
      };
      const s = (e, t = 60) => {
        let n = 0;
        for (let r = 0; r < e.length; r++) {
          const i = e.charCodeAt(r) > 255 ? 2 : 1;
          if (n + i > t) {
            return e.slice(0, r);
          }
          n += i;
        }
        return e;
      };
      const o = e?.movingConfig || {};
      let l = g(e.title || "", o);
      e.title = l;
      try {
        const t = i(l);
        if (t > 60) {
          const t = s(l, 60);
          l = t;
          e.title = l;
        }
      } catch (t) {
        l = l.substring(0, 60);
        e.title = l;
      }
      r.scrollIntoView({
        behavior: "smooth",
      });
      a.writeInput(r, l);
      await a.sleep(200);
      if (l && String(r.value || "").trim() === "") {
        a.writeInput(r, l);
        await a.sleep(100);
      }
      this.addSuccessStep("填充标题", "商品标题填充成功");
      try {
        const t = await this.fillSquareMainImg(e);
        if (t > 0) {
          this.addSuccessStep("填充1:1主图", `成功回填${t}张主图`);
        }
      } catch (n) {
        this.addErrorStep("回填1:1主图", n?.message || "主图回填失败", false);
      }
      await this.fillProductParams(e.base_attr, e);
      this.addSuccessStep("填充产品参数", "产品参数填充成功");
      await this.fillDeliveryTime(e);
      this.addSuccessStep("选择发货时间", "选择发货时间成功");
      await this.fillMail(e);
      this.addSuccessStep("选择提取方式", "选择提取方式成功");
    } catch (t) {
      this.addErrorStep("填充基础信息", t.message, true);
      throw t;
    }
  }
  async fillDeliveryTime(e) {
    const t = e.deliveryTime ?? e.selectTime ?? "";
    const n = t === "1" || t === 1 || String(t).toLowerCase() === "today";
    let r = document.querySelector("#struct-deliveryTime");
    r ||= document.querySelector("#struct-tmDeliveryTime");
    if (!r) {
      return;
    }
    const i = r.querySelectorAll("span.radio-item");
    if (!i || i.length === 0) {
      return;
    }
    const s = (e) => {
      const t = e.querySelector("span.item-label");
      if (t) {
        return String(t.textContent || "").trim();
      } else {
        return "";
      }
    };
    if (n) {
      const e = Array.from(i).find((e) => s(e).includes("今日发"));
      if (e) {
        await this.fillDeliveryTimeInputChange(e);
        await a.sleep(100);
        return;
      }
    }
    const o = Array.from(i).find((e) => s(e).includes("48小时"));
    if (o) {
      await this.fillDeliveryTimeInputChange(o);
      await a.sleep(100);
      return;
    } else {
      return undefined;
    }
  }
  async fillMultiDiscountPromotion(e) {
    const t = document.querySelector("#struct-multiDiscountPromotion");
    if (!t) {
      return;
    }
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在设置多件优惠...",
      true,
    );
    const n = e?.movingConfig?.sku_multi_discount;
    let r = parseFloat(n);
    if (Number.isNaN(r)) {
      r = 9.9;
    }
    r = Math.min(9.9, Math.max(5, r));
    const i = r.toFixed(1);
    const s =
      t.querySelector(
        ".sell-component-multi-discount-promotion .next-checkbox-input",
      ) || t.querySelector('input[type="checkbox"]');
    if (!s) {
      throw new Error("未找到多件优惠启用复选框");
    }
    if (s.getAttribute("aria-checked") === "false") {
      s.click();
      await a.sleep(200);
    }
    let o = null;
    for (let l = 0; l < 10; l++) {
      o =
        t.querySelector(".next-input-group-auto-width input") ||
        t.querySelector('input[placeholder="9.5"]') ||
        t.querySelector('input[placeholder*="9."]');
      if (o && !o.disabled) {
        break;
      }
      await a.sleep(120);
    }
    if (!o || o.disabled) {
      throw new Error("多件优惠折扣输入框未激活");
    }
    await this.setReactInputValue(o, i);
    await a.sleep(80);
  }
  async fillDeliveryTimeInputChange(e) {
    const t = e.querySelector('input[aria-checked="false"]');
    if (t) {
      t.click();
    }
  }
  async fillMail(e) {
    const t = await a.waitForElement(() =>
      document.querySelector("div#struct-tmExtractWay"),
    );
    if (!t) {
      return;
    }
    const n = t.querySelector(
      ".sell-component-info-wrapper-component-wrap .sell-extractway-checkbox :nth-child(2) label .next-checkbox",
    );
    if (n) {
      if (n.ariaChecked === "false") {
        n.click();
      }
    } else {
      let e = a.findElementByText("span", "邮寄", t);
      if (e) {
        const t = e
          .closest("label")
          .querySelector('input[aria-checked="false"]');
        if (t) {
          t.click();
        }
      }
    }
    await a.sleep(500);
    const r = e?.shipping_method || e?.shippingMethod || "seller";
    const i = String(r) === "buyer" ? "buyer" : "seller";
    const s = i === "buyer" ? "买家承担运费" : "卖家承担运费";
    const o = Array.from(
      t.querySelectorAll(".sell-extractway-radio .next-radio-label"),
    ).find((e) => String(e.textContent || "").trim() === s);
    if (o) {
      o.click();
      return;
    }
    const l = i === "seller" ? 0 : 1;
    t.querySelectorAll(".sell-extractway-radio .next-radio-label")?.[
      l
    ]?.click();
  }
  async selectAndFillImages(
    e,
    t,
    n,
    r = {},
    i = null,
    s = 120000,
    o = false,
    l = null,
  ) {
    const c = `sel_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    let u = () => {};
    const d = new Promise((r, d) => {
      let p;
      let h = null;
      let f = null;
      let m = null;
      let g = false;
      let y = false;
      let _ = false;
      const w = () => {
        if (p) {
          window.removeEventListener("message", p);
          p = null;
        }
        if (h) {
          clearInterval(h);
          h = null;
        }
        if (f) {
          clearInterval(f);
          f = null;
        }
        if (m) {
          clearInterval(m);
          m = null;
        }
      };
      const b = (e) => {
        if (!g) {
          g = true;
          clearTimeout(S);
          w();
          r(e && typeof e === "object" ? e : {});
        }
      };
      const v = (e) => {
        if (!g) {
          g = true;
          clearTimeout(S);
          w();
          d(e);
        }
      };
      const k = (t) => {
        const n = t.payload || {};
        if (n.flowId != null) {
          return n.flowId === c;
        } else {
          return n.choseImg == null || n.choseImg === e;
        }
      };
      const S = setTimeout(() => {
        v(new Error("选择图片超时"));
      }, s);
      if (o) {
        f = setInterval(() => {
          if (window.__KDDS_MAIN_IMAGE_FILLED__ === true) {
            b();
          }
        }, 500);
      }
      if (l && typeof l.checkFn === "function") {
        m = setInterval(() => {
          if (g) {
            clearInterval(m);
          } else if (l.checkFn()) {
            b();
          }
        }, l.intervalMs || 1500);
      }
      if (i) {
        h = setInterval(async () => {
          if (i.handled) {
            clearInterval(h);
            h = null;
            await a.sleep(3000);
            if (n) {
              await n();
            }
            b();
          }
        }, 500);
      }
      p = async (r) => {
        if (g) {
          return;
        }
        const i = r.data;
        if (!i || typeof i !== "object") {
          return;
        }
        const s =
          r.origin.includes("taobao.com") ||
          r.origin.includes("tmall.com") ||
          r.origin.includes("1688.com");
        if (s) {
          if (i.type === "CJ_IFRAME_READY") {
            if (_) {
              return;
            }
            if (y) {
              return;
            }
            if (i.authKey !== "kdds") {
              return;
            }
            y = true;
            await new Promise((e) => setTimeout(e, 500));
            if (g) {
              y = false;
              return;
            }
            r.source.postMessage(
              {
                type: "CJ_SELECT_IMAGES",
                platform: "tmall",
                payload: {
                  choseImg: e,
                  imageCount: t,
                  flowId: c,
                },
                authKey: "kdds",
              },
              r.origin,
            );
            _ = true;
            y = false;
          } else if (i.type === "CJ_SELECT_IMAGES" && i.action === "complete") {
            if (!k(i)) {
              return;
            }
            if (n) {
              await n();
            }
            b(i.payload || {});
          } else if (i.type === "CJ_SELECT_IMAGES" && i.action === "error") {
            if (!k(i)) {
              return;
            }
            v(new Error(i.error || "选择图片失败"));
          } else if (i.message === "need verify") {
            await this.verifyPop(i.url);
            try {
              r.source.postMessage(
                {
                  message: "verified",
                },
                r.origin,
              );
            } catch (a) {}
          }
        }
      };
      window.addEventListener("message", p);
      u = () => {
        v(new Error("cancelled"));
      };
    });
    d.cancel = () => u();
    return d;
  }
  async _dismissOpenOverlaysForNextStep(e) {
    for (let t = 0; t < 5; t++) {
      if (!document.querySelector(".next-overlay-wrapper.opened")) {
        break;
      }
      document.body.dispatchEvent(
        new MouseEvent("mousedown", {
          bubbles: true,
          cancelable: true,
        }),
      );
      await a.sleep(350);
    }
    await a.sleep(200);
  }
  async fillSquareMainImg(e) {
    const t = 3;
    const n = 26000;
    const r = 7000;
    const i = e.main_img.slice(0, 5);
    const s = `${e.goods_id}_main_img`;
    const o = i.length;
    let l = null;
    for (let u = 1; u <= t; u++) {
      try {
        this.progressPopup.showCenterDialog(
          "天猫搬家",
          u === 1 ? "正在回填1:1主图..." : `正在回填1:1主图（第${u}次尝试）...`,
          true,
        );
        window.__KDDS_MAIN_IMAGE_FILLED__ = false;
        const e =
          document.querySelector(
            "#struct-mainImagesGroup.sell-component-simply-images",
          ) || document.getElementById("struct-mainImagesGroup");
        if (e) {
          e.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          await a.sleep(500);
        }
        const t = a.findElementByText(
          "div.image-empty",
          "上传图片",
          e || document.getElementById("struct-mainImagesGroup"),
        );
        if (!t) {
          throw new Error("未找到主图上传按钮");
        }
        t.click();
        await a.sleep(1500);
        const l = this.startMainImageDetection(o, n, 15000, r);
        const c = this.selectAndFillImages(
          s,
          i.length,
          async () => {},
          {
            step: "主图",
            total: i.length,
            already: 0,
          },
          null,
          n,
          true,
        );
        c.catch((e) => {
          if (e) {
            e.message;
          }
        });
        const d = await Promise.race([
          l.promise.then(() => "domDetection"),
          c.then(() => "iframeSelect"),
        ]);
        l.cancel();
        if (d === "domDetection" && typeof c.cancel === "function") {
          c.cancel();
        }
        if (d === "domDetection") {
          await a.sleep(2000);
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(300);
        }
        const p = await this.waitMainImageCount(o, 8000, 300);
        if (!p) {
          const e = this.getMainImageFilledCount();
          throw new Error(`主图回填未达预期（当前 ${e}/${o}）`);
        }
        window.__KDDS_MAIN_IMAGE_FILLED__ = false;
        this.addSuccessStep("回填1:1主图", `成功回填${i.length}张主图`);
        return o;
      } catch (c) {
        l = c;
        window.__KDDS_MAIN_IMAGE_FILLED__ = false;
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(1000);
      }
    }
    this.addErrorStep("回填1:1主图", l?.message || "主图回填失败", false);
    return 0;
  }
  getImageGroupFilledCount(e) {
    if (!e) {
      return 0;
    }
    const t = e.querySelector(".image-list");
    if (!t) {
      return 0;
    }
    const n = t.querySelectorAll(
      ".drag-item .main-content.solid img.image-item",
    );
    if (n.length > 0) {
      return n.length;
    }
    const r = t.querySelectorAll(".drag-item .main-content.solid img[src]");
    return r.length;
  }
  async fillThreeToFourMainImg(e) {
    const t = Array.isArray(e.main_img_mobile)
      ? e.main_img_mobile.slice(0, 5).filter(Boolean)
      : [];
    if (t.length === 0) {
      return 0;
    }
    const n = document.getElementById("struct-threeToFourImages");
    if (!n) {
      return 0;
    }
    const r = 3;
    const i = 26000;
    const s = 5000;
    const o = t.length;
    const l = `${e.goods_id}_mobile_main_img`;
    let c = null;
    const u = () => {
      const e =
        document.querySelector(
          "#struct-threeToFourImages.sell-component-simply-images",
        ) ||
        document.querySelector(
          ".sell-component-simply-materials-images-group#struct-threeToFourImages",
        ) ||
        n;
      return this.getImageGroupFilledCount(e);
    };
    for (let p = 1; p <= r; p++) {
      try {
        this.progressPopup.showCenterDialog(
          "天猫搬家",
          p === 1 ? "正在回填3:4主图..." : `正在回填3:4主图（第${p}次尝试）...`,
          true,
        );
        n.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
        await a.sleep(500);
        const e = a.findElementByText("div.image-empty", "上传图片", n);
        if (!e) {
          throw new Error("未找到3:4主图上传按钮");
        }
        e.click();
        await a.sleep(1500);
        let t = null;
        let r = false;
        const c = new Promise((e, n) => {
          const a = Date.now();
          const l = a + s;
          let c = -1;
          let d = a;
          let p = false;
          t = setInterval(() => {
            if (r) {
              clearInterval(t);
              t = null;
              return;
            }
            try {
              if (Date.now() < l) {
                p ||= true;
                return;
              }
              const r = u();
              if (r !== c) {
                c = r;
                d = Date.now();
              }
              if (r >= o) {
                clearInterval(t);
                t = null;
                e();
                return;
              }
              if (Date.now() - d > 15000) {
                clearInterval(t);
                t = null;
                n(new Error(`3:4主图回填停滞（${r}/${o}）`));
                return;
              }
              if (Date.now() - a > i) {
                clearInterval(t);
                t = null;
                n(new Error("3:4主图DOM检测超时"));
              }
            } catch (s) {
              clearInterval(t);
              t = null;
              n(s);
            }
          }, 500);
        });
        const d = {
          promise: c,
          cancel: () => {
            r = true;
            if (t) {
              clearInterval(t);
              t = null;
            }
          },
        };
        const h = this.selectAndFillImages(
          l,
          o,
          async () => {},
          {
            step: "3:4主图",
            total: o,
            already: 0,
          },
          null,
          i,
          false,
        );
        h.catch((e) => {
          if (e) {
            e.message;
          }
        });
        const f = await Promise.race([
          d.promise.then(() => "domDetection"),
          h.then(() => "iframeSelect"),
        ]);
        d.cancel();
        if (f === "domDetection" && typeof h.cancel === "function") {
          h.cancel();
        }
        if (f === "domDetection") {
          await a.sleep(2000);
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(300);
        }
        const m = Date.now();
        let g = false;
        while (Date.now() - m < 8000) {
          if (u() >= o) {
            g = true;
            break;
          }
          await a.sleep(300);
        }
        if (!g) {
          throw new Error(`3:4主图未达预期（当前 ${u()}/${o}）`);
        }
        this.addSuccessStep("回填3:4主图", `成功回填${o}张`);
        return o;
      } catch (d) {
        c = d;
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(1000);
      }
    }
    this.addErrorStep("回填3:4主图", c?.message || "3:4主图回填失败", false);
    return 0;
  }
  startMainImageDetection(e, t = 120000, n = 6000, r = 0) {
    let i = null;
    let s = false;
    const a = new Promise((a, o) => {
      const l = Date.now();
      const c = l + Math.max(0, r);
      let u = -1;
      let d = l;
      let p = false;
      i = setInterval(() => {
        if (s) {
          clearInterval(i);
          i = null;
          return;
        }
        try {
          if (Date.now() < c) {
            p ||= true;
            return;
          }
          const r =
            document.querySelector(
              "#struct-mainImagesGroup.sell-component-simply-images",
            ) || document.getElementById("struct-mainImagesGroup");
          if (!r) {
            return;
          }
          const s = r.querySelector(".image-list");
          if (!s) {
            return;
          }
          const h = this.getMainImageFilledCount();
          if (h !== u) {
            u = h;
            d = Date.now();
          }
          if (h >= e) {
            clearInterval(i);
            i = null;
            window.__KDDS_MAIN_IMAGE_FILLED__ = true;
            a();
            return;
          }
          if (Date.now() - d > n) {
            clearInterval(i);
            i = null;
            o(
              new Error(
                `主图回填停滞（当前 ${h}/${e}，${Math.round(n / 1000)}s 无变化）`,
              ),
            );
            return;
          }
          if (Date.now() - l > t) {
            clearInterval(i);
            i = null;
            o(new Error("主图DOM检测超时"));
          }
        } catch (r) {
          clearInterval(i);
          i = null;
          o(r);
        }
      }, 500);
    });
    const o = () => {
      s = true;
      if (i) {
        clearInterval(i);
        i = null;
      }
    };
    return {
      promise: a,
      cancel: o,
    };
  }
  getMainImageFilledCount() {
    const e =
      document.querySelector(
        "#struct-mainImagesGroup.sell-component-simply-images",
      ) ||
      document.querySelector(
        ".sell-component-simply-materials-images-group#struct-mainImagesGroup",
      );
    return this.getImageGroupFilledCount(e);
  }
  async waitMainImageCount(e, t = 8000, n = 300) {
    const r = Date.now();
    while (Date.now() - r < t) {
      const t = this.getMainImageFilledCount();
      if (t >= e) {
        return true;
      }
      await a.sleep(n);
    }
    return this.getMainImageFilledCount() >= e;
  }
  async waitElement(e, t = document, n = 10, r = true) {
    if (!Array.isArray(e)) {
      e = [e];
    }
    for (let s = 0; s < n; s++) {
      for (const n of e) {
        let e;
        if (typeof n === "string") {
          e = t.querySelector(n);
          if (e) {
            return e;
          }
        } else if (typeof n === "function") {
          try {
            e = n();
            if (e) {
              return e;
            }
          } catch (i) {}
        }
      }
      await a.sleep(500);
    }
    if (r) {
      throw new Error("waitElement: element not found");
    }
    return null;
  }
  findElementByTextAdvanced(e, t, n = document, r = true, i = "") {
    const s = n?.querySelectorAll(e);
    if (!s) {
      return null;
    }
    if (i === "singleSelect" && r) {
      const e = [...s].map((e) => (e.textContent || "").toUpperCase());
      if (e.length !== 0 && typeof t === "string") {
        const n = e.findIndex((e) => e === t.toUpperCase());
        if (n !== -1) {
          return s[n];
        }
        const r = a.findSimilarStrIndex(e, t.toUpperCase());
        if (r !== null) {
          return s[r];
        }
      }
    }
    return (
      [...s].find((e) => {
        const n = e.innerText || "";
        if (t && typeof t !== "string") {
          return t.test(n);
        } else if (r) {
          return n.toUpperCase() === `${t}`.toUpperCase();
        } else {
          return n.includes(`${t}`);
        }
      }) || null
    );
  }
  async scrollToFindElement(e, t, n = 5, r = 0.1, i = true) {
    let s = null;
    while (1) {
      const n = e.innerText.split("\n");
      const o = e.querySelectorAll("div.options-item");
      if (i) {
        const e = n.findIndex((e) => e === `${t}`);
        if (e !== -1) {
          s = o[e];
          break;
        }
      } else {
        const e = a.findSimilarStrIndex(n, `${t}`);
        if (e !== null) {
          s = o[e];
          break;
        }
      }
      if (!(e.scrollTop + e.clientHeight < e.scrollHeight)) {
        break;
      }
      e.scrollTo({
        top: e.scrollHeight,
        behavior: "smooth",
      });
      await a.sleep(r * 1500);
    }
    if (!s && i) {
      await this.scrollToFindElement(e, t, n, r, false);
    }
  }
  async scrollToBottom(e, t = 5, n = 0.1) {
    const r = Date.now();
    while (e.scrollTop + e.clientHeight < e.scrollHeight) {
      if (Date.now() - r > t * 1000) {
        break;
      }
      e.scrollTo({
        top: e.scrollHeight,
        behavior: "smooth",
      });
      await a.sleep(n * 1000);
    }
  }
  async getAllOptionsText(e, t = 5, n = 0.1) {
    let r = e.scrollTop;
    let i = Date.now();
    const s = t * 60 * 1000;
    const o = new Set();
    while (1) {
      if (Date.now() - i > s) {
        break;
      }
      e.innerText.split("\n").forEach((e) => {
        o.add(e);
      });
      if (!(e.scrollTop + e.clientHeight < e.scrollHeight)) {
        break;
      }
      e.scrollTo({
        top: e.scrollHeight,
        behavior: "smooth",
      });
      await a.sleep(n * 1000);
      if (e.scrollTop > r) {
        r = e.scrollTop;
        i = Date.now();
      }
    }
    return o;
  }
  async selectUnit(e, t = "") {
    const n = e.querySelector("span.next-select-single");
    if (n) {
      n.click();
      await a.sleep(100);
    }
    let r = document.querySelectorAll(
      'div.next-overlay-wrapper.opened li[role="option"]',
    );
    if (!r || r.length === 0) {
      r = document.querySelectorAll('li[role="option"]');
    }
    const i = Array.from(r).map((e) => {
      const t = e.textContent?.trim() || "";
      return t.toLowerCase().replace(/\s+/g, "");
    });
    await a.sleep(100);
    if (i.length > 0) {
      if (i.length === 1) {
        r[0]?.click();
      } else {
        const e = String(t || "")
          .replace(/\s+/g, "")
          .trim()
          .toLowerCase();
        const n = i.findIndex((t) => t === e);
        if (n !== -1) {
          r[n]?.click();
          return;
        }
        const s = a.findSimilarStrIndex(i, e);
        if (s !== null) {
          r[s]?.click();
          return;
        }
        let o = 0;
        for (let t = 0; t < i.length; t++) {
          if (!i[t].includes("请选择")) {
            o = t;
            break;
          }
        }
        r[o]?.click();
      }
    }
  }
  async singleSelectAdvanced(e, t, n = false, r = true, i = false) {
    t.click();
    const s = t.querySelector(
      "span.next-select-clear, i.next-input-clear-icon",
    );
    if (s) {
      s.click();
    }
    try {
      const s = await a.waitForElement(
        () => this._resolveSelectOptionsContainer(t),
        10,
        false,
      );
      if (!s) {
        return;
      }
      const o = s.querySelector("input");
      if (o) {
        a.writeInput(o, e);
      }
      await a.sleep(1000);
      const l = s.querySelector("div.options-content");
      if (l) {
        await this.scrollToFindElement(l, e);
        const i = this.findElementByTextAdvanced(
          "div.options-item",
          e,
          l,
          r,
          "singleSelect",
        );
        if (i) {
          i.click();
          await a.sleep(100);
        } else {
          const r = t.querySelector("input");
          if (r.readOnly && n) {
            if (o) {
              a.writeInput(o, "");
              await a.sleep(100);
            }
            await this.scrollToBottom(l);
            const t = l.innerText.split("\n");
            const n = a.findSimilarStrIndex(t, e);
            let r;
            r =
              n != null
                ? l.querySelectorAll("div.options-item")[n]
                : l.querySelector("div.options-item");
            r?.click();
          } else {
            t.click();
            await a.sleep(100);
          }
        }
      } else {
        if (n) {
          const e = i ? [""] : ["其他", "国产", "否", "无", ""];
          for (const t of e) {
            a.writeInput(o, t);
            await a.sleep(1000);
            const e = s.querySelector("div.options-item");
            if (e) {
              e.click();
              break;
            }
          }
        }
        t.click();
        await a.sleep(100);
      }
    } catch (o) {
      return;
    }
  }
  async multipleSelectAdvanced(e, t, n = false, r = 500) {
    t.click();
    await a.sleep(2000);
    let i = t.querySelector("span.next-select-clear, i.next-input-clear-icon");
    if (i) {
      i.click();
    }
    if (!e) {
      t.click();
      await a.sleep(100);
      return;
    }
    const s = await a.waitForElement(
      () => this._resolveSelectOptionsContainer(t),
      10,
      false,
    );
    if (s) {
      for (const n of e) {
        const e = s.querySelector("input");
        if (e) {
          a.writeInput(e, n);
        }
        await a.sleep(1000);
        const r = s.querySelector("div.options-content");
        if (!r) {
          i = t.querySelector(
            "span.next-select-clear, i.next-input-clear-icon",
          );
          if (i) {
            i.click();
          }
          break;
        }
        {
          await this.scrollToFindElement(r, n);
          const e = this.findElementByTextAdvanced("div.options-item", n, r);
          if (e) {
            e.click();
            await a.sleep(500);
          } else {
            const e = r.innerText.split("\n");
            const t = a.findSimilarStrIndex(e, n);
            if (t !== null) {
              const e = r.querySelectorAll("div.options-item");
              e[t]?.click();
              await a.sleep(500);
            }
          }
        }
      }
      if (
        n &&
        t.querySelectorAll("span.next-tag-body,div.next-select-tag-compact")
          .length === 0
      ) {
        const t = s.querySelector("input");
        a.writeInput(t, "");
        await a.sleep(100);
        let n = s.querySelector("div.options-content");
        if (n) {
          const r = Array.from(await this.getAllOptionsText(n));
          for (const i of e) {
            const e = a.findSimilarStrIndex(r, i);
            if (e !== null) {
              const i = r[e];
              a.writeInput(t, i);
              await a.sleep(800);
              n = s.querySelector("div.options-content");
              const o = this.findElementByTextAdvanced(
                "div.options-item",
                i,
                n,
              );
              if (o) {
                o.click();
                await a.sleep(500);
              }
            }
          }
        }
      } else {
        t.click();
        await a.sleep(100);
      }
    }
  }
  async fillProductParams(e, t) {
    try {
      const n = async (e) => {
        if (!e) {
          return false;
        }
        e.click();
        await a.sleep(120);
        const t = await a.waitForElement(
          () => this._resolveSelectOptionsContainer(e),
          6,
          false,
        );
        if (!t) {
          return false;
        }
        const n = Array.from(
          t.querySelectorAll('div.options-item, li[role="option"]'),
        );
        const r = n.find((e) => {
          const t =
            e.classList?.contains("disabled") ||
            e.getAttribute("aria-disabled") === "true";
          const n = (e.textContent || "").trim();
          return !t && !!n && n !== "请选择";
        });
        return !!r && (r.click(), await a.sleep(80), true);
      };
      const r = [
        "div.sell-component-info-wrapper-component-wrap div.default-items div.sell-component-info-wrapper-wrap",
        "div.sell-catProp-item-common.sell-catProp-item",
        "div.sell-component-info-wrapper-wrap",
        "div.sell-catProp-item",
      ];
      let i = [];
      let s = r[0];
      for (const e of r) {
        i = [
          ...document.querySelectorAll(
            `#struct-keyProp ${e}, #struct-bindProp ${e}, #struct-itemProp ${e}, #product-card ${e}, #base-card ${e}`,
          ),
        ];
        if (i.length > 0) {
          s = e;
          break;
        }
      }
      if (i.length === 0) {
        return;
      }
      const o = document.querySelector("div.carCascadeProp");
      if (o) {
        i.push(o);
      }
      const l = [];
      const c = new Map();
      if (
        t.movingConfig?.properties == "2" &&
        t.movingConfig?.customPropertiesText
      ) {
        const e = t.movingConfig.customPropertiesText.split("\n");
        for (const t of e) {
          let [e, n] = t.split("=");
          if (e && n) {
            c.set(e, n);
          }
        }
      }
      while (i.length) {
        for (let r = 0; r < i.length; r++) {
          const s = i[r];
          if (
            s.querySelector("span.next-disabled") ||
            s.getAttribute("data-readonly") == "true"
          ) {
            continue;
          }
          const o = s.querySelector(
            "span.sell-component-info-wrapper-label,div.label-line-wrap",
          ).textContent;
          const l = !!s.querySelector(
            "span.sell-component-info-wrapper-required",
          );
          const u = s.querySelector(
            ".sell-component-info-wrapper-label-wrap, .sell-component-info-wrapper-has-subLabel-wrap",
          );
          const d =
            !!u &&
            Array.from(u.querySelectorAll("span")).some(
              (e) => e.textContent.trim() === "重要",
            );
          const p = l || d;
          this.progressPopup.showCenterDialog(
            "天猫搬家",
            `填写产品参数：${o}`,
            true,
          );
          let h = e[o];
          if (c.size !== 0) {
            h = c.get(o) || h;
          }
          let f = h != null && String(h).trim() !== "";
          if (a.findElementByText("span", "品牌", s)) {
            const e = s.querySelector("span.next-select");
            if (e && !e.querySelector("input").disabled) {
              e.click();
              const t = document
                .querySelector("div.sell-o-select-options")
                ?.querySelector("div.options-content");
              if (t) {
                const e = t.querySelector("div.options-item");
                e?.click();
              }
            }
          } else if (a.findElementByText("span", "汽车品牌", s)) {
            a.findElementByText("button", "设置", s).click();
            const e = await a.waitForElement(
              () => document.querySelector("div.next-overlay-wrapper.opened"),
              5,
            );
            a.findElementByText("ul li", h, e)?.querySelector("label")?.click();
            a.findElementByText("button", "确定", e)?.click();
          } else if (
            s.querySelector("span.next-select-single:not(.sell-o-select)") &&
            s.querySelectorAll("span.next-input").length > 0
          ) {
            const e = s.querySelectorAll("span.next-input input").length;
            if (e == 2) {
              const e = /^(\d+(?:\.\d+)?)([a-zA-Z\u4e00-\u9fa5]+)$/;
              const t = h?.match(e);
              if (t) {
                const e = t[1];
                a.writeInput(s.querySelector("span.next-input input"), e);
                const n = t[2];
                await this.selectUnit(s, n);
              } else if (p && !f) {
                a.writeInput(s.querySelector("span.next-input input"), "1");
                await this.selectUnit(s, "");
              }
            } else if (e > 2) {
              const e =
                /^(?<num1>\d+(?:\.\d+)?)(?:(?<op1>[-\*])(?<num2>\d+(?:\.\d+)?))?(?:(?<op2>[-\*])(?<num3>\d+(?:\.\d+)?))?(?<unit>[a-zA-Z\u4e00-\u9fa5]+)$/;
              const t = h?.match(e);
              if (t) {
                const { num1: e, num2: n, num3: r, unit: i } = t.groups;
                const o = [e, n];
                if (r !== undefined) {
                  o.push(r);
                }
                const l = s.querySelectorAll("span.next-input input");
                for (let t = 0; t < l.length; t++) {
                  if (o[t]) {
                    a.writeInput(l[t], o[t]);
                    if (l[t].value == "") {
                      a.writeInput(l[t], `${Math.floor(Number(o[t]))}`);
                    }
                  } else {
                    a.writeInput(l[t], "1");
                  }
                }
                await this.selectUnit(s, i);
              } else if (p && !f) {
                const e = s.querySelectorAll("span.next-input input");
                for (let t = 0; t < e.length; t++) {
                  a.writeInput(e[t], "1");
                }
                await this.selectUnit(s, "");
              }
            }
          } else if (s.classList.contains("taoSirProp")) {
            const e = /^(\d+(?:\.\d+)?)\s*([a-zA-Z\u4e00-\u9fa5]+)$/;
            if (!h) {
              if (o != "双数") {
                if (p && !f) {
                  const e = s.querySelectorAll(
                    "div.sell-o-measurement input, span.next-input input, input",
                  );
                  if (e.length > 0) {
                    e.forEach((e) => a.writeInput(e, "1"));
                  }
                  continue;
                }
                continue;
              }
              h = 1;
            }
            if (o == "双数") {
              h = h ? parseFloat(h) : 1;
              a.writeInput(s.querySelector("input"), `${h}`);
            } else {
              if (!h) {
                continue;
              }
              const t = h.match(e);
              if (t) {
                const e = parseFloat(t[1]);
                a.writeInput(s.querySelector("input"), `${e}`);
              }
            }
          } else if (
            s.querySelector(
              "span.next-select-single,span.sell-o-combobox:not(.next-select-tag)",
            )
          ) {
            const t = s.querySelector("span.next-select");
            const r = t?.querySelector("input[role='combobox'], input");
            const i =
              !!r &&
              !r.disabled &&
              !r.readOnly &&
              !t?.classList?.contains("next-select-trigger");
            const l = () => {
              const e = s.querySelector(
                "span.next-select-values em, div.material-item em",
              );
              const t = String(r?.value || "").trim();
              return !!e || !!t;
            };
            if (!h || h == "") {
              let t = a.findSimilarStrIndex(Object.keys(e), o);
              if (t !== null) {
                h = e[Object.keys(e)[t]];
                f = h != null && String(h).trim() !== "";
              }
            }
            if (h && h !== "") {
              await this.singleSelectAdvanced(h, t);
            }
            if (f && !l()) {
              if (i && r) {
                await this.setReactInputValue(r, String(h).trim());
                await a.sleep(80);
              } else {
                await n(t);
              }
            }
            if (p && !f && !l()) {
              const e = await n(t);
              if (!e && i && r) {
                await this.setReactInputValue(r, "待确认");
                await a.sleep(80);
              }
            }
            if (p && !l()) {
              const e = await n(t);
              if (!e && i && r) {
                const e =
                  f && h != null && String(h).trim() !== ""
                    ? String(h).trim()
                    : "待确认";
                await this.setReactInputValue(r, e);
                await a.sleep(80);
              }
            }
            s.click();
            await a.sleep(100);
          } else if (
            s.querySelector(
              "span.next-select-multiple,span.sell-o-combobox.next-select-tag",
            )
          ) {
            if (!h || h == "") {
              let t = a.findSimilarStrIndex(Object.keys(e), o);
              if (t !== null) {
                h = e[Object.keys(e)[t]];
                f = h != null && String(h).trim() !== "";
              }
            }
            if (h && h !== "") {
              let e = h.split(/[，, ]+/).filter(Boolean);
              if (e.length <= 3) {
                await this.multipleSelectAdvanced(
                  e,
                  s.querySelector("span.next-select"),
                );
                await a.sleep(300);
              }
              if (
                e.length > 3 ||
                !s.querySelector("span.next-select span.next-tag-body")
              ) {
                const e = s.querySelector("span.next-select input");
                a.writeInput(e, h);
                await a.sleep(300);
              }
            }
            if (
              !s.querySelector("span.next-select span.next-tag-body") &&
              p &&
              !f
            ) {
              const e = s.querySelector("span.next-select");
              e?.click();
              const t = document
                .querySelector("div.sell-o-select-options")
                ?.querySelector("div.options-content");
              if (t) {
                const e = t.querySelector("div.options-item");
                e?.click();
              }
            }
            s.click();
            await a.sleep(100);
          } else {
            const n = s.querySelector("span.next-input");
            const r = n?.querySelector(
              "span.next-select-clear, i.next-input-clear-icon",
            );
            if (r) {
              r.click();
              await a.sleep(100);
            }
            if (h == "" && o === "产品名称") {
              h = h || t.title;
            }
            if (o.includes("批准证号")) {
              let t = a.findSimilarStrIndex(Object.keys(e), o);
              if (t !== null) {
                h = e[Object.keys(e)[t]];
                f = h != null && String(h).trim() !== "";
              }
            }
            if ((!h || h === "") && !!p && !f) {
              h = "待确认";
            }
            if (h && h !== "") {
              a.writeInput(n?.querySelector("input"), h);
            }
            await a.sleep(100);
          }
        }
        document.body.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(700);
        l.push(...i);
        i = [
          ...document.querySelectorAll(
            `#struct-keyProp ${s}, #struct-bindProp ${s}, #struct-itemProp ${s}`,
          ),
        ].filter((e) => !l.includes(e));
      }
      s = "div.material.sell-component-info-wrapper-wrap";
      i = [
        ...document.querySelectorAll(
          `#struct-keyProp ${s}, #struct-bindProp ${s}, #struct-itemProp ${s}`,
        ),
      ];
      for (let d = 0; d < i.length; d++) {
        const n = i[d];
        let r = n.querySelector(
          "span.sell-component-info-wrapper-label",
        ).textContent;
        let s = a.findSimilarStrIndex(Object.keys(t.base_attr || {}), r);
        if (s != null) {
          r = Object.keys(t.base_attr)[s];
        }
        let o = e[r];
        if (t.movingConfig?.properties == "2") {
          o = c.get("材质成分") || o;
        }
        const l = {};
        if (o) {
          o.split(/[,，\s]+/)
            .map((e) => e.trim())
            .filter((e) => e)
            .forEach((e) => {
              const t = e.match(/(\d+(\.\d+)?)%?.*$/);
              if (t) {
                const n = t[0];
                const r = e.slice(0, e.length - n.length);
                l[r] = n;
              } else {
                l[e] = "100%";
              }
            });
          const e = n.querySelectorAll("span.next-select").length;
          const t = Object.keys(l).length;
          if (t > e) {
            for (let n = 0; n < t - e; n++) {
              document
                .querySelector(
                  '[class="next-btn next-medium next-btn-normal add-new"]',
                )
                ?.click();
              await a.sleep(500);
            }
          }
          for (const [r, [i, s]] of Array.from(Object.entries(l)).entries()) {
            const e = i.trim().match(/^(.+?)[(\uff08](.+?)[)\uff09]$/);
            let t = "";
            let o = "";
            if (e) {
              t = e[1].trim();
              o = e[2].trim();
            } else {
              t = i;
              o = i;
            }
            await this.singleSelectAdvanced(
              t,
              n.querySelectorAll("span.next-select")[r],
              true,
            );
            await a.sleep(1000);
            if (
              !n
                .querySelectorAll("span.next-select")
                [r].querySelector("div.material-item em")
            ) {
              await this.singleSelectAdvanced(
                o,
                n.querySelectorAll("span.next-select")[r],
                true,
              );
            }
            await a.sleep(1000);
            n.querySelectorAll("span.next-select")[r]?.click();
            const l = s.match(/(\d+(\.\d+)?)/)[0];
            a.writeInput(
              n.querySelectorAll(
                "span.next-input.next-medium.fusion-input input",
              )[r],
              l,
            );
            await a.sleep(500);
          }
        } else if (t.movingConfig?.properties == "3") {
          const e = n.querySelector("span.next-select");
          e?.click();
          const t = document
            .querySelector("div.sell-o-select-options")
            ?.querySelector("div.options-content");
          if (t) {
            const e = t.querySelector("div.options-item");
            e?.click();
          }
          const r = n.querySelector(
            "span.next-input.next-medium.fusion-input input",
          );
          if (r) {
            a.writeInput(r, "100");
          }
          await a.sleep(500);
        }
      }
      const u = document.getElementById("struct-cccCertify");
      if (u) {
        const t =
          u
            .querySelector(".sell-component-info-wrapper-label")
            ?.textContent?.trim() || "";
        const n = a.findSimilarStr(Object.keys(e), t);
        if (n != null) {
          const t = u.querySelector("input");
          if (t) {
            a.writeInput(t, e[n]);
          }
        }
      }
    } catch (n) {
      throw n;
    }
  }
  _resolveSelectOptionsContainer(e) {
    const t = (e) => {
      if (!e) {
        return false;
      }
      const t = window.getComputedStyle(e);
      if (t.display === "none" || t.visibility === "hidden") {
        return false;
      }
      const n = e.getBoundingClientRect();
      return n.width > 0 && n.height > 0;
    };
    const n = Array.from(
      document.querySelectorAll("div.next-overlay-wrapper.opened"),
    );
    const r = n
      .flatMap((e) =>
        Array.from(e.querySelectorAll("div.sell-o-select-options")),
      )
      .filter((e) => t(e));
    if (!r.length) {
      return null;
    }
    const i = e?.querySelector("input[role='combobox'], input");
    const s = i?.getAttribute?.("data-spm-anchor-id") || "";
    if (s) {
      const e = r.find(
        (e) => (e.getAttribute("data-spm-anchor-id") || "") === s,
      );
      if (e) {
        return e;
      }
    }
    if (i) {
      const e = i.getBoundingClientRect();
      let t = null;
      let n = Number.POSITIVE_INFINITY;
      for (const i of r) {
        const r = i.getBoundingClientRect();
        const s = r.top >= e.top ? r.top - e.top : 10000;
        const a = Math.abs(r.left - e.left);
        const o = s * 10 + a;
        if (o < n) {
          n = o;
          t = i;
        }
      }
      if (t) {
        return t;
      }
    }
    return r[r.length - 1] || null;
  }
  async fillFoodSecurity(e) {
    try {
      const t = document.getElementById("food-security-card");
      if (!t) {
        return;
      }
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在填充食品安全信息...",
        true,
      );
      const n = document
        .getElementById("sell-field-tmallBarcode")
        ?.querySelector("input");
      if (n) {
        a.writeInput(n, "0000000000000");
      }
      const r = document.querySelectorAll(
        "#foodInfo-card div.com-struct:not(.hidden)",
      );
      for (const i of r) {
        if (i.querySelector(".next-input")) {
          const t = i.querySelector(
            ".sell-component-info-wrapper-label",
          ).textContent;
          const n =
            t === "保质期" ? e.base_attr[t]?.replace("天", "") : e.base_attr[t];
          if (n) {
            a.writeInput(i.querySelector(".next-input input"), n);
          }
        }
      }
      this.addSuccessStep("食品安全信息", "食品安全信息填充成功");
    } catch (t) {
      this.addErrorStep("食品安全信息", t.message, true);
      throw t;
    }
  }
  async fillDescription(e) {
    try {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在填充图文描述...",
        true,
      );
      const t = Array.isArray(e.main_img_mobile)
        ? e.main_img_mobile.filter(Boolean)
        : [];
      const n = !!document.getElementById("struct-threeToFourImages");
      if (n && t.length > 0) {
        await this.fillThreeToFourMainImg(e);
      } else {
        a.findElementByText("button", "从1:1主图裁剪")?.click();
        await a.waitElementRemoved(
          () =>
            document.querySelector(
              ".next-loading.next-open.next-loading-inline",
            ),
          10,
        );
        this.addSuccessStep("裁剪3:4主图", "从1:1主图裁剪3:4主图成功");
      }
      if (e.video_url && e.video_radio) {
        a.findElementByText(
          "span",
          "上传视频",
          document.querySelector("#struct-auctionVideos"),
        )?.click();
        const t = await this.uploadVideoViaIframe(e.video_url, e.goods_id);
        if (t?.success) {
          this.addSuccessStep("上传商品视频", "商品视频上传成功");
        } else {
          const e = t?.message || "视频下载失败：链接已失效";
          this.addErrorStep("上传商品视频", e, false);
          await this._closeTmallVideoSelectorDialogSafe(
            "视频上传失败后关闭弹窗",
          );
        }
      }
      await this.fillGuideImg(e);
      await this._dismissOpenOverlaysForNextStep(
        "fillDescription: 导购结束与详情图之间",
      );
      await a.sleep(1000);
      if (this.isDetailImageUploadEnabled(e)) {
        await this.fillDetailImg(e);
        this.addSuccessStep(
          "回填详情图片",
          `成功回填${(e.detail_img || []).length}张详情图`,
        );
      } else {
        this.addSuccessStep("回填详情图片", "配置为不上传详情图，已跳过");
      }
    } catch (t) {
      this.addErrorStep("填充图文描述", t.message, true);
      throw t;
    }
  }
  async _closeTmallVideoSelectorDialogSafe(e = "") {
    try {
      const e = Array.from(
        document.querySelectorAll(
          'div.next-overlay-wrapper.opened div[role="dialog"].next-dialog',
        ),
      );
      if (!e.length) {
        return;
      }
      const t = e.find((e) => {
        const t = (
          e.querySelector(".media-video-plug-header-title")?.textContent || ""
        ).trim();
        const n = e.querySelector("iframe.select-image-page");
        const r = String(n?.getAttribute("src") || "");
        return (
          t.includes("选择视频") ||
          r.includes("videoSelector.htm") ||
          e.classList.contains("wde-select-sucai")
        );
      });
      if (!t) {
        return;
      }
      const n =
        t.querySelector('a.next-dialog-close[role="button"]') ||
        t.querySelector(".next-dialog-close");
      if (n) {
        n.click();
        await a.sleep(120);
      }
    } catch (t) {}
  }
  async fillGuideImg(e) {
    const t = document.getElementById("struct-guideImageGroup");
    if (!t) {
      return;
    }
    const n = 2;
    const r = 10000;
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在填充导购素材...",
      true,
    );
    t.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    await a.sleep(500);
    const i = `${e.goods_id}_main_img`;
    const s = ["struct-verticalImage", "struct-whiteBgImage"];
    for (const a of s) {
      const e = document.getElementById(a);
      if (e) {
        e.querySelector("div.image-empty");
        e.querySelector(".image-list img");
      } else {
      }
    }
    const o = (e) => !!e.querySelector(".image-list img");
    const l = async (e, t) => {
      const s = document.getElementById(e);
      if (!s) {
        return;
      }
      if (o(s)) {
        return;
      }
      let l = null;
      for (let u = 1; u <= n; u++) {
        if (u > 1) {
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(1000);
        }
        const e = o(s);
        const n = s.querySelector("div.image-empty");
        if (e) {
          return;
        }
        if (!n) {
          return;
        }
        try {
          n.click();
          await a.sleep(1000);
          let e = false;
          for (let t = 0; t < 10; t++) {
            if (document.querySelector(".next-overlay-wrapper.opened")) {
              e = true;
              break;
            }
            await a.sleep(500);
          }
          if (!e) {
            throw new Error(`${t}选择弹窗未弹出`);
          }
          await this.selectAndFillImages(
            i,
            1,
            async () => {
              await a
                .waitElementRemoved(
                  () => s.querySelector("div.image-empty"),
                  15,
                )
                .catch(() => {});
            },
            {
              step: t,
              total: 1,
              already: 0,
            },
            null,
            r,
          );
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(500);
          o(s);
          await a.sleep(500);
          return;
        } catch (c) {
          l = c;
          const e = o(s);
          if (e) {
            return;
          }
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(1000);
        }
      }
      throw l;
    };
    await l("struct-verticalImage", "商品长图");
    await l("struct-whiteBgImage", "透明素材图");
    await this._dismissOpenOverlaysForNextStep(
      "导购全部槽位结束，避免素材 iframe 残留",
    );
  }
  async fillDetailImg(e) {
    const t = 3;
    const n = 90000;
    if (!this.isDetailImageUploadEnabled(e)) {
      return;
    }
    const r = (Array.isArray(e.detail_img) ? e.detail_img : []).filter(
      (e) => typeof e === "string" && !e.toLowerCase().endsWith(".gif"),
    );
    const i = `${e.goods_id}_detail_img`;
    const s = r.length;
    const o = () =>
      document.querySelectorAll("#lite-decoration-editor img.image-item")
        .length;
    const l = async () => {
      const e =
        document
          .getElementById("lite-decoration-editor")
          ?.querySelectorAll("#panel_edit button") || [];
      for (const t of e) {
        if (t.innerText.trim() === "清空") {
          t.click();
          await a.sleep(300);
          const e = document.querySelector(
            "div.next-overlay-wrapper.opened .next-dialog-quick button.next-btn-primary",
          );
          if (e) {
            e.click();
            await a.sleep(1000);
          }
          break;
        }
      }
    };
    if (r.length === 0) {
      return;
    }
    const c =
      document
        .getElementById("lite-decoration-editor")
        ?.querySelectorAll("#panel_edit button") || [];
    if (c && c.length > 0) {
      await l();
    }
    let u = null;
    for (let p = 1; p <= t; p++) {
      const e = o();
      if (e >= s) {
        return;
      }
      if (p > 1 && e > 0) {
        await l();
        await a.sleep(500);
      }
      if (p > 1) {
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(1000);
      } else {
        await this._dismissOpenOverlaysForNextStep(
          "fillDetailImg 首次尝试前（接在导购之后）",
        );
      }
      let t = null;
      try {
        this.progressPopup.showCenterDialog(
          "天猫搬家",
          p === 1 ? "正在回填详情图..." : `正在回填详情图（第${p}次尝试）...`,
          true,
        );
        const e = document.getElementById("lite-decoration-editor");
        if (e) {
          e.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
          await a.sleep(500);
        }
        const l = a.findElementByText(
          "div",
          "图片",
          document.getElementById("lite-decoration-editor"),
        );
        if (!l) {
          throw new Error("未找到详情图上传按钮");
        }
        l.click();
        await a.sleep(1500);
        let c = false;
        for (let t = 0; t < 10; t++) {
          if (document.querySelector(".next-overlay-wrapper.opened")) {
            c = true;
            break;
          }
          await a.sleep(500);
        }
        if (!c) {
          throw new Error("详情图选择弹窗未弹出");
        }
        const u = {
          detected: false,
          handled: false,
        };
        t = setInterval(async () => {
          if (u.handled) {
            return;
          }
          const e = a.findElementByText(
            "span.img-crop-dialog-title",
            "长图分割",
            document,
            false,
          );
          if (e && !u.detected) {
            u.detected = true;
            const e = a.findElementByText("button", "确认全部分割");
            if (e) {
              e.click();
              await a
                .waitElementRemoved(
                  () =>
                    a.findElementByText(
                      "span.img-crop-dialog-title",
                      "长图分割",
                      document,
                      false,
                    ),
                  10,
                )
                .catch(() => {});
              u.handled = true;
            } else {
              u.detected = false;
            }
          }
        }, 500);
        await this.selectAndFillImages(
          i,
          r.length,
          async () => {
            await a.sleep(2000);
          },
          {
            step: "详情图",
            total: r.length,
            already: 0,
          },
          u,
          n,
          false,
          {
            checkFn: () => o() >= s,
            intervalMs: 1500,
          },
        );
        clearInterval(t);
        await a.sleep();
        return;
      } catch (d) {
        u = d;
        if (t) {
          clearInterval(t);
        }
        const e = o();
        if (e >= s) {
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(500);
          return;
        }
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(1000);
      }
    }
    throw u;
  }
  changeImgSize(e, t, n) {
    return new Promise((r) => {
      let i = new Image();
      i.src = URL.createObjectURL(e);
      i.onload = async () => {
        const e = document.createElement("canvas");
        const s = e.getContext("2d");
        e.width = t;
        e.height = n;
        s.fillStyle = "white";
        s.fillRect(0, 0, t, n);
        const a = Math.min(t / i.width, n / i.height);
        const o = i.width * a;
        const l = i.height * a;
        const c = (t - o) / 2;
        const u = (n - l) / 2;
        s.drawImage(i, c, u, o, l);
        const d = await new Promise((t) => {
          e.toBlob(t, "image/jpeg", 0.9);
        });
        r(d);
      };
    });
  }
  async singleSelect(e, t) {
    t.click();
    await a.sleep(500);
    const n = t.querySelector(
      "span.next-select-clear, i.next-input-clear-icon",
    );
    if (n) {
      n.click();
      await a.sleep(300);
    }
    if (!e) {
      t.click();
      await a.sleep(100);
      return;
    }
    const r = await a.waitForElement(() =>
      document.querySelector("div.sell-o-select-options"),
    );
    const i = r.querySelector("input");
    if (i) {
      a.writeInput(i, e);
    }
    const s = r.querySelector("div.options-content");
    await a.autoScrollToBottom(s);
    const o = a.findElementByText("div.options-item", e, s);
    if (o) {
      o.click();
      await a.sleep(100);
    } else {
      t.click();
      await a.sleep(100);
    }
  }
  async multipleSelect(e, t) {
    t.click();
    await a.sleep(500);
    const n = t.querySelector(
      "span.next-select-clear, i.next-input-clear-icon",
    );
    if (n) {
      n.click();
      await a.sleep(100);
    }
    if (!e) {
      t.click();
      await a.sleep(100);
      return;
    }
    const r = await a.waitForElement(() =>
      document.querySelector("div.sell-o-select-options"),
    );
    for (const i of e) {
      const e = r.querySelector("input");
      a.writeInput(e, i);
      const t = r.querySelector("div.options-content");
      await a.autoScrollToBottom(t);
      const n = a.findElementByText("div.options-item", i, t);
      if (n) {
        n.click();
        await a.sleep(100);
      }
    }
    t.click();
    await a.sleep(100);
  }
  hasMainPageSaleProp() {
    const e = document.getElementById("struct-saleProp");
    if (!e) {
      return false;
    }
    const t = e.querySelector('[id^="struct-p-"], [id^="sell-field-p-"]');
    return (
      !!t &&
      (!!e.querySelector(".sell-sequential-checkbox") ||
        !!e.querySelector(".sell-color-item-container") ||
        !!e.querySelector(".operate-sale-props-hoc") ||
        !!e.querySelector(".sell-component-common-sale-props"))
    );
  }
  async fillSalesInformation(e, t = {}) {
    const n = t.skipSetPrices === true;
    await a.sleep();
    try {
      const t = this.getCatIdFromUrl();
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在预处理规格数据...",
        true,
      );
      const r = document.querySelector("div#struct-saleProp");
      if (r) {
        r.scrollIntoView({
          behavior: "smooth",
        });
      }
      const i = await this.preprocessSpec(e);
      e.skuSpec = i;
      await this._fillSkuData(e);
      const s = document.getElementById("sell-field-saleProp");
      const a = document.querySelector("div#struct-sku");
      const o = this.hasMainPageSaleProp();
      if (t === "50023733") {
        await this.fillMedicalCategoryForm(e, i);
      } else {
        if (t === "50012134") {
          await this.fillCategory50012134Form(e);
          return;
        }
        if (
          (s &&
            s.querySelectorAll("div.com-struct, div.common-wrap").length > 0) ||
          o
        ) {
          await this.fillStandardForm(e, i);
        } else if (t === "50019780") {
          await this.fillSpecialCategoryForm(e);
        } else if (a) {
          const t = await this.checkSkuFormType(e);
          if (t === null) {
            if (this.hasMainPageSaleProp()) {
              await this.fillStandardForm(e, i);
            } else {
              await this.fillSkuForm(e);
            }
          } else {
            e.skuSpec = t;
            await this.fillStandardSkuForm(e);
          }
        } else {
          await this.fillSimpleForm(e);
        }
      }
      if (!n) {
        await this.setPrices(e);
      }
    } catch (r) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        `❌ 错误: ${r.message}`,
        true,
      );
      throw r;
    }
  }
  async fillCategory50012134Form(e) {
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在填写规格数据...",
      true,
    );
    const t = this.cun();
    const n = t.find((e) => this._isCarSeriesSpecName(e)) || "适用车系";
    const r =
      t.find((e) => String(e).trim() === "颜色分类") ||
      t.find((e) => !this._isCarSeriesSpecName(e)) ||
      "颜色分类";
    this._normalizeCarSeriesSkuFor50012134(e, [n, r]);
    const i = e.sku_key || {};
    const s = Object.values(i).filter((e) => Array.isArray(e));
    const o = (e.sku_sort || []).findIndex((e) => this._isCarSeriesSpecName(e));
    const l = (e.sku_sort || []).findIndex((e) => String(e).trim() === r);
    const c = new Set();
    const u = new Set();
    s.forEach((e) => {
      const t = String(e?.[o] || "").trim();
      const n = String(e?.[l] || "").trim();
      if (t) {
        c.add(t);
      }
      if (n) {
        u.add(n);
      }
    });
    if (c.size === 0) {
      c.add("全部车系");
    }
    if (u.size === 0 && s.length > 0) {
      const e = String(s[0]?.[l >= 0 ? l : 0] || "").trim();
      if (e) {
        u.add(e);
      }
    }
    const d = {
      [n]: Array.from(c),
      [r]: Array.from(u),
    };
    e.skuSpec = d;
    const p = document.querySelector("#struct-saleProp");
    if (!p) {
      throw new Error("50012134: 未找到 #struct-saleProp");
    }
    const h = Array.from(p.querySelectorAll("div.com-struct, div.common-wrap"));
    const f = (e) => {
      const t = e?.querySelector(
        "span.sell-component-info-wrapper-label, span.props-label",
      );
      return String(t?.textContent || "").trim();
    };
    const m = h.find((e) => this._isCarSeriesSpecName(f(e)));
    const g = h.find((e) => f(e) === r);
    if (!m) {
      throw new Error(`50012134: 未找到车系规格容器(${n})`);
    }
    if (!g) {
      throw new Error(`50012134: 未找到颜色规格容器(${r})`);
    }
    const y = await this._selectCarSeriesValue(m, 0, "全部车系");
    if (!y) {
      throw new Error("50012134: 车系选择失败（全部车系）");
    }
    const _ = Array.isArray(d[r]) ? d[r] : [];
    for (let b = 0; b < _.length; b++) {
      const e = String(_[b] || "").trim();
      if (!e) {
        continue;
      }
      if (b > 0) {
        const e = g.querySelector(
          "ul.sell-color-item-container button.add:not([disabled]), button.add:not([disabled])",
        );
        if (e) {
          e.click();
          await a.sleep(200);
        }
      }
      let t = g.querySelectorAll(
        "li.sell-component-common-sale-props-option-item",
      )[b];
      if (!t && b > 0) {
        await a.sleep(200);
        t = g.querySelectorAll(
          "li.sell-component-common-sale-props-option-item",
        )[b];
      }
      if (!t) {
        throw new Error(`50012134: 未找到第${b + 1}行颜色输入行`);
      }
      const n = t.querySelector(
        'input[placeholder*="主色"], .color-dropdown-input input, div.input-with-warning input, div.color-sub-items input, span.color-sub-items input',
      );
      if (!n) {
        throw new Error(`50012134: 未找到第${b + 1}行颜色输入框`);
      }
      await this.setReactInputValue(n, e);
      await a.sleep(120);
    }
    if (e.sku_img && Object.keys(e.sku_img).length > 0) {
      const t = g.querySelector("div.sell-color-option-image-empty");
      if (t) {
        t.click();
        await a.sleep(600);
        const n = await a.waitForElement(
          () => document.querySelector("div.batch-fill-sku-image-dialog"),
          8,
          true,
        );
        if (n) {
          await this.fillSkuImagesInDialog(e, n);
          const t = a.findElementByInnerText("button", "确定", n, false);
          if (t) {
            t.click();
            await a.sleep(800);
          }
        }
      }
    }
    await a.sleep(800);
    const w = document.querySelectorAll(
      "div#struct-sku tbody tr, div#struct-sku .next-table-row, div#struct-sku .sell-new-sku-table-content tbody tr",
    );
    if (!w || w.length === 0) {
      throw new Error("50012134: 规格已填但SKU表格未生成");
    }
    await this._fillPriceAndInventory(e);
    await this._fillSkuSpecTableThenSearchImagesBatch(e, "50012134");
  }
  async fillMedicalCategoryForm(e, t) {
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在填充医药类目规格...",
      true,
    );
    try {
      const n = document.querySelector(
        "#struct-saleProp div.sell-component-sale-props",
      );
      if (!n) {
        throw new Error("未找到规格容器");
      }
      const r = Object.values(t)[0];
      if (!r || r.length === 0) {
        throw new Error("规格值列表为空");
      }
      for (let e = 0; e < r.length; e++) {
        const t = r[e];
        this.progressPopup.showCenterDialog(
          "天猫搬家",
          `填充规格 ${e + 1}/${r.length}: ${t}`,
          true,
        );
        if (e > 0) {
          const t = n.querySelector("button.add:not([disabled])");
          if (!t) {
            throw new Error(`未找到可点击的 + 按钮（第 ${e + 1} 个规格）`);
          }
          t.click();
          await a.sleep(200);
        }
        const i = n.querySelectorAll(
          "li.sell-component-common-sale-props-option-item",
        )[e];
        if (!i) {
          throw new Error(`未找到第 ${e + 1} 个规格行`);
        }
        await this._fillProductNameSelect(i, e);
        await this._fillQuantityInput(i, t, e);
      }
      await a.sleep(1000);
      await this._fillSkuPricesForMedical(e, r);
      await this._fillSkuStockForMedical(e);
      this.addSuccessStep(
        "填充医药类目规格",
        `成功填充${r.length}个规格及价格库存`,
      );
    } catch (n) {
      this.addErrorStep("填充医药类目规格", n.message, true);
      throw n;
    }
  }
  async _fillSkuPricesForMedical(e, t) {
    for (let n = 0; n < t.length; n++) {
      const r = t[n];
      let i = null;
      for (const [t, n] of Object.entries(e.sku_key)) {
        if (n.includes(r)) {
          i = t;
          break;
        }
      }
      if (!i) {
        throw new Error(`未找到规格值"${r}"对应的SKU key`);
      }
      const s = e.sku_price[i];
      if (!s || !s.price) {
        throw new Error(`未找到SKU key"${i}"对应的价格`);
      }
      const o = s.price;
      const l = document.querySelector(`td[id="${n}-skuPrice"] input`);
      if (!l) {
        throw new Error(`未找到第 ${n + 1} 行的价格输入框`);
      }
      await this.setReactInputValue(l, o);
      await a.sleep(200);
    }
  }
  async _fillSkuStockForMedical(e) {
    const t = e.inventory || "999";
    const n = document.querySelector("input#skuStock");
    if (!n) {
      throw new Error("未找到批量库存输入框");
    }
    await this.setReactInputValue(n, t);
    await a.sleep(300);
    const r = a.findElementByText(
      "button",
      "批量填写",
      document.querySelector(".button-set"),
      false,
    );
    if (!r) {
      throw new Error("未找到批量填写按钮");
    }
    r.click();
    await a.sleep(500);
  }
  async _fillProductNameSelect(e, t) {
    const n = e.querySelector("span.next-select.first-item");
    if (!n) {
      throw new Error(`第 ${t + 1} 行未找到产品名称下拉框`);
    }
    n.click();
    await a.sleep(300);
    const r = await a.waitForElement(
      () =>
        document.querySelector("div.next-overlay-wrapper.opened .options-item"),
      3,
      true,
    );
    r.click();
    await a.sleep(300);
  }
  async _fillQuantityInput(e, t, n) {
    const r = e.querySelector("div.fake-input-wrapper");
    if (!r) {
      throw new Error(`第 ${n + 1} 行未找到盒数输入框`);
    }
    const i = r.querySelector("div.overlay");
    if (!i) {
      throw new Error(`第 ${n + 1} 行未找到 overlay`);
    }
    i.click();
    await a.sleep(500);
    await a.waitForElement(
      () =>
        document.querySelector(
          "div.next-overlay-wrapper.opened div.sell-info.overlay-info",
        ),
      3,
      true,
    );
    const { quantity: s, unit: o } = this._extractQuantityAndUnit(t);
    const l = document.querySelector(
      'div.next-overlay-wrapper.opened div.sell-info.overlay-info input[placeholder*="数量"]',
    );
    if (!l) {
      throw new Error(`第 ${n + 1} 行未找到数量输入框`);
    }
    await this.setReactInputValue(l, s);
    await a.sleep(300);
    const c = document.querySelector(
      "div.next-overlay-wrapper.opened div.sell-info.overlay-info span.next-select",
    );
    if (!c) {
      throw new Error(`第 ${n + 1} 行未找到单位下拉框`);
    }
    c.click();
    await a.sleep(300);
    const u = document.querySelectorAll(
      "div.next-overlay-wrapper.opened .options-item",
    );
    const d = Array.from(u).find((e) => e.textContent.trim() === o);
    if (d) {
      d.click();
    } else {
      u[0].click();
    }
    await a.sleep(300);
    const p = document.querySelector(
      "div.next-overlay-wrapper.opened div.mask",
    );
    if (p) {
      p.click();
      await a.sleep(300);
    } else {
      const t = e.querySelector("span.sell-o-input.last-item input");
      if (t) {
        t.click();
        await a.sleep(300);
      }
    }
    await a.waitForElement(
      () => {
        const e = document.querySelector(
          "div.next-overlay-wrapper.opened div.sell-info.overlay-info",
        );
        return !e;
      },
      3,
      false,
    );
  }
  _extractQuantityAndUnit(e) {
    const t =
      /^(\d+)(盒|瓶|袋|包|箱|件|个|支|条|粒|片|板|组|套|只|张|本|册|卷|盘|罐|桶|听|管|枝|根|块|台|部|辆|架|把|副|双|对|批|打|令|刀|筒)装?$/;
    const n = e.match(t);
    if (n) {
      return {
        quantity: n[1],
        unit: n[2],
      };
    } else {
      return {
        quantity: "1",
        unit: "盒",
      };
    }
  }
  extractBrandAndTypeArray(e) {
    const t = [];
    if (!e) {
      return t;
    }
    const n = e.品牌 || e.brand;
    const r = ["国补备案型号", "型号", "商品编号", "货号", "model"];
    let i = [];
    for (const s of r) {
      if (e[s]) {
        const t = e[s].split(/[,，\s]+/).filter((e) => e.trim());
        i = i.concat(t);
      }
    }
    if (n && i.length > 0) {
      t.push({
        text: n,
        children: i.map((e) => ({
          text: e,
        })),
      });
    }
    return t;
  }
  lze(e) {
    const t = {
      毫米: "mm",
      厘米: "cm",
      米: "m",
      千米: "km",
      分米: "dm",
      纳米: "nm",
      微米: "um",
      英寸: "in",
      克: "g",
      千克: "kg",
      公斤: "kg",
      吨: "t",
      毫克: "mg",
      磅: "lb",
      瓦: "w",
      千瓦: "kw",
      毫瓦: "mw",
      匹: "hp",
      升: "l",
      毫升: "ml",
      立方米: "m³",
      个: "个",
      件: "件",
      盒: "盒",
      袋: "袋",
      片: "片",
      支: "支",
      粒: "粒",
      包: "包",
      块: "块",
      罐: "罐",
      瓶: "瓶",
    };
    if (t[e]) {
      return t[e];
    } else {
      return e;
    }
  }
  async AG(e, t, n = 5, r = 0.1, i = true) {
    let s = e;
    let o = null;
    while (1) {
      const e = s.innerText.split("\n");
      const n = s.querySelectorAll("div.options-item");
      if (e.findIndex((e) => e === `${t}`) !== -1 && i) {
        o = n[e.findIndex((e) => e === `${t}`)];
        break;
      }
      if (a.findSimilarStrIndex(e, `${t}`) !== null && !i) {
        o = n[a.findSimilarStrIndex(e, `${t}`)];
        break;
      }
      if (!(s.scrollTop + s.clientHeight < s.scrollHeight)) {
        break;
      }
      s.scrollTo({
        top: s.scrollHeight,
        behavior: "smooth",
      });
      await a.sleep(r * 1500);
    }
    const l = s.innerText.split("\n");
    const c = s.querySelectorAll("div.options-item");
    if (l.findIndex((e) => e === `${t}`) !== -1 && i) {
      o = c[l.findIndex((e) => e === `${t}`)];
    }
    if (!o && i) {
      await this.AG(e, t, n, r, false);
    }
    return o;
  }
  async y1(e, t, n = false, r = true, i = false) {
    try {
      t.click();
      const s = t.querySelector(
        "span.next-select-clear, i.next-input-clear-icon",
      );
      if (s) {
        s.click();
      }
      await a.waitForElement(
        () => document.querySelector("div.sell-o-select-options"),
        10,
        true,
      );
      const o = document.querySelector("div.sell-o-select-options");
      const l = o.querySelector("input");
      if (l) {
        await this.setReactInputValue(l, e);
      }
      await a.sleep(1000);
      const c = o.querySelector("div.options-content");
      if (c) {
        await this.autoScrollToBottom(c);
        const s = a.findElementByText("div.options-item", e, c, r);
        if (s) {
          s.click();
          await a.sleep(100);
        } else {
          const r = t.querySelector("input");
          if (r && r.readOnly && n) {
            if (l) {
              await this.setReactInputValue(l, "");
              await a.sleep(100);
            }
            await this.autoScrollToBottom(c);
            const t = c.innerText.split("\n");
            const n = a.findSimilarStrIndex(t, e);
            let r;
            r =
              n !== null
                ? c.querySelectorAll("div.options-item")[n]
                : c.querySelector("div.options-item");
            if (r) {
              r.click();
            }
          } else {
            if (n) {
              const e = i ? [""] : ["其他", "国产", "否", "无", ""];
              for (const t of e) {
                await this.setReactInputValue(l, t);
                await a.sleep(1000);
                const e = o.querySelector("div.options-item");
                if (e) {
                  e.click();
                  break;
                }
              }
            }
            t.click();
            await a.sleep(100);
          }
        }
      } else {
        if (n) {
          const e = i ? [""] : ["其他", "国产", "否", "无", ""];
          for (const t of e) {
            if (l) {
              await this.setReactInputValue(l, t);
              await a.sleep(1000);
            }
            const e = o.querySelector("div.options-item");
            if (e) {
              e.click();
              break;
            }
          }
        }
        t.click();
        await a.sleep(100);
      }
    } catch (s) {
      throw s;
    }
  }
  async fillStandardForm(e, t) {
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在填充标准表单规格...",
      true,
    );
    this.keyPositionArray = [];
    const n = await a.waitForElement(
      () => document.getElementById("sell-field-saleProp"),
      2,
      false,
    );
    const r = document.getElementById("struct-saleProp");
    const i =
      !!n &&
      !!(n.querySelectorAll("div.com-struct, div.common-wrap").length > 0);
    const s = this.hasMainPageSaleProp();
    const o = i ? n : r;
    if (i || s) {
      const s = i ? n : r || n;
      if (s) {
        s.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
      for (let [r, i] of Object.entries(t)) {
        if (r === "undefined") {
          continue;
        }
        let t = a.findElementByInnerText(
          "div.com-struct, div.common-wrap",
          new RegExp(`${r}(?:(d+))?(?:[一-龥a-zA-Z0-9]+)?`),
          n,
          false,
        );
        t ||= a.findElementByInnerText(
          "div.com-struct, div.common-wrap",
          new RegExp(`${r}(?:(d+))?(?:[一-龥a-zA-Z0-9]+)?`),
          document.getElementById("struct-saleProp"),
          false,
        );
        if (!t) {
          continue;
        }
        const s = o
          ? o.querySelectorAll("div.com-struct, div.common-wrap")
          : [];
        const l = Array.from(s).findIndex((e) => e === t);
        this.keyPositionArray.push({
          key: r,
          position: l,
          element: t,
        });
        await this.openSkuImgSwitch(t);
        t.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
        const c = t.querySelector(
          "div.sell-sequential-checkbox,div.sell-measurement-sale-props-item",
        );
        let u = -1;
        let d = false;
        let p = false;
        if (r === "机身颜色") {
          let e = t.querySelectorAll("li");
          while (e.length > 1) {
            const n = e[0].querySelector(
              "button.next-btn-text.color-delete-icon",
            );
            if (n) {
              n.click();
            }
            e = t.querySelectorAll("li");
          }
          await a.sleep(100);
        }
        for (let [n, o] of [...i].entries()) {
          this.progressPopup.showCenterDialog(
            "天猫搬家",
            `填充规格：${r}(${n + 1}/${i.length})`,
            true,
          );
          if (n !== 0) {
            const e = t.querySelectorAll("li.sell-size-option-item")[n];
            if (!e) {
              const e = t.querySelector(
                "button.add, button.size-option-add-btn",
              );
              if (e) {
                e.click();
              }
            }
          }
          if (this._isCarSeriesSpecName(r)) {
            if (this.getCatIdFromUrl() === "50012134") {
              let r = await this._selectCarSeriesValue(t, n, o);
              r ||= await this._selectCarSeriesValue(t, n, "全部车系");
              if (r && r !== o) {
                for (const t of Object.values(e.sku_key || {})) {
                  const e = t.indexOf(o);
                  if (e !== -1) {
                    t[e] = r;
                  }
                }
              }
              continue;
            }
            const r = t.querySelectorAll(
              "li.sell-component-common-sale-props-option-item",
            )[n];
            if (
              e.goods_url &&
              (e.goods_url.includes("detail.tmall.com") ||
                e.goods_url.includes("item.taobao.com"))
            ) {
              const e =
                /^(?<brand>(?:(?!\d+(?:-\d+)?[年款]).)+?)(?:\/?\s*(?<year>\d+(?:-\d+)?[年款])(?:\s*(?<other>.*))?)?$/;
              const t = o.match(e);
              let n;
              let i;
              let s;
              if (t && t.groups) {
                n = t.groups.brand?.trim();
                i = t.groups.year;
                s = t.groups.other?.trim();
                if (n) {
                  if (r.querySelectorAll("input")[0]) {
                    r.querySelectorAll("input")[0].dispatchEvent(
                      new Event("focus", {
                        bubbles: true,
                      }),
                    );
                  }
                  await a.waitForElement(
                    () =>
                      document.querySelector(
                        "div.next-overlay-wrapper.v2.opened div.SBSCascader",
                      ),
                    10,
                    true,
                  );
                  await this.setReactInputValue(
                    r.querySelectorAll("input")[0],
                    n,
                  );
                  await a.sleep(1500);
                  const e = document.querySelector(
                    "div.next-overlay-wrapper.v2.opened div.SBSCascader label",
                  );
                  if (e) {
                    e.click();
                  }
                }
                if (i) {
                  const e = r.querySelector("div.overlay");
                  if (e) {
                    e.click();
                  }
                  await a.sleep(100);
                  const t = document.querySelectorAll(
                    "div.next-overlay-wrapper.opened div.sell-info.overlay-info input",
                  );
                  const n =
                    /^(?<startYear>\d+)(?:-(?<endYear>\d+))?(?<unit>[年款])$/;
                  const s = i.match(n);
                  if (s && s.groups) {
                    const e = s.groups.startYear;
                    const n = s.groups.endYear;
                    const i = s.groups.unit;
                    await this.setReactInputValue(t[0], e);
                    await this.setReactInputValue(t[1], n);
                    await this.y1(i, t[2]);
                    await a.sleep(1000);
                    const o = r.querySelector("div.overlay");
                    if (o) {
                      o.click();
                    }
                  }
                }
                if (s) {
                  await this.setReactInputValue(
                    r.querySelectorAll("input")[2],
                    s,
                  );
                }
              }
            } else {
              const e = r.querySelectorAll("input")[2];
              await this.setReactInputValue(e, o);
            }
          } else if (
            this.getCatIdFromUrl() === "50023745" &&
            r === "产品名称"
          ) {
            const e = t
              .querySelectorAll(
                "li.sell-component-common-sale-props-option-item",
              )
              [n]?.querySelectorAll("input")[1];
            if (e) {
              await this.setReactInputValue(e, o);
            }
          } else if (
            ["50024116", "150704", "50012587", "50050367"].includes(
              this.getCatIdFromUrl(),
            ) &&
            ["适用平板电脑型号", "适用手机型号"].includes(r)
          ) {
            const r = this.extractBrandAndTypeArray(e.base_attr);
            if (!r || r.length === 0) {
              continue;
            }
            let i = null;
            let s = null;
            let l = null;
            const c = o
              .replaceAll(" ", "")
              .toLowerCase()
              .replace(/[【】()\[\]{}（）]/g, "");
            for (const e of r) {
              if (e.children && e.children.length !== 0) {
                for (const t of e.children) {
                  const n = t.text || "";
                  const r = n
                    .replaceAll(" ", "")
                    .toLowerCase()
                    .replace(/[【】()\[\]{}（）]/g, "");
                  if (r === c) {
                    i = e.text;
                    s = n;
                    l = "exact";
                    break;
                  }
                }
                if (l === "exact") {
                  break;
                }
              }
            }
            if (!l) {
              for (const e of r) {
                if (e.children && e.children.length !== 0) {
                  for (const t of e.children) {
                    const n = t.text || "";
                    const r = n
                      .replaceAll(" ", "")
                      .toLowerCase()
                      .replace(/[【】()\[\]{}（）]/g, "");
                    if (r.includes(c) || c.includes(r)) {
                      i = e.text;
                      s = n;
                      l = "similar";
                      break;
                    }
                  }
                  if (l === "similar") {
                    break;
                  }
                }
              }
            }
            if (!i || !s) {
              continue;
            }
            const u = t.querySelectorAll(
              "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
            );
            if (!u[n]) {
              continue;
            }
            u[n].click();
            await a.sleep(300);
            let d = document.querySelectorAll(
              "div.cascader-card li[role='option']",
            );
            if (!d || d.length === 0) {
              u[n].click();
              await a.sleep(300);
              d = document.querySelectorAll(
                "div.cascader-card li[role='option']",
              );
            }
            if (!d || d.length === 0) {
              continue;
            }
            const p = document.querySelector("div.cascader-card");
            if (!p) {
              continue;
            }
            const h = p.querySelectorAll("li[role='option']");
            const f = Array.from(h).map((e) => e.textContent?.trim() || "");
            const m = i
              .replaceAll(" ", "")
              .toLowerCase()
              .replace(/[【】()\[\]{}（）]/g, "");
            let g = -1;
            g = f.findIndex(
              (e) =>
                e
                  .replaceAll(" ", "")
                  .toLowerCase()
                  .replace(/[【】()\[\]{}（）]/g, "") === m,
            );
            if (g === -1) {
              g = f.findIndex((e) => {
                const t = e
                  .replaceAll(" ", "")
                  .toLowerCase()
                  .replace(/[【】()\[\]{}（）]/g, "");
                return t.includes(m) || m.includes(t);
              });
            }
            if (g === -1) {
              document.body.dispatchEvent(
                new MouseEvent("mousedown", {
                  bubbles: true,
                  cancelable: true,
                }),
              );
              await a.sleep(200);
              continue;
            }
            h[g].click();
            await a.sleep(400);
            const y = document.querySelectorAll(
              "div.next-overlay-wrapper.v2.opened div.cascader-card:nth-child(2) ul li[role='option'][aria-checked='false']",
            );
            if (y.length === 0) {
              document.body.dispatchEvent(
                new MouseEvent("mousedown", {
                  bubbles: true,
                  cancelable: true,
                }),
              );
              await a.sleep(200);
              continue;
            }
            const _ = s
              .replaceAll(" ", "")
              .toLowerCase()
              .replace(/[【】()\[\]{}（）]/g, "");
            let w = null;
            let b = null;
            for (const e of Array.from(y)) {
              const t = e.innerText.trim();
              const n = t
                .replaceAll(" ", "")
                .toLowerCase()
                .replace(/[【】()\[\]{}（）]/g, "");
              if (n === _) {
                w = e;
                break;
              }
            }
            if (!w) {
              for (const e of Array.from(y)) {
                const t = e.innerText.trim();
                const n = t
                  .replaceAll(" ", "")
                  .toLowerCase()
                  .replace(/[【】()\[\]{}（）]/g, "");
                if (n.includes(_) || _.includes(n)) {
                  b = e;
                  break;
                }
              }
            }
            const v = w || b;
            if (v) {
              const t = v.innerText.trim();
              const n = v.querySelector("span.next-checkbox input");
              if (n) {
                n.click();
              }
              for (const r of Object.values(e.sku_key)) {
                const e = r.indexOf(o);
                if (e !== -1) {
                  r[e] = t;
                }
              }
            }
            await a.sleep(300);
            document.body.dispatchEvent(
              new MouseEvent("mousedown", {
                bubbles: true,
                cancelable: true,
              }),
            );
            await a.sleep(300);
          } else if (t.querySelector("li.sell-size-option-item")) {
            const r =
              /(\d+\/\d+[A-Z])|([0-9]*[SMLX]+)|(\d+(?:mm|cm))|(\d+(?:\.\d+)?码)|(内长\d+(?:\.\d+)?cm)|(\d+)|(均码)/;
            const s = o.match(r);
            const l = s ? s[0] : null;
            if (l) {
              for (let e = 1; e < s.length; e++) {
                if (s[e] !== undefined) {
                  if (d && e !== u) {
                    p = true;
                  } else {
                    u = e;
                    d = true;
                    p = false;
                  }
                }
              }
              if (p) {
                e.sku_key = Object.fromEntries(
                  Object.entries(e.sku_key).filter(
                    ([t, n]) =>
                      !n.find((e) => e === o) || (delete e.sku_price[t], false),
                  ),
                );
                continue;
              }
              for (const t of Object.values(e.sku_key)) {
                const e = t.indexOf(o);
                if (e !== -1) {
                  t[e] = l;
                }
              }
              const c = t
                .querySelectorAll("li.sell-size-option-item")
                [n]?.querySelector("input");
              if (n === 0 && c) {
                const e = c.closest(
                  ".sell-size-sale-props-standard-size-input",
                );
                if (e) {
                  e.click();
                }
                await a.sleep(300);
                const t = await a.waitForElement(
                  () =>
                    document.querySelector(
                      "div.next-overlay-wrapper.v2.opened div.sell-size-sale-props-standard-size-popup",
                    ),
                  3,
                  false,
                );
                if (t) {
                  const e = [];
                  for (const t of i) {
                    const n = t.match(r);
                    if (n) {
                      e.push(n[0]);
                    }
                  }
                  const n = [
                    ...t.querySelectorAll(
                      "ul.size-group-panel li.sell-size-group-item",
                    ),
                  ];
                  let s = null;
                  let o = 0;
                  for (const r of n) {
                    r.querySelector("span.group-item-text").click();
                    await a.sleep(150);
                    const n = [
                      ...t.querySelectorAll(
                        "div.size-content-list span.next-checkbox-label",
                      ),
                    ];
                    const i = e.filter((e) =>
                      n.some((t) => t.textContent.trim() === e),
                    ).length;
                    if (i > o) {
                      o = i;
                      s = r;
                    }
                    if (i === e.length) {
                      break;
                    }
                  }
                  if (o > 0 && s) {
                    s.querySelector("span.group-item-text").click();
                    await a.sleep(150);
                    let n = 0;
                    for (const i of e) {
                      const e = [
                        ...t.querySelectorAll(
                          "div.size-content-list span.next-checkbox-label",
                        ),
                      ].find((e) => e.textContent.trim() === i);
                      if (e) {
                        e.click();
                        n++;
                      }
                    }
                    s.querySelector("span.group-item-text")?.getAttribute(
                      "title",
                    );
                    const r = t.querySelector("button.submit-btn");
                    if (r) {
                      r.click();
                      await a.sleep(400);
                      const e = document.querySelector(
                        "div#sell-size-sale-props-popup-confirm-dlg-id",
                      );
                      if (e) {
                        const t = e.querySelector(
                          "button.next-btn-primary.next-dialog-btn",
                        );
                        if (t) {
                          t.click();
                          await a.sleep(300);
                        }
                      }
                      await a
                        .waitElementRemoved(
                          () =>
                            document.querySelector(
                              "div.next-overlay-wrapper.v2.opened div.sell-size-sale-props-standard-size-popup",
                            ),
                          5,
                        )
                        .catch(() => {});
                      await a.sleep(300);
                    }
                  } else {
                    const e = t.querySelector("button.next-btn-normal");
                    if (e) {
                      e.click();
                    } else {
                      document.body.dispatchEvent(
                        new MouseEvent("mousedown", {
                          bubbles: true,
                          cancelable: true,
                        }),
                      );
                    }
                    await a.sleep(200);
                  }
                }
              }
              if (c) {
                this.setReactInputValue(c, l);
              }
              const h = document.querySelector(
                "div.next-overlay-wrapper.v2.opened",
              );
              if (h) {
                h.remove();
              }
              await a.sleep(200);
            }
          } else if (c && !c.querySelector("span.next-input")) {
            if (t.querySelector("span.next-input input")) {
              const e = [...c.querySelectorAll("span.normal-content")].some(
                (e) => e.innerText.trim() === String(o).trim(),
              );
              if (!e) {
                const e = t.querySelector("span.next-input input");
                if (e) {
                  this.setReactInputValue(e, o);
                  const n = a.findElementByInnerText(
                    "button",
                    "添加",
                    t,
                    false,
                  );
                  if (n) {
                    n.click();
                  }
                }
              }
            } else {
              const n =
                t
                  .querySelector("div.sequential-checkbox-wrap")
                  ?.innerText?.split("\n") || [];
              const i = String(o).trim();
              let s = null;
              if (r === "尺码") {
                for (let e = 0; e < n.length; e++) {
                  const t = n[e];
                  if (
                    t != null &&
                    String(t).trim() !== "" &&
                    String(t).trim().toUpperCase() === i.toUpperCase()
                  ) {
                    s = t;
                    break;
                  }
                }
              }
              if (s == null) {
                s = i.toUpperCase();
                for (let e = 0; e < n.length; e++) {
                  let t = "";
                  let i = "";
                  const a = n[e].toUpperCase().trim();
                  if (s.length > a.length) {
                    t = s;
                    i = a;
                  } else {
                    t = a;
                    i = s;
                  }
                  if (r === "尺码") {
                    if (this._sizeMatch(t, i)) {
                      s = n[e];
                      break;
                    }
                  } else if (t.includes(i)) {
                    s = n[e];
                    break;
                  }
                }
              }
              const l = String(s).trim();
              const u =
                [...c.querySelectorAll("span.normal-content")].find(
                  (e) => e.innerText.trim() === l,
                ) || null;
              if (u) {
                const t = u.closest(".sell-sequential-checkbox-content");
                const n =
                  t?.querySelector("input.next-checkbox-input") ||
                  t?.querySelector("input[type='checkbox']");
                const r = n ? n.getAttribute("aria-checked") : null;
                const i = r === "true" || r === "1";
                if (
                  n &&
                  !i &&
                  (n.click(), await a.sleep(80), s !== "" && s !== o)
                ) {
                  for (const t of Object.values(e.sku_key)) {
                    const e = t.indexOf(o);
                    if (e !== -1) {
                      t[e] = s;
                    }
                  }
                  const n = t?.querySelector("span.remark-input input");
                  const r = o
                    .replace(s, "")
                    .replace(/([()\[\]{}])/g, "\\$1")
                    .trim();
                  if (n && r !== "") {
                    this.setReactInputValue(n, r);
                  }
                }
              }
            }
            if (n === i.size - 1) {
              const t = c.querySelectorAll(
                "div.sell-sequential-checkbox-content label[class*='checked']",
              );
              const n = new Set();
              const s = Array.from(t).map((e) => e.textContent?.trim());
              for (let e = 0; e < s.length; e++) {
                const t = s[e];
                const r = [...i].findIndex((e) => e.includes(t));
                if (r !== -1) {
                  n.add([...i][r]);
                }
              }
              e.skuSpec[r] = n;
            }
          } else if (
            c &&
            c.querySelector("span.next-input") &&
            !c.querySelector("div.overlay")
          ) {
            const e = c.querySelectorAll("span.alias-input input").item(n);
            if (e) {
              this.setReactInputValue(e, o);
            }
            const t = c.querySelectorAll("input[type='checkbox']").item(n);
            if (t) {
              t.click();
            }
          } else if (t.querySelector("div.fake-input-wrapper")) {
            const i = t
              .querySelectorAll("div.fake-input-wrapper > div.overlay")
              .item(n);
            if (i) {
              i.click();
              const s = await a.waitForElement(
                () => document.querySelector("div.drop-down-wrap"),
                2,
                false,
              );
              if (s) {
                const l = s.querySelectorAll("span.next-input input").length;
                if (l === 2) {
                  const e = /(\d+(?:\.\d+)?)([^0-9\s].*?)(?=\s|$|\d\D)/;
                  const r = o?.match(e);
                  if (r) {
                    const e = r[1];
                    const i = s.querySelector("span.next-input input");
                    if (i) {
                      this.setReactInputValue(i, e);
                    }
                    const l = r[2];
                    const c = s.querySelector("span.next-select-single");
                    if (c) {
                      c.click();
                      const e = await a.waitForElement(
                        () =>
                          document.querySelector("div.sell-o-select-options"),
                        2,
                        false,
                      );
                      if (e) {
                        const t = e.querySelector("input");
                        if (t) {
                          this.setReactInputValue(t, l);
                        }
                        const n = e.querySelector("div.options-content");
                        if (n) {
                          await this.autoScrollToBottom(n);
                          let e = a.findElementByText(
                            "div.options-item",
                            l,
                            n,
                            false,
                          );
                          if (!e) {
                            const t = this.lze(l);
                            e = a.findElementByText(
                              "div.options-item",
                              t,
                              n,
                              false,
                            );
                          }
                          if (!e) {
                            const t = a.findSimilarStrIndex(
                              n.innerText.split("\n"),
                              l,
                            );
                            if (t !== null) {
                              e = n.querySelectorAll("div.options-item")[t];
                            }
                          }
                          if (e) {
                            e.click();
                            await a.sleep(100);
                          }
                        }
                      }
                    }
                    const u = o?.replace(r[1], "")?.replace(r[2], "")?.trim();
                    if (u) {
                      const e = t
                        .querySelectorAll("span.sell-o-input input")
                        .item(n);
                      if (e) {
                        this.setReactInputValue(e, u);
                      }
                    }
                  }
                  i.click();
                  await a.sleep(500);
                } else if (l > 2) {
                  const t =
                    /(?<length>\d+(?:\.\d+)?)\s*(?<sep>[x*×])\s*(?<width>\d+(?:\.\d+)?)(?:\s*\k<sep>\s*(?<height>\d+(?:\.\d+)?))?\s*(?<unit>[a-zA-Z\u4e00-\u9fa5]+)/;
                  const n = o?.match(t);
                  if (!n) {
                    i.click();
                    await a.sleep(300);
                    continue;
                  }
                  {
                    const {
                      length: t,
                      width: r,
                      height: i,
                      unit: l,
                    } = n.groups;
                    for (const s of Object.values(e.sku_key)) {
                      if (s.find((e) => e === o)) {
                        s[s.indexOf(o)] = n[0];
                      }
                    }
                    const c = [t, r];
                    if (i !== undefined) {
                      c.push(i);
                    }
                    c.forEach((e, t) => {
                      const n = s.querySelectorAll("input").item(t);
                      if (n) {
                        this.setReactInputValue(n, e);
                      }
                    });
                    const u = s.querySelector("span.next-select-single");
                    if (u) {
                      u.click();
                      let e = a.findElementByText(
                        "div.info-content",
                        l,
                        document.querySelector(
                          "div.next-overlay-wrapper:not([style='display: none;']) div.next-select-popup-wrap",
                        ),
                        false,
                      );
                      if (!e) {
                        const t = this.lze(l);
                        e = a.findElementByText(
                          "div.info-content",
                          t,
                          document.querySelector(
                            "div.next-overlay-wrapper:not([style='display: none;']) div.next-select-popup-wrap",
                          ),
                          false,
                        );
                      }
                      if (e) {
                        e.click();
                      }
                    }
                  }
                  i.click();
                  await a.sleep(500);
                  const l = i
                    .closest("div.next-input.next-medium")
                    ?.querySelector("input")?.value;
                  if (l && l !== o) {
                    const t = e.skuSpec[r];
                    if (t && t?.has(o)) {
                      const n = Array.from(t);
                      const i = n.indexOf(o);
                      if (i !== -1) {
                        n[i] = l;
                        e.skuSpec[r] = new Set(n);
                      }
                    }
                    for (const [n, r] of e.beforeSkuKey) {
                      const t = JSON.parse(r);
                      const i = t.indexOf(o);
                      if (i !== -1) {
                        t[i] = l;
                        e.beforeSkuKey.set(n, JSON.stringify(t));
                      }
                    }
                  }
                }
              }
            }
          } else if (
            t.querySelector("span.next-select-single.next-no-search")
          ) {
            const e = await a.waitForElement(
              () => t.querySelectorAll("span.next-select-single"),
              2,
              false,
            );
            if (
              e &&
              (await this._selectDropdownOption(o, e.item(n), false),
              !t.querySelector("em"))
            ) {
              const r =
                /(\d+(?:\.\d+)?(?:G))|(\d+(?:\.\d+)?)(?:[*x](\d+(?:\.\d+)?)){1,2}(?:cm)?|(\d+(?:\.\d+)?)(个)|(\d+(?:\.\d+)?)(英寸)|(\d+(?:\.\d+)?)(?:#|号)/i;
              const i = o.match(r);
              if (i) {
                const r = i
                  .slice(1)
                  .filter((e) => e !== undefined)
                  .filter((e) => /^\d+(\.\d+)?$/.test(e));
                for (const i of r) {
                  await this._selectDropdownOption(i, e.item(n), false, false);
                  if (t.querySelector("em")) {
                    break;
                  }
                }
              }
            }
          } else if (t.querySelector("span.next-select-single")) {
            const e = await a.waitForElement(
              () => t.querySelectorAll("span.next-select-single"),
              2,
              false,
            );
            if (e) {
              await this._selectDropdownOption(o, e.item(n), false);
              const t =
                /(\d+(?:\.\d+)?)(?:[*x](\d+(?:\.\d+)?)){1,2}(?:cm)?|(\d+(?:\.\d+)?)(个)|(\d+(?:\.\d+)?)(英寸)|(\d+(?:\.\d+)?)(?:#|号)/i;
              const r = o.match(t);
              if (r) {
                r.slice(1)
                  .filter((e) => e !== undefined)
                  .filter((e) => /^\d+(\.\d+)?$/.test(e))
                  .forEach(async (t) => {
                    await this._selectDropdownOption(
                      t,
                      e.item(n),
                      false,
                      false,
                    );
                  });
              }
            }
          } else {
            const e = t.querySelectorAll(
              "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
            );
            const i = t.querySelectorAll("span.color-item-remark input");
            const s = e.item(n);
            if (s) {
              let e = true;
              if (i.length > 0) {
                const e = o?.split("   ");
                const t = e ? e[0] : o;
                const r = e && e.length > 1 ? e.slice(1).join(" ") : "";
                await this.setReactInputValue(s, t.replaceAll("   ", " "));
                if (r && r !== "") {
                  const e = i.item(n);
                  if (e) {
                    await this.setReactInputValue(e, r);
                  }
                }
              } else {
                await this.setReactInputValue(s, o);
              }
              await a.sleep(100);
              const l = t.querySelectorAll(
                "li.sell-component-common-sale-props-option-item",
              )[n];
              if (l) {
                const t = l.querySelector(".sell-o-message .error");
                if (
                  t &&
                  t.textContent.includes("此类目不允许自定义尺码，请选择标准值")
                ) {
                  e = false;
                }
                if (
                  t &&
                  t.textContent.includes("与其他项的内容有重复，请修改")
                ) {
                  this.duplicateValueMap ||= new Map();
                  let e = o?.split("   ")[0];
                  if (!this.duplicateValueMap?.has(e)) {
                    this.duplicateValueMap.set(e, 0);
                  }
                  this.duplicateValueMap.set(
                    e,
                    this.duplicateValueMap.get(e) + 1,
                  );
                  const t = this.duplicateValueMap.get(e);
                  const n = e + "​".repeat(t);
                  await this.setReactInputValue(s, n);
                }
              }
              if (!e && r === "颜色分类") {
                const e =
                  /(浅|深)?(?:[红橙黄绿青蓝紫黑白灰金银棕粉]{1,2}(?:色|色系)?)/;
                const t = o.match(e);
                if (t) {
                  const e = t[0];
                  await this.setReactInputValue(s, e);
                }
              }
            }
          }
          await a.sleep(200);
        }
        if (e.sku_img && Object.keys(e.sku_img).length > 0) {
          const n =
            t.querySelector("div.sell-color-option-image-empty") ||
            t.querySelector(
              'div[class*="sell-color-option-image"] div.image-empty',
            );
          if (n) {
            n.click();
            await a.sleep(600);
            const t = await a.waitForElement(
              () => document.querySelector("div.batch-fill-sku-image-dialog"),
              8,
              true,
            );
            if (t) {
              await this.fillSkuImagesInDialog(e, t);
              const n = a.findElementByInnerText("button", "确定", t, false);
              if (n) {
                n.click();
                await a.sleep(800);
              }
              e._skuBatchFilled = true;
            }
          }
        }
        const h = a.findElementByInnerText("span", r, t, false);
        if (h) {
          h.click();
        }
      }
    }
    if (e.sku_img && Object.keys(e.sku_img).length > 0 && !e._skuBatchFilled) {
      const t = document.getElementById("struct-saleProp");
      const n = t
        ? t.querySelector("div.sell-color-option-image-empty") ||
          t.querySelector(
            'div[class*="sell-color-option-image"] div.image-empty',
          )
        : null;
      if (n) {
        n.click();
        await a.sleep(600);
        const t = await a.waitForElement(
          () => document.querySelector("div.batch-fill-sku-image-dialog"),
          8,
          true,
        );
        if (t) {
          await this.fillSkuImagesInDialog(e, t);
          const n = a.findElementByInnerText("button", "确定", t, false);
          if (n) {
            n.click();
            await a.sleep(800);
          }
          e._skuBatchFilled = true;
        }
      }
    }
    const l = document.querySelector(
      "div#sell-size-sale-props-popup-confirm-dlg-id",
    );
    if (l) {
      const e = l.querySelector("button.next-btn-primary.next-dialog-btn");
      if (e) {
        e.click();
        await a.sleep(500);
      }
    }
    await this._fillPriceAndInventory(e);
    await this._fillSkuSpecTableThenSearchImagesBatch(e, "分支1-标准表单");
  }
  async fillSpecialCategoryForm(e) {
    this.keyPositionArray = [];
    if (!document.querySelector("div#struct-sku")) {
      throw new Error("规格未找到");
    }
    document.querySelector("div#struct-sku").scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    (
      await a.waitForElement(
        () =>
          document.querySelector(
            "div#struct-sku div.sell-new-sku-table-content button.set-props-btn",
          ),
        10,
        false,
      )
    ).click();
    await a.sleep(1000);
    const t = await a.waitForElement(
      () => document.querySelector("div.next-overlay-wrapper.opened"),
      10,
      false,
    );
    const n = t
      .querySelector("div.card-list div.card-group")
      .innerText.split("\n");
    const r = t.querySelectorAll("div.card-list div.card-group div.card");
    const i = t.querySelector("div.footer label.next-checkbox-wrapper input");
    if (i.ariaChecked === "true") {
      i.click();
    }
    let s = 0;
    for (const [a, l] of e.beforeSkuKey) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        `正在填写自定义规格(${s + 1}/${e.beforeSkuKey.size})`,
        true,
      );
      const t = JSON.parse(l).join(" ");
      const i = this.hun(t, n);
      const a = r[i[2]];
      if (a) {
        a.click();
      }
      s++;
    }
    await a.sleep(10);
    const o = t.querySelector("div.footer div.btn-set button.next-btn-primary");
    if (o) {
      o.click();
    }
    await this._fillPriceAndInventory(e);
    await this._fillSkuSpecTableThenSearchImagesBatch(e, "特殊类目");
  }
  getMultiSalePropOptionLabels(e = document) {
    const t =
      e.querySelector?.("div.select-mode") ||
      document.querySelector("div.select-mode");
    if (!t) {
      return [];
    }
    const n = t.querySelectorAll("label");
    if (n.length <= 1) {
      return [];
    }
    const r =
      t.querySelector("div.multi-sale-props div.group") ||
      t.querySelector("div.group");
    if (r) {
      return Array.from(r.querySelectorAll("div.prop-item"))
        .map((e) => this._getMultiSalePropItemLabel(e))
        .filter(Boolean);
    } else {
      return [];
    }
  }
  _getMultiSalePropItemLabel(e) {
    if (!e) {
      return "";
    }
    const t = e.querySelector("span");
    const n = (t && t.textContent) || e.textContent || "";
    return String(n).replace(/\s+/g, " ").trim();
  }
  async _clearAllMultiSalePropSelections(e) {
    if (!e) {
      return;
    }
    const t = e.querySelectorAll("div.prop-item.selected");
    if (t.length) {
      for (const n of t) {
        n.click();
        await a.sleep(80);
      }
    }
  }
  _tmallFirstSkuColumnLooksLikeSizeNotColorClass(e) {
    const t = e?.sku_sort;
    if (!Array.isArray(t) || String(t[0] || "").trim() !== "颜色分类") {
      return false;
    }
    const n = e?.sku_key;
    if (!n || typeof n !== "object") {
      return false;
    }
    const r = Object.values(n)
      .map((e) => (Array.isArray(e) ? e[0] : ""))
      .filter((e) => e != null && String(e).trim() !== "");
    if (r.length < 2) {
      return false;
    }
    const i = (e) =>
      /\d+\s*L\b|进深|外长|内长|宽|高|带滑轮|尺寸|展开|单箱|容量|^\d+[*x×]\d+/i.test(
        String(e).replace(/\s+/g, ""),
      );
    const s = r.filter((e) => i(e)).length;
    return s / r.length >= 0.5;
  }
  _tmallFirstColumnVolumeLeadingRatio(e) {
    const t = e?.sku_key;
    if (!t || typeof t !== "object") {
      return 0;
    }
    const n = Object.values(t)
      .map((e) => (Array.isArray(e) ? e[0] : ""))
      .filter((e) => e != null && String(e).trim() !== "");
    if (n.length === 0) {
      return 0;
    }
    const r = (e) => {
      const t = String(e).trim();
      return /^\d+\s*L\s*[:：︰]/i.test(t) || /^\d+\s*L[，,、]/.test(t);
    };
    return n.filter(r).length / n.length;
  }
  _mapSpecListEntryToMultiSaleLabel(e, t) {
    const n = Array.isArray(t) ? t.filter(Boolean) : [];
    if (!n.length || !e) {
      return null;
    }
    const r = String(e.name || "").trim();
    if (!r) {
      return null;
    }
    const i = (Array.isArray(e.values) ? e.values : [])
      .map((e) => String(e?.name ?? e?.value ?? "").trim())
      .filter((e) => e && !/^▼|以下为|占位|分组/i.test(e));
    const s = (e) => n.find((t) => e.test(String(t || "")));
    const o = (e) => n.find((t) => String(t).trim() === e);
    const l = (e) => /^\d+\s*L\s*[:：︰]/i.test(e) || /^\d+\s*L[，,、]/.test(e);
    const c = i.length;
    const u = c ? i.filter(l).length / c : 0;
    const d = (e) => {
      const t = String(e).replace(/\s+/g, "");
      return /进深|[*x×]\s*宽|宽[*x×]|高\d|^\d+[*x×]\d+/i.test(t);
    };
    const p = c ? i.filter(d).length / c : 0;
    const h =
      /(颜色|花色|色号)/.test(r) &&
      c >= 2 &&
      (u >= 0.35 || (p >= 0.42 && u < 0.38));
    const f = n.find((e) => String(e).trim() === r);
    if (f) {
      return f;
    }
    if (r === "规格") {
      const e = o("规格");
      if (e) {
        return e;
      }
    }
    if (!h) {
      const e = a.findSimilarStrIndex(n, r);
      if (e != null && e >= 0) {
        return n[e];
      }
      if (/(颜色|花色|色号)/.test(r)) {
        const e = s(/颜色分类/) || n.find((e) => /颜色分类/.test(String(e)));
        if (e) {
          return e;
        }
      }
      const t = i.slice(0, 16).join("");
      if ((/\d+\s*个/.test(t) || /\d+\s*个/.test(r)) && o("个数")) {
        return o("个数");
      }
    }
    if (u >= 0.38 && s(/单箱容量/)) {
      return n.find((e) => /单箱容量/.test(String(e))) || s(/单箱容量/);
    }
    if (p >= 0.48 && u < 0.34 && s(/展开尺寸|长\*宽\*高/)) {
      return (
        s(/展开尺寸|长\s*\*\s*宽\s*\*\s*高|长\*宽\*高/) ||
        n.find((e) => /展开尺寸/.test(String(e)))
      );
    }
    {
      const e = i.slice(0, 16).join("");
      if ((/\d+\s*个/.test(e) || /\d+\s*个/.test(r)) && o("个数")) {
        return o("个数");
      }
    }
    if (!h) {
      const e = a.findSimilarStrIndex(n, r);
      if (e != null && e >= 0) {
        return n[e];
      }
    }
    return null;
  }
  _mapGoodsDetailSpecIndexToMultiSaleLabel(e, t, n, r = null) {
    const i = e?.specList;
    if (!Array.isArray(i) || !i[t]) {
      return null;
    }
    const s = r ? new Set([...r].map(String)) : new Set();
    const a = (n || []).filter((e) => e && !s.has(e));
    if (!a.length) {
      return null;
    }
    const o = this._mapSpecListEntryToMultiSaleLabel(i[t], a);
    return o;
  }
  _pickTmallSizeDisplayLabelFromMultiSaleProps(e, t = null) {
    const n = Array.isArray(e) ? e : [];
    if (!n.length) {
      return null;
    }
    if (t?.specList?.[0]) {
      const e = this._mapSpecListEntryToMultiSaleLabel(t.specList[0], n);
      if (e) {
        return e;
      }
    }
    const r = (e) => n.find((t) => e.test(String(t || "")));
    const i = n.find((e) => /单箱容量/.test(String(e || "")));
    const s = t ? this._tmallFirstColumnVolumeLeadingRatio(t) : 0;
    if (s >= 0.45 && i) {
      return i;
    } else {
      return (
        r(/展开尺寸|长\s*\*\s*宽\s*\*\s*高|长\*宽\*高/) ||
        (s >= 0.25 && i ? i : null) ||
        r(/单箱容量|容量\s*[（(]?\s*L/) ||
        n.find((e) => String(e).trim() === "规格" && !/颜色/.test(String(e))) ||
        n.find((e) => /尺寸|尺码/.test(String(e)) && !/颜色/.test(String(e))) ||
        null
      );
    }
  }
  async _syncMultiSalePropsDomSelection(e, t, n = 99) {
    if (!e || !Array.isArray(t) || t.length === 0) {
      return;
    }
    let r = [...new Set(t.filter(Boolean))];
    if (typeof n === "number" && n > 0 && r.length > n) {
      r = r.slice(0, n);
    }
    const i = new Set(r);
    for (const s of e.querySelectorAll("div.prop-item.selected")) {
      const e = this._getMultiSalePropItemLabel(s);
      if (!i.has(e)) {
        s.click();
        await a.sleep(100);
      }
    }
    for (const s of r) {
      const t = e.querySelectorAll("div.prop-item");
      for (const e of t) {
        if (this._getMultiSalePropItemLabel(e) === s) {
          if (!e.classList.contains("selected")) {
            e.click();
            await a.sleep(120);
          }
          break;
        }
      }
    }
  }
  async getSelectModeOptions(e = document) {
    const t = this.getMultiSalePropOptionLabels(e);
    if (t.length === 0) {
      return [];
    }
    const n =
      e.querySelector?.("div.multi-sale-props div.group") ||
      e.querySelector?.("div.select-mode div.group") ||
      document.querySelector("div.select-mode div.multi-sale-props div.group");
    await this._clearAllMultiSalePropSelections(n);
    return t;
  }
  async waitForCustomSpecPropsLabel(e, t = 4000) {
    const n = Date.now();
    while (Date.now() - n < t) {
      const t = e.querySelectorAll("span.props-label");
      for (const e of t) {
        const t = Array.from(e.childNodes)
          .filter((e) => e.nodeType === Node.TEXT_NODE)
          .map((e) => e.textContent.trim())
          .join("");
        const n = (e.textContent || "").trim();
        if (t === "商品规格" || n.startsWith("商品规格")) {
          return true;
        }
      }
      await a.sleep(100);
    }
    return false;
  }
  async switchToCustomFillSpecMode(e) {
    const t = e.querySelector(
      "div.right-part, div.sku-decouple-drawer-container",
    );
    if (!t) {
      return false;
    }
    const n = t.querySelector("div.select-mode");
    if (!n) {
      return false;
    }
    const r = n.querySelectorAll("label.next-radio-wrapper");
    let i = null;
    for (const a of r) {
      const e = a.querySelector("span.next-radio-label")?.textContent?.trim();
      if (e.includes("自定义填写规格")) {
        i = a;
        break;
      }
    }
    if (!i) {
      return false;
    }
    const s =
      i.classList.contains("checked") ||
      i.getAttribute("aria-checked") === "true";
    if (!s) {
      const e = i.querySelector("input.next-radio-input");
      if (e) {
        e.click();
      } else {
        i.click();
      }
      await a.sleep(250);
    }
    const o = await this.waitForCustomSpecPropsLabel(t, 4000);
    return o;
  }
  _tmallSkuInputPreferSelectFirst(e) {
    if (!e) {
      return false;
    }
    if (e.readOnly === true) {
      return true;
    }
    if (e.hasAttribute && e.hasAttribute("readonly")) {
      return true;
    }
    const t = (e.getAttribute("placeholder") || "").trim();
    return t.includes("请选择") || t.includes("选择");
  }
  _tmallSkuInputIsCombobox(e) {
    if (!e) {
      return false;
    }
    if (e.getAttribute && e.getAttribute("role") === "combobox") {
      return true;
    }
    const t = e.closest(
      "span.next-select-auto-complete, span.sell-o-combobox, span.sell-combobox-sale-props-item, .sell-combobox-sale-props-item",
    );
    return !!t;
  }
  _tmallSkuCollectVisibleMenuItems() {
    const e = [];
    const t = document.querySelector("div.next-overlay-wrapper.opened");
    if (t) {
      e.push(t);
    }
    e.push(document.body);
    const n = [
      ".next-menu-item:not(.next-disabled)",
      "li.next-menu-item:not(.next-disabled)",
      '[role="option"]',
      ".next-select-menu-wrapper .next-menu-item",
      ".next-select-menu-wrapper li.next-select-menu-item",
      ".sell-o-select-options div.options-item",
    ];
    const r = new Set();
    const i = [];
    for (const s of e) {
      if (s) {
        for (const e of n) {
          s.querySelectorAll(e).forEach((e) => {
            if (r?.has(e)) {
              return;
            }
            r.add(e);
            const t = window.getComputedStyle(e);
            if (t.display === "none" || t.visibility === "hidden") {
              return;
            }
            const n = e.getBoundingClientRect();
            if (n.width !== 0 || n.height !== 0) {
              i.push(e);
            }
          });
        }
      }
    }
    return i;
  }
  async _tmallSkuTryExactDropdownSelect(e, t) {
    const n = String(t || "")
      .replace(/\s+/g, " ")
      .trim();
    if (!e || !n) {
      return false;
    }
    e.focus();
    if (typeof e.click === "function") {
      e.click();
    }
    await a.sleep(60);
    if (e.readOnly || (e.hasAttribute && e.hasAttribute("readonly"))) {
      await a.sleep(200);
    } else {
      await this.setReactInputValue(e, n);
      await a.sleep(220);
    }
    const r = this._tmallSkuCollectVisibleMenuItems();
    const i = r.find((e) => {
      const t = (e.textContent || "").replace(/\s+/g, " ").trim();
      return t === n;
    });
    return (
      !!i &&
      (i.dispatchEvent(
        new MouseEvent("mousedown", {
          bubbles: true,
          cancelable: true,
          view: window,
        }),
      ),
      typeof i.click === "function" && i.click(),
      await a.sleep(180),
      true)
    );
  }
  _tmallSkuParseMeasurementValue(e) {
    const t = String(e || "")
      .replace(/\s+/g, "")
      .trim();
    if (!t) {
      return {
        numbers: [],
        unit: "",
      };
    }
    const n = t.match(
      /(\d+(?:\.\d+)?)\s*[x×*]\s*(\d+(?:\.\d+)?)(?:\s*[x×*]\s*(\d+(?:\.\d+)?))?/i,
    );
    if (n) {
      const e = [n[1], n[2], n[3]].filter(Boolean);
      const r = t.match(/(mm|cm|m|毫米|厘米|米|kg|g|°|度)/i);
      const i = r ? String(r[1]) : "cm";
      return {
        numbers: e,
        unit: i,
      };
    }
    const r = t.match(
      /(\d+(?:\.\d+)?)(mm|cm|m|毫米|厘米|米|kg|g|°|度|英寸|寸)?/i,
    );
    if (r) {
      const e = [r[1]].filter(Boolean);
      const t = r[2] ? String(r[2]) : "";
      return {
        numbers: e,
        unit: t,
      };
    }
    return {
      numbers: [],
      unit: "",
    };
  }
  async _tmallSkuPickMeasurementUnit(e, t) {
    const n = e?.querySelector(
      "span.next-select-single, span.next-select-trigger, span.next-select",
    );
    if (!n) {
      return;
    }
    n.click();
    await a.sleep(120);
    const r = document.querySelectorAll(
      'div.next-overlay-wrapper.opened li[role="option"], div.next-overlay-wrapper.opened .options-item',
    );
    const i = Array.from(r).filter(Boolean);
    if (i.length === 0) {
      return;
    }
    const s = String(t || "")
      .replace(/\s+/g, "")
      .trim()
      .toLowerCase();
    let o = null;
    if (
      s &&
      ((o = i.find((e) => {
        const t = String(e.textContent || "")
          .replace(/\s+/g, "")
          .trim()
          .toLowerCase();
        return t === s;
      })),
      !o)
    ) {
      const e = a.findSimilarStrIndex(
        i.map((e) =>
          String(e.textContent || "")
            .replace(/\s+/g, "")
            .trim()
            .toLowerCase(),
        ),
        s,
      );
      if (e != null && e >= 0) {
        o = i[e];
      }
    }
    o ||=
      i.find((e) => !String(e.textContent || "").includes("请选择")) || i[0];
    o?.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
        view: window,
      }),
    );
    o?.click?.();
    await a.sleep(100);
  }
  async _tmallSkuTryFillMeasurementViaOverlay(e, t) {
    if (!e) {
      return false;
    }
    const n = e.closest("div.fake-input-wrapper");
    const r = e.closest("div.sell-measurement-sale-props-item");
    const i =
      n?.querySelector("div.overlay") || r?.querySelector("div.overlay");
    if (!i) {
      return false;
    }
    const s = String(e.getAttribute("placeholder") || "").trim();
    if (!s.includes("规格") && !s.includes("尺寸") && !r) {
      return false;
    }
    i.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
        view: window,
      }),
    );
    i.click();
    await a.sleep(200);
    const o = await a.waitForElement(
      () =>
        document.querySelector(
          "div.next-overlay-wrapper.opened div.drop-down-wrap, div.next-overlay-wrapper.opened div.sell-info.overlay-info, div.next-overlay-wrapper.opened .sell-common-sale-props-multi-expression-overlay",
        ),
      3,
      false,
    );
    if (!o) {
      return false;
    }
    const { numbers: l, unit: c } = this._tmallSkuParseMeasurementValue(t);
    if (l.length === 0) {
      l.push("1");
    }
    const u = Array.from(
      o.querySelectorAll(
        'span.next-input input, input[placeholder*="数量"], input[placeholder*="数字"]',
      ),
    ).filter((e) => e && !e.readOnly && !e.disabled);
    if (u.length > 0) {
      for (let a = 0; a < u.length; a++) {
        const e = l[a] || (a === 0 ? l[0] : "");
        if (e) {
          await this.setReactInputValue(u[a], String(e));
        }
      }
    }
    await this._tmallSkuPickMeasurementUnit(o, c);
    const d = document.querySelector(
      "div.next-overlay-wrapper.opened div.mask",
    );
    if (d) {
      d.click();
    } else {
      i.click();
    }
    await a.sleep(160);
    return true;
  }
  async _tmallSkuFillSalePropMainInput(e, t, n) {
    const r = t == null ? "" : String(t).replace(/\s+/g, " ").trim();
    if (!e) {
      return;
    }
    const i = await this._tmallSkuTryFillMeasurementViaOverlay(e, r);
    if (i) {
      return;
    }
    const s = this._tmallSkuInputPreferSelectFirst(e);
    const a = this._tmallSkuInputIsCombobox(e);
    if ((s || a) && r) {
      const t = await this._tmallSkuTryExactDropdownSelect(e, r);
      if (t) {
        return;
      }
    }
    if (
      e.readOnly !== true &&
      (!e.hasAttribute || !e.hasAttribute("readonly"))
    ) {
      await this.setReactInputValue(e, r);
    }
  }
  async checkSkuFormType(e) {
    const t = document.querySelector("div#struct-sku");
    if (!t) {
      return null;
    }
    t.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    const n = await a.waitForElement(
      () =>
        document.querySelector(
          "div#struct-sku .sell-new-sku-table-content button",
        ),
      10,
      false,
    );
    if (!n) {
      return null;
    }
    n.click();
    const r = await a.waitForElement(
      () =>
        document.querySelector(
          "div.next-overlay-wrapper.opened div.next-drawer",
        ),
      10,
      false,
    );
    if (!r) {
      return null;
    }
    await (async () => {
      const e = Date.now();
      while (Date.now() - e < 3000) {
        const e = r.querySelector(
          "div.right-part, div.sku-decouple-drawer-container",
        );
        if (e) {
          const t = e.querySelector(
            "div.sale-props-value, div.com-struct, div.common-wrap, input[placeholder], span.next-select-auto-complete, span.sell-o-combobox, div.sell-component-sale-props",
          );
          if (t) {
            return true;
          }
        }
        await a.sleep(100);
      }
      return false;
    })();
    const i = await this.getSelectModeOptions(r);
    if (i.length === 0) {
      return null;
    }
    const s = new Map();
    for (const [a, k] of Object.entries(e.sku_key)) {
      s.set(a, JSON.stringify(k));
    }
    e.beforeSkuKey = s;
    let o = new Set();
    const l = e.sku_sort;
    const c = this._tmallFirstSkuColumnLooksLikeSizeNotColorClass(e);
    const u =
      r.querySelector("div.select-mode div.select div.left span")
        ?.textContent ||
      document.querySelector("div.select-mode div.select div.left span")
        ?.textContent;
    const d = u?.match(/属性 (\d+)\/(\d+):/);
    const p = d ? parseInt(d[2], 10) : i.length;
    const h =
      r.querySelector("div.multi-sale-props div.group") ||
      r.querySelector("div.select-mode div.group") ||
      r.querySelector("div.group");
    if (!h) {
      return null;
    }
    const f = [...h.querySelectorAll("div.prop-item.selected")]
      .map((e) => this._getMultiSalePropItemLabel(e))
      .filter(Boolean);
    o = new Set(f);
    const m = async (e, t = 1500) => {
      const n = document.querySelector("div.next-overlay-wrapper.opened");
      const r = Date.now();
      while (Date.now() - r < t) {
        const t = n
          ? n.querySelectorAll(
              "div.sell-component-sale-props, div.com-struct, div.common-wrap, div.sale-props-value, div[class*='sale-prop']",
            )
          : [];
        for (const n of t) {
          if (n.textContent.includes(e)) {
            return n;
          }
        }
        const r = n?.querySelector(
          "div.right-part, div.sku-decouple-drawer-container",
        );
        if (r && r.textContent.includes(e)) {
          const t = Array.from(r.querySelectorAll("div"));
          const n = t.find(
            (t) =>
              t.children.length > 0 &&
              t.textContent.includes(e) &&
              !t.textContent.includes(e + e),
          );
          if (n) {
            return n;
          }
        }
        await a.sleep(100);
      }
      return null;
    };
    const g = (e) => {
      const t = String(e || "").trim();
      return /尺寸|尺码|规格/.test(t);
    };
    const y = (e, t = []) => {
      const n = String(e || "").trim();
      const r = Array.isArray(t) ? t : [];
      if (!n || r.length === 0) {
        return null;
      }
      if (n === "规格") {
        const e = r.find((e) => String(e || "").trim() === "规格");
        if (e) {
          return e;
        }
        const t = r.find((e) => /展开尺寸|长\*宽\*高/i.test(String(e || "")));
        if (t) {
          return t;
        }
        const n = r.find((e) => String(e || "").trim() === "尺寸");
        if (n) {
          return n;
        }
        const i = r.find((e) => {
          const t = String(e || "").trim();
          return g(t) && !/长度|宽度|高度|直径|周长|面积/.test(t);
        });
        if (i) {
          return i;
        }
      }
      return null;
    };
    if (i.length <= l.length && l.length < p) {
      o = new Set(i);
      for (const e of i) {
        const t = a.findElementByText(
          "div.select-mode div.multi-sale-props div.group div.prop-item",
          e,
          h,
          false,
        );
        if (t && !t.classList.contains("selected")) {
          t.click();
          await a.sleep(200);
        }
      }
    } else {
      for (let k = 0; k < l.length; k++) {
        const t = l[k];
        let n = this._mapGoodsDetailSpecIndexToMultiSaleLabel(e, k, i, o);
        if (n && !i.includes(n)) {
          n = null;
        }
        if (!n && k === 0 && String(t).trim() === "颜色分类" && c) {
          n = this._pickTmallSizeDisplayLabelFromMultiSaleProps(i, e);
          if (n && !i.includes(n)) {
            n = null;
          }
        }
        if (!n) {
          const e = y(t, i);
          const r = e
            ? i.findIndex((t) => t === e)
            : a.findSimilarStrIndex(i, t);
          if (r === null || r < 0) {
            continue;
          }
          n = i[r];
        }
        if (o?.has(n)) {
          await m(n, 800);
          continue;
        }
        const r = a.findElementByText(
          "div.select-mode div.multi-sale-props div.group div.prop-item",
          n,
          h,
          false,
        );
        if (!r) {
          continue;
        }
        if (r.classList.contains("selected")) {
          o.add(n);
          continue;
        }
        r.click();
        const s = await m(n, 1000);
        if (!s) {
          o.add(n);
          continue;
        }
        s.querySelector(
          "span.next-select-single,span.next-select-trigger,div.fake-input-wrapper,div.operate-sale-props-hoc",
        );
        s.querySelector(
          "span.next-select-auto-complete, span.sell-o-combobox, span.sell-combobox-sale-props-item, .sell-combobox-sale-props-item, input[role='combobox'], div.color-sub-items input, span.color-sub-items input",
        );
        s.querySelector(
          "input[placeholder*='请输入'], textarea[placeholder*='请输入']",
        );
        o.add(n);
        const u = h.querySelectorAll("div.prop-item.selected").length;
        if (u >= p) {
          break;
        }
      }
    }
    let _ = Array.from(o);
    const w = e.sku_sort || [];
    const b =
      w.length === 1 && i.length > 0 && a.findSimilarStrIndex(i, w[0]) === null;
    if (b) {
      const e = await this.switchToCustomFillSpecMode(r);
      if (e) {
        _ = ["商品规格"];
      }
    }
    if (_.length !== 1 || _[0] !== "商品规格") {
      const e =
        r.querySelector("div.multi-sale-props div.group") ||
        r.querySelector("div.select-mode div.group") ||
        h;
      await this._syncMultiSalePropsDomSelection(e, _, p);
    }
    await a.sleep(1000);
    const v = await this.buildSkuSpecFromSelection(e, _);
    return v;
  }
  async buildSkuSpecFromSelection(e, t) {
    const n = {};
    const r = e.sku_sort || [];
    const i = e.sku_key || {};
    for (let a = 0; a < r.length; a++) {
      n[r[a]] = new Set();
    }
    for (const [a, u] of Object.entries(i)) {
      if (Array.isArray(u)) {
        for (let e = 0; e < u.length && e < r.length; e++) {
          const t = r[e];
          const i = u[e];
          if (n[t] && i) {
            n[t].add(i);
          }
        }
      }
    }
    let s = "";
    if (e.sku_img && Object.keys(e.sku_img).length > 0) {
      const t = Object.keys(e.sku_img)[0];
      for (const e of Object.keys(n)) {
        const r = Array.from(n[e]);
        if (r.includes(t)) {
          s = e;
          break;
        }
      }
    }
    e.upload_image = s;
    const o = (e) => {
      const t = String(e || "").trim();
      return /尺寸|尺码|规格/.test(t);
    };
    const l = (t, n = [], r = []) => {
      const i = String(t || "").trim();
      const s = Array.isArray(n) ? n : [];
      if (!i || s.length === 0) {
        return null;
      }
      if (
        i === "颜色分类" &&
        this._tmallFirstSkuColumnLooksLikeSizeNotColorClass(e)
      ) {
        const t = this._tmallFirstColumnVolumeLeadingRatio(e);
        const n = s.find(
          (e) => !r.includes(e) && /单箱容量/.test(String(e || "")),
        );
        if (t >= 0.45 && n) {
          return n;
        }
        const i = s.find(
          (e) => !r.includes(e) && /展开尺寸|长\*宽\*高/i.test(String(e || "")),
        );
        if (i) {
          return i;
        }
        const a = s.find(
          (e) =>
            !r.includes(e) &&
            !/颜色分类/.test(String(e || "")) &&
            (/单箱容量|个数|规格/.test(String(e || "")) || o(String(e || ""))),
        );
        if (a) {
          return a;
        }
      }
      if (i === "规格") {
        const e = s.find(
          (e) => String(e || "").trim() === "规格" && !r.includes(e),
        );
        if (e) {
          return e;
        }
        const t = s.find(
          (e) => !r.includes(e) && /展开尺寸|长\*宽\*高/i.test(String(e || "")),
        );
        if (t) {
          return t;
        }
        const n = s.find(
          (e) => String(e || "").trim() === "尺寸" && !r.includes(e),
        );
        if (n) {
          return n;
        }
        const i = s.find((e) => {
          const t = String(e || "").trim();
          return (
            !r.includes(e) && o(t) && !/长度|宽度|高度|直径|周长|面积/.test(t)
          );
        });
        if (i) {
          return i;
        }
      }
      return null;
    };
    const c = {};
    for (const u of r) {
      const n = Object.values(c);
      const i = r.indexOf(u);
      const s = t.filter((e) => !n.includes(e));
      if (i >= 0 && s.length && Array.isArray(e.specList) && e.specList[i]) {
        const n = this._mapSpecListEntryToMultiSaleLabel(e.specList[i], s);
        if (n && t.includes(n)) {
          c[u] = n;
          continue;
        }
      }
      const o = l(u, t, n);
      if (o) {
        c[u] = o;
        continue;
      }
      const d = a.findSimilarStrIndex(t, u);
      if (d !== null) {
        c[u] = t[d];
      } else {
        let e = false;
        for (const n of t) {
          if (
            n.includes(u) ||
            u.includes(n) ||
            (u.includes("尺") && n.includes("尺寸")) ||
            (u === "颜色" && n.includes("颜色")) ||
            (u === "尺码" && n.includes("尺寸"))
          ) {
            c[u] = n;
            e = true;
            break;
          }
        }
        if (!e) {
          const e = Object.values(c);
          const n = t.find((t) => !e.includes(t));
          if (n) {
            c[u] = n;
          }
        }
      }
    }
    e.specMapping = c;
    return n;
  }
  async fillStandardSkuForm(e) {
    const t = document.querySelector(
      "div.next-overlay-wrapper.opened div.next-drawer",
    );
    if (!t) {
      throw new Error("未找到SKU弹窗");
    }
    const n =
      "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input, span.next-select-auto-complete input, span.sell-o-combobox input, span.sell-combobox-sale-props-item input, .sell-combobox-sale-props-item input, div.input-with-warning input, .color-dropdown-input input, input[placeholder='输入规格']";
    t.querySelectorAll(
      "div.com-struct, div.common-wrap, div.sell-component-sale-props, div.sale-props-value, div[class*='sale-prop']",
    );
    const r = [];
    for (const [s, o] of Object.entries(e.skuSpec)) {
      if (o.size === 0) {
        continue;
      }
      const i = e.specMapping?.[s] || s;
      let l = null;
      let c = null;
      let u = null;
      let d = null;
      const p = t.querySelectorAll(
        "div.com-struct span.props-label, div.common-wrap span.props-label",
      );
      for (const e of p) {
        const t = Array.from(e.childNodes)
          .filter((e) => e.nodeType === Node.TEXT_NODE)
          .map((e) => e.textContent.trim())
          .join("");
        if (t === i) {
          d = e;
          break;
        }
      }
      if (!d) {
        let e = i;
        if (/[()[\]{}*+?.\\^$|]/.test(i)) {
          e = i.replace(/[()[\]{}*+?.\\^$|]/g, "\\$&");
        }
        const n = new RegExp(
          `${e}(?:\\(\\d+\\))?(?=排序|添加图片|[^\\u4e00-\\u9fa5a-zA-Z0-9()]|$)`,
        );
        d = a.findElementByText(
          "div.com-struct span, div.common-wrap span",
          n,
          t,
          false,
        );
      }
      if (!d) {
        let e = i;
        if (/[()[\]{}*+?.\\^$|]/.test(i)) {
          e = i.replace(/[()[\]{}*+?.\\^$|]/g, "\\$&");
        }
        const t = new RegExp(
          `${e}(?:\\(\\d+\\))?(?=排序|添加图片|[^\\u4e00-\\u9fa5a-zA-Z0-9]|$)`,
        );
        d = a.findElementByText(
          "div.com-struct span, div.common-wrap span",
          t,
          document.getElementById("struct-saleProp"),
          false,
        );
      }
      if (d) {
        const e = d.closest("div.sell-component-sale-props");
        const i = d.closest("div.common-wrap");
        c = i || null;
        let a = null;
        const o = i && i.id;
        if (e && o) {
          a = Array.from(
            e.querySelectorAll("div.sale-props-auto-crop-pic-common-wrap"),
          ).find((e) => e.id === o);
        }
        u =
          a || d.closest("div.sale-props-auto-crop-pic-common-wrap") || i || e;
        const p = (e) => !!e && !!e.querySelector(n);
        if (!p(u) && i && e) {
          let t = i.nextElementSibling;
          while (t) {
            if (
              typeof t.matches === "function" &&
              t.matches("div.sale-props-auto-crop-pic-common-wrap") &&
              p(t)
            ) {
              u = t;
              break;
            }
            t = t.nextElementSibling;
          }
          if (!p(u)) {
            const t = Array.from(
              e.querySelectorAll("div.sale-props-auto-crop-pic-common-wrap"),
            );
            const n = t.find((e) => {
              const t = i.compareDocumentPosition(e);
              const n = !!(t & Node.DOCUMENT_POSITION_FOLLOWING);
              return n && p(e);
            });
            if (n) {
              u = n;
            }
          }
        }
        if (e) {
          l = e;
        } else {
          l = d.closest("div.com-struct, div.common-wrap");
          u ||= l;
        }
        if (l) {
          let e = 0;
          const n = t.querySelectorAll("div.sell-component-sale-props");
          const i = Array.from(n).findIndex((e) => e === l);
          if (i >= 0) {
            e = i;
          } else {
            const n = t.querySelectorAll("div.com-struct, div.common-wrap");
            e = Array.from(n).findIndex((e) => e === l);
            if (e < 0) {
              e = 0;
            }
          }
          r.push({
            key: s,
            position: e,
            element: l,
          });
        }
      }
      if (!l) {
        t.querySelector("div.right-part, div.sku-decouple-drawer-container");
        continue;
      }
      u ||= l;
      c ||= u;
      if (e.upload_image === s) {
        await this.openSkuImgSwitch(c);
      }
      u.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
      await a.sleep(100);
      if (u.querySelector("span.sell-cascader-select-sale-props-item")) {
        await this._tmallSkuFillCascaderSaleProp(u, o, e, s);
        continue;
      }
      let h = 0;
      for (const e of o) {
        const r = this._isTmallDecorativeOrNonPurchasableSpecValue(e);
        this.progressPopup.showCenterDialog(
          "天猫搬家",
          r
            ? `正在填写规格：${s}(${h + 1}/${o.size}) · 跳过分隔行`
            : `正在填写规格：${s}(${h + 1}/${o.size})`,
          true,
        );
        let i = 0;
        while (i < 80) {
          const e = u.querySelectorAll(n).length;
          if (e > h) {
            break;
          }
          const r = u.querySelector("ul.sell-color-item-container");
          const s =
            (r && r.querySelector("button.next-btn.add")) ||
            u.querySelector("button.add, button.size-option-add-btn");
          if (!s || s.disabled) {
            break;
          }
          s.click();
          i++;
          await a.sleep(120);
          const o = t.clientHeight;
          const l = t.querySelector("div.right-part");
          if (l && l.clientHeight > o) {
            const e = t.querySelector("div");
            if (e) {
              e.scrollTo({
                top: l.scrollHeight,
                behavior: "smooth",
              });
            }
            await a.sleep(10);
          }
        }
        if (r) {
          h++;
          await a.sleep(80);
          if (h !== 0 && h % 36 === 0) {
            const e = u.querySelectorAll(
              "div.sell-component-common-sale-props ul.sell-color-item-container>div, div.checkbox-group div.sequential-checkbox-wrap>div, div.sell-sequential-checkbox div.option-wrap",
            );
            if (e[h]) {
              e[h].scrollIntoView({
                block: "center",
                behavior: "smooth",
              });
            }
          }
          continue;
        }
        const l = u.querySelectorAll(n);
        const c = u.querySelectorAll("span.color-item-remark input");
        if (l[h]) {
          if (c.length > 0) {
            const n = e.split("   ");
            const r = n[0] ?? "";
            const i = n.slice(1).join(" ");
            const s = r.replaceAll("   ", " ");
            await this._tmallSkuFillSalePropMainInput(l[h], s, t);
            if (i && i !== "" && c[h]) {
              await this.setReactInputValue(c[h], i);
            }
          } else {
            await this._tmallSkuFillSalePropMainInput(l[h], e, t);
          }
        }
        h++;
        await a.sleep(50);
        if (h !== 0 && h % 36 === 0) {
          const e = u.querySelectorAll(
            "div.sell-component-common-sale-props ul.sell-color-item-container>div, div.checkbox-group div.sequential-checkbox-wrap>div, div.sell-sequential-checkbox div.option-wrap",
          );
          if (e[h]) {
            e[h].scrollIntoView({
              block: "center",
              behavior: "smooth",
            });
          }
        }
      }
      if (
        e.upload_image === s &&
        e.sku_img &&
        Object.keys(e.sku_img).length > 0 &&
        u.querySelector("div.sell-color-option-image-empty")
      ) {
        const t = u.querySelector("div.sell-color-option-image-empty");
        if (t) {
          t.click();
          await a.sleep(100);
          const n = await a.waitForElement(
            () =>
              document.querySelector(
                "div.next-overlay-wrapper.opened div[role='dialog'] div.next-dialog-body div.sku-list-section ul",
              ),
            5,
            false,
          );
          if (n) {
            const t = this._tmGetExpectedSkuBatchLiCount(e);
            await this._tmEnsureSkuBatchDialogLiMounted(n, t);
            let r = n.querySelectorAll('li.sku-item, li[class*="sku-item"]');
            if (!r.length) {
              r = n.querySelectorAll("li");
            }
            const i = this._tmDetectTmallSkuBatchListLeadingSkip(e, r);
            const s = r.length - i;
            const o = Array.isArray(e.skuList) ? e.skuList.length : 0;
            let l = [];
            let c = [];
            let u = -1;
            let d = 0;
            let p = 1;
            const h = async (t) => {
              if (u === -1 || l.length === 0) {
                return;
              }
              await a.sleep(520);
              r[u].scrollIntoView({
                behavior: "auto",
                block: "center",
              });
              await a.sleep(240);
              const n = l.slice();
              const i = c.slice();
              const s = `${e.goods_id}_sku_img_${n.join(",")}`;
              let o = {};
              try {
                o = await this.selectSkuImages(e, s, n.length, () => {
                  r[u].click();
                });
              } catch (h) {
                o = {
                  batchError: true,
                };
              }
              if (!o || typeof o !== "object") {
                o = {};
              }
              await this._tmRetryMissingSkuBatchSelections(e, n, i, r, o, {
                mode: "selectSkuImages",
              });
              d += n.length;
              l = [];
              c = [];
              u = -1;
              p += 1;
              await a.sleep(580);
            };
            for (let n = 0; n < r.length; n++) {
              const t = n - i;
              if (t < 0) {
                continue;
              }
              if (o > 0 && t >= o) {
                continue;
              }
              const d = r[n];
              const m = this._extractTmallBatchSkuRowText(d);
              const g =
                this._resolveSkuImgKeyForBatchDialog(m, e.sku_img, e) ||
                this._resolveSkuImgKeyForTmallBatchRow(e, t, s, m, e.sku_img);
              const y = g && e.sku_img ? e.sku_img[g] : null;
              const _ = g || m;
              if (y) {
                const e = a.hashString(_);
                if (u === -1) {
                  u = n;
                }
                l.push(e);
                c.push(n);
                if (l.length >= f) {
                  await h(`批次 ${p}（分块，每批≤${f}）`);
                }
              } else {
                await h(`批次 ${p}`);
              }
            }
            await h(`最后批次 ${p}`);
            await a.sleep(500);
            const m = a.findElementByInnerText(
              "button",
              "确定",
              document.querySelector(
                "div.next-overlay-wrapper.opened div[role='dialog'][class*='batch-fill-sku-image-dialog']",
              ),
              false,
            );
            if (m) {
              m.click();
            }
          }
        }
      }
    }
    await a.sleep(200);
    const i = a.findElementByInnerText("button", "确认创建", t, false);
    if (i) {
      i.click();
      await a.waitElementRemoved(
        () => document.querySelector("div.next-overlay-wrapper.opened"),
        10,
        false,
      );
      await a.sleep(3000);
    }
    await this._fillPriceAndInventory(e);
    await this._fillSkuSpecTableThenSearchImagesBatch(e, "标准规格表单");
  }
  async fillSkuForm(e) {
    this.keyPositionArray = [];
    const t = document.querySelector("div.next-overlay-wrapper.opened");
    if (!t) {
      throw new Error("未找到SKU弹窗");
    }
    const n = a.findElementByInnerText("label", "自定义", t, false);
    if (n) {
      n.click();
      await a.sleep(500);
    }
    const r = this._isEmpty(e.sku_img_all) ? e.sku_img : e.sku_img_all;
    const i = t.querySelector(".right-part .sell-color-item-container");
    if (!i) {
      throw new Error("未找到SKU规格容器，无法继续填充");
    }
    let s = 0;
    for (const [a, l] of e.beforeSkuKey) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        `正在填写自定义规格(${s + 1}/${e.beforeSkuKey.size})`,
        true,
      );
      if (s !== 0) {
        const e = i.querySelector("button.add, button.size-option-add-btn");
        if (e) {
          e.click();
        }
      }
      const t = i.querySelectorAll(
        "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
      );
      const n = JSON.parse(l);
      const o = n.join("   ");
      this.setReactInputValue(t.item(s), o);
      const c = r[a];
      if (c) {
        const t = await (await fetch(c)).arrayBuffer();
        const n = i
          .querySelectorAll("div.sell-component-image-v2")
          .item(s)
          ?.querySelector("div.image-empty");
        if (n) {
          n.click();
          await this.uploadImageViaIframe(e, [t]);
        }
      }
      s++;
    }
    await a.sleep(200);
    if (
      !this._isEmpty(e.sku_img) &&
      i.querySelector("div.sell-color-option-image-empty")
    ) {
      await this._fillSkuImages(e, i, t);
    }
    const o = a.findElementByInnerText("button", "确认创建", t, false);
    if (o) {
      o.click();
    }
    await this._fillPriceAndInventory(e);
    await this._fillSkuSpecTableThenSearchImagesBatch(e, "SKU弹窗自定义");
  }
  async fillSimpleForm(e) {
    if (document.querySelector("#sell-field-price input,#struct-price input")) {
      this.setReactInputValue(
        document.querySelector(
          "#sell-field-quantity input,#struct-quantity input",
        ),
        "999",
      );
    }
  }
  async _fillSkuImages(e, t, n) {
    let r = "";
    if (Object.keys(e.sku_img).length > 0) {
      const t = Object.entries(e.sku_img)[0][0];
      const n = Object.values(e.sku_key || {});
      const i = n.find((e) => Array.isArray(e) && e.includes(t));
      if (i && Array.isArray(e.sku_sort)) {
        const n = i.indexOf(t);
        if (n >= 0 && e.sku_sort[n]) {
          r = e.sku_sort[n];
        }
      }
      if (!r) {
        for (const [, s] of e.beforeSkuKey) {
          const e = JSON.parse(s);
          if (e.includes(t)) {
            r = "_detected_";
            break;
          }
        }
      }
    }
    if (!r) {
      return;
    }
    const i = t.querySelector("div.sell-color-option-image-empty");
    if (!i) {
      return;
    }
    i.click();
    await a.sleep(100);
    const s = document.querySelector(
      "div.next-overlay-wrapper.opened div[role='dialog'] div.next-dialog-body div.sku-list-section ul",
    );
    if (!s) {
      return;
    }
    const o = this._tmGetExpectedSkuBatchLiCount(e);
    await this._tmEnsureSkuBatchDialogLiMounted(s, o);
    const l = 'li.sku-item, li[class*="sku-item"]';
    let c = s.querySelectorAll(l);
    if (!c.length) {
      c = s.querySelectorAll("li");
    }
    const u = this._tmDetectTmallSkuBatchListLeadingSkip(e, c);
    const d = c.length - u;
    const p = Array.isArray(e.skuList) ? e.skuList.length : 0;
    let h = [];
    let m = [];
    let g = -1;
    let y = 0;
    let _ = 1;
    for (let v = 0; v < c.length; v++) {
      const t = v - u;
      if (t < 0) {
        continue;
      }
      if (p > 0 && t >= p) {
        continue;
      }
      const n = this._extractTmallBatchSkuRowText(c[v]);
      const r =
        this._resolveSkuImgKeyForBatchDialog(n, e.sku_img, e) ||
        this._resolveSkuImgKeyForTmallBatchRow(e, t, d, n, e.sku_img);
      const i = r ? e.sku_img[r] : null;
      if (i) {
        const t = a.hashString(r);
        if (g === -1) {
          g = v;
        }
        h.push(t);
        m.push(v);
        if (h.length >= f) {
          await a.sleep(500);
          c[g].scrollIntoView({
            behavior: "auto",
            block: "center",
          });
          c[g].click();
          await a.sleep(800);
          const t = h.slice();
          const n = m.slice();
          const r = `${e.goods_id}_sku_img_${t.join(",")}`;
          let i = {};
          try {
            i = await this.selectAndFillImages(r, t.length, null, {
              step: "sku图",
              total: c.length,
              already: y,
            });
          } catch (b) {
            i = {
              batchError: true,
            };
          }
          if (!i || typeof i !== "object") {
            i = {};
          }
          await this._tmRetryMissingSkuBatchSelections(e, t, n, c, i, {
            mode: "selectAndFill",
            progressInfo: {
              step: "sku图",
              total: c.length,
              already: y,
            },
          });
          y += t.length;
          h = [];
          m = [];
          g = -1;
          _ += 1;
          await a.sleep(500);
        }
      } else if (g !== -1) {
        await a.sleep(500);
        c[g].scrollIntoView({
          behavior: "auto",
          block: "center",
        });
        c[g].click();
        await a.sleep(800);
        const t = h.slice();
        const n = m.slice();
        const r = `${e.goods_id}_sku_img_${t.join(",")}`;
        let i = {};
        try {
          i = await this.selectAndFillImages(r, t.length, null, {
            step: "sku图",
            total: c.length,
            already: y,
          });
        } catch (b) {
          i = {
            batchError: true,
          };
        }
        if (!i || typeof i !== "object") {
          i = {};
        }
        await this._tmRetryMissingSkuBatchSelections(e, t, n, c, i, {
          mode: "selectAndFill",
          progressInfo: {
            step: "sku图",
            total: c.length,
            already: y,
          },
        });
        y += t.length;
        h = [];
        m = [];
        g = -1;
        _++;
        await a.sleep(500);
      }
    }
    if (g !== -1 && h.length > 0) {
      await a.sleep(500);
      c[g].scrollIntoView({
        behavior: "auto",
        block: "center",
      });
      c[g].click();
      await a.sleep(800);
      const t = h.slice();
      const n = m.slice();
      const r = `${e.goods_id}_sku_img_${t.join(",")}`;
      let i = {};
      try {
        i = await this.selectAndFillImages(r, t.length, null, {
          step: "sku图",
          total: c.length,
          already: y,
        });
      } catch (b) {
        i = {
          batchError: true,
        };
      }
      if (!i || typeof i !== "object") {
        i = {};
      }
      await this._tmRetryMissingSkuBatchSelections(e, t, n, c, i, {
        mode: "selectAndFill",
        progressInfo: {
          step: "sku图",
          total: c.length,
          already: y,
        },
      });
      y += t.length;
    }
    await a.sleep(500);
    const w = document.querySelector(
      "div.next-overlay-wrapper.opened div[role='dialog'][class*='batch-fill-sku-image-dialog']",
    );
    if (w) {
      const e = a.findElementByInnerText("button", "确定", w, false);
      if (e) {
        e.click();
      }
    }
  }
  async setPrices(e) {
    let t;
    let n;
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在设置商品价格...",
      true,
    );
    if (e.skuList && e.skuList.length > 0) {
      const r = e.skuList
        .map((t) => parseFloat(this._computeSkuDisplayPriceString(e, t)))
        .filter((e) => !Number.isNaN(e));
      if (r.length > 0) {
        t = Math.min(...r);
        n = Math.max(...r);
      } else {
        t = Math.min(
          ...Object.values(e.sku_price).map((e) => parseFloat(e.price)),
        );
        n = Math.max(
          ...Object.values(e.sku_price).map((e) => parseFloat(e.price)),
        );
      }
    } else {
      t = Math.min(
        ...Object.values(e.sku_price).map((e) => parseFloat(e.price)),
      );
      n = Math.max(
        ...Object.values(e.sku_price).map((e) => parseFloat(e.price)),
      );
    }
    if (document.querySelector("#sell-field-price input,#struct-price input")) {
      this.setReactInputValue(
        document.querySelector("#sell-field-price input,#struct-price input"),
        `${t}`,
      );
    }
    if (document.querySelector("#sell-field-promotionPrice input")) {
      this.setReactInputValue(
        document.querySelector("#sell-field-promotionPrice input"),
        `${n}`,
      );
    }
    if (document.querySelector("#sell-field-marketPrice input")) {
      this.setReactInputValue(
        document.querySelector("#sell-field-marketPrice input"),
        `${n}`,
      );
    }
    try {
      await this.fillMultiDiscountPromotion(e);
      this.addSuccessStep("多件优惠", "多件优惠设置成功");
    } catch (s) {
      this.addErrorStep("多件优惠", s?.message || "设置失败，已跳过", false);
    }
    const r =
      document.querySelector("#struct-shelfTime") ||
      document.querySelector("#sell-field-shelfTime");
    if (r) {
      const t = String(e?.listing_method || e?.shelfMethod || "").toLowerCase();
      const n = e?.uploadMethod === "2" || t === "online" || t === "立刻上架";
      const i = n ? "立刻上架" : "放入仓库";
      const s = Array.from(
        r.querySelectorAll(".sell-shelf-time .radio-item .item-label"),
      ).find((e) => String(e.textContent || "").trim() === i);
      if (s) {
        const e = s.closest(".radio-item");
        const t = e?.querySelector(".next-radio-wrapper");
        const n =
          t?.classList?.contains("checked") ||
          t?.getAttribute("aria-checked") === "true";
        if (!n) {
          (s.closest("label") || t || e)?.click();
          await a.sleep(100);
        }
      }
    }
    const i = document.querySelector("#struct-quantity input");
    if (i && i.value.trim() === "") {
      const t = e.inventory;
      const n = String(
        t != null && t !== ""
          ? t
          : this.resolveTmallInventoryString(e.movingConfig || {}, e) || "999",
      );
      this.setReactInputValue(i, n);
    }
    this.progressPopup.showCenterDialog("天猫搬家", "规格价格设置完成", true);
  }
  async _fillPriceAndInventory(e) {
    await this._fillPrices(e);
    const t = document.querySelector("#sell-field-merchantCode input");
    if (t) {
      let n = "";
      if (e.productCode_radio === "2") {
        n = e.goods_id || e.productId || "";
      } else if (e.productCode_radio === "4") {
        n =
          this._generateProductUrl(e.platform, e.goods_id) ||
          e.productUrl ||
          "";
      }
      if (n) {
        await this.setReactInputValue(t, n);
      }
    }
    try {
      await this._fillSkuRequiredFieldsByBatch(e);
    } catch (n) {}
  }
  async _fillSkuSpecTableThenSearchImagesBatch(e, t = "") {
    if (!this._isEmpty(e.sku_img)) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在回填 SKU 规格主图（表内）…",
        true,
      );
      await a.sleep(500);
      await this._fillSkuImagesInSkuTable(e);
      await this._dismissOpenOverlaysForNextStep("afterSkuSpecTableFill");
      await a.sleep(500);
    }
    if (!this.isTmallSkuSearchImageUploadEnabled(e)) {
      return;
    }
    this._ensureSkuInfoForSearchMainFromSkuListAndSkuImg(e);
    const n = document.getElementById("struct-sku");
    if (n) {
      n.scrollIntoView({
        block: "center",
        behavior: "auto",
      });
      await a.sleep(220);
    }
    const r = 28;
    const i = 260;
    const s = await this._waitFindTmallSkuSearchBatchMaskTrigger(r, i);
    if (s) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在批量回填 SKU 搜索主图…",
        true,
      );
      await a.sleep(400);
      await this._fillSkuSearchImagesBatchLikeSpec(e);
    } else if (this._tmSkuInfoHasAnySearchImg(e)) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在回填 SKU 搜索主图（表内）…",
        true,
      );
      await a.sleep(350);
      await this._fillSkuSearchImagesInSkuTableCells(e);
    }
  }
  _computeSkuDisplayPriceString(e, t) {
    if (!t) {
      return null;
    }
    let n;
    n =
      ((e.priceTypes === "2" || e.priceTypes === 2) && t.afterPrice) || t.price;
    n = parseFloat(n);
    if (n !== 0 && !n) {
      return null;
    }
    const r = parseFloat(e.num1 || 1);
    const i = parseFloat(e.num2 || 0);
    const s = parseInt(e.digit || 2, 10);
    let a;
    a = r > 0 ? (n * r + i).toFixed(s) : (n + i).toFixed(s);
    const o = parseFloat(a);
    if (!Number.isFinite(o) || o === 0) {
      const e = Number.isFinite(s) && s >= 0 ? Math.max(s, 2) : 2;
      return (9999.99).toFixed(e);
    }
    return a;
  }
  async _loadTmallXlsx() {
    this._tmallXlsxLoadPromise ||= Promise.resolve()
      .then(require.bind(require, 3959))
      .then((e) => e.default || e);
    return this._tmallXlsxLoadPromise;
  }
  async _tmallSkuTemplateFetchMeta() {
    const e = a.findElementByText("button", "批量导入", document, true);
    if (!e) {
      return {
        success: false,
        error: "no_batch_import_button",
      };
    }
    const t = document.querySelector(".tmall_sku_template_hook");
    if (t) {
      t.remove();
    }
    try {
      delete window.tmall_sku_template_data;
    } catch (s) {}
    e.click();
    const n = 10000;
    const r = 100;
    let i = 0;
    while (i < n) {
      await a.sleep(r);
      i += r;
      const e = window.tmall_sku_template_data;
      const t = document.querySelector(".tmall_sku_template_hook");
      if (e || t) {
        let n;
        let r;
        if (e) {
          n = e.data;
          r = e.catId;
        } else if (t) {
          n = decodeURIComponent(t.innerHTML);
          r = t.getAttribute("data-cat-id");
        }
        try {
          const e = typeof n === "string" ? JSON.parse(n) : n;
          const t = e && e.data && e.data.filePath;
          if (t) {
            const n = t.startsWith("http")
              ? t
              : `${window.location.origin}${t}`;
            return {
              success: true,
              catId: r,
              filePath: t,
              downloadUrl: n,
              data: e,
            };
          }
          return {
            success: true,
            catId: r,
            data: e,
          };
        } catch (o) {
          return {
            success: true,
            catId: r,
            rawData: n,
          };
        }
      }
    }
    return {
      success: false,
      error: "template_data_timeout",
    };
  }
  async _tmallSkuTemplateDownloadSheet(e) {
    const t = await this._loadTmallXlsx();
    const n = await a.Browser_axios_blob({
      url: e,
      method: "GET",
      headers: {
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
        "Accept-Language": "zh-CN,zh;q=0.9",
        "Sec-Fetch-Dest": "document",
        "Sec-Fetch-Mode": "navigate",
        "Sec-Fetch-Site": "none",
        "Sec-Fetch-User": "?1",
      },
    });
    if (!n) {
      throw new Error("[tRn][iRn] Browser_axios_blob 返回空");
    }
    const r = await n.arrayBuffer();
    const i = t.read(r, {
      type: "array",
    });
    const s = i.SheetNames[0];
    const o = i.Sheets[s];
    window.tmall_original_workbook = i;
    window.tmall_original_worksheet = o;
    window.tmall_original_sheet_name = s;
    const l = t.utils.sheet_to_json(o, {
      header: 1,
      defval: "",
    });
    if (!l || l.length < 2) {
      throw new Error("[tRn][iRn] 模板行数不足（需至少表头+1行）");
    }
    return l;
  }
  _tmallSkuTemplateFindHeaderRowIndex(e, t) {
    if (!e || !e.length || !t) {
      return -1;
    }
    for (let n = 0; n < e.length; n++) {
      const r = e[n];
      if (r && r.length) {
        for (let e = 0; e < r.length; e++) {
          if (r[e] === t) {
            const e = r.filter((e) => e && String(e).trim() !== "").length;
            if (e > 1) {
              return n;
            }
          }
        }
      }
    }
    return -1;
  }
  _tmallSkuTemplateExtractPriceText(e) {
    if (e == null) {
      return "";
    } else if (typeof e === "object" && e.price != null) {
      return String(e.price);
    } else {
      return String(e);
    }
  }
  _getStockModeInfo(e = {}) {
    const t = e?.movingConfig?.stock_mode ?? e?.stock_mode;
    const n = Number(t);
    const r = n === 2 ? 2 : 1;
    const i =
      e?.movingConfig?.stock_custom_value ??
      e?.stock_custom_value ??
      e?.inventory ??
      0;
    const s = parseInt(String(i), 10);
    const a = Number.isNaN(s) ? 0 : Math.max(0, s);
    return {
      mode: r,
      isSync: r === 1,
      isCustom: r === 2,
      customValue: a,
    };
  }
  _resolveFinalSkuStock(e = {}, t = null) {
    const n = this._getStockModeInfo(e);
    const r = n.isCustom ? n.customValue : t;
    if (r == null || r === "") {
      return {
        stockText: "",
        stockNum: NaN,
        shouldOffShelf: true,
        modeInfo: n,
      };
    }
    const i = parseInt(String(r), 10);
    if (Number.isNaN(i)) {
      return {
        stockText: String(r),
        stockNum: NaN,
        shouldOffShelf: false,
        modeInfo: n,
      };
    }
    const s = Math.max(0, i);
    return {
      stockText: String(s),
      stockNum: s,
      shouldOffShelf: s <= 0,
      modeInfo: n,
    };
  }
  _normalizeProductCodeMode(e) {
    if (!e) {
      return "1";
    }
    const t =
      e.productCode_radio != null && e.productCode_radio !== ""
        ? e.productCode_radio
        : e.productCode != null && e.productCode !== ""
          ? e.productCode
          : e.movingConfig &&
              e.movingConfig.productCode != null &&
              e.movingConfig.productCode !== ""
            ? e.movingConfig.productCode
            : "1";
    return String(t);
  }
  _getTmallFillPricesMerchantCodeAtIndex(e, t) {
    const n = this._normalizeProductCodeMode(e);
    if (n === "1" || t == null || t < 0) {
      return "";
    }
    let r = "";
    if (n === "2") {
      r = String(e.goods_id || e.productId || "");
    } else if (n === "4") {
      r = String(
        this._generateProductUrl(e.platform, e.goods_id || e.productId) || "",
      );
    }
    if (n === "3" && e.sku_sort && Array.isArray(e.sku_sort) && e.skuList) {
      const n = [];
      for (const t of e.sku_sort) {
        const r = e.skuList
          .map((e) => e && e.specMapping && e.specMapping[t])
          .filter(Boolean);
        const i = [...new Set(r)];
        n.push(i);
      }
      const r = this._generateSkuCodes(...n);
      if (r[t] != null && String(r[t]).trim() !== "") {
        return String(r[t]);
      } else {
        return "";
      }
    }
    if (r) {
      return String(r);
    } else {
      return "";
    }
  }
  _buildTmallSkuFiberRowPatch(e, t, n) {
    const r = (e) => {
      if (e == null || e === "") {
        return "0.00";
      }
      const t = parseFloat(String(e).replace(/,/g, ""));
      if (Number.isNaN(t)) {
        return "0.00";
      } else {
        return t.toFixed(2);
      }
    };
    const i = this._computeSkuDisplayPriceString(e, t);
    const s = r(i ?? "0");
    const a = this._resolveFinalSkuStock(e, t.stock);
    let o = a.stockNum;
    if (typeof o !== "number" || Number.isNaN(o)) {
      o = parseInt(String(a.stockText || "0"), 10) || 0;
    }
    o = Math.max(0, o);
    const l = {
      skuPrice: s,
      skuStock: o,
    };
    const c = this._getTmallFillPricesMerchantCodeAtIndex(e, n);
    if (c) {
      l.skuOuterId = String(c);
    }
    return l;
  }
  _tmallSkuTemplateHeaderIsMerchantCodeCol(e) {
    const t = String(e || "").trim();
    if (!t) {
      return false;
    }
    if (/商家编码|上架编码|货品编码|店铺商家编码/.test(t)) {
      return true;
    }
    const n = t.replace(/\s+/g, "");
    return !!/^sku编码$/i.test(n) || (!!/SKU/i.test(t) && !!t.includes("编码"));
  }
  _tmallSkuTemplateMergeRows(e, t) {
    const n = t.skuSpec || {};
    const r = Object.keys(n);
    const i = r[0];
    const s = this._tmallSkuTemplateFindHeaderRowIndex(e, i);
    if (s === -1) {
      return [];
    }
    const a = e[s];
    const o = {
      price: -1,
      inventory: -1,
      skuCode: -1,
      skuStatus: -1,
      skuSearchImg: -1,
    };
    r.forEach((e, t) => {
      o[`sku_${t + 1}`] = -1;
    });
    for (let x = 0; x < a.length; x++) {
      const e = String(a[x] || "").trim();
      if (e.includes("价格") || e === "价格（元）") {
        o.price = x;
      } else if (e === "数量") {
        o.inventory = x;
      } else if (
        o.skuCode === -1 &&
        this._tmallSkuTemplateHeaderIsMerchantCodeCol(e)
      ) {
        o.skuCode = x;
      } else if (e === "是否上架") {
        o.skuStatus = x;
      } else if (e === "SKU搜索主图" || e.includes("搜索主图")) {
        o.skuSearchImg = x;
      } else {
        const t = r.indexOf(e);
        if (t !== -1) {
          o[`sku_${t + 1}`] = x;
        }
      }
    }
    this._normalizeProductCodeMode(t);
    o.skuCode;
    const { sku_sort: l, price_detail: c } = t;
    const u = (e, n) => {
      const r = e && e.skuCode != null ? String(e.skuCode) : "";
      if (!t || this._normalizeProductCodeMode(t) === "1") {
        return (r || (t.base_attr && t.base_attr.货号) || "").trim();
      }
      let i = n;
      if (t.skuList && e && e.skuId != null) {
        const n = t.skuList.findIndex(
          (t) => t && String(t.skuId) === String(e.skuId),
        );
        if (n >= 0) {
          i = n;
        }
      }
      const s = this._getTmallFillPricesMerchantCodeAtIndex(t, i);
      if (s && String(s).trim() !== "") {
        return String(s).trim();
      } else {
        return (r || (t.base_attr && t.base_attr.货号) || "").trim();
      }
    };
    let d = [];
    let p = [];
    let h = [];
    let f = [];
    let m = [];
    let g = [];
    if (l && l.length !== 0) {
      d = (c || []).map((e) => this._tmallSkuTemplateExtractPriceText(e.price));
      p = (c || []).map((e) => e.path.join("   "));
      h = (c || []).map((e) => e.inventory);
      f = (c || []).map((e, t) => u(e, t));
      m = (c || []).map((e) => e.skuStatus);
      g = (c || []).map((e) => e.skuId);
    } else if (c && c.length > 0) {
      d.push(this._tmallSkuTemplateExtractPriceText(c[0].price));
      p.push(c[0].path.join("   "));
      h.push(c[0].inventory ?? 99);
      f.push(u(c[0], 0));
      m.push(c[0].skuStatus);
      g.push(c[0].skuId);
    }
    const y = [];
    for (let x = 0; x < p.length; x++) {
      y.push({
        price: d[x],
        inventory: h[x],
        skuCode: f[x],
        index: x,
        originalPath: p[x],
        skuStatus: m[x],
        skuId: g[x],
      });
    }
    const _ = (e) =>
      String(e || "")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .replace(/[()（）\[\]【】]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
    const w = (e, t) => {
      if (e.length !== t.length) {
        return false;
      }
      for (let n = 0; n < e.length; n++) {
        if (e[n] !== t[n]) {
          return false;
        }
      }
      return true;
    };
    const b = y.map((e, t) => ({
      normalizedArray: String(e.originalPath || "")
        .split("   ")
        .map((e) => _(e))
        .filter((e) => e !== ""),
      data: {
        ...e,
        dataIndex: t,
      },
    }));
    const v = e.slice(s + 1);
    const k = [];
    const S = v.map((e) => (e ? e.slice() : e));
    for (let x = 0; x < S.length; x++) {
      const e = S[x];
      if (!e || !e.length || e.every((e) => !e || String(e).trim() === "")) {
        continue;
      }
      const n = [];
      r.forEach((t, r) => {
        const i = o[`sku_${r + 1}`];
        if (i !== -1 && e[i] != null) {
          const t = _(String(e[i]));
          if (t !== "") {
            n.push(t);
          }
        }
      });
      if (n.length === 0) {
        continue;
      }
      let i = null;
      for (const t of b) {
        if (w(n, t.normalizedArray)) {
          i = t.data;
          break;
        }
      }
      if (i) {
        0;
        const n = this._resolveFinalSkuStock(t, i.inventory);
        if (o.price !== -1 && i.price != null && i.price !== "") {
          e[o.price] = String(i.price);
        }
        if (o.inventory !== -1 && n.stockText !== "") {
          e[o.inventory] = String(n.stockText);
        }
        if (o.skuCode !== -1 && i.skuCode && String(i.skuCode).trim() !== "") {
          e[o.skuCode] = String(i.skuCode);
        }
        let r = i.skuStatus;
        if (r == null) {
          const e = n.stockNum;
          const t = i.price;
          const s = !!Number.isNaN(e) || e <= 0;
          r = s || t === "" || t === 0 || t === "0" || t == null ? 0 : 1;
        }
        if (o.skuStatus === -1 && r === 0) {
          if (o.price !== -1) {
            e[o.price] = "9999";
          }
          if (o.inventory !== -1) {
            e[o.inventory] = "0";
          }
        } else if (o.skuStatus !== -1) {
          e[o.skuStatus] = r === 0 ? "0" : "1";
        }
      } else {
        k.push({
          rowIndex: x + 1,
          keys: n,
        });
      }
    }
    k.length;
    return [...e.slice(0, s + 1), ...S];
  }
  async _tmallSkuTemplateBuildFile(e, t) {
    const n = await this._loadTmallXlsx();
    const r = window.tmall_original_workbook;
    const i = window.tmall_original_worksheet;
    const s = t.goods_id || t.productId || "sku";
    if (!r || !i) {
      const t = n.utils.book_new();
      const r = n.utils.aoa_to_sheet(e);
      r["!margins"] = {
        left: 0.7,
        right: 0.7,
        top: 0.75,
        bottom: 0.75,
        header: 0.3,
        footer: 0.3,
      };
      t.Props = {
        Author: "Apache POI",
        Application: "Apache POI",
      };
      n.utils.book_append_sheet(t, r, "SKU数据");
      const i = n.write(t, {
        bookType: "xlsx",
        type: "array",
        compression: true,
      });
      const a = new File([i], `sku_${s}_${Date.now()}.xlsx`, {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      return a;
    }
    const a = n.utils.book_new();
    const o = n.utils.decode_range(i["!ref"] || "A1");
    const l = {};
    for (const f in i) {
      if (f.startsWith("!")) {
        l[f] = i[f];
      } else {
        l[f] = {
          ...i[f],
        };
      }
    }
    let c = o.e.r;
    let u = o.e.c;
    for (let f = 0; f < e.length; f++) {
      const t = e[f];
      if (t) {
        if (f > c) {
          c = f;
        }
        for (let e = 0; e < t.length; e++) {
          if (e > u) {
            u = e;
          }
          const r = n.utils.encode_cell({
            r: f,
            c: e,
          });
          const i = t[e];
          if (i === "" || i == null) {
            if (l[r]) {
              delete l[r];
            }
          } else if (l[r]) {
            l[r].v = i;
            l[r].t = "s";
            l[r].w = String(i);
          } else {
            l[r] = {
              v: i,
              t: "s",
              w: String(i),
            };
          }
        }
      }
    }
    l["!ref"] = n.utils.encode_range({
      s: {
        r: 0,
        c: 0,
      },
      e: {
        r: c,
        c: u,
      },
    });
    const d = window.tmall_original_sheet_name || "sku批量上传";
    n.utils.book_append_sheet(a, l, d);
    if (r.SheetNames && r.SheetNames.length > 1) {
      for (let f = 1; f < r.SheetNames.length; f++) {
        const e = r.SheetNames[f];
        const t = r.Sheets[e];
        if (t) {
          const r = {};
          for (const e in t) {
            if (e.startsWith("!")) {
              r[e] = t[e];
            } else {
              r[e] = {
                ...t[e],
              };
            }
          }
          n.utils.book_append_sheet(a, r, e);
        }
      }
    }
    a.Props = r.Props
      ? {
          ...r.Props,
        }
      : {
          Author: "Apache POI",
          Application: "Apache POI",
        };
    l["!margins"] ||= {
      left: 0.7,
      right: 0.7,
      top: 0.75,
      bottom: 0.75,
      header: 0.3,
      footer: 0.3,
    };
    const p = n.write(a, {
      bookType: "xlsx",
      type: "array",
      compression: true,
    });
    const h = new File([p], `SKU模板_${s}_${Date.now()}.xls`, {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    return h;
  }
  async _tmallSkuTemplateAttachFile(e) {
    const t = document.querySelector('input[type="file"][name="file"]');
    if (!t) {
      throw new Error("[tRn][lRn] 未找到 input[type=file][name=file]");
    }
    const n = new DataTransfer();
    n.items.add(e);
    t.files = n.files;
    t.dispatchEvent(
      new Event("change", {
        bubbles: true,
      }),
    );
    await a.sleep(100);
  }
  async _executeTmallSkuTemplateImport(e) {
    try {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在获取 SKU 模板…",
        true,
      );
      const t = await this._tmallSkuTemplateFetchMeta();
      if (!t.success || !t.downloadUrl) {
        return false;
      }
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在下载并解析模板…",
        true,
      );
      const n = await this._tmallSkuTemplateDownloadSheet(t.downloadUrl);
      if (!e.skuSpec || !Object.keys(e.skuSpec).length) {
        return false;
      }
      if (!e.price_detail || !e.price_detail.length) {
        return false;
      }
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "正在合并价格到模板…",
        true,
      );
      const r = this._tmallSkuTemplateMergeRows(n, e);
      if (!r || r.length < 2) {
        return false;
      }
      const i = await this._tmallSkuTemplateBuildFile(r, e);
      const s = Array.from(
        document.querySelectorAll(
          "div.next-overlay-wrapper.opened div[role='dialog'] div[id*='dialog-title-']",
        ),
      ).find((e) => (e.textContent || "").trim() === "批量导入");
      const o = s ? s.closest("div[role='dialog']") : null;
      if (!o) {
        throw new Error("未找到「批量导入」对话框");
      }
      const l = Array.from(
        o.querySelectorAll("ul[role='tablist'].next-tabs-nav li"),
      ).find((e) => (e.textContent || "").trim() === "模板上传");
      if (l && l.getAttribute("aria-selected") === "false") {
        l.click();
      } else if (!document.querySelector('input[type="file"][name="file"]')) {
        throw new Error("未找到上传控件");
      }
      await this._tmallSkuTemplateAttachFile(i);
      await a.sleep(100);
      await a.waitForElement(
        () => o.querySelector("div.upload-list"),
        15,
        false,
      );
      const c = () => {
        const e = Array.from(
          o.querySelectorAll("div.next-dialog-footer button.next-dialog-btn"),
        );
        let t = e.find((e) => {
          const t = (
            e.querySelector(".next-btn-helper")?.textContent ||
            e.textContent ||
            ""
          ).trim();
          return t === "确认识别" || t.includes("识别中");
        });
        t ||= a.findElementByText("button", "确认识别", o, true);
        return t;
      };
      let u = c();
      if (!u) {
        const e = o.querySelector("a[role='button'].next-dialog-close");
        if (e) {
          e.click();
        }
        throw new Error("未找到「确认识别」按钮");
      }
      let d = 0;
      for (let e = 1; e <= 3; e++) {
        u = c();
        if (!u) {
          break;
        }
        const e = (
          u.querySelector(".next-btn-helper")?.textContent ||
          u.textContent ||
          ""
        ).trim();
        if (e.includes("识别中")) {
          break;
        }
        u.click();
        d++;
        const t = 1000 + Math.floor(Math.random() * 1001);
        await a.sleep(t);
      }
      if (d === 0) {
        throw new Error("未执行「确认识别」点击");
      }
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "SKU 模板已提交识别",
        true,
      );
      return true;
    } catch (t) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        `模板导入失败: ${t.message || t}`,
        true,
      );
      return false;
    }
  }
  async _logTmallSkuTemplateBranch(e, t) {
    const n = await this._executeTmallSkuTemplateImport(e);
    return n;
  }
  _logFillPricesDataAlignment(e) {
    if (e.skuList && e.skuList.length) {
      e.skuList.length;
    }
    if (e.price_detail && Array.isArray(e.price_detail)) {
      e.price_detail.length;
    }
    if (e.sku_key && typeof e.sku_key === "object") {
      Object.keys(e.sku_key).length;
    }
    let t = 0;
    if (e.skuSpec && typeof e.skuSpec === "object") {
      const n = Object.values(e.skuSpec)
        .map((e) =>
          e instanceof Set ? e.size : Array.isArray(e) ? e.length : 0,
        )
        .filter((e) => e > 0);
      if (n.length) {
        t = n.reduce((e, t) => e * t, 1);
      }
    }
    document.querySelectorAll(
      "table.sell-sku-inner-table-new.sell-sku-body-table tr.sku-table-row",
    ).length;
    document.querySelectorAll('[id$="-skuPrice"]').length;
  }
  async _fillPrices(e) {
    return this._fillPricesV2(e);
  }
  _logTmallSkuVirtualListReactHint() {
    const e = document.getElementById("struct-sku");
    if (e) {
      Object.keys(e).filter((e) => e.includes("react") || e.includes("React"));
    }
  }
  _findTmallSkuAssistantInput() {
    const e = document.getElementById("struct-sku");
    const t = [];
    if (e) {
      t.push(
        e.querySelector('input[placeholder="请输入指令"]'),
        e.querySelector("span.next-input.search.assistant input"),
        e.querySelector("span.next-input.expand.search.assistant input"),
        e.querySelector(".search.assistant input"),
      );
    }
    t.push(
      document.querySelector('#struct-sku input[placeholder="请输入指令"]'),
    );
    t.push(
      document.querySelector("span.next-input.expand.search.assistant input"),
    );
    for (const n of t) {
      if (n && n.tagName === "INPUT") {
        return n;
      }
    }
    return null;
  }
  _buildTmallSkuAssistantPriceStockInstruction(e, t = {}) {
    const n = typeof t.maxChars === "number" ? t.maxChars : 12000;
    const r = Array.isArray(e.sku_sort) ? e.sku_sort : [];
    const i = [];
    i.push(
      "【口袋参谋搬家】请根据下列销售规格组合，将天猫后台 SKU 列表中对应行的销售价格与库存修改为指定数值（每条独立生效，无法匹配的规格可跳过）。",
    );
    const s = Array.isArray(e.skuList) ? e.skuList : [];
    for (let o = 0; o < s.length; o++) {
      const t = s[o];
      if (!t) {
        continue;
      }
      const n = this._computeSkuDisplayPriceString(e, t);
      if (n == null || String(n).trim() === "") {
        continue;
      }
      const a = this._resolveFinalSkuStock(e, t.stock);
      let l = "";
      if (a && a.stockText !== "" && a.stockText != null) {
        l = `，库存改为${a.stockText}`;
      } else if (a && a.shouldOffShelf) {
        l = "，库存为0（若页面有上架开关请关闭以对应下架）";
      }
      const c = [];
      for (let e = 0; e < r.length; e++) {
        const n = r[e];
        const i =
          t.specMapping && t.specMapping[n] != null
            ? String(t.specMapping[n]).trim()
            : "";
        if (i) {
          c.push(i);
        }
      }
      const u = c.length ? c.join("+") : `SKU序号${o + 1}`;
      i.push(`把「${u}」的销售价格改成${n}元${l}。`);
    }
    let a = i.join("");
    if (a.length > n) {
      a =
        a.slice(0, n) +
        "\n…（指令过长已截断，其余 SKU 仍将由下方表格自动回填或请分次搬家）";
    }
    return a;
  }
  async _injectTmallSkuAssistantPriceStockContext(e) {
    const t = document.getElementById("struct-sku");
    if (t) {
      t.scrollIntoView({
        behavior: "auto",
        block: "center",
      });
    }
    await new Promise((e) =>
      requestAnimationFrame(() => requestAnimationFrame(e)),
    );
    const n = this._findTmallSkuAssistantInput();
    if (!n) {
      return false;
    }
    const r = this._buildTmallSkuAssistantPriceStockInstruction(e);
    return (
      !!r && !(r.length < 30) && (await this.setReactInputValue(n, r), true)
    );
  }
  async _nudgeTmallSkuVirtualScroll() {
    const e = document.querySelector(
      "table.sell-sku-inner-table-new.sell-sku-body-table",
    );
    if (!e) {
      return;
    }
    const t =
      document.querySelector("div#struct-sku") || e.closest("div#struct-sku");
    const n = [
      e.closest("div.ver-scroll-wrap"),
      t?.querySelector("div.ver-scroll-wrap"),
      t?.querySelector(".next-table-body"),
      t?.querySelector(".next-table-body-inner"),
      t?.querySelector(".virtual-table"),
    ].filter(Boolean);
    const r = Array.from(new Set(n))
      .filter((e) => e && e.scrollHeight - e.clientHeight > 2)
      .sort(
        (e, t) =>
          t.scrollHeight - t.clientHeight - (e.scrollHeight - e.clientHeight),
      );
    const i = r[0];
    if (!i) {
      return;
    }
    const s = Math.max(0, i.scrollHeight - i.clientHeight);
    const o = i.scrollTop;
    const l = Math.min(120, Math.max(40, Math.floor(i.clientHeight * 0.15)));
    const c = (e) => {
      i.scrollTop = e;
      i.dispatchEvent(
        new Event("scroll", {
          bubbles: true,
        }),
      );
    };
    c(Math.min(o + l, s));
    await a.sleep(50);
    c(Math.min(o + l * 2, s));
    await a.sleep(50);
    c(o);
    await a.sleep(40);
  }
  async _tryFillPricesViaReactFiber(e) {
    const t = e.skuList && e.skuList.length ? e.skuList.length : 0;
    if (t === 0) {
      return false;
    }
    if (t < m) {
      return false;
    }
    const n = h();
    if (!n) {
      return false;
    }
    const r = n.refresh();
    if (!r || !Array.isArray(r.dataSource) || r.dataSource.length === 0) {
      return false;
    }
    const i = r.dataSource.length;
    const s = Math.abs(i - t);
    const a = Math.max(8, Math.ceil(t * 0.06));
    if (s > a) {
      return false;
    }
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      "正在批量写入价库（Fiber·hksetv1 整表遍历）…",
      true,
    );
    const o = n.batchPatchAllDataSourceRows(e.skuList, (t, n) =>
      this._buildTmallSkuFiberRowPatch(e, t, n),
    );
    if (!o) {
      return false;
    }
    const l = o.touchedListIndices;
    let c = 0;
    let u = 0;
    for (let h = 0; h < e.skuList.length; h++) {
      const t = e.skuList[h];
      if (t) {
        if (l && l.has(h)) {
          c++;
        } else {
          u++;
        }
      } else {
        u++;
      }
    }
    const d = Math.floor(t * 0.95);
    const p = c >= d && u <= Math.max(3, Math.ceil(t * 0.03));
    if (p) {
      await this._nudgeTmallSkuVirtualScroll();
    }
    return p;
  }
  async _fillPricesV2FiberTail(e, t, n) {
    const r = document.querySelector("#skuStock");
    if (r) {
      const t = this._getStockModeInfo(e);
      if (t.isCustom) {
        const e = String(t.customValue);
        this.setReactInputValueEasy(r, e);
        await a.sleep(100);
        const n = $('.sku-multi span:contains("批量填写")');
        if (n) {
          n.parent().click();
        }
      }
    }
    n("Step7 批量库存（Fiber 尾段）");
    ((Date.now() - t) / 1000).toFixed(1);
    this.progressPopup.showCenterDialog("天猫搬家", "规格价格设置完成", true);
  }
  async _fillPricesV2(e) {
    const t = Date.now();
    const n = (e) => {
      ((Date.now() - t) / 1000).toFixed(2);
    };
    const r = window.__KDCM_INTERCEPTOR_DISABLED__;
    window.__KDCM_INTERCEPTOR_DISABLED__ = true;
    try {
      return await this._fillPricesV2Inner(e, t, n);
    } finally {
      window.__KDCM_INTERCEPTOR_DISABLED__ = r;
    }
  }
  async _fillPricesV2Inner(e, t, n) {
    this.progressPopup.showCenterDialog("天猫搬家", "正在填充商品价格", true);
    await a.sleep(300);
    n("初始化 + sleep300");
    const r = document.getElementById("struct-sku");
    if (r) {
      r.scrollIntoView({
        behavior: "auto",
        block: "center",
      });
    }
    if (!e.skuList || e.skuList.length === 0) {
      return;
    }
    this._getStockModeInfo(e);
    const i =
      e.price_detail &&
      Array.isArray(e.price_detail) &&
      e.price_detail.length > 0
        ? e.price_detail.length
        : e.skuList.length;
    if (i > 150) {
      const t = await this._logTmallSkuTemplateBranch(e, i);
      this._logFillPricesDataAlignment(e);
      if (t) {
        return;
      }
    } else {
      this._logFillPricesDataAlignment(e);
    }
    n("Phase0 模板阈值检查");
    await a.sleep(500);
    n("sleep500");
    const s = await this._tryFillPricesViaReactFiber(e);
    if (s) {
      n("Fiber dataSource 批量价库");
      await this._fillPricesV2FiberTail(e, t, n);
      return;
    }
    const o = document.querySelector(
      "table.sell-sku-inner-table-new.sell-sku-body-table",
    );
    if (!o) {
      return;
    }
    const l =
      document.querySelector("div#struct-sku") || o.closest("div#struct-sku");
    const c = [
      o.closest("div.ver-scroll-wrap"),
      l?.querySelector("div.ver-scroll-wrap"),
      l?.querySelector(".next-table-body"),
      l?.querySelector(".next-table-body-inner"),
      l?.querySelector(".virtual-table"),
    ].filter(Boolean);
    const u = Array.from(new Set(c))
      .filter((e) => e && e.scrollHeight - e.clientHeight > 2)
      .sort(
        (e, t) =>
          t.scrollHeight - t.clientHeight - (e.scrollHeight - e.clientHeight),
      );
    n("Step1 找表格+滚动容器");
    const d = (e) =>
      String(e == null ? "" : e)
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .replace(/\s+/g, "")
        .trim()
        .toLowerCase();
    const p = (e) =>
      [...e]
        .filter((e) => e != null && String(e).trim() !== "")
        .map((e) =>
          d(e)
            .replace(/[【】\[\]{}（）()「」《》]/g, "")
            .replace(/[,，。、！!？?；;：:]/g, ""),
        )
        .sort()
        .join("")
        .toLowerCase();
    const h = (t) => {
      const n = new Set();
      if (!t) {
        return n;
      }
      const r = (e) => {
        const t = String(e == null ? "" : e).trim();
        if (t) {
          n.add(t);
        }
      };
      const i = (e) => {
        t.querySelectorAll(e).forEach((e) => {
          const t = e.getAttribute("title");
          if (t && t.trim()) {
            r(t);
          }
        });
      };
      const s = t.querySelectorAll(
        'td.is-sale-prop textarea[data-real="true"], td.is-sale-prop textarea:not([data-fake="true"])',
      );
      if (s.length > 0) {
        s.forEach((e) => r(e.value));
      } else {
        t.querySelectorAll('textarea[data-real="true"]').forEach((e) =>
          r(e.value),
        );
      }
      t.querySelectorAll(
        "td.is-sale-prop .sell-sku-cell-text-content, td.is-sale-prop p[title]",
      ).forEach((e) => {
        const t = (e.getAttribute("title") || e.textContent || "")
          .replace(/\u200B/g, "")
          .trim();
        if (t) {
          r(t);
        }
      });
      if (n.size === 0) {
        t.querySelectorAll('textarea:not([data-fake="true"])').forEach((e) =>
          r(e.value),
        );
      }
      if (n.size === 0) {
        i("span[title]");
        i("p[title]");
      }
      if (n.size === 0) {
        i("[title]");
      }
      const a = e.sku_sort && Array.isArray(e.sku_sort) ? e.sku_sort.length : 0;
      if (a > 0 && n.size < a) {
        t.querySelectorAll("td.is-sale-prop span, td.is-sale-prop p").forEach(
          (e) => {
            if (
              e.closest(
                '.sell-sku-cell-money, [id*="skuPrice"], [id*="skuStock"]',
              )
            ) {
              return;
            }
            const t = (e.getAttribute("title") || e.textContent || "")
              .replace(/\u200B/g, "")
              .trim();
            if (t) {
              r(t);
            }
          },
        );
        const e = t.querySelector(
          ".sell-sku-cell-newColorSelect span[title], .sell-sku-cell-newColorSelect span",
        );
        if (e) {
          const t = (e.getAttribute("title") || e.textContent || "")
            .replace(/\u200B/g, "")
            .trim();
          if (t) {
            r(t);
          }
        }
      }
      return n;
    };
    const f = (e) => p(h(e));
    const g = (e) => {
      const t = Math.max(0, e.scrollHeight - e.clientHeight);
      if (t <= 0) {
        return true;
      }
      if (e.scrollTop >= t - 4) {
        return true;
      }
      const n =
        e.closest(".sell-sku-table-wrap-new, #struct-sku") ||
        document.getElementById("struct-sku");
      const r = (n || document).querySelector(
        "p.bottom-notifier, .bottom-notifier",
      );
      if (r) {
        const e = (r.textContent || "").replace(/\s/g, "");
        if (e.includes("到底")) {
          return true;
        }
      }
      return false;
    };
    const y = [];
    for (let a = 0; a < (e.sku_sort ? e.sku_sort.length : 0); a++) {
      const t = e[`attr${a + 1}_list`];
      if (Array.isArray(t) && t.length > 0) {
        y.push(t.map(String));
      }
    }
    const _ = new Set();
    if (e.price_detail && e.price_detail.length) {
      for (const a of e.price_detail) {
        if (a.path && a.path.length) {
          _.add(p(a.path));
        }
      }
    }
    const w = [];
    if (y.length >= 2) {
      const e = (e) =>
        e && e.length !== 0
          ? e.reduce(
              (e, t) => {
                const n = [];
                for (const r of e) {
                  for (const e of t) {
                    n.push([...r, e]);
                  }
                }
                return n;
              },
              [[]],
            )
          : [[]];
      const t = e(y);
      let n = 0;
      for (const r of t) {
        const e = p(r);
        if (!_.has(e)) {
          w.push({
            path: r,
            price: {
              price: "9999",
            },
            inventory: "0",
            skuId: "fake_" + n++,
            propPath: "",
            isFakePad: true,
          });
        }
      }
    } else {
      y.length;
    }
    const b = [...(e.price_detail || []), ...w];
    n("Step3 预补充笛卡尔积");
    const v = new Map();
    for (let a = 0; a < b.length; a++) {
      const e = b[a];
      if (!e.path || !e.path.length) {
        continue;
      }
      const t = p(e.path);
      if (t) {
        if (!v.has(t)) {
          v.set(t, {
            pd: e,
            pdIdx: a,
          });
        }
      }
    }
    [...v.keys()].slice(0, 5);
    n("Step4 建立pdNormKeyMap索引");
    const k = new Map();
    for (const a of e.skuList || []) {
      if (a != null && a.skuId != null) {
        k.set(String(a.skuId), a);
      }
    }
    for (let a = 0; a < b.length; a++) {
      const t = b[a];
      if (t.__preCalc) {
        continue;
      }
      let n = "0";
      let r = "";
      let i = false;
      if (t.isFakePad) {
        n = "9999.00";
        r = "0";
        i = true;
      } else {
        const s = t.skuId != null ? k.get(String(t.skuId)) : null;
        const a = s ? this._computeSkuDisplayPriceString(e, s) : null;
        if (a) {
          n = a;
        } else {
          n = "0";
          i = true;
        }
        const o = s != null ? s.stock : t.inventory;
        const l = this._resolveFinalSkuStock(e, o);
        r = l.stockText;
        if (l.shouldOffShelf) {
          i = true;
        }
      }
      t.__preCalc = {
        priceText: n,
        stockText: r,
        shouldOffShelf: i,
      };
    }
    n("Step4.5 预计算价库");
    const S = (e) => {
      if (!e) {
        return null;
      }
      const t = f(e);
      if (t && v.has(t)) {
        return v.get(t);
      }
      if (t) {
        return null;
      }
      const n = e.querySelector('td[id$="-skuPrice"]');
      const r = n && /^(\d+)-skuPrice$/.exec(n.id);
      if (r) {
        const e = parseInt(r[1], 10);
        if (!Number.isNaN(e) && e >= 0 && e < b.length) {
          return {
            pd: b[e],
            pdIdx: e,
          };
        }
      }
      return null;
    };
    const x = new Map();
    for (const a of e.skuList || []) {
      if (a != null && a.skuId != null) {
        x.set(String(a.skuId), a);
      }
    }
    const C = new Set();
    const E = new Set();
    const I = (e, t) => {
      0;
    };
    const T = new Set();
    const A = new Map();
    const P = (e, t) => {
      if (t && A.has(t)) {
        return A.get(t);
      }
      const n = S(e);
      if (t) {
        A.set(t, n);
      }
      return n;
    };
    const D = (t, n) => {
      if (!t || !t.isConnected) {
        return false;
      }
      const r = t.querySelector('td[id$="-skuPrice"]');
      if (!r || !r.isConnected) {
        return false;
      }
      const i = r.querySelector("input");
      if (!i || !i.isConnected) {
        return false;
      }
      const { pd: s, pdIdx: a } = n;
      const o = s.__preCalc || {
        priceText: "0",
        stockText: "",
        shouldOffShelf: true,
      };
      const l = b.length <= m;
      if (l) {
        this.setReactInputValueEasy(i, o.priceText);
      } else {
        this.setReactInputValueInputOnly(i, o.priceText);
      }
      if (!s.isFakePad && e.productCode_radio !== "1") {
        let n = a;
        if (s && s.skuId != null && e.skuList && e.skuList.length) {
          const t = e.skuList.findIndex(
            (e) => e && String(e.skuId) === String(s.skuId),
          );
          if (t >= 0) {
            n = t;
          }
        }
        const r = this._getTmallFillPricesMerchantCodeAtIndex(e, n);
        if (r) {
          const e =
            t.querySelector(
              '.sell-sku-cell.sell-sku-cell-input[id*="skuOuterId"] input',
            ) ||
            t.querySelector('.sell-sku-cell-input[id*="skuOuterId"] input');
          if (e && e.isConnected && !(e.value || "").trim()) {
            this.setReactInputValueInputOnly(e, r);
          }
        }
      }
      if (o.stockText !== "") {
        const e = t.querySelector('td[id$="-skuStock"] input');
        if (e && e.isConnected) {
          this.setReactInputValueEasy(e, o.stockText);
        } else {
          i.dispatchEvent(
            new Event("blur", {
              bubbles: true,
            }),
          );
        }
      } else if (!l) {
        i.dispatchEvent(
          new Event("blur", {
            bubbles: true,
          }),
        );
      }
      if (!l && o.stockText !== "") {
        const e = t.querySelector('td[id$="-skuStock"] input');
        if (e && e.isConnected) {
          i.dispatchEvent(
            new Event("blur", {
              bubbles: true,
            }),
          );
        }
      }
      if (o.shouldOffShelf && r.id) {
        T.add(r.id);
      }
      if (r.id) {
        E.add(r.id);
      }
      C.add(a);
      return true;
    };
    const M = b.length;
    const O = 10;
    const L = 1500;
    const R = 1;
    const N = 800;
    const q = (e) => new Promise((t) => setTimeout(t, e));
    const j = (e) => {
      let t = 0;
      const n = document.querySelectorAll(
        'tr.sku-table-row td[id$="-skuPrice"]',
      );
      const r = [];
      n.forEach((e) => {
        if (e.id) {
          r.push(e.id);
        }
      });
      for (const i of r) {
        if (t >= e) {
          break;
        }
        const n = document.getElementById(i);
        if (!n || !n.isConnected) {
          continue;
        }
        const r = n.closest("tr.sku-table-row");
        if (!r || !r.isConnected) {
          continue;
        }
        const s = P(r, i);
        if (s && !C.has(s.pdIdx) && D(r, s)) {
          t++;
        }
      }
      return t;
    };
    if (u.length) {
      const e = u[0];
      e.scrollTop = 0;
      e.dispatchEvent(
        new Event("scroll", {
          bubbles: true,
        }),
      );
      await q(N);
      let t = 0;
      const n = 8;
      let r = 0;
      const i = Math.min(400, Math.max(80, Math.ceil(M / 5)));
      let s = 0;
      let a = 0;
      let o = 0;
      while (C.size < M && r < i) {
        const i = Date.now();
        if (i - s > 800) {
          this.progressPopup.showCenterDialog(
            "天猫搬家",
            `填充价格(${C.size}/${M})`,
            true,
          );
          s = i;
        }
        let l = 0;
        for (let e = 0; e < R; e++) {
          const e = j(O);
          if (e === 0) {
            break;
          }
          l += e;
          a += e;
          o++;
          await q(L);
        }
        if (l > 0) {
          t = 0;
        } else {
          t++;
        }
        if (t >= n) {
          break;
        }
        if (g(e) && t >= 3) {
          break;
        }
        const c = Math.max(Math.floor(e.clientHeight * 0.4), 140);
        e.scrollTop = Math.min(
          Math.max(0, e.scrollHeight - e.clientHeight),
          e.scrollTop + c,
        );
        e.dispatchEvent(
          new Event("scroll", {
            bubbles: true,
          }),
        );
        await q(N);
        A.clear();
        r++;
      }
    } else {
      let e = 0;
      let t = 0;
      while (1) {
        const n = j(O);
        if (n === 0) {
          break;
        }
        e += n;
        t++;
        await q(L);
      }
    }
    n("Step6 主滚动循环");
    if (T.size > 0 && u.length) {
      const e = u[0];
      e.scrollTop = 0;
      e.dispatchEvent(
        new Event("scroll", {
          bubbles: true,
        }),
      );
      await a.sleep(200);
      const t = new Set();
      let n = 0;
      const r = Math.min(60, Math.ceil(T.size / 5) + 10);
      let i = 0;
      let s = 0;
      while (t.size < T.size && n < r) {
        const r = Date.now();
        if (r - s > 500) {
          this.progressPopup.showCenterDialog(
            "天猫搬家",
            `处理下架(${t.size}/${T.size})`,
            true,
          );
          s = r;
        }
        let o = 0;
        for (const e of T) {
          if (t.has(e)) {
            continue;
          }
          const n = document.getElementById(e);
          if (!n || !n.isConnected) {
            continue;
          }
          const r = n.closest("tr.sku-table-row");
          if (!r || !r.isConnected) {
            continue;
          }
          const s = r.querySelector('[role="switch"]');
          if (s && s.getAttribute("aria-checked") === "1") {
            s.click();
            i++;
          }
          t.add(e);
          o++;
          if (i % 4 === 0) {
            await a.sleep(60);
          }
        }
        if (o === 0) {
          const t = Math.max(0, e.scrollHeight - e.clientHeight);
          if (e.scrollTop >= t - 4) {
            break;
          }
          e.scrollTop = Math.min(
            t,
            e.scrollTop + Math.floor(e.clientHeight * 0.7),
          );
          e.dispatchEvent(
            new Event("scroll", {
              bubbles: true,
            }),
          );
          await a.sleep(200);
        } else {
          await a.sleep(120);
        }
        n++;
      }
    }
    n("Step6.5 批量下架");
    if (C.size < M) {
      this._logTmallSkuVirtualListReactHint();
    }
    const F = document.querySelector("#skuStock");
    if (F) {
      const t = this._getStockModeInfo(e);
      if (t.isCustom) {
        const e = String(t.customValue);
        this.setReactInputValueEasy(F, e);
        await a.sleep(100);
        const n = $('.sku-multi span:contains("批量填写")');
        if (n) {
          n.parent().click();
        }
      }
    }
    n("Step7 批量库存写入");
    const U = Math.max(
      1,
      (e.price_detail && e.price_detail.length) || e.skuList.length || 0,
    );
    const B =
      e.price_detail && e.price_detail.length ? e.price_detail.length : 0;
    const V = [...C].filter((e) => e < B).length;
    const z = V / U;
    const W = U > 300 ? 0.06 : U > 120 ? 0.08 : 0.1;
    if (z < W && V === 0 && U > 0 && C.size === 0) {
      const e = `[填充价格V2][安全保护] 未匹配到任何真实 SKU（0/${U}），且 filledPd=0，中止补扫，避免误写 9999。`;
      throw new Error(e);
    }
    if (v.size > 0 && u.length) {
      this.progressPopup.showCenterDialog(
        "天猫搬家",
        "检查是否有遗漏...",
        true,
      );
      const e = u[0];
      e.scrollTop = 0;
      e.dispatchEvent(
        new Event("scroll", {
          bubbles: true,
        }),
      );
      await a.sleep(300);
      const t = new Set();
      let n = 0;
      const r = 25;
      let i = 0;
      let s = 0;
      const o = Math.max(100, b.length + 50);
      let l = 0;
      let c = -1;
      let d = -1;
      let p = 0;
      let h = 0;
      while (n < r) {
        if (l >= o) {
          break;
        }
        const u = Date.now();
        if (u - h > 600) {
          this.progressPopup.showCenterDialog(
            "天猫搬家",
            `检查遗漏(${n + 1}/${r}) 已补填${i}`,
            true,
          );
          h = u;
        }
        const f = document.querySelectorAll(
          'tr.sku-table-row td[id$="-skuPrice"]',
        );
        const m = new Set();
        let g = 0;
        for (const e of f) {
          if (!e || !e.id || !e.isConnected) {
            continue;
          }
          m.add(e.id);
          if (t.has(e.id)) {
            continue;
          }
          const n = e.querySelector("input");
          if (!n || !n.isConnected) {
            continue;
          }
          const r = (n.value || "").trim();
          const a = !r || r === "0" || r === "0.00";
          if (!a && E.has(e.id)) {
            t.add(e.id);
            continue;
          }
          const c = e.closest("tr.sku-table-row");
          if (!c || !c.isConnected) {
            continue;
          }
          const u = S(c);
          if (u) {
            if (D(c, u)) {
              i++;
              l++;
              g++;
              I(
                "warn",
                `[填充价格V2][补扫][补填] priceTd=${e.id} pdIdx=${u.pdIdx} curVal="${r}"`,
              );
            }
            t.add(e.id);
          } else {
            if (a) {
              s++;
              I("log", `[填充价格V2][补扫][无数据行] priceTd=${e.id} → 9999/0`);
              this.setReactInputValueEasy(n, "9999.00");
              const t = c.querySelector('td[id$="-skuStock"] input');
              if (t && t.isConnected) {
                this.setReactInputValueEasy(t, "0");
              }
              l++;
              g++;
            }
            t.add(e.id);
          }
          if (g % 8 === 0 && g > 0) {
            await new Promise((e) => setTimeout(e, 0));
          }
          if (l >= o) {
            break;
          }
        }
        if (g > 0) {
          await a.sleep(80);
        }
        const y = m.size;
        const _ = e.scrollTop;
        const w = Math.max(0, e.scrollHeight - e.clientHeight);
        const b = _ >= w - 4 || w <= 0;
        if (y === c && _ === d && g === 0) {
          p++;
        } else {
          p = 0;
        }
        c = y;
        d = _;
        if (b && g === 0) {
          break;
        }
        if (p >= 2) {
          break;
        }
        e.scrollTop = Math.min(
          w,
          _ + Math.max(Math.floor(e.clientHeight * 0.7), 200),
        );
        e.dispatchEvent(
          new Event("scroll", {
            bubbles: true,
          }),
        );
        await a.sleep(200);
        n++;
      }
      const f = [...T].filter((e) => {
        const t = document.getElementById(e);
        if (!t) {
          return false;
        }
        const n = t.closest("tr.sku-table-row");
        const r = n?.querySelector('[role="switch"]');
        return r && r.getAttribute("aria-checked") === "1";
      });
      if (f.length > 0) {
        let e = 0;
        for (const t of f) {
          const n = document.getElementById(t);
          const r = n?.closest("tr.sku-table-row");
          const i = r?.querySelector('[role="switch"]');
          if (i && i.getAttribute("aria-checked") === "1") {
            i.click();
            e++;
            if (e % 4 === 0) {
              await a.sleep(60);
            }
          }
        }
      }
    }
    n("Step8 补扫阶段");
    const K = [...C].filter((t) => t < (e.price_detail?.length || 0)).length;
    C.size;
    ((Date.now() - t) / 1000).toFixed(1);
  }
  async _fillSkuRequiredFieldsByBatch(e) {
    const t = this.getCatIdFromUrl();
    if (t !== "50012134") {
      return;
    }
    const n = this._collectWheelDiameterGroups(e);
    const r = Object.entries(n).filter(([, e]) => e && e.length > 0);
    if (r.length !== 0) {
      for (const [s, o] of r) {
        try {
          this.progressPopup.showCenterDialog(
            "天猫搬家",
            `正在批量填充轮毂直径 ${s}英寸（${o.length}项）...`,
            true,
          );
          const e = await this._openSkuBatchFillDialog();
          if (!e) {
            continue;
          }
          await this._clearBatchColorSelections(e);
          const t = await this._batchSelectColorValues(e, o, s);
          if (!t) {
            this._closeSkuBatchFillDialog(e);
            await a.sleep(200);
            continue;
          }
          const n = await this._batchFillWheelDiameter(e, s);
          if (!n) {
            this._closeSkuBatchFillDialog(e);
            await a.sleep(200);
            continue;
          }
          const r =
            a.findElementByInnerText("button", "批量填充", e, false) ||
            a
              .findElementByInnerText("span", "批量填充", e, false)
              ?.closest("button");
          if (!r) {
            this._closeSkuBatchFillDialog(e);
            await a.sleep(200);
            continue;
          }
          r.click();
          const i = await this._waitBatchDialogAutoClose(e);
          if (!i) {
            this._closeSkuBatchFillDialog(e);
          }
          await a.sleep(250);
        } catch (i) {}
      }
    }
  }
  _collectWheelDiameterGroups(e) {
    const t = new Map();
    const n = Array.isArray(e?.sku_sort) ? e.sku_sort : [];
    const r = e?.sku_key || {};
    const i = n.findIndex((e) => String(e || "").trim() === "颜色分类");
    for (const o of Object.values(r)) {
      if (!Array.isArray(o) || o.length === 0) {
        continue;
      }
      const e = String(o?.[i >= 0 ? i : o.length - 1] || "").trim();
      if (!e) {
        continue;
      }
      const n = e.match(/(\d+(?:\.\d+)?)\s*(?:寸|英寸)/);
      if (!n) {
        continue;
      }
      const r = String(n[1]).trim();
      if (r) {
        if (!t?.has(r)) {
          t.set(r, new Set());
        }
        t.get(r).add(e);
      }
    }
    const s = {};
    const a = Array.from(t.entries()).sort(
      (e, t) => parseFloat(e[0]) - parseFloat(t[0]),
    );
    for (const [o, l] of a) {
      s[o] = Array.from(l);
    }
    return s;
  }
  async _openSkuBatchFillDialog() {
    const e = document.querySelector("div#struct-sku");
    if (!e) {
      return null;
    }
    e.scrollIntoView({
      behavior: "auto",
      block: "center",
    });
    await new Promise((e) =>
      requestAnimationFrame(() => requestAnimationFrame(e)),
    );
    const t =
      a.findElementByInnerText("span", "更多批量", e, false) ||
      a.findElementByInnerText("button", "更多批量", e, false) ||
      a.findElementByInnerText("span", "批量填充", e, false);
    const n = t?.closest?.("button,span") || t;
    if (!n) {
      return null;
    }
    n.click();
    const r = await a.waitForElement(
      () => {
        const e = Array.from(
          document.querySelectorAll(
            "div.next-overlay-wrapper.opened div[role='dialog']",
          ),
        );
        return (
          e.find((e) => String(e.textContent || "").includes("批量填充")) ||
          null
        );
      },
      8,
      true,
    );
    return r || null;
  }
  async _batchSelectColorValues(e, t = [], n = "") {
    const r = Array.from(
      new Set((t || []).map((e) => String(e || "").trim()).filter(Boolean)),
    );
    if (r.length === 0) {
      return false;
    }
    const i = this._getBatchDialogItemByLabel(e, "颜色分类");
    const s = i?.querySelector("input[role='combobox']");
    if (!s) {
      return false;
    }
    const o = String(n || "").trim() || String(r[0] || "").trim();
    const l = async (e) => {
      s.click();
      await a.sleep(150);
      const t = document.querySelector(
        "div.next-overlay-wrapper.opened .next-select-popup-wrap.sell-o-select-popup-overlay",
      );
      if (!t) {
        return 0;
      }
      const n = t.querySelector(".options-search input");
      if (n) {
        await this.setReactInputValue(n, "");
        await a.sleep(40);
        await this.setReactInputValue(n, e);
        await a.sleep(180);
      }
      const r = Array.from(t.querySelectorAll(".options-item"));
      if (!r.length) {
        return 0;
      }
      const i = (e) =>
        String(e || "")
          .replace(/[\u200B-\u200D\uFEFF]/g, "")
          .replace(/\s+/g, "")
          .trim();
      const o = i(e);
      r.filter((e) => {
        const t = i(e.getAttribute("title") || e.textContent || "");
        return !o || t.includes(o);
      });
      let l = 0;
      const c = t.querySelector(".options-content");
      let u = 0;
      const d = (e) =>
        e.classList?.contains("selected") ||
        e.getAttribute("aria-selected") === "true" ||
        !!e.querySelector(".next-icon.next-icon-select.selected");
      const p = () => {
        const e = document.querySelector(
          "div.next-overlay-wrapper.opened .next-select-popup-wrap.sell-o-select-popup-overlay",
        );
        if (!e) {
          return null;
        }
        const t = Array.from(e.querySelectorAll(".options-item"));
        return (
          t.find((e) => {
            const t =
              e.classList?.contains("disabled") ||
              e.getAttribute("aria-disabled") === "true";
            if (t || d(e)) {
              return false;
            }
            const n = i(e.getAttribute("title") || e.textContent || "");
            return !o || n.includes(o);
          }) || null
        );
      };
      for (let s = 0; s < 120; s++) {
        const e = p();
        if (e) {
          e.click();
          l++;
          u = 0;
          await a.sleep(70);
          continue;
        }
        if (!c) {
          break;
        }
        const t = c.scrollTop;
        const n = Math.max(0, c.scrollHeight - c.clientHeight);
        if (n <= 0 || t >= n - 1) {
          break;
        }
        c.scrollTop = Math.min(
          n,
          t + Math.max(220, Math.floor(c.clientHeight * 0.8)),
        );
        c.dispatchEvent(
          new Event("scroll", {
            bubbles: true,
          }),
        );
        await a.sleep(90);
        const r = c.scrollTop;
        if (Math.abs(r - t) <= 1) {
          u++;
          if (u >= 3) {
            break;
          }
        } else {
          u = 0;
        }
      }
      return l;
    };
    let c = await l(o);
    if (c === 0 && o && !String(o).includes("寸")) {
      c = await l(`${o}寸`);
    }
    document.body.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
      }),
    );
    await a.sleep(120);
    return c > 0;
  }
  async _selectBatchColorOption(e, t) {
    const n = String(e || "").trim();
    if (!n) {
      return false;
    }
    const r = (e) =>
      String(e || "")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .replace(/\s+/g, "")
        .trim();
    for (let i = 0; i < 3; i++) {
      t.click();
      await a.sleep(90);
      const e = document.querySelector(
        "div.next-overlay-wrapper.opened .next-select-popup-wrap.sell-o-select-popup-overlay",
      );
      if (!e) {
        await a.sleep(120);
        continue;
      }
      const i = e.querySelector(".options-search input");
      if (i) {
        await this.setReactInputValue(i, "");
        await a.sleep(40);
        await this.setReactInputValue(i, n);
        await a.sleep(130);
      }
      const s = Array.from(e.querySelectorAll(".options-item"));
      if (!s.length) {
        await a.sleep(120);
        continue;
      }
      const o = r(n);
      let l = s.find((e) => {
        const t = r(e.getAttribute("title") || "");
        const n = r(e.textContent || "");
        return t === o || n === o;
      });
      l ||= s.find((e) => {
        const t = r(e.getAttribute("title") || "");
        const n = r(e.textContent || "");
        return t.includes(o) || n.includes(o) || o.includes(t) || o.includes(n);
      });
      if (l) {
        l.click();
        await a.sleep(80);
        return true;
      }
    }
    return false;
  }
  async _clearBatchColorSelections(e) {
    if (!e) {
      return;
    }
    const t = this._getBatchDialogItemByLabel(e, "颜色分类");
    if (!t) {
      return;
    }
    const n = Array.from(
      t.querySelectorAll(
        ".next-select-clear .next-icon-delete-filling, .next-select-clear, .next-icon.next-icon-delete-filling.next-medium",
      ),
    );
    if (n.length) {
      for (const i of n) {
        const e = i.closest("span.next-select-clear,span,button") || i;
        e.click();
        await a.sleep(80);
      }
    }
    const r = t.querySelectorAll(
      ".next-tag-close, .next-tag .next-icon-close, .next-tag i.next-icon",
    );
    for (const i of r) {
      const e = i.closest("span,button") || i;
      e.click();
      await a.sleep(60);
    }
  }
  async _batchFillWheelDiameter(e, t) {
    const n = String(t || "").trim();
    if (!n) {
      return false;
    }
    let r = this._getBatchDialogItemByLabel(e, "轮毂直径");
    if (!r) {
      const t = Array.from(e.querySelectorAll(".multi-operation-item"));
      r =
        t.find((e) => String(e.textContent || "").includes("轮毂直径")) || null;
    }
    if (!r) {
      return false;
    }
    r.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });
    await a.sleep(160);
    const i =
      r.querySelector(".fake-input-wrapper .overlay") ||
      r.querySelector(".sell-measurement-sale-props-item .overlay") ||
      r.querySelector(".fake-input-wrapper") ||
      r.querySelector(".sell-measurement-sale-props-item");
    if (!i) {
      return false;
    }
    i.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
      }),
    );
    await a.sleep(40);
    i.click();
    await a.sleep(240);
    const s = await a.waitForElement(
      () =>
        document.querySelector(
          "div.next-overlay-wrapper.opened .sell-common-sale-props-multi-expression-overlay",
        ),
      12,
      true,
    );
    if (!s) {
      return false;
    }
    const o = s.querySelector("input[placeholder*='请输入数量']");
    if (!o) {
      return false;
    }
    await this.setReactInputValue(o, n);
    await a.sleep(120);
    const l =
      s.querySelector(".measurement-sub-items em")?.textContent?.trim() || "";
    if (l && l !== "英寸") {
      const e = s.querySelector("input[role='combobox']");
      if (e) {
        e.click();
        await a.sleep(100);
        this._clickOverlayOptionByTexts(["英寸"]);
        await a.sleep(100);
      }
    }
    const c =
      e.querySelector(".multi-operation-content") ||
      e.querySelector(".next-dialog-body") ||
      e.querySelector(".fill-value") ||
      e;
    c.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
      }),
    );
    c.dispatchEvent(
      new MouseEvent("mouseup", {
        bubbles: true,
        cancelable: true,
      }),
    );
    c.dispatchEvent(
      new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      }),
    );
    await a.sleep(220);
    const u = String(r.textContent || "");
    if (!u.includes(`${n}英寸`)) {
      u.includes(n);
    }
    return true;
  }
  _closeSkuBatchFillDialog(e) {
    const t = e?.querySelector(
      "button.next-dialog-close, i.next-icon-close, [aria-label='关闭']",
    );
    if (t) {
      (t.closest("button") || t).click();
    } else {
      document.body.dispatchEvent(
        new MouseEvent("mousedown", {
          bubbles: true,
          cancelable: true,
        }),
      );
    }
  }
  async _waitBatchDialogAutoClose(e) {
    for (let t = 0; t < 12; t++) {
      const t = e?.isConnected && document.body.contains(e);
      if (!t) {
        return true;
      }
      await a.sleep(120);
    }
    return false;
  }
  _getBatchDialogItemByLabel(e, t) {
    if (!e) {
      return null;
    }
    const n = Array.from(e.querySelectorAll(".multi-operation-item"));
    return (
      n.find((e) => {
        const n = e.querySelector(".multi-operation-item-label");
        return String(n?.textContent || "").trim() === t;
      }) || null
    );
  }
  async _fillSkuData(e, t = null) {
    this.progressPopup.showCenterDialog("天猫搬家", "正在填充SKU数据", true);
    const n = this.getCatIdFromUrl();
    if (n === "50019780") {
      return;
    }
    const r = t || e.sku_sort || [];
    const i = e.sku_key && typeof e.sku_key === "object" ? e.sku_key : {};
    const s = e.sku_price && typeof e.sku_price === "object" ? e.sku_price : {};
    const o = Array.isArray(e.skuList) ? e.skuList : [];
    const l = () => {
      for (let t = 1; t <= 12; t++) {
        const n = `attr${t}_list`;
        if (Object.prototype.hasOwnProperty.call(e, n)) {
          delete e[n];
        }
      }
    };
    const c = (e, t) => {
      if (!e || !t) {
        return "";
      }
      const n = e.specMapping || {};
      let r = n[t];
      if (r != null && String(r).trim() !== "") {
        return String(r).trim();
      }
      const i = a.findSimilarStr(Object.keys(n), t);
      if (i != null && n[i] != null) {
        return String(n[i]).trim();
      } else {
        return "";
      }
    };
    const u = (e, t) => {
      if (!t || !e || !e.length) {
        return false;
      }
      const n = Math.min(e.length, r.length);
      for (let i = 0; i < n; i++) {
        const n = String(e[i] == null ? "" : e[i]).trim();
        const s = c(t, r[i]);
        if ((n !== "" || s !== "") && n !== s) {
          return false;
        }
      }
      return true;
    };
    const d = (e) => (o.length === 0 ? null : o.find((t) => u(e, t)) || null);
    l();
    if (!r.length) {
      e.price_detail = [];
      return;
    }
    const p = [];
    const h = (t) => {
      const n = this._computeSkuDisplayPriceString(e, t);
      return n ?? "0";
    };
    const f = Object.keys(i);
    if (f.length > 0) {
      for (const a of f) {
        let e = i[a];
        if (!Array.isArray(e)) {
          continue;
        }
        e.length;
        r.length;
        const t = s[a];
        const n = d(e);
        let o = "0";
        if (n && n.stock != null && n.stock !== "") {
          o = String(parseInt(n.stock, 10));
          if (Number.isNaN(parseInt(n.stock, 10))) {
            o = String(n.stock);
          }
        } else if (n && n.soldOut) {
          o = "0";
        }
        const l = n || {
          price: (t && t.price) != null ? String(t.price) : "0",
          afterPrice: null,
        };
        p.push({
          path: e.slice(),
          price: h(l),
          inventory: o,
          skuId: n && n.skuId != null ? n.skuId : undefined,
          propPath: a,
        });
      }
    } else if (o.length > 0) {
      for (const a of o) {
        const e = r.map((e) => c(a, e));
        p.push({
          path: e,
          price: h(a),
          inventory:
            a.stock != null && a.stock !== ""
              ? String(parseInt(a.stock, 10) || 0)
              : "0",
          skuId: a.skuId,
        });
      }
    } else {
      const t = Object.keys(s)[0];
      if (t && s[t]) {
        const n = {
          price: s[t] && s[t].price != null ? String(s[t].price) : "0",
          afterPrice: null,
        };
        p.push({
          path: ["默认"],
          price: h(n),
          inventory: e.inventory != null ? String(e.inventory) : "999",
        });
      }
    }
    e.price_detail = p;
    for (let a = 0; a < r.length; a++) {
      const t = [
        ...new Set(
          p
            .map((e) =>
              e.path && e.path[a] != null ? String(e.path[a]).trim() : "",
            )
            .filter((e) => e !== ""),
        ),
      ];
      e[`attr${a + 1}_list`] = t;
    }
  }
  _findBestMatch(e, t) {
    if (!e || !t) {
      return 0;
    }
    let n = 0;
    const r = e.split("");
    for (const i of r) {
      if (t.includes(i)) {
        n += 1;
      }
    }
    return n / r.length;
  }
  _isEmpty(e) {
    return !e || (typeof e === "object" && Object.keys(e).length === 0);
  }
  async setReactInputValue(e, t) {
    if (!e || !t) {
      return;
    }
    const n = e.value;
    e.value = t;
    const r = new Event("input", {
      bubbles: true,
    });
    const i = e._valueTracker;
    if (i) {
      i.setValue(n);
    }
    e.dispatchEvent(r);
    await a.sleep(300);
    e.dispatchEvent(
      new Event("blur", {
        bubbles: true,
      }),
    );
  }
  setReactInputValueEasy(e, t) {
    if (!e || t == null) {
      return;
    }
    const n = String(t);
    const r = e.value;
    e.value = n;
    const i = new Event("input", {
      bubbles: true,
    });
    const s = e._valueTracker;
    if (s) {
      s.setValue(r);
    }
    e.dispatchEvent(i);
    e.dispatchEvent(
      new Event("blur", {
        bubbles: true,
      }),
    );
  }
  setReactInputValueInputOnly(e, t) {
    if (!e || t == null) {
      return;
    }
    const n = e.value;
    e.value = t;
    const r = new Event("input", {
      bubbles: true,
    });
    const i = e._valueTracker;
    if (i) {
      i.setValue(n);
    }
    e.dispatchEvent(r);
    e.dispatchEvent(
      new Event("change", {
        bubbles: true,
      }),
    );
  }
  _generateProductUrl(e, t) {
    if (!e || !t) {
      return t || "";
    }
    const n = {
      jd: `https://item.jd.com/${t}.html`,
      taobao: `https://item.taobao.com/item.htm?id=${t}`,
      tmall: `https://detail.tmall.com/item.htm?id=${t}`,
      1688: `https://detail.1688.com/offer/${t}.html`,
      pdd: `https://mobile.yangkeduo.com/goods.html?goods_id=${t}`,
      dy: `https://haohuo.jinritemai.com/views/product/item?id=${t}`,
      xhs: t,
    };
    return n[e] || t;
  }
  _generateSkuCodes(...e) {
    const t = e.filter((e) => Array.isArray(e) && e.length > 0);
    if (t.length === 0) {
      return [];
    }
    if (t.length === 1) {
      return [...t[0]];
    }
    const n = t[0];
    const r = t.slice(1);
    return n.flatMap((e) =>
      this._generateSkuCodes(...r).map((t) => `${e}-${t}`),
    );
  }
  _detectFormType(e) {
    if (e.querySelector("li.sell-component-common-sale-props-option-item")) {
      return "car_series";
    }
    if (e.querySelector("li.sell-size-option-item")) {
      return "size_preset";
    }
    const t = e.querySelector("div.sell-sequential-checkbox");
    if (t && !t.querySelector("span.next-input")) {
      return "checkbox_sequential";
    } else if (t && t.querySelector("span.next-input")) {
      return "checkbox_alias";
    } else if (e.querySelector("span.next-select-single")) {
      return "select_dropdown";
    } else if (
      e.querySelector(
        "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
      )
    ) {
      return "normal_input";
    } else {
      return "fake_input";
    }
  }
  async _fillFormByType(e, t, n, r, i, s) {
    const { values: o, hasImage: l } = r;
    for (let c = 0; c < o.length; c++) {
      const n = o[c];
      if (c > 0) {
        const e = t.querySelector("button.add, button.size-option-add-btn");
        if (e) {
          e.click();
          await a.sleep(200);
        }
      }
      switch (e) {
        case "car_series":
          await this._fillCarSeries(t, c, n);
          break;
        case "size_preset":
          await this._fillSizePreset(t, c, n);
          break;
        case "checkbox_sequential":
          await this._fillCheckboxSequential(t, c, n);
          break;
        case "checkbox_alias":
          await this._fillCheckboxAlias(t, c, n);
          break;
        case "select_dropdown":
          await this._fillSelectDropdown(t, c, n);
          break;
        case "normal_input":
          await this._fillNormalInput(t, c, n);
          break;
        default:
          break;
      }
      if (l && i.skuImg[n]) {
        await this._uploadSpecImage(t, c, i.skuImg[n], s);
      }
      await a.sleep(300);
    }
  }
  async _fillCarSeries(e, t, n) {
    if (this.getCatIdFromUrl() === "50012134") {
      let r = await this._selectCarSeriesValue(e, t, n);
      r ||= await this._selectCarSeriesValue(e, t, "全部车系");
      return;
    }
    const r = e.querySelectorAll(
      "li.sell-component-common-sale-props-option-item",
    )[t];
    if (r) {
      const e = r.querySelectorAll("input")[2];
      if (e) {
        this.fillInput(e, n);
      }
    }
  }
  async _fillSizePreset(e, t, n) {
    const r =
      /(\d+\/\d+[A-Z])|([0-9]*[SMLX]+)|(\d+(?:mm|cm))|(\d+(?:\.\d+)?码)|(内长\d+(?:\.\d+)?cm)|(\d+)|(均码)/;
    const i = n.match(r);
    if (!i) {
      return;
    }
    const s = i[0];
    const o = e.querySelectorAll("li.sell-size-option-item")[t];
    if (o) {
      const e = o.querySelector("input");
      if (e) {
        e.click();
        await a.sleep(300);
        if (t === 0) {
          const e = document.querySelector("div.next-overlay-wrapper.opened");
          if (e) {
            const t = e.querySelectorAll("ul.size-group-panel li span");
            for (const i of t) {
              i.click();
              await a.sleep(100);
              const t = e.querySelectorAll(
                "div.size-content-list span.next-checkbox-label",
              );
              const n = Array.from(t).some((e) => e.textContent === s);
              if (n) {
                break;
              }
            }
            const n = this.findElementByText("确定", "button", e);
            if (n) {
              n.click();
              await a.sleep(200);
            }
            const r = this.findElementByText(
              "确定",
              "button",
              document.querySelector(
                "div.next-overlay-wrapper.opened:not(.v2)",
              ),
            );
            if (r) {
              r.click();
              await a.sleep(200);
            }
          }
        }
        this.fillInput(e, s);
      }
    }
  }
  async _fillCheckboxSequential(e, t, n) {
    const r = e.querySelector("div.sell-sequential-checkbox");
    if (!r) {
      return;
    }
    let i = this.findElementByText(n, "span.normal-content", r);
    if (!i) {
      const t = e.querySelector("span.next-input input");
      if (t) {
        this.fillInput(t, n);
        await a.sleep(100);
      }
      const s = this.findElementByText("添加", "button", e);
      if (s) {
        s.click();
        await a.sleep(200);
      }
      i = this.findElementByText(n, "span.normal-content", r);
    }
    if (i) {
      const e = i.closest(".sell-sequential-checkbox-content");
      const t =
        e?.querySelector("input.next-checkbox-input") ||
        e?.querySelector("input[type='checkbox']");
      if (t) {
        t.click();
      } else {
        i.click();
      }
      await a.sleep(100);
    }
  }
  async _fillCheckboxAlias(e, t, n) {
    const r = e.querySelector("div.sell-sequential-checkbox");
    if (!r) {
      return;
    }
    const i = r.querySelectorAll("span.alias-input input");
    if (i[t]) {
      this.fillInput(i[t], n);
      await a.sleep(100);
    }
    const s = r.querySelectorAll('input[type="checkbox"]');
    if (s[t] && !s[t].checked) {
      s[t].click();
      await a.sleep(100);
    }
  }
  async _fillSelectDropdown(e, t, n) {
    const r = e.querySelectorAll("span.next-select-single");
    if (r[t]) {
      r[t].click();
      await a.sleep(300);
      const e = document.querySelectorAll("div.next-menu-item");
      for (const t of e) {
        if (t.textContent.trim() === n) {
          t.click();
          await a.sleep(200);
          break;
        }
      }
    }
  }
  async _fillNormalInput(e, t, n) {
    const r = e.querySelectorAll(
      "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
    );
    if (r[t]) {
      this.fillInput(r[t], n);
    }
  }
  async _uploadSpecImage(e, t, n, r) {
    const i = n == null ? "" : String(n).trim();
    if (i && i !== "undefined" && !/^undefined$/i.test(i)) {
      try {
        const i = e.querySelectorAll("div.sell-component-image-v2");
        if (!i[t]) {
          return;
        }
        const s = i[t].querySelector("div.image-empty");
        if (!s) {
          return;
        }
        s.click();
        await a.sleep(200);
        const o = document.createElement("script");
        o.textContent = `\n      (function() {\n        const spanElement = document.querySelector("${a.getCssSelector(s.parentElement)}");\n        const eventHandlerKey = Object.keys(spanElement).find((key) =>\n          key.match(/^__reactEventHandlers/)\n        );\n        if (spanElement[eventHandlerKey] && spanElement[eventHandlerKey].onMouseEnter) {\n          spanElement[eventHandlerKey].onMouseEnter();\n        }\n      })()\n      `;
        document.body.appendChild(o);
        o.parentNode.removeChild(o);
        await a.sleep(300);
        const l = this.findElementByText(
          "上传图片",
          "span.next-menu-item-text div",
        );
        if (l) {
          const e = document.createElement("script");
          e.textContent = `\n        (function() {\n          const element = document.querySelector("${a.getCssSelector(l)}");\n          const eventHandlerKey = Object.keys(element).find((key) =>\n            key.match(/^__reactEventHandlers/)\n          );\n          if (element[eventHandlerKey] && element[eventHandlerKey].onClick) {\n            element[eventHandlerKey].onClick();\n          }\n        })()\n        `;
          document.body.appendChild(e);
          e.parentNode.removeChild(e);
          await a.sleep(200);
          const t = await fetch(n);
          const i = await t.arrayBuffer();
          await this.uploadImageViaIframe(r, [i]);
        }
      } catch (s) {}
    }
  }
  async fillSalesSkusData(e) {
    e.sku_img;
    const t = document.getElementById("struct-sku");
    if (t) {
      t.click();
      a.waitElement(".sku-decouple-drawer");
    }
  }
  async handleSkuData(e) {
    const t = e.platform;
    if (t !== "douyin") {
      e.sku_sort.reverse();
      const t = e.sku_key;
      if (t && typeof t === "object") {
        for (const e of Object.keys(t)) {
          const n = t[e];
          if (Array.isArray(n)) {
            n.reverse();
          }
        }
      }
    }
    const n = this.getSkuSpecKeyMapTmall(t);
    const r = (
      await a.waitForElement(() => document.querySelector("div.path-name"))
    ).textContent.split(">>");
    let i = false;
    const s = (t, n) => {
      if (!n.length || !t) {
        return;
      }
      const r = n.shift();
      const a = t[r];
      if (a) {
        s(a, n);
        if (!i && a.skuMap) {
          e.sku_sort.forEach((t, n) => {
            if (a.skuMap[t]) {
              const r = a.skuMap[t].find((t) => !e.sku_sort.includes(t));
              if (r) {
                e.sku_sort[n] = r;
              }
            }
          });
          i = true;
        }
      }
    };
    s(n, r);
    return this.checkSkuSpecTmall(e);
  }
  checkSkuSpecTmall(e) {
    const t = this.getSkuSpecTmall();
    if (e.sku_sort.length > t.length) {
      const n = this._inferPictureSpecNameFromSpecList(e);
      e._skuDimensionReduced = true;
      const r = a.remapSkuData({
        originalTypes: e.sku_sort,
        skuKeyObj: e.sku_key,
        skuImgObj: e.sku_img,
        targetTypes: t,
        rule: "name",
        pictureSpecNameHint: n,
      });
      e.sku_key = r.skuKey;
      e.sku_sort = r.skuSort;
      e.sku_img = r.skuImg;
    }
    const n = e.sku_sort.filter((e) => !t.includes(e));
    const r = t.filter((t) => !e.sku_sort.includes(t));
    let i = 0;
    for (let a = 0; a < e.sku_sort.length; a++) {
      if (n.includes(e.sku_sort[a]) && i < r.length) {
        e.sku_sort[a] = r[i];
        i++;
      }
    }
    const s = {};
    const o = e.sku_sort;
    o.forEach((e) => {
      s[e] = new Set();
    });
    Object.values(e.sku_key).forEach((e) => {
      e.forEach((e, t) => {
        s[o[t]].add(e);
      });
    });
    return s;
  }
  getSkuSpecTmall() {
    let e = [];
    e = document.querySelector("div.common-wrap")
      ? [
          ...document.querySelectorAll(
            "#struct-saleProp div.common-wrap span.props-label",
          ),
        ].map((e) => e.childNodes[0].textContent.trim())
      : [
          ...document.querySelectorAll(
            "#struct-saleProp div.com-struct:not(.hidden, #struct-customOptionalSaleProp) span.sell-component-info-wrapper-label",
          ),
        ].map((e) => e.textContent);
    return e;
  }
  async selectSkuImages(e, t, n, r) {
    const i = `sku_inline_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const s = 90000;
    return new Promise((e, o) => {
      let l = null;
      let c = false;
      let u = false;
      const d = () => {
        if (l) {
          window.removeEventListener("message", l);
          l = null;
        }
      };
      const p = (t) => {
        if (!c) {
          c = true;
          clearTimeout(f);
          d();
          e(t && typeof t === "object" ? t : {});
        }
      };
      const h = (e) => {
        if (!c) {
          c = true;
          clearTimeout(f);
          d();
          o(e);
        }
      };
      const f = setTimeout(() => {
        if (!c) {
          c = true;
          d();
          try {
            document.body.dispatchEvent(
              new MouseEvent("mousedown", {
                bubbles: true,
                cancelable: true,
              }),
            );
          } catch (r) {}
          e({
            timedOut: true,
            choseImg: t,
            flowId: i,
            imageCount: n,
          });
        }
      }, s);
      const m = (e) => {
        const n = e.payload || {};
        if (n.flowId != null) {
          return n.flowId === i;
        } else {
          return n.choseImg == null || n.choseImg === t;
        }
      };
      l = async (e) => {
        const r = e.data;
        if (!r || typeof r !== "object") {
          return;
        }
        const s =
          e.origin.includes("taobao.com") || e.origin.includes("tmall.com");
        if (s) {
          if (r.type === "CJ_IFRAME_READY" && r.authKey === "kdds") {
            if (u) {
              return;
            }
            u = true;
            await a.sleep(500);
            e.source.postMessage(
              {
                type: "CJ_SELECT_IMAGES",
                platform: "tmall",
                action: "start",
                payload: {
                  choseImg: t,
                  imageCount: n,
                  flowId: i,
                },
                authKey: "kdds",
              },
              e.origin,
            );
          } else if (r.type === "CJ_SELECT_IMAGES" && r.action === "complete") {
            if (!m(r)) {
              return;
            }
            document.body.dispatchEvent(
              new MouseEvent("mousedown", {
                bubbles: true,
                cancelable: true,
              }),
            );
            await a.sleep(620);
            p(r.payload || {});
          } else if (r.type === "CJ_SELECT_IMAGES" && r.action === "error") {
            if (!m(r)) {
              return;
            }
            h(new Error(r.error || "选择失败"));
          } else if (r.message === "need verify") {
            await this.verifyPop(r.url);
            try {
              e.source.postMessage(
                {
                  message: "verified",
                },
                e.origin,
              );
            } catch (o) {}
          }
        }
      };
      window.addEventListener("message", l);
      const g = () => {
        if (!u && !c) {
          try {
            document.querySelectorAll("iframe").forEach((e) => {
              try {
                e.contentWindow?.postMessage(
                  {
                    type: "CJ_REQUEST_IFRAME_READY",
                    authKey: "kdds",
                  },
                  "*",
                );
              } catch (t) {}
            });
          } catch (e) {}
        }
      };
      [320, 900, 2000].forEach((e) => {
        setTimeout(g, e);
      });
      const y = () => {
        if (typeof r === "function") {
          try {
            r();
          } catch (e) {
            h(e);
          }
        }
      };
      setTimeout(y, 400);
    });
  }
  async _tmRetryMissingSkuBatchSelections(e, t, n, r, i, s = {}) {
    const o = s.mode || "selectSkuImages";
    const l = s.progressInfo || {};
    const c = t.length;
    if (c === 0) {
      return;
    }
    const u = i && i.timedOut === true;
    const d = i && i.batchError === true;
    const p = u || d;
    const h =
      i && Object.prototype.hasOwnProperty.call(i, "skuBatchSelectedHashes");
    const f =
      h && Array.isArray(i.skuBatchSelectedHashes)
        ? i.skuBatchSelectedHashes
        : null;
    if (!p && !h) {
      return;
    }
    const m = f ? new Set(f) : new Set();
    const g = f && t.length > 0 && t.every((e) => m.has(e));
    if (!p && f && f.length >= c && g) {
      return;
    }
    const y = async (t, n, r) => {
      if (o === "selectAndFill") {
        await this.selectAndFillImages(t, n, null, l);
      } else {
        await this.selectSkuImages(e, t, n, r);
      }
    };
    for (let b = 0; b < t.length; b++) {
      const i = t[b];
      if (!p && m.has(i)) {
        continue;
      }
      const s = n[b];
      if (s == null || s < 0 || !r[s]) {
        continue;
      }
      await a.sleep(420);
      try {
        r[s].scrollIntoView({
          behavior: "auto",
          block: "center",
        });
      } catch (_) {}
      await a.sleep(240);
      const o = `${e.goods_id}_sku_img_${i}`;
      try {
        await y(o, 1, () => {
          r[s].click();
        });
      } catch (w) {}
    }
  }
  _normalizeSkuTextForImgMatch(e) {
    let t = String(e == null ? "" : e)
      .replace(/\u200B/g, "")
      .trim();
    try {
      t = t.normalize("NFKC");
    } catch (n) {}
    t = t
      .replace(/[\uFF5C\u007C\u2502\u4E28]/g, "|")
      .replace(/\u00A0/g, " ")
      .replace(/\uFF01/g, "!")
      .replace(/\uFF1F/g, "?")
      .replace(/[\u2013\u2014\u2212\uFF0D]/g, "-")
      .replace(/([\uFF08(])\s+/g, "$1 ")
      .replace(/\s+([\uFF09)])/g, "$1")
      .replace(/[\u00D7×ｘＸ]/g, "*")
      .replace(/\s*\*\s*/g, "*");
    if (!/\s{3,}/.test(t)) {
      t = t.replace(/\s+/g, " ").trim();
    }
    return t;
  }
  _extractTmallBatchSkuRowText(e) {
    if (!e) {
      return "";
    }
    const t = e.querySelectorAll(
      'div.sku-text, .sku-text, [class*="sku-text"]',
    );
    let n = "";
    for (let r = 0; r < t.length; r++) {
      const e = String(t[r].textContent || "")
        .replace(/\u200B/g, "")
        .trim();
      if (e.length > n.length) {
        n = e;
      }
    }
    if (!n) {
      const t = e.querySelector("textarea");
      if (t && t.value) {
        n = String(t.value)
          .replace(/\u200B/g, "")
          .trim();
      }
    }
    if (!n) {
      const t = e.getAttribute("title");
      if (t) {
        n = String(t)
          .replace(/\u200B/g, "")
          .trim();
      }
    }
    n ||= String(e.textContent || "")
      .replace(/\u200B/g, "")
      .trim();
    return n;
  }
  _isTmallDecorativeOrNonPurchasableSpecValue(e) {
    const t = String(e == null ? "" : e)
      .replace(/\u200B/g, "")
      .trim();
    if (!t) {
      return false;
    }
    const n =
      /\d+\s*L\s*[:：︰]|\d+L[:：]|\d+[*x×]\d+|进深\s*\d|\(\s*带滑轮\s*\)|宽\s*\d+\s*[*x×]\s*\d+/i.test(
        t,
      );
    return (
      (!!/▼{2,}|▽{2,}|〓{2,}/.test(t) && !n) ||
      !!/暂不售卖/u.test(t) ||
      !!/^敬请期待/u.test(t) ||
      !!/^(分组标题|标题行)/u.test(t) ||
      (!!/以下为/.test(t) && !!/[▼▽〓❤♥※★◆♡]/u.test(t) && !n)
    );
  }
  _tmDetectTmallSkuBatchListLeadingSkip(e, t) {
    const n = e && Array.isArray(e.skuList) ? e.skuList : null;
    if (!n || n.length < 2 || !t || !t.length) {
      return 0;
    }
    if (!Array.isArray(e.sku_sort) || e.sku_sort.length !== 1) {
      return 0;
    }
    if (t.length !== n.length + 1) {
      return 0;
    }
    const r = e.sku_sort[0];
    const i = String(n[0]?.specMapping?.[r] || n[0]?.skuName || "").trim();
    if (!i) {
      return 0;
    }
    const s = (e) => this._normalizeSkuTextForImgMatch(String(e || ""));
    const a = s(i);
    const o = this._extractTmallBatchSkuRowText(t[0]);
    const l = t.length > 1 ? this._extractTmallBatchSkuRowText(t[1]) : "";
    const c = (e) => {
      if (!e) {
        return false;
      }
      const t = s(e);
      return t === a || a.startsWith(t) || t.startsWith(a);
    };
    if (!c(o) && c(l)) {
      return 1;
    } else {
      return 0;
    }
  }
  _resolveSkuImgKeyForTmallBatchRow(e, t, n, r, i) {
    const s = i && typeof i === "object" ? i : {};
    const a = Object.keys(s);
    if (!e || a.length === 0) {
      return null;
    }
    if (!Array.isArray(e.sku_sort) || e.sku_sort.length !== 1) {
      return null;
    }
    const o = e.skuList;
    if (!Array.isArray(o) || o.length === 0) {
      return null;
    }
    if (typeof n === "number" && n !== o.length) {
      return null;
    }
    if (!Number.isInteger(t) || t < 0 || t >= o.length) {
      return null;
    }
    const l = o[t];
    if (!l) {
      return null;
    }
    const c = e.sku_sort[0];
    let u =
      l.specMapping &&
      typeof l.specMapping === "object" &&
      l.specMapping[c] != null
        ? String(l.specMapping[c]).trim()
        : "";
    if (!u && l.skuName != null) {
      u = String(l.skuName).trim();
    }
    if (!u) {
      return null;
    }
    const d = (e) => this._normalizeSkuTextForImgMatch(e);
    const p = String(r || "")
      .replace(/\u200B/g, "")
      .trim();
    if (p) {
      const e = d(u);
      const t = d(p);
      if (e !== t) {
        const n = e.startsWith(t) || t.startsWith(e);
        if (!n) {
          return null;
        }
      }
    }
    if (s[u]) {
      return u;
    }
    const h = new Map();
    for (const m of a) {
      h.set(d(m), m);
    }
    const f = d(u);
    if (h.has(f)) {
      return h.get(f);
    } else {
      return null;
    }
  }
  _resolveSkuImgKeyForBatchDialog(e, t, n = null) {
    const r = t && typeof t === "object" ? t : {};
    const i = Object.keys(r);
    if (!e || i.length === 0) {
      return null;
    }
    const s = (e) => this._normalizeSkuTextForImgMatch(e);
    let a = String(e)
      .replace(/\u200B/g, "")
      .trim();
    if (r[a]) {
      return a;
    }
    const o = s(a);
    const l = new Map();
    for (const m of i) {
      l.set(s(m), m);
    }
    if (l.has(o)) {
      return l.get(o);
    }
    if (n && Array.isArray(n.skuList) && n.skuList.length) {
      for (const m of n.skuList) {
        if (!m) {
          continue;
        }
        const e = [];
        if (m.skuName != null && String(m.skuName).trim()) {
          e.push(String(m.skuName).trim());
        }
        if (m.specMapping && typeof m.specMapping === "object") {
          Object.values(m.specMapping).forEach((t) => {
            if (t != null && String(t).trim()) {
              e.push(String(t).trim());
            }
          });
        }
        for (const t of e) {
          if (t && (t === a || s(t) === o)) {
            if (r[t]) {
              return t;
            }
            const e = s(t);
            if (l.has(e)) {
              return l.get(e);
            }
          }
        }
      }
    }
    try {
      const e = JSON.parse(a);
      if (Array.isArray(e)) {
        const t = i.find((t) =>
          e.some((e) => s(e) === s(t) || String(e).includes(t)),
        );
        if (t) {
          return t;
        }
      }
    } catch (f) {}
    if (a.includes("   ")) {
      const e = a
        .split("   ")
        .map((e) => s(e))
        .filter(Boolean);
      const t = [...i].sort((e, t) => t.length - e.length);
      const n = t.find((t) => {
        const n = s(t);
        return e.some((e) => e === n || e.includes(n) || n.includes(e));
      });
      if (n) {
        return n;
      }
    }
    const c = o
      .split(/\s{2,}|\s*\+\s*|｜|\|/g)
      .map((e) => e.trim())
      .filter(Boolean);
    if (c.length > 1) {
      const e = [...i].sort((e, t) => t.length - e.length);
      const t = e.find((e) => {
        const t = s(e);
        return c.some(
          (e) => e === t || (e.includes(t) && t.length >= 2) || t.includes(e),
        );
      });
      if (t) {
        return t;
      }
    }
    const u = [...i].sort((e, t) => t.length - e.length);
    let d = u.find((e) => {
      const t = s(e);
      return !(t.length < 8) && o.includes(t);
    });
    if (d) {
      return d;
    }
    const p = 16;
    if (o.length >= p) {
      const e = u.find((e) => {
        const t = s(e);
        return t.length >= p && (t.startsWith(o) || o.startsWith(t));
      });
      if (e) {
        return e;
      }
    }
    const h = n && n.sku_key;
    if (h && typeof h === "object") {
      const e = (e) => {
        for (const t of e) {
          if (t == null || t === "") {
            continue;
          }
          const e = String(t)
            .replace(/\u200B/g, "")
            .trim();
          if (!e) {
            continue;
          }
          const n = s(e);
          if (a === e || o === n) {
            return true;
          }
          if (a.includes(e) || e.includes(a)) {
            return true;
          }
          if (n.length >= 2 && (o.includes(n) || n.includes(o))) {
            return true;
          }
        }
        return false;
      };
      for (const t of Object.values(h)) {
        if (!Array.isArray(t) || t.length === 0) {
          continue;
        }
        if (!e(t)) {
          continue;
        }
        for (const e of t) {
          if (!e) {
            continue;
          }
          if (r[e]) {
            return e;
          }
          const t = s(e);
          if (l.has(t)) {
            return l.get(t);
          }
        }
        const n = t[t.length - 1];
        if (
          n &&
          (o.includes(s(n)) || (s(n).length >= 4 && a.includes(String(n))))
        ) {
          if (r[n]) {
            return n;
          }
          if (l.has(s(n))) {
            return l.get(s(n));
          }
        }
      }
    }
    if (n && Array.isArray(n.skuList) && n.skuList.length) {
      for (const m of n.skuList) {
        if (!m) {
          continue;
        }
        const e = new Set();
        if (m.skuName != null && String(m.skuName).trim()) {
          e.add(String(m.skuName).trim());
        }
        if (m.specMapping && typeof m.specMapping === "object") {
          Object.values(m.specMapping).forEach((t) => {
            if (t != null && String(t).trim()) {
              e.add(String(t).trim());
            }
          });
        }
        for (const t of e) {
          if (!t) {
            continue;
          }
          const e = s(t);
          const n = t === a || e === o;
          const i =
            !n &&
            e.length >= 10 &&
            o.length >= 10 &&
            (e.includes(o) || o.includes(e));
          if (n || i) {
            if (r[t]) {
              return t;
            }
            if (l.has(e)) {
              return l.get(e);
            }
          }
        }
      }
    }
    return null;
  }
  async fillSkuImagesInDialog(e, t) {
    const n =
      t.querySelector("div.sku-list-section ul") || t.querySelector("ul");
    if (n && e) {
      const t = this._tmGetExpectedSkuBatchLiCount(e);
      await this._tmEnsureSkuBatchDialogLiMounted(n, t);
    }
    return new Promise((n) => {
      const r = e.sku_img || {};
      const i = e.goods_id;
      let s = t.querySelectorAll('li.sku-item, li[class*="sku-item"]');
      if (!s.length) {
        s = t.querySelectorAll("li");
      }
      const o = this._tmDetectTmallSkuBatchListLeadingSkip(e, s);
      const l = s.length - o;
      const c = Array.isArray(e.skuList) ? e.skuList.length : 0;
      let u = null;
      let d = null;
      let p = false;
      const h = [];
      for (let t = 0; t < s.length; t++) {
        const n = t - o;
        if (n < 0) {
          continue;
        }
        if (c > 0 && n >= c) {
          continue;
        }
        const u = s[t];
        const d = this._extractTmallBatchSkuRowText(u);
        if (!d) {
          continue;
        }
        const p =
          this._resolveSkuImgKeyForBatchDialog(d, r, e) ||
          this._resolveSkuImgKeyForTmallBatchRow(e, n, l, d, r);
        if (p && r[p]) {
          const e = a.hashString(p);
          const t = `${i}_sku_img_${e}`;
          h.push({
            item: u,
            skuText: d,
            imgKey: p,
            choseImg: t,
          });
        }
      }
      if (h.length === 0) {
        n();
        return;
      }
      let f = 0;
      const m = `tmall_select_batch_skuImg_${i}`;
      const g = () => Math.floor(Math.random() * 881) + 620;
      const y = () => {
        const { skuText: e, choseImg: t, imgKey: n } = h[f];
        u.postMessage(
          {
            type: "CJ_SELECT_IMAGES",
            platform: "tmall",
            action: "start",
            payload: {
              choseImg: t,
              imageCount: 1,
              flowId: m,
            },
            authKey: "kdds",
          },
          d,
        );
      };
      const _ = async () => {
        if (f >= h.length) {
          window.removeEventListener("message", w);
          n();
          return;
        }
        const { item: e, skuText: t } = h[f];
        if (f > 0) {
          const e = g();
          await a.sleep(e);
        }
        e.click();
        await a.sleep(380);
        y();
      };
      const w = async (e) => {
        const t = e.data;
        if (!t || typeof t !== "object") {
          return;
        }
        const n =
          e.origin.includes("taobao.com") || e.origin.includes("tmall.com");
        if (n) {
          if (t.type === "CJ_IFRAME_READY" && t.authKey === "kdds") {
            if (p) {
              return;
            }
            p = true;
            u = e.source;
            d = e.origin;
            await a.sleep(620);
            await _();
          } else if (t.type === "CJ_SELECT_IMAGES" && t.action === "complete") {
            const e = t.payload || {};
            if (e.flowId != null && e.flowId !== m) {
              return;
            }
            if (
              e.flowId == null &&
              e.choseImg != null &&
              e.choseImg !== h[f]?.choseImg
            ) {
              return;
            }
            f++;
            await a.sleep(480);
            await _();
          } else if (t.type === "CJ_SELECT_IMAGES" && t.action === "error") {
            const e = t.payload || {};
            if (e.flowId != null && e.flowId !== m) {
              return;
            }
            if (
              e.flowId == null &&
              e.choseImg != null &&
              e.choseImg !== h[f]?.choseImg
            ) {
              return;
            }
            f++;
            await a.sleep(320);
            await _();
          } else if (t.message === "need verify") {
            await this.verifyPop(t.url);
            try {
              e.source.postMessage(
                {
                  message: "verified",
                },
                e.origin,
              );
            } catch (r) {}
          }
        }
      };
      window.addEventListener("message", w);
    });
  }
  _tmFirstSpecStyleSkuPictureCellWithEmpty(e, t) {
    if (!t || !e) {
      return null;
    }
    for (const n of t.querySelectorAll(":scope > td")) {
      if (this._tmSkuTdIsSearchMainImageColumn(e, n)) {
        continue;
      }
      const t =
        (n.id && /-skuPicture$/i.test(n.id)) ||
        n.classList.contains("sell-sku-cell-image");
      if (t && n.querySelector("div.image-empty")) {
        return n;
      }
    }
    return null;
  }
  async _fillSkuImagesInSkuTable(e) {
    if (this._isEmpty(e.sku_img)) {
      return;
    }
    const t = document.getElementById("struct-sku");
    if (!t) {
      return;
    }
    const n = e.sku_img || {};
    const r = Array.from(t.querySelectorAll("tbody tr")).filter((e) =>
      this._tmFirstSpecStyleSkuPictureCellWithEmpty(t, e),
    );
    if (r.length) {
      for (let s = 0; s < r.length; s++) {
        const o = r[s];
        const l = this._tmFirstSpecStyleSkuPictureCellWithEmpty(t, o);
        if (!l) {
          continue;
        }
        const c = l.querySelector("div.image-empty");
        if (!c) {
          continue;
        }
        let u = "";
        const d = o.querySelector(
          ".sell-sku-cell-newColorSelect span[title], .sell-sku-cell-newColorSelect span",
        );
        if (d) {
          u = (d.getAttribute("title") || d.textContent || "")
            .replace(/\u200B/g, "")
            .trim();
        }
        if (!u) {
          const e = [];
          o.querySelectorAll(
            "td.is-sale-prop .sell-sku-cell-text-content, td.is-sale-prop p[title]",
          ).forEach((t) => {
            const n = (t.getAttribute("title") || t.textContent || "")
              .replace(/\u200B/g, "")
              .trim();
            if (n) {
              e.push(n);
            }
          });
          u = e.join("   ");
        }
        const p = this._resolveSkuImgKeyForBatchDialog(u, n, e);
        if (!p || !n[p]) {
          this._isTmallDecorativeOrNonPurchasableSpecValue(u);
          continue;
        }
        const h = `${e.goods_id}_sku_img_${a.hashString(p)}`;
        c.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
        await a.sleep(250);
        c.click();
        await a.sleep(900);
        try {
          await this.selectAndFillImages(
            h,
            1,
            null,
            {
              step: "SKU表行图",
              total: r.length,
              already: s,
            },
            null,
            120000,
            false,
          );
        } catch (i) {
          document.body.dispatchEvent(
            new MouseEvent("mousedown", {
              bubbles: true,
              cancelable: true,
            }),
          );
          await a.sleep(400);
          continue;
        }
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(400);
      }
    }
  }
  _tmGetSkuHeadCellsOrdered(e) {
    if (!e) {
      return [];
    }
    const t = e.querySelector(".sell-sku-thead-wrap");
    if (t) {
      const e = t.querySelectorAll(".sell-sku-head-cell");
      if (e.length) {
        return Array.from(e);
      }
    }
    const n =
      e.querySelector(".sell-sku-thead.sell-sku-div-head") ||
      e.querySelector(".sell-sku-div-head") ||
      e.querySelector("table.sell-sku-inner-table-new thead tr") ||
      e.querySelector("table.sell-sku-body-table thead tr") ||
      e.querySelector("thead tr");
    if (n) {
      return Array.from(
        n.querySelectorAll(
          ":scope > .sell-sku-head-cell, :scope > th, :scope > td",
        ),
      );
    } else {
      return [];
    }
  }
  _tmGetSkuColumnHeaderTitles(e) {
    if (!e) {
      return [];
    }
    const t = this._tmGetSkuHeadCellsOrdered(e);
    const n = [];
    for (let r = 0; r < t.length; r++) {
      const e = t[r];
      const i = (e.getAttribute("title") || e.textContent || "")
        .replace(/\s+/g, " ")
        .trim();
      n.push(i);
    }
    return n;
  }
  _tmSkuTdIsSearchMainImageColumn(e, t) {
    if (!e || !t) {
      return false;
    }
    const n = t.closest("tr");
    if (!n) {
      return false;
    }
    const r = n.querySelectorAll(":scope > td");
    let i = -1;
    for (let o = 0; o < r.length; o++) {
      if (r[o] === t) {
        i = o;
        break;
      }
    }
    if (i < 0) {
      return false;
    }
    const s = this._tmGetSkuColumnHeaderTitles(e);
    if (i >= s.length || !s.length) {
      return false;
    }
    const a = s[i] || "";
    return (
      !!a.includes("SKU搜索主图") ||
      !!a.includes("搜索主图") ||
      (!!a.includes("搜索") && !!a.includes("图") && !a.includes("规格"))
    );
  }
  _tmShouldSkipSkuPictureCellForSearchBatch(e, t) {
    return (
      !!e &&
      !!t &&
      !!t.id &&
      !!/-skuPicture$/i.test(t.id) &&
      !/search/i.test(t.id) &&
      !this._tmSkuTdIsSearchMainImageColumn(e, t)
    );
  }
  _tmGetSkuSearchMainImageColIndex(e) {
    if (!e) {
      return -1;
    }
    const t = this._tmGetSkuColumnHeaderTitles(e);
    for (let n = 0; n < t.length; n++) {
      const e = t[n] || "";
      if (e) {
        if (e.includes("SKU搜索主图") || e.includes("搜索主图")) {
          return n;
        }
        if (e.includes("搜索") && e.includes("图") && !e.includes("规格")) {
          return n;
        }
      }
    }
    return -1;
  }
  async _fillSkuSearchImagesInSkuTableCells(e) {
    if (!this.isTmallSkuSearchImageUploadEnabled(e)) {
      return;
    }
    this._ensureSkuInfoForSearchMainFromSkuListAndSkuImg(e);
    if (!this._tmSkuInfoHasAnySearchImg(e)) {
      return;
    }
    const t = document.getElementById("struct-sku");
    if (!t) {
      return;
    }
    const n = this._tmGetSkuSearchMainImageColIndex(t);
    const r = String(
      (e.movingConfig && e.movingConfig.tmallSkuSearchImgNaming) || "auto",
    )
      .toLowerCase()
      .trim();
    const i = Array.from(t.querySelectorAll("tbody tr")).filter((e) =>
      e.querySelector('td[id$="-skuPrice"]'),
    );
    if (!i.length) {
      return;
    }
    const s = e.goods_id;
    const o = e.sku_img || {};
    let l = 0;
    for (let u = 0; u < i.length; u++) {
      const t = i[u];
      let d = null;
      if (n >= 0) {
        const e = t.querySelectorAll(":scope > td");
        d = e[n] || null;
      }
      if (!d) {
        const e = t.querySelectorAll(":scope > td.sell-sku-cell-image");
        d =
          e.length >= 2
            ? e[e.length - 1]
            : t.querySelector(
                'td[id*="skuSearch" i], td[id*="SearchPic" i], td[id*="searchPicture" i]',
              );
      }
      if (!d) {
        continue;
      }
      const p = d.querySelector("div.image-empty");
      if (!p) {
        continue;
      }
      const h = this._tmExtractSpecHintFromSkuTableRow(t);
      const f = h ? this._tmResolveSkuIdBySpecHint(h, e) : "";
      if (!f || !e.sku_info || !e.sku_info[f]) {
        continue;
      }
      const m = e.sku_info[f];
      const g =
        m && m.skuSearchImg && typeof m.skuSearchImg === "object"
          ? m.skuSearchImg.searchImg
          : null;
      if (!g || String(g).trim() === "") {
        continue;
      }
      const y = this._tmResolveSkuImgKeyForSkuId(f, e);
      let _ = false;
      _ = r !== "search" && !!y && !!o[y];
      const w = _ ? "sku_img" : "sku_search_img";
      const b = _ ? a.hashString(y) : a.hashString(String(f));
      const v = `${s}_${w}_${b}`;
      p.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
      await a.sleep(250);
      p.click();
      await a.sleep(900);
      try {
        await this.selectAndFillImages(
          v,
          1,
          null,
          {
            step: "SKU搜索主图",
            total: i.length,
            already: l,
          },
          null,
          120000,
          false,
        );
        l++;
      } catch (c) {
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
        await a.sleep(400);
        continue;
      }
      document.body.dispatchEvent(
        new MouseEvent("mousedown", {
          bubbles: true,
          cancelable: true,
        }),
      );
      await a.sleep(400);
    }
  }
  _tmExtractSpecHintFromSkuTableRow(e) {
    if (!e) {
      return "";
    }
    let t = "";
    const n = e.querySelector(
      ".sell-sku-cell-newColorSelect span[title], .sell-sku-cell-newColorSelect span",
    );
    if (n) {
      t = (n.getAttribute("title") || n.textContent || "")
        .replace(/\u200B/g, "")
        .trim();
    }
    if (!t) {
      const n = [];
      e.querySelectorAll(
        "td.is-sale-prop .sell-sku-cell-text-content, td.is-sale-prop p[title]",
      ).forEach((e) => {
        const t = (e.getAttribute("title") || e.textContent || "")
          .replace(/\u200B/g, "")
          .trim();
        if (t) {
          n.push(t);
        }
      });
      t = n.join("   ");
    }
    return t;
  }
  _tmExtractSpecHintFromSearchBatchLi(e) {
    if (!e) {
      return "";
    }
    const t =
      e.querySelector('div.sku-text, .sku-text, [class*="sku-text"]')
        ?.textContent ||
      e.textContent ||
      "";
    return t.replace(/\u200B/g, "").trim();
  }
  _tmResolveSkuIdBySpecHint(e, t) {
    if (!e || !String(e).trim()) {
      return "";
    }
    const n = t.price_detail;
    const r = (e) => this._normalizeSkuTextForImgMatch(e);
    const i = r(e);
    if (Array.isArray(n) && n.length) {
      for (const o of n) {
        if (!o || !o.path || !o.path.length) {
          continue;
        }
        const t = o.path.join("   ");
        if (String(e).trim() === String(t).trim() && o.skuId != null) {
          return String(o.skuId);
        }
        const n = r(t);
        if (n === i && o.skuId != null) {
          return String(o.skuId);
        }
        if (
          o.skuId != null &&
          n.length >= 2 &&
          i.length >= 2 &&
          (i.includes(n) || n.includes(i))
        ) {
          return String(o.skuId);
        }
      }
    }
    const s = t.sku_sort || [];
    const a = t.skuList || [];
    for (const o of a) {
      if (!o || o.skuId == null) {
        continue;
      }
      const t = s
        .map((e) => o.specMapping && o.specMapping[e])
        .filter((e) => e != null && e !== "");
      const n = t.join("   ");
      if (!n) {
        continue;
      }
      if (String(e).trim() === n.trim()) {
        return String(o.skuId);
      }
      const a = r(n);
      if (a === i) {
        return String(o.skuId);
      }
      if (a.length >= 2 && i.length >= 2 && (i.includes(a) || a.includes(i))) {
        return String(o.skuId);
      }
    }
    return "";
  }
  _ensureSkuInfoForSearchMainFromSkuListAndSkuImg(e) {
    const t = e.sku_img && typeof e.sku_img === "object" ? e.sku_img : {};
    const n = Array.isArray(e.skuList) ? e.skuList : [];
    const r =
      e.sku_info && typeof e.sku_info === "object"
        ? {
            ...e.sku_info,
          }
        : {};
    for (const i of n) {
      if (!i || i.skuId == null) {
        continue;
      }
      const n = String(i.skuId);
      const s =
        r[n] &&
        r[n].skuSearchImg &&
        typeof r[n].skuSearchImg === "object" &&
        r[n].skuSearchImg.searchImg;
      if (s && String(s).trim()) {
        continue;
      }
      let a =
        (i.skuSearchImg && i.skuSearchImg.searchImg) ||
        i.searchImg ||
        i.search_image ||
        i.skuSearchImage ||
        "";
      if (!a && Object.keys(t).length) {
        const n = e.sku_sort || [];
        const r = n
          .map((e) => i.specMapping && i.specMapping[e])
          .filter((e) => e != null && e !== "");
        const s = r.join("   ");
        if (s) {
          const n = this._resolveSkuImgKeyForBatchDialog(s, t, e);
          if (n && t[n]) {
            a = t[n];
          }
        }
      }
      if (a && String(a).trim()) {
        r[n] = {
          ...(r[n] || {}),
          skuSearchImg: {
            searchImg: String(a).trim(),
          },
        };
      }
    }
    e.sku_info = r;
  }
  _tmSkuInfoHasAnySearchImg(e) {
    const t = e.sku_info;
    return (
      !!t &&
      typeof t === "object" &&
      Object.values(t).some(
        (e) =>
          e &&
          e.skuSearchImg &&
          typeof e.skuSearchImg === "object" &&
          e.skuSearchImg.searchImg &&
          String(e.skuSearchImg.searchImg).trim() !== "",
      )
    );
  }
  _tmResolveSkuImgKeyForSkuId(e, t) {
    if (e == null || e === "") {
      return null;
    }
    const n = String(e);
    const r = t.sku_img && typeof t.sku_img === "object" ? t.sku_img : {};
    if (!Object.keys(r).length) {
      return null;
    }
    const i = t.sku_sort || [];
    const s = t.skuList || [];
    const a = s.find((e) => e && e.skuId != null && String(e.skuId) === n);
    if (a) {
      const e = i
        .map((e) => a.specMapping && a.specMapping[e])
        .filter((e) => e != null && e !== "");
      const n = e.join("   ");
      if (n) {
        const e = this._resolveSkuImgKeyForBatchDialog(n, r, t);
        if (e && r[e]) {
          return e;
        }
      }
    }
    const o = t.price_detail;
    if (Array.isArray(o)) {
      const e = o.find(
        (e) =>
          e &&
          e.skuId != null &&
          String(e.skuId) === n &&
          e.path &&
          e.path.length,
      );
      if (e) {
        const n = e.path.join("   ");
        const i = this._resolveSkuImgKeyForBatchDialog(n, r, t);
        if (i && r[i]) {
          return i;
        }
      }
    }
    return null;
  }
  async _waitFindTmallSkuSearchBatchMaskTrigger(e = 28, t = 260) {
    const n = document.getElementById("struct-sku");
    for (let r = 0; r < e; r++) {
      const e = this._findTmallSkuSearchBatchMaskTrigger();
      if (e) {
        return e;
      }
      if (n) {
        n.scrollIntoView({
          block: "center",
          behavior: "auto",
        });
      }
      await a.sleep(t);
    }
    return null;
  }
  _findTmallSkuSearchBatchMaskTrigger() {
    const e = document.getElementById("struct-sku");
    if (!e) {
      return null;
    }
    const t = (e) =>
      e
        ? e.querySelector("[class*='maskOverlay']") ||
          e.querySelector("[class*='mask-overlay']") ||
          e.querySelector('[class*="ImageMask"]') ||
          e.querySelector('[class*="image-mask"]')
        : null;
    const n = this._tmGetSkuSearchMainImageColIndex(e);
    const r =
      e.querySelector("tbody tr.sku-table-row") ||
      e.querySelector(
        "table.sell-sku-inner-table-new.sell-sku-body-table tbody tr",
      ) ||
      e.querySelector("tbody tr");
    if (n >= 0 && r) {
      const e = r.querySelectorAll(":scope > td");
      const i = e[n];
      const s = t(i);
      if (s) {
        return s;
      }
    }
    if (n >= 0) {
      const r = this._tmGetSkuHeadCellsOrdered(e);
      const i = r[n];
      const s = t(i);
      if (s) {
        return s;
      }
    }
    const i = [];
    for (const d of e.querySelectorAll('[class*="skuImagesHocContainer"]')) {
      const t =
        d.querySelector("[class*='maskOverlay']") ||
        d.querySelector("[class*='mask-overlay']");
      if (!t) {
        continue;
      }
      const n = t.getBoundingClientRect();
      if (n.width <= 0.5 || n.height <= 0.5) {
        continue;
      }
      const r = t.closest("td, th");
      if (!this._tmShouldSkipSkuPictureCellForSearchBatch(e, r)) {
        i.push(t);
      }
    }
    if (i.length >= 2) {
      return i[i.length - 1];
    }
    if (i.length === 1) {
      return i[0];
    }
    const s = [
      () =>
        e.querySelector("td.sell-sku-cell-image div[class^='maskOverlay-']"),
      () =>
        document.querySelector(
          "div#struct-sku table td.sell-sku-cell-image div[class^='maskOverlay-']",
        ),
      () => e.querySelector("td.sell-sku-cell-image [class*='maskOverlay']"),
      () => e.querySelector("div[class*='maskOverlay'][class*='sku']"),
    ];
    for (const d of s) {
      try {
        const t = d();
        if (!t || !t.closest("#struct-sku")) {
          continue;
        }
        const n = t.closest("td, th");
        if (this._tmShouldSkipSkuPictureCellForSearchBatch(e, n)) {
          continue;
        }
        return t;
      } catch (u) {}
    }
    const a = e.querySelectorAll(
      "tbody tr.sku-table-row, table.sell-sku-inner-table-new tbody tr, tbody tr",
    );
    for (const d of a) {
      if (!d.querySelector('td[id$="-skuPrice"]')) {
        continue;
      }
      for (const i of d.querySelectorAll(":scope > td")) {
        if (!this._tmSkuTdIsSearchMainImageColumn(e, i)) {
          continue;
        }
        const n = t(i);
        if (n) {
          return n;
        }
      }
      const n = d.querySelectorAll(":scope > td.sell-sku-cell-image");
      if (n.length >= 2) {
        for (let e = n.length - 1; e >= 1; e--) {
          const r = t(n[e]);
          if (r) {
            return r;
          }
        }
      }
      const r = d.querySelector(':scope > td:not([id$="-skuPicture"])');
      if (r) {
        const e = t(r);
        if (e) {
          return e;
        }
      }
    }
    const o = e.querySelectorAll(
      'td.sell-sku-cell-image [class*="maskOverlay"]',
    );
    if (o.length >= 2) {
      return o[o.length - 1];
    }
    const l = Array.from(
      e.querySelectorAll(
        '[class*="skuImagesHocContainer"] [class*="maskOverlay"], [class*="skuImagesHocContainer"] [class*="mask-overlay"], td [class*="maskOverlay"], td [class*="mask-overlay"], th [class*="maskOverlay"], th [class*="mask-overlay"], td [class*="ImageMask"], td [class*="image-mask"]',
      ),
    ).filter((t) => {
      const n = t.closest("td, th");
      if (this._tmShouldSkipSkuPictureCellForSearchBatch(e, n)) {
        return false;
      }
      const r = t.getBoundingClientRect();
      return r.width > 0.5 && r.height > 0.5;
    });
    if (l.length >= 2) {
      return l[l.length - 1];
    }
    if (l.length === 1) {
      return l[0];
    }
    const c = this._tmPickBulkTriggerInSkuSearchColumn(e);
    return c || null;
  }
  _tmPickBulkTriggerInSkuSearchColumn(e) {
    if (!e) {
      return null;
    }
    const t = this._tmGetSkuSearchMainImageColIndex(e);
    if (t < 0) {
      return null;
    }
    const n = (e) => {
      if (!e) {
        return null;
      }
      for (const t of e.querySelectorAll(
        'span, a, button, div[class*="btn"], .next-btn-helper',
      )) {
        const e = (t.textContent || "").replace(/\s/g, "");
        if (
          e &&
          (e === "批量" || e.includes("批量上传") || e.includes("批量填"))
        ) {
          return (
            t.closest("button") ||
            t.closest('[role="button"]') ||
            t.closest("a") ||
            t
          );
        }
      }
      return null;
    };
    const r = this._tmGetSkuHeadCellsOrdered(e);
    if (r.length) {
      const e = n(r[t]);
      if (e) {
        return e;
      }
    }
    const i =
      e.querySelector("tbody tr.sku-table-row") ||
      e.querySelector(
        "table.sell-sku-inner-table-new.sell-sku-body-table tbody tr",
      ) ||
      e.querySelector("tbody tr");
    if (!i) {
      return null;
    }
    const s = i.querySelectorAll(":scope > td");
    return n(s[t]);
  }
  _tmGetOrderedSkuIdsForSearchBatch(e, t) {
    const n = t.length;
    const r = document.getElementById("struct-sku");
    let i = [];
    if (r) {
      i = Array.from(r.querySelectorAll("tbody tr")).filter((e) =>
        e.querySelector(
          'td.is-sale-prop, td[id$="-skuPicture"], td.sell-sku-cell-image',
        ),
      );
    }
    const s = e.price_detail;
    const a =
      Array.isArray(s) && s.length
        ? s.map((e) => (e != null && e.skuId != null ? String(e.skuId) : ""))
        : [];
    const o = [];
    let l = 0;
    for (let c = 0; c < n; c++) {
      let n = i[c] ? this._tmExtractSpecHintFromSkuTableRow(i[c]) : "";
      if (!n && t[c]) {
        n = this._tmExtractSpecHintFromSearchBatchLi(t[c]);
      }
      let r = n ? this._tmResolveSkuIdBySpecHint(n, e) : "";
      r = r ? String(r) : "";
      if (!r && a[c]) {
        r = a[c];
        l += 1;
      }
      o.push(r);
    }
    if (o.filter(Boolean).length > 0) {
      return o;
    }
    if (a.length) {
      const e = a.slice();
      while (e.length < n) {
        e.push("");
      }
      return e.slice(0, n);
    }
    while (o.length < n) {
      o.push("");
    }
    return o.slice(0, n);
  }
  async _openSkuSearchBatchDialogOnly() {
    const e = await this._waitFindTmallSkuSearchBatchMaskTrigger(28, 260);
    if (!e) {
      throw new Error(
        "未找到搜索主图批量入口（maskOverlay），请确认已展示 SKU 表含搜索主图列",
      );
    }
    e.scrollIntoView({
      block: "center",
      behavior: "auto",
    });
    await a.sleep(100);
    e.click();
    await a.sleep(500);
    const t = document.querySelector(
      "div.next-overlay-wrapper.opened div[role='dialog'] div.next-dialog-body div.sku-list-section ul",
    );
    if (!t) {
      throw new Error("点击后未出现批量弹窗（sku-list-section）");
    }
  }
  async _uploadSkuSearchImagesOnly(e) {
    if (!this.isTmallSkuSearchImageUploadEnabled(e)) {
      return;
    }
    this._ensureSkuInfoForSearchMainFromSkuListAndSkuImg(e);
    const t = e.goods_id;
    const n = e.sku_info && typeof e.sku_info === "object" ? e.sku_info : {};
    const r = [];
    let i = 0;
    let s = 0;
    for (const u of Object.keys(n)) {
      const o = n[u];
      const l =
        o && o.skuSearchImg && typeof o.skuSearchImg === "object"
          ? o.skuSearchImg.searchImg
          : null;
      if (!l || typeof l !== "string") {
        continue;
      }
      const c = await this.processImageComplete(l, "sku", e);
      if (!c) {
        continue;
      }
      const d = a.hashString(String(u));
      r.push({
        gIndex: i++,
        index: s,
        name: `${t}_sku_search_img_${d}`,
        old_url: l,
        data: c instanceof ArrayBuffer ? c.slice(0) : c,
        type: "sku",
      });
      s++;
    }
    if (r.length === 0) {
      return;
    }
    this.progressPopup.showCenterDialog(
      "天猫搬家",
      `正在上传 SKU 搜索主图 ${r.length} 张…`,
      true,
    );
    let o = r;
    try {
      const e = await this.queryUploadedImages(t);
      if (e && e.fileList && e.fileList.length > 0) {
        const t = e.fileList.map((e) => e.name);
        o = r.filter((e) => !this._isImageAlreadyUploaded(t, e.name));
      }
    } catch (c) {
      throw c;
    }
    if (o.length === 0) {
      this.addSuccessStep("SKU搜索主图上传", "已存在，跳过");
      return;
    }
    const l = a.findElementByText(
      "div",
      "图片",
      document.getElementById("lite-decoration-editor"),
    );
    if (l) {
      l.click();
      await a.sleep(1500);
    }
    await this.uploadImageViaIframe(e, o);
    this.addSuccessStep("SKU搜索主图上传", `已传 ${o.length} 张`);
  }
  _tmGetExpectedSkuBatchLiCount(e) {
    if (!e) {
      return 0;
    }
    const t = e.price_detail;
    const n = Array.isArray(t) && t.length > 0 ? t.length : 0;
    let r = 0;
    const i = document.getElementById("struct-sku");
    if (i) {
      r = Array.from(i.querySelectorAll("tbody tr")).filter((e) =>
        e.querySelector('td[id$="-skuPrice"]'),
      ).length;
    }
    const s = Array.isArray(e.skuList) ? e.skuList.length : 0;
    return Math.max(n, r, s);
  }
  async _tmEnsureSkuBatchDialogLiMounted(e, t = 0) {
    if (!e) {
      return;
    }
    const n = 'li.sku-item, li[class*="sku-item"]';
    const r = () => e.querySelectorAll(n).length;
    const i = () => {
      const t = [];
      for (
        let n = e;
        n && n !== document.documentElement;
        n = n.parentElement
      ) {
        const e = window.getComputedStyle(n);
        const r = e.overflowY;
        if (
          (r === "auto" || r === "scroll" || r === "overlay") &&
          n.scrollHeight > n.clientHeight + 4
        ) {
          t.push(n);
        }
      }
      return t;
    };
    const s = () => {
      for (const e of i()) {
        e.scrollTop = e.scrollHeight;
      }
      try {
        e.scrollTop = e.scrollHeight;
      } catch (r) {}
      const t = e.querySelectorAll(n);
      if (t.length) {
        t[t.length - 1].scrollIntoView({
          block: "end",
          behavior: "auto",
        });
      }
    };
    const o = () => {
      for (const e of i()) {
        e.scrollTop = 0;
      }
      try {
        e.scrollTop = 0;
      } catch (r) {}
      const t = e.querySelector(n);
      if (t) {
        t.scrollIntoView({
          block: "start",
          behavior: "auto",
        });
      }
    };
    let l = r();
    if (t > 0 && l >= t) {
      o();
      await a.sleep(120);
      return;
    }
    let c = 0;
    for (let u = 0; u < 60; u++) {
      s();
      await a.sleep(140);
      const e = r();
      if (t > 0 && e >= t) {
        o();
        await a.sleep(120);
        return;
      }
      if (e === l) {
        c += 1;
        if (c >= 5) {
          break;
        }
      } else {
        c = 0;
        l = e;
      }
    }
    r();
    o();
    await a.sleep(120);
  }
  async _fillSkuSearchImagesBatchLikeSpec(e) {
    if (!this.isTmallSkuSearchImageUploadEnabled(e)) {
      return;
    }
    this._ensureSkuInfoForSearchMainFromSkuListAndSkuImg(e);
    if (!this._tmSkuInfoHasAnySearchImg(e)) {
      return;
    }
    const t = e.sku_info;
    const n = await this._waitFindTmallSkuSearchBatchMaskTrigger();
    if (!n) {
      return;
    }
    n.scrollIntoView({
      block: "center",
      behavior: "auto",
    });
    await a.sleep(120);
    n.click();
    await a.sleep(450);
    const r = await a.waitForElement(
      () =>
        document.querySelector(
          "div.next-overlay-wrapper.opened div[role='dialog'] div.next-dialog-body div.sku-list-section ul",
        ),
      10,
      true,
    );
    if (!r) {
      return;
    }
    const i = this._tmGetExpectedSkuBatchLiCount(e);
    await this._tmEnsureSkuBatchDialogLiMounted(r, i);
    const s = Array.from(
      r.querySelectorAll('li.sku-item, li[class*="sku-item"]'),
    );
    if (!s.length) {
      return;
    }
    const o = e.goods_id;
    const l = this._tmGetOrderedSkuIdsForSearchBatch(e, s);
    l.filter(Boolean).length;
    const c = String(
      (e.movingConfig && e.movingConfig.tmallSkuSearchImgNaming) || "auto",
    )
      .toLowerCase()
      .trim();
    let u = [];
    let d = -1;
    let p = null;
    const h = async () => {
      if (d < 0 || u.length === 0 || !p) {
        return;
      }
      const e = d;
      const t = p === "sku_img" ? "sku_img" : "sku_search_img";
      const n = `${o}_${t}_${u.join(",")}`;
      s[e].scrollIntoView({
        block: "center",
        behavior: "auto",
      });
      await a.sleep(220);
      s[e].click();
      await a.sleep(550);
      try {
        await this.selectAndFillImages(n, u.length, null, {
          step: "SKU搜索主图",
          total: s.length,
          already: e,
        });
      } catch (r) {}
      document.body.dispatchEvent(
        new MouseEvent("mousedown", {
          bubbles: true,
          cancelable: true,
        }),
      );
      await a.sleep(350);
      u = [];
      d = -1;
      p = null;
    };
    for (let g = 0; g < s.length; g++) {
      const n = l[g];
      if (!n || !t[n]) {
        await h();
        continue;
      }
      const r = t[n];
      const i =
        r && r.skuSearchImg && typeof r.skuSearchImg === "object"
          ? r.skuSearchImg.searchImg
          : null;
      if (i && String(i).trim() !== "") {
        const t = this._tmResolveSkuImgKeyForSkuId(n, e);
        const r = e.sku_img || {};
        let i = false;
        i = c !== "search" && !!t && !!r[t];
        const s = i ? "sku_img" : "sku_search_img";
        const o = i ? a.hashString(t) : a.hashString(String(n));
        if (d === -1) {
          d = g;
          p = s;
        } else if (s !== p) {
          await h();
          d = g;
          p = s;
        }
        u.push(o);
      } else {
        await h();
      }
    }
    await h();
    await a.sleep(300);
    const f = document.querySelector(
      "div.next-overlay-wrapper.opened div[role='dialog'][class*='batch-fill-sku-image-dialog']",
    );
    const m =
      (f && a.findElementByInnerText("button", "确定", f, false)) ||
      (f &&
        a.findElementByInnerText("span", "确定", f, false)?.closest("button"));
    if (m) {
      m.click();
      await a.sleep(200);
    }
  }
  async _fillSkuPicturesAfterPriceInventory(e) {
    await this._fillSkuSpecTableThenSearchImagesBatch(e);
  }
  _cloneImgArrayBuffersForPostMessage(e) {
    if (Array.isArray(e)) {
      return e.map((e) =>
        e && typeof e === "object" && e.data instanceof ArrayBuffer
          ? {
              gIndex: e.gIndex,
              index: e.index,
              name: e.name,
              old_url: e.old_url,
              data: e.data.slice(0),
              type: e.type,
            }
          : e instanceof ArrayBuffer
            ? e.slice(0)
            : e,
      );
    } else {
      return [];
    }
  }
  async uploadImageViaIframe(e, t, n) {
    Date.now();
    Math.random().toString(36).slice(2, 8);
    const r = {
      main: 0,
      detail: 0,
      sku: 0,
    };
    t.forEach((e) => {
      if (e && e.type && r[e.type] !== undefined) {
        r[e.type]++;
      }
    });
    return new Promise((r, i) => {
      let s;
      let a = false;
      let o = false;
      let l = null;
      let c = null;
      let u = false;
      let d = Date.now();
      const p = () => {
        if (s) {
          window.removeEventListener("message", s);
          s = null;
        }
        if (l) {
          clearTimeout(l);
          l = null;
        }
        if (c) {
          clearInterval(c);
          c = null;
        }
        document.body.dispatchEvent(
          new MouseEvent("mousedown", {
            bubbles: true,
            cancelable: true,
          }),
        );
      };
      const h = () => {
        if (!a) {
          a = true;
          p();
          r();
        }
      };
      const f = (e) => {
        if (!a) {
          a = true;
          p();
          i(e);
        }
      };
      l = setTimeout(() => {
        f(new Error("图片上传超时，可能弹窗被误关闭。请刷新重试！"));
      }, 120000);
      c = setInterval(() => {
        if (a) {
          return;
        }
        if (!u) {
          return;
        }
        const e = Date.now() - d;
        if (e > 25000) {
          h();
        }
      }, 1000);
      s = async (n) => {
        if (a) {
          return;
        }
        const r = n.data;
        if (!r || typeof r !== "object") {
          return;
        }
        const i =
          n.origin.includes("taobao.com") ||
          n.origin.includes("tmall.com") ||
          n.origin.includes("1688.com");
        if (i) {
          if (r.type === "CJ_IFRAME_READY") {
            if (u) {
              return;
            }
            if (o) {
              return;
            }
            if (r.authKey !== "kdds") {
              return;
            }
            o = true;
            await new Promise((e) => setTimeout(e, 1000));
            if (a) {
              o = false;
              return;
            }
            const i = {
              goods_id: e.goods_id,
              productId: e.productId,
              imageStorage: e.imageStorage,
              folderName: e.folderName,
              folderPath: e.folderPath,
            };
            const s = this._cloneImgArrayBuffersForPostMessage(t);
            n.source.postMessage(
              {
                type: "CJ_UPLOAD",
                platform: "tmall",
                mediaType: "image",
                action: "start",
                payload: {
                  imgArrayBuffers: s,
                  goodsInfo: i,
                  needSelect: false,
                },
                authKey: "kdds",
              },
              n.origin,
            );
            u = true;
            d = Date.now();
            o = false;
          } else if (
            r.type === "CJ_UPLOAD" &&
            r.platform === "tmall" &&
            r.action === "ack"
          ) {
            d = Date.now();
          } else if (r.type === "CJ_UPLOAD" && r.platform === "tmall") {
            if (r.action === "complete") {
              d = Date.now();
              await new Promise((e) => setTimeout(e, 200));
              h();
            } else if (r.action === "error") {
              d = Date.now();
              h();
            }
          } else if (
            r.type === "CJ_CONFIRM_CLICKED" &&
            r.platform === "tmall"
          ) {
            r.payload;
            await new Promise((e) => setTimeout(e, 200));
            h();
          } else if (r.message === "need verify") {
            await this.verifyPop(r.url);
            n.source.postMessage(
              {
                message: "verified",
              },
              n.origin,
            );
          }
        }
      };
      window.addEventListener("message", s);
      if (n) {
        n(h);
      }
    });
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
          "\n        @keyframes slideIn {\n          from {\n            transform: translateY(-50px);\n            opacity: 0;\n          }\n          to {\n            transform: translateY(0);\n            opacity: 1;\n          }\n        }\n\n        @keyframes pulse {\n          0%, 100% {\n            transform: scale(1);\n          }\n          50% {\n            transform: scale(1.05);\n          }\n        }\n      ";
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
          '\n        <div style="flex: 1; color: #666; font-size: 14px;">\n          <span style="font-size: 16px; margin-right: 8px;">💡</span>\n          <span>完成滑块验证后，请点击右侧按钮继续</span>\n        </div>\n        <button id="continueBtn" style="\n          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n          color: white;\n          border: none;\n          padding: 12px 30px;\n          border-radius: 6px;\n          cursor: pointer;\n          font-size: 16px;\n          font-weight: 600;\n          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);\n          transition: all 0.3s ease;\n        "\n        onmouseover="this.style.transform=\'translateY(-2px)\'; this.style.boxShadow=\'0 6px 16px rgba(102, 126, 234, 0.6)\';"\n        onmouseout="this.style.transform=\'translateY(0)\'; this.style.boxShadow=\'0 4px 12px rgba(102, 126, 234, 0.4)\';"\n        >✅ 我已完成验证，继续执行</button>\n      ';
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
  async uploadVideoViaIframe(e, t) {
    let n = (await this.checkVideoRedirect(e)) || e;
    return new Promise((e, r) => {
      let i = false;
      let s = null;
      let o = null;
      let l = false;
      let c = false;
      let u = false;
      let d = "";
      const p = () => {
        if (!i) {
          i = true;
          if (s) {
            clearTimeout(s);
          }
          window.removeEventListener("message", f);
          e({
            success: true,
          });
        }
      };
      const h = (e, t = "") => {
        if (!i) {
          i = true;
          if (s) {
            clearTimeout(s);
          }
          window.removeEventListener("message", f);
          r({
            success: false,
            message: t || e?.message || "视频上传失败",
            error: e,
          });
        }
      };
      s = setTimeout(() => {
        h(new Error("视频上传超时（180秒）"), "视频下载失败：链接已失效");
      }, 180000);
      const f = async (e) => {
        if (i) {
          return;
        }
        if (!e.data) {
          return;
        }
        const n =
          e.origin.includes("taobao.com") || e.origin.includes("tmall.com");
        if (!n) {
          return;
        }
        const r = e.data;
        if (
          r.type === "CJ_IFRAME_READY" &&
          r.authKey === "kdds" &&
          r.mediaType === "video"
        ) {
          if (l) {
            return;
          }
          l = true;
          const n = Date.now();
          while (!c && !i) {
            if (Date.now() - n > 120000) {
              break;
            }
            await new Promise((e) => setTimeout(e, 300));
          }
          if (i) {
            l = false;
            return;
          }
          if (u || !o) {
            const e = d || "视频下载失败：链接已失效";
            h(new Error(e), e);
            l = false;
            return;
          }
          const r = [o];
          e.source.postMessage(
            {
              type: "CJ_UPLOAD",
              action: "start",
              platform: "tmall",
              mediaType: "video",
              authKey: "kdds",
              payload: {
                videoArrayBuffer: o,
                videoUrl: "",
                goodsId: String(t),
              },
            },
            e.origin,
            r,
          );
          l = false;
        } else if (
          r.type === "CJ_UPLOAD" &&
          r.platform === "tmall" &&
          r.mediaType === "video" &&
          r.action === "ack"
        );
        else if (
          r.type === "CJ_UPLOAD" &&
          r.platform === "tmall" &&
          r.mediaType === "video" &&
          r.action === "complete"
        ) {
          p();
        } else if (
          r.type === "CJ_UPLOAD" &&
          r.platform === "tmall" &&
          r.mediaType === "video" &&
          r.action === "error"
        ) {
          const e = r?.payload?.error || r?.error || "视频上传失败";
          h(new Error(e), e);
        }
      };
      window.addEventListener("message", f);
      (async () => {
        try {
          const e = await a.Browser_axios_blob(n);
          if (!e) {
            throw new Error("视频下载为空，检查视频地址是否已失效");
          }
          const t = await e.arrayBuffer();
          const r = crypto.getRandomValues(new Uint8Array(8));
          const i = new Uint8Array(t.byteLength + 8);
          i.set(new Uint8Array(t));
          i.set(r, t.byteLength);
          o = i.buffer;
          c = true;
          u = false;
          d = "";
        } catch (e) {
          c = true;
          u = true;
          d = "视频下载失败：链接已失效";
        }
      })();
    }).catch((e) =>
      e && typeof e === "object" && "success" in e
        ? e
        : {
            success: false,
            message: "视频下载失败：链接已失效",
          },
    );
  }
  getSkuSpecKeyMapTmall(e) {
    const t = y.SKU_SPEC_MAP[e];
    return t || {};
  }
  static async loadDefaultForm() {
    if (!y._cachedDefaultForm) {
      y._loadingPromise ||= (async () => {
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
          deliveryTime: "",
          freightvalue: "",
          shelfMethod: "保存到草稿箱",
          folderId: "0",
          folderName: ["全部图片"],
          folderPath: "全部图片",
        };
        try {
          const t = await s.default.getCateryData("tmall");
          y._cachedDefaultForm =
            t && typeof t === "object"
              ? {
                  ...e,
                  ...t,
                }
              : e;
        } catch (t) {
          y._cachedDefaultForm = e;
        }
      })();
      await y._loadingPromise;
    }
  }
  static get DEFAULT_SELECT_CATERY_FORM() {
    if (y._cachedDefaultForm) {
      return y._cachedDefaultForm;
    } else {
      return null;
    }
  }
  async handleCategoryPage() {
    try {
      await new Promise((e) => {
        if (
          document.readyState === "complete" ||
          document.readyState === "interactive"
        ) {
          e();
        } else {
          document.addEventListener("DOMContentLoaded", e);
        }
      });
      await this.insertCategoryConfigCard();
      const t = await this.loadProductData();
      if (!t) {
        return;
      }
      let n = {};
      try {
        const { mergedConfig: e } = await this.resolveMoveConfigForPlatform(
          "tmall",
          {
            productData: t,
          },
        );
        n = this.normalizeTmallMoveConfig(e || {});
      } catch (e) {}
      const r = document.querySelector(
        "#root .sell-component-ai-category-bootstrap .sell-component-ai-category-bootstrap-block",
      );
      if (r) {
        const e = r.querySelector("button");
        if (e) {
          e.click();
          a.sleep();
        }
      }
      await this.fillCategoryInput(t, n?.mergedConfig || n);
      await this.notifyPopUp();
    } catch (t) {}
  }
  async insertCategoryConfigCard() {
    try {
      const e = "sell.publish.tmall.com/tmall/ai/category.htm";
      if (!window.location.href.includes(e)) {
        return;
      }
      if (document.getElementById("cj-select-catery-panel")) {
        return;
      }
      const t = document.querySelector(".page-content");
      if (!t) {
        return;
      }
      const r = document.createElement("div");
      r.id = "cj-select-catery-panel";
      r.style.cssText =
        "\n        margin: 24px 0;\n        background: #fff;\n        border-radius: 8px;\n        box-shadow: 0 4px 24px rgba(0,0,0,0.10);\n        padding: 0;\n        min-width: 380px;\n      ";
      t.insertBefore(r, t.firstChild);
      let i = window.Vue;
      if (!i) {
        i = (await Promise.resolve().then(require.t.bind(require, 4932, 23)))
          .default;
        window.Vue = i;
      }
      const s = (await Promise.resolve().then(require.bind(require, 5461)))
        .default;
      if (window.ELEMENT && i && !i.prototype.$ELEMENT) {
        i.use(window.ELEMENT);
      }
      i.prototype.$ELEMENT;
      const a = new i({
        render: (e) => e(s),
      });
      a.$on("hook:mounted", () => {});
      a.$mount();
      if (!!a.$el && !!a.$el.childNodes) {
        a.$el.childNodes.length;
      }
      r.appendChild(a.$el);
      setTimeout(() => {}, 500);
    } catch (e) {}
  }
  async fillCategoryInput(e, t = {}) {
    try {
      let n;
      const r = String(t.category_custom_name || "").trim();
      n =
        String(t.category_type) === "2" && r
          ? r
          : e.categoryName || e.title || "";
      if (!n) {
        return;
      }
      await this.fillKeywordAndSearch(n, 30, 200, t);
      document.body.click();
      await a.sleep(200);
      if (this.toBool(e?.isBatch)) {
        await this.waitAndClickCategoryNextButton();
      }
    } catch (n) {}
  }
  async waitAndClickCategoryNextButton(e = 15000, t = 300) {
    const n = ".sell-component-general-category-footer .right-bar button";
    let r = 0;
    while (r < e) {
      const e = document.querySelector(n);
      if (e) {
        e.click();
        await a.sleep(300);
        const t =
          e.disabled ||
          e.getAttribute("disabled") !== null ||
          e.getAttribute("aria-disabled") === "true" ||
          e.classList.contains("next-btn-disabled") ||
          e.classList.contains("disabled");
        if (!t) {
          e.click();
          return true;
        }
      }
      await a.sleep(t);
      r += t;
    }
    return false;
  }
  async fillKeywordAndSearch(e, t = 30, n = 200, r = {}) {
    return new Promise((i, s) => {
      let o = 0;
      const l = async () => {
        const c = window.$(
          ".general-category-searchwrap-header .header-search input",
        );
        if (c && c.length > 0) {
          const t = c[0];
          try {
            t.focus();
            await a.sleep(100);
            const n = Object.getOwnPropertyDescriptor(
              window.HTMLInputElement.prototype,
              "value",
            ).set;
            n.call(t, e);
            const s = new Event("input", {
              bubbles: true,
            });
            t.dispatchEvent(s);
            const o = new Event("change", {
              bubbles: true,
            });
            t.dispatchEvent(o);
            await a.sleep(300);
            const l = new KeyboardEvent("keydown", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
              cancelable: true,
            });
            t.dispatchEvent(l);
            const c = new KeyboardEvent("keypress", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
              cancelable: true,
            });
            t.dispatchEvent(c);
            const u = new KeyboardEvent("keyup", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
            });
            t.dispatchEvent(u);
            await a.sleep(500);
            this.autoClickCategoryConfirmButton(i, r);
          } catch (u) {
            s(u);
          }
        } else if (o < t) {
          o++;
          setTimeout(l, n);
        } else {
          const e = `❌ 未找到关键词输入框，回填失败，已重试 ${t} 次`;
          if (window.ELEMENT && window.ELEMENT.Message) {
            window.ELEMENT.Message.error(e);
          } else if (window.ElMessage) {
            window.ElMessage.error(e);
          }
          s(new Error(e));
        }
      };
      if (document.readyState === "complete") {
        l();
      } else {
        window.addEventListener("load", l);
      }
    });
  }
  autoClickCategoryConfirmButton(e, t = {}, n = 20) {
    let r = 0;
    const i = async () => {
      const s = $(
        ".result-item .sell-component-general-category-result-cate-path",
      );
      if (s && s.length > 0) {
        s.click();
        try {
          const n = await this.loadProductData();
          if (!n) {
            e();
            return;
          }
          const r =
            (n.parameters &&
              typeof n.parameters === "object" &&
              n.parameters) ||
            (n.base_attr && typeof n.base_attr === "object" && n.base_attr) ||
            {};
          const i = await a.waitForElement(
            () =>
              document.querySelector(
                "div.sell-catProp-vertical-layout div.normal-items",
              ),
            5,
          );
          if (!i) {
            e();
            return;
          }
          const s = r;
          const o = (e) =>
            e.querySelector(".next-select-values em")?.textContent?.trim() ||
            e
              .querySelector(".next-select-single .next-select-inner")
              ?.textContent?.trim() ||
            e.querySelector(".sell-catProp-item-input input")?.value?.trim() ||
            "";
          const l = new Set();
          const c = async (e = 3000) => {
            let t = i.querySelectorAll(".sell-catProp-item-common").length;
            let n = 0;
            let r = 0;
            while (r < e) {
              await a.sleep(300);
              r += 300;
              const e = i.querySelectorAll(".sell-catProp-item-common").length;
              if (e === t) {
                n += 300;
                if (n >= 600) {
                  break;
                }
              } else {
                n = 0;
                t = e;
              }
            }
          };
          const u = async (e) => {
            await a.sleep(200);
            e.click();
            const t = e.querySelector(
              "span.next-select-clear, i.next-input-clear-icon",
            );
            if (t) {
              t.click();
            }
            await a.waitElement("div.sell-o-select-options");
            const n = document.querySelector("div.sell-o-select-options");
            if (!n) {
              return;
            }
            await a.autoScrollToBottom(
              n.querySelector("div.options-content") || n,
            );
            const r =
              n.querySelector("div.options-content div.options-item") ||
              n.querySelector("div.options-item");
            if (r) {
              r.click();
              await a.sleep(100);
            } else {
              e.click();
            }
          };
          let d = 0;
          while (d < 2) {
            const e = Array.from(
              i.querySelectorAll(".sell-catProp-item-common"),
            );
            const n = e.filter((t) => {
              const n = e.indexOf(t);
              const r =
                t.id ||
                `label_${t.querySelector("label")?.textContent.trim()}_${n}`;
              return r && !l?.has(r);
            });
            if (n.length !== 0) {
              d = 0;
              for (const e of n) {
                const n = Array.from(
                  i.querySelectorAll(".sell-catProp-item-common"),
                ).indexOf(e);
                const r =
                  e.id ||
                  `label_${e.querySelector("label")?.textContent.trim()}_${n}`;
                if (r) {
                  l.add(r);
                }
                const d = e.querySelector("label");
                if (!d) {
                  continue;
                }
                const p = d.textContent.trim();
                const h = d.classList.contains("required");
                const f = s[p];
                const m = p === "品牌" || p.includes("品牌");
                if (f || h) {
                  if (e.querySelector(".next-select-single")) {
                    const n = e.querySelector(".next-select-single");
                    if (m) {
                      const r = Number(t.brand_type || 1);
                      const i = String(t.brand_custom_name || "").trim();
                      let s = [];
                      s =
                        r === 2
                          ? ["无品牌"]
                          : r === 3
                            ? ["OTHER", "无品牌"]
                            : r === 4
                              ? i
                                ? [i, "无品牌"]
                                : ["无品牌"]
                              : f
                                ? [String(f).trim(), "无品牌"]
                                : ["无品牌"];
                      s = Array.from(new Set(s.filter(Boolean)));
                      let l = false;
                      for (const t of s) {
                        await this.av(t, n, true);
                        await a.sleep(150);
                        const r = o(e);
                        if (r && (r.includes(t) || t.includes(r))) {
                          l = true;
                          break;
                        }
                      }
                      if (!l) {
                        await u(n);
                      }
                    } else if (f) {
                      await this.av(f, n, true);
                    } else {
                      await u(n);
                    }
                    await c(3000);
                  } else if (e.querySelector(".sell-catProp-item-input")) {
                    const t = e.querySelector(".sell-catProp-item-input input");
                    if (t) {
                      const e = f || (h ? "待确认" : "");
                      if (e) {
                        t.click();
                        this.setReactInputValue(t, e);
                      }
                    }
                  } else if (e.querySelector(".sell-catProp-item-select")) {
                    const t = e.querySelector(".sell-catProp-item-select");
                    if (f) {
                      await this.av(f, t);
                      t.dispatchEvent(
                        new Event("blur", {
                          bubbles: true,
                        }),
                      );
                      const e = t.querySelector("input");
                      if (e && e.value === "") {
                        this.setReactInputValue(e, f);
                      }
                    } else {
                      await u(t);
                    }
                  }
                }
              }
            } else {
              d++;
              if (d < 2) {
                await a.sleep();
              }
            }
          }
        } catch (o) {}
        e();
      } else if (r < n) {
        r++;
        setTimeout(i, 300);
      } else {
        e();
      }
    };
    i();
  }
  async av(e, t, n = false, r = true) {
    await a.sleep(200);
    t.click();
    const i = t.querySelector(
      "span.next-select-clear, i.next-input-clear-icon",
    );
    if (i) {
      i.click();
    }
    await a.waitElement("div.sell-o-select-options");
    const s = document.querySelector("div.sell-o-select-options");
    const o = s.querySelector("input");
    if (o) {
      this.setReactInputValue(o, e);
    }
    await a.sleep(100);
    const l = s.querySelector("div.options-content");
    if (l) {
      await a.autoScrollToBottom(l);
      const i = a.findElementByText("div.options-item", e, l, r);
      if (i) {
        i.click();
        await a.sleep(100);
      } else {
        const r = t.querySelector("input");
        if (r.readOnly && n) {
          await this.setReactInputValue(o, "");
          await a.sleep(100);
          await a.autoScrollToBottom(l);
          const t = l.innerText.split("\n");
          const n = a.findSimilarStrIndex(t, e);
          let r;
          r =
            n != null
              ? l.querySelectorAll("div.options-item")[n]
              : l.querySelector("div.options-item");
          if (r != null) {
            r.click();
          }
        } else {
          t.click();
          await a.sleep(100);
          r.getAttribute("value");
        }
      }
    } else {
      if (n) {
        const e = ["其他", "国产", "否", ""];
        let t;
        for (const n of e) {
          await this.setReactInputValue(o, n);
          await a.sleep(200);
          t = l.querySelector("div.options-item");
          if (t) {
            if (t != null) {
              t.click();
            }
          }
        }
      }
      t.click();
      await a.sleep(100);
    }
  }
  async initPopup() {
    this.progressPopup = new o.A({
      logo: "https://file.dianshangjiaofu.com/image/1713771174763/newhome40.png",
      title: "天猫搬家",
      contactInfo: {
        qrcode:
          "https://file.dianshangjiaofu.com/image/1747209196182/20250514-155259.jpg",
        phone: "400-123-4567",
        qq: "123456789",
        wechat: "customer_service",
      },
    });
    this.restorePopupState();
    this.progressPopup.show();
    this.progressPopup.showCenterDialog("天猫搬家", "正在初始化...", true);
    return this.progressPopup;
  }
  savePopupState() {
    if (!this.progressPopup) {
      return;
    }
    const e = this.progressPopup.getState();
    const t = y.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
    localStorage.setItem(t, JSON.stringify(e));
  }
  restorePopupState() {
    const e = y.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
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
    const e = y.LOCALSTORAGE_KEYS.PROGRESS_DIALOG_STATE;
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
  enrichSkuListStockFromTmallGoods(e) {
    if (!e || typeof e !== "object") {
      return;
    }
    if (!Array.isArray(e.skuList) || e.skuList.length === 0) {
      return;
    }
    const t = e.sku_stock;
    const n =
      t &&
      typeof t === "object" &&
      !Array.isArray(t) &&
      Object.keys(t).length > 0;
    for (const r of e.skuList) {
      if (!r) {
        continue;
      }
      const e =
        (r.stock != null && r.stock !== "") ||
        (r.quantity != null && r.quantity !== "") ||
        (r.inventory != null && r.inventory !== "");
      if (!e) {
        if (n && r.keyPath != null && t[r.keyPath] != null) {
          const e = t[r.keyPath];
          r.stock =
            typeof e === "object" && e != null && e.stock != null ? e.stock : e;
        } else if (r.skuId != null && n) {
          for (const n of Object.values(t)) {
            const e =
              n && typeof n === "object"
                ? n
                : {
                    stock: n,
                  };
            if (String(e.skuId) === String(r.skuId) && e.stock != null) {
              r.stock = e.stock;
              break;
            }
          }
        }
      }
    }
  }
  computeTmallFallbackInventory(e) {
    if (!e) {
      return null;
    }
    if (e.inventory != null && e.inventory !== "") {
      const t = parseInt(String(e.inventory), 10);
      if (!Number.isNaN(t)) {
        return t;
      }
    }
    if (Array.isArray(e.skuList) && e.skuList.length) {
      const t = [];
      for (const n of e.skuList) {
        const e = n && (n.stock ?? n.quantity ?? n.inventory);
        if (e != null && e !== "") {
          const n = parseInt(String(e), 10);
          if (!Number.isNaN(n)) {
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
  resolveTmallInventoryString(e, t) {
    if (Number(e.stock_mode) === 2) {
      return String(parseInt(String(e.stock ?? 0), 10) || 0);
    }
    const n = this.computeTmallFallbackInventory(t);
    if (n != null) {
      return String(n);
    } else {
      return "999";
    }
  }
  normalizeTmallMoveConfig(e = {}) {
    const t =
      e.detail_image_upload !== false &&
      e.detail_image_upload !== "false" &&
      e.detail_image_upload !== 0 &&
      e.detail_image_upload !== "0";
    const n = Number(e.stock_mode) === 2 ? 2 : 1;
    const r =
      n === 2 ? String(parseInt(String(e.stock_custom_value), 10) || 0) : "";
    const i = e.listing_method || e.shelfMethod || e.shelf_method || "";
    const s = i === "online" || i === "立即上架" ? "立即上架" : "保存到草稿箱";
    const a = Number(e.spec_code_mode) === 2 ? "1" : e.specCode || "0";
    const o = e.delivery_time || e.deliveryTime || e.delivery_time_mode || "";
    const l = String(e.image_space_id || e.folderId || "0");
    const c = e.image_space_full_name || e.folderPath || "";
    const u = Array.isArray(e.folderName)
      ? e.folderName
      : c
        ? String(c).split("/").filter(Boolean)
        : e.folderName || [];
    const d =
      e.shipping_method || e.shippingMethod || e.shipping_method_mode || "";
    const p = String(d) === "buyer" ? "buyer" : "seller";
    return {
      ...e,
      type: e.price_type ?? e.type ?? 1,
      multiplier: e.price_multiplier ?? e.multiplier ?? 1,
      addition: e.price_addition ?? e.addition ?? 0,
      priceType: e.price_decimal_mode ?? e.priceType ?? 2,
      mainImage_radio: String(e.main_image_size_mode ?? e.mainImage_radio ?? 1),
      md5Value: e.md5Value ?? e.main_image_encrypt ?? e.imageMd5 ?? false,
      videoUpload: e.videoUpload ?? e.main_image_video ?? true,
      skuUpload: e.skuUpload ?? e.sku_upload ?? true,
      main_image_source_mode: e.main_image_source_mode ?? 3,
      detail_image_upload: t,
      stock_mode: n,
      stock: r,
      stock_custom_value: e.stock_custom_value,
      productCode: String(e.productCode ?? e.product_code_mode ?? 1),
      specCode: a,
      shipping_method: p,
      deliveryTime: o,
      shelfMethod: s,
      listing_method: i || (s === "立即上架" ? "online" : "warehouse"),
      freightTemplate: String(e.freight_template_id || e.freightTemplate || ""),
      freightTemplateName:
        e.freight_template_name || e.freightTemplateName || "",
      folderId: l,
      folderName: u,
      folderPath: c,
      image_space_id: l,
      image_space_full_name: c,
      tmallSkuSearchImgNaming: (() => {
        const t =
          e.tmallSkuSearchImgNaming ||
          e.tmall_sku_search_img_naming ||
          e.tmallSkuSearchNamingMode ||
          "";
        const n = String(t).toLowerCase().trim();
        if (n === "search" || n === "sku_search" || n === "sku_search_img") {
          return "search";
        } else if (n === "spec" || n === "sku_img" || n === "same_as_spec") {
          return "spec";
        } else if (n === "auto" || n === "automatic") {
          return "auto";
        } else if (
          e.tmallSkuSearchPreferSpecImg === true ||
          e.tmall_sku_search_prefer_spec_img === true ||
          e.sku_search_prefer_spec_img === true
        ) {
          return "spec";
        } else if (
          e.tmallSkuSearchPreferSpecImg === false ||
          e.tmall_sku_search_prefer_spec_img === false ||
          e.sku_search_prefer_spec_img === false
        ) {
          return "search";
        } else {
          return "auto";
        }
      })(),
      tmallSkuSearchPreferSpecImg:
        e.tmallSkuSearchPreferSpecImg === true ||
        e.tmall_sku_search_prefer_spec_img === true ||
        e.sku_search_prefer_spec_img === true,
      tmall_upload_sku_search_image:
        e.tmall_upload_sku_search_image === true ||
        e.tmall_upload_sku_search_image === "true" ||
        e.tmall_upload_sku_search_image === 1 ||
        e.tmall_upload_sku_search_image === "1",
    };
  }
  isTmallSkuSearchImageUploadEnabled(e = {}) {
    const t =
      e?.movingConfig?.tmall_upload_sku_search_image ??
      e?.tmall_upload_sku_search_image;
    return t === true || t === "true" || t === 1 || t === "1";
  }
  isDetailImageUploadEnabled(e = {}) {
    const t = e?.movingConfig?.detail_image_upload ?? e?.detail_image_upload;
    return t !== false && t !== "false" && t !== 0 && t !== "0";
  }
  convertToDetailData(e, t) {
    const n = this.normalizeTmallMoveConfig(t || {});
    this.enrichSkuListStockFromTmallGoods(e);
    const r = this.resolveTmallInventoryString(n, e);
    let i = 0;
    if (e?.price && e.price !== "") {
      i = parseFloat(e.price || 0);
    } else if (e.skuList && e.skuList.length > 0) {
      i = parseFloat(e.skuList[0].price || 0);
    }
    let s = {};
    if (e.parameters) {
      Object.assign(s, e.parameters);
    } else if (e.baseAttr) {
      Object.assign(s, e.baseAttr);
    }
    if (s.食品生产许可证编号 && !s.生产许可证编号) {
      s.生产许可证编号 = s.食品生产许可证编号;
    }
    if (s.发货地 && !s.省份) {
      s.省份 = s.发货地;
    }
    if (s.商品编号 && !s.货号) {
      s.货号 = s.商品编号;
    }
    if (s.商品编号 && !s.货号) {
      s.货号 = s.商品编号;
    }
    if (s.商品编号 && !s.型号) {
      s.型号 = s.商品编号;
    }
    if (s.是否可定制) {
      let e = "否";
      if (
        s.是否可定制.includes("是") ||
        s.是否可定制.includes("否") ||
        !s.是否可定制 !== "不可定制"
      ) {
        e = "是";
      }
      s.是否可定制 = e;
    }
    let a = [];
    if (e.description && e.description.text) {
      a.push(e.description.text);
    }
    let o = false;
    let l = "";
    let c = "";
    let u = [];
    e.mainMedia?.forEach((e) => {
      if (e.type === "video") {
        o = true;
        l = e.url;
        c = e.cover;
        u.push(e.url);
        u.push(e.cover);
      }
    });
    let d = {
      0: ["0"],
    };
    if (n.folderId !== "0") {
      d = {};
      d[n.folderId] = n.folderName || [];
    }
    const p = {
      title: e.title || "",
      productId: e.productId || "",
      goods_id: e.productId || "",
      goods_url: e.productUrl || "",
      platform: e.platform || "tmall",
      category: e.categoryName || "",
      shippingMethod:
        e?.shippingMethod ||
        e?.shipping_method ||
        n.shipping_method ||
        "seller",
      shipping_method:
        e?.shipping_method ||
        e?.shippingMethod ||
        n.shipping_method ||
        "seller",
      main_img: e.main_img || [],
      main_img_mobile: e.main_img_mobile || [],
      detail_img: e.detail_img || [],
      detail_text: a,
      sku_img: e.sku_img || {},
      sku_info:
        e.sku_info && typeof e.sku_info === "object"
          ? {
              ...e.sku_info,
            }
          : {},
      sku_extra_img: {},
      shopName: e.shopName || "",
      base_attr: s,
      mainImage_radio: String(n.mainImage_radio || 1),
      img_radio: this.toBool(n.md5Value),
      sku_sort: e.sku_sort || [],
      sku_price: e.sku_price || {},
      sku_subPrice: e.sku_subPrice || {},
      sku_radio: this.toBool(e.sku_radio),
      specList: e.specList || [],
      skuList: e.skuList || [],
      price: i,
      priceTypes: n.type || "1",
      num1: parseFloat(n.multiplier || 1),
      num2: parseFloat(n.addition || 0),
      digit: parseInt(n.priceType || 2),
      location: e.shipFrom || "",
      batchMoving: this.toBool(e.isBatch),
      isBatch: this.toBool(e.isBatch),
      batchTaskId: e.batchTaskId || "",
      productRowId: e.productRowId || 0,
      targetPlatform: e.targetPlatform || "tmall",
      releases_radio: n.shelfMethod === "立即上架" ? "0" : "1",
      uploadMethod: n.shelfMethod === "立即上架" ? "2" : "1",
      specifications_radio: n.specCode || "1",
      sku_key: e.sku_key || {},
      moveDetails: [],
      custom: [],
      productCode_radio: n.productCode || "1",
      freightTemplateId: n.freightTemplate || "",
      template: n.freightTemplateName || "",
      selectTime: n.deliveryTime || "2",
      inventory: r,
      deliveryTime: n.deliveryTime || "",
      folderId: n?.folderId || "0",
      folderName: n?.folderName || [],
      folderPath: n?.folderPath || "",
      imageStorage: n?.folderId || "",
      imageDirPath: d,
      video: u || [],
      videoUrl: o ? l : "",
      video_url: o ? l : "",
      video_radio: this.toBool(n.videoUpload),
      skuUpload: this.toBool(n.skuUpload),
      movingConfig: n,
    };
    return p;
  }
  getPublishUrl() {
    return "https://sell.publish.tmall.com/tmall/ai/category.htm";
  }
  toBool(e) {
    return e === true || e === "true";
  }
  changeImgMd5(e) {
    return new Promise((t) => {
      let n = new Image();
      n.src = URL.createObjectURL(new Blob([e]));
      n.onload = async () => {
        let e = n.naturalWidth;
        let r = n.naturalHeight;
        let i = document.createElement("canvas");
        let s = i.getContext("2d");
        i.width = e;
        i.height = r;
        s.drawImage(n, 0, 0, e, r);
        const a = await new Promise((e) => {
          i.toBlob(e, "image/jpeg", 0.9);
        });
        t(a);
      };
    });
  }
  changeImgSize(e, t = 800, n = 800) {
    return new Promise((r) => {
      let i = new Image();
      i.src = URL.createObjectURL(new Blob([e]));
      i.onload = async () => {
        let s = i.naturalWidth;
        let a = i.naturalHeight;
        if (s == t && a == n) {
          r(e);
        }
        let o = document.createElement("canvas");
        let l = o.getContext("2d");
        o.width = t;
        o.height = n;
        l.fillStyle = "white";
        l.fillRect(0, 0, l.canvas.width, l.canvas.height);
        let c = Math.min(o.width / s, o.width / a);
        let u = s * c;
        let d = a * c;
        let p = (o.width - u) / 2;
        let h = (o.width - d) / 2;
        l.drawImage(i, p, h, u, d);
        const f = await new Promise((e) => {
          o.toBlob(e, "image/jpeg", 0.9);
        });
        r(f);
      };
    });
  }
  cun() {
    let e = [];
    e = document.querySelector("div.common-wrap")
      ? [
          ...document.querySelectorAll(
            "#struct-saleProp div.common-wrap span.props-label",
          ),
        ].map((e) => e.childNodes[0].textContent.trim())
      : [
          ...document.querySelectorAll(
            "#struct-saleProp div.com-struct:not(.hidden, #struct-customOptionalSaleProp) span.sell-component-info-wrapper-label",
          ),
        ].map((e) => e.textContent);
    return e;
  }
  _isColorLikeSpecName(e = "") {
    return /(颜色|花色|图案|款式|色号|色彩|配色|主图)/.test(String(e).trim());
  }
  _inferImageSpecFromSpecList(e, t = []) {
    if (!e || !Array.isArray(e.specList) || e.specList.length === 0) {
      return "";
    }
    for (const n of e.specList) {
      const e = String(n?.name || "").trim();
      const r = Array.isArray(n?.values) && n.values.some((e) => e && e.image);
      if (!e || !r) {
        continue;
      }
      const i = t.find((t) => String(t).trim() === e);
      if (i) {
        return i;
      }
      const s = a.findSimilarStrIndex(t, e);
      if (s !== null && s !== undefined) {
        return t[s];
      }
    }
    for (const n of e.specList) {
      const e = String(n?.name || "").trim();
      if (!e || !this._isColorLikeSpecName(e)) {
        continue;
      }
      const r = t.find((t) => String(t).trim() === e);
      if (r) {
        return r;
      }
      const i = a.findSimilarStrIndex(t, e);
      if (i !== null && i !== undefined) {
        return t[i];
      }
    }
    return "";
  }
  _inferImageSpecFromSkuImg(e, t = []) {
    if (!e || !e.sku_img || Object.keys(e.sku_img).length === 0) {
      return "";
    }
    if (!Array.isArray(t) || t.length === 0) {
      return "";
    }
    const n = Object.keys(e.sku_img)
      .map((e) => String(e).trim())
      .filter(Boolean);
    if (n.length === 0) {
      return "";
    }
    let r = "";
    let i = 0;
    for (const s of t) {
      const t = a.findSimilarStrIndex(e.sku_sort || [], s);
      if (t === null || t === undefined || t < 0) {
        continue;
      }
      let o = 0;
      for (const r of Object.values(e.sku_key || {})) {
        const e = String(r?.[t] || "").trim();
        if (e) {
          if (n.includes(e) || n.some((t) => t.includes(e) || e.includes(t))) {
            o++;
          }
        }
      }
      if (o > i) {
        i = o;
        r = s;
      }
    }
    if (i > 0) {
      return r;
    } else {
      return "";
    }
  }
  _inferPictureSpecNameFromSpecList(e) {
    if (!e || !Array.isArray(e.specList) || e.specList.length === 0) {
      return null;
    }
    if (!e.sku_img || typeof e.sku_img !== "object") {
      return null;
    }
    const t = Object.keys(e.sku_img);
    if (t.length === 0) {
      return null;
    }
    for (const n of t) {
      const t = String(n).trim();
      if (t) {
        for (const n of e.specList) {
          if (!n) {
            continue;
          }
          const e = String(n.name || "").trim();
          if (!e) {
            continue;
          }
          const r = n.values;
          if (Array.isArray(r)) {
            for (const n of r) {
              if (!n) {
                continue;
              }
              const r = n.image;
              if (!r || String(r).trim() === "") {
                continue;
              }
              const i = String(n.name ?? n.value ?? "").trim();
              if (i === t) {
                return e;
              }
            }
          }
        }
      }
    }
    return null;
  }
  _isCarSeriesSpecName(e = "") {
    const t = String(e || "").trim();
    return t === "适用车系" || t === "适用车型";
  }
  _normalizeCarSeriesSkuFor50012134(e, t = []) {
    const n = Array.isArray(e?.sku_sort) ? e.sku_sort : [];
    const r = e?.sku_key || {};
    const i = Object.keys(r);
    if (!n.length || !i.length) {
      return;
    }
    const s = t.find((e) => this._isCarSeriesSpecName(e)) || "适用车系";
    const a =
      t.find((e) => String(e).trim() === "颜色分类") ||
      t.find((e) => !this._isCarSeriesSpecName(e)) ||
      "颜色分类";
    if (
      n.length >= 2 &&
      n.some((e) => this._isCarSeriesSpecName(e)) &&
      n.some((e) => String(e).trim() === "颜色分类")
    ) {
      return;
    }
    if (n.length !== 1) {
      return;
    }
    const o = {};
    for (const l of i) {
      const e = Array.isArray(r[l]) ? r[l] : [];
      const t = String(e[0] || "").trim();
      o[l] = ["全部车系", t];
    }
    e.sku_sort = [s, a];
    e.sku_key = o;
  }
  _clickOverlayOptionByTexts(e = []) {
    const t = e.map((e) => String(e || "").trim()).filter(Boolean);
    if (!t.length) {
      return "";
    }
    const n = Array.from(
      document.querySelectorAll(
        "div.next-overlay-wrapper.opened,div.next-overlay-wrapper.v2.opened",
      ),
    );
    if (!n.length) {
      return "";
    }
    const r = n.flatMap((e) =>
      Array.from(
        e.querySelectorAll(
          'label,li[role="option"],div.options-item,span.normal-content,div.info-content,[title]',
        ),
      ),
    );
    for (const i of t) {
      const e = r.find((e) => {
        const t = (e.textContent || "").trim();
        const n = String(e.getAttribute?.("title") || "").trim();
        return t === i || n === i;
      });
      if (e) {
        (e.closest?.('div.options-item,li[role="option"],label') || e).click();
        return i;
      }
    }
    for (const i of t) {
      const e = r.find((e) => {
        const t = (e.textContent || "").trim();
        const n = String(e.getAttribute?.("title") || "").trim();
        return t.includes(i) || n.includes(i);
      });
      if (e) {
        const t = e.closest?.('div.options-item,li[role="option"],label') || e;
        t.click();
        return (
          (t.textContent || "").trim() ||
          String(t.getAttribute?.("title") || "").trim() ||
          i
        );
      }
    }
    return "";
  }
  async _selectCarSeriesValue(e, t, n) {
    const r = e?.querySelectorAll(
      "li.sell-component-common-sale-props-option-item",
    )?.[t];
    if (!r) {
      return "";
    }
    const i = r.querySelectorAll("input")?.[0];
    if (!i) {
      return "";
    }
    const s = String(n || "").trim() || "全部车系";
    const o = s === "全部车系" ? "全部" : s;
    i.click();
    i.dispatchEvent(
      new Event("focus", {
        bubbles: true,
      }),
    );
    await a.sleep(150);
    await this.setReactInputValue(i, o);
    await a.sleep(450);
    let l = "";
    const c = s === "全部车系";
    if (c) {
      this._clickOverlayOptionByTexts(["全部通用", "全部"]);
      await a.sleep(250);
      l = this._clickOverlayOptionByTexts(["全部车系", "全部通用", "全部"]);
    } else {
      l = this._clickOverlayOptionByTexts([s]);
      if (!l) {
        this._clickOverlayOptionByTexts([o]);
        await a.sleep(200);
        l = this._clickOverlayOptionByTexts([s, o]);
      }
    }
    l ||= this._clickOverlayOptionByTexts(["全部车系"]);
    l ||= this._clickOverlayOptionByTexts(["全部通用", "全部", o]);
    if (!l) {
      const e = document.querySelector(
        'div.next-overlay-wrapper.opened li[role="option"],div.next-overlay-wrapper.v2.opened li[role="option"],div.next-overlay-wrapper.opened div.options-item,div.next-overlay-wrapper.v2.opened div.options-item,div.next-overlay-wrapper.opened label,div.next-overlay-wrapper.v2.opened label',
      );
      if (e) {
        l = (e.textContent || "").trim();
        e.click();
      }
    }
    await a.sleep(250);
    const u = String(r.textContent || "").trim();
    if (u.includes("全部车系")) {
      return "全部车系";
    } else {
      return l || "";
    }
  }
  _sizeMatch(e, t) {
    if (!e || !t) {
      return false;
    }
    const n = String(e).toUpperCase().trim();
    const r = String(t).toUpperCase().trim();
    return (
      n === r ||
      ((r.length !== 1 || !/^[A-Z]$/.test(r) || !(n.length > 1)) &&
        n.includes(r))
    );
  }
  async _selectDropdownOption(e, t, n = false, r = true) {
    if (!t) {
      return false;
    }
    try {
      if (r) {
        t.click();
        await a.sleep(300);
      }
      const i = await a.waitForElement(
        () =>
          document.querySelector(
            "div.next-select-popup-wrap, div.next-overlay-wrapper.opened",
          ),
        2,
        false,
      );
      if (!i) {
        return false;
      }
      const s = i.querySelectorAll("li, div.next-menu-item, div.options-item");
      let o = null;
      for (const t of s) {
        const r = t.textContent.trim();
        if (n ? r === e : r.includes(e)) {
          o = t;
          break;
        }
      }
      if (o) {
        o.click();
        await a.sleep(200);
        return true;
      } else {
        if (r) {
          t.click();
        }
        return false;
      }
    } catch (i) {
      return false;
    }
  }
  async autoScrollToBottom(e, t = 3, n = 0.1) {
    if (!e) {
      return;
    }
    const r = Date.now();
    while (e.scrollTop + e.clientHeight < e.scrollHeight) {
      if (Date.now() - r > t * 1000) {
        break;
      }
      e.scrollTo({
        top: e.scrollHeight,
        behavior: "smooth",
      });
      await a.sleep(n * 1000);
    }
  }
  _setToArray(e) {
    const t = {};
    for (const n in e) {
      if (e[n] instanceof Set) {
        t[n] = Array.from(e[n]);
      } else {
        t[n] = e[n];
      }
    }
    return t;
  }
  _cartesianProduct(e) {
    if (e.length === 0) {
      return [[]];
    }
    if (e.length === 1) {
      return e[0].map((e) => [e]);
    }
    const t = [];
    const n = (e, r) => {
      if (r.length === 0) {
        t.push(e);
        return;
      }
      const [i, ...s] = r;
      for (const t of i) {
        n([...e, t], s);
      }
    };
    n([], e);
    return t;
  }
  _arraysEqual(e, t) {
    if (!Array.isArray(e) || !Array.isArray(t)) {
      return false;
    }
    if (e.length !== t.length) {
      return false;
    }
    for (let n = 0; n < e.length; n++) {
      if (e[n] !== t[n]) {
        return false;
      }
    }
    return true;
  }
  getCatIdFromUrl() {
    const e = new URLSearchParams(window.location.search);
    const t = e.get("catId");
    return t;
  }
  async preprocessSpec(e) {
    const t = this.cun();
    (
      await a.waitForElement(
        () => document.querySelector("div.path-name,#text-catpath"),
        2,
        false,
      )
    )?.textContent.split(">>");
    let n = {};
    if (Array.isArray(t) && t.length > 0) {
      if (e.sku_sort.length > t.length) {
        const n = this._inferPictureSpecNameFromSpecList(e);
        e._skuDimensionReduced = true;
        const r = a.remapSkuData({
          originalTypes: e.sku_sort,
          skuKeyObj: e.sku_key,
          skuImgObj: e.sku_img,
          targetTypes: t,
          rule: "name",
          pictureSpecNameHint: n,
        });
        e.sku_key = r.skuKey;
        e.sku_sort = r.skuSort;
        e.sku_img = r.skuImg;
      }
      let r = "";
      const i = document.querySelectorAll(
        "div#struct-saleProp div.sell-component-sale-props,div#struct-saleProp div.com-struct",
      );
      t.forEach((e) => {
        for (let t = 0; t < i.length; t++) {
          const n = a.findElementByInnerText(
            "div.common-wrap,div.sell-component-info-wrapper-wrap",
            e,
            i[t],
            false,
          );
          if (n && n.querySelector("div.image-empty")) {
            r = e;
            break;
          }
          if (
            n &&
            n.querySelector("span.next-checkbox-label div.checkbox-color-block")
          ) {
            r = e;
            break;
          }
        }
      });
      const s = this.getCatIdFromUrl();
      if (s === "121420006" && !r) {
        r = "颜色";
      }
      if (!r) {
        const n = this._inferImageSpecFromSpecList(e, t);
        if (n) {
          r = n;
        }
      }
      if (!r) {
        const n = this._inferImageSpecFromSkuImg(e, t);
        if (n) {
          r = n;
        }
      }
      if (!r && t.length > 0) {
        const e = t.find((e) => this._isColorLikeSpecName(e));
        r = e || t[0];
      }
      for (let e = 0; e < t.length; e++) {
        n[t[e]] = new Set();
      }
      if (r && !n[r]) {
        n[r] = new Set();
      }
      const o = e.sku_key;
      const l = new Map();
      const c = t.filter((e) => !e.includes(r));
      c.forEach((e, t) => {
        l.set(t, e);
      });
      if (Object.keys(e.sku_img).length !== 0) {
        const t = Object.keys(e.sku_img)[0];
        let i = -1;
        for (const e of Object.keys(o)) {
          for (let n = 0; n < o[e].length; n++) {
            if (o[e][n] === t) {
              i = n;
              break;
            }
          }
          if (i !== -1) {
            break;
          }
        }
        if (e.sku_sort[i] === "净含量") {
          i = e.sku_sort.findIndex((e) => e === "净含量");
        }
        for (const e of Object.keys(o)) {
          if (r && n[r]) {
            n[r].add(o[e][i]);
          }
        }
      } else if (r && n[r]) {
        let t = a.findSimilarStrIndex(e.sku_sort, r);
        let i = new Map();
        const s =
          Array.isArray(e.main_img) && e.main_img.length > 0 ? e.main_img : [];
        let l = 0;
        for (const [e, a] of Object.entries(o)) {
          let e = "";
          e = t != null ? a[t] : a[0];
          n[r].add(e);
          if (!i.has(e)) {
            i.set(e, s.length > 0 ? s[l % s.length] : "");
            l++;
          }
        }
        i.forEach((t, n) => {
          e.sku_img[n] = t;
        });
      }
      for (const [t, u] of Object.entries(o)) {
        let t = -1;
        const i = u.filter((e, i) => {
          if (n[r]?.has(e) && t === -1) {
            t = i;
          }
          return t !== i;
        });
        const s = e.sku_sort.filter((e, n) => n !== t);
        const o = [];
        const c = [];
        for (let e = 0; e < s.length; e++) {
          let t = null;
          t = a.findSimilarStrIndex(Array.from(l.values()), s[e]);
          if (t !== null) {
            const r = l.get(t);
            if (o.includes(r)) {
              c.push(e);
              continue;
            }
            o.push(r);
            if (n[r]) {
              n[r].add(i[e]);
            }
          } else if (s[e] !== r) {
            c.push(e);
          } else if (r && n[r]) {
            n[r].add(i[e]);
          }
        }
        if (c.length > 0) {
          const s = c.map((e) => i[e]);
          if (t !== -1 && s.length > 0) {
            if (e._skuDimensionReduced);
            else {
              const i = (u[t] + "   " + s.join("    ")).trim();
              if (r && n[r]) {
                n[r].add(i);
                const t = Object.keys(e.sku_img).find((e) => i.includes(e));
                if (t) {
                  e.sku_img[i] = e.sku_img[t];
                }
              }
            }
          }
        }
      }
      Object.keys(n).forEach((e) => {
        const t = n[e];
        if (t instanceof Set && t.size === 0) {
          delete n[e];
        }
      });
      n = this._setToArray(n);
    }
    const r = new Map();
    for (const [i, s] of Object.entries(e.sku_key)) {
      r.set(i, JSON.stringify(s));
    }
    e.beforeSkuKey = r;
    if (!e.sku_img_all && t.length === 0) {
      if (Object.keys(n).length === 0) {
        for (let t = 0; t < e.sku_sort.length; t++) {
          n[e.sku_sort[t]] = new Set();
        }
        for (const t of Object.keys(e.sku_key)) {
          for (let r = 0; r < e.sku_key[t].length; r++) {
            n[e.sku_sort[r]].add(e.sku_key[t][r]);
          }
        }
      }
      const t = Object.values(n).map((e) => Array.from(e));
      const i = this._cartesianProduct(t);
      let s = new Map();
      i.forEach((t) => {
        let n = "";
        let i = t;
        for (const [e, s] of r) {
          let r = JSON.parse(s);
          if (t.length !== r.length) {
            i = t[0].split("  ");
          }
          if (this._arraysEqual(i, r)) {
            n = e;
            break;
          }
        }
        if (n !== "") {
          for (const r of Object.keys(e.sku_img)) {
            if (i.includes(r)) {
              s.set(n, e.sku_img[r]);
              break;
            }
          }
        }
      });
      e.sku_img_all = Object.fromEntries(s);
    }
    return n;
  }
  getFormSpecTypes() {
    let e = [];
    e = document.querySelector("div.common-wrap")
      ? [
          ...document.querySelectorAll(
            "#struct-saleProp div.common-wrap span.props-label",
          ),
        ].map((e) => e.childNodes[0].textContent.trim())
      : [
          ...document.querySelectorAll(
            "#struct-saleProp div.com-struct:not(.hidden, #struct-customOptionalSaleProp) span.sell-component-info-wrapper-label",
          ),
        ].map((e) => e.textContent.trim());
    return e;
  }
  findElementByText(e, t = "*", n = document) {
    const r = n.querySelectorAll(t);
    for (let i of r) {
      if (i.textContent.trim() === e) {
        return i;
      }
    }
    return null;
  }
  fillInput(e, t) {
    if (!e) {
      return;
    }
    e.value = t;
    const n = e._valueTracker;
    if (n) {
      n.setValue("");
    }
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
  async smartSelect(e, t, n = document) {
    const r = this.findElementByText(t, "label", n);
    if (r) {
      r.click();
      await a.sleep(100);
      return true;
    }
    const i = n.querySelectorAll("select");
    for (let o of i) {
      const e = [...o.options];
      const n = e.find((e) => e.textContent.trim() === t);
      if (n) {
        o.value = n.value;
        o.dispatchEvent(
          new Event("change", {
            bubbles: true,
          }),
        );
        await a.sleep(100);
        return true;
      }
    }
    const s = n.querySelectorAll('input[type="text"]');
    for (let a of s) {
      const n = a.closest("div").querySelector("label");
      if (n && n.textContent.includes(e)) {
        this.fillInput(a, t);
        return true;
      }
    }
    return false;
  }
  cartesianProduct(e) {
    if (e && e.length !== 0) {
      return e.reduce(
        (e, t) => {
          const n = [];
          e.forEach((e) => {
            t.forEach((t) => {
              n.push([...e, t]);
            });
          });
          return n;
        },
        [[]],
      );
    } else {
      return [[]];
    }
  }
  reduceSkuDimensions({
    originalTypes: e,
    skuKeyObj: t,
    skuImgObj: n,
    targetTypes: r,
    rule: i = "name",
  }) {
    if (e.length <= r.length) {
      return {
        skuKey: t,
        skuSort: e,
        skuImg: n,
      };
    } else if (i === "name") {
      return this._reduceByName({
        originalTypes: e,
        skuKeyObj: t,
        skuImgObj: n,
        targetTypes: r,
      });
    } else {
      return this._reduceByMinimumLength({
        originalTypes: e,
        skuKeyObj: t,
        skuImgObj: n,
        targetTypes: r,
      });
    }
  }
  _reduceByName({
    originalTypes: e,
    skuKeyObj: t,
    skuImgObj: n,
    targetTypes: r,
  }) {
    const i = [];
    const s = [];
    e.forEach((e, t) => {
      if (r.includes(e)) {
        i.push(t);
      } else {
        s.push(t);
      }
    });
    const a = this._mapSpecDimensions(e, r, i, s);
    const o = {};
    const l = {};
    Object.entries(t).forEach(([e, t]) => {
      const r = e.split(";");
      const i = a.map((e) =>
        e.type === "single"
          ? r[e.fromIndex]
          : e.fromIndices.map((e) => r[e]).join("-"),
      );
      const s = i.join(";");
      o[s] = t;
      i.forEach((e) => {
        if (n[e]) {
          l[e] = n[e];
        }
      });
    });
    return {
      skuKey: o,
      skuSort: r.slice(0, a.length),
      skuImg: l,
    };
  }
  _mapSpecDimensions(e, t, n, r) {
    const i = [];
    let s = 0;
    n.forEach((t) => {
      i.push({
        type: "single",
        fromIndex: t,
        toIndex: s++,
        specName: e[t],
      });
    });
    if (s < t.length && r.length > 0) {
      i.push({
        type: "merged",
        fromIndices: r,
        toIndex: s,
        specName: t[s],
      });
    }
    return i;
  }
  _reduceByMinimumLength({
    originalTypes: e,
    skuKeyObj: t,
    skuImgObj: n,
    targetTypes: r,
  }) {
    const i = e.map((e, n) => {
      const r = new Set();
      Object.keys(t).forEach((e) => {
        const t = e.split(";");
        r.add(t[n]);
      });
      return {
        index: n,
        type: e,
        count: r.size,
      };
    });
    i.sort((e, t) => e.count - t.count);
    const s = i.slice(0, r.length).map((e) => e.index);
    const a = i.slice(r.length).map((e) => e.index);
    const o = {};
    const l = {};
    const c = s.map((t) => e[t]);
    Object.entries(t).forEach(([e, t]) => {
      const r = e.split(";");
      const i = s.map((e) => r[e]);
      if (a.length > 0) {
        const e = a.map((e) => r[e]).join("-");
        i.push(e);
      }
      const c = i.join(";");
      o[c] = t;
      i.forEach((e) => {
        if (n[e]) {
          l[e] = n[e];
        }
      });
    });
    return {
      skuKey: o,
      skuSort: c,
      skuImg: l,
    };
  }
  hun(e, t) {
    function n(e) {
      const t = {};
      const n = ["天青蓝", "深空灰", "黑色", "白色", "银色", "前黑后灰"].find(
        (t) => e.includes(t),
      );
      if (n) {
        t.color = n;
      }
      const r = ["标准版", "5G版", "舒视版", "Pro版", "青春版"].find((t) =>
        e.includes(t),
      );
      if (r) {
        t.version = r;
      }
      const i = e.match(/(\d+)(?:GB|G)?\+(\d+)(?:GB|G)/i);
      if (i) {
        t.memory = `${i[1]}+${i[2]}G`;
      }
      const s = ["WIFI", "5G", "4G"].find(
        (t) => e.includes(t) || e.includes(t.toLowerCase()),
      );
      if (s) {
        t.network = s;
      }
      const a = ["含笔", "手写笔", "带壳", "套装"].find((t) => e.includes(t));
      if (a) {
        t.attachment = a;
      }
      return t;
    }
    function r(e, t) {
      var n;
      var r;
      const i = new Set([...Object.keys(e), ...Object.keys(t)]);
      for (const s of i) {
        const i = ((n = e[s]) == null ? undefined : n.toLowerCase()) || "";
        const a = ((r = t[s]) == null ? undefined : r.toLowerCase()) || "";
        if (
          (i && a && i !== a) ||
          (i == "" && a !== "") ||
          (i !== "" && a == "")
        ) {
          return false;
        }
      }
      return true;
    }
    const i = n(e);
    for (let s = 0; s < t.length; s++) {
      const a = n(t[s]);
      if (r(a, i)) {
        return [t[s], e, s];
      }
    }
    return null;
  }
  async _analyzeAndMatchSpecs(e, t, n, r, i) {
    const s = this._getTmallPageSpecs();
    if (n === "50012134") {
      this._normalizeCarSeriesSkuFor50012134(e, s);
    }
    let o = {};
    let l = false;
    const c = new Set();
    try {
      if (
        ["50024116", "150704", "50012587", "50050367"].includes(n) &&
        (e.goods_url?.includes("taobao.com") ||
          e.goods_url?.includes("tmall.com")) &&
        t.join("-") === e.category
      ) {
        const t = e.sku_sort || [];
        if (t.length === s.length) {
          let n = true;
          for (let e = 0; e < t.length; e++) {
            if (t[e] !== s[e]) {
              n = false;
              break;
            }
          }
          if (n) {
            for (const e of t) {
              o[e] = new Set();
            }
            for (const [n, r] of Object.entries(e.sku_key)) {
              if (Array.isArray(r)) {
                for (let e = 0; e < r.length && e < t.length; e++) {
                  const n = t[e];
                  const i = r[e];
                  if (o[n] && i) {
                    o[n].add(i);
                  }
                }
              }
            }
            await this._createBeforeSkuKey(e);
            return o;
          }
        }
      }
      if (Array.isArray(s) && (s.length === 1 || s.length === 0)) {
        if (e.sku_sort.length === 1 && e.sku_sort[0] === "商品规格") {
          return null;
        }
        if (e.sku_sort.length === 0) {
          if (s.length === 0) {
            e.sku_sort.push("商品规格");
          }
          return null;
        }
      }
      if (n === "50019720") {
        return null;
      }
      if (n === "1101" && document.querySelector("div#struct-sku")) {
        throw "自定义";
      }
      if (
        t.indexOf("婴童纸品") !== -1 &&
        !e.platform.includes("tmall") &&
        !e.platform.includes("taobao")
      ) {
        return null;
      }
      if (e.platform === "ali1688" && n === "50000561") {
        const t = e.sku_sort.map((e) =>
          e === "内框尺寸" ? "颜色分类" : e === "外框尺寸" ? "尺寸" : e,
        );
        e.sku_sort = t;
      }
      let u = "";
      let d = "";
      let p = false;
      let h = false;
      const f = document.querySelectorAll(
        "div#struct-saleProp div.sell-component-sale-props,div#struct-saleProp div.com-struct,div.next-overlay-wrapper.opened div.sell-component-sale-props",
      );
      for (let e = 0; e < s.length; e++) {
        const t = s[e];
        for (let e = 0; e < f.length; e++) {
          const n = a.findElementByText(
            "div.common-wrap,div.sell-component-info-wrapper-wrap span",
            t,
            f[e],
            false,
          );
          if (n) {
            const e = n.querySelector("div.header span");
            if (e && e.className.includes("required")) {
              if (
                n.querySelector("div.prop-item.selected") ||
                n.querySelector("input") ||
                n.querySelector("div.image-empty")
              ) {
                u = u !== "" && p ? u : t;
                p = true;
                if (
                  n.querySelector("label.pic") &&
                  n.querySelector("div.image-empty")
                ) {
                  h = true;
                  d = t;
                } else {
                  l = true;
                }
              }
              break;
            }
            if (n.querySelector("div.image-empty")) {
              d = d === "颜色分类" ? d : t;
              if (l) {
                h = true;
              } else {
                u = t;
                l = true;
              }
              break;
            }
            if (t === "颜色分类") {
              d = t;
              if (l) {
                h = true;
              }
            }
          }
        }
        if (p && h) {
          break;
        }
      }
      if ((d === "" && u !== "") || e.sku_sort.length === 1) {
        d = u;
      }
      if (d !== "" && u === "") {
        u = d;
      }
      if (n === "121420006") {
        u = u || "颜色";
      }
      for (const e of s) {
        o[e] = new Set();
      }
      const m = e.sku_key;
      let g = null;
      if (u) {
        g = a.findSimilarStrIndex(e.sku_sort, u);
        if (g === null && e.sku_sort.length === 1) {
          g = 99;
        }
      }
      if (g !== null && u !== "颜色分类") {
        if (d === "" && u === "" && g === 99) {
          for (const t of s) {
            const n = a.findSimilarStrIndex(e.sku_sort, t);
            if (n !== null) {
              u = t;
              g = n;
              break;
            }
          }
          if (!u) {
            u = s[0];
            g = 0;
          }
          d = u;
        }
        if (e.sku_key_list && e.sku_key_list.length > 0) {
          for (const t of e.sku_key_list) {
            o[u].add(m[t][g]);
          }
        } else {
          for (const e of Object.keys(m)) {
            o[u].add(m[e][g]);
          }
        }
        if (Object.keys(e.sku_img || {}).length > 0 && d && o[d]) {
          for (const t of Object.keys(e.sku_img)) {
            if (t) {
              o[d].add(t);
            }
          }
        }
      } else if (Object.keys(e.sku_img).length !== 0) {
        const t = Object.keys(e.sku_img)[0];
        let n = -1;
        for (const e of Object.keys(m)) {
          for (let r = 0; r < m[e].length; r++) {
            if (m[e][r] === t) {
              n = r;
              break;
            }
          }
          if (n !== -1) {
            break;
          }
        }
        if (e.sku_sort[n] === "净含量") {
          n = e.sku_sort.findIndex((e) => e === "净含量");
        }
        if (n !== -1) {
          const t = a.findSimilarStrIndex(s, e.sku_sort[n]);
          if (t !== null) {
            d = s[t];
          }
        } else {
          n = 0;
        }
        if (d === "") {
          d = s[0];
        }
        if (u === "") {
          u = d;
        }
        if (e.sku_key_list && e.sku_key_list.length > 0) {
          for (const r of e.sku_key_list) {
            o[d].add(m[r][n]);
          }
        } else {
          for (const e of Object.keys(m)) {
            o[d].add(m[e][n]);
          }
        }
      } else {
        u = u || s[0];
        const t = {};
        let n = a.findSimilarStrIndex(e.sku_sort, u);
        let r = a.findSimilarStrIndex(e.sku_sort, d);
        const i = new Map();
        const l =
          Array.isArray(e.main_img) && e.main_img.length > 0 ? e.main_img : [];
        let c = 0;
        for (const [s, a] of Object.entries(m)) {
          let t = "";
          t =
            n !== null
              ? a[n]
              : r !== null && r === 0 && e.sku_sort.length > 1
                ? a[1]
                : a[0];
          o[u].add(t);
          d = u;
          if (!i.has(t)) {
            i.set(t, l.length > 0 ? l[c % l.length] : "");
            c++;
          }
        }
        i.forEach((e, n) => {
          t[n] = e;
        });
        e.sku_img_new = t;
      }
      const y = new Map();
      s.filter((e) => e !== d).forEach((e, t) => {
        y.set(t, e);
      });
      e.main_key = u;
      e.upload_image = d;
      let _ = 0;
      const w = new Map();
      const b = new Set();
      const v = {};
      for (const [n, r] of Object.entries(m)) {
        let n = -1;
        const i = r.filter((e, t) => {
          if (o[d]?.has(e) && n === -1) {
            n = t;
          }
          return n !== t;
        });
        const s = e.sku_sort.filter((e, t) => t !== n);
        const l = [];
        const c = [];
        const u = [];
        for (let e = 0; e < s.length; e++) {
          let n = a.findSimilarStrIndex(Array.from(y.values()), s[e]);
          if (n !== null) {
            const r = Array.from(y.values())[n];
            if (l.includes(r)) {
              c.push(e);
              continue;
            }
            if (
              t[0] === "五金/工具" &&
              (r.includes("额定") || r.includes("焊接"))
            ) {
              const t = r.replace("额定", "").replace("焊接", "");
              if (!s[e].includes(t)) {
                u.push(e);
                c.push(e);
                continue;
              }
            }
            l.push(r);
            o[r].add(i[e]);
          } else if (s[e] !== d) {
            c.push(e);
          } else {
            o[d].add(i[e]);
          }
        }
        if (c.length > 0) {
          Array.from(o[d]);
          const t = [];
          for (const e of c) {
            if (s[e].includes("颜色")) {
              t.push(i[e]);
            } else if (_ === 0) {
              const n = Object.keys(o).find((e) => o[e].size === 0);
              if (n && !u.includes(e)) {
                w.set(e, n);
                o[n].add(i[e]);
              } else {
                t.push(i[e]);
              }
            } else {
              const n = w.get(e);
              if (n && !u.includes(e)) {
                o[n].add(i[e]);
              } else {
                t.push(i[e]);
              }
            }
          }
          if (n !== -1 && t.length > 0) {
            const i = (r[n] + "   " + t.join("    ")).trim();
            const s = Object.keys(e.sku_img).find((e) => i.includes(e));
            if (s) {
              v[i] = e.sku_img[s];
            }
            b.add(i);
          }
        }
        _++;
      }
      if (b.size > 0) {
        o[d] = b;
        c.add(d);
      }
      Object.keys(o).forEach((e) => {
        const t = o[e];
        if (t instanceof Set && t.size === 0) {
          delete o[e];
        }
      });
      o = this._sortSpecValues(o);
      if (
        (e.goods_url?.includes("tmall.com") ||
          e.goods_url?.includes("taobao.com")) &&
        t.join("-") === e.category
      ) {
        await this._createBeforeSkuKey(e);
        return o;
      }
      await this._validateSpecMatching(o, s, f, e, u, d, n, r, i, l, c);
    } catch (u) {
      if (u === "等待元素超时") {
        throw u;
      }
      if (u !== "自定义") {
        throw u;
      }
    }
    if (n === "50016014" && Object.keys(o).length === 1) {
      if (o["颜色或款式（可自定义）"]?.size > 0) {
        o.大小描述 = new Set().add("均码");
      }
      if (o["颜色或款式（可自定义）"]?.size === 0) {
        o["颜色或款式（可自定义）"] = new Set().add("自定义");
        o.大小描述 = new Set().add("均码");
      }
    }
    await this._createBeforeSkuKey(e);
    if (l) {
      return null;
    } else {
      return o;
    }
  }
  _getTmallPageSpecs() {
    let e = [];
    e = document.querySelector("div.common-wrap")
      ? Array.from(
          document.querySelectorAll(
            "#struct-saleProp div.common-wrap span.props-label",
          ),
        ).map((e) => e.childNodes[0].textContent.trim())
      : Array.from(
          document.querySelectorAll(
            "#struct-saleProp div.com-struct:not(.hidden, #struct-customOptionalSaleProp) span.sell-component-info-wrapper-label",
          ),
        ).map((e) => e.textContent);
    return e;
  }
  async _createBeforeSkuKey(e) {
    const t = new Map();
    for (const [n, r] of Object.entries(e.sku_key)) {
      t.set(n, JSON.stringify(r));
    }
    e.beforeSkuKey = t;
  }
  _sortSpecValues(e) {
    const t = {};
    for (const [n, r] of Object.entries(e)) {
      if (r instanceof Set) {
        t[n] = new Set(Array.from(r).sort());
      } else {
        t[n] = r;
      }
    }
    return t;
  }
  async _fillSpecValues(e, t, n, r, i, s, o, l) {
    const c = n.skuSpec;
    if (c) {
      for (const [u, d] of Object.entries(c)) {
        if (u === "undefined") {
          continue;
        }
        let i = a.findElementByText(
          "div.com-struct span, div.common-wrap span",
          new RegExp(
            `${u.replace(/[()[\]{}*+?.\\^$|]/g, "\\$&")}(?:\\(\\d+\\))?(?=排序|添加图片|[^\\u4e00-\\u9fa5a-zA-Z0-9()]|$)`,
          ),
          e,
        );
        i ||= a.findElementByText(
          "div.com-struct span, div.common-wrap span",
          new RegExp(
            `${u.replace(/[()[\]{}*+?.\\^$|]/g, "\\$&")}(?:\\(\\d+\\))?(?=排序|添加图片|[^\\u4e00-\\u9fa5a-zA-Z0-9]|$)`,
          ),
          document.getElementById("struct-saleProp"),
        );
        if (!i) {
          continue;
        }
        const l = i.closest("div.com-struct,div.common-wrap");
        if (t === "normal") {
          const t = e.querySelectorAll("div.com-struct, div.common-wrap");
          const n = Array.from(t).findIndex((e) => e === l);
          s.push({
            key: u,
            position: n,
            element: l,
          });
        }
        if (n.upload_image === u) {
          await this.openSkuImgSwitch(l);
        }
        l.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
        let c = 0;
        for (const e of d) {
          if (!this._isTmallDecorativeOrNonPurchasableSpecValue(e)) {
            this.progressPopup.showCenterDialog(
              "天猫搬家",
              `填充规格：${u}(${c + 1}/${d.size})`,
              true,
            );
            if (c !== 0) {
              const e = l.querySelector(
                "button.add, button.size-option-add-btn",
              );
              if (e) {
                e.click();
                await a.sleep(200);
              }
            }
            await this._fillSpecValueByType(l, u, e, c, n, r);
            if (n.sku_img && n.sku_img[e]) {
              await this._uploadSpecImage(l, c, n.sku_img[e], o);
            }
            await a.sleep(200);
            c++;
          }
        }
        if (t === "normal") {
          const e = a.findElementByText("span", u, l, false);
          if (e) {
            e.click();
          }
        }
      }
    }
  }
  async _fillSpecValueByType(e, t, n, r, i, s) {
    if (this._isCarSeriesSpecName(t)) {
      const t = this.getCatIdFromUrl();
      if (t === "50012134") {
        let t = await this._selectCarSeriesValue(e, r, n);
        t ||= await this._selectCarSeriesValue(e, r, "全部车系");
      } else {
        const t = e
          .querySelectorAll("li.sell-component-common-sale-props-option-item")
          [r]?.querySelectorAll("input")[2];
        if (t) {
          await this.setReactInputValue(t, n);
        }
      }
      return;
    }
    if (e.querySelector("li.sell-size-option-item")) {
      const t =
        /(\d+\/\d+[A-Z])|([0-9]*[SMLX]+)|(\d+(?:\.\d+)?码)|(内长\d+(?:\.\d+)?cm)|(\d+(?:\.\d+)?)+(?:mm|cm|m)|(均码)/;
      const i = n.match(t);
      const s = i ? i[0] : null;
      if (s) {
        const t = e
          .querySelectorAll("li.sell-size-option-item")
          [r]?.querySelector("input");
        if (t) {
          if (r === 0) {
            t.closest(".sell-size-sale-props-standard-size-input")?.click();
            await a.sleep(200);
            const e = await a.waitElement(
              () => document.querySelector("div.next-overlay-wrapper.opened"),
              2,
              false,
            );
            if (e) {
              for (const r of e.querySelectorAll(
                "ul.size-group-panel li span",
              )) {
                r.click();
                const t = Array.from(
                  e.querySelectorAll(
                    "div.size-content-list span.next-checkbox-label",
                  ),
                ).some((e) => e.textContent === s);
                if (t) {
                  break;
                }
              }
              const t = a.findElementByText("button", "确定", e, false);
              if (t) {
                t.click();
                await a.sleep(200);
              }
              const n = a.findElementByText(
                "button",
                "确定",
                document.querySelector(
                  "div.next-overlay-wrapper.opened:not(.v2)",
                ),
                false,
              );
              if (n) {
                n.click();
              }
            }
          }
          await this.setReactInputValue(t, s);
        }
      }
      return;
    }
    if (e.querySelector("span.next-select-single.next-no-search")) {
      const t = await a.waitElement(() =>
        e.querySelectorAll("span.next-select-single"),
      );
      if (t) {
        await this.singleSelectAdvanced(n, t.item(r), false);
      }
      return;
    }
    if (e.querySelector("span.next-select-single")) {
      const t = await a.waitElement(() =>
        e.querySelectorAll("span.next-select-single"),
      );
      if (t) {
        await this.singleSelectAdvanced(n, t.item(r), false);
      }
      return;
    }
    const o = e.querySelectorAll(
      "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
    );
    const l = o.item(r);
    if (l) {
      await this.setReactInputValue(l, n);
    }
  }
  async _uploadSpecImage(e, t, n, r) {
    const i = n == null ? "" : String(n).trim();
    if (i && i !== "undefined" && !/^undefined$/i.test(i)) {
      try {
        const i = e.querySelectorAll("div.sell-component-image-v2");
        if (!i[t]) {
          return;
        }
        const s = i[t].querySelector("div.image-empty");
        if (!s) {
          return;
        }
        s.click();
        await a.sleep(200);
        const o = a.findElementByText(
          "上传图片",
          "span.next-menu-item-text div",
        );
        if (o) {
          o.click();
          await a.sleep(200);
          const e = await fetch(n);
          await e.arrayBuffer();
          const t = a.hashString(n);
          await this.selectAndFillImages(`${r}_spec_img_${t}`, 1, null, {
            step: "规格图",
            total: 1,
            already: 0,
          });
        }
      } catch (s) {}
    }
  }
  async _fillCustomSpecs(e, t, n, r) {
    const i = a.findElementByText("label", "自定义", e, false);
    if (i) {
      i.click();
      await a.sleep(500);
    }
    const s = e.querySelector(".right-part .sell-color-item-container");
    if (!s) {
      throw new Error("未找到自定义规格容器");
    }
    let o = 0;
    const l = {};
    let c = e.querySelector(
      ".right-part .sale-props-value span.props-label",
    )?.textContent;
    if (c) {
      c = c.match(/^[^(]+/)[0];
      l[c] = new Set();
    }
    const u = 300000;
    let d = Date.now();
    let p = o;
    let h = null;
    const f = setInterval(() => {
      if (o !== p) {
        p = o;
        d = Date.now();
      } else if (Date.now() - d >= u) {
        h = new Error(
          `自定义规格填写超时：index在5分钟内无变化，当前index=${o}`,
        );
      }
    }, 1000);
    const m = () => {
      if (h) {
        throw h;
      }
    };
    try {
      for (const [n, r] of t.beforeSkuKey) {
        m();
        this.progressPopup.showCenterDialog(
          "天猫搬家",
          `正在填写自定义规格(${o + 1}/${t.beforeSkuKey.size})`,
          true,
        );
        if (o !== 0) {
          const e = s.querySelector("button.add, button.size-option-add-btn");
          if (e) {
            e.click();
            await a.sleep(10);
            m();
          }
        }
        const n = s.querySelectorAll(
          "div.color-sub-items input, span.color-sub-items input, div.sell-size-sale-props-standard-size-input input",
        );
        const i = JSON.parse(r).join("   ");
        await this.setReactInputValue(n.item(o), i);
        m();
        if (c) {
          l[c].add(i);
        }
        const u = e?.clientHeight;
        const h = e.querySelector("div.right-part")?.clientHeight;
        if (h > u) {
          e.querySelector("div").scrollTo({
            top: e.querySelector("div.right-part")?.scrollHeight,
            behavior: "smooth",
          });
          await a.sleep(10);
          m();
        }
        o++;
        p = o;
        d = Date.now();
      }
      if (t.sku_img && Object.keys(t.sku_img).length > 0) {
        const e = s.querySelector("div.sell-color-option-image-empty");
        if (e) {
          e.click();
          await a.sleep(100);
          const r = document.querySelector(
            "div.next-overlay-wrapper.opened div[role='dialog'] div.next-dialog-body div.sku-list-section ul",
          );
          if (r) {
            const e = r.querySelectorAll("li");
            let i = [];
            let s = [];
            let o = -1;
            let l = 0;
            let c = 1;
            const u = {
              goods_id: n,
            };
            for (let r = 0; r < e.length; r++) {
              let d = e[r].textContent?.trim().replace(/\u200B/g, "");
              let p = t.sku_img[d];
              if (p) {
                const e = a.hashString(d);
                if (o === -1) {
                  o = r;
                }
                i.push(e);
                s.push(r);
              } else if (o !== -1) {
                e[o].scrollIntoView({
                  behavior: "auto",
                  block: "center",
                });
                e[o].click();
                await a.sleep(800);
                const t = i.slice();
                const r = s.slice();
                let d = {};
                try {
                  d = await this.selectAndFillImages(
                    `${n}_sku_img_${t.join(",")}`,
                    t.length,
                    null,
                    {
                      step: "sku图",
                      total: e.length,
                      already: l,
                    },
                  );
                } catch (g) {
                  d = {
                    batchError: true,
                  };
                }
                if (!d || typeof d !== "object") {
                  d = {};
                }
                await this._tmRetryMissingSkuBatchSelections(u, t, r, e, d, {
                  mode: "selectAndFill",
                  progressInfo: {
                    step: "sku图",
                    total: e.length,
                    already: l,
                  },
                });
                m();
                l += t.length;
                i = [];
                s = [];
                o = -1;
                c++;
                await a.sleep(500);
              }
            }
            if (o !== -1 && i.length > 0) {
              e[o].scrollIntoView({
                behavior: "auto",
                block: "center",
              });
              e[o].click();
              await a.sleep(800);
              const t = i.slice();
              const r = s.slice();
              let c = {};
              try {
                c = await this.selectAndFillImages(
                  `${n}_sku_img_${t.join(",")}`,
                  t.length,
                  null,
                  {
                    step: "sku图",
                    total: e.length,
                    already: l,
                  },
                );
              } catch (g) {
                c = {
                  batchError: true,
                };
              }
              if (!c || typeof c !== "object") {
                c = {};
              }
              await this._tmRetryMissingSkuBatchSelections(u, t, r, e, c, {
                mode: "selectAndFill",
                progressInfo: {
                  step: "sku图",
                  total: e.length,
                  already: l,
                },
              });
              m();
              l += t.length;
            }
            await a.sleep(100);
            const d = a.findElementByText(
              "button",
              "确定",
              document.querySelector(
                "div.next-overlay-wrapper.opened div[role='dialog'][class*='batch-fill-sku-image-dialog']",
              ),
            );
            if (d) {
              d.click();
            }
          }
        }
      }
    } catch (y) {
      r.push("sku填写超时");
      throw y;
    } finally {
      clearInterval(f);
    }
    t.skuSpec = l;
  }
  async openSkuImgSwitch(e) {
    const t = a.findElementByInnerText(
      "label.next-checkbox-wrapper.pic:not(.checked)",
      "添加图片",
      e,
      false,
    );
    if (t) {
      let e = t.querySelector("input");
      if (e) {
        e.click();
      } else {
        t.click();
      }
    }
    const n = a.findElementByInnerText(
      "label.next-checkbox-wrapper.pic:not(.checked)",
      "包含规格图",
      e,
      false,
    );
    if (n) {
      let e = n.querySelector("input");
      if (e) {
        e.click();
      } else {
        n.click();
      }
    }
  }
  async _tmallSkuFillCascaderSaleProp(e, t, n, r = "") {
    const i = (e) =>
      (e || "").toLowerCase().replace(/[\s\/\-_.,()（）【】]/g, "");
    const s = (e) => (e || "").toLowerCase().trim().replace(/\s+/g, " ");
    const o =
      e.querySelector("span.sell-cascader-select-sale-props-item input") ||
      e.querySelector("span.sell-cascader-select-sale-props-item");
    if (!o) {
      return;
    }
    o.click();
    await a.sleep(500);
    let l = null;
    for (let _ = 0; _ < 10; _++) {
      l = document.querySelector(".sell-cascader-select-sale-props-item-popup");
      if (l) {
        break;
      }
      await a.sleep(500);
    }
    if (!l) {
      return;
    }
    const c = l.querySelector(".next-cascader-menu-wrapper:first-child");
    if (!c) {
      await this._tmallCloseCascaderPopup(l);
      return;
    }
    const u = Array.from(c.querySelectorAll("li.next-cascader-menu-item"));
    const d = (n && n.base_attr) || {};
    const p = [];
    const h = [];
    for (const a of u) {
      const e = a.querySelector("span[title]");
      if (!e) {
        h.push(a);
        continue;
      }
      const t = e.getAttribute("title") || "";
      const n = i(t);
      let r = false;
      for (const s of Object.values(d)) {
        const e = i(String(s));
        if (e && (n.includes(e) || e.includes(n))) {
          r = true;
          break;
        }
      }
      if (r) {
        p.push(a);
      } else {
        h.push(a);
      }
    }
    p.length;
    const f = new Map();
    for (const a of t) {
      f.set(s(a), a);
    }
    const m = new Set();
    const g = [...p, ...h];
    for (const _ of g) {
      if (m.size >= f.size) {
        break;
      }
      _.querySelector("span[title]")?.getAttribute("title");
      _.dispatchEvent(
        new MouseEvent("mouseenter", {
          bubbles: true,
        }),
      );
      _.click();
      await a.sleep(400);
      const e = l.querySelector(".next-cascader-menu-wrapper:last-child");
      if (!e) {
        continue;
      }
      const t = Array.from(e.querySelectorAll("li.next-cascader-menu-item"));
      if (!t.length) {
        continue;
      }
      let n = 0;
      for (const r of t) {
        if (m.size >= f.size) {
          break;
        }
        const e = r.querySelector("span.next-menu-item-text span[title]");
        if (!e) {
          continue;
        }
        const t = e.getAttribute("title") || "";
        const i = s(t);
        if (!f.has(i)) {
          continue;
        }
        if (m.has(i)) {
          continue;
        }
        const o = r.getAttribute("aria-checked") === "true";
        if (!o) {
          const e = r.querySelector("label.next-checkbox-wrapper input") || r;
          e.click();
          await a.sleep(300);
        }
        m.add(i);
        n++;
      }
    }
    await this._tmallCloseCascaderPopup(l);
    await a.sleep(300);
    const y = [];
    for (const [a, _] of f.entries()) {
      if (!m.has(a)) {
        y.push(_);
      }
    }
    y.length;
  }
  async _tmallCloseCascaderPopup(e) {
    document.body.dispatchEvent(
      new MouseEvent("mousedown", {
        bubbles: true,
        cancelable: true,
      }),
    );
    document.body.dispatchEvent(
      new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      }),
    );
    await a.sleep(300);
    if (e && document.contains(e)) {
      document.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Escape",
          keyCode: 27,
          bubbles: true,
        }),
      );
      await a.sleep(200);
    }
  }
  static getDevInstance() {
    window.__KMDS_TMALL_DEV_PUBLISHER__ ||= new y();
    return window.__KMDS_TMALL_DEV_PUBLISHER__;
  }
  async devEnsureProgressUi() {
    const e = y.getDevInstance();
    if (!e.progressPopup) {
      await e.initPopup();
      try {
        e.progressPopup.hideCenterDialog();
      } catch (t) {}
    }
    e.progressPopup.clearSteps();
    e.progressPopup.show(false);
    return e;
  }
  async devPrepareDetailDataLikeFillForm(e) {
    await y.loadDefaultForm();
    const t = e && typeof e === "object" ? JSON.parse(JSON.stringify(e)) : {};
    if (t.custom == null) {
      t.custom = [];
    }
    const n = t.productId ? t.productId : Date.now();
    const { mergedConfig: r, moveConfigMeta: i } =
      await this.resolveMoveConfigForPlatform("tmall", {
        productData: t,
      });
    const s = this.normalizeTmallMoveConfig(r || {});
    const a = Array.isArray(t.mainMedia) ? t.mainMedia : [];
    const o = a
      .filter((e) => e.type === "image")
      .map((e) => e.url)
      .filter(Boolean);
    const l = a
      .filter((e) => e.type === "mobile_image")
      .map((e) => e.url)
      .filter(Boolean);
    const c = a.some((e) => e && e.type === "video");
    const u = parseInt(s.main_image_source_mode || 3, 10);
    const d = this._buildTmallSquareMainUrlsFromMainMediaTimeline(a, 5);
    if (u === 1) {
      t.main_img = o.slice(0, 5);
    } else {
      const e = c && o.length >= 3;
      t.main_img = e
        ? d.length > 0
          ? d
          : o.slice(0, 5)
        : l.length > 0
          ? l.slice(0, 5)
          : o.length > 0
            ? o.slice(0, 5)
            : d;
    }
    const p = l.slice(0, 5);
    t.main_img_mobile = this._normalizeMainImgMobileUrls(p, t.main_img, 5);
    t.detail_img =
      s.detail_image_upload === false ? [] : t.description?.images || [];
    if (s.shipping_method) {
      t.shippingMethod = s.shipping_method;
    }
    t.sku_radio = t.sku_sort && t.sku_sort.length > 1;
    t.pic_id = n;
    t.goods_id = t.productId;
    return this.convertToDetailData(t, s);
  }
  async devResolveDetailData(e, t = "auto") {
    if (!e || typeof e !== "object") {
      throw new Error("JSON 不是对象");
    }
    if (t === "caiji") {
      return this.devPrepareDetailDataLikeFillForm(e);
    }
    const n =
      t === "detail" ||
      (t === "auto" &&
        e.movingConfig != null &&
        (e.goods_id || e.productId) &&
        Array.isArray(e.main_img));
    if (n) {
      const t = JSON.parse(JSON.stringify(e));
      t.custom ||= [];
      if (!t.goods_id && t.productId) {
        t.goods_id = t.productId;
      }
      await y.loadDefaultForm();
      return t;
    }
    return this.devPrepareDetailDataLikeFillForm(e);
  }
  async devRunFillStep(e, t) {
    const n = await this.devEnsureProgressUi();
    const r = JSON.parse(JSON.stringify(t));
    const i = {
      handleImgUrl: () => n.handleImgUrl(r),
      uploadAllImages: () => n.uploadAllImages(r),
      fillBasicInformation: () => n.fillBasicInformation(r),
      fillFoodSecurity: () => n.fillFoodSecurity(r),
      fillDescription: () => n.fillDescription(r),
      fillSalesInformation: () => n.fillSalesInformation(r),
      fillSalesSpecification: () =>
        n.fillSalesInformation(r, {
          skipSetPrices: true,
        }),
      fillSkuImagesInSkuTable: () => n._fillSkuImagesInSkuTable(r),
      fillSkuSearchImagesBatch: () => n._fillSkuSearchImagesBatchLikeSpec(r),
      uploadSkuSearchImagesOnly: () => n._uploadSkuSearchImagesOnly(r),
      openSkuSearchBatchDialog: () => n._openSkuSearchBatchDialogOnly(),
      fillSkuPicturesAfterPrice: () => n._fillSkuPicturesAfterPriceInventory(r),
      fillPriceAndInventoryOnly: async () => {
        await n._fillSkuData(r);
        await n._fillPriceAndInventory(r);
        await n.setPrices(r);
      },
      testSkuAssistantInput: async () => {
        await n._fillSkuData(r);
        const e = await n._injectTmallSkuAssistantPriceStockContext(r);
        if (!e) {
          throw new Error(
            "未找到「SKU助手」输入框或未生成有效指令（请确认页面有「请输入指令」，且 JSON 含 skuList）",
          );
        }
      },
      startFill: () => n.startFill(r),
    };
    const s = i[e];
    if (!s) {
      throw new Error("未知步骤: " + e);
    }
    await s();
    return {
      step: e,
      goods_id: r.goods_id || r.productId,
    };
  }
}
(0, r.A)(y, "_cachedDefaultForm", null);
(0, r.A)(y, "_loadingPromise", null);
(0, r.A)(y, "LOCALSTORAGE_KEYS", {
  DETAILDATA: "kdds_tmall_detailData",
  DETAILDATA_LEGACY: "kdd_tmall_detailData",
  FISSION_END: "kdds_tmall_fission_end",
  CLOSE_LOAD: "kdds_tmall_close_load",
  MOVE_DETAILS: "kdds_tmall_move_details",
  DEBUG_DETAILS: "kdds_tmall_debug_details",
  PROGRESS_DIALOG_STATE: "kdds_tmall_progress_dialog_state",
  CLOSE_LOAD_IMG: "kdds_tmall_close_load_img",
  DEV_PANEL_JSON: "kdds_tmall_move_dev_panel_json",
});
(0, r.A)(y, "SKU_SPEC_MAP", {
  jingdong: {
    餐饮具: {
      skuMap: {
        颜色: ["颜色分类"],
      },
    },
  },
  jd: {
    餐饮具: {
      skuMap: {
        颜色: ["颜色分类"],
      },
    },
  },
  taobao: {},
  tmall: {
    餐饮具: {
      "保鲜容器/保鲜器皿": {
        "保冷/保温箱": {},
        保温袋: {},
        保鲜盖: {},
        保鲜盒: {},
      },
      "杯子/水杯/水壶": {
        "保冷/保温杯": {},
        保温壶: {},
        杯垫: {},
        杯套: {},
        "杯子套装/情侣对杯": {},
        "便携/折叠水杯": {},
        玻璃杯: {},
        "定制/广告杯": {},
        "防漏杯/密封杯": {},
        防漏杯盖: {},
        隔热杯: {},
        护理杯: {},
        搅拌杯: {},
        冷水壶: {},
        马克杯: {},
        马克杯盖: {},
        "奶杯/牛奶杯": {},
        柠檬杯: {},
        热水瓶: {},
        水具套装: {},
        水素杯: {},
        随手杯: {},
        太空杯: {},
        吸管: {},
        吸管杯: {},
        摇摇杯: {},
        "运动壶/旅行壶": {},
        智能水杯: {},
        焖烧杯: {},
      },
      餐具: {
        "便携/折叠餐具": {},
        玻璃餐具套装: {},
        餐垫: {},
        餐具瓷器套装: {},
        餐具礼盒: {},
        "餐具笼/架": {},
        餐用托盘: {},
        "叉/勺/筷套装": {},
        碟: {},
        定制餐具: {
          瓷器套装: {},
          家用瓷器: {},
        },
        "饭盒/保温桶/保温提锅": {},
        "防烫/防滑保护垫": {},
        "果盆/果盘/果篮": {},
        韩国厨美餐具: {},
        酒店餐具: {},
        筷子: {},
        筷子盒: {},
        筷子架: {},
        扭曲勺: {},
        盘: {},
        泡面碗: {},
        配套瓷器: {
          "调羹/饭勺": {},
          江中杯: {},
          牙签筒: {},
        },
        盆: {},
        "瓶/罐": {},
        "水果叉/水果签": {},
        碗: {},
        西餐餐叉: {},
        西餐餐具套装: {},
        西餐刀具: {},
        西餐勺: {},
        "洗菜盆/沥水篮/漏水筛": {},
        蟹八件: {},
        "助食筷子/勺子套装": {},
      },
      茶具: {
        茶包袋: {},
        茶杯: {},
        茶饼盒: {},
        茶匙: {},
        茶宠摆件: {},
        "茶道/零配": {},
        "茶道/香炉": {},
        茶海: {},
        茶壶: {},
        茶夹: {},
        茶巾: {},
        茶具架: {},
        茶具礼盒: {},
        "茶具配饰/提溜/壶绳": {},
        茶滤: {},
        茶盘: {},
        "茶台废水/渣桶": {},
        茶托: {},
        茶叶罐: {},
        冲茶器: {},
        盖碗: {},
        功夫茶具: {},
        公道杯: {},
        花草茶具: {},
        建盏: {},
        旅行茶具: {},
        飘逸杯: {},
        闻香杯: {},
        整套茶具: {},
        煮茶炉: {},
        煮茶炭: {},
        焖茶壶: {},
      },
      "酒壶/酒杯/酒具": {
        冰夹: {},
        冰桶: {},
        不锈钢冰块: {},
        调酒器: {},
        分酒器: {},
        挤柠檬器: {},
        家用酒壶: {},
        "酒杯（新）": {
          白酒杯: {},
          鸡尾酒杯: {},
          啤酒杯: {},
          "葡萄酒/红酒杯": {},
          清酒杯: {},
          "甜酒/香槟杯": {},
          "洋酒/威士忌杯": {},
          "异形/个性酒杯": {},
        },
        酒盒: {},
        酒架: {},
        酒具礼盒: {},
        酒具套件: {},
        "酒瓶/酒桶/酒坛": {},
        酒签: {},
        酒塞: {},
        开罐器: {},
        开瓶器: {},
        漏斗: {},
        滤冰器: {},
        滤酒器: {},
        柠檬锤: {},
        温酒器: {},
        橡木酒具: {},
        醒酒器: {},
      },
      咖啡器具: {
        打奶器: {},
        "法压壶/滤压壶": {},
        咖啡杯: {},
        咖啡壶: {},
        "咖啡机/便携咖啡机": {},
        咖啡滤纸: {},
        咖啡勺: {},
        咖啡套具: {},
        "拉花缸/拉花杯/打奶缸": {},
        磨豆机: {},
        摩卡壶: {},
        奶罐: {},
        配套器具: {},
        手冲壶: {},
        糖缸: {},
        "智能秤/计时秤/咖啡电子秤": {},
      },
      其它: {},
      一次性餐桌用品: {
        保鲜袋: {},
        保鲜膜: {},
        保鲜膜套: {},
        缠绕膜: {},
        "打包袋/盒": {},
        防漏纸: {},
        "封口膜/封口贴": {},
        "汉堡纸/三明治纸/饭团包装纸": {},
        鸡蛋托: {},
        "可降解餐具/环保餐具": {},
        筷子套: {},
        面包袋: {},
        "食物吸油纸/膜": {},
        塑杯: {},
        一次性杯托: {},
        一次性餐垫: {},
        一次性餐盒: {},
        一次性餐桌用品套装: {},
        一次性茶具: {},
        一次性锅具: {},
        "一次性过滤袋/调料袋": {},
        一次性搅拌棒: {},
        一次性酒杯: {},
        一次性筷子: {},
        "一次性勺子/叉子": {},
        一次性手套: {},
        一次性袖套: {},
        "一次性砧板垫/一次性案板餐垫": {},
        一次性桌布: {},
        纸杯: {},
      },
    },
    其他: {
      阿里健康服务: {
        周期服务卡: {
          慢病周期服务卡: {},
        },
      },
      阿里健康卡: {
        虚拟卡: {
          全店卡: {},
        },
      },
      "补差价/邮费": {},
      测试专用勿发商品: {},
      搭配商品: {},
      有价优惠券: {},
      赠品: {},
    },
  },
  pinduoduo: {
    床上用品: {
      "布艺蛋糕/蛋糕毛巾": {
        skuMap: {
          颜色: ["颜色分类"],
          花型: ["颜色分类"],
          型号: ["颜色分类"],
          类别: ["颜色分类"],
          品类: ["颜色分类"],
          款式: ["颜色分类"],
          材质: ["颜色分类"],
          属性: ["颜色分类"],
          容量: ["颜色分类"],
          尺寸: ["颜色分类"],
          尺码: ["颜色分类"],
          适用年龄: ["颜色分类"],
        },
      },
      床品套件: {
        skuMap: {
          颜色: ["颜色分类", "适用床尺寸"],
          花型: ["颜色分类", "适用床尺寸"],
          型号: ["适用床尺寸", "颜色分类"],
          类别: ["适用床尺寸", "颜色分类"],
          品类: ["适用床尺寸", "颜色分类"],
          款式: ["适用床尺寸", "颜色分类"],
          材质: ["适用床尺寸", "颜色分类"],
          属性: ["适用床尺寸", "颜色分类"],
          容量: ["适用床尺寸"],
          尺寸: ["适用床尺寸"],
          尺码: ["适用床尺寸"],
          适用年龄: ["适用床尺寸"],
        },
      },
      被套: {
        skuMap: {
          颜色: ["颜色分类", "尺寸"],
          花型: ["颜色分类", "尺寸"],
          型号: ["尺寸", "颜色分类"],
          类别: ["尺寸", "颜色分类"],
          品类: ["尺寸", "颜色分类"],
          款式: ["尺寸", "颜色分类"],
          材质: ["尺寸", "颜色分类"],
          属性: ["尺寸", "颜色分类"],
          容量: ["尺寸"],
          尺寸: ["尺寸"],
          尺码: ["尺寸"],
          适用年龄: ["尺寸"],
        },
      },
      被子: {
        skuMap: {
          颜色: ["颜色分类", "尺寸"],
          花型: ["颜色分类", "尺寸"],
          型号: ["尺寸", "颜色分类"],
          类别: ["尺寸", "颜色分类"],
          品类: ["尺寸", "颜色分类"],
          款式: ["尺寸", "颜色分类"],
          材质: ["尺寸", "颜色分类"],
          属性: ["尺寸", "颜色分类"],
          容量: ["尺寸"],
          尺寸: ["尺寸"],
          尺码: ["尺寸"],
          适用年龄: ["尺寸"],
        },
      },
    },
    居家布艺: {
      skuMap: {
        颜色: ["颜色分类", "规格"],
        花型: ["颜色分类", "规格"],
        型号: ["规格", "颜色分类"],
        类别: ["规格", "颜色分类"],
        品类: ["颜色分类", "规格"],
        款式: ["颜色分类", "规格"],
        材质: ["颜色分类", "规格"],
        属性: ["颜色分类", "规格"],
        容量: ["规格", "颜色分类"],
        尺寸: ["规格", "颜色分类"],
        尺码: ["规格", "颜色分类"],
        适用年龄: ["颜色分类", "规格"],
      },
    },
    餐饮具: {
      skuMap: {
        颜色: ["颜色分类"],
      },
    },
  },
  pdd: {
    床上用品: {
      "布艺蛋糕/蛋糕毛巾": {
        skuMap: {
          颜色: ["颜色分类"],
          花型: ["颜色分类"],
          型号: ["颜色分类"],
          类别: ["颜色分类"],
          品类: ["颜色分类"],
          款式: ["颜色分类"],
          材质: ["颜色分类"],
          属性: ["颜色分类"],
          容量: ["颜色分类"],
          尺寸: ["颜色分类"],
          尺码: ["颜色分类"],
          适用年龄: ["颜色分类"],
        },
      },
      床品套件: {
        skuMap: {
          颜色: ["颜色分类", "适用床尺寸"],
          花型: ["颜色分类", "适用床尺寸"],
          型号: ["适用床尺寸", "颜色分类"],
          类别: ["适用床尺寸", "颜色分类"],
          品类: ["适用床尺寸", "颜色分类"],
          款式: ["适用床尺寸", "颜色分类"],
          材质: ["适用床尺寸", "颜色分类"],
          属性: ["适用床尺寸", "颜色分类"],
          容量: ["适用床尺寸"],
          尺寸: ["适用床尺寸"],
          尺码: ["适用床尺寸"],
          适用年龄: ["适用床尺寸"],
        },
      },
      被套: {
        skuMap: {
          颜色: ["颜色分类", "尺寸"],
          花型: ["颜色分类", "尺寸"],
          型号: ["尺寸", "颜色分类"],
          类别: ["尺寸", "颜色分类"],
          品类: ["尺寸", "颜色分类"],
          款式: ["尺寸", "颜色分类"],
          材质: ["尺寸", "颜色分类"],
          属性: ["尺寸", "颜色分类"],
          容量: ["尺寸"],
          尺寸: ["尺寸"],
          尺码: ["尺寸"],
          适用年龄: ["尺寸"],
        },
      },
      被子: {
        skuMap: {
          颜色: ["颜色分类", "尺寸"],
          花型: ["颜色分类", "尺寸"],
          型号: ["尺寸", "颜色分类"],
          类别: ["尺寸", "颜色分类"],
          品类: ["尺寸", "颜色分类"],
          款式: ["尺寸", "颜色分类"],
          材质: ["尺寸", "颜色分类"],
          属性: ["尺寸", "颜色分类"],
          容量: ["尺寸"],
          尺寸: ["尺寸"],
          尺码: ["尺寸"],
          适用年龄: ["尺寸"],
        },
      },
    },
    居家布艺: {
      skuMap: {
        颜色: ["颜色分类", "规格"],
        花型: ["颜色分类", "规格"],
        型号: ["规格", "颜色分类"],
        类别: ["规格", "颜色分类"],
        品类: ["颜色分类", "规格"],
        款式: ["颜色分类", "规格"],
        材质: ["颜色分类", "规格"],
        属性: ["颜色分类", "规格"],
        容量: ["规格", "颜色分类"],
        尺寸: ["规格", "颜色分类"],
        尺码: ["规格", "颜色分类"],
        适用年龄: ["颜色分类", "规格"],
      },
    },
    餐饮具: {
      skuMap: {
        颜色: ["颜色分类"],
      },
    },
  },
  1688: {
    床上用品: {
      床品套件: {
        skuMap: {
          尺寸规格: ["适用床尺寸"],
          花型: ["颜色分类"],
        },
      },
      被套: {
        skuMap: {
          尺寸规格: ["尺寸"],
          花型: ["颜色分类"],
        },
      },
      被子: {
        skuMap: {
          尺寸规格: ["尺寸", "颜色分类"],
          颜色: ["颜色分类", "尺寸"],
          花型: ["颜色分类", "尺寸"],
          颜色分类: ["颜色分类", "尺寸"],
        },
      },
      "布艺蛋糕/蛋糕毛巾": {
        skuMap: {
          颜色: ["颜色分类"],
          "规格（长*宽cm）": ["颜色分类"],
        },
      },
    },
    餐饮具: {
      skuMap: {
        颜色: ["颜色分类"],
      },
    },
  },
});
var _ = y;

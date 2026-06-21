require.d(exports, {
  Rw: function () {
    return h;
  },
  Du: function () {
    return f;
  },
  detectCurrentShopPlatform: function () {
    return d;
  },
  EI: function () {
    return p;
  },
});
require("./4114.js");
var r = require("./491.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
var i = require("./2224.js");
class s {
  constructor(e = "tmall") {
    this.platform = e;
    this.platformName = e === "taobao" ? "淘宝" : "天猫";
    this.sellerDomains =
      e === "taobao"
        ? ["myseller.taobao.com"]
        : ["myseller.taobao.com", "myseller.tmall.com"];
  }
  async getProductList(e = {}) {
    const { keyword: t = "", page: n = 1, pageSize: r = 20 } = e;
    try {
      return await this._fetchByApi({
        keyword: t,
        page: n,
        pageSize: r,
      });
    } catch (i) {
      return this._fetchByDom({
        keyword: t,
        page: n,
        pageSize: r,
      });
    }
  }
  async _fetchByApi({ keyword: e, page: t, pageSize: n }) {
    return new Promise((r, s) => {
      const a = setTimeout(() => s(new Error("请求超时")), 15000);
      const o = e
        ? {
            queryTitle: e,
          }
        : {};
      const l = this.platform === "taobao";
      (0, i.ML)({
        api: l
          ? "mtop.taobao.sell.pc.manage.async"
          : "mtop.tmall.sell.pc.manage.async",
        v: "1.0",
        data: {
          url: l ? "/taobao/manager/table.htm" : "/tmall/manager/table.htm",
          jsonBody: JSON.stringify({
            tab: l ? "all" : "on_sale",
            pagination: {
              current: t,
              pageSize: n,
            },
            filtertab: "",
            filter: o,
            table: {},
          }),
        },
        callback: (e) => {
          clearTimeout(a);
          if (e && e.state && e.data) {
            try {
              r(this._normalizeApiResult(e.data));
            } catch (t) {
              s(new Error("解析商品列表失败: " + t.message));
            }
          } else {
            s(new Error(e?.msg || "API返回异常"));
          }
        },
      });
    });
  }
  _normalizeApiResult(e) {
    const t = typeof e.result === "string" ? JSON.parse(e.result) : e.result;
    const n = t?.data?.table?.dataSource || [];
    const r = t?.data?.pagination || {};
    const i = Number(r.total || n.length);
    const s = n
      .map((e) => {
        const t = e.itemDesc || {};
        const n = t.desc || [];
        const r = n.find((e) => e.uiType === "link") || n[0] || {};
        const i = r.text || "";
        const s = e.managerPrice?.currentPrice || "";
        const a = s.replace(/[^\d.]/g, "");
        const o = this._fixImageUrl(t.img || "");
        const l = Number(e.soldQuantity_m || 0);
        const c = e.upShelfDate_m?.value || "";
        const u = String(e.itemId || "");
        const d =
          this.platform === "taobao"
            ? "https://item.taobao.com/item.htm"
            : "https://detail.tmall.com/item.htm";
        const p = t.imgLink?.href || (u ? `${d}?id=${u}` : "");
        return {
          productId: u,
          title: i,
          image: o,
          price: a,
          salesCount: l,
          createTime: c,
          url: p,
        };
      })
      .filter((e) => e.productId);
    return {
      list: s,
      total: i,
    };
  }
  _fetchByDom({ keyword: e }) {
    try {
      const t = Array.from(
        document.querySelectorAll(
          ".item-list-row, [data-spm-click], .sku-container tr[data-num-iid], .product-row",
        ),
      );
      const n = t
        .map((e) => {
          const t =
            e.getAttribute("data-num-iid") ||
            e.getAttribute("data-item-id") ||
            e.getAttribute("data-spm-click")?.match(/\d{8,}/)?.[0] ||
            "";
          const n = e.querySelector("img");
          const r = e.querySelector(
            '.title, .item-title, .product-name, [class*="title"]',
          );
          const i = e.querySelector('.price, [class*="price"]');
          const s = e.querySelector('.sold, .sale-count, [class*="sold"]');
          return {
            productId: t,
            title: r?.textContent?.trim() || "",
            image: this._fixImageUrl(
              n?.src || n?.getAttribute("data-src") || "",
            ),
            price: i?.textContent?.trim()?.replace(/[^\d.]/g, "") || "",
            salesCount:
              parseInt(s?.textContent?.replace(/[^\d]/g, "") || "0") || 0,
            createTime: "",
            url: t
              ? `${this.platform === "taobao" ? "https://item.taobao.com/item.htm" : "https://detail.tmall.com/item.htm"}?id=${t}`
              : "",
          };
        })
        .filter((e) => e.productId);
      const r = e ? n.filter((t) => t.title.includes(e)) : n;
      return {
        list: r,
        total: r.length,
      };
    } catch (t) {
      return {
        list: [],
        total: 0,
      };
    }
  }
  async collectDetailById(e) {
    return new Promise((t, n) => {
      const r = setTimeout(() => n(new Error("采集超时")), 30000);
      const s =
        this.platform === "taobao"
          ? `https://item.upload.taobao.com/sell/v2/publish.htm?itemId=${e}&fromAIPublish=true`
          : `https://sell.publish.tmall.com/tmall/publish.htm?id=${e}`;
      (0, i.V1)({
        requestUrl: s,
        fun: (i) => {
          clearTimeout(r);
          try {
            const r = i && i.result != null ? String(i.result) : "";
            if (!r) {
              n(new Error("获取编辑页面失败：无内容"));
              return;
            }
            const a = "window.Json = {";
            const o = r.indexOf(a);
            if (o < 0) {
              n(new Error("编辑页面未找到商品数据（window.Json 不存在）"));
              return;
            }
            const l = this._extractJsonByBraces(r, o + a.length - 1);
            if (!l) {
              n(new Error("商品数据提取失败：括号不匹配"));
              return;
            }
            let c;
            try {
              c = JSON.parse(l);
            } catch (s) {
              n(new Error("商品数据JSON解析失败: " + s.message));
              return;
            }
            const u = this._parseEditPageData(c, e);
            if (u.categoryName) {
              t(u);
            } else {
              this._fetchCategoryName(u.categoryId)
                .then((e) => {
                  u.categoryName = e;
                  t(u);
                })
                .catch(() => {
                  t(u);
                });
            }
          } catch (s) {
            n(new Error("解析编辑页面失败: " + s.message));
          }
        },
      });
    });
  }
  _extractJsonByBraces(e, t) {
    let n = 0;
    let r = false;
    let i = false;
    for (let s = t; s < e.length; s++) {
      const a = e[s];
      if (i) {
        i = false;
      } else if (r) {
        if (a === "\\") {
          i = true;
        } else if (a === '"') {
          r = false;
        }
      } else if (a !== '"') {
        if (a === "{") {
          n++;
        } else if (a === "}" && (n--, n === 0)) {
          return e.substring(t, s + 1);
        }
      } else {
        r = true;
      }
    }
    return null;
  }
  _parseEditPageData(e, t) {
    const n = e?.models?.formValues || {};
    const r = e?.components || {};
    let i = {};
    try {
      i =
        r?.fakeCredit?.props?.icmp?.global?.value ||
        r?.fakeCredit?.props?.icmp?.global ||
        {};
    } catch (D) {}
    let s = "";
    let a = "";
    try {
      const e =
        r?.category?.props?.value?.categorySelect ||
        n?.category?.categorySelect ||
        null;
      if (e) {
        const t = e.path;
        const n = e.idpath;
        if (Array.isArray(t) && t.length > 0) {
          s = t.join(">");
        }
        if (Array.isArray(n) && n.length > 0) {
          a = String(n[n.length - 1] || "");
        }
      }
    } catch (D) {}
    if (!s) {
      try {
        const e = String(i.catId || "");
        const t = r?.category?.props?.subItems || [];
        e: for (const n of t) {
          for (const t of n?.dataSource || []) {
            if (
              Array.isArray(t.idpath) &&
              t.idpath.length > 0 &&
              String(t.idpath[t.idpath.length - 1]) === e &&
              Array.isArray(t.path) &&
              t.path.length > 0
            ) {
              s = t.path.join(">");
              a = e;
              break e;
            }
          }
        }
      } catch (D) {}
    }
    const o = {};
    (r?.sku?.props?.dataSource || []).forEach((e) => {
      if (e.name && e.label) {
        o[e.name] = e.label;
      }
    });
    const l = (n.title?.title || [])[0] || "";
    const c = (n.shopping_title?.title || [])[0] || "";
    let u = [];
    (n.mainImagesGroup?.images || []).forEach((e) => {
      if (e.url) {
        u.push({
          type: "mobile_image",
          url: this._fixImageUrl(e.url),
        });
      }
    });
    (n.threeToFourImages || []).forEach((e) => {
      if (e.url) {
        u.push({
          type: "image",
          url: this._fixImageUrl(e.url),
        });
      }
    });
    (Array.isArray(n.auctionVideos) ? n.auctionVideos : []).forEach((e) => {
      const t = e.videoInfo || {};
      if (t.videoUrl) {
        u.push({
          type: "video",
          url: t.videoUrl,
          cover: this._fixImageUrl(t.mainPicUrl || ""),
          duration: t.duration || 0,
        });
      }
    });
    const d = parseFloat(n.price || 0) || 0;
    const p = n.saleProp || {};
    const h = Array.isArray(n.sku) ? n.sku : [];
    const f = (e) => {
      if (
        !e ||
        e.skuStock === undefined ||
        e.skuStock === null ||
        e.skuStock === ""
      ) {
        return 0;
      }
      const t = parseInt(String(e.skuStock), 10);
      if (Number.isNaN(t) || t < 0) {
        return 0;
      } else {
        return t;
      }
    };
    const m = {};
    const g = {};
    const y = {};
    const _ = {};
    const w = {};
    h.forEach((e) => {
      const t = e.props || [];
      const n = t.map((e) => `${e.id}:${Math.abs(e.value)}`).join(";");
      const r = f(e);
      m[n] = t.map((e) => e.text);
      g[n] = {
        price: e.skuPrice || "",
      };
      y[n] = {
        price: e.skuPrice || "",
      };
      _[n] = {
        stock: String(r),
        skuId: String(e.skuId ?? ""),
      };
    });
    const b = Object.keys(p)[0];
    const v = {};
    if (b) {
      const e = Array.isArray(p[b]) ? p[b] : [];
      e.forEach((e) => {
        const t = e.img ? this._fixImageUrl(e.img) : "";
        if (e.text) {
          v[e.text] = t;
        }
        if (t) {
          w[e.text] = t;
        }
      });
    }
    const k = Object.keys(p).map((e) => o[e] || r?.[e]?.props?.label || e);
    const S = Object.keys(p).map((e) => ({
      name: o[e] || r?.[e]?.props?.label || e,
      values: (Array.isArray(p[e]) ? p[e] : []).map((e) => ({
        name: e.text,
        value: e.text,
        image: this._fixImageUrl(e.img || ""),
      })),
    }));
    const x = h
      .map((e) => {
        let t = {
          nf: {},
          fillAttrList: [],
        };
        try {
          t = this._buildSkuExtended(e, r);
        } catch (D) {
          t = {
            nf: {},
            fillAttrList: [],
          };
        }
        const n = e.props || [];
        const i = n.map((e) => `${e.id}:${Math.abs(e.value)}`).join(";");
        const s = f(e);
        const a = {};
        n.forEach((e) => {
          const t = o[e.name] || r?.[e.name]?.props?.label || e.name;
          a[t] = e.text;
        });
        const l = e.skuPicture || [];
        const c = n.length ? n[0].text : "";
        const u = (c && v[c]) || "";
        return {
          skuId: String(e.skuId || ""),
          keyPath: i,
          skuName: n.map((e) => e.text).join(" + ") || "默认规格",
          price: e.skuPrice || "",
          afterPrice: e.skuPrice || "",
          stock: s,
          specMapping: a,
          selected: false,
          image: l.length ? this._fixImageUrl(l[0]) : u,
          extended: t,
        };
      })
      .filter((e) => e.skuId);
    const C = h.map((e) => parseFloat(e.skuPrice || 0)).filter((e) => e > 0);
    const E = C.length ? String(Math.min(...C)) : String(d || "");
    const I = {};
    const T = [
      {
        fvKey: "keyProp",
        compKey: "keyProp",
      },
      {
        fvKey: "bindProp",
        compKey: "bindProp",
      },
      {
        fvKey: "itemProp",
        compKey: "itemProp",
      },
      {
        fvKey: "catProp",
        compKey: "catProp",
      },
    ];
    T.forEach(({ fvKey: e, compKey: t }) => {
      const i = n[e];
      if (!i || typeof i !== "object") {
        return;
      }
      const s = r?.[t]?.props?.dataSource || [];
      const a = {};
      s.forEach((e) => {
        if (e.name && e.label) {
          a[e.name] = e.label;
        }
      });
      Object.entries(i).forEach(([e, t]) => {
        const n = a[e] || e;
        let r = "";
        if (t == null || typeof t !== "object" || Array.isArray(t)) {
          if (typeof t === "string" || typeof t === "number") {
            const n = s.find((t) => t.name === e);
            const i = (n?.value || []).find((e) => String(e.vid) === String(t));
            r = i && i.name != null ? String(i.name).trim() : "";
            if (!r && typeof t === "string" && t.trim() !== "") {
              r = t.trim();
            }
          }
        } else if (t.text != null && String(t.text).trim() !== "") {
          r = String(t.text).trim();
        }
        if (r) {
          I[n] = r;
        }
      });
    });
    Object.keys(p).forEach((e) => {
      const t = o[e] || r?.[e]?.props?.label || e;
      const n = (Array.isArray(p[e]) ? p[e] : [])
        .map((e) => e.text)
        .filter(Boolean)
        .join(" ");
      if (n) {
        I[t] = n;
      }
    });
    let A = [];
    (n.modularDesc || []).forEach((e) => {
      const t = e.content || "";
      const n = /<img[^>]+src=["']([^"']+)["']/g;
      let r;
      while ((r = n.exec(t)) !== null) {
        const e = this._fixImageUrl(r[1].replace(/^https?:\s+\/\//, "//"));
        if (e) {
          A.push(e);
        }
      }
    });
    if (A.length === 0) {
      try {
        let e = n?.descRepublicOfSell?.descPageCommitParam?.detailParam || {};
        if (typeof e === "string") {
          try {
            e = JSON.parse(e);
          } catch (D) {
            e = {};
          }
        }
        if (e && e.params && e.params.length > 0) {
          if (typeof e.params === "string") {
            try {
              e.params = JSON.parse(e.params);
            } catch (D) {}
          }
          if (Array.isArray(e.params) && e.params.length > 0) {
            e.params.forEach((e) => {
              try {
                if (e && e.imageUrls && e.imageUrls.length > 0) {
                  e.imageUrls.forEach((e) => {
                    if (e) {
                      A.push(this._fixImageUrl(e));
                    }
                  });
                }
              } catch (D) {}
            });
          }
        }
      } catch (D) {}
    }
    if (A.length === 0) {
      try {
        let e = n?.desc || "";
        let t = "text/html";
        if (!e) {
          e = n?.descForShenbiMobile?.descContainer?.detail || "";
          t = "text/xml";
        }
        if (e) {
          const n = new DOMParser();
          const r = n.parseFromString(e, t);
          const i = r.querySelectorAll("img");
          const s = Array.from(i).map((e) => e.getAttribute("src"));
          s.forEach((e) => {
            if (e) {
              A.push(this._fixImageUrl(e));
            }
          });
        }
      } catch (D) {}
    }
    if (A.length === 0) {
      try {
        const e = n?.wirelessDesc || [];
        e.forEach((e) => {
          try {
            if (e && e.value && e.type === "image") {
              A.push(this._fixImageUrl(e.value));
            }
          } catch (D) {}
        });
      } catch (D) {}
    }
    let P = {
      fields: [],
    };
    try {
      P = this._buildPlatformSpecificFields(n, r);
    } catch (D) {
      P = {
        fields: [],
      };
    }
    return {
      _editPage: true,
      productId: String(t),
      title: l,
      shortDesc: c,
      price: d,
      originalPrice: E,
      mainMedia: u,
      sku_key: m,
      sku_price: g,
      sku_subPrice: y,
      sku_stock: _,
      sku_img: w,
      sku_sort: k,
      skuList: x,
      specList: S,
      description: {
        text: "",
        html: "",
        images: A,
        videos: [],
      },
      parameters: I,
      categoryId: String(i.catId || a || ""),
      categoryName: s,
      outerId: n.outerId || "",
      quantity: parseInt(n.quantity || 0),
      shopId: String(i.sellerId || i.shopId || ""),
      shopName: "",
      weight: "",
      dimensions: "",
      purchaseNotes: {
        shippingInfo: "",
        returnPolicy: "",
        warranty: "",
        notes: [],
        servicePromise: [],
      },
      platformSpecific: P,
      collectTime: new Date().toISOString(),
      collectStatus: "completed",
      collectQuality: 0,
    };
  }
  _fetchCategoryName(e) {
    if (e) {
      return new Promise((t) => {
        (0, r.apiPostJson)("/plugin/api/tools/category", [e], (n) => {
          try {
            if ((n.state || n.code === 0) && n.data && n.data.length > 0) {
              const r = n.data[0][e];
              let i = (r && (r.cate_name_qp || r.cate_name)) || "";
              t(i.replace(/\s/g, "").trim());
            } else {
              t("");
            }
          } catch (r) {
            t("");
          }
        });
      });
    } else {
      return Promise.resolve("");
    }
  }
  _safeCloneSkuForNf(e) {
    try {
      if (e == null || typeof e !== "object") {
        return {};
      } else {
        return JSON.parse(JSON.stringify(e));
      }
    } catch (t) {
      try {
        return {
          ...e,
        };
      } catch (n) {
        return {};
      }
    }
  }
  _getOrderedFillAttrKeys(e) {
    try {
      const t = e && typeof e === "object" ? e : {};
      const n = Object.keys(t).filter(
        (e) =>
          e === "skuOuterId" ||
          (typeof e === "string" && e.indexOf("skuParam_") === 0),
      );
      const r =
        t.skuDetail &&
        typeof t.skuDetail === "object" &&
        Array.isArray(t.skuDetail.skuParams)
          ? t.skuDetail.skuParams
          : null;
      if (r && r.length) {
        const e = new Set(n);
        const t = [];
        r.forEach((n) => {
          if (e.has(n)) {
            t.push(n);
          }
        });
        n.forEach((e) => {
          if (!t.includes(e)) {
            t.push(e);
          }
        });
        return t;
      }
      return n;
    } catch (t) {
      return [];
    }
  }
  _getFillAttrFieldValue(e, t) {
    try {
      if (!e || typeof e !== "object") {
        return [];
      }
      const n = e[t];
      if (n === undefined || n === null) {
        return [];
      }
      if (typeof n === "string") {
        if (n.trim() === "") {
          return [];
        } else {
          return n;
        }
      }
      if (typeof n === "number" || typeof n === "boolean") {
        return n;
      }
      if (typeof n !== "object") {
        return [];
      }
      if (
        n.structItems != null &&
        typeof n.structItems === "object" &&
        !Array.isArray(n.structItems)
      ) {
        const e = Object.keys(n.structItems);
        if (e.length === 0) {
          return [];
        } else {
          return n.structItems;
        }
      }
      if (Object.prototype.hasOwnProperty.call(n, "value")) {
        const e = n.value;
        if (e === undefined || e === null || e === "") {
          return [];
        } else {
          return e;
        }
      }
      if (n.text != null && String(n.text) !== "") {
        return n.text;
      } else {
        return [];
      }
    } catch (n) {
      return [];
    }
  }
  _buildSkuExtended(e, t) {
    const n = {
      nf: {},
      fillAttrList: [],
    };
    try {
      n.nf = this._safeCloneSkuForNf(e);
    } catch (r) {
      n.nf = {};
    }
    try {
      const i = t?.sku?.props?.attributes;
      if (!i || typeof i !== "object") {
        return n;
      }
      const s = this._getOrderedFillAttrKeys(i);
      s.forEach((t) => {
        try {
          const r = i[t];
          if (!r || typeof r !== "object") {
            return;
          }
          const s = r.label != null ? String(r.label) : String(t);
          const a = !!r.required;
          const o = this._getFillAttrFieldValue(e, t);
          n.fillAttrList.push({
            key: t,
            name: s,
            required: a,
            value: o,
          });
        } catch (r) {}
      });
    } catch (r) {}
    return n;
  }
  _buildPlatformSpecificFields(e, t) {
    const n = [];
    const r = (e, t, r, i = "") => {
      try {
        n.push({
          name: e != null ? String(e) : "",
          key: t != null ? String(t) : "",
          value: r,
          text: i != null ? String(i) : "",
        });
      } catch (s) {}
    };
    try {
      const t = e?.shopping_title;
      let n = "";
      if (t && typeof t === "object" && Array.isArray(t.title)) {
        n = (t.title[0] != null ? String(t.title[0]) : "").trim();
      } else if (typeof t === "string") {
        n = t.trim();
      }
      if (n) {
        r("导购标题", "shopping_title", n, n);
      }
    } catch (i) {}
    try {
      const t = e?.shippingArea;
      if (t && typeof t === "object") {
        const e = t.value;
        if (e && typeof e === "object") {
          const t = e.value != null ? String(e.value) : "";
          const n = e.text != null ? String(e.text) : "";
          if (n || t) {
            r("发货地", "shippingArea", t, n);
          }
        }
      }
    } catch (i) {}
    try {
      const e = t?.tmDeliveryTime?.props;
      if (e && typeof e === "object") {
        const t = e.label != null ? String(e.label) : "发货时间";
        const n = e.value;
        const i = Array.isArray(e.dataSource) ? e.dataSource : [];
        let s = "";
        if (n && typeof n === "object" && n.type != null) {
          const e = i.find((e) => String(e.value) === String(n.type));
          if (e && e.text != null) {
            s = String(e.text);
          }
        }
        if (s || n != null) {
          r(t, "tmDeliveryTime", n, s);
        }
      }
    } catch (i) {}
    try {
      const t = e?.startTime;
      if (t && typeof t === "object") {
        const e =
          t.shelfTime != null
            ? String(t.shelfTime)
            : t.startTime != null
              ? String(t.startTime)
              : "";
        r("上架时间", "startTime", t, e);
      }
    } catch (i) {}
    try {
      const t = e?.shopcat;
      if (t != null) {
        if (typeof t === "object") {
          const e =
            t.text != null
              ? String(t.text)
              : t.name != null
                ? String(t.name)
                : "";
          r("店铺中分类", "shopcat", t, e || "");
        } else {
          r("店铺中分类", "shopcat", t, String(t));
        }
      }
    } catch (i) {}
    try {
      if (e?.globalStock != null) {
        r("库存扣减", "globalStock", e.globalStock, "");
      }
    } catch (i) {}
    try {
      if (e?.subStock != null) {
        r("拍下减库存", "subStock", e.subStock, "");
      }
    } catch (i) {}
    try {
      if (e?.multiDiscountPromotion != null) {
        r("多件优惠", "multiDiscountPromotion", e.multiDiscountPromotion, "");
      }
    } catch (i) {}
    try {
      if (e?.guideMaterial != null) {
        r("导购素材", "guideMaterial", e.guideMaterial, "");
      }
    } catch (i) {}
    try {
      const t = e?.yinHeWhiteBgImage;
      if (t != null) {
        const e = this._normalizeMediaUrl(t);
        if (e) {
          const t = this._fixImageUrl(e);
          r("白底图", "yinHeWhiteBgImage", t, t);
        }
      }
    } catch (i) {}
    try {
      if (e?.foodSecurity != null) {
        r("食品安全", "foodSecurity", e.foodSecurity, "");
      }
    } catch (i) {}
    try {
      if (e?.foodPrdLicense != null && String(e.foodPrdLicense).trim() !== "") {
        r(
          "食品生产许可证",
          "foodPrdLicense",
          e.foodPrdLicense,
          String(e.foodPrdLicense),
        );
      }
    } catch (i) {}
    return {
      fields: n,
    };
  }
  _fixImageUrl(e) {
    const t = this._normalizeMediaUrl(e);
    if (t) {
      if (t.startsWith("//")) {
        return "https:" + t;
      } else {
        return t;
      }
    } else {
      return "";
    }
  }
  _normalizeMediaUrl(e) {
    if (!e) {
      return "";
    }
    if (typeof e === "string") {
      return e.trim();
    }
    if (Array.isArray(e)) {
      return this._normalizeMediaUrl(e[0]);
    }
    if (typeof e === "object") {
      const t =
        e.url || e.src || e.image || e.imageUrl || e.picUrl || e.videoUrl || "";
      if (typeof t === "string") {
        return t.trim();
      }
    }
    return "";
  }
}
var a = s;
class o {
  constructor() {
    this.platform = "1688";
    this.platformName = "1688";
    this.sellerDomains = ["work.1688.com", "seller.1688.com"];
  }
  async getProductList(e = {}) {
    const { keyword: t = "", page: n = 1, pageSize: r = 20 } = e;
    try {
      return await this._fetchByApi({
        keyword: t,
        page: n,
        pageSize: r,
      });
    } catch (i) {
      return this._fetchByDom({
        keyword: t,
        page: n,
        pageSize: r,
      });
    }
  }
  async _fetchByApi({ keyword: e, page: t, pageSize: n }) {
    const r = `https://work.1688.com/product/queryOwnProduct.json?page=${t}&pageSize=${n}&keyword=${encodeURIComponent(e)}&status=published`;
    return new Promise((e, t) => {
      const n = setTimeout(() => t(new Error("请求超时")), 15000);
      (0, i.V1)({
        requestUrl: r,
        fun: (r) => {
          clearTimeout(n);
          if (r && r.result) {
            try {
              const t =
                typeof r.result === "string" ? JSON.parse(r.result) : r.result;
              e(this._normalizeApiResult(t));
            } catch (i) {
              t(new Error("解析响应失败"));
            }
          } else {
            t(new Error("获取1688商品列表失败"));
          }
        },
      });
    });
  }
  _normalizeApiResult(e) {
    const t = e.productList || e.items || e.result || e.data || [];
    const n = e.totalCount || e.total || t.length;
    const r = t.map((e) => ({
      productId: String(e.productId || e.offerId || e.id || ""),
      title: e.subject || e.title || e.name || "",
      image: this._fixImageUrl(
        e.imageList?.[0] || e.mainImage || e.image || "",
      ),
      price: e.priceInfo?.price || e.price || e.priceRange || "",
      salesCount: e.tradeCount || e.soldCount || 0,
      createTime: e.gmtCreate || e.createTime || "",
      url:
        e.detailUrl ||
        (e.productId
          ? `https://detail.1688.com/offer/${e.productId}.html`
          : ""),
    }));
    return {
      list: r,
      total: Number(n),
    };
  }
  _fetchByDom({ keyword: e }) {
    try {
      const t = Array.from(
        document.querySelectorAll(
          ".product-item, .list-item, [data-offer-id], tr[data-product-id]",
        ),
      );
      const n = t
        .map((e) => {
          const t =
            e.getAttribute("data-offer-id") ||
            e.getAttribute("data-product-id") ||
            e.getAttribute("data-id") ||
            "";
          const n = e.querySelector("img");
          const r = e.querySelector(
            '.title, .name, [class*="title"], [class*="name"]',
          );
          const i = e.querySelector('.price, [class*="price"]');
          const s = e.querySelector(
            '.trade, [class*="trade"], [class*="sold"]',
          );
          return {
            productId: t,
            title: r?.textContent?.trim() || "",
            image: this._fixImageUrl(
              n?.src || n?.getAttribute("data-src") || "",
            ),
            price: i?.textContent?.trim()?.replace(/[^\d.~]/g, "") || "",
            salesCount:
              parseInt(s?.textContent?.replace(/[^\d]/g, "") || "0") || 0,
            createTime: "",
            url: t ? `https://detail.1688.com/offer/${t}.html` : "",
          };
        })
        .filter((e) => e.productId);
      const r = e ? n.filter((t) => t.title.includes(e)) : n;
      return {
        list: r,
        total: r.length,
      };
    } catch (t) {
      return {
        list: [],
        total: 0,
      };
    }
  }
  async collectDetailById(e) {
    const t = `https://detail.1688.com/offer/${e}.html`;
    return new Promise((n, r) => {
      const s = setTimeout(() => r(new Error("采集超时")), 20000);
      (0, i.V1)({
        requestUrl: t,
        fun: (i) => {
          clearTimeout(s);
          if (i && i.result) {
            n({
              rawHtml: i.result,
              productId: e,
              url: t,
            });
          } else {
            r(new Error("获取1688商品详情失败"));
          }
        },
      });
    });
  }
  _fixImageUrl(e) {
    if (e) {
      if (e.startsWith("//")) {
        return "https:" + e;
      } else {
        return e;
      }
    } else {
      return "";
    }
  }
}
var l = o;
const c = {
  tmall: new a("tmall"),
  taobao: new a("taobao"),
  1688: new l(),
};
const u = [
  {
    key: "tmall",
    label: "天猫",
    icon: "tianmao",
    domains: ["myseller.taobao.com", "myseller.tmall.com"],
  },
  {
    key: "taobao",
    label: "淘宝",
    icon: "tongbushoucang2",
    domains: ["myseller.taobao.com"],
  },
  {
    key: "1688",
    label: "1688",
    icon: "alibaba",
    domains: ["work.1688.com", "seller.1688.com"],
  },
];
function d() {
  const e = window.location.hostname;
  const t = u
    .filter((e) => e.key === "1688")
    .find((t) => t.domains.some((t) => e === t || e.endsWith("." + t)));
  if (t) {
    return t;
  }
  const n = e === "myseller.taobao.com" || e.endsWith(".myseller.taobao.com");
  if (!n) {
    return null;
  }
  const r = !!document.querySelector('[class*="taobaoWrap"]');
  if (r) {
    return u.find((e) => e.key === "taobao") || null;
  }
  const i = document.querySelector('[class*="shopName"]');
  const s = (i && i.textContent) || "";
  const a = /旗舰店|专卖店|专营店/.test(s);
  return u.find((e) => e.key === (a ? "tmall" : "taobao")) || null;
}
async function p(e, t = {}) {
  const n = c[e];
  if (!n) {
    throw new Error(`不支持的平台: ${e}`);
  }
  return n.getProductList(t);
}
function h(e, t) {
  return new Promise((n) => {
    if (!e || e.length === 0) {
      n({});
      return;
    }
    const i = e.slice(0, 200);
    (0, r.apiPostJson)(
      "/plugin/api/batch/move/checkCollectStatus",
      {
        productIds: i,
        platform: t,
      },
      (e) => {
        if (e && (e.state || e.code === 0)) {
          n(e.data || {});
        } else {
          n({});
        }
      },
    );
  });
}
async function f(e, t) {
  const n = c[t];
  if (!n) {
    throw new Error(`不支持的平台: ${t}`);
  }
  const i = await n.collectDetailById(e.productId);
  const s = m(e, i, t);
  return new Promise((n, i) => {
    (0, r.apiPostJson)(
      "/plugin/api/batch/move/addProduct",
      {
        productId: s.productId,
        productPlatform: t,
        productUrl: s.productUrl || e.url || "",
        productData: JSON.stringify(s),
        collectSource: "shop",
      },
      (e) => {
        if (e && (e.state || e.code === 0)) {
          n(s);
        } else {
          i(new Error(e?.msg || "保存商品数据失败"));
        }
      },
    );
  });
}
function m(e, t, n) {
  if (t && t._editPage) {
    return {
      productId: e.productId,
      platform: n,
      sourceUrl: e.url || "",
      productUrl: e.url || "",
      collectedAt: new Date().toISOString(),
      collectFrom: "shop_move",
      collectTime: t.collectTime || new Date().toISOString(),
      collectStatus: t.collectStatus || "completed",
      collectQuality: t.collectQuality || 0,
      title: t.title || e.title || "",
      shortDesc: t.shortDesc || "",
      price: t.price || parseFloat(e.price) || 0,
      originalPrice: t.originalPrice || "",
      salesCount: e.salesCount || 0,
      mainMedia: t.mainMedia || [],
      skuList: t.skuList || [],
      specList: t.specList || [],
      sku_key: t.sku_key || {},
      sku_price: t.sku_price || {},
      sku_subPrice: t.sku_subPrice || {},
      sku_stock: t.sku_stock || {},
      sku_img: t.sku_img || {},
      sku_sort: t.sku_sort || [],
      description: t.description || {
        text: "",
        html: "",
        images: [],
        videos: [],
      },
      parameters: t.parameters || {},
      categoryId: t.categoryId || "",
      categoryName: t.categoryName || "",
      outerId: t.outerId || "",
      shopId: t.shopId || "",
      shopName: t.shopName || "",
      shipFrom: "",
      weight: t.weight || "",
      dimensions: t.dimensions || "",
      purchaseNotes: t.purchaseNotes || {
        shippingInfo: "",
        returnPolicy: "",
        warranty: "",
        notes: [],
        servicePromise: [],
      },
      platformSpecific: t.platformSpecific || {},
    };
  }
  const r = t?.item || t || {};
  const i = {
    productId: e.productId,
    platform: n,
    sourceUrl: e.url || "",
    collectedAt: new Date().toISOString(),
    collectFrom: "shop_move",
    title: r.title || e.title || "",
    price: e.price || "",
    originalPrice: "",
    salesCount: e.salesCount || 0,
    mainMedia: g(r, e.image),
    skuList: y(t),
    specList: _(t),
    sku_key: t?.skuBase ? w(t.skuBase) : {},
    sku_price: {},
    sku_subPrice: {},
    sku_img: {},
    sku_sort: [],
    parameters: {},
    description: null,
    shopId: t?.seller?.shopId || "",
    shopName: t?.seller?.shopName || "",
    categoryId: "",
    categoryName: "",
  };
  return i;
}
function g(e, t) {
  const n = [];
  if (e.images && Array.isArray(e.images)) {
    e.images.forEach((e) =>
      n.push({
        type: "image",
        url: e,
      }),
    );
  }
  if (e.picUrl || t) {
    const r = e.picUrl || t;
    if (r && !n.some((e) => e.url === r)) {
      n.unshift({
        type: "image",
        url: r,
      });
    }
  }
  return n;
}
function y(e) {
  if (!e?.skuBase?.skus || !e?.skuCore?.sku2info) {
    return [];
  }
  try {
    const { props: t, skus: n } = e.skuBase;
    const r = e.skuCore.sku2info;
    return n
      .map((e) => {
        const n = r[e.skuId] || {};
        const i = {};
        (e.propPath || "").split(";").forEach((e) => {
          const [n, r] = e.split(":");
          const s = t.find((e) => e.pid === n);
          const a = s?.values?.find((e) => e.vid === r);
          if (s && a) {
            i[s.name] = a.name;
          }
        });
        return {
          skuId: e.skuId,
          skuName: Object.values(i).join(" + ") || "默认规格",
          price: n.price?.priceMoney
            ? (parseFloat(n.price.priceMoney) / 100).toFixed(2)
            : "",
          afterPrice: n.subPrice?.priceMoney
            ? (parseFloat(n.subPrice.priceMoney) / 100).toFixed(2)
            : "",
          stock: parseInt(n.quantity || 0),
          specMapping: i,
          selected: false,
          image: "",
        };
      })
      .filter(Boolean);
  } catch (t) {
    return [];
  }
}
function _(e) {
  if (e?.skuBase?.props) {
    return e.skuBase.props.map((e) => ({
      name: e.name,
      values: (e.values || []).map((e) => ({
        name: e.name,
        value: e.name,
        image: e.image || "",
      })),
    }));
  } else {
    return [];
  }
}
function w(e) {
  const t = {};
  try {
    (e.skus || []).forEach((n) => {
      const r = [];
      (n.propPath || "").split(";").forEach((t) => {
        const [n, i] = t.split(":");
        const s = e.props.find((e) => e.pid === n);
        const a = s?.values?.find((e) => e.vid === i);
        if (a) {
          r.push(a.name);
        }
      });
      if (r.length > 0) {
        t[n.propPath] = r;
      }
    });
  } catch (n) {}
  return t;
}

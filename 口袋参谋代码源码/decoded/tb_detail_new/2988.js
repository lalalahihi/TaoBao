require.d(exports, {
  TaobaoDetailCollector: function () {
    return a;
  },
});
require("./4114.js");
const i = window.$ || window.jQuery;
class a {
  constructor() {
    this.platform = "taobao";
    this.platformCode = 1;
    this.cache = null;
    this.cacheTime = null;
    this.cacheExpiry = 300000;
  }
  async collectProductData() {
    try {
      if (
        this.cache &&
        this.cacheTime &&
        Date.now() - this.cacheTime < this.cacheExpiry
      ) {
        return this.cache;
      }
      const t = this.getItemId();
      if (!t) {
        throw new Error("无法获取商品ID");
      }
      const [e, s, i, a, o] = await Promise.all([
        this.getBasicInfo(t),
        this.getShopInfo(),
        this.getPriceInfo(),
        this.getImageInfo(),
        this.getSalesInfo(),
      ]);
      const n = {
        itemId: t,
        itemTitle: e.title,
        itemHref: `https://item.taobao.com/item.htm?id=${t}`,
        itemPicUrl: a.mainImage,
        itemPrice: i.price,
        itemSale: o.totalSales,
        itemLabel: e.labels,
        sellerId: s.sellerId,
        shopId: s.shopId,
        shopName: s.shopName,
        shopIcon: s.shopIcon,
        sellerType: s.sellerType,
        shopScore: s.shopScore,
        shopFav: s.shopFav,
        itemCategoryId: e.categoryId,
        itemCategoryName: e.categoryName,
        plat: this.platformCode,
        platform: this.platform,
        collectTime: new Date().toISOString(),
      };
      this.cache = n;
      this.cacheTime = Date.now();
      return n;
    } catch (t) {
      throw t;
    }
  }
  getItemId() {
    const t = window.location.href;
    const e = [
      /[?&]id=([^&]+)/i,
      /item\.htm\?.*id=([^&]+)/i,
      /\/item\/([^/?]+)/i,
      /item_id[=:]([^&\s]+)/i,
    ];
    for (const i of e) {
      const e = t.match(i);
      if (e && e[1]) {
        return e[1];
      }
    }
    try {
      if (window.Hub && window.Hub.config && window.Hub.config.itemId) {
        return window.Hub.config.itemId;
      }
    } catch (s) {}
    return null;
  }
  async getBasicInfo(t) {
    return new Promise((t) => {
      try {
        let e = "";
        const s = [
          ".mainTitle--R75fTcZL",
          ".text--LP7Wf49z",
          ".salesDesc--Z35wP98o div",
          ".thumbnailItem--WQyauvvr img",
          '[class*="itemTitle"]',
          "tagItem--hEWnKy1n isSelected--XbXjHIgd",
        ];
        for (const t of s) {
          const s = i(t);
          if (s.length && s.text().trim()) {
            e = s.text().trim();
            break;
          }
        }
        e ||= document.title
          .replace(/【.*】/g, "")
          .replace(/-.*$/, "")
          .trim();
        let a = "";
        let o = "";
        const n = i('.tb-breadcrumb a, .breadcrumb a, [class*="breadcrumb"] a');
        if (n.length > 0) {
          o = n.last().text().trim();
        }
        const r = [];
        i('.tb-prop .tb-prop-line, [class*="prop"] [class*="line"]').each(
          (t, e) => {
            const s = i(e).text().trim();
            if (s && s.length < 50) {
              r.push(s);
            }
          },
        );
        t({
          title: e,
          categoryId: a,
          categoryName: o,
          labels: r.join("; "),
        });
      } catch (e) {
        t({
          title: document.title || "",
          categoryId: "",
          categoryName: "",
          labels: "",
        });
      }
    });
  }
  async getShopInfo() {
    return new Promise((t) => {
      try {
        let e = "";
        let s = "";
        let a = "";
        let o = "";
        let n = "";
        let r = "";
        let l = "";
        const c = [
          ".shopIconImg--YdJniOBM",
          ".shopName--cSjM9uKk",
          '[class*="shopName"] a',
          '[class*="seller"] .name',
          ".tb-seller-name",
        ];
        for (const t of c) {
          const a = i(t);
          if (a.length && a.text().trim()) {
            e = a.text().trim();
            const t = a.attr("href");
            if (t) {
              const e =
                t.match(/shop(\d+)/i) || t.match(/user_number_id=(\d+)/i);
              if (e) {
                s = e[1];
              }
            }
            break;
          }
        }
        const d = i(
          '.tb-shop-icon img, .shop-icon img, [class*="shopIcon"] img',
        );
        if (d.length) {
          o = d.attr("src") || d.attr("data-src") || "";
        }
        const u = i('.tb-shop-level, .shop-level, [class*="level"]');
        if (u.length) {
          n = u.text().trim();
        }
        const p = [];
        i('.tb-shop-rate .rate-line, [class*="rate"] [class*="line"]').each(
          (t, e) => {
            const s = i(e).text().trim();
            if (s.includes(":") && s.includes(".")) {
              p.push(s);
            }
          },
        );
        r = p.join(", ");
        t({
          shopName: e,
          shopId: s,
          sellerId: a,
          shopIcon: o,
          sellerType: n,
          shopScore: r,
          shopFav: l,
        });
      } catch (e) {
        t({
          shopName: "",
          shopId: "",
          sellerId: "",
          shopIcon: "",
          sellerType: "",
          shopScore: "",
          shopFav: "",
        });
      }
    });
  }
  async getPriceInfo() {
    return new Promise((t) => {
      try {
        let e = "";
        const s = [
          ".tb-rmb-num",
          ".price .num",
          '[class*="price"] [class*="num"]',
          ".tm-price-panel .tm-price",
          '[data-spm*="price"]',
          ".price-now",
          ".current-price",
        ];
        for (const t of s) {
          const s = i(t);
          if (s.length && s.text().trim()) {
            const t = s.text().trim();
            if (/[\d.,]+/.test(t)) {
              e = t;
              break;
            }
          }
        }
        if (!e) {
          const t = i('.tb-range-price, .price-range, [class*="range"]');
          if (t.length) {
            e = t.text().trim();
          }
        }
        t({
          price: e || "",
        });
      } catch (e) {
        t({
          price: "",
        });
      }
    });
  }
  async getImageInfo() {
    return new Promise((t) => {
      try {
        let e = "";
        const s = [
          ".tb-booth img",
          ".tb-gallery img",
          "#J_ImgBooth img",
          ".item-pic img",
          '[class*="gallery"] img:first',
          '[class*="booth"] img:first',
          'img[src*="item.taobao.com"]',
          'img[src*="gw.alicdn.com"]',
        ];
        for (const t of s) {
          const s = i(t);
          if (s.length) {
            const t = s.attr("src") || s.attr("data-src");
            if (t && t.includes("http")) {
              e = t;
              break;
            }
          }
        }
        t({
          mainImage: e || "",
        });
      } catch (e) {
        t({
          mainImage: "",
        });
      }
    });
  }
  async getSalesInfo() {
    return new Promise((t) => {
      try {
        let e = "";
        const s = [
          ".tb-count",
          '[class*="sale"] [class*="count"]',
          '[data-spm*="sale"]',
          ".sales-count",
          ".sold-count",
          '[class*="sold"]',
        ];
        for (const t of s) {
          const s = i(t);
          if (s.length && s.text().trim()) {
            const t = s.text().trim();
            if (/已售|sold|销量|\d+/.test(t)) {
              e = t;
              break;
            }
          }
        }
        t({
          totalSales: e || "",
        });
      } catch (e) {
        t({
          totalSales: "",
        });
      }
    });
  }
  clearCache() {
    this.cache = null;
    this.cacheTime = null;
  }
  static isValidPage() {
    const t = window.location.href;
    return (
      t.includes("item.taobao.com") ||
      t.includes("detail.taobao.com") ||
      t.includes("item.htm") ||
      (t.includes("taobao.com") && /item|detail/.test(t))
    );
  }
}
const o = new a();
exports.default = o;

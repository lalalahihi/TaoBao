require("./4114.js");
class r {
  constructor(e = {}) {
    this.productId = e.productId || "";
    this.sku_key = e.sku_key || {};
    this.sku_price = e.sku_price || {};
    this.sku_subPrice = e.sku_subPrice || {};
    this.sku_img = e.sku_img || {};
    this.sku_sort = e.sku_sort || [];
    this.sku_stock = e.sku_stock || {};
    this.productUrl = e.productUrl || "";
    this.isBatch = e.isBatch || false;
    this.batchTaskId = e.batchTaskId || "";
    this.productRowId = e.productRowId || "";
    this.moveConfig = e.moveConfig || {};
    this.productOutId = e.productOutId || "";
    this.collectFrom = e.collectFrom || "detail";
    this.title = e.title || "";
    this.moveMethod = e.moveMethod || "move";
    this.platform = e.platform || "";
    this.price = e.price || 0;
    this.originalPrice = e.originalPrice || 0;
    this.salesCount = e.salesCount || 0;
    this.shipFrom = e.shipFrom || "";
    this.categoryId = e.categoryId || "";
    this.categoryName = e.categoryName || "";
    this.shopId = e.shopId || "";
    this.shopName = e.shopName || "";
    this.description = {
      text: "",
      html: "",
      images: [],
      videos: [],
      ...e.description,
    };
    this.shortDesc = e.shortDesc || "";
    this.mainMedia = e.mainMedia || [];
    this.purchaseNotes = {
      shippingInfo: "",
      returnPolicy: "",
      warranty: "",
      notes: [],
      servicePromise: [],
      pieceWeightScale: null,
      unitMmeasurement: null,
      ...e.purchaseNotes,
    };
    this.weight = e.weight || "";
    this.dimensions = e.dimensions || "";
    this.specList = e.specList || [];
    this.skuList = e.skuList || [];
    this.parameters = e.parameters || {};
    this.platformSpecific = e.platformSpecific || {};
    this.collectTime = e.collectTime || new Date().toISOString();
    this.collectStatus = e.collectStatus || "pending";
    this.collectQuality = e.collectQuality || 0;
    this.sourceUrl = e.sourceUrl || window.location.href;
    this.sourcePlatform = e.sourcePlatform || "";
    this.migrationHistory = e.migrationHistory || [];
    this.publishStatus = e.publishStatus || "pending";
    this.publishTime = e.publishTime || null;
    this.targetPlatform = e.targetPlatform || null;
    this.publishedId = e.publishedId || null;
    this.isVipFeature = e.isVipFeature || false;
    this.vipLevel = e.vipLevel || 0;
    this.errors = e.errors || [];
    this.warnings = e.warnings || [];
    this.storageKey = e.storageKey || this.generateStorageKey();
  }
  generateStorageKey() {
    if (this.productId && this.platform) {
      return `${this.platform}_${this.productId}`;
    } else if (this.platform) {
      return `${this.platform}_${Date.now()}`;
    } else {
      return `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
  }
  updateStorageKey() {
    this.storageKey = this.generateStorageKey();
  }
  addMainMedia(e, t, n = null, r = null) {
    const i = {
      type: e,
      url: t,
      cover: n,
    };
    if (e === "video" && r) {
      i.duration = r;
    }
    this.mainMedia.push(i);
  }
  addDetailImage(e) {
    if (e && !this.description.images.includes(e)) {
      this.description.images.push(e);
    }
  }
  addDetailVideo(e, t, n) {
    this.description.videos.push({
      url: e,
      cover: t,
      duration: n,
    });
  }
  addSpec(e, t) {
    const n = this.specList.find((t) => t.name === e);
    if (n) {
      n.values = t;
    } else {
      this.specList.push({
        name: e,
        values: t,
      });
    }
  }
  addSku(e) {
    const t = {
      skuId:
        e.skuId ||
        `sku_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      skuName: e.skuName || "",
      price: e.price || this.price || 0,
      stock: e.stock || 200,
      selected: e.selected === undefined || e.selected,
      specMapping: e.specMapping || {},
      extended: e.extended || {},
    };
    this.skuList.push(t);
  }
  generateAllSkus(e = {}, t = {}) {
    if (this.specList.length === 0) {
      this.addSku({
        skuId: `${this.productId}_default`,
        skuName: "默认规格",
        price: this.price,
        stock: 200,
        specMapping: {},
        extended: {},
      });
      return;
    }
    const n = this._generateSpecCombinations();
    n.forEach((n, r) => {
      const i = this._getCombinationKey(n);
      this.addSku({
        skuId: `${this.productId}_${r + 1}`,
        skuName: this._generateSkuNameFromCombination(n),
        price: e[i] || this.price,
        stock: t[i] || 200,
        specMapping: n,
      });
    });
  }
  _generateSkuNameFromCombination(e) {
    const t = [];
    this.specList.forEach((n) => {
      if (e[n.name]) {
        t.push(e[n.name]);
      }
    });
    if (t.length > 0) {
      return t.join(" + ");
    } else {
      return "默认规格";
    }
  }
  _generateSpecCombinations() {
    if (this.specList.length === 0) {
      return [];
    }
    const e = [];
    const t = (n, r, i) => {
      if (i >= n.length) {
        e.push({
          ...r,
        });
        return;
      }
      const s = n[i];
      s.values.forEach((e) => {
        r[s.name] = e.name || e;
        t(n, r, i + 1);
      });
    };
    t(this.specList, {}, 0);
    return e;
  }
  _getCombinationKey(e) {
    return Object.values(e).join("_");
  }
  getMainImage() {
    const e = this.mainMedia.find((e) => e.type === "image");
    if (e) {
      return e.url;
    } else {
      return "";
    }
  }
  getAllImages() {
    const e = this.mainMedia
      .filter((e) => e.type === "mobile_image")
      .filter((e) => e.type === "image")
      .map((e) => e.url);
    return [...e, ...this.description.images];
  }
  getAllVideos() {
    const e = this.mainMedia
      .filter((e) => e.type === "video")
      .map((e) => ({
        url: e.url,
        cover: e.cover,
        duration: e.duration,
      }));
    return [...e, ...this.description.videos];
  }
  setParameter(e, t) {
    this.parameters[e] = t;
  }
  setParameters(e) {
    Object.assign(this.parameters, e);
  }
  setPlatformData(e, t) {
    this.platformSpecific[e] ||= {};
    Object.assign(this.platformSpecific[e], t);
  }
  getSelectedSkus() {
    return this.skuList.filter((e) => e.selected);
  }
  setSkuSelected(e, t) {
    const n = this.skuList.find((t) => t.skuId === e);
    if (n) {
      n.selected = t;
    }
  }
  setAllSkusSelected(e) {
    this.skuList.forEach((t) => {
      t.selected = e;
    });
  }
  validate() {
    const e = [];
    if (!this.title.trim()) {
      e.push("商品标题不能为空");
    }
    if (!this.platform) {
      e.push("平台信息不能为空");
    }
    if (this.price <= 0) {
      e.push("商品价格必须大于0");
    }
    if (this.mainMedia.length === 0) {
      e.push("至少需要一张主图");
    }
    if (this.skuList.length > 0) {
      const t = this.skuList.filter((e) => e.price <= 0);
      if (t.length > 0) {
        e.push(`${t.length}个SKU价格无效`);
      }
    }
    return {
      valid: e.length === 0,
      errors: e,
    };
  }
  calculateQuality() {
    let e = 0;
    let t = 0;
    t += 20;
    if (this.title.length >= 10 && this.title.length <= 100) {
      e += 20;
    } else if (this.title.length > 0) {
      e += 10;
    }
    t += 25;
    const n = this.mainMedia.filter((e) => e.type === "image").length;
    if (n >= 5) {
      e += 25;
    } else if (n >= 3) {
      e += 20;
    } else if (n >= 1) {
      e += 10;
    }
    t += 20;
    if (this.description && (this.description.html || this.description.text)) {
      e += 15;
    }
    if (
      this.description &&
      this.description.images &&
      this.description.images.length > 0
    ) {
      e += 5;
    }
    t += 15;
    if (this.skuList.length > 0) {
      const t = this.skuList.filter((e) => e.price > 0);
      e += Math.min(15, (t.length / this.skuList.length) * 15);
    }
    t += 10;
    const r = Object.keys(this.parameters).length;
    e += Math.min(10, r * 2);
    t += 10;
    if (this.shipFrom) {
      e += 3;
    }
    if (this.categoryName) {
      e += 3;
    }
    if (this.shopName) {
      e += 2;
    }
    if (this.weight) {
      e += 1;
    }
    if (this.purchaseNotes.shippingInfo) {
      e += 1;
    }
    this.collectQuality = Math.round((e / t) * 10);
    return this.collectQuality;
  }
  toJSON() {
    return {
      productId: this.productId,
      title: this.title,
      platform: this.platform,
      price: this.price,
      productUrl: this.productUrl,
      sku_key: this.sku_key,
      sku_price: this.sku_price,
      sku_subPrice: this.sku_subPrice,
      sku_img: this.sku_img,
      sku_sort: this.sku_sort,
      sku_stock: this.sku_stock,
      originalPrice: this.originalPrice,
      salesCount: this.salesCount,
      shipFrom: this.shipFrom,
      isBatch: this.isBatch,
      batchTaskId: this.batchTaskId,
      productRowId: this.productRowId,
      moveConfig: this.moveConfig,
      productOutId: this.productOutId,
      collectFrom: this.collectFrom,
      moveMethod: this.moveMethod,
      categoryId: this.categoryId,
      categoryName: this.categoryName,
      shopId: this.shopId,
      shopName: this.shopName,
      description: this.description,
      shortDesc: this.shortDesc,
      mainMedia: this.mainMedia,
      purchaseNotes: this.purchaseNotes,
      weight: this.weight,
      dimensions: this.dimensions,
      specList: this.specList,
      skuList: this.skuList,
      parameters: this.parameters,
      platformSpecific: this.platformSpecific,
      collectTime: this.collectTime,
      collectStatus: this.collectStatus,
      collectQuality: this.collectQuality,
    };
  }
  static fromJSON(e) {
    return new r(e);
  }
  clone() {
    return r.fromJSON(this.toJSON());
  }
  addError(e, t = "general") {
    this.errors.push({
      message: e,
      type: t,
      timestamp: new Date().toISOString(),
    });
  }
  addWarning(e, t = "general") {
    this.warnings.push({
      message: e,
      type: t,
      timestamp: new Date().toISOString(),
    });
  }
  removeWarningsByType(e) {
    if (e && Array.isArray(this.warnings)) {
      this.warnings = this.warnings.filter((t) => t && t.type !== e);
    }
  }
  addMigrationHistory(e, t, n, r = {}) {
    this.migrationHistory.push({
      from: e,
      to: t,
      status: n,
      timestamp: new Date().toISOString(),
      details: r,
    });
  }
  setPublishStatus(e, t = null, n = null) {
    this.publishStatus = e;
    if (t) {
      this.targetPlatform = t;
    }
    if (n) {
      this.publishedId = n;
    }
    if (e === "published") {
      this.publishTime = new Date().toISOString();
    }
  }
  markAsVipFeature(e = 1) {
    this.isVipFeature = true;
    this.vipLevel = e;
  }
  findSkuBySpecCombination(e) {
    return this.skuList.find((t) => {
      if (!t.specMapping || Object.keys(t.specMapping).length === 0) {
        return Object.keys(e).length === 0;
      }
      for (const [n, r] of Object.entries(e)) {
        if (t.specMapping[n] !== r) {
          return false;
        }
      }
      for (const [n, r] of Object.entries(t.specMapping)) {
        if (e[n] !== r) {
          return false;
        }
      }
      return true;
    });
  }
  updateSkuPriceAndStock(e, t, n) {
    const r = this.findSkuBySpecCombination(e);
    return !!r && ((r.price = t), (r.stock = n), true);
  }
  getSkuSpecMappings() {
    return this.skuList.map((e) => ({
      skuId: e.skuId,
      skuName: e.skuName,
      specMapping: e.specMapping || {},
      price: e.price,
      stock: e.stock,
    }));
  }
  getStorageData() {
    return {
      ...this.toJSON(),
      sourceUrl: this.sourceUrl,
      sourcePlatform: this.sourcePlatform,
      migrationHistory: this.migrationHistory,
      publishStatus: this.publishStatus,
      publishTime: this.publishTime,
      targetPlatform: this.targetPlatform,
      publishedId: this.publishedId,
      isVipFeature: this.isVipFeature,
      vipLevel: this.vipLevel,
      errors: this.errors,
      warnings: this.warnings,
      storageKey: this.storageKey,
    };
  }
  static fromStorageData(e) {
    return new r(e);
  }
  adaptForPlatform(e) {
    const t = this.clone();
    t.targetPlatform = e;
    switch (e) {
      case "pdd":
        if (t.title.length > 60) {
          t.title = t.title.substring(0, 60);
          t.addWarning("标题已截断以适配拼多多60字符限制", "platform");
        }
        t.price = Math.round(t.price * 100);
        break;
      case "taobao":
      case "tmall":
        if (t.title.length > 30) {
          t.title = t.title.substring(0, 30);
          t.addWarning("标题已截断以适配淘宝30字符限制", "platform");
        }
        break;
      case "jd":
        if (t.title.length > 40) {
          t.title = t.title.substring(0, 40);
          t.addWarning("标题已截断以适配京东40字符限制", "platform");
        }
        break;
      case "1688":
        break;
    }
    return t;
  }
  validateForPlatform(e) {
    let t = [];
    let n = [];
    if (!this.title.trim()) {
      t.push("商品标题不能为空");
    }
    if (this.price <= 0) {
      t.push("商品价格必须大于0");
    }
    if (this.mainMedia.length === 0) {
      t.push("至少需要一张主图");
    }
    switch (e) {
      case "pdd":
        if (this.title.length > 60) {
          n.push("标题超过拼多多60字符限制，将被截断");
        }
        if (this.mainMedia.length < 3) {
          n.push("拼多多建议至少3张主图");
        }
        break;
      case "taobao":
      case "tmall":
        if (this.title.length > 30) {
          n.push("标题超过淘宝30字符限制，将被截断");
        }
        if (!this.categoryId) {
          t.push("淘宝/天猫需要商品类目信息");
        }
        break;
      case "jd":
        if (this.title.length > 40) {
          n.push("标题超过京东40字符限制，将被截断");
        }
        if (!this.weight) {
          n.push("京东建议填写商品重量");
        }
        break;
    }
    return {
      valid: t.length === 0,
      errors: t,
      warnings: n,
      score: this.calculateQuality(),
    };
  }
  clearMessages() {
    this.errors = [];
    this.warnings = [];
  }
  getMigrationSummary() {
    return {
      storageKey: this.storageKey,
      sourceUrl: this.sourceUrl,
      sourcePlatform: this.sourcePlatform,
      collectStatus: this.collectStatus,
      collectQuality: this.collectQuality,
      publishStatus: this.publishStatus,
      targetPlatform: this.targetPlatform,
      publishedId: this.publishedId,
      migrationCount: this.migrationHistory.length,
      errorCount: this.errors.length,
      warningCount: this.warnings.length,
      isVipFeature: this.isVipFeature,
      lastUpdate: new Date().toISOString(),
    };
  }
}
exports.A = r;

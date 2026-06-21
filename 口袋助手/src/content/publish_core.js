(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.__PHPublishCore = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const PAYLOAD_VERSION = 1;

  function text(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function normalizeName(value) {
    return text(value)
      .replace(/[，,。.！!？?；;：:、"'“”‘’()[\]【】]/g, "")
      .replace(/\s+/g, "")
      .toLowerCase();
  }

  function canonicalImageUrl(value) {
    const raw = text(value);
    if (!raw) return "";
    try {
      const url = new URL(raw.startsWith("//") ? `https:${raw}` : raw);
      url.protocol = "https:";
      url.search = "";
      url.hash = "";
      url.pathname = url.pathname
        .replace(/_q\d+\.jpg.*$/i, ".jpg")
        .replace(/(\.(?:jpg|jpeg|png|webp))_\d+x\d+[^/]*\.(?:jpg|jpeg|png|webp)$/i, "$1");
      return url.href;
    } catch (_) {
      return raw.startsWith("//") ? `https:${raw}` : raw;
    }
  }

  function uniqueImages(values) {
    const seen = new Set();
    return (Array.isArray(values) ? values : [])
      .map((value) => canonicalImageUrl(typeof value === "object" ? value?.url : value))
      .filter((value) => {
        if (!value || seen.has(value)) return false;
        seen.add(value);
        return true;
      });
  }

  function imageDimensions(value) {
    const pix = text(value?.pix);
    const pixMatch = pix.match(/(\d+(?:\.\d+)?)\s*x\s*(\d+(?:\.\d+)?)/i);
    const width = Number(value?.width || value?.w || pixMatch?.[1] || 0);
    const height = Number(value?.height || value?.h || pixMatch?.[2] || 0);
    return {
      width: Number.isFinite(width) ? width : 0,
      height: Number.isFinite(height) ? height : 0
    };
  }

  function knownNonSquareImage(value, tolerance = 0.02) {
    const { width, height } = imageDimensions(value);
    if (!width || !height) return false;
    return Math.abs(width - height) / Math.max(width, height) > tolerance;
  }

  function numberText(value) {
    const match = text(value).replace(/,/g, "").match(/\d+(?:\.\d+)?/);
    return match ? match[0] : "";
  }

  function money(value, fallback = "0.01") {
    const parsed = Number(numberText(value));
    const fallbackNumber = Number(numberText(fallback)) || 0.01;
    return (Number.isFinite(parsed) && parsed > 0 ? parsed : fallbackNumber).toFixed(2);
  }

  function stock(value, fallback = 0) {
    const parsed = Number.parseInt(numberText(value), 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : Math.max(0, Number(fallback) || 0);
  }

  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
    Object.values(value).forEach(deepFreeze);
    return Object.freeze(value);
  }

  function flattenParameters(snapshot) {
    const result = {
      ...(snapshot?.attributes || {}),
      ...(snapshot?.baseAttr || {}),
      ...(snapshot?.base_attr || {}),
      ...(snapshot?.parameters || {})
    };
    const basic = snapshot?.basic || {};
    if (text(basic.brand) && !text(result.品牌)) result.品牌 = text(basic.brand);
    if (text(basic.model) && !text(result.型号)) result.型号 = text(basic.model);
    return Object.fromEntries(
      Object.entries(result)
        .map(([key, value]) => [text(key), text(value)])
        .filter(([key, value]) => key && value)
    );
  }

  function normalizeDimensions(snapshot) {
    const declared = Array.isArray(snapshot?.sku?.dimensions) ? snapshot.sku.dimensions : [];
    const legacyDeclared = Array.isArray(snapshot?.sku_sort) ? snapshot.sku_sort : [];
    const groups = Array.isArray(snapshot?.sku?._propGroups) ? snapshot.sku._propGroups : [];
    const fromGroups = groups.map((group) => text(group?.name)).filter(Boolean);
    const fromItems = [];
    (snapshot?.sku?.items || snapshot?.skuList || []).forEach((item) => {
      Object.keys(item?.props || item?.specMapping || {}).forEach((name) => fromItems.push(text(name)));
    });
    const fromPropName = text(snapshot?.sku?.propName)
      .split(/\s*\/\s*/)
      .map(text)
      .filter(Boolean);
    return Array.from(new Set([...declared, ...legacyDeclared, ...fromGroups, ...fromItems, ...fromPropName]));
  }

  function inferSkuQuality(value) {
    const name = text(value);
    if (/说明|勿拍|不要拍|链接|展示|咨询/.test(name)) {
      return { value: "unsaleableItem", text: "信息说明" };
    }
    if (/定制|订制|按需|专属/.test(name)) {
      return { value: "isCustomization", text: "定制" };
    }
    if (/赠品|赠送|样品|试用|配件|搭配/.test(name)) {
      return { value: "notMainSkuCombine", text: "搭配/配件/赠品/样品" };
    }
    if (/套餐|套装|组合|全套|[+＋]/.test(name)) {
      return { value: "multipleMainSku", text: "套餐" };
    }
    return { value: "mainSku", text: "单品" };
  }

  function normalizeSkus(task, snapshot, config) {
    const defaultPrice =
      task?.price?.lowest ||
      snapshot?.basic?.priceText ||
      config?.defaultPrice ||
      "0.01";
    const defaultStock = stock(config?.defaultStock, 100);
    const items = Array.isArray(snapshot?.sku?.items)
      ? snapshot.sku.items
      : Array.isArray(snapshot?.skuList)
        ? snapshot.skuList
        : [];
    return items
      .filter((item) => item?.enabled !== false)
      .map((item, index) => {
        const props = { ...(item?.props || item?.specMapping || {}) };
        const displayName =
          text(item?.rawName || item?.skuName || item?.name) ||
          Object.values(props).map(text).filter(Boolean).join(" / ") ||
          `规格${index + 1}`;
        return {
          sourceKey: text(item?.sourceKey || item?.keyPath || item?.skuId || index + 1),
          sourceSkuId: text(item?.skuId),
          displayName,
          normalizedName: normalizeName(displayName),
          props,
          price: money(item?.afterPrice || item?.subPrice || item?.price, defaultPrice),
          stock: stock(item?.stock, defaultStock),
          image: canonicalImageUrl(item?.image || snapshot?.media?.skuImageMap?.[displayName] || ""),
          quality: item?.quality || inferSkuQuality(displayName)
        };
      });
  }

  function deliveryMode(value) {
    const current = text(value);
    if (/今日|当日/.test(current)) return "today";
    if (/24\s*小时|次日/.test(current)) return "24h";
    if (/大于\s*48|[3-9]\s*天|预售/.test(current)) return "custom";
    return "48h";
  }

  function resolvePublishEntry(runtime, pageType) {
    if (
      runtime?.awaitingPersistenceReload &&
      ["taobao_draft_page", "taobao_publish_page"].includes(pageType)
    ) {
      return "persistence_verify";
    }
    if (runtime?.phase === "needs_user_review") return "review";
    if (
      runtime?.preloadRequested &&
      ["taobao_draft_page", "taobao_publish_page"].includes(pageType)
    ) {
      return "preload_verify";
    }
    if (
      runtime?.awaitingDraftReload &&
      ["taobao_draft_page", "taobao_publish_page"].includes(pageType)
    ) {
      return "second_pass";
    }
    return "first_pass";
  }

  function buildPublishPayload(task, config = {}) {
    const snapshot = task?.productSnapshot || task?.productData || task?.product || {};
    const parameters = flattenParameters(snapshot);
    const keyProps = task?.keyProps || {};
    if (text(keyProps.brand) && !parameters.品牌) parameters.品牌 = text(keyProps.brand);
    if (text(keyProps.model) && !parameters.型号) parameters.型号 = text(keyProps.model);
    Object.assign(parameters, flattenParameters({ parameters: task?.category?.selectedAttributes || {} }));
    const skus = normalizeSkus(task, snapshot, config);
    const stockTotal = skus.length
      ? skus.reduce((sum, item) => sum + item.stock, 0)
      : stock(task?.stock?.total, config?.defaultStock || 100);
    const detailImages = uniqueImages(
      snapshot?.description?.images || snapshot?.media?.detailImages || []
    );
    const detailText = Array.isArray(snapshot?.description?.textBlocks)
      ? snapshot.description.textBlocks.map(text).filter(Boolean)
      : [];
    const title = text(task?.title || snapshot?.basic?.title || snapshot?.title);
    return deepFreeze({
      schema: "TaobaoPublishPayloadV1",
      version: PAYLOAD_VERSION,
      taskId: text(task?.taskId),
      sourceItemId: text(task?.sourceItemId || task?.itemId || snapshot?.source?.itemId),
      title,
      category: {
        id: text(task?.category?.selectedId || task?.categoryId || task?.catId || snapshot?.categoryId),
        text: text(
          task?.category?.selectedText ||
          task?.categoryName ||
          snapshot?.basic?.categoryName ||
          snapshot?.categoryName
        )
      },
      baseAttributes: parameters,
      mainImages: uniqueImages(
        snapshot?.media?.pcMainImages || snapshot?.mainImages || snapshot?.main_img || []
      ).slice(0, 5),
      mobileImages: uniqueImages(snapshot?.media?.mobileMainImages || []).slice(0, 5),
      detailImages,
      detailText,
      video: canonicalImageUrl(snapshot?.media?.video || snapshot?.video || ""),
      skuDimensions: normalizeDimensions(snapshot),
      skus,
      price: skus.length
        ? skus.map((item) => Number(item.price)).reduce((min, value) => Math.min(min, value)).toFixed(2)
        : money(task?.price?.lowest || snapshot?.basic?.priceText),
      stockTotal,
      delivery: {
        mode: deliveryMode(snapshot?.logistics?.deliveryTime),
        customDays: text(config?.deliveryCustomDays || ""),
        freightTemplateId: text(config?.freightTemplateId || "")
      },
      listingMethod: "warehouse",
      config: {
        detailImageStrategy: text(config?.detailImageStrategy || "auto"),
        mainImageStrategy: text(config?.mainImageStrategy || "auto"),
        skuImageStrategy: text(config?.skuImageStrategy || "auto")
      }
    });
  }

  function optionLabel(option) {
    return text(option?.text || option?.label || option?.name);
  }

  function weakAccessoryTypeValue(value) {
    const current = normalizeName(value);
    return !current || /^(汽车)?(零)?配件(分类)?$|^其他$|^天窗及配件$/.test(current);
  }

  function matchSunroofAccessoryType(prop, rawValue, context = {}) {
    const label = normalizeName(prop?.label || prop?.text || prop?.title);
    const options = Array.isArray(prop?.dataSource) ? prop.dataSource : [];
    if (!label.includes("配件类型")) return null;
    if (!options.some((option) => normalizeName(optionLabel(option)).includes("天窗"))) return null;

    const primary = normalizeName(rawValue);
    const attributes = context.attributes && typeof context.attributes === "object"
      ? Object.values(context.attributes).map(text)
      : [];
    const combined = normalizeName([
      rawValue,
      context.title,
      context.categoryText || context.category?.text,
      ...attributes
    ].filter(Boolean).join(" "));
    const source = weakAccessoryTypeValue(rawValue) ? combined : primary;
    if (!source) return null;

    const rules = [
      { source: /密封|胶条|封条/, option: /天窗.*(密封|胶条)|密封胶条/ },
      { source: /导水|排水|水管|漏水管/, option: /天窗.*导水|导水管/ },
      { source: /开关|按钮|按键/, option: /天窗.*开关/ },
      { source: /电机|马达|motor/, option: /天窗.*电机/ },
      { source: /盖板|遮盖|面板/, option: /天窗.*盖板/ },
      { source: /总成|整套|全套/, option: /天窗.*总成/ },
      { source: /框架|支架|骨架|滑块|卡扣|导轨|轨道|固定架|托架/, option: /天窗.*框架/ }
    ];
    const rule = rules.find((item) => item.source.test(source));
    if (!rule) return null;
    return options.find((option) => rule.option.test(normalizeName(optionLabel(option)))) || null;
  }

  function matchAttributeValue(prop, rawValue, context = {}) {
    const wanted = text(rawValue);
    if (!wanted || !prop) return null;
    if (!Array.isArray(prop.dataSource)) return prop.uiType === "input" ? wanted : null;
    const wantedNormalized = normalizeName(wanted);
    const exact = prop.dataSource.find((option) => normalizeName(optionLabel(option)) === wantedNormalized);
    if (exact) return exact;
    const partial = prop.dataSource.find((option) => {
      const current = normalizeName(optionLabel(option));
      return current && (current.includes(wantedNormalized) || wantedNormalized.includes(current));
    });
    if (partial) return partial;
    return matchSunroofAccessoryType(prop, rawValue, context);
  }

  function stableNegativeId(value) {
    let hash = 2166136261;
    const input = text(value);
    for (let index = 0; index < input.length; index += 1) {
      hash ^= input.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return -(100000000 + ((hash >>> 0) % 900000000));
  }

  function imagePix(image) {
    const pix = text(image?.pix);
    if (/^\d+x\d+$/i.test(pix)) return pix;
    const width = Number(image?.width || image?.picWidth || 0);
    const height = Number(image?.height || image?.picHeight || 0);
    return width && height ? `${width}x${height}` : "";
  }

  function isSquareImageAsset(image) {
    if (!image) return false;
    const pix = imagePix(image);
    const [pixWidth, pixHeight] = pix.split("x").map(Number);
    if (pixWidth && pixHeight) return Math.abs(pixWidth - pixHeight) <= 1;
    const width = Number(image?.width || 0);
    const height = Number(image?.height || 0);
    if (width && height) return Math.abs(width - height) <= 1;
    return true;
  }

  function imageModelEntry(picture) {
    const pix = imagePix(picture) || "800x800";
    const [width, height] = pix.split("x").map(Number);
    return {
      url: picture.url,
      ...(picture.fileId ? { fileId: picture.fileId } : {}),
      pix,
      ...(width ? { width: String(width) } : picture.width ? { width: String(picture.width) } : {}),
      ...(height ? { height: String(height) } : picture.height ? { height: String(picture.height) } : {}),
      ...(picture.size ? { size: picture.size } : {})
    };
  }

  function pickUploadedSkuImage(images, item, fallbackName = "") {
    return images?.[item?.sourceKey] || images?.[item?.displayName] || images?.[fallbackName] || null;
  }
  function buildCustomSkuModel(payload, uploadedSkuImages = {}, uploadedSkuSearchImages = {}) {
    const items = payload?.skus || [];
    if (!items.length) return { customSaleProp: [], sku: [], flattened: false };
    const uniqueNames = Array.from(new Set(items.map((item) => item.displayName)));
    const valueByName = Object.fromEntries(
      uniqueNames.map((name) => [name, stableNegativeId(`${payload.taskId}:${name}`)])
    );
    const customSaleProp = [{
      name: "custom_-1",
      value: "custom_-1",
      text: "商品规格",
      uiType: "skuUniqueTitle",
      showUploadImage: true,
      maxPropItems: 1,
      maxValueItems: 1000,
      maxValueLength: 128,
      uploadConfig: {
        mediaLocalUpload: false,
        mediaType: "newSucaiSelector",
        aspectRatio: "1:1",
        maxUpload: "20MB",
        picMaxSize: "20MB",
        needCrop: true
      },
      items: uniqueNames.map((name) => {
        const matchedItem = items.find((item) => item.displayName === name);
        const picture = pickUploadedSkuImage(uploadedSkuImages, matchedItem, name);
        return {
          text: name,
          value: valueByName[name],
          ...(picture ? { img: picture.url, pix: imagePix(picture) || "800x800" } : {})
        };
      }),
      itemMessage: Object.fromEntries(uniqueNames.map((_, index) => [index, { message: [] }]))
    }];
    const sku = items.map((item, index) => {
      const specPicture = pickUploadedSkuImage(uploadedSkuImages, item);
      const explicitSearchPicture = pickUploadedSkuImage(uploadedSkuSearchImages, item);
      const searchPicture = isSquareImageAsset(explicitSearchPicture)
        ? explicitSearchPicture
        : (isSquareImageAsset(specPicture) ? specPicture : null);
      const skuPicture = searchPicture ? [imageModelEntry(searchPicture)] : [];
      return {
        cspuId: null,
        action: { selected: true },
        skuId: null,
        skuStatus: 1,
        skuStock: Number(item.stock),
        skuMaterialParamControl: null,
        disabled: null,
        props: [{
          name: "custom_-1",
          value: valueByName[item.displayName],
          text: item.displayName,
          ...(specPicture ? { img: specPicture.url, pix: imagePix(specPicture) || "800x800" } : {})
        }],
        errorInfo: {},
        suggestionInfo: {},
        readonlyFields: [],
        _originalIndex: index,
        skuPicture,
        skuQuality: item.quality || inferSkuQuality(item.displayName),
        skuPrice: item.price,
        salePropKey: `custom_-1-${valueByName[item.displayName]}`
      };
    });
    return {
      customSaleProp,
      sku,
      flattened: (payload?.skuDimensions || []).length > 1
    };
  }

  function buildDetailTemplate(images) {
    const uploaded = Array.isArray(images) ? images : [];
    return {
      groups: uploaded.map((image, index) => {
        const width = Number(image?.width) || 800;
        const height = Number(image?.height) || 800;
        const displayHeight = Math.min(960, Math.max(1, Math.round((620 * height) / width)));
        const id = `ph-${Date.now()}-${index}`;
        return {
          type: "group",
          level: 1,
          bizCode: 0,
          groupId: `group-${id}`,
          id: `group-${id}`,
          propertyPanelVisible: true,
          hide: false,
          boxStyle: { "background-color": "#ffffff", width: 620, height: displayHeight },
          groupName: "模块",
          scenario: "wde",
          bizName: "图文模块",
          position: "middle",
          components: [{
            type: "component",
            componentType: "pic",
            componentName: "图片组件",
            componentId: `component-${id}`,
            groupId: `group-${id}`,
            level: 2,
            sellerEditable: true,
            selected: false,
            isEdit: false,
            clipType: "rect",
            picMeta: {
              size: Number(image?.size) || 0,
              width,
              height,
              id: Number(image?.fileId) || 0
            },
            boxStyle: {
              rotate: 0,
              "z-index": 0,
              top: 0,
              left: 0,
              width: 620,
              height: displayHeight,
              "background-image": image.url
            },
            imgStyle: { top: 0, left: 0, width: 620, height: displayHeight }
          }]
        };
      }),
      sellergroups: []
    };
  }

  function parseUploadResponse(value, sourceUrl = "") {
    const body = typeof value === "string" ? JSON.parse(value) : value || {};
    const data = body.data?.model || body.data || body.model || body.object || body;
    const url = canonicalImageUrl(data.url || data.picUrl || data.imageUrl || data.location || "");
    if (!url) throw new Error("upload_response_missing_url");
    const [pixWidth, pixHeight] = text(data.pix).split("x").map(Number);
    return {
      sourceUrl: canonicalImageUrl(sourceUrl),
      url,
      fileId: data.fileId || data.id || data.pictureId || "",
      width: Number(data.width || data.picWidth || pixWidth) || 0,
      height: Number(data.height || data.picHeight || pixHeight) || 0,
      size: Number(data.size || data.fileSize) || 0,
      name: text(data.name || data.fileName)
    };
  }

  function pickBrandOptionLabel(labels, brandValue) {
    const list = (Array.isArray(labels) ? labels : []).map((label) => text(label)).filter(Boolean);
    if (!list.length) return "";
    const wanted = normalizeName(brandValue);
    if (wanted) {
      const exact = list.find((label) => normalizeName(label) === wanted);
      if (exact) return exact;
      const partial = list.find((label) => {
        const current = normalizeName(label);
        return current && (current.includes(wanted) || wanted.includes(current));
      });
      if (partial) return partial;
    }
    // 找不到匹配品牌时回退“无品牌/无注册商标”，避免必填项阻塞发布流程。
    return list.find((label) => /无品牌|无注册商标/.test(label)) || "";
  }

  const SKU_DOM_REWRITE_ISSUES = Object.freeze([
    "sku_dom_missing",
    "sku_dom_values_mismatch",
    "sku_dom_images_missing",
    "sku_dom_classification_missing",
    "sku_values_missing",
    "sku_images_missing",
    "sku_classification_missing",
    "sku_search_image_ratio_invalid"
  ]);

  function skuDomRewriteIssues(verification) {
    const issues = Array.isArray(verification?.issues) ? verification.issues : [];
    return issues.filter((issue) => SKU_DOM_REWRITE_ISSUES.includes(issue));
  }

  function shouldSkipSkuDomRewrite(verification) {
    return Boolean(verification?.renderedSkus?.ok) && skuDomRewriteIssues(verification).length === 0;
  }

  function isDraftBoxFullError(errorText) {
    return /draft_box_full|草稿箱.*(?:最大保存\s*10\s*条|已满|满\s*10|删除不用的草稿)/i
      .test(text(errorText));
  }

  function isManualRetryBlocked(errorText) {
    return /验证码|风控|滑块|安全验证|登录|登陆|人工|手动|新增品牌|图片上传失败|上传失败|草稿箱.*(?:满|最大保存)|draft_box_full|captcha|risk|login/i
      .test(text(errorText));
  }

  function autoRetryDelay(errorText) {
    const current = text(errorText);
    if (/sku_dom_missing|销售规格|规格表格|新增规格/.test(current)) return 2500;
    if (/missing_draft_id|draft|草稿/.test(current)) return 3000;
    if (/超时|timeout/i.test(current)) return 4000;
    return 2000;
  }

  function planPublishAutoRetry(runtime = {}, options = {}) {
    const error = text(options.error || runtime.lastError);
    const phase = text(options.phase || runtime.phase || "unknown") || "unknown";
    const maxTotal = Number(options.maxTotal ?? 8);
    const maxPerKey = Number(options.maxPerKey ?? 3);
    const autoRetry = runtime.autoRetry && typeof runtime.autoRetry === "object"
      ? runtime.autoRetry
      : {};
    const byKey = autoRetry.byKey && typeof autoRetry.byKey === "object"
      ? autoRetry.byKey
      : {};
    const total = Number(autoRetry.total || 0);

    if (!error) return { shouldRetry: false, reason: "missing_error" };
    if (isManualRetryBlocked(error)) {
      return { shouldRetry: false, reason: "manual_intervention_required", phase, error };
    }
    const normalized = normalizeName(error).replace(/\d+/g, "#").slice(0, 160) || "error";
    const key = `${phase}:${normalized}`;
    const count = Number(byKey[key] || 0);
    if (count >= maxPerKey) {
      return { shouldRetry: false, reason: "max_retry_per_error", key, phase, error, count, total };
    }
    if (total >= maxTotal) {
      return { shouldRetry: false, reason: "max_retry_total", key, phase, error, count, total };
    }
    return {
      shouldRetry: true,
      reason: "recoverable_pause",
      key,
      phase,
      error,
      count,
      total,
      nextCount: count + 1,
      nextTotal: total + 1,
      delayMs: autoRetryDelay(error)
    };
  }

  function markPublishAutoRetryScheduled(runtime = {}, plan = {}) {
    if (!plan.shouldRetry || !plan.key) return runtime.autoRetry || {};
    const previous = runtime.autoRetry && typeof runtime.autoRetry === "object"
      ? runtime.autoRetry
      : {};
    const byKey = { ...(previous.byKey || {}) };
    byKey[plan.key] = Number(byKey[plan.key] || 0) + 1;
    const now = Date.now();
    runtime.autoRetry = {
      ...previous,
      total: Number(previous.total || 0) + 1,
      byKey,
      pending: true,
      scheduledAt: now,
      nextAt: now + Number(plan.delayMs || 0),
      delayMs: Number(plan.delayMs || 0),
      lastKey: plan.key,
      lastReason: plan.reason || "recoverable_pause",
      lastError: plan.error || "",
      lastPhase: plan.phase || ""
    };
    return runtime.autoRetry;
  }
  function verifyPublishModel(model, payload) {
    const form = model?.models?.formValues || model?.formValues || {};
    const components = model?.models?.components || model?.components || {};
    const issues = [];
    if (text(form.title) !== text(payload?.title)) issues.push("title_mismatch");
    if (money(form.price) !== money(payload?.price)) issues.push("price_mismatch");
    if (stock(form.quantity) !== stock(payload?.stockTotal)) issues.push("stock_mismatch");
    if ((payload?.skus || []).length && (form.sku || []).length !== payload.skus.length) {
      issues.push("sku_count_mismatch");
    }
    if ((payload?.skus || []).length) {
      // SKU 规格值可能体现在 customSaleProp.items（我们注入的模型）或各 SKU 行的 props
      // （服务端回显的草稿结构可能不同），两者皆空才算“规格值缺失”。
      // 不能用“规格值个数 < SKU 行数”判断：行数 ≥ 值数（重名/多规格时行数更多）属正常，会误报。
      const customItems = (form.customSaleProp || [])
        .flatMap((prop) => Array.isArray(prop?.items) ? prop.items : []);
      const skuRowValues = (form.sku || [])
        .flatMap((row) => Array.isArray(row?.props) ? row.props : [])
        .filter((prop) => text(prop?.text) || prop?.value != null);
      if (!customItems.length && !skuRowValues.length) issues.push("sku_values_missing");
      const expectedSkuImages = payload.skus.filter((sku) => canonicalImageUrl(sku?.image));
      if (expectedSkuImages.length) {
        const hasAllSkuImages = payload.skus.every((expected, index) => {
          if (!canonicalImageUrl(expected?.image)) return true;
          const row = form.sku?.[index] || {};
          return (
            (Array.isArray(row.skuPicture) && row.skuPicture.some((image) => canonicalImageUrl(image?.url))) ||
            canonicalImageUrl(row.skuImage?.url || row.skuImage) ||
            (row.props || []).some((prop) => canonicalImageUrl(prop?.img))
          );
        });
        if (!hasAllSkuImages) issues.push("sku_images_missing");
      }
      const expectedSkuClassifications = payload.skus.filter((sku) => sku?.quality?.value);
      if (expectedSkuClassifications.length && !payload.skus.every((expected, index) =>
        !expected?.quality?.value || text(form.sku?.[index]?.skuQuality?.value)
      )) {
        issues.push("sku_classification_missing");
      }
    }
    const imageValues = [
      Array.isArray(form.images) ? form.images : form.images?.["1:1"],
      form.mainImagesGroup?.images,
      Array.isArray(form.threeToFourImages)
        ? form.threeToFourImages
        : form.threeToFourImages?.["1:1"]
    ].find((value) => Array.isArray(value) && value.length) || [];
    if ((payload?.mainImages || []).length && !imageValues.length) issues.push("main_images_missing");
    // 新版淘宝把 1:1 主图（mainImagesGroup）单列为必填项：仅填 3:4 主图无法通过页面校验。
    // 当页面存在必填的 mainImagesGroup 组件、且我们有任意主图来源（PC 或手机）时，
    // 单独校验它确已填充，避免“自动化通过但页面报 1:1主图不能为空”的假成功。
    const requiresOneToOne = Boolean(components.mainImagesGroup?.props?.required);
    const hasMainSource =
      (payload?.mainImages || []).length || (payload?.mobileImages || []).length;
    if (requiresOneToOne && hasMainSource) {
      const oneToOneImages = form.mainImagesGroup?.images;
      if (!Array.isArray(oneToOneImages) || !oneToOneImages.length) {
        issues.push("one_to_one_main_images_missing");
      } else if (oneToOneImages.some((image) => knownNonSquareImage(image))) {
        issues.push("main_image_ratio_invalid");
      }
    }
    const catProp = form.catProp || {};
    if (payload?.baseAttributes?.品牌 && !catProp["p-20000"]) issues.push("brand_missing");
    if (payload?.baseAttributes?.型号 && !text(catProp["p-20000~1"])) issues.push("model_missing");
    const expectedDetailCount = (payload?.detailImages || []).length;
    if (expectedDetailCount || (payload?.detailText || []).length) {
      let detailTemplate = null;
      try {
        detailTemplate = JSON.parse(
          form.descRepublicOfSell?.descPageCommitParam?.templateContent || ""
        );
      } catch (_) {
        detailTemplate = null;
      }
      const templateGroups = Array.isArray(detailTemplate?.groups)
        ? detailTemplate.groups
        : [];
      const wirelessCount = Array.isArray(form.wirelessDesc) ? form.wirelessDesc.length : 0;
      const descImageCount = (text(form.desc).match(/<img\b/gi) || []).length;
      const actualDetailCount = Math.max(templateGroups.length, wirelessCount, descImageCount);
      if (!actualDetailCount) issues.push("detail_missing");
      else if (expectedDetailCount && actualDetailCount < expectedDetailCount) {
        issues.push("detail_count_mismatch");
      }
    }
    return { ok: issues.length === 0, issues };
  }

  return {
    PAYLOAD_VERSION,
    text,
    normalizeName,
    canonicalImageUrl,
    uniqueImages,
    money,
    stock,
    deepFreeze,
    flattenParameters,
    normalizeDimensions,
    inferSkuQuality,
    normalizeSkus,
    resolvePublishEntry,
    buildPublishPayload,
    matchAttributeValue,
    stableNegativeId,
    buildCustomSkuModel,
    buildDetailTemplate,
    parseUploadResponse,
    pickBrandOptionLabel,
    skuDomRewriteIssues,
    shouldSkipSkuDomRewrite,
    isDraftBoxFullError,
    planPublishAutoRetry,
    markPublishAutoRetryScheduled,
    verifyPublishModel
  };
});





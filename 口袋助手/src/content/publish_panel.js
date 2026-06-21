(function () {
  "use strict";
  if (window.__PH_PUBLISH_PANEL_LOADED__) return;
  window.__PH_PUBLISH_PANEL_LOADED__ = true;

  const PH = window.__PH;
  const Core = window.__PHPublishCore;
  if (!PH || !Core || !["taobao_publish_page", "taobao_draft_page"].includes(PH.detectPageType())) {
    return;
  }

  const CHANNEL = "PH_PUBLISH_BRIDGE_V1";
  const STEP_ORDER = [
    ["initialize", "初始化"],
    ["main_images", "主图上传"],
    ["basic_fields", "填充基本属性"],
    ["sku_fields", "填充sku属性"],
    ["logistics", "物流数据选择"],
    ["complete", "搬家任务完成"]
  ];

  let root;
  let task;
  let config;
  let payload;
  let running = false;
  let requestSequence = 0;
  const pending = new Map();
  let autoRetryTimer = null;

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    const message = event.data;
    if (!message || message.channel !== CHANNEL || message.direction !== "response") return;
    const entry = pending.get(message.requestId);
    if (!entry) return;
    pending.delete(message.requestId);
    window.clearTimeout(entry.timer);
    if (message.ok) entry.resolve(message.result);
    else entry.reject(new Error(message.error || "发布页桥接执行失败"));
  });

  function bridge(action, actionPayload = {}, timeout = 90000) {
    const requestId = `ph-${Date.now()}-${++requestSequence}`;
    return new Promise((resolve, reject) => {
      const timer = window.setTimeout(() => {
        pending.delete(requestId);
        reject(new Error(`${action} 执行超时`));
      }, timeout);
      pending.set(requestId, { resolve, reject, timer });
      window.postMessage({
        channel: CHANNEL,
        direction: "request",
        requestId,
        action,
        payload: actionPayload
      }, "*");
    });
  }

  async function navigate(url = location.href) {
    await bridge("NAVIGATE", { url }, 10000);
  }

  function runtime() {
    task.publishRuntime ||= {};
    task.publishRuntime.checkpoints ||= {};
    task.publishRuntime.uploadedAssets ||= [];
    task.publishRuntime.unresolvedFields ||= [];
    task.publishRuntime.attempt ||= 0;
    return task.publishRuntime;
  }

  async function persist(patch = {}) {
    Object.assign(task, patch, { updatedAt: Date.now() });
    await PH.writeStorage({
      phMoveTask: task,
      phMoveTaskUpdatedAt: task.updatedAt,
      phMoveTaskRuntime: {
        status: task.status,
        phase: runtime().phase,
        updatedAt: task.updatedAt
      }
    });
    render();
  }

  async function setTaskStatus(status, phase, lastError = "") {
    task.status = status;
    runtime().phase = phase;
    runtime().lastError = lastError;
    await persist();
  }

  async function setStep(name, status, message = "") {
    runtime().checkpoints[name] = {
      status,
      message,
      updatedAt: Date.now()
    };
    await persist();
  }

  function stepStatusText(status) {
    return {
      pending: "等待",
      running: "处理中",
      success: "完成",
      warning: "需检查",
      failed: "失败"
    }[status] || "等待";
  }

  function render() {
    if (!root) {
      root = document.createElement("aside");
      root.id = PH.STATE_ROOT_ID;
      document.documentElement.appendChild(root);
    }
    const state = task?.publishRuntime || {};
    const checkpoints = state.checkpoints || {};
    root.innerHTML = `
      <div class="ph-state-header">
        <div class="ph-state-logo">PH</div>
        <div class="ph-state-title-wrap">
          <div class="ph-state-title">口袋助手自动填写</div>
          <div class="ph-state-sub">${PH.escapeHtml(task?.title || "等待商品任务")}</div>
        </div>
        <button class="ph-state-close" type="button" title="折叠">−</button>
      </div>
      <div class="ph-state-note">${PH.escapeHtml(noteText())}</div>
      <ol class="ph-state-steps">
        ${STEP_ORDER.map(([key, label]) => {
          const step = checkpoints[key] || { status: "pending", message: "" };
          const marker = step.status === "success" ? "✓" : step.status === "failed" ? "!" : "•";
          return `<li class="ph-state-step" data-status="${PH.escapeHtml(step.status)}">
            <span class="ph-step-marker">${marker}</span>
            <span class="ph-step-label">${label}</span>
            <span class="ph-step-status">${stepStatusText(step.status)}</span>
            ${step.message ? `<span class="ph-step-msg">${PH.escapeHtml(step.message)}</span>` : ""}
          </li>`;
        }).join("")}
      </ol>
      <div class="ph-state-actions">
        <button type="button" data-action="retry">${running ? "正在执行" : "重试失败步骤"}</button>
        <button type="button" data-action="inspect">查看采集数据</button>
      </div>
      <div class="ph-state-toast" role="status" aria-live="polite"></div>
    `;
    root.querySelector(".ph-state-close")?.addEventListener("click", () => {
      root.classList.toggle("is-collapsed");
    });
    root.querySelector('[data-action="retry"]')?.addEventListener("click", () => run());
    root.querySelector('[data-action="inspect"]')?.addEventListener("click", showPayload);
  }

  function noteText() {
    if (!task) return "未找到搬家任务，请先从商品详情页发起搬家。";
    if (task.status === PH.STATUS.NEEDS_USER_ACTION) {
      const state = runtime();
      const message = displayError(state.lastError || "存在需要人工处理的问题");
      if (state.autoRetry?.pending) {
        const seconds = Math.max(1, Math.ceil((Number(state.autoRetry.nextAt || 0) - Date.now()) / 1000));
        return `任务已暂停：${message}（${seconds} 秒后自动重试）`;
      }
      return `任务已暂停：${message}`;
    }
    if (task.status === PH.STATUS.NEEDS_USER_REVIEW) {
      if (runtime().draftSaveSkipped) {
        return "自动填写已完成，但草稿箱已满，未能保存新草稿；请人工检查后清理草稿并手动保存。不会自动提交宝贝。";
      }
      return "自动填写和草稿二次校验已完成，请人工检查。不会自动提交宝贝。";
    }
    return "正在自动填写发布表单。系统只保存草稿，不会自动提交宝贝。";
  }

  function displayError(error) {
    const text = String(error || "");
    if (/draft_box_full|草稿箱最大保存\s*10\s*条草稿/.test(text)) {
      return "草稿箱已满：淘宝最多保存 10 条草稿。当前页会继续完成自动填写；请人工检查后清理草稿并手动保存。";
    }
    return text || "存在需要人工处理的问题";
  }

  function clearAutoRetryTimer() {
    if (!autoRetryTimer) return;
    window.clearTimeout(autoRetryTimer);
    autoRetryTimer = null;
  }

  async function scheduleAutoRetry(error, phase) {
    clearAutoRetryTimer();
    const state = runtime();
    const errorText = String(error?.message || error || "");
    const plan = Core.planPublishAutoRetry(state, { error: errorText, phase });
    if (!plan.shouldRetry) {
      state.autoRetry = {
        ...(state.autoRetry || {}),
        pending: false,
        lastSkipReason: plan.reason,
        lastSkipError: errorText,
        lastSkipAt: Date.now()
      };
      await persist();
      return false;
    }

    Core.markPublishAutoRetryScheduled(state, plan);
    await persist();
    autoRetryTimer = window.setTimeout(async () => {
      autoRetryTimer = null;
      const current = runtime();
      if (current.autoRetry) current.autoRetry.pending = false;
      if (!running && task?.status === PH.STATUS.NEEDS_USER_ACTION) {
        await persist();
        run();
      }
    }, plan.delayMs);
    return true;
  }

  function basicFieldsSuccessMessage() {
    return payload?.detailImages?.length
      ? `基本属性和 ${payload.detailImages.length} 张宝贝详情图已写入`
      : "基本属性和详情已写入";
  }

  function isDraftBoxFullError(error) {
    return Core.isDraftBoxFullError?.(error?.message || error) || /draft_box_full/i.test(String(error?.message || error || ""));
  }

  async function finishCurrentPageWithoutDraftSave(source = "draft_box_full") {
    const state = runtime();
    const assets = groupAssets(state.uploadedAssets);
    state.draftSaveSkipped = true;
    state.draftSaveSkipReason = source;
    state.draftSkipRepairVersion = "brand_dom_v1";
    state.preloadRequested = false;
    state.awaitingDraftReload = false;
    state.awaitingPersistenceReload = false;
    state.lastError = "";
    await setTaskStatus(PH.STATUS.NEEDS_LOGISTICS_TEMPLATE, "draft_save_skipped_second_pass");
    await setStep("logistics", "running", "草稿箱已满，正在当前页继续填写物流和上架方式");

    await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
    await applyDomFieldsAndReconcile();
    let current = await bridge("VERIFY_FORM", { payload });
    state.verification = current;
    if (!Core.shouldSkipSkuDomRewrite(current)) {
      const restored = await bridge("APPLY_DOM_SKUS", { payload, assets }, 60000);
      current = await bridge("VERIFY_FORM", { payload });
      state.verification = current;
      const unresolvedRenderedSkus = Core.skuDomRewriteIssues(current);
      if (unresolvedRenderedSkus.length) {
        throw new Error(`销售规格表格恢复失败：${unresolvedRenderedSkus.join(", ")}`);
      }
      await setStep(
        "sku_fields",
        "success",
        `已显示 ${restored.rowCount || payload.skus.length || 1} 个销售规格`
      );
    } else {
      await setStep(
        "sku_fields",
        "success",
        `已显示 ${current.renderedSkus?.rowCount || payload.skus.length || 1} 个销售规格，跳过重复重写`
      );
    }

    const second = await bridge("APPLY_SECOND_PASS", { payload });
    if (!second.freightTemplate || !second.deliveryTime || !second.listingMethod) {
      throw new Error(`物流二次填写不完整：${JSON.stringify(second)}`);
    }
    await setStep("logistics", "success", "物流和上架方式已填写");
    await verifyOrPause("current_page_verified_without_draft");
    state.preloadRequested = false;
    state.awaitingDraftReload = false;
    state.awaitingPersistenceReload = false;
    state.lastError = "";
    await setStep("complete", "warning", "草稿箱已满，当前页填写完成但未保存草稿");
    await setTaskStatus(PH.STATUS.NEEDS_USER_REVIEW, "needs_user_review");
  }

  async function saveDraftOrFinishCurrentPage(context) {
    try {
      return await bridge("SAVE_DRAFT", {}, 60000);
    } catch (error) {
      if (!isDraftBoxFullError(error)) throw error;
      await finishCurrentPageWithoutDraftSave(context || "draft_box_full");
      return null;
    }
  }

  function showPayload() {
    document.querySelector(".ph-state-modal")?.remove();
    const modal = document.createElement("div");
    modal.className = "ph-state-modal";
    modal.innerHTML = `<div class="ph-state-modal-inner">
      <header><strong>发布载荷与运行状态</strong><button class="ph-state-modal-close">关闭</button></header>
      <pre>${PH.escapeHtml(JSON.stringify({ payload, publishRuntime: task?.publishRuntime }, null, 2))}</pre>
    </div>`;
    modal.querySelector("button")?.addEventListener("click", () => modal.remove());
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.remove();
    });
    document.documentElement.appendChild(modal);
  }

  function uploadCacheKey(item) {
    const source = Core.canonicalImageUrl(item?.sourceUrl || item?.url);
    return `${item?.transform || "raw"}:${source}`;
  }

  function buildMediaPlan() {
    const byKey = new Map();
    const add = (url, options = {}) => {
      const canonical = Core.canonicalImageUrl(url);
      if (!canonical) return;
      const item = {
        url: canonical,
        sourceUrl: canonical,
        kind: options.kind || "shared",
        key: options.key || canonical,
        itemId: payload.sourceItemId,
        transform: options.transform || "",
        squareSize: options.squareSize || 800
      };
      item.assetKey = uploadCacheKey(item);
      if (byKey.has(item.assetKey)) return;
      byKey.set(item.assetKey, item);
    };
    payload.mainImages.forEach((url) => {
      add(url, { kind: "main" });
      add(url, { kind: "main_1_1", transform: "square_pad", squareSize: 1440 });
    });
    payload.mobileImages.forEach((url) => {
      add(url, { kind: "mobile" });
      if (!payload.mainImages.length) {
        add(url, { kind: "mobile_1_1", transform: "square_pad", squareSize: 1440 });
      }
    });
    payload.detailImages.forEach((url) => add(url));
    payload.skus.forEach((sku) => {
      add(sku.image, { kind: "shared", key: sku.sourceKey });
      add(sku.image, { kind: "sku_search", key: sku.sourceKey, transform: "square_pad", squareSize: 800 });
    });
    return Array.from(byKey.values());
  }

  function groupAssets(uploaded) {
    const rawBySource = new Map();
    const anySquareBySource = new Map();
    const mainSquareBySource = new Map();
    const mobileSquareBySource = new Map();
    const skuSquareBySource = new Map();
    uploaded.forEach((asset) => {
      const source = Core.canonicalImageUrl(asset.sourceUrl);
      if (!source) return;
      if (asset.transform === "square_pad") anySquareBySource.set(source, asset);
      if (asset.kind === "main_1_1") {
        mainSquareBySource.set(source, asset);
      } else if (asset.kind === "mobile_1_1") {
        mobileSquareBySource.set(source, asset);
      } else if (asset.transform === "square_pad" || asset.kind === "sku_search") {
        skuSquareBySource.set(source, asset);
      } else {
        rawBySource.set(source, asset);
      }
    });
    const resolveRaw = (url, kind, key = url) => {
      const asset = rawBySource.get(Core.canonicalImageUrl(url));
      return asset ? { ...asset, kind, key } : null;
    };
    const resolveSquare = (url, key = url) => {
      const source = Core.canonicalImageUrl(url);
      const asset = skuSquareBySource.get(source) || anySquareBySource.get(source);
      return asset ? { ...asset, kind: "skuSearch", key } : null;
    };
    const resolveMainSquare = (url, kind, key = url) => {
      const source = Core.canonicalImageUrl(url);
      const asset = mainSquareBySource.get(source) || anySquareBySource.get(source);
      return asset ? { ...asset, kind, key } : null;
    };
    const resolveMobileSquare = (url, kind, key = url) => {
      const source = Core.canonicalImageUrl(url);
      const asset = mobileSquareBySource.get(source) || anySquareBySource.get(source);
      return asset ? { ...asset, kind, key } : null;
    };
    return {
      main: payload.mainImages.map((url) => resolveRaw(url, "main")).filter(Boolean),
      mainSquare: payload.mainImages.map((url) => resolveMainSquare(url, "mainSquare")).filter(Boolean),
      mobile: payload.mobileImages.map((url) => resolveRaw(url, "mobile")).filter(Boolean),
      mobileSquare: payload.mobileImages.map((url) => resolveMobileSquare(url, "mobileSquare")).filter(Boolean),
      detail: payload.detailImages.map((url) => resolveRaw(url, "detail")).filter(Boolean),
      sku: payload.skus
        .map((sku) => resolveRaw(sku.image, "sku", sku.sourceKey))
        .filter(Boolean),
      skuSearch: payload.skus
        .map((sku) => resolveSquare(sku.image, sku.sourceKey))
        .filter(Boolean)
    };
  }

  function storePreloadPatch(assets) {
    localStorage.setItem("ph_publish_preload_v1", JSON.stringify({ payload, assets }));
  }

  async function uploadAssets() {
    const state = runtime();
    const existing = Array.isArray(state.uploadedAssets) ? state.uploadedAssets : [];
    const existingKeys = new Set(existing.map(uploadCacheKey));
    const remaining = buildMediaPlan().filter((item) => !existingKeys.has(uploadCacheKey(item)));
    if (!remaining.length) return groupAssets(existing);

    const result = await bridge("UPLOAD_MEDIA", { items: remaining }, 10 * 60 * 1000);
    state.uploadedAssets = [
      ...existing,
      ...(result.uploaded || []).filter((asset) => !existingKeys.has(uploadCacheKey(asset)))
    ];
    await persist();
    if ((result.failed || []).length) {
      const error = result.failed.map((item) => item.error).join("；");
      throw new Error(`有 ${result.failed.length} 张图片上传失败：${error}`);
    }
    return groupAssets(state.uploadedAssets);
  }

  async function verifyOrPause(phase, options = {}) {
    const verification = await bridge("VERIFY_FORM", { payload, options });
    runtime().verification = verification;
    const resolved = new Set((verification.resolvedFields || []).map((label) => Core.normalizeName(label)));
    runtime().unresolvedFields = (runtime().unresolvedFields || [])
      .filter((label) => !resolved.has(Core.normalizeName(label)));
    if (!runtime().unresolvedFields.length) {
      await setStep("basic_fields", "success", basicFieldsSuccessMessage());
    }
    if (!verification.ok) {
      throw new Error(`表单反向校验未通过：${verification.issues.join(", ")}`);
    }
    runtime().phase = phase;
    await persist();
    return verification;
  }

  async function applyDomFieldsAndReconcile() {
    const result = await bridge("APPLY_DOM_FIELDS", { payload });
    const resolved = new Set((result.resolvedFields || []).map((label) => Core.normalizeName(label)));
    runtime().unresolvedFields = (runtime().unresolvedFields || [])
      .filter((label) => !resolved.has(Core.normalizeName(label)));
    if (!runtime().unresolvedFields.length) {
      await setStep("basic_fields", "success", basicFieldsSuccessMessage());
    }
    return result;
  }

  async function firstPass() {
    await setTaskStatus(PH.STATUS.INITIALIZING, "initializing");
    await setStep("initialize", "running", "等待淘宝发布模型");
    runtime().schema = await bridge("GET_MODEL_SCHEMA");
    await setStep("initialize", "success", "发布模型已就绪");

    await setTaskStatus(PH.STATUS.UPLOADING_MAIN_IMAGES, "uploading_media");
    await setStep("main_images", "running", "上传主图、详情图和 SKU 图");
    const assets = await uploadAssets();
    await setStep("main_images", "success", `已准备 ${runtime().uploadedAssets.length} 张真实素材`);

    if (payload.video) {
      const video = await bridge("UPLOAD_VIDEO", { video: payload.video });
      runtime().video = video;
      await persist();
    }

    await setTaskStatus(PH.STATUS.FILLING_BASIC_FIELDS, "applying_model");
    await setStep("basic_fields", "running", "写入标题、类目属性和详情");
    const applied = await bridge("APPLY_MODEL_PATCH", { payload, assets });
    runtime().unresolvedFields = applied.unresolvedFields || [];
    await setStep(
      "basic_fields",
      runtime().unresolvedFields.length ? "warning" : "success",
      runtime().unresolvedFields.length
        ? `未精确匹配：${runtime().unresolvedFields.join("、")}`
        : "基本属性和详情已写入"
    );
    await setStep(
      "sku_fields",
      applied.flattenedSkuDimensions ? "warning" : "success",
      applied.flattenedSkuDimensions
        ? `已保留 ${payload.skus.length} 个真实组合，并折叠为“商品规格”`
        : `已写入 ${payload.skus.length || 1} 个销售规格`
    );

    await setTaskStatus(PH.STATUS.CHECKING_ERRORS, "verifying_first_pass");
    await verifyOrPause("first_pass_verified", { requireRenderedSkus: false });

    runtime().preloadRequested = true;
    runtime().preloadReloadCount = (runtime().preloadReloadCount || 0) + 1;
    storePreloadPatch(assets);
    await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "preloading_model");
    await navigate();
  }

  async function savePreloadedDraft() {
    await setTaskStatus(PH.STATUS.CHECKING_ERRORS, "verifying_preloaded_model");
    await setStep("initialize", "success", "淘宝组件挂载前模型已注入");
    const assets = groupAssets(runtime().uploadedAssets);
    await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
    await applyDomFieldsAndReconcile();
    await bridge("APPLY_DOM_SKUS", { payload, assets });
    await verifyOrPause("preloaded_model_verified");
    runtime().preloadRequested = false;
    storePreloadPatch(assets);
    await setTaskStatus(PH.STATUS.SAVING_DRAFT, "saving_draft");
    const draft = await saveDraftOrFinishCurrentPage("preloaded_draft_box_full");
    if (!draft) return;
    runtime().draftId = draft.draftId || runtime().draftId || "";
    runtime().awaitingDraftReload = true;
    runtime().reloadCount = (runtime().reloadCount || 0) + 1;
    task.targetDraftUrl = draft.draftUrl || draft.after || location.href;
    await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_draft");
    await navigate(draft.draftUrl || location.href);
  }

  async function secondPass() {
    await setTaskStatus(PH.STATUS.NEEDS_LOGISTICS_TEMPLATE, "second_pass");
    await setStep("initialize", "success", "草稿已重新载入");
    await setStep("logistics", "running", "选择运费模板、48 小时发货和放入仓库");
    const assets = groupAssets(runtime().uploadedAssets);
    await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
    await applyDomFieldsAndReconcile();
    const skuVerification = await bridge("VERIFY_FORM", { payload });
    runtime().verification = skuVerification;
    if (Core.shouldSkipSkuDomRewrite(skuVerification)) {
      await setStep(
        "sku_fields",
        "success",
        `已显示 ${skuVerification.renderedSkus?.rowCount || payload.skus.length || 1} 个销售规格，跳过重复重写`
      );
    } else {
      await bridge("APPLY_DOM_SKUS", { payload, assets });
    }
    const second = await bridge("APPLY_SECOND_PASS", { payload });
    if (!second.freightTemplate || !second.deliveryTime || !second.listingMethod) {
      throw new Error(`物流二次填写不完整：${JSON.stringify(second)}`);
    }
    await setStep("logistics", "success", "物流和上架方式已填写");
    await verifyOrPause("second_pass_verified");
    const draftState = await bridge("GET_DRAFT_STATE");
    if (!draftState.draftId) {
      const created = await saveDraftOrFinishCurrentPage("second_pass_draft_box_full");
      if (!created) return;
      runtime().draftId = created.draftId || "";
      runtime().awaitingDraftReload = true;
      task.targetDraftUrl = created.draftUrl;
      await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_draft");
      await navigate(created.draftUrl || location.href);
      return;
    }
    const nativeDraft = await saveDraftOrFinishCurrentPage("native_draft_box_full");
    if (!nativeDraft) return;
    runtime().draftId = nativeDraft.draftId || runtime().draftId || draftState.draftId;
    // 淘宝详情编辑器有独立内部状态，原生保存可能把已注入的详情重新序列化为空。
    // 获取原生请求基线和 XSRF token 后再次注入，再由草稿接口持久化真实详情。
    await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
    const draft = await bridge("UPDATE_DRAFT_DIRECT", {
      fields: [
        "title", "catProp", "tbExtractWay", "tmDeliveryTime", "startTime",
        "images", "mainImagesGroup", "threeToFourImages",
        "saleProp", "customSaleProp", "sku", "price", "quantity",
        "desc", "wirelessDesc", "descRepublicOfSell"
      ]
    }, 60000);
    runtime().draftId = draft.draftId || runtime().draftId || "";
    runtime().preloadRequested = false;
    runtime().awaitingDraftReload = false;
    runtime().awaitingPersistenceReload = true;
    runtime().persistenceReloadCount = (runtime().persistenceReloadCount || 0) + 1;
    runtime().lastError = "";
    await setStep("complete", "success", "已进入人工检查阶段");
    await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_persisted_draft");
    await navigate(draft.draftUrl || location.href);
  }

  async function verifyPersistedDraft() {
    await setTaskStatus(PH.STATUS.CHECKING_ERRORS, "verifying_persisted_draft");
    await setStep("initialize", "success", "服务端草稿已重新载入");
    let current = await bridge("VERIFY_FORM", { payload });
    const skuPersistenceIssues = Core.skuDomRewriteIssues(current);
    const missingRenderedSkus = skuPersistenceIssues.length > 0;
    const needsSkuImageRepair = (current.issues || []).some((issue) =>
      issue === "sku_search_image_ratio_invalid" ||
      issue === "sku_dom_images_missing" ||
      issue === "sku_images_missing"
    );
    if (missingRenderedSkus) {
      await setStep(
        "sku_fields",
        "running",
        needsSkuImageRepair
          ? "SKU 搜索主图缺失或比例不符合 1:1，正在生成方图并重新填充"
          : "草稿销售规格未显示，正在恢复淘宝原生规格表格"
      );
      const assets = needsSkuImageRepair ? await uploadAssets() : groupAssets(runtime().uploadedAssets);
      const restored = await bridge("APPLY_DOM_SKUS", { payload, assets }, 60000);
      current = await bridge("VERIFY_FORM", { payload });
      const unresolvedRenderedSkus = Core.skuDomRewriteIssues(current);
      if (unresolvedRenderedSkus.length) {
        throw new Error(`销售规格表格恢复失败：${unresolvedRenderedSkus.join(", ")}`);
      }
      await setStep(
        "sku_fields",
        "success",
        `已显示 ${restored.rowCount || payload.skus.length} 个销售规格`
      );
    }
    if (missingRenderedSkus && (runtime().skuRepairReloadCount || 0) < 2) {
      await bridge("SAVE_DRAFT", {}, 60000);
      const draft = await bridge("UPDATE_DRAFT_DIRECT", {
        fields: ["saleProp", "customSaleProp", "sku", "price", "quantity"]
      }, 60000);
      runtime().draftId = draft.draftId || runtime().draftId || "";
      runtime().skuRepairReloadCount = (runtime().skuRepairReloadCount || 0) + 1;
      runtime().awaitingPersistenceReload = true;
      await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_repaired_sku");
      await navigate(draft.draftUrl || location.href);
      return;
    }
    const mainImageRatioIssues = (current.issues || [])
      .filter((issue) => issue === "main_image_ratio_invalid");
    if (mainImageRatioIssues.length && (runtime().mainImageRepairReloadCount || 0) < 2) {
      await setStep("main_images", "running", "1:1 主图比例异常，正在生成方图并重新填充");
      const assets = await uploadAssets();
      await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
      const repaired = await bridge("VERIFY_FORM", { payload });
      const unresolvedMainImages = (repaired.issues || [])
        .filter((issue) => issue === "main_image_ratio_invalid" || issue === "one_to_one_main_images_missing");
      if (!unresolvedMainImages.length) {
        await bridge("SAVE_DRAFT", {}, 60000);
        const draft = await bridge("UPDATE_DRAFT_DIRECT", {
          fields: ["images", "mainImagesGroup", "threeToFourImages"]
        }, 60000);
        runtime().draftId = draft.draftId || runtime().draftId || "";
        runtime().mainImageRepairReloadCount = (runtime().mainImageRepairReloadCount || 0) + 1;
        runtime().awaitingPersistenceReload = true;
        await setStep("main_images", "running", "1:1 主图已修复，正在确认草稿持久化");
        await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_repaired_main_images");
        await navigate(draft.draftUrl || location.href);
        return;
      }
    }
    const missingCategoryAttributes = (current.issues || [])
      .filter((issue) => issue === "brand_missing" || issue === "model_missing");
    if (missingCategoryAttributes.length && (runtime().categoryRepairReloadCount || 0) < 2) {
      const assets = groupAssets(runtime().uploadedAssets);
      await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
      await applyDomFieldsAndReconcile();
      const repaired = await bridge("VERIFY_FORM", { payload });
      const unresolvedCategoryAttributes = (repaired.issues || [])
        .filter((issue) => issue === "brand_missing" || issue === "model_missing");
      if (!unresolvedCategoryAttributes.length) {
        await bridge("SAVE_DRAFT", {}, 60000);
        const draft = await bridge("UPDATE_DRAFT_DIRECT", {
          fields: ["title", "catProp"]
        }, 60000);
        runtime().draftId = draft.draftId || runtime().draftId || "";
        runtime().categoryRepairReloadCount = (runtime().categoryRepairReloadCount || 0) + 1;
        runtime().awaitingPersistenceReload = true;
        await setStep("basic_fields", "running", "类目属性已修复，正在确认草稿持久化");
        await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_repaired_category");
        await navigate(draft.draftUrl || location.href);
        return;
      }
    }
    const missingDetails = (current.issues || [])
      .filter((issue) => issue === "detail_missing" || issue === "detail_count_mismatch");
    if (missingDetails.length && (runtime().detailRepairReloadCount || 0) < 2) {
      const assets = groupAssets(runtime().uploadedAssets);
      await setStep("basic_fields", "running", "草稿宝贝详情未显示，正在恢复真实详情图");
      await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
      const repaired = await bridge("VERIFY_FORM", { payload });
      const unresolvedDetails = (repaired.issues || [])
        .filter((issue) => issue === "detail_missing" || issue === "detail_count_mismatch");
      if (!unresolvedDetails.length) {
        await bridge("SAVE_DRAFT", {}, 60000);
        await bridge("APPLY_MODEL_PATCH", { payload, assets, options: { preserveSku: true } });
        const draft = await bridge("UPDATE_DRAFT_DIRECT", {
          fields: ["desc", "wirelessDesc", "descRepublicOfSell"]
        }, 60000);
        runtime().draftId = draft.draftId || runtime().draftId || "";
        runtime().detailRepairReloadCount = (runtime().detailRepairReloadCount || 0) + 1;
        runtime().awaitingPersistenceReload = true;
        await setTaskStatus(PH.STATUS.RELOADING_DRAFT, "reloading_repaired_detail");
        await navigate(draft.draftUrl || location.href);
        return;
      }
    }
    await verifyOrPause("persisted_draft_verified");
    runtime().preloadRequested = false;
    runtime().awaitingDraftReload = false;
    runtime().awaitingPersistenceReload = false;
    runtime().categoryRepairReloadCount = 0;
    runtime().detailRepairReloadCount = 0;
    runtime().skuRepairReloadCount = 0;
    runtime().mainImageRepairReloadCount = 0;
    runtime().lastError = "";
    await setStep(
      "main_images",
      "success",
      `1:1 主图已校验，已准备 ${runtime().uploadedAssets.length} 张真实素材`
    );
    await setStep("basic_fields", "success", basicFieldsSuccessMessage());
    await setStep(
      "sku_fields",
      "success",
      `已显示 ${payload.skus.length || 1} 个销售规格，SKU 图片和分类已校验`
    );
    await setStep("complete", "success", "已进入人工检查阶段");
    await setTaskStatus(PH.STATUS.NEEDS_USER_REVIEW, "needs_user_review");
  }

  async function run() {
    if (running || !task) return;
    clearAutoRetryTimer();
    running = true;
    const state = runtime();
    state.attempt += 1;
    state.lastError = "";
    if (state.autoRetry) state.autoRetry.pending = false;
    render();
    try {
      const entry = Core.resolvePublishEntry(runtime(), PH.detectPageType());
      if (entry === "preload_verify") {
        await savePreloadedDraft();
      } else if (entry === "second_pass") {
        await secondPass();
      } else if (entry === "persistence_verify" || entry === "review") {
        if (entry === "review" && runtime().draftSaveSkipped) {
          if ((runtime().unresolvedFields || []).length || runtime().draftSkipRepairVersion !== "brand_dom_v1") {
            await finishCurrentPageWithoutDraftSave("review_retry_without_draft");
          }
          return;
        }
        await verifyPersistedDraft();
      } else if (entry === "first_pass" && task.status !== PH.STATUS.NEEDS_USER_REVIEW) {
        await firstPass();
      }
    } catch (error) {
      const phase = runtime().phase || "unknown";
      const errorText = String(error?.message || error);
      const step =
        phase.includes("upload") ? "main_images" :
        phase.includes("second") || phase.includes("logistics") ? "logistics" :
        phase.includes("sku") ? "sku_fields" :
        phase.includes("initial") ? "initialize" :
        "basic_fields";
      await setStep(step, "failed", displayError(errorText));
      await setTaskStatus(PH.STATUS.NEEDS_USER_ACTION, phase, errorText);
      await scheduleAutoRetry(error, phase);
      console.error("[PH publish]", error);
    } finally {
      running = false;
      render();
    }
  }

  async function initialize() {
    const stored = await PH.readStorage(["phMoveTask", "phConfig"]);
    task = stored.phMoveTask || null;
    config = stored.phConfig || {};
    render();
    if (!task) return;
    payload = Core.buildPublishPayload(task, config);
    task.publishPayload = payload;
    await persist();
    window.setTimeout(run, 500);
  }

  initialize().catch((error) => console.error("[PH publish init]", error));
})();







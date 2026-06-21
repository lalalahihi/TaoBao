(function () {
  "use strict";
  if (window.__PH_PUBLISH_BRIDGE_LOADED__) return;
  if (!/\/sell\/v2\/(publish|draft)\.htm$/.test(location.pathname)) return;
  window.__PH_PUBLISH_BRIDGE_LOADED__ = true;

  const CHANNEL = "PH_PUBLISH_BRIDGE_V1";
  const PRELOAD_KEY = "ph_publish_preload_v1";
  const Core = window.__PHPublishCore;
  const modelSlots = new Set(["Json", "Json2"]);
  const beforeUnloadListeners = new Map();
  const nativeWindowAddEventListener = window.addEventListener;
  const nativeWindowRemoveEventListener = window.removeEventListener;
  let suppressNextBeforeUnload = false;
  let preloadPatch = null;
  let preloadResult = null;
  let lastDraftSave = null;
  let lastDraftRequest = null;
  try {
    preloadPatch = JSON.parse(localStorage.getItem(PRELOAD_KEY) || "null");
    if (preloadPatch) localStorage.removeItem(PRELOAD_KEY);
  } catch (_) {
    preloadPatch = null;
  }

  function respond(requestId, ok, result, error) {
    window.postMessage({
      channel: CHANNEL,
      direction: "response",
      requestId,
      ok,
      result: result == null ? null : result,
      error: error ? String(error?.message || error) : ""
    }, "*");
  }

  function installModelObserver(name) {
    const current = Object.getOwnPropertyDescriptor(window, name);
    if (current) return;
    let value;
    Object.defineProperty(window, name, {
      configurable: true,
      enumerable: true,
      get() {
        return value;
      },
      set(next) {
        value = next;
        if (preloadPatch?.payload) {
          try {
            preloadResult = applyModelPatch(preloadPatch.payload, preloadPatch.assets || {});
          } catch (error) {
            preloadResult = { error: String(error?.message || error) };
          }
        }
        window.postMessage({ channel: CHANNEL, direction: "event", event: "MODEL_READY", name }, "*");
      }
    });
  }

  window.addEventListener = function (type, listener, options) {
    if (type === "beforeunload" && listener) beforeUnloadListeners.set(listener, options);
    return nativeWindowAddEventListener.call(this, type, listener, options);
  };
  window.removeEventListener = function (type, listener, options) {
    if (type === "beforeunload" && listener) beforeUnloadListeners.delete(listener);
    return nativeWindowRemoveEventListener.call(this, type, listener, options);
  };
  nativeWindowAddEventListener.call(window, "beforeunload", (event) => {
    if (!suppressNextBeforeUnload) return;
    suppressNextBeforeUnload = false;
    event.stopImmediatePropagation();
  }, true);

  modelSlots.forEach(installModelObserver);

  function requestBodyAsParams(body) {
    if (body instanceof URLSearchParams) return new URLSearchParams(body);
    if (typeof body === "string") return new URLSearchParams(body);
    return null;
  }

  function normalizeRequestHeaders(headers) {
    if (!headers) return {};
    if (typeof Headers !== "undefined" && headers instanceof Headers) {
      return Object.fromEntries(headers.entries());
    }
    if (Array.isArray(headers)) {
      return Object.fromEntries(headers.map(([key, value]) => [String(key).toLowerCase(), String(value)]));
    }
    return Object.fromEntries(
      Object.entries(headers).map(([key, value]) => [String(key).toLowerCase(), String(value)])
    );
  }

  function captureDraftRequest(requestUrl, body, headers) {
    const params = requestBodyAsParams(body);
    if (!params?.get("jsonBody")) return;
    lastDraftRequest = {
      requestUrl,
      requestBody: params.toString(),
      requestHeaders: normalizeRequestHeaders(headers),
      capturedAt: Date.now()
    };
  }

  function isDraftPersistenceRequest(requestUrl) {
    return /\/sell\/(?:draftOp\/(?:add|update)\.json|partEdit\/previewDraftSubmit\.htm)/i
      .test(String(requestUrl || ""));
  }

  function draftIdFromText(value) {
    const raw = Core.text(value);
    if (!raw) return "";
    const queryMatch = raw.match(/[?&](?:dbDraftId|draftId|id)=([^&#]+)/i);
    if (queryMatch) return decodeURIComponent(queryMatch[1]);
    const pairMatch = raw.match(/\b(?:dbDraftId|draftId)\b["'\s:=]+["']?(\d+)/i);
    return pairMatch ? pairMatch[1] : "";
  }

  function pickDraftId(...values) {
    for (const value of values) {
      const direct = Core.text(value);
      if (direct) return direct;
    }
    return "";
  }

  function draftIdFromSaveResponse(response) {
    const currentTitle = Core.text(
      window.Json?.models?.formValues?.title || window.Json2?.models?.formValues?.title
    );
    const list = Array.isArray(response?.list)
      ? response.list
      : Array.isArray(response?.data?.list)
        ? response.data.list
        : [];
    const entry = list.find((item) => Core.text(item?.name || item?.title) === currentTitle) || list[0];
    const data = response?.data || {};
    const model = data?.model || response?.model || {};
    const result = data?.result || response?.result || {};
    return pickDraftId(
      entry?.dbDraftId,
      entry?.draftId,
      entry?.id,
      data?.dbDraftId,
      data?.draftId,
      model?.dbDraftId,
      model?.draftId,
      result?.dbDraftId,
      result?.draftId,
      response?.dbDraftId,
      response?.draftId,
      data?.id,
      model?.id,
      result?.id,
      response?.id,
      draftIdFromText(response?.draftUrl || response?.url || response?.redirectUrl || response?.after),
      draftIdFromText(data?.draftUrl || data?.url || data?.redirectUrl || data?.after),
      draftIdFromText(model?.draftUrl || model?.url || model?.redirectUrl || model?.after),
      draftIdFromText(result?.draftUrl || result?.url || result?.redirectUrl || result?.after)
    );
  }

  function captureDraftResponse(response, requestUrl, requestBody, requestHeaders) {
    const draftId = draftIdFromSaveResponse(response);
    if (!draftId) return;
    lastDraftSave = {
      draftId: String(draftId),
      response,
      requestUrl,
      requestBody: requestBodyAsParams(requestBody)?.toString() || lastDraftRequest?.requestBody || "",
      requestHeaders: normalizeRequestHeaders(requestHeaders || lastDraftRequest?.requestHeaders),
      capturedAt: Date.now()
    };
  }

  function installDraftResponseObserver() {
    const XHR = window.XMLHttpRequest;
    if (XHR?.prototype && !XHR.prototype.__phDraftObserverInstalled) {
      const originalOpen = XHR.prototype.open;
      const originalSend = XHR.prototype.send;
      const originalSetRequestHeader = XHR.prototype.setRequestHeader;
      Object.defineProperty(XHR.prototype, "__phDraftObserverInstalled", { value: true });
      XHR.prototype.open = function (method, url, ...rest) {
        this.__phDraftRequestUrl = String(url || "");
        this.__phDraftRequestHeaders = {};
        return originalOpen.call(this, method, url, ...rest);
      };
      XHR.prototype.setRequestHeader = function (name, value) {
        if (isDraftPersistenceRequest(this.__phDraftRequestUrl)) {
          this.__phDraftRequestHeaders[String(name).toLowerCase()] = String(value);
        }
        return originalSetRequestHeader.call(this, name, value);
      };
      XHR.prototype.send = function (...args) {
        if (isDraftPersistenceRequest(this.__phDraftRequestUrl)) {
          const requestBody = args[0];
          const requestHeaders = this.__phDraftRequestHeaders;
          captureDraftRequest(this.__phDraftRequestUrl, requestBody, requestHeaders);
          this.addEventListener("load", () => {
            try {
              const response = typeof this.response === "object" && this.response
                ? this.response
                : JSON.parse(this.responseText || "{}");
              captureDraftResponse(response, this.__phDraftRequestUrl, requestBody, requestHeaders);
            } catch (_) {}
          }, { once: true });
        }
        return originalSend.apply(this, args);
      };
    }
    if (typeof window.fetch === "function" && !window.fetch.__phDraftObserverInstalled) {
      const originalFetch = window.fetch;
      const observedFetch = async function (input, options) {
        const requestUrl = String(typeof input === "string" ? input : input?.url || "");
        const requestBody = options?.body;
        const requestHeaders =
          options?.headers ||
          (typeof Request !== "undefined" && input instanceof Request ? input.headers : null);
        if (isDraftPersistenceRequest(requestUrl)) {
          captureDraftRequest(requestUrl, requestBody, requestHeaders);
        }
        const response = await originalFetch.call(this, input, options);
        if (isDraftPersistenceRequest(requestUrl)) {
          response.clone().json()
            .then((body) => captureDraftResponse(body, requestUrl, requestBody, requestHeaders))
            .catch(() => {});
        }
        return response;
      };
      Object.defineProperty(observedFetch, "__phDraftObserverInstalled", { value: true });
      window.fetch = observedFetch;
    }
  }

  installDraftResponseObserver();

  function sleep(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  async function waitForModel(timeout = 30000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (window.Json?.models?.formValues && window.Json?.components) return window.Json;
      if (window.Json2?.models?.formValues && window.Json2?.components) return window.Json2;
      await sleep(200);
    }
    throw new Error("等待淘宝发布表单模型超时");
  }

  function getModels() {
    const values = [window.Json, window.Json2].filter(
      (value, index, list) => value?.models?.formValues && list.indexOf(value) === index
    );
    if (!values.length) throw new Error("淘宝发布表单模型未就绪");
    return values;
  }

  function setComponentValue(model, name, value) {
    const component = model?.components?.[name];
    if (component?.props) component.props.value = value;
  }

  function applyEveryModel(mutator) {
    const results = [];
    getModels().forEach((model) => results.push(mutator(model)));
    return results[0];
  }

  function setNativeInputValue(node, value) {
    if (!node) return false;
    const previous = node.value;
    const prototype = node instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
    node.focus();
    if (setter) setter.call(node, String(value ?? ""));
    else node.value = String(value ?? "");
    if (node._valueTracker?.setValue) node._valueTracker.setValue(previous);
    const inputEvent = typeof InputEvent === "function"
      ? new InputEvent("input", {
        bubbles: true,
        inputType: "insertText",
        data: String(value ?? "")
      })
      : new Event("input", { bubbles: true });
    node.dispatchEvent(inputEvent);
    node.dispatchEvent(new Event("change", { bubbles: true }));
    try {
      node.dispatchEvent(new CompositionEvent("compositionend", {
        bubbles: true,
        data: String(value ?? "")
      }));
    } catch (_) {}
    try {
      node.dispatchEvent(new KeyboardEvent("keydown", {
        bubbles: true,
        key: "Tab",
        code: "Tab",
        keyCode: 9,
        which: 9
      }));
    } catch (_) {}
    node.blur();
    return true;
  }

  function findInputByLabel(pattern) {
    const labels = Array.from(document.querySelectorAll("label, span, div"))
      .filter((node) => node.children.length <= 2 && pattern.test(Core.text(node.textContent)));
    for (const label of labels) {
      let current = label;
      for (let depth = 0; depth < 7 && current; depth += 1) {
        const input = current.querySelector?.("input:not([type='hidden']), textarea");
        if (input) return input;
        current = current.parentElement;
      }
    }
    return null;
  }

  function applyDomFallback(payload) {
    const updated = [];
    const title = findInputByLabel(/^宝贝标题$|^商品标题$|^标题$/);
    if (title && setNativeInputValue(title, Core.text(payload.title).slice(0, 120))) updated.push("title");
    const model = findInputByLabel(/^型号$/);
    if (model && payload.baseAttributes?.型号 && setNativeInputValue(model, payload.baseAttributes.型号)) {
      updated.push("model");
    }
    return updated;
  }

  async function postForm(url, values) {
    const body = new URLSearchParams();
    Object.entries(values).forEach(([key, value]) => body.append(key, String(value)));
    const response = await fetch(url, {
      method: "POST",
      body,
      credentials: "include",
      headers: { "content-type": "application/x-www-form-urlencoded" }
    });
    if (!response.ok) throw new Error(`属性请求失败 HTTP ${response.status}`);
    return response.json();
  }

  async function ensureBrandAndDependentAttributes(payload) {
    const model = getModels()[0];
    const form = model.models.formValues;
    const catProp = model.components?.catProp?.props;
    const brandText = Core.text(payload?.baseAttributes?.品牌);
    const modelText = Core.text(payload?.baseAttributes?.型号);
    if (!catProp) return [];
    const updated = [];
    const brandProp = catProp.dataSource?.find((item) => item.name === "p-20000");

    if (brandText && brandProp && !form.catProp?.["p-20000"]) {
      const catId = model.models?.global?.catId || payload?.category?.id;
      const trace = model.models?.global?.gpfRenderTrace || "";
      const response = await postForm(
        `https://item.upload.taobao.com/sell/v2/asyncOpt.htm?optType=taobaoBrandQuery&queryType=query&catId=${catId}`,
        { keyword: brandText, pid: "p-20000", queryType: "query", startTraceId: trace }
      );
      const options = response?.data?.dataSource || [];
      const brand = Core.matchAttributeValue({ dataSource: options }, brandText);
      if (brand) {
        form.catProp ||= {};
        form.catProp["p-20000"] = brand;
        catProp.value = form.catProp;
        updated.push("brand");
      }
    }

    if (brandText && brandProp?.async?.childrenUrl && form.catProp?.["p-20000"]) {
      const trace = model.models?.global?.gpfRenderTrace || "";
      const childResponse = await postForm(
        `https://item.upload.taobao.com/sell/v2/asyncOpt.htm?${brandProp.async.childrenUrl.split("?")[1]}`,
        {
          jsonBody: JSON.stringify({
            global: model.models.global,
            title: "",
            globalStock: { value: "globalStock_0" },
            catProp: form.catProp
          }),
          startTraceId: trace
        }
      );
      const childProps = childResponse?.components?.catProp?.props?.dataSource || [];
      childProps.forEach((child) => {
        if (!catProp.dataSource.some((existing) => existing.name === child.name)) {
          catProp.dataSource.push(child);
        }
      });
    }

    if (modelText) {
      form.catProp ||= {};
      form.catProp["p-20000~1"] = modelText;
      catProp.value = form.catProp;
      updated.push("model");
    }
    applyEveryModel((current) => {
      current.models.formValues.catProp = { ...form.catProp };
      setComponentValue(current, "catProp", current.models.formValues.catProp);
    });
    return updated;
  }

  // 品牌（p-20000）是 autocomplete="list" 的异步下拉 + required：
  // 只设置 input.value 仅“显示”品牌而不会被 required 校验认可，
  // 必须点击下拉弹层中的真实选项触发 React onChange 才算“提交”。
  function findBrandCombobox() {
    return (
      document.querySelector("#struct-p-20000 input[role='combobox']") ||
      document.querySelector("#sell-field-p-20000 input[role='combobox']") ||
      document.querySelector("#struct-p-20000 input") ||
      document.querySelector("#sell-field-p-20000 input")
    );
  }

  function openedSelectPopup() {
    const wrappers = Array.from(document.querySelectorAll(".next-overlay-wrapper.opened"));
    return (
      wrappers.find((wrapper) =>
        wrapper.querySelector(".sell-o-select-options, .options-content .options-item, .options-item")
      ) ||
      wrappers[wrappers.length - 1] ||
      null
    );
  }

  function popupOptionItems(popup) {
    if (!popup) return [];
    for (const selector of [".options-content .options-item", ".options-item", ".next-menu-item", "[role='option']"]) {
      const items = popup.querySelectorAll(selector);
      if (items.length) return Array.from(items);
    }
    return [];
  }

  function pickBrandOption(items, brandValue) {
    const chosen = Core.pickBrandOptionLabel(items.map((node) => Core.text(node.textContent)), brandValue);
    if (!chosen) return null;
    return items.find((node) => Core.text(node.textContent) === chosen) || null;
  }

  function brandSelectionText(selection) {
    return Core.text(selection?.text ?? selection?.label ?? selection?.name ?? selection);
  }

  function currentBrandSelection() {
    for (const model of getModels()) {
      const formBrand = model.models?.formValues?.catProp?.["p-20000"];
      if (brandSelectionText(formBrand)) return formBrand;
      const componentBrand = model.components?.catProp?.props?.value?.["p-20000"];
      if (brandSelectionText(componentBrand)) return componentBrand;
    }
    return null;
  }

  function brandTextsMatch(left, right) {
    const a = Core.normalizeName(brandSelectionText(left));
    const b = Core.normalizeName(brandSelectionText(right));
    return Boolean(a && b) && (a === b || a.includes(b) || b.includes(a));
  }

  function hasNativeBrandRequiredError() {
    const body = Core.text(document.body?.innerText);
    if (/必填项品牌不能为空|品牌[^。\n]{0,40}(?:不能为空|必填项未填)/.test(body)) return true;
    const root = document.querySelector("#sell-field-p-20000, #struct-p-20000");
    const rootText = Core.text(root?.innerText || root?.textContent);
    return /必填项品牌不能为空|品牌[^。\n]{0,40}(?:不能为空|必填项未填)/.test(rootText);
  }

  function brandDomState(brandValue) {
    const input = findBrandCombobox();
    if (!input) return { present: false, committed: true, displayText: "" };
    const root = input.closest?.("#struct-p-20000, #sell-field-p-20000") || null;
    const displayTexts = [
      input.value,
      input.getAttribute?.("value"),
      root?.querySelector?.(".next-select-inner")?.innerText,
      root?.querySelector?.(".next-select-values")?.innerText,
      root?.querySelector?.(".next-select-trigger")?.innerText
    ].map(Core.text).filter(Boolean);
    const wanted = Core.normalizeName(brandSelectionText(brandValue));
    const committed = Boolean(wanted) && displayTexts.some((value) => {
      const current = Core.normalizeName(value);
      return current === wanted || current.includes(wanted);
    });
    return {
      present: true,
      committed,
      displayText: displayTexts.join(" ")
    };
  }

  function brandDomMissing(payload) {
    const brandValue = currentBrandSelection() || Core.text(payload?.baseAttributes?.品牌);
    if (!brandSelectionText(brandValue)) return false;
    if (!hasNativeBrandRequiredError()) return false;
    const dom = brandDomState(brandValue);
    return dom.present && !dom.committed;
  }

  async function commitBrandByReact(input, trigger, brandValue) {
    const selection = typeof brandValue === "object" && brandValue
      ? brandValue
      : currentBrandSelection();
    if (!brandSelectionText(selection)) return false;
    const isBrandSelect = (_, props) =>
      props?.name === "p-20000" && typeof props?.onChange === "function";
    const changed =
      await callReactChange(input, isBrandSelect, selection) ||
      await callReactChange(trigger, isBrandSelect, selection);
    if (!changed) return false;
    await sleep(500);
    return true;
  }

  async function commitBrandSelection(brandValue) {
    const currentSelection = currentBrandSelection();
    const targetSelection = currentSelection || brandValue;
    const targetText = brandSelectionText(targetSelection);
    if (!targetText) return false;
    const input = findBrandCombobox();
    if (!input) return false;
    const root =
      input.closest("#struct-p-20000, #sell-field-p-20000") ||
      document.querySelector("#struct-p-20000, #sell-field-p-20000");
    const trigger = root?.querySelector(".next-select") || input;
    const alreadyCommitted = getModels().some((model) =>
      brandTextsMatch(model.models?.formValues?.catProp?.["p-20000"], targetSelection)
    );
    if (alreadyCommitted && brandDomState(targetSelection).committed) return true;
    if (alreadyCommitted && await commitBrandByReact(input, trigger, targetSelection)) {
      if (brandDomState(targetSelection).committed || !hasNativeBrandRequiredError()) return true;
    }
    try {
      trigger.scrollIntoView({ block: "nearest", inline: "nearest" });
    } catch (_) {}
    if (!openedSelectPopup()) trigger.click();
    let popup = null;
    for (let attempt = 0; attempt < 20 && !popup; attempt += 1) {
      await sleep(150);
      popup = openedSelectPopup();
    }
    const search = popup?.querySelector(".options-search input");
    if (search) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      search.focus();
      if (setter) setter.call(search, targetText);
      else search.value = targetText;
      search.dispatchEvent(new Event("input", { bubbles: true }));
    }
    let option = null;
    for (let attempt = 0; attempt < 20 && !option; attempt += 1) {
      option = pickBrandOption(popupOptionItems(popup), targetText);
      if (!option) {
        await sleep(250);
        popup = openedSelectPopup() || popup;
      }
    }
    if (!option) return commitBrandByReact(input, trigger, targetSelection);
    option.click();
    for (let attempt = 0; attempt < 15; attempt += 1) {
      await sleep(100);
      if (!document.querySelectorAll(".next-overlay-wrapper.opened").length) break;
    }
    return getModels().some((model) =>
      brandTextsMatch(model.models?.formValues?.catProp?.["p-20000"], targetSelection)
    );
  }

  function threeToFourFilled(form) {
    const value = form?.threeToFourImages;
    if (Array.isArray(value)) return value.length > 0;
    if (Array.isArray(value?.["1:1"])) return value["1:1"].length > 0;
    return false;
  }

  // 3:4 主图缺失但 1:1 主图已就绪时，点击页面“从1:1主图裁剪”按钮，让淘宝按 3:4 比例
  // 服务端自动裁剪生成，避免把 1:1 方图直接塞进 3:4 槽导致“图片比例不符合要求”。
  async function cropThreeToFourFromOneToOne() {
    const form = getModels()[0]?.models?.formValues || {};
    const hasOneToOne = Array.isArray(form.mainImagesGroup?.images) && form.mainImagesGroup.images.length > 0;
    if (!hasOneToOne || threeToFourFilled(form)) return false;
    if (!clickByText(/从1:1主图裁剪/)) return false;
    for (let attempt = 0; attempt < 40; attempt += 1) {
      await sleep(250);
      if (document.querySelector(".next-loading.next-open, .next-loading-inline")) continue;
      if (threeToFourFilled(getModels()[0]?.models?.formValues || {})) break;
    }
    return true;
  }

  async function applyDomFields(payload) {
    const updated = await ensureBrandAndDependentAttributes(payload);
    updated.push(...applyDomFallback(payload));
    const brandValue = currentBrandSelection() || Core.text(payload?.baseAttributes?.品牌);
    if (brandSelectionText(brandValue) && (await commitBrandSelection(brandValue))) {
      updated.push("brand");
    }
    if (await cropThreeToFourFromOneToOne()) {
      updated.push("threeToFourImages");
    }
    return updated;
  }

  function attributeValuePresent(value) {
    if (Array.isArray(value)) return value.length > 0;
    return value != null && Boolean(Core.text(value?.text ?? value?.value ?? value));
  }

  function resolvedAttributeLabels() {
    const resolved = new Set();
    getModels().forEach((model) => {
      const formValues = model.models?.formValues?.catProp || {};
      const dataSource = model.components?.catProp?.props?.dataSource || [];
      dataSource.forEach((prop) => {
        const label = Core.text(prop.label);
        if (label && attributeValuePresent(formValues[prop.name])) resolved.add(label);
      });
    });
    return Array.from(resolved);
  }

  function imageValue(asset) {
    return asset ? {
      url: asset.url,
      ...(asset.fileId ? { fileId: asset.fileId } : {}),
      ...(asset.width && asset.height ? { pix: `${asset.width}x${asset.height}` } : {}),
      ...(asset.size ? { size: asset.size } : {})
    } : null;
  }

  function mainImageValue(asset) {
    const value = imageValue(asset);
    if (!value) return null;
    const [pixWidth, pixHeight] = Core.text(value.pix).split("x");
    const width = String(asset.width || pixWidth || 800);
    const height = String(asset.height || pixHeight || 800);
    return {
      ...value,
      url: value.url.replace(/^https:/, ""),
      pix: value.pix || `${width}x${height}`,
      width,
      height
    };
  }

  function applyAttributes(model, payload) {
    const form = model.models.formValues;
    const component = model.components?.catProp;
    if (!component?.props) return [];
    const values = { ...(form.catProp || {}) };
    const dataSource = Array.isArray(component.props.dataSource) ? component.props.dataSource : [];
    const unresolved = [];
    const attributes = payload.baseAttributes || {};

    dataSource.forEach((prop) => {
      const raw = attributes[prop.label];
      if (!Core.text(raw)) return;
      const matched = Core.matchAttributeValue(prop, raw, {
        title: payload.title,
        categoryText: payload.category?.text,
        attributes
      });
      if (matched != null) values[prop.name] = matched;
      else if (!values[prop.name]) unresolved.push(prop.label);
    });

    form.catProp = values;
    component.props.value = values;
    return unresolved;
  }

  function applyDetails(model, assets, payload) {
    const details = assets.detail || [];
    if (!details.length && !(payload.detailText || []).length) return;
    const form = model.models.formValues;
    const template = Core.buildDetailTemplate(details);
    const templateContent = JSON.stringify(template);
    const html = details.map((image) => `<img align="absmiddle" src="${image.url}" style="max-width:750px;"/>`).join("");
    const wireless = details.map((image) => ({ size: "", type: "image", value: image.url }));
    if (form.descRepublicOfSell?.descPageCommitParam) {
      const detailHeight = template.groups.reduce(
        (sum, group) => sum + Number(group?.boxStyle?.height || 0),
        0
      );
      form.descRepublicOfSell.descPageCommitParam.templateContent = templateContent;
      form.descRepublicOfSell.descPageCommitParam.changed = true;
      form.descRepublicOfSell.descPageCommitParam.detailHeight = detailHeight;
      if (form.descRepublicOfSell.descPageRenderModel?.descPageDO) {
        form.descRepublicOfSell.descPageRenderModel.descPageDO.editRst = templateContent;
      }
      setComponentValue(model, "descRepublicOfSell", form.descRepublicOfSell);
    }
    form.desc = html || form.desc || "";
    form.wirelessDesc = wireless.length ? wireless : form.wirelessDesc;
    setComponentValue(model, "desc", form.desc);
    setComponentValue(model, "wirelessDesc", form.wirelessDesc);
  }

  function applySku(model, assets, payload) {
    const form = model.models.formValues;
    const skuImages = Object.fromEntries(
      (assets.sku || []).map((asset) => [asset.key, imageValue(asset)])
    );
    const skuSearchImages = Object.fromEntries(
      (assets.skuSearch || []).map((asset) => [asset.key, imageValue(asset)])
    );
    const built = Core.buildCustomSkuModel(payload, skuImages, skuSearchImages);
    if (!built.sku.length) {
      form.price = payload.price;
      form.quantity = payload.stockTotal;
      setComponentValue(model, "price", form.price);
      setComponentValue(model, "quantity", form.quantity);
      return built;
    }
    form.saleProp = {};
    form.customSaleProp = built.customSaleProp;
    form.sku = built.sku;
    form.price = payload.price;
    form.quantity = payload.stockTotal;
    setComponentValue(model, "saleProp", form.saleProp);
    setComponentValue(model, "customSaleProp", built.customSaleProp);
    setComponentValue(model, "sku", built.sku);
    setComponentValue(model, "price", form.price);
    setComponentValue(model, "quantity", form.quantity);
    return built;
  }

  function applyModelPatch(payload, assets = {}, options = {}) {
    // 1:1 主图（images / mainImagesGroup，必填）优先用 PC 主图，缺失时回退手机主图，
    // 确保淘宝新版必填的“1:1主图”不会留空。
    // 3:4 主图（threeToFourImages）只接受“真正的手机 3:4 主图”：采集器在无专属手机主图时
    // 会把 PC 主图（1:1 方图）作为兜底副本写进 mobileImages，这类与 1:1 同源的方图若直接填入
    // 3:4 槽会触发“图片比例不符合要求”，必须排除，改由 applyDomFields 点击“从1:1主图裁剪”
    // 让淘宝按 3:4 比例自动裁剪生成。
    const mainAssets = (assets.main || []).filter(Boolean);
    const mainSquareAssets = (assets.mainSquare || []).filter(Boolean);
    const mobileAssets = (assets.mobile || []).filter(Boolean);
    const mobileSquareAssets = (assets.mobileSquare || []).filter(Boolean);
    const oneToOneAssets =
      mainSquareAssets.length ? mainSquareAssets :
        mainAssets.length ? mainAssets :
          mobileSquareAssets.length ? mobileSquareAssets :
            mobileAssets;
    const oneToOneSourceUrls = new Set(
      oneToOneAssets.map((asset) => Core.canonicalImageUrl(asset.sourceUrl || asset.url))
    );
    const genuineMobileAssets = mobileAssets.filter(
      (asset) => !oneToOneSourceUrls.has(Core.canonicalImageUrl(asset.sourceUrl || asset.url))
    );
    const oneToOne = oneToOneAssets.map(imageValue).filter(Boolean);
    const mainGroup = oneToOneAssets.map(mainImageValue).filter(Boolean);
    const threeToFour = genuineMobileAssets.map(imageValue).filter(Boolean);
    const unresolved = new Set();
    let skuResult = null;
    applyEveryModel((model) => {
      const form = model.models.formValues;
      form.title = Core.text(payload.title).slice(0, 120);
      setComponentValue(model, "title", form.title);

      if (oneToOne.length) {
        if (model.components?.images?.props?.ratios) form.images = { "1:1": oneToOne };
        else form.images = oneToOne;
        setComponentValue(model, "images", form.images);
      }
      if (mainGroup.length) {
        form.mainImagesGroup = { images: mainGroup };
        setComponentValue(model, "mainImagesGroup", form.mainImagesGroup);
      }
      if (threeToFour.length) {
        form.threeToFourImages = threeToFour;
        setComponentValue(model, "threeToFourImages", threeToFour);
      }

      applyAttributes(model, payload).forEach((label) => unresolved.add(label));
      applyDetails(model, assets, payload);
      if (!options.preserveSku) skuResult = applySku(model, assets, payload);
    });
    const domUpdated = applyDomFallback(payload);
    const resolved = new Set(resolvedAttributeLabels().map((label) => Core.normalizeName(label)));
    return {
      unresolvedFields: Array.from(unresolved)
        .filter((label) => !resolved.has(Core.normalizeName(label))),
      flattenedSkuDimensions: Boolean(skuResult?.flattened),
      domUpdated,
      modelCount: getModels().length
    };
  }

  async function fetchBlob(url) {
    const suffix = url.includes("?") ? "&" : "?";
    let response = await fetch(`${url}${suffix}_ph=${Date.now()}`, {
      credentials: "omit",
      cache: "no-store"
    });
    if (!response.ok) {
      response = await fetch(url, { credentials: "omit", cache: "no-store" });
    }
    if (!response.ok) throw new Error(`下载图片失败 HTTP ${response.status}`);
    return response.blob();
  }

  function canvasToBlob(canvas, type = "image/jpeg", quality = 0.92) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("生成 1:1 SKU 搜索主图失败"));
      }, type, quality);
    });
  }

  async function loadImageForCanvas(blob) {
    if (typeof createImageBitmap === "function") return createImageBitmap(blob);
    const url = URL.createObjectURL(blob);
    try {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
        image.src = url;
      });
      return image;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function squarePadBlob(blob, size = 800) {
    const image = await loadImageForCanvas(blob);
    const width = Number(image.width || image.naturalWidth || 0);
    const height = Number(image.height || image.naturalHeight || 0);
    if (!width || !height) throw new Error("无法读取 SKU 图片尺寸");
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    const scale = Math.min(size / width, size / height);
    const drawWidth = Math.round(width * scale);
    const drawHeight = Math.round(height * scale);
    const left = Math.round((size - drawWidth) / 2);
    const top = Math.round((size - drawHeight) / 2);
    context.drawImage(image, left, top, drawWidth, drawHeight);
    if (typeof image.close === "function") image.close();
    return canvasToBlob(canvas);
  }

  async function preparedUploadBlob(item) {
    const blob = await fetchBlob(item.url);
    if (item.transform === "square_pad") return squarePadBlob(blob, Number(item.squareSize) || 800);
    return blob;
  }
  function uploadFilename(item, index) {
    const ext = item.transform === "square_pad" ? "jpg" : (/\.png(?:\?|$)/i.test(item.url) ? "png" : "jpg");
    const suffix = item.transform === "square_pad" ? "_square" : "";
    return `${item.itemId || "ph"}_${item.kind || "image"}_${index + 1}${suffix}.${ext}`;
  }

  async function uploadOne(item, index) {
    const blob = await preparedUploadBlob(item);
    const name = uploadFilename(item, index);
    const form = new FormData();
    form.append("name", name);
    form.append("file", blob, name);
    const folderId = encodeURIComponent(item.folderId || "0");
    const response = await fetch(
      `https://stream-upload.taobao.com/api/upload.api?_input_charset=utf-8&appkey=tu&folderId=${folderId}&picCompress=false&watermark=false`,
      { method: "POST", body: form, credentials: "include" }
    );
    const responseText = await response.text();
    if (!response.ok) throw new Error(`上传图片失败 HTTP ${response.status}: ${responseText.slice(0, 120)}`);
    const sourceUrl = item.sourceUrl || item.url;
    const parsed = Core.parseUploadResponse(responseText, sourceUrl);
    const isSquare = item.transform === "square_pad";
    const width = isSquare ? 800 : parsed.width;
    const height = isSquare ? 800 : parsed.height;
    return {
      ...parsed,
      width,
      height,
      pix: width && height ? `${width}x${height}` : "",
      kind: item.kind,
      key: item.key || item.url,
      transform: item.transform || "",
      assetKey: item.assetKey || ""
    };
  }

  async function uploadMedia(payload) {
    const list = Array.isArray(payload?.items) ? payload.items : [];
    const uploaded = [];
    const failed = [];
    for (let index = 0; index < list.length; index += 1) {
      try {
        uploaded.push(await uploadOne(list[index], index));
        window.postMessage({
          channel: CHANNEL,
          direction: "event",
          event: "UPLOAD_PROGRESS",
          completed: index + 1,
          total: list.length
        }, "*");
      } catch (error) {
        failed.push({
          item: list[index],
          error: String(error?.message || error)
        });
      }
    }
    return { uploaded, failed };
  }

  function modelSchema() {
    const model = getModels()[0];
    const form = model.models.formValues || {};
    return {
      url: location.href,
      fields: Object.keys(form),
      components: Object.fromEntries(
        Object.entries(model.components || {}).map(([name, component]) => [
          name,
          {
            uiType: component?.props?.uiType || "",
            label: component?.props?.label || "",
            required: Boolean(component?.props?.required)
          }
        ])
      )
    };
  }

  function clickByText(pattern) {
    const nodes = Array.from(document.querySelectorAll("button, [role='button'], label, .radio-item"));
    const target = nodes.find((node) => pattern.test(Core.text(node.innerText || node.textContent)));
    if (!target) return false;
    target.click();
    return true;
  }

  function hasDraftBoxFullPrompt() {
    return /草稿箱最大保存\s*10\s*条草稿|草稿箱.*删除不用的草稿/.test(Core.text(document.body?.innerText));
  }

  function dismissDraftBoxFullPrompt() {
    return clickByText(/^确定$/);
  }

  async function waitForDom(predicate, label, timeout = 15000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      const result = predicate();
      if (result) return result;
      await sleep(150);
    }
    throw new Error(`等待${label}超时`);
  }

  function visibleSkuRows() {
    return Array.from(document.querySelectorAll("tr.sku-table-row"));
  }

  function clearSkuModelsForDomCreation() {
    applyEveryModel((model) => {
      const form = model.models.formValues;
      form.saleProp = {};
      form.customSaleProp = [];
      form.sku = [];
      setComponentValue(model, "saleProp", form.saleProp);
      setComponentValue(model, "customSaleProp", form.customSaleProp);
      setComponentValue(model, "sku", form.sku);
    });
  }

  function skuRowInputs(row) {
    return {
      name: row.querySelector("textarea[data-real='true']"),
      price: row.querySelector("td[id$='-skuPrice'] input"),
      stock: row.querySelector("td[id$='-skuStock'] input"),
      specImage: row.querySelector("td.is-sale-prop img"),
      searchImage: row.querySelector("td[id$='-skuPicture'] img"),
      quality: row.querySelector("td[id$='-skuQuality']")
    };
  }

  function reactFiber(node) {
    const key = Object.getOwnPropertyNames(node || {}).find(
      (name) => name.startsWith("__reactInternalInstance$") || name.startsWith("__reactFiber$")
    );
    return key ? node[key] : null;
  }

  function findReactFiber(node, predicate) {
    let fiber = reactFiber(node);
    for (let depth = 0; fiber && depth < 30; depth += 1, fiber = fiber.return) {
      if (predicate(fiber, fiber.memoizedProps || fiber.pendingProps || {})) return fiber;
    }
    return null;
  }

  async function callReactChange(node, predicate, value) {
    const fiber = findReactFiber(node, predicate);
    const onChange = fiber?.memoizedProps?.onChange || fiber?.pendingProps?.onChange;
    if (typeof onChange !== "function") return false;
    const pending = onChange(value);
    if (pending?.catch) pending.catch(() => {});
    return true;
  }

  async function applyRenderedSkuEnrichment(rows, builtSkus) {
    const result = {
      specImageCount: 0,
      searchImageCount: 0,
      classificationCount: 0
    };
    for (let index = 0; index < builtSkus.length; index += 1) {
      const row = rows[index];
      const sku = builtSkus[index];
      if (!row || !sku) continue;

      const specPicture = (Array.isArray(sku.props) ? sku.props : [])
        .map((prop) => prop?.img ? { url: prop.img, pix: prop.pix || "" } : null)
        .filter(Boolean)
        .slice(0, 1);
      const searchPicture = Array.isArray(sku.skuPicture) ? sku.skuPicture : [];
      const isImageV2 = (_, props) =>
        typeof props?.onChange === "function" && props?.uploadConfig?.mediaType;
      if (specPicture.length) {
        const specTrigger = row.querySelector("td.is-sale-prop .empty-container, td.is-sale-prop img");
        if (await callReactChange(specTrigger, isImageV2, specPicture)) result.specImageCount += 1;
      }
      if (searchPicture.length) {
        const searchTrigger = row.querySelector(
          "td[id$='-skuPicture'] .empty-container, td[id$='-skuPicture'] img"
        );
        if (await callReactChange(searchTrigger, isImageV2, searchPicture)) result.searchImageCount += 1;
      }

      if (Core.text(sku.skuQuality?.value)) {
        const qualityTrigger = row.querySelector("td[id$='-skuQuality'] .next-select-trigger");
        const wanted = Core.text(sku.skuQuality.value);
        const isQualitySelect = (_, props) =>
          typeof props?.onChange === "function" &&
          Array.isArray(props?.dataSource) &&
          props.dataSource.some((option) => Core.text(option?.value) === wanted);
        if (await callReactChange(qualityTrigger, isQualitySelect, sku.skuQuality)) {
          result.classificationCount += 1;
        }
      }
      await sleep(50);
    }
    await sleep(500);
    return result;
  }

  function hasNativeSkuSearchRatioError() {
    return /SKU搜索主图[\s\S]{0,80}比例非\s*1\s*:\s*1/.test(Core.text(document.body?.innerText));
  }

  function hasNativeMainImageRatioError() {
    return /1\s*:\s*1\s*主图[\s\S]{0,120}(?:比例不符合|比例非\s*1\s*:\s*1|请上传\s*1\s*:\s*1\s*主图)/i
      .test(Core.text(document.body?.innerText));
  }
  function verifyRenderedSkuRows(payload) {
    const expected = Array.isArray(payload?.skus) ? payload.skus : [];
    const rows = visibleSkuRows();
    const values = rows.slice(0, expected.length).map((row) => {
      const fields = skuRowInputs(row);
      return {
        name: Core.text(fields.name?.value),
        price: Core.text(fields.price?.value),
        stock: Number(fields.stock?.value || 0),
        specImage: Core.text(fields.specImage?.src),
        searchImage: Core.text(fields.searchImage?.src),
        quality: Core.text(fields.quality?.innerText)
      };
    });
    const rowValuesMatch =
      rows.length >= expected.length &&
      expected.every((sku, index) => {
        const actual = values[index] || {};
        return (
          Core.normalizeName(actual.name) === Core.normalizeName(sku.displayName) &&
          Number(actual.price) === Number(sku.price) &&
          actual.stock === Number(sku.stock)
        );
      });
    const imagesMatch =
      rows.length >= expected.length &&
      expected.every((sku, index) => {
        if (!Core.text(sku.image)) return true;
        const actual = values[index] || {};
        return Boolean(actual.specImage && actual.searchImage);
      });
    const classificationsMatch =
      rows.length >= expected.length &&
      expected.every((sku, index) => {
        const wanted = Core.text((sku.quality || Core.inferSkuQuality(sku.displayName))?.text);
        return !wanted || Core.normalizeName(values[index]?.quality) === Core.normalizeName(wanted);
      });
    return {
      ok: expected.length ? rowValuesMatch && imagesMatch && classificationsMatch : true,
      rowCount: rows.length,
      expectedCount: expected.length,
      rows: values,
      rowValuesMatch,
      imagesMatch,
      classificationsMatch
    };
  }

  async function fillRenderedSkuRows(rows, skus) {
    rows.slice(0, skus.length).forEach((row, index) => {
      const fields = skuRowInputs(row);
      const sku = skus[index];
      if (fields.name) setNativeInputValue(fields.name, sku.displayName);
      if (fields.price) setNativeInputValue(fields.price, sku.price);
      if (fields.stock) setNativeInputValue(fields.stock, sku.stock);
    });
    await sleep(400);
    return rows.slice(0, skus.length).map((row) => {
      const fields = skuRowInputs(row);
      return {
        name: fields.name?.value || "",
        price: fields.price?.value || "",
        stock: fields.stock?.value || ""
      };
    });
  }

  function skuCustomSpecUnavailable(dialog) {
    const addButton = dialog?.querySelector?.("button.add");
    if (!addButton || (!addButton.disabled && addButton.getAttribute?.("aria-disabled") !== "true")) {
      return false;
    }
    return Boolean(findReactFiber(addButton, (_, props) =>
      Core.text(props?.text) === "商品规格" && Number(props?.maxItems) === 0
    ));
  }

  function skuCreationFallbackError(error) {
    return /sku_custom_spec_unavailable|等待新增规格按钮超时|未找到创建规格按钮/.test(
      Core.text(error?.message || error)
    );
  }

  async function waitForSkuAddButton(dialog) {
    const current = dialog.querySelector("button.add:not([disabled])");
    if (current) return current;
    if (skuCustomSpecUnavailable(dialog)) {
      throw new Error("sku_custom_spec_unavailable");
    }
    return waitForDom(() => {
      const button = dialog.querySelector("button.add:not([disabled])");
      if (button) return button;
      if (skuCustomSpecUnavailable(dialog)) throw new Error("sku_custom_spec_unavailable");
      return null;
    }, "新增规格按钮");
  }

  function closeSkuCreateDialog() {
    const dialog = Array.from(document.querySelectorAll("[role='dialog']"))
      .find((node) => /选择展示模式/.test(Core.text(node.innerText || node.textContent)));
    if (!dialog) return;
    const cancel = Array.from(dialog.querySelectorAll("button, [role='button']"))
      .find((button) => /取消|关闭/.test(Core.text(
        button.innerText || button.textContent || button.getAttribute?.("aria-label")
      )));
    cancel?.click?.();
  }
  async function ensureDomSkuRows(payload) {
    const skus = Array.isArray(payload?.skus) ? payload.skus : [];
    if (!skus.length) return { created: false, rowCount: 0, rows: [] };

    let rows = visibleSkuRows();
    if (rows.length >= skus.length) {
      return {
        created: false,
        rowCount: rows.length,
        rows: await fillRenderedSkuRows(rows, skus)
      };
    }

    let createButton = Array.from(document.querySelectorAll("button"))
      .find((button) => /创建规格/.test(Core.text(button.innerText || button.textContent)));
    if (!createButton) {
      clearSkuModelsForDomCreation();
      await sleep(300);
      createButton = Array.from(document.querySelectorAll("button"))
        .find((button) => /创建规格/.test(Core.text(button.innerText || button.textContent)));
    }
    if (!createButton) throw new Error("未找到创建规格按钮");
    createButton.click();

    const dialog = await waitForDom(
      () => Array.from(document.querySelectorAll("[role='dialog']"))
        .find((node) => /选择展示模式/.test(Core.text(node.innerText || node.textContent))),
      "SKU 创建抽屉"
    );
    const customMode = Array.from(dialog.querySelectorAll("label"))
      .find((node) => /单层展示.*自定义填写规格/.test(Core.text(node.innerText || node.textContent)));
    if (!customMode) throw new Error("未找到自定义填写规格模式");
    (customMode.querySelector("input[type='radio']") || customMode).click();

    for (let index = 0; index < skus.length; index += 1) {
      const input = await waitForDom(
        () => dialog.querySelectorAll("input[placeholder='输入规格']")[index],
        `第 ${index + 1} 个规格输入框`
      );
      setNativeInputValue(input, skus[index].displayName);
      await sleep(250);
      if (index < skus.length - 1) {
        const addButton = await waitForSkuAddButton(dialog);
        addButton.click();
      }
    }

    const confirm = Array.from(dialog.querySelectorAll("button"))
      .find((button) => Core.text(button.innerText || button.textContent) === "确认创建");
    if (!confirm) throw new Error("未找到确认创建按钮");
    confirm.click();
    rows = await waitForDom(
      () => {
        const current = visibleSkuRows();
        return current.length >= skus.length ? current : null;
      },
      "SKU 表格",
      30000
    );
    return {
      created: true,
      rowCount: rows.length,
      rows: await fillRenderedSkuRows(rows, skus)
    };
  }

  function selectSecondPass(payload) {
    const result = { freightTemplate: false, deliveryTime: false, listingMethod: false };
    applyEveryModel((model) => {
      const form = model.models.formValues;
      const extract = model.components?.tbExtractWay?.props;
      const templateField = extract?.subItems?.find((item) => item?.name === "template");
      const template =
        payload?.delivery?.freightTemplateId ||
        templateField?.dataSource?.[0]?.value ||
        form.tbExtractWay?.template ||
        "";
      if (template) {
        form.tbExtractWay = { value: ["2"], template: String(template) };
        setComponentValue(model, "tbExtractWay", form.tbExtractWay);
        result.freightTemplate = true;
      }

      const delivery = model.components?.tmDeliveryTime?.props;
      const mode = payload?.delivery?.mode || "48h";
      const wanted = mode === "today" ? /今日发/ : mode === "24h" ? /24小时/ : mode === "custom" ? /大于48/ : /48小时/;
      const option = delivery?.dataSource?.find((item) => wanted.test(Core.text(item?.text)));
      if (option) {
        form.tmDeliveryTime = {
          type: String(option.value),
          value: mode === "custom" ? payload?.delivery?.customDays || "3" : null,
          setBySku: false,
          newVersion: null
        };
        setComponentValue(model, "tmDeliveryTime", form.tmDeliveryTime);
        result.deliveryTime = true;
      }
      form.startTime = { ...(form.startTime || {}), type: 2 };
      setComponentValue(model, "startTime", form.startTime);
      result.listingMethod = true;
    });
    if (!result.deliveryTime) result.deliveryTime = clickByText(/48小时内发货/);
    clickByText(/放入仓库/);
    return result;
  }

  async function findExistingDraft() {
    const model = getModels()[0];
    const global = draftGlobalValues(model);
    const catId = global.catId || model.models?.formValues?.category?.categorySelect?.id || "";
    if (!catId) return null;
    const query = new URLSearchParams({ catId: String(catId) });
    if (global.globalExtendInfo) query.set("globalExtendInfo", String(global.globalExtendInfo));
    const response = await fetch(
      `https://item.upload.taobao.com/sell/draftList.json?${query}`,
      { credentials: "include", cache: "no-store" }
    );
    if (!response.ok) return null;
    const result = await response.json();
    const title = Core.text(model.models?.formValues?.title);
    const entry = (Array.isArray(result?.list) ? result.list : [])
      .find((item) => Core.text(item?.name) === title);
    return entry?.id ? {
      draftId: String(entry.id),
      draftUrl: `https://item.upload.taobao.com/sell/v2/draft.htm?dbDraftId=${entry.id}`,
      response: result,
      reused: true
    } : null;
  }

  async function saveDraft() {
    const before = location.href;
    const startedAt = Date.now();
    lastDraftSave = null;
    lastDraftRequest = null;
    const clicked = clickByText(/保存草稿/);
    if (!clicked) throw new Error("未找到保存草稿按钮");
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline) {
      if (lastDraftSave?.capturedAt >= startedAt) break;
      if (hasDraftBoxFullPrompt()) break;
      await sleep(300);
    }
    const draftBoxFull = hasDraftBoxFullPrompt();
    const model = getModels()[0];
    const draftId =
      new URLSearchParams(location.search).get("dbDraftId") ||
      model.models?.global?.dbDraftId ||
      model.models?.global?.draftId ||
      lastDraftSave?.draftId ||
      "";
    const existing = !draftId ? await findExistingDraft() : null;
    if (existing?.draftId) {
      return { clicked, before, after: location.href, ...existing };
    }
    if (!draftId && draftBoxFull) {
      dismissDraftBoxFullPrompt();
      throw new Error("draft_box_full: 草稿箱最大保存 10 条草稿，当前页将继续完成自动填写，请清理草稿后手动保存");
    }
    if (!draftId) throw new Error("save_draft_response_missing_draft_id");
    applyEveryModel((current) => {
      current.models.global.dbDraftId = String(draftId);
      current.models.global.draftId = String(draftId);
      if (current.models.global.value) {
        current.models.global.value.dbDraftId = String(draftId);
      }
    });
    return {
      clicked,
      before,
      after: location.href,
      draftId: String(draftId || ""),
      draftUrl: `https://item.upload.taobao.com/sell/v2/draft.htm?dbDraftId=${draftId}`,
      response: lastDraftSave?.response || null,
      requestBody: lastDraftSave?.requestBody || lastDraftRequest?.requestBody || ""
    };
  }

  function xsrfToken() {
    const captured =
      lastDraftSave?.requestHeaders?.["x-xsrf-token"] ||
      lastDraftRequest?.requestHeaders?.["x-xsrf-token"];
    if (captured) return captured;
    const match = String(document.cookie || "").match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : "";
  }

  function draftGlobalValues(model) {
    const raw = model?.models?.global || {};
    const values = raw.value && typeof raw.value === "object"
      ? { ...raw, ...raw.value }
      : { ...raw };
    delete values.name;
    delete values.edit;
    delete values.value;
    return values;
  }

  const DRAFT_GLOBAL_FIELDS = new Set([
    "frontDataLog", "auctionType", "sevenDayDefaultValue", "id", "copyItemMode",
    "postCouponPromotionId", "spuMatch", "croRule", "abSalePropEnable",
    "itemWithScProductItem", "multiDiscountPromotionId", "batchInventoryTemplateId",
    "guideMaterialEnable", "afterSaleVideo_videoId", "guaranteeService", "sevenDayGray",
    "catSuggest", "fakeCreditSubmit", "ifdWarningSubmit", "riskWarningSubmit",
    "feedbackSubmit_catErrorWarningSubmit", "taobaoMarketTransform", "taobaoMarketClean",
    "snapshotId", "showDraft", "newDescVersion", "descRepublicEnable", "skyLightRule",
    "recommendInfo", "dbDraftId", "draftIdKey", "firstStartTime", "itemdiagnoseInfo",
    "diagnoseInvokeId", "diagnoseSource", "aliColorEnable", "mediaCenterEnable",
    "newMaterialEnable", "catId", "userId", "newDesc-card", "base-card", "sale-card",
    "deliver-card", "post-sale-service-card"
  ]);

  const DEFAULT_DRAFT_FORM_FIELDS = new Set([
    "title", "catProp", "saleProp", "customSaleProp", "tmDeliveryTime", "sku",
    "price", "quantity", "mainImagesGroup", "tbExtractWay", "startTime",
    "desc", "wirelessDesc", "descRepublicOfSell"
  ]);
  const DRAFT_FORM_FIELDS = new Set([
    ...DEFAULT_DRAFT_FORM_FIELDS,
    "images", "threeToFourImages"
  ]);

  function draftUpdateBody(model, draftId, requestedFields) {
    const global = draftGlobalValues(model);
    const form = model.models?.formValues || {};
    const params = requestBodyAsParams(lastDraftSave?.requestBody || lastDraftRequest?.requestBody)
      || new URLSearchParams();
    let jsonBody = {};
    try {
      jsonBody = JSON.parse(params.get("jsonBody") || "{}");
    } catch (_) {
      jsonBody = {};
    }
    const nativeCustomSaleProp = Array.isArray(jsonBody.customSaleProp)
      ? jsonBody.customSaleProp
      : [];

    const hasNativeBaseline = Boolean(params.get("jsonBody"));
    if (!hasNativeBaseline) {
      DRAFT_GLOBAL_FIELDS.forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(global, key)) jsonBody[key] = global[key];
      });
    }
    const formFields = Array.isArray(requestedFields)
      ? new Set(requestedFields.filter((key) => DRAFT_FORM_FIELDS.has(key)))
      : DEFAULT_DRAFT_FORM_FIELDS;
    formFields.forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(form, key)) jsonBody[key] = form[key];
    });
    if (
      formFields.has("customSaleProp") &&
      Array.isArray(form.customSaleProp) &&
      Array.isArray(jsonBody.customSaleProp)
    ) {
      jsonBody.customSaleProp = form.customSaleProp.map((value, index) => ({
        ...(nativeCustomSaleProp[index] || {}),
        ...value,
        uploadConfig: {
          ...(nativeCustomSaleProp[index]?.uploadConfig || {}),
          ...(value?.uploadConfig || {})
        }
      }));
    }
    jsonBody.dbDraftId = String(draftId);
    jsonBody.draftIdKey ||= "dbDraftId";
    jsonBody.icmp_global = {
      ...(jsonBody.icmp_global || {}),
      ...(!hasNativeBaseline
        ? Object.fromEntries(
          Array.from(DRAFT_GLOBAL_FIELDS)
            .filter((key) => Object.prototype.hasOwnProperty.call(global, key))
            .map((key) => [key, global[key]])
        )
        : {}),
      dbDraftId: String(draftId)
    };

    params.set("id", String(draftId));
    params.set("dbDraftId", String(draftId));
    params.set("jsonBody", JSON.stringify(jsonBody));
    return params;
  }

  async function updateDraftDirect(requestedFields) {
    const model = getModels()[0];
    const global = draftGlobalValues(model);
    const form = model.models?.formValues || {};
    let draftId =
      new URLSearchParams(location.search).get("dbDraftId") ||
      global.dbDraftId ||
      global.draftId ||
      lastDraftSave?.draftId ||
      "";
    const catId = global.catId || form.category?.catId || form.category?.id || "";
    if (!draftId) throw new Error("direct_draft_update_missing_draft_id");
    if (!catId) throw new Error("direct_draft_update_missing_category_id");

    const body = draftUpdateBody(model, draftId, requestedFields);
    const headers = {
      "accept": "application/json, text/plain, */*",
      "content-type": "application/x-www-form-urlencoded",
      "x-requested-with": "XMLHttpRequest"
    };
    const token = xsrfToken();
    if (!token) throw new Error("direct_draft_update_missing_xsrf_token");
    headers["x-xsrf-token"] = token;
    const response = await fetch(
      `https://item.upload.taobao.com/sell/draftOp/update.json?catId=${encodeURIComponent(catId)}`,
      { method: "POST", body, credentials: "include", headers }
    );
    const responseText = await response.text();
    if (!response.ok) {
      throw new Error(`direct_draft_update_failed_http_${response.status}: ${responseText.slice(0, 160)}`);
    }
    let result = null;
    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch (_) {
      result = { raw: responseText };
    }
    if (result?.success === false) {
      throw new Error(`direct_draft_update_rejected: ${responseText.slice(0, 200)}`);
    }
    return {
      updated: true,
      draftId: String(draftId),
      draftUrl: `https://item.upload.taobao.com/sell/v2/draft.htm?dbDraftId=${draftId}`,
      response: result
    };
  }

  function draftState() {
    const model = getModels()[0];
    return {
      url: location.href,
      draftId:
        new URLSearchParams(location.search).get("dbDraftId") ||
        model.models?.global?.dbDraftId ||
        model.models?.global?.draftId ||
        "",
      isDraftPage: /\/draft\.htm$/.test(location.pathname)
    };
  }

  function navigateWithoutPrompt(url) {
    beforeUnloadListeners.forEach((options, listener) => {
      nativeWindowRemoveEventListener.call(window, "beforeunload", listener, options);
    });
    beforeUnloadListeners.clear();
    window.onbeforeunload = null;
    suppressNextBeforeUnload = true;
    if (!url || url === location.href) location.reload();
    else location.assign(url);
  }

  const actions = {
    async SET_PRELOAD_PATCH(payload) {
      preloadPatch = payload;
      if (window.Json?.models?.formValues || window.Json2?.models?.formValues) {
        preloadResult = applyModelPatch(payload.payload, payload.assets || {});
      }
      return { queued: true, result: preloadResult };
    },
    async GET_MODEL_SCHEMA() {
      await waitForModel();
      return modelSchema();
    },
    async UPLOAD_MEDIA(payload) {
      return uploadMedia(payload);
    },
    async UPLOAD_VIDEO() {
      return { uploaded: false, warning: "video_upload_not_supported_yet" };
    },
    async APPLY_MODEL_PATCH(payload) {
      await waitForModel();
      return applyModelPatch(payload.payload, payload.assets, payload.options || {});
    },
    async APPLY_DOM_FIELDS(payload) {
      await waitForModel();
      return {
        updated: await applyDomFields(payload.payload),
        resolvedFields: resolvedAttributeLabels()
      };
    },
    async APPLY_DOM_SKUS(payload) {
      await waitForModel();
      let built = null;
      applyEveryModel((model) => {
        built = applySku(model, payload.assets || {}, payload.payload);
      });
      await sleep(300);
      let rendered = null;
      let rows = visibleSkuRows();
      if (rows.length >= (payload.payload?.skus || []).length) {
        rendered = {
          created: false,
          rowCount: rows.length,
          rows: await fillRenderedSkuRows(rows, payload.payload?.skus || [])
        };
      } else {
        try {
          rendered = await ensureDomSkuRows(payload.payload);
          rows = visibleSkuRows();
        } catch (error) {
          if (!skuCreationFallbackError(error)) throw error;
          closeSkuCreateDialog();
          applyEveryModel((model) => {
            built = applySku(model, payload.assets || {}, payload.payload);
          });
          rows = visibleSkuRows();
          rendered = {
            created: false,
            rowCount: rows.length,
            rows: rows.length ? await fillRenderedSkuRows(rows, payload.payload?.skus || []) : [],
            modelOnlyFallback: true,
            warning: Core.text(error?.message || error)
          };
        }
      }
      const enrichment = rows.length
        ? await applyRenderedSkuEnrichment(rows, built?.sku || [])
        : { specImageCount: 0, searchImageCount: 0, classificationCount: 0 };
      return {
        ...rendered,
        ...enrichment,
        skuImageCount: (built?.sku || []).filter(
          (sku) => Array.isArray(sku.skuPicture) && sku.skuPicture.length
        ).length,
        skuClassificationCount: (built?.sku || []).filter(
          (sku) => Core.text(sku.skuQuality?.value)
        ).length
      };
    },
    async APPLY_SECOND_PASS(payload) {
      await waitForModel();
      return selectSecondPass(payload.payload);
    },
    async VERIFY_FORM(payload) {
      await waitForModel();
      const result = Core.verifyPublishModel(getModels()[0], payload.payload);
      const issues = Array.from(result.issues || []);
      if (brandDomMissing(payload.payload)) issues.push("brand_dom_missing");
      if (hasNativeMainImageRatioError()) issues.push("main_image_ratio_invalid");
      if (hasNativeSkuSearchRatioError()) issues.push("sku_search_image_ratio_invalid");
      const requiresRenderedSkus =
        payload.options?.requireRenderedSkus !== false &&
        (payload.payload?.skus || []).length > 0 &&
        getModels().some((model) => model.components?.sku?.props?.uiType === "newSku");
      const renderedSkus = requiresRenderedSkus ? verifyRenderedSkuRows(payload.payload) : null;
      if (renderedSkus?.ok) {
        [
          "sku_count_mismatch",
          "sku_values_missing",
          "sku_dom_missing",
          "sku_dom_values_mismatch",
          "sku_dom_images_missing",
          "sku_dom_classification_missing"
        ]
          .forEach((issue) => {
            const index = issues.indexOf(issue);
            if (index >= 0) issues.splice(index, 1);
          });
      } else if (renderedSkus) {
        if (renderedSkus.rowCount < renderedSkus.expectedCount) issues.push("sku_dom_missing");
        else {
          if (!renderedSkus.rowValuesMatch) issues.push("sku_dom_values_mismatch");
          if (!renderedSkus.imagesMatch) issues.push("sku_dom_images_missing");
          if (!renderedSkus.classificationsMatch) issues.push("sku_dom_classification_missing");
        }
      }
      return {
        ...result,
        ok: issues.length === 0,
        issues: Array.from(new Set(issues)),
        renderedSkus,
        resolvedFields: resolvedAttributeLabels(),
        draft: draftState()
      };
    },
    async SAVE_DRAFT() {
      await waitForModel();
      return saveDraft();
    },
    async UPDATE_DRAFT_DIRECT(payload) {
      await waitForModel();
      return updateDraftDirect(payload?.fields);
    },
    async GET_DRAFT_STATE() {
      await waitForModel();
      return draftState();
    },
    async NAVIGATE(payload) {
      const url = Core.text(payload?.url) || location.href;
      window.setTimeout(() => navigateWithoutPrompt(url), 50);
      return { queued: true, url };
    }
  };

  window.addEventListener("message", async (event) => {
    if (event.source !== window) return;
    const message = event.data;
    if (!message || message.channel !== CHANNEL || message.direction !== "request") return;
    const action = actions[message.action];
    if (!action) {
      respond(message.requestId, false, null, `未知桥接动作: ${message.action}`);
      return;
    }
    try {
      respond(message.requestId, true, await action(message.payload || {}), null);
    } catch (error) {
      respond(message.requestId, false, null, error);
    }
  });
})();





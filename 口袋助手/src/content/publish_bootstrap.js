(function () {
  "use strict";
  if (window.__PH_PUBLISH_BOOTSTRAP_LOADED__) return;
  window.__PH_PUBLISH_BOOTSTRAP_LOADED__ = true;
  if (!/\/sell\/v2\/(publish|draft)\.htm$/.test(location.pathname)) return;

  const Core = window.__PHPublishCore;
  if (!Core || typeof chrome === "undefined" || !chrome.storage?.local) return;

  function groupAssets(uploaded, payload) {
    const rawBySource = new Map();
    const anySquareBySource = new Map();
    const mainSquareBySource = new Map();
    const mobileSquareBySource = new Map();
    const skuSquareBySource = new Map();
    (uploaded || []).forEach((asset) => {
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
      sku: payload.skus.map((sku) => resolveRaw(sku.image, "sku", sku.sourceKey)).filter(Boolean),
      skuSearch: payload.skus.map((sku) => resolveSquare(sku.image, sku.sourceKey)).filter(Boolean)
    };
  }

  chrome.storage.local.get(["phMoveTask", "phConfig"], (stored) => {
    const task = stored.phMoveTask;
    const runtime = task?.publishRuntime || {};
    if (!task || !runtime.preloadRequested) return;
    const payload = task.publishPayload || Core.buildPublishPayload(task, stored.phConfig || {});
    window.postMessage({
      channel: "PH_PUBLISH_BRIDGE_V1",
      direction: "request",
      requestId: `bootstrap-${Date.now()}`,
      action: "SET_PRELOAD_PATCH",
      payload: {
        payload,
        assets: groupAssets(runtime.uploadedAssets || [], payload)
      }
    }, "*");
  });
})();



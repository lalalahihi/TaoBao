(function () {
  "use strict";
  if (window.__PH_SOURCE_DETAIL_BRIDGE_LOADED__) return;
  if (!/(^|\.)item\.taobao\.com$|(^|\.)detail\.tmall\.com$/.test(location.hostname)) return;
  window.__PH_SOURCE_DETAIL_BRIDGE_LOADED__ = true;

  const CHANNEL = "PH_SOURCE_DETAIL_BRIDGE_V1";
  const Core = window.__PHSourceCategoryCore;
  const cache = new Map();

  function sleep(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  async function waitForMtop(timeout = Number(window.__PH_SOURCE_DETAIL_MTOP_TIMEOUT__) || 15000) {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      if (typeof window.lib?.mtop?.request === "function") return window.lib.mtop;
      await sleep(100);
    }
    throw new Error("source_detail_mtop_unavailable");
  }

  async function getSourceCategory(itemId) {
    const id = Core.text(itemId);
    if (!id) throw new Error("missing_item_id");
    if (cache.has(id)) return cache.get(id);

    const request = (async () => {
      try {
        const mtop = await waitForMtop();
        const response = await mtop.request({
          api: "mtop.taobao.detail.getdetail",
          v: "6.0",
          data: { itemNumId: id },
          timeout: 10000
        });
        return Core.parseDetailCategoryResponse(response);
      } catch (error) {
        const response = {
          ret: error?.ret || [],
          data: error?.data || {}
        };
        const parsed = Core.parseDetailCategoryResponse(response);
        return {
          ...parsed,
          debug: {
            ...parsed.debug,
            status: parsed.debug.status === "empty" ? "error" : parsed.debug.status,
            message: String(error?.message || error?.ret?.[0] || error || "")
          }
        };
      }
    })();
    cache.set(id, request);
    return request;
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

  window.addEventListener("message", async (event) => {
    if (event.source !== window) return;
    const message = event.data;
    if (!message || message.channel !== CHANNEL || message.direction !== "request") return;
    if (message.action !== "GET_SOURCE_CATEGORY") {
      respond(message.requestId, false, null, `unknown_source_detail_action:${message.action}`);
      return;
    }
    try {
      respond(
        message.requestId,
        true,
        await getSourceCategory(message.payload?.itemId),
        null
      );
    } catch (error) {
      respond(message.requestId, false, null, error);
    }
  });
})();

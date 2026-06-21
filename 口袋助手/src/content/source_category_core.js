(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.__PHSourceCategoryCore = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function text(value) {
    return String(value == null ? "" : value).trim();
  }

  function classifyRet(ret) {
    const message = Array.isArray(ret) ? ret.join(" ") : text(ret);
    if (!message) return "empty";
    if (/SUCCESS/i.test(message)) return "ok";
    if (/CAPTCHA|RGV587|风控|验证码|哨兵|非法访问|挤爆/i.test(message)) {
      return "risk_or_captcha";
    }
    return "error";
  }

  function parseDetailCategoryResponse(response) {
    const item = response?.data?.item || {};
    const categoryId = text(item.categoryId);
    const rootCategoryId = text(item.rootCategoryId);
    const title = text(item.title);
    const status = classifyRet(response?.ret);
    return {
      categoryId,
      rootCategoryId,
      title,
      source: categoryId ? "detail_getdetail_mtop" : "",
      debug: {
        status: categoryId ? "ok" : status,
        ret: Array.isArray(response?.ret) ? text(response.ret[0]) : text(response?.ret)
      }
    };
  }

  function buildSourceCategory(result) {
    const categoryId = text(result?.categoryId);
    if (!categoryId) return null;
    return {
      sourceCatId: categoryId,
      sourceRootCatId: text(result?.rootCategoryId),
      sourceCategoryName: "",
      sourceCategoryPath: "",
      sourceCategoryPathText: "",
      sourceCategoryLeafName: "",
      sourceCategorySource: result?.source || "detail_getdetail_mtop",
      sourceCategoryDebug: {
        detailGetdetail: result?.debug?.status || "ok",
        detailGetdetailRet: result?.debug?.ret || ""
      }
    };
  }

  return {
    buildSourceCategory,
    classifyRet,
    parseDetailCategoryResponse,
    text
  };
});

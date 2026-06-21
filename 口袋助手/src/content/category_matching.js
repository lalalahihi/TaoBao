(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.__PHCategoryMatching = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  function text(value) {
    return String(value == null ? "" : value).replace(/\s+/g, " ").trim();
  }

  function idOf(candidate) {
    return text(candidate?.id ?? candidate?.categoryId ?? candidate?.catId ?? candidate?.submitId);
  }

  function nameOf(candidate) {
    return text(candidate?.name ?? candidate?.leafName ?? candidate?.text);
  }

  function pathOf(candidate) {
    const value = candidate?.path ?? candidate?.segments ?? candidate?.pathText ?? candidate?.text;
    if (Array.isArray(value)) {
      return value.flatMap((part) => text(part).split(/\s*(?:>|\/|》|➔)\s*/)).map(text).filter(Boolean);
    }
    return text(value).split(/\s*(?:>|\/|》|➔)\s*/).map(text).filter(Boolean);
  }

  function pathText(candidate) {
    return pathOf(candidate).join(">");
  }

  function leafFromPath(value) {
    const parts = text(value)
      .replace(/[＞>》→]/g, "/")
      .split(/[\/\-－—–|｜]/)
      .map(text)
      .filter(Boolean);
    return parts.length ? parts[parts.length - 1] : "";
  }

  function isGenericCategoryName(value) {
    const leaf = leafFromPath(value) || text(value);
    return /^(其他|其它|其余|其他类|其它类)$/i.test(leaf);
  }

  function hasGenericSourceCategory(context = {}) {
    return [
      context.sourceCategoryLeafName,
      context.sourceCategoryName,
      context.sourcePathText,
      context.keyword
    ].some(isGenericCategoryName);
  }

  function isWeakParameterValue(value) {
    const current = text(value);
    if (!current || isGenericCategoryName(current)) return true;
    if (/^(汽车配件|汽车用品|零配件|配件|附件|通用|其他|其它)$/i.test(current)) return true;
    if (/^(黑|白|灰|米|红|蓝|绿|黄|银|金|棕|透明|哑光|亮光|深灰|浅灰|黑色|白色|灰色|米色|红色|蓝色|绿色|黄色|银色|金色)$/.test(current)) return true;
    if (/^(一年|两年|俩年|三年|质保|保修|现货|默认|标准|升级|加强|普通|豪华|经典|基础|单拍|勿拍|咨询|备注)$/i.test(current)) return true;
    return false;
  }

  function splitParameterValue(value) {
    const raw = text(value);
    if (!raw) return [];
    return raw
      .split(/[，,;；、\n\/]+/)
      .map((part) => text(part).replace(/[【】\[\]（）()]/g, "").trim())
      .filter(Boolean);
  }

  function buildParameterCategoryHints(parameters = {}) {
    const result = [];
    const push = (value) => {
      const current = text(value);
      if (current && !isWeakParameterValue(current) && !result.includes(current)) result.push(current);
    };
    Object.entries(parameters || {}).forEach(([key, value]) => {
      const label = text(key);
      if (!label || /^(品牌|型号|适用|适配|车系|厂家|产地|货号|编码)$/i.test(label)) return;
      const categoryLikeLabel = /类目|分类|类别|品类|类型|配件|部件|系统/.test(label);
      const skuNameLikeLabel = /颜色分类|规格|款式/.test(label);
      if (!categoryLikeLabel && !skuNameLikeLabel) return;
      const parts = splitParameterValue(value);
      if (categoryLikeLabel && parts.length <= 1) {
        push(parts[0] || value);
        return;
      }
      parts.slice(0, 3).forEach(push);
    });
    return result.slice(0, 5);
  }

  function buildCategorySearchKeywords(options = {}) {
    const result = [];
    const push = (value) => {
      const current = text(value);
      if (current && !isGenericCategoryName(current) && !result.includes(current)) result.push(current);
    };
    if (String(options.categoryType) === "2") push(options.customName);
    push(options.sourceCategoryLeafName);
    push(leafFromPath(options.sourceCategoryPathText || options.sourceCategoryPath));
    push(leafFromPath(options.sourceCategoryName));
    push(leafFromPath(options.basicCategoryName));
    buildParameterCategoryHints(options.parameters).forEach(push);
    push(options.title);
    return result;
  }

  function filterPublishableCategoryCandidates(candidates) {
    return (Array.isArray(candidates) ? candidates : [])
      .filter(Boolean)
      .filter((candidate) => candidate.publish !== false && candidate.leaf !== false);
  }

  function pickCategoryCandidate(candidates, context = {}) {
    const list = Array.isArray(candidates) ? candidates.filter(Boolean) : [];
    if (!list.length) return null;

    const sourceId = text(context.sourceCategoryId);
    const strictSourceId = sourceId && !hasGenericSourceCategory(context);
    if (strictSourceId) {
      const candidatesWithId = list.filter((candidate) => idOf(candidate));
      const byId = candidatesWithId.filter((candidate) => idOf(candidate) === sourceId);
      if (byId.length === 1) return byId[0];
      if (byId.length > 1) return null;
      if (candidatesWithId.length) return null;
    }

    const sourcePath = text(context.sourcePathText).replace(/\s*(?:>|\/|》|➔)\s*/g, ">");
    if (sourcePath && !isGenericCategoryName(sourcePath)) {
      const byPath = list.filter((candidate) => pathText(candidate) === sourcePath);
      if (byPath.length === 1) return byPath[0];
    }

    const keyword = text(context.keyword);
    if (keyword && !isGenericCategoryName(keyword)) {
      const exact = list.filter((candidate) => nameOf(candidate) === keyword || pathText(candidate) === keyword);
      if (exact.length === 1) return exact[0];
    }

    return list.length === 1 ? list[0] : null;
  }

  function uniq(values) {
    const out = [];
    for (const value of values) {
      const current = text(value);
      if (current && !out.includes(current)) out.push(current);
    }
    return out;
  }

  function isNoBrandCandidate(value) {
    const current = text(value).replace(/\s+/g, "");
    return /^(无品牌|无品牌\/无注册商标|无注册商标)$/.test(current);
  }

  function buildAttributeCandidates(options = {}) {
    const values = uniq(
      text(options.value)
        .split(",")
        .map(text)
        .filter(Boolean)
    );
    if (!options.isBrand) return values;

    const brandType = Number(options.brandType || 1);
    if (brandType === 2) return ["\u65e0\u54c1\u724c"];
    if (brandType === 3) return ["OTHER"];
    if (brandType === 4) {
      const custom = text(options.customBrandName);
      return custom ? uniq([custom, "\u65e0\u54c1\u724c"]) : ["\u65e0\u54c1\u724c"];
    }

    const realBrands = values.filter((value) => !isNoBrandCandidate(value));
    const fallback = values.find(isNoBrandCandidate) || "\u65e0\u54c1\u724c";
    return uniq([...realBrands, fallback]);
  }

  function matchOptionText(options, candidate) {
    const wanted = text(candidate);
    if (!wanted) return null;
    const list = Array.isArray(options) ? options : [];
    return (
      list.find((option) => text(option) === wanted) ||
      list.find((option) => {
        const current = text(option);
        return current && (current.includes(wanted) || wanted.includes(current));
      }) ||
      null
    );
  }

  function isEditableAttributeInput(input = {}) {
    return (
      String(input.tagName || "").toUpperCase() === "INPUT" &&
      input.readOnly !== true &&
      input.disabled !== true
    );
  }

  function shouldContinueAttributePasses(state = {}) {
    const passIndex = Number(state.passIndex || 0);
    const itemCount = Number(state.itemCount || 0);
    const previousItemCount = Number(state.previousItemCount || 0);
    const progressCount = Number(state.progressCount || 0);
    const idlePasses = Number(state.idlePasses || 0);
    if (passIndex < 2) return true;
    if (progressCount > 0 || itemCount > previousItemCount) return true;
    return idlePasses < 3;
  }

  return {
    buildCategorySearchKeywords,
    buildAttributeCandidates,
    filterPublishableCategoryCandidates,
    idOf,
    isEditableAttributeInput,
    isGenericCategoryName,
    isNoBrandCandidate,
    matchOptionText,
    nameOf,
    pathOf,
    pathText,
    pickCategoryCandidate,
    shouldContinueAttributePasses
  };
});




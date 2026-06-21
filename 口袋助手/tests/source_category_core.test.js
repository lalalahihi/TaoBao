const test = require("node:test");
const assert = require("node:assert/strict");

const {
  buildSourceCategory,
  classifyRet,
  parseDetailCategoryResponse
} = require("../src/content/source_category_core.js");

test("parses the real leaf category id returned by detail.getdetail", () => {
  const parsed = parseDetailCategoryResponse({
    ret: ["SUCCESS::调用成功"],
    data: {
      item: {
        categoryId: "50012867",
        rootCategoryId: "201162107",
        title: "天窗滑块"
      }
    }
  });

  assert.equal(parsed.categoryId, "50012867");
  assert.equal(parsed.rootCategoryId, "201162107");
  assert.equal(parsed.source, "detail_getdetail_mtop");
  assert.equal(parsed.debug.status, "ok");
});

test("never treats the root category id as the leaf category id", () => {
  const parsed = parseDetailCategoryResponse({
    ret: ["SUCCESS::调用成功"],
    data: { item: { rootCategoryId: "201162107" } }
  });

  assert.equal(parsed.categoryId, "");
  assert.equal(parsed.rootCategoryId, "201162107");
  assert.equal(buildSourceCategory(parsed), null);
});

test("classifies risk and captcha responses without bypassing them", () => {
  assert.equal(classifyRet(["RGV587_ERROR::验证码拦截"]), "risk_or_captcha");
  assert.equal(classifyRet(["FAIL_SYS_SERVICE_INNER_FAULT::服务内部故障"]), "error");
});

test("builds the collector source category contract from a leaf id", () => {
  assert.deepEqual(
    buildSourceCategory({
      categoryId: "50011043",
      rootCategoryId: "50010404",
      source: "detail_getdetail_mtop",
      debug: { status: "ok", ret: "SUCCESS::调用成功" }
    }),
    {
      sourceCatId: "50011043",
      sourceRootCatId: "50010404",
      sourceCategoryName: "",
      sourceCategoryPath: "",
      sourceCategoryPathText: "",
      sourceCategoryLeafName: "",
      sourceCategorySource: "detail_getdetail_mtop",
      sourceCategoryDebug: {
        detailGetdetail: "ok",
        detailGetdetailRet: "SUCCESS::调用成功"
      }
    }
  );
});

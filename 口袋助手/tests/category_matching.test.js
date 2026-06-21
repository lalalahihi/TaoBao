const test = require("node:test");
const assert = require("node:assert/strict");

const {
  buildCategorySearchKeywords,
  buildAttributeCandidates,
  filterPublishableCategoryCandidates,
  isEditableAttributeInput,
  matchOptionText,
  pickCategoryCandidate,
  shouldContinueAttributePasses
} = require("../src/content/category_matching.js");

test("uses the full product title as the final category search fallback", () => {
  assert.deepEqual(
    buildCategorySearchKeywords({
      categoryType: 2,
      customName: "自定义类目",
      sourceCategoryLeafName: "天窗及配件",
      sourceCategoryPathText: "汽车零部件/内饰系统/天窗及配件",
      title: "睿石滑块适配本田CRV"
    }),
    ["自定义类目", "天窗及配件", "睿石滑块适配本田CRV"]
  );
});

test("still searches by title when every source category field is empty", () => {
  assert.deepEqual(
    buildCategorySearchKeywords({ title: "品牌运动短裤男女款夏季速干" }),
    ["品牌运动短裤男女款夏季速干"]
  );
});

test("picks the candidate whose category id matches the source category id", () => {
  const candidates = [
    { id: "100", name: "Paper", path: ["Office", "Paper"] },
    { id: "50102001", name: "Paper", path: ["Art", "Paper"] }
  ];

  assert.deepEqual(
    pickCategoryCandidate(candidates, {
      sourceCategoryId: "50102001",
      keyword: "Paper"
    }),
    candidates[1]
  );
});

test("does not guess the first category when several candidates are ambiguous", () => {
  const candidates = [
    { id: "100", name: "Paper", path: ["Office", "Paper"] },
    { id: "200", name: "Paper", path: ["Art", "Paper"] }
  ];

  assert.equal(
    pickCategoryCandidate(candidates, {
      sourceCategoryId: "999",
      keyword: "Paper"
    }),
    null
  );
});

test("rejects one candidate when its id differs from the known source category id", () => {
  const candidate = { id: "100", name: "Paper", path: ["Office", "Paper"] };
  assert.equal(
    pickCategoryCandidate([candidate], {
      sourceCategoryId: "50102001",
      keyword: "Paper"
    }),
    null
  );
});

test("treats generic other source categories as weak signals", () => {
  const candidate = {
    id: "12345",
    name: "车用窗帘",
    path: ["汽车用品/电子/清洗/改装", "汽车防护用品", "车用窗帘"]
  };

  assert.equal(
    pickCategoryCandidate([candidate], {
      sourceCategoryId: "50016293",
      sourceCategoryLeafName: "其他",
      sourcePathText: "汽车零部件/养护/美容/维保 > 其他",
      keyword: "睿石支架适用宝马5系7系 F02 F07 F18后车门窗帘遮阳帘维修包"
    }),
    candidate
  );
});

test("allows one unambiguous category candidate", () => {
  const candidate = { id: "50102001", name: "Paper", path: ["Art", "Paper"] };
  assert.equal(pickCategoryCandidate([candidate], { keyword: "Paper" }), candidate);
});

test("only counts publishable leaf categories as official candidates", () => {
  const publishableLeaf = { id: "50102001", name: "Paper", publish: true, leaf: true };
  assert.deepEqual(
    filterPublishableCategoryCandidates([
      publishableLeaf,
      { id: "100", name: "Office", publish: false, leaf: true },
      { id: "200", name: "Stationery", publish: true, leaf: false }
    ]),
    [publishableLeaf]
  );
});

test("keeps candidates when the official response omits publish and leaf flags", () => {
  const candidate = { id: "50102001", name: "Paper" };
  assert.deepEqual(filterPublishableCategoryCandidates([candidate]), [candidate]);
});

test("uses category-like parameters as search hints but not brand alone", () => {
  assert.deepEqual(
    buildCategorySearchKeywords({
      sourceCategoryLeafName: "其他",
      sourceCategoryPathText: "汽车零部件/养护/美容/维保 > 其他",
      parameters: {
        品牌: "睿石",
        零配件分类: "汽车配件",
        配件类型: "车门窗帘",
        颜色分类: "左后车窗遮阳帘支架,右后车窗遮阳帘支架"
      },
      title: "睿石支架适用宝马5系7系 F02 F07 F18后车门窗帘遮阳帘维修包"
    }),
    [
      "车门窗帘",
      "左后车窗遮阳帘支架",
      "右后车窗遮阳帘支架",
      "睿石支架适用宝马5系7系 F02 F07 F18后车门窗帘遮阳帘维修包"
    ]
  );
});

test("matches the full path even when one path segment contains slashes", () => {
  const wanted = { name: "Parts", path: ["Automotive/Maintenance", "Interior", "Parts"] };
  const other = { name: "Parts", path: ["Office", "Parts"] };
  assert.equal(
    pickCategoryCandidate([wanted, other], {
      keyword: "Parts",
      sourcePathText: "Automotive > Maintenance > Interior > Parts"
    }),
    wanted
  );
});

test("falls back to no-brand after trying the collected source brand", () => {
  assert.deepEqual(
    buildAttributeCandidates({
      label: "Brand",
      value: "Source Brand",
      isBrand: true,
      brandType: 1
    }),
    ["Source Brand", "\u65e0\u54c1\u724c"]
  );
});

test("tries a collected real brand before no-brand even if raw values include no-brand first", () => {
  assert.deepEqual(
    buildAttributeCandidates({
      label: "Brand",
      value: "\u65e0\u54c1\u724c,\u777f\u77f3",
      isBrand: true,
      brandType: 1
    }),
    ["\u777f\u77f3", "\u65e0\u54c1\u724c"]
  );
});
test("uses no-brand only when the move configuration explicitly requests it", () => {
  assert.deepEqual(
    buildAttributeCandidates({
      label: "Brand",
      value: "Source Brand",
      isBrand: true,
      brandType: 2
    }),
    ["\u65e0\u54c1\u724c"]
  );
});

test("prefers exact option text before a containing option", () => {
  const options = ["Source Brand Official", "Source Brand"];
  assert.equal(matchOptionText(options, "Source Brand"), "Source Brand");
});

test("treats an editable autocomplete model input as free text", () => {
  assert.equal(
    isEditableAttributeInput({
      tagName: "INPUT",
      readOnly: false,
      disabled: false,
      role: "combobox",
      name: "p-20000~1"
    }),
    true
  );
});

test("does not treat the readonly brand combobox input as free text", () => {
  assert.equal(
    isEditableAttributeInput({
      tagName: "INPUT",
      readOnly: true,
      disabled: false,
      role: "combobox",
      name: ""
    }),
    false
  );
});

test("keeps scanning while late category attributes may still mount", () => {
  assert.equal(
    shouldContinueAttributePasses({
      passIndex: 0,
      itemCount: 1,
      previousItemCount: 0,
      progressCount: 0,
      idlePasses: 1
    }),
    true
  );
});

test("stops scanning after several stable idle passes", () => {
  assert.equal(
    shouldContinueAttributePasses({
      passIndex: 4,
      itemCount: 2,
      previousItemCount: 2,
      progressCount: 0,
      idlePasses: 3
    }),
    false
  );
});




# 问题 09 - 发布页主图上传 V2 与 SKU 销售规格自动创建 开发日志

## 1. 开发日期

2026-05-26（经验设计 + 多 selector 兜底，待 Chrome 实测后回调微调）

## 2. 对应任务单问题编号

问题 09：发布页主图上传 V2 与 SKU 销售规格自动创建

## 3. 本次开发目标

```
1. 适配淘宝新版主图上传：页面不暴露 input[type=file]，点上传卡片后才创建
2. 自动创建销售规格："+创建规格" → 写规格名 → 逐个添加 SKU 选项
3. SKU 表格生成后调 fillSkuTable（问题 08 既有）填价格/库存
4. SKU 图片上传留到下个迭代
```

## 4. 修改文件列表

```text
口袋助手/src/content/shared.js
  - 新增 isElementVisible(el)：判可见 (width/height/display/visibility/opacity)
  - 新增 findVisibleByText(text, options)：找文本相等/包含的可见节点（叶子优先）
  - 新增 waitForVisibleElement(predicate, options)：轮询等可见元素出现，
    不抛异常返回 null
  - window.__PH 暴露上述三个工具

口袋助手/src/content/publish_panel.js
  - STEP_ORDER 增 sku_spec 步：init / main_images / basic_fields /
    【sku_spec】 / sku_fields / review_check
  - 重写 uploadMainImages：增 findUploadCard 点击卡片唤起 file input 的兜底路径
  - 新增 findMainImageFileInput / findUploadCard
  - 新增 createSkuSpec(snapshot)：主入口
  - 新增 findCreateSpecButton：找"+创建规格"按钮（8 个文本变体）
  - 新增 fillSkuPropName：路径 a input / 路径 b next-select trigger
  - 新增 addSkuPropValue：写 input + Enter + "添加"按钮兜底
  - runAutomation 主流程加入 sku_spec 步：basic_fields 完成后先创建规格
    再填 SKU 表
```

## 5. 新增文件列表

无。SKU 图片上传留下个迭代。

## 6. 核心实现逻辑

### 6.1 shared.findVisibleByText / waitForVisibleElement

```js
function isElementVisible(el) {
  // rect.width/height > 0 + display ≠ none + visibility ≠ hidden + opacity ≠ 0
}

function findVisibleByText(text, { exact = true, tagSelector = "*" } = {}) {
  // 优先叶子（无 children）匹配 textContent
  // 二次：放宽到 innerText 匹配（含子节点的容器也可）
  // 返回可见命中节点；否则 null
}

function waitForVisibleElement(predicate, { timeout = 6000, interval = 200 }) {
  // 轮询 predicate（function 或 selector 字符串），返回可见 element 或 null
}
```

### 6.2 主图上传 V2

```text
uploadMainImages 流程：
  1. images = snapshot.media.pcMainImages 前 5 张
     兜底用 mobileMainImages
  2. fileInput = findMainImageFileInput()
     直接 query input[type=file]（含 hidden）
  3. 若未找到：findUploadCard() → clickWithReactFallback → wait 800ms → 再 query
  4. fileInput 仍 null → 返回 warning 让用户人工上传
  5. fetch image → blob → File（在 background fetch 跨域）
  6. DataTransfer.items.add(file) × N → Object.defineProperty fileInput.files getter
     兜底：fileInput.files = dt.files（某些浏览器直接赋值不会 throw）
  7. dispatchEvent("change") → 淘宝侧识别为上传成功
```

findUploadCard 文本候选：上传图片 / 添加图片 / 点击上传 / 添加主图 / 上传主图。
命中后 `closest('[class*="upload"], [class*="Upload"], [role="button"], button, .next-btn')`
取真正可点的容器。

### 6.3 createSkuSpec：三段动作流

```js
async function createSkuSpec(snapshot) {
  // 1. 守护：locateSkuRows().length > 0 → 已经有 SKU 表，跳过
  // 2. findCreateSpecButton() → clickWithReactFallback → wait 600ms
  // 3. fillSkuPropName(propName)：
  //    a. input[placeholder*='规格名'] / 'as:颜色' / '销售规格' → commitInputValue
  //    b. next-select trigger（label 含 规格名/销售规格/属性名）→ click trigger →
  //       overlay div.options-item 按文本相等找 → invokeReactOnClick
  // 4. for each items[].rawName:
  //      addSkuPropValue(value)
  //      wait 250ms
  // 5. wait 1000ms 让淘宝按笛卡尔积渲染 SKU 表
  // 6. 返回 { valuesAdded, finalRows.length }
}
```

#### a) findCreateSpecButton

```js
const texts = [
  "+ 创建规格", "+创建规格", "创建销售规格",
  "添加销售规格", "添加规格", "+ 添加规格", "+添加规格", "创建规格"
];
for (const t of texts) {
  const node = findVisibleByText(t, { exact: false });
  if (node) return node.closest("button, [role='button'], .next-btn, a") || node;
}
```

8 个文本变体覆盖淘宝各种 UI 版本。`exact: false` 容忍前后空白和图标符号。

#### b) fillSkuPropName 双路径

```text
路径 a：input[placeholder*='规格名'|'如:颜色'|'销售规格']
        commitInputValue 写入 propName，校验 input.value
路径 b：next-select trigger（label 含 规格名/销售规格/属性名）
        click trigger → 等 600ms overlay 渲染
        在 overlay div.options-item / [role=option] / li 中找文本相等的选项
        invokeReactOnClick（必须走 React onClick，否则下拉关了但 state 不更新）
```

#### c) addSkuPropValue：写 + 回车 + 添加按钮兜底

```text
1. 找当前可见的规格值输入框：
   input[placeholder*='规格值']:not([disabled])
   input[placeholder*='如:红色']:not([disabled])
   input[placeholder*='如：红色']:not([disabled])
   input[placeholder*='销售属性值']:not([disabled])
   兜底：最后一个 visible 且 value="" 的 input
2. commitInputValue(input, value, { delayAfter: 120 })
3. dispatchKeyboard(input, "Enter")  ← 淘宝大量 input 监听 Enter 添加 tag
4. 兜底点击页面上"添加" / "+添加" 按钮（如果存在）
```

### 6.4 STEP_ORDER 调整与主流程接入

```text
runAutomation：
  init   → waitForPublishForm
  main_images → uploadMainImages (V2)
  basic_fields → fillBasicFields (标题/价格/库存/品牌/型号/商家编码)
  sku_spec → createSkuSpec  ← NEW
  sku_fields → fillSkuTable (基于 sku_spec 创建出的 SKU 表)
  review_check → 提示人工核对
```

`sku_spec` 失败时报 warning（"未识别创建入口"），但**不阻塞** `sku_fields`：
某些类目可能本来就没有 SKU 维度（如标品），可以跳过。

### 6.4 V3 重写（2026-05-28 项目经理反馈）

项目经理反馈：
1. 主图卡片有 `.drag-item / .main-content / .image-empty`，但页面**仍无** input[type=file]
2. SKU 弹窗里有"单层展示·自定义填写规格"和"分层展示"两个 radio/tab
3. 弹窗末尾必须点"确认创建"才能生成 SKU 表

针对反馈调整：

#### a) 主图上传 V3：双轨

```text
轨道 A（首选，沿用 V2）：
  1. findMainImageDropZones()
     class 优先：.drag-item / .main-content / .image-empty /
                .upload-card / .next-upload / [class*=dragItem|imageEmpty|uploadCard]
     文本兜底：上传图片 / 添加图片 / 点击上传 / 添加主图 / 上传主图
     过滤：排除祖先含 [class*=sku|detail] 的（属 SKU/详情区，非主图）
  2. 点击第一个 dropzone → wait 800ms → query input[type=file]
  3. 命中 → writeFilesToInput（DataTransfer + change）

轨道 B（兜底，新增）：
  1. dropZones 数组 / 数量分发：
     - len === 1：所有 File 一次 drop
     - len >= 2：每个 dropzone drop 一张（前 N 张）
  2. dropFilesToZone(zone, files):
     const dt = new DataTransfer();
     files.forEach(f => dt.items.add(f));
     const init = { bubbles: true, cancelable: true, composed: true,
                    clientX, clientY, dataTransfer: dt };
     zone.dispatchEvent(new DragEvent("dragenter", init));
     zone.dispatchEvent(new DragEvent("dragover", init));
     zone.dispatchEvent(new DragEvent("drop", init));
```

报告字段 `path: "fileInput" | "dropzone"`，便于实测时定位走了哪条路径。

#### b) SKU 规格创建 V2：单层 / 分层 双路径

```text
1. 点 + 创建规格 → 等弹窗（900ms）
2. chooseSingleLayerMode()：
   找 "单层展示·自定义填写规格" / "单层展示" / "自定义填写规格" / "自定义填写"
   → closest('[class*=radio|Radio|card|Card|tab|Tab], button, [role=button]')
   → clickWithReactFallback
   → mode = "single_layer"
3. 未命中单层 → chooseLayeredMode() 选"分层展示"
   → fillLayeredPrimary("颜色分类")：
       找"主色"label 周围 next-select trigger
       → 点开 overlay → 选 div.options-item[0]（首项主色）
   → mode = "layered"
4. 都没命中 → mode = "no_mode_switch"（仍尝试添加规格值，兼容旧弹窗）
5. 逐个 addSkuPropValue(rawName)
6. confirmCreateSpec()：找弹窗底部"确认创建/确定创建/确认/完成/保存"
   → closest("button, [role=button], .next-btn, a")
   → click
7. wait 1200ms 等淘宝按笛卡尔积生成 SKU 表
```

#### c) fillSkuTable 100% 匹配

```text
匹配优先级（高 → 低）：
  L1: rowText.includes(rawName)              ← 原始字符串包含
  L2: normalizedRowText.includes(normalize(rawName))  ← 去空白/标点/小写后
  L3: 首 cell.innerText === rawName          ← 严格相等
  L4: normalize(首 cell) === normalize(rawName)

usedItemIdx Set 记录已分配的 item，避免一 item 命中多行（淘宝有时
渲染 placeholder 行让 rawName 在多行中重叠）

汇报：
  - matchByNameCount / items.length 命中率（如 "11/11 (100%)"）
  - 未命中 rawName 列表（前 3 个 + 省略号）
```

readFirstCellText 排除纯数字 cell（价格/库存列），优先取真正的 SKU 名称列。

## 7. Chrome 实测步骤

```
1. 重新加载扩展
2. 类目页选定 → 跳 publish.htm
3. 浮窗 6 步状态条按序推进
4. main_images 步：
   - 期望 message：已写入 N 张主图（共 M 张），淘宝侧上传中
   - 检查页面是否出现上传进度条
5. sku_spec 步：
   - 期望 message：规格"颜色分类" 已写入 X/Y 个选项；SKU 表格 N 行
   - 检查页面是否生成 SKU 表
6. sku_fields 步（问题 08 既有）：
   - 期望 message：N 行 SKU：价格 P / 库存 Q / 按名称匹配 R
7. 控制台校验 phMoveTask.status === "needs_user_review"
8. 不点提交，截图右侧浮窗
```

## 8. Chrome 实测结果

待用户进入 publish.htm 后回写。本次代码层完成，`node --check` 通过。

### 8.1 口袋参谋参考插件学习记录（2026-05-28）

测试商品：

```text
https://item.taobao.com/item.htm?id=855810573361
```

口袋参谋源页采集确认框：

```text
商品标题：适配吉利博越PRO 远程FX天窗拉线天窗卷帘支架遮阳布天窗钢丝滑块
PC 主图：3 张
手机主图：3 张
详情图：6 张
主图视频：无
SKU 主图：有
规格类型：1 个
SKU 数量：8 个
```

确认搬运后的关键观察：

```text
1. 源页弹出“搬家完成”，同时新开淘宝发布页。
2. 新页最终进入：
   item.upload.taobao.com/sell/v2/publish.htm
   随后自动切到：
   item.upload.taobao.com/sell/v2/draft.htm?dbDraftId=...
3. URL 带 catId、keyProps、fromAICategory、fromAIPublish：
   - catId=50012867
   - 品牌 keyProp：ATK
   - 型号 keyProp：博越PRo
4. 右侧/中部状态框标题为“淘宝搬家”，状态节点依次出现：
   初始化 ✅
   主图上传 ✅
   填充基本属性 ✅
   填充sku属性 ✅
5. 图片上传不是直接写发布页 input[type=file]：
   口袋参谋点击发布页“上传图片”，打开淘宝“图片选择器” iframe，
   再使用图片空间里的“本地上传/上传结果”流程。
6. 上传文件命名规则清晰：
   855810573361_main_0.jpg
   855810573361_detail_0.jpg
   855810573361_sku_0.jpg
7. 当前样本图片选择器中出现：
   main_0~2：3 张
   detail_0~5：6 张
   sku_0~6 中可见多张，结合 SKU 数量为 8，后续需继续核对 sku_7 是否存在或是否复用。
8. 发布页最终生成 SKU 表：
   规格名：颜色分类
   SKU 行数：8 行
   每行已填价格和库存。
9. 标题已填入发布页，但被淘宝标题长度限制截断为 54/60 字符。
10. 品牌/型号已通过类目页 keyProps 带入：
    品牌：ATK
    型号：博越PRo
11. 页面未自动提交商品，仅停留在草稿/发布页供用户继续处理。
```

对口袋助手问题 09 的直接结论：

```text
1. 继续只靠 dropzone / fileInput 直写，不足以一比一还原口袋参谋。
2. 下一轮应优先复现“发布页上传卡片 -> 淘宝图片选择器 iframe -> 本地上传 -> 完成 -> 选择素材回填”的路径。
3. 图片需先按 itemId + 类型 + 序号生成 File：
   itemId_main_i.jpg
   itemId_detail_i.jpg
   itemId_sku_i.jpg
4. 主图上传验收不能只看页面卡片是否有图，还要看：
   - 图片选择器内是否出现对应命名素材
   - 状态框是否按步骤推进
   - 发布页主图区是否真正回填
5. SKU 规格创建要以“颜色分类 + 8 行 SKU 表 + 价格/库存逐行对齐”为验收核心。
```

## 9. 截图 / 快照 / 视频路径

```
单品搬家功能解析/snapshots/问题09_publish_htm_上传卡片_snapshot.txt
单品搬家功能解析/snapshots/问题09_publish_htm_创建规格_snapshot.txt
单品搬家功能解析/images/问题09_publish_htm_上传完成.png
单品搬家功能解析/screenshots/问题学习_口袋参谋_采集结果确认.png
单品搬家功能解析/screenshots/问题学习_口袋参谋_发布页上传图片状态.png
单品搬家功能解析/screenshots/问题学习_口袋参谋_发布页SKU填充结果.png
单品搬家功能解析/snapshots/问题学习_口袋参谋_发布页SKU填充结果_snapshot.txt
```

## 10. 遗留问题

```
1. 主图 fileInput 在某些极新版淘宝可能由 react-dropzone 之类的库管理，
   `dispatchEvent("change")` 可能不触发上传 —— 需 Chrome 实测验证
2. 创建规格的 UI 可能是带子规格的多步表单（如颜色分类 + 尺码 + 货号），
   当前只填一个 propName。多规格场景未覆盖
3. SKU 选项支持图标 / 备注，addSkuPropValue 仅填文本，图标留下个迭代
4. SKU 图片上传 — 每 SKU 行小图标上传未实现
5. 详情图上传 / 详情内容富文本 — 未实现
6. 当淘宝侧"上传图片"卡片是 dropzone，dispatchEvent('change') 可能不够，
   可能需要派 drop 事件携带 dataTransfer
```

## 11. 下一步建议

- Chrome MCP 实测一次 publish.htm，把 fileInput / 规格创建 / 规格值 input 的真实
  selector 抓出来。如果有差异，回头按问题 07 §6.11 / §6.12 的方式精确修
- 新建 sku_image_uploader.js 处理 SKU 行的图片字段
- 新建 detail_editor.js 处理详情图 + 详情内容（富文本可能用 H5 编辑器，
  需要单独探事件模型）
- 在浮窗加"实时步骤详情"抽屉，把 valuesAdded / 命中行数等明细展示给用户

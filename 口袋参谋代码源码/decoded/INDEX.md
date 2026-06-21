# 口袋参谋 webpack 反包还原索引

> 工具链：webcrack 2.16.0 + prettier 3.8.3
> 处理时间：2026-05-30
> 总产物：5 个 bundle → **671 个可读模块**（webpack chunk 拆分）

---

## 一、产物概览

| 输入 bundle | 大小 | webcrack 反出的模块数 | 产物目录 |
|---|---|---|---|
| `raw/dist2/goods_manager/js/index.js` | 3.4 MB | **204** | [decoded/goods_manager/](goods_manager/) |
| `raw/dist2/tb_detail_new/js/index.js` | 624 KB | 173 | [decoded/tb_detail_new/](tb_detail_new/) |
| `raw/dist2/check_panel/js/index.js` | 476 KB | 167 | [decoded/check_panel/](check_panel/) |
| `raw/dist2/open_utils/js/index.js` | 154 KB | 126 | [decoded/open_utils/](open_utils/) |
| `raw/components/utils_v3.js` | 107 KB | 1（非 webpack） | [decoded/utils_v3/](utils_v3/) |

每个目录里：
- `<moduleId>.js` —— webpack 拆出的单个模块（CommonJS，require 引用其它 `<id>.js`）
- `deobfuscated.js` —— 整包反混淆 + 格式化后的单文件版本（**最适合 grep 搜索**）

---

## 二、★ "搬去淘宝"完整调用链（已实证定位）

> 全部行号指向 [decoded/goods_manager/deobfuscated.js](goods_manager/deobfuscated.js)

### 入口：Vue 下拉按钮 → `handleMigration(platform)`

| 行号 | 内容 |
|---|---|
| 129614-129721 | Vue render：下拉按钮列表（taobao / tmall / jd / pinduoduo / douyin / kuaishou / xiaohongshu / 1688） |
| **191139** | `async handleMigration(e)` —— 入口函数 |

`handleMigration(targetPlatform)` 内部流程：

```js
async handleMigration(targetPlatform) {
  if (this.isMigrating) { /* 互斥拒绝 */ }

  // 1. 版本检查
  const versionCheck = Fs(this.AppConfigVersions, targetPlatform);
  if (versionCheck.needUpdate) { /* 弹更新弹窗 */ return; }

  // 2. 登录检查
  if (!await Zi.isLoggedIn(true, this, "商品搬家")) return;

  // 3. 当前页面白名单（9 个源平台）
  const whitelist = [
    "detail.tmall.com", "detail.taobao.com", "item.taobao.com",
    "detail.1688.com", "mobile.yangkeduo.com", "item.jd.com",
    "www.xiaohongshu.com", "haohuo.jinritemai.com", "app.kwaixiaodian.com"
  ];
  if (whitelist.indexOf(window.location.hostname) === -1) return;

  // 4. 执行真正的工作流
  await this.executeMigrationWorkflow(targetPlatform);
}
```

### 第二层：`executeMigrationWorkflow(targetPlatform)`（行 **191183**）

| 子步骤 | 行号 | 说明 |
|---|---|---|
| 进度 0% | 191184-191186 | `isMigrating = true`，初始化 |
| 账号资格 | 191188 | `checkUserAccount(target)` —— 失败弹「开通会员」客服二维码 |
| 平台识别 | 191222-191232 | `platformRegistry.initialize()` + `detectCurrentPlatform()`，确认 `pageType === "product"` |
| 进度 18% — 采集 | 191235-191249 | `getCollector(currentPlatform).collect({includeDetail, includeImages, includeSku})` |
| 错误检查 | 191250-191260 | `productData.errors` 不为空时弹错误列表 |
| TB SKU 价格回填 | 191261-191264 | `Xa(data)` 判断 + `openTbSkuPriceBackfillOnce` |
| SKU 价格异常重判 | 191265 | `reevaluateTbSkuPriceAnomalyAndAlert` |
| **采集结果确认弹窗** | 191269-191276 | `openCollectResultDialogOnce({mode:"migration", productData, targetPlatformLabel})` —— 用户点"确认搬运"才继续 |
| 工作流编排器 | 191277-191283 | `new rs()` 即 `workflowOrchestrator`，绑定进度回调 |
| 加载移动配置 v2 | 191285-191289 | `la.A.resolveConfigForPlatform(target)` |
| **真正执行搬家** | 191300-191302 | `workflowOrchestrator.executeProductMigration({targetPlatform, autoPublish:false, navigateToPublish:true, prefetchedProductData, moveConfigPayload})` |
| 结果记录 | 191302-191304 | `showMigrationResult` + `addToMigrationHistory` |

### 第三层：`executeProductMigration(opts)`（行 **183141** 起，约 86 行）

| 进度 | 步骤 | 行号 |
|---|---|---|
| 5% | `initializeWorkflow(opts)` —— 登录 + VIP 检查 + `platformRegistry.initialize()` | 183158 / 183228 |
| 15% | `detectAndGetCollector()` —— `getCollectorByUrl(href)` + `canCollect(href)` | 183160 / 183274 |
| 25%（首跑） | `collectProductData(collector, opts)` —— retry × 2，`collect({includeDetail, includeImages, includeSku, useApi, loadLazyImages})` | 183172 / 183293 |
| 38%（侧栏预采过） | `mergePrefetchedProductDataIntoSteps(prefetchedProductData)` —— 复用 Vue 组件中已采集的数据，跳过二次采集 | 183167 / 183252 |
| 50% | `processAndValidateData(data, opts)` —— `cleanProductData` + `processImageUrls` + `adaptForPlatform(target)` + `validateForPlatform(target)` | 183175 / 183339 |
| 60% | `saveCollectionData(data)` —— retry × 3，`storageService.saveProductData` + `saveCollectionResult` | 183191 / 183400 |
| 65% | **`handleNavigationToPublish(data, opts)`** —— 跳转目标平台发布页（taobao → `item.upload.taobao.com/sell/v2/publish.htm?itemId=...&fromAIPublish=true`；tmall → `sell.publish.tmall.com/tmall/publish.htm?id=...`） | 183192-183195 |
| 70%（autoPublish 开） | `publishToTargetPlatform(data, opts)` —— `getPublisher(target).navigateToPublish({newTab:true})` 或直接走 publisher | 183199 / 183431 |
| 95% | `finalizeWorkflow(data, publishResult, storageKey)` | 183202 |
| 100% | 完成，标记 `currentWorkflow.status = "completed"` | 183203 |

整段被 `ts.A.withRetry(..., {maxRetries:2, baseDelay:2000})` 包裹，失败重试。

### 第四层（目标平台侧）：`fillCategory()` —— 自动填类目

**拼多多版**：[decoded/goods_manager/deobfuscated.js:35156](goods_manager/deobfuscated.js#L35156)

```js
async fillCategory() {
  const productData = await this.loadProductData();
  if (!productData?.productId || !productData?.title) return;

  // 1. UI 兼容性探测（v4 类目面板）
  if (document.querySelector('div[class^="category_v4_catePanel"]'))
    localStorage.setItem("pdd_is_category_v4", "1");

  // 2. 等待类目搜索 Tab 出现并切换到「商品类目」
  const tabs = await this.waitForElements(
    '#pdd-app-skeleton-main-content div[class^="TAB_outerWrapper_5"] div[data-testid="beast-core-tab-itemLabel-wrapper"]',
    5000, 500);
  tabs[1]?.click();

  // 3. 合并搬家配置（用户的类目映射规则）
  const { mergedConfig } = await this.resolveMoveConfigForPlatform("pinduoduo", { productData });

  // 4. 在 React 输入框上模拟输入（关键：setReactInputValue 绕过 React 受控组件）
  const input = document.querySelector('input[class^="IPT_input_"]');
  const useTitleAsKeyword = !!input && input.placeholder?.includes("商品标题组成");
  const keyword = useTitleAsKeyword
    ? productData.title
    : this.resolvePddCategorySearchKeywords(productData, mergedConfig);

  await this.setReactInputValue(input, keyword);

  // 5. 类目场景：自动选第一个候选 + 填属性
  if (!useTitleAsKeyword) {
    if (await this.trySelectFirstPddCategorySearchItem(input)) {
      await this.fillPddCategoryPageAttributes(productData, mergedConfig);
    }
  }
  // 6. 标题场景：上传主图后才让用户确认
  else {
    await this.uploadMainImgForLocal(productData);
  }
}
```

调用 `fillCategory()` 的入口在 [行 34639](goods_manager/deobfuscated.js#L34639) —— 是 PDD 发布页面初始化 `init()` 时根据 URL 命中 `mms.pinduoduo.com/goods/category` 触发。

淘宝/天猫的类目页处理走的是 `tb_detail_new` + `goods_manager` 内独立分支，参考 `searchPic` (tb_detail_new:21263) 与 `uploadMainImagesOnPage` (goods_manager:160715)。

### 第五层（发布页接管）：主图/SKU/详情上传

| 函数 | 行号 | 平台 | 作用 |
|---|---|---|---|
| `uploadMainImgForLocal(productData)` | 34696 | PDD | 上传主图到 PDD 媒体库 |
| `uploadMainImagesOnPage(productData, opts)` | **160715** | 淘宝/天猫 | 在发布页 DOM 上自动上传主图 |
| `uploadMainImagesXianyu(productData, opts)` | 182172 | 闲鱼 | 闲鱼版上传 |
| 调用点 | 157708 | 淘宝/天猫 | 主流程里调 `uploadMainImagesOnPage` |
| 调用点 | 182840 | 闲鱼 | 主流程里调 `uploadMainImagesXianyu` |
| `navigateToPublish(opts)` | 31697 + 32207 | 抽象 + 实现 | 抽象基类 throw + 子类 override（每平台一份） |

---

## 三、各 bundle 角色

### `goods_manager/` —— ★ 搬家引擎主体

204 个 webpack 模块。包含：

- **Vue 顶层组件**：主面板、下拉按钮、采集确认弹窗外壳
- **WorkflowOrchestrator (`class rs`)**：跨平台搬家工作流引擎
- **PlatformRegistry**：源平台/目标平台插件注册中心（`getCollector` / `getPublisher` / `getCollectorByUrl`）
- **CollectorBase + 各平台 Collector**：tb / tmall / 1688 / pdd / jd / xhs / 抖音 / 快手
- **PublisherBase + 各平台 Publisher**：发布到 tb/tmall/jd/pdd/xianyu/抖店 等
- **StorageService**：商品数据 IndexedDB 持久化
- **平台特有自动化**：填类目 / 自动选 SKU / 上传主图 / 填详情 / 处理价格异常
- **错误重试装饰器** `ts.A.withRetry`

### `tb_detail_new/` —— 淘宝详情页注入

173 个模块。包含：

- 注入"单品搬家"侧边栏入口（这里点击会调 goods_manager 的 `handleMigration`）
- 淘宝原生 mtop 接口的代理调用
- `searchPic` 等"找同款"功能
- 详情页数据预采集（即 `prefetchedProductData` 的来源）

### `check_panel/` —— 采集结果确认弹窗

167 个模块。Vue 弹窗组件，展示：

- 主图轮播 / 详情图列表
- SKU 表格（规格名 / 规格值 / 价格 / 库存 / 图片）
- "确认搬运"/"取消"按钮 → 决定 `executeMigrationWorkflow` 是否继续

### `open_utils/` —— 通用工具

126 个模块。AES/MD5/HMAC、Cookie 操作、Element UI 二次封装、防抖节流。

### `utils_v3/` —— v3 通用工具

非 webpack bundle，已直接反混淆为单文件 3387 行。`chrome_send / web_send` 请求封装、Element 弹窗助手、URL 解析。

---

## 四、关键命名速查表

| 真名（已还原） | 位置 | 角色 |
|---|---|---|
| `handleMigration` | goods_manager:191139 | 入口 |
| `executeMigrationWorkflow` | goods_manager:191183 | 第二层 |
| `executeProductMigration` | goods_manager:183141 | 第三层（工作流编排） |
| `initializeWorkflow` | goods_manager:183228 | 登录 + VIP 校验 |
| `detectAndGetCollector` | goods_manager:183274 | 平台识别 |
| `collectProductData` | goods_manager:183293 | 采集 |
| `processAndValidateData` | goods_manager:183339 | 数据清洗与校验 |
| `cleanProductData` | goods_manager:183366 | 标题/价格/SKU 清洗 |
| `processImageUrls` | goods_manager:183380 | 图片 URL 规范化 |
| `saveCollectionData` | goods_manager:183400 | 写 IndexedDB |
| `publishToTargetPlatform` | goods_manager:183431 | 走 publisher 自动发布 |
| `handleNavigationToPublish` | goods_manager:183192 调用点 | 跳到目标平台发布页 |
| `fillCategory` (PDD) | goods_manager:35156 | 自动填类目 |
| `setReactInputValue` | goods_manager（多处） | React 受控输入框注入值 |
| `trySelectFirstPddCategorySearchItem` | goods_manager:35213 调用 | 自动选第一个候选类目 |
| `fillPddCategoryPageAttributes` | goods_manager:35216 调用 | 填类目属性 |
| `uploadMainImgForLocal` | goods_manager:34696 | PDD 上传主图 |
| `uploadMainImagesOnPage` | goods_manager:160715 | 淘宝/天猫上传主图 |
| `uploadMainImagesXianyu` | goods_manager:182172 | 闲鱼上传主图 |
| `navigateToPublish` | goods_manager:31697（抽象）+ 32207（实现） | 跳发布页 |
| `openCollectResultDialogOnce` | goods_manager:191269 调用 | 采集确认弹窗（在 check_panel） |
| `workflowOrchestrator (rs)` | goods_manager（类定义在 183 区段） | 工作流编排器 |
| `platformRegistry` | goods_manager:183235 等 | 平台注册中心 |

混淆没还原回来的（仍是单字母）：
- `Fs` —— 版本对比函数
- `Zi.isLoggedIn / isVipUser` —— 用户态判断
- `ts.A.withRetry` —— 通用重试包装器
- `la.A.resolveConfigForPlatform` —— 用户配置加载
- `Xa` —— TB SKU 价格判断
- `Vue 渲染上下文里 e/t/r/n` —— 标准 Vue render minify，正常现象

---

## 五、下一步建议

1. **要把 `goods_manager/deobfuscated.js` 进一步切片成"每个平台一文件"**：可以按 `class XxxCollector / class XxxPublisher` 边界 grep，导出到子目录方便阅读。
2. **要还原变量名到语义化**：跑 `npx humanify-local decoded/goods_manager/`（本地 LLM 给 `e/t/n/r` 重命名）。注意 LLM 起名可能不一致，建议只对核心 30-50 函数跑。
3. **要追"淘宝/天猫的 fillCategory 分支"**：搜 `sell.publish.tmall` / `item.upload.taobao` 在 `goods_manager/deobfuscated.js` 里的所有 21 处出现，每处对应一个平台特化方法。
4. **要重写为 TypeScript 源码模板**：照着调用链顺序，从 `handleMigration → executeMigrationWorkflow → executeProductMigration → fillCategory / uploadMainImg` 顺写一份"清洁版"骨架，作为自研复现的起点。

---

## 六、合规说明

- 本插件为用户自有，反包目的为安全研究 / 自研复现对照。
- 反编译产物受版权保护，**不要二次分发到公开仓库**。
- webcrack 是合法工具（GPL），prettier 是 MIT，纯本地运行无服务端依赖。

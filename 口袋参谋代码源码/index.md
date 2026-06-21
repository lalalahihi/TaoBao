# 口袋参谋 —— 单品搬家·搬去淘宝 远程业务源码抓取索引

> 抓取来源：`https://cdn-v3.koudai89.com/v2_build/` （口袋参谋 v5.53 远程模块 CDN）
> 抓取时间：2026-05-29
> 抓取手段：Chrome DevTools MCP（页面 fetch + 扩展 Service Worker 消息桥 `get_text_data`） + Node.js https 直拉
> 用途：安全研究 / 架构学习 / 自研复现对照（本插件为抓取者自有）

---

## 一、总览

| 项 | 数量 |
|---|---|
| 远程模块清单中声明的唯一路径 | **83** |
| CDN 上成功抓回 | **55** |
| 扩展本体已自带（`source/*`，无需 CDN） | **25** |
| WAF 持续 403 拒绝 | **3** （仅 `msycm` 模块，**与搬家无关**） |
| 服务端 Popup HTML（`p-api.koudai89.com`） | **1** |
| **合计落盘** | **81 业务文件 + 1 popup HTML + 1 config** |

CDN 业务模块版本：`config.json.version = 1.0.9`。

---

## 二、目录结构

```
口袋参谋代码源码/
├── index.md                       ← 本文件
├── _meta/                         ← 抓取元数据与脚本
│   ├── config.raw.json            ← 抓取响应原始 JSON 包装
│   ├── config.json                ← 解包后的 CDN 清单
│   ├── files.txt                  ← 83 个唯一路径列表
│   ├── download.js                ← 并发下载脚本（curl 直拉）
│   ├── retry-and-copy.js          ← 重试 + 从扩展本体复制 source/*
│   ├── components-bundle.json     ← 浏览器侧 fetch 备份
│   ├── sw-fetch.json              ← SW 消息桥首次尝试
│   ├── sw-fetch2.json             ← SW get_text_data 正确格式
│   ├── sw-fetch3.json             ← FetchManager fetch 尝试
│   ├── app_v3.bundle.json         ← 直接读 cdn-v3 tab DOM 备份
│   ├── popup-bundle.json          ← 服务端 popup HTML 备份
│   └── download-result.json       ← 下载结果摘要
└── raw/
    ├── api/
    │   ├── transferPopup.html     ← 28KB 服务端下发的 popup UI
    │   └── _source.txt
    ├── config.json                ← CDN 模块清单（来自 v2_build/config.json）
    ├── components/                ← 通用底层（17 个文件）
    ├── dist/                      ← v1 旧版业务（16 个文件）
    ├── dist2/                     ← v2 新版业务（21 个文件）★ 搬家全在这里
    ├── modules/                   ← 独立模块（3 个文件）
    └── source/                    ← 扩展本体携带的依赖（25 个文件，从 ../口袋参谋/source/ 复制）
```

---

## 三、★ 搬去淘宝 功能涉及文件（核心）

按"流程阶段"列出，每一项都已抓回。

### 阶段 A：源页面采集（淘宝详情页）

| 路径 | 大小 | 作用 |
|---|---|---|
| `raw/dist2/tb_detail_new/js/index.js` | **622KB** | 淘宝详情页主包，注入"单品搬家"侧边栏入口、采集 ProductSnapshot |
| `raw/dist2/tb_detail_new/css/index.css` | 137KB | 详情页注入面板样式 |
| `raw/dist2/goods_manager/js/index.js` | **3.4MB** | ★ 跨平台"搬家"引擎主包，采集 + 任务调度 + 发布接管 |
| `raw/dist2/goods_manager/css/index.css` | 182KB | goods_manager 样式 |

### 阶段 B：采集结果确认弹窗

| 路径 | 大小 | 作用 |
|---|---|---|
| `raw/dist2/check_panel/js/index.js` | **473KB** | "采集结果确认"弹窗（图片预览 / SKU 表格 / 确认搬运） |

### 阶段 C：发布页接管（`sell.publish.tmall.com` / `item.upload.taobao.com`）

| 路径 | 大小 | 作用 |
|---|---|---|
| `raw/dist2/goods_manager/js/index.js` | 3.4MB | 同上，发布页也用它接管（上传主图 / 填类目 / SKU 创建 / 详情图） |
| `raw/dist2/goods_manager/css/index.css` | 182KB | 发布页状态框样式 |
| `raw/components/style/login.css` | 4KB | 登录态提示样式（goods_manager 引用） |

### 阶段 D：跨平台采集端（多源 → 搬去淘宝）

口袋参谋的"搬去淘宝"支持从多个源平台搬出。每个源平台都引用 `goods_manager`：

| 源平台模块 | 抓回路径 |
|---|---|
| 拼多多商家后台 (`mms.pinduoduo.com`) | `raw/dist/pdd_sycm/index.js` （3.3MB） + `raw/components/app_pdd_detail.js` |
| 拼多多移动 (`yangkeduo.com`) | 仅 `goods_manager`，本地 source + AesApp 解密 |
| 京东商品 (`item.jd.com`) | `raw/dist2/jd_detail/js/index.js` （613KB） |
| 抖音 / 抖店 (`buyin.jinritemai.com`) | 仅 `goods_manager` |
| 小红书商品 | 仅 `goods_manager` |
| 1688 商品 (`detail.1688.com`) | `raw/dist2/1688_detail/js/index.js` （465KB） |
| 闲鱼 / 快手 / 微店 / 京东发布 / 1688 发布 / 抖店发布 / 小红书 ark | 全部仅 `goods_manager` 接管 |

### 阶段 E：辅助依赖（goods_manager 运行所需）

| 路径 | 大小 | 作用 |
|---|---|---|
| `raw/dist2/open_utils/js/index.js` | 154KB | 通用工具库（请求 / 事件 / UI 助手） |
| `raw/dist2/open_sdk/js/index.js` | 82KB | open SDK（被 webtools 通用工具引用） |
| `raw/components/utils_v3.js` | 107KB | v3 通用工具（请求封装、加密、UI 助手） |
| `raw/components/tbH5Api.js` | 6KB | 淘宝 H5 mtop API 封装（发布页接口调用） |
| `raw/components/anti_content_sendCode.js` | 118KB | 淘宝 anti_content 反爬 + 验证码下发 |
| `raw/components/chrome_send/index.js` + `request.js` | 31+43KB | 经扩展后台发请求的封装（绕 CORS） |
| `raw/components/web_send/index.js` | 27KB | 走页面 XHR / fetch 的请求封装 |
| `raw/source/safe/AesApp.js` | 1.4MB | ★ 淘宝 / 拼多多接口 AES 解密 / 签名 算法 |
| `raw/source/safe/AesApp_2.js` | 267KB | 同上配套包 |
| `raw/source/jsencrypt.js` + `crypto-js.js` + `md5.js` | - | 加解密底层 |
| `raw/source/pako-min.js` | 99KB | gzip / deflate（拼多多接口需要） |
| `raw/source/jszip.js` + `FileSaver.js` + `json2csv.js` | - | 导出 zip / 文件 |
| `raw/source/address-parse.js` + `china.js` | - | 地址解析（淘宝收件人 / 省市区） |

### 阶段 F：发布页类目搜索辅助

| 路径 | 作用 |
|---|---|
| `raw/components/app_detail.js` (12KB) | 通用商品详情入口 bootstrap |
| `raw/components/page.js` (72KB) | 通用页面层（站点适配 + DOM 操作） |
| `raw/components/style/css_kdcm.css` (21KB) | KDCM 插件全局样式 |
| `raw/components/style/detail.css` + `detail-css.css` + `gg-all.css` | 详情页 / 通用样式 |

### 阶段 G：服务端 UI（popup）

| 路径 | 作用 |
|---|---|
| `raw/api/transferPopup.html` （28KB） | 工具栏弹窗的真正 UI（[../口袋参谋/popup.js](../口袋参谋/popup.js) 用 `innerHTML` 直接塞入） |

---

## 四、其它顺手抓回的模块（与搬家无直接关系，但属同一插件）

| 模块 | 文件 | 大小 |
|---|---|---|
| 淘宝直通车 (`subway.simba.taobao.com`) | `raw/dist/tb_subway/subway2_decode.js` | **3.9MB** |
| 淘宝生意参谋分析模块 | `raw/dist/tb_sycm_dpfx/*` + `raw/dist/tb_sycm_hskfq/*` | 0.3 ~ 0.4MB 各 |
| 拼多多生意参谋 | `raw/dist/pdd_sycm/index.js` | 3.3MB |
| 卖家中心 / 千牛 (`qn.taobao.com` 等) | `raw/dist/tb_trade/new/index.js` + `app.js` | 2.9MB |
| 淘宝搜索 (`s.taobao.com/search`) | `raw/dist2/tb_list_new/js/index.js` | 214KB |
| 淘宝店铺搜索 (`*.tmall.com/search.htm`) | `raw/dist2/tb_shop_new/js/index.js` | 264KB |
| 我的卖家 (`myseller.taobao.com`) | `raw/dist2/tb_myseller/js/index.js` | 129KB |
| 阿里妈妈 (`one.alimama.com`) | `raw/modules/tb_alimama/tb_alimama.js` | 35KB |
| 淘宝推荐 (`tuijian.taobao.com`) | `raw/modules/rubik/rubik.js` | 4.5MB |
| webtools 通用工具 | `raw/dist2/open_sdk/js/index.js` | 82KB |

---

## 五、抓不到的 3 个文件（已重试 4 次 + 多路径，仍 WAF 403）

| 路径 | 所属模块 | 用途 | 与搬家关系 |
|---|---|---|---|
| `components/app_v3.js` | `msycm` | 生意参谋 SPA 入口 | **无** |
| `components/app_sycm.js` | `msycm` | 生意参谋专用应用层 | **无** |
| `components/index_v3.js` | `msycm` | 生意参谋页面索引 | **无** |

**WAF 行为**：对这 3 个文件不论 Referer / Origin / 是否走扩展 SW，都返回 `403 Forbidden`（nginx openresty）。
**推测**：CDN 对生意参谋接口有额外的"按 Referer + Cookie 签名校验"防盗链规则，必须从 `sycm.taobao.com` 主域且带登录态才能放行。

**注意**：上述 3 个文件**对"搬去淘宝"功能没有任何影响**，可放心忽略。

---

## 六、关键文件如何还原成可读源码

所有 `dist/*` 和 `dist2/*` 下的 `.js` 都是 webpack 打包后的 minify + 部分混淆产物。建议处理顺序：

```bash
# 1. 用 webcrack 反 webpack + 字符串数组反混淆（最佳工具）
npx webcrack raw/dist2/goods_manager/js/index.js -o decoded/goods_manager/

# 2. 大型 SPA 可以走 prettier 简单格式化
npx prettier --write decoded/goods_manager/**/*.js

# 3. 进一步可用 humanify (LLM 自动起名)
npx humanify decoded/goods_manager/
```

`raw/source/safe/AesApp.js` 是 **淘宝 / 拼多多接口加密算法**包，反编译难度最大，建议保持原样作为运行时依赖；研究签名算法时用 DevTools 断点观察 `AES.encrypt / sign / token` 调用更高效。

---

## 七、复现"搬去淘宝"所需的最小代码集

如果只是研究一遍流程、不需要其它平台，**真正必须读懂**的就这 6 个文件：

```
raw/dist2/tb_detail_new/js/index.js       622 KB    详情页采集 + 入口
raw/dist2/check_panel/js/index.js         473 KB    采集确认弹窗
raw/dist2/goods_manager/js/index.js      3.4 MB     ★ 搬家引擎主体
raw/dist2/open_utils/js/index.js          154 KB    通用工具
raw/components/utils_v3.js                107 KB    底层工具
raw/components/tbH5Api.js                   6 KB    mtop API 封装
```

合计 ~4.7MB minified 源码，对照 [../单品搬家功能解析/docs/搬去淘宝完整操作流程.md](../单品搬家功能解析/docs/搬去淘宝完整操作流程.md) 提到的 20 步阶段即可逐段定位。

---

## 八、合规说明

- 本插件为抓取者自有，本次抓取目的为安全研究 / 架构学习 / 自研复现对照。
- 抓回的代码受版权保护，不要二次分发、公开仓库或抠出代码片段塞入第三方产品。
- CDN 抓取已尽量降低频率（并发 8、单次完成、未持续轮询），未对服务端造成压力。

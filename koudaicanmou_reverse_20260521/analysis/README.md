# 口袋参谋“搬去淘宝”逆向提取说明

## 提取范围

- Chrome Profile: `C:\Users\WYZ\AppData\Local\Google\Chrome\User Data\Profile 3`
- 扩展目录: `UnpackedExtensions\口袋参谋_16444_720308875`
- 扩展版本: `5.53`
- Manifest V3 service worker: `script/service_worker_new.js`

## 目录说明

- `original/`: 从 Chrome 已安装未打包扩展目录复制出的原始代码。
- `deobfuscated/`: 对关键 JS 做了静态去噪，主要包括 Unicode 转义还原、反转字符串还原、简单异或常量折叠和粗略换行。
- `analysis/deobfuscate.js`: 本次静态去噪脚本。
- `analysis/deobfuscation_report.json`: 去噪输出统计。
- `analysis/source_path.txt`: 原始扩展路径。

## 关键文件

- `original/manifest.json`: 权限、content script、service worker、web accessible resources。
- `original/script/service_worker_new.js`: 后台调度核心，负责监听页面导航、注入 hook、加载/缓存 iframeHandler、提供 fetch/upload/iframe/proxy 等消息能力。
- `original/source/pageHooks.js`: 淘宝/天猫/抖音/京东/拼多多发布页主世界 hook，负责改写页面数据对象和拦截发布相关请求。
- `original/source/iframeHandler.js`: 混淆后的 iframe 自动化脚本，负责淘宝/天猫素材 iframe 中图片/视频上传、选择、确认。
- `original/script/content_script_loader_v3.js`: content script 和页面之间的 postMessage 桥，转发 storage、runtime、proxy、inject、eval 等请求。
- `original/script/interceptor/*`: 页面 HTML/API 捕获器配置和注入脚本。

## “搬去淘宝”功能链路

1. `service_worker_new.js` 监听主框架导航。
   - 命中 `item.upload.taobao.com/sell` 或 `sell.publish.tmall.com/tmall/publish.htm` 后，向页面 MAIN world 注入 `source/pageHooks.js`。
   - 命中淘宝/天猫/1688 图片、视频、素材类 iframe 后，向对应 frame 注入 `source/iframeHandler.js`。

2. `pageHooks.js` 在淘宝/天猫发布页改写页面状态。
   - 阻断 `beforeunload`，防止自动化过程中页面离开提示打断。
   - 从 `localStorage.custom_value` 注入 `sku` 和 `customSaleProp`。
   - 从 `localStorage.custom_value_list` 批量写入表单字段。
   - 从 `localStorage.Json` 直接覆盖 `window.Json` / `window.Json2` 的发布表单模型。
   - 从 `localStorage.custom_img` 按 SKU 属性组合写回 `skuPicture`。
   - 在天猫发布页拦截 `exportSkuTemplate` 响应，记录 SKU 模板内容；拦截上传响应中的 `filePath`，再补写到 `importSkuTemplate` 请求的 `jsonBody.filePath`。

3. `iframeHandler.js` 执行素材 iframe 内自动化。
   - 识别千牛、旺铺、天猫素材、淘宝图片/视频上传 iframe。
   - 通过 `postMessage` 与父页握手，消息包括 `CJ_IFRAME_READY`、`CJ_UPLOAD`、`CJ_SELECT_IMAGES`、`CJ_CLICK_CONFIRM`。
   - 使用 `DataTransfer` 构造 `input[type=file]` 的文件列表，触发 `change` 完成上传。
   - 将主图、详情图、SKU 图命名为 `pic_id_main_i.jpg`、`pic_id_detail_i.jpg`、`pic_id_sku_i.jpg`。
   - 对 SKU 批量图选择使用 `sku_img`、`sku_search_img`、`skuBatchSelectedCount`、`skuBatchExpectedCount` 等状态字段。

4. `content_script_loader_v3.js` 提供页面到后台的桥接。
   - 页面可通过 `postMessage` 请求 `chrome.runtime.sendMessage`、`chrome.storage`、`proxy_api_request`、`INJECT_CODE`、`KDCM_EVAL_REQUEST` 等能力。

## 安全关注点

- `manifest.json` 请求了 `<all_urls>`、`cookies`、`webRequest`、`declarativeNetRequest*`、`scripting`、`downloads`、`unlimitedStorage` 等高权限。
- `externally_connectable.ids` 为 `["*"]`，`matches` 为 `["*://*/*"]`，外部页面可连接面较宽。
- 后台存在 `execute_code_in_main_world`、`inject_code_script`、`IframeManager.injectScriptToFrame` 等动态执行代码路径。
- `service_worker_new.js` 会优先从 CDN `config/iframeHandler.js` 拉取并缓存 iframeHandler，远端代码更新可改变本地执行逻辑。
- `config/app-config.json` 内含 `toolsPluginToken`，应确认该 token 是否可公开、是否具备服务端权限。
- content script 暴露页面桥接能力，需审计调用来源校验，尤其是 `INJECT_CODE`、`KDCM_EVAL_REQUEST`、`proxy_api_request`。

## 可复核位置

- 页面 hook 注入：`deobfuscated/service_worker_new.deobfuscated.js` 约 5116 行。
- iframeHandler 加载/缓存/注入：`deobfuscated/service_worker_new.deobfuscated.js` 约 4824-4978 行。
- 动态执行入口：`deobfuscated/service_worker_new.deobfuscated.js` 约 2639-2700、3911 行。
- 天猫 SKU 模板和 upload filePath hook：`deobfuscated/pageHooks.readable.js` 约 49-190 行。
- 淘宝/天猫发布页 Json/Json2 表单覆盖：`deobfuscated/pageHooks.readable.js` 约 516-910 行。
- iframe 类型识别：`deobfuscated/iframeHandler.deobfuscated.js` 约 501-567 行。
- iframe 上传消息处理：`deobfuscated/iframeHandler.deobfuscated.js` 约 1099-1215 行。
- 图片上传队列构造：`deobfuscated/iframeHandler.deobfuscated.js` 约 1301-1484 行。
- SKU 素材批量选择：`deobfuscated/iframeHandler.deobfuscated.js` 约 1916-2105 行。
- 本地文件上传触发：`deobfuscated/iframeHandler.deobfuscated.js` 约 2650-2720 行。

## 本次限制

Codex Chrome Extension 的原生宿主注册表项缺失，无法接管真实 Chrome 标签页操作 UI。因此本次验证采用本机已安装扩展目录的静态逆向提取，没有读取 cookie、密码、Local Storage 数据库或浏览器会话文件。

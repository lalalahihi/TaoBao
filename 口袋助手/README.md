# 口袋助手

Chrome Manifest V3 插件原型，用于商品采集、选品库、单品搬家和图片下载。
按「搬去淘宝」流程拆出三段页面注入 + 后台任务存储 + 配置页，覆盖从源商品采集到淘宝发布草稿页人工确认的完整闭环。

## 当前功能

### 1. 侧边栏 (淘宝/天猫商品详情页)
- 注入右侧固定侧边栏，主功能与子功能命名与参考插件一致
- 菜单展开/收起、隐藏/恢复、收起、拖拽移动
- 「单品搬家 -> 搬去淘宝」：调用采集器、弹出确认弹窗、生成任务并打开淘宝发布类目页
- 「搬家历史」：从本地存储中读取最近 20 条任务
- 「搬家配置」按钮直接打开 Options 页

### 2. 商品采集器
- 提取商品 ID、标题、品牌、型号、价格、店铺、物流信息
- 主图、详情图、SKU 图、视频 URL 规范化与去重
- SKU 规格值采集，输出 `ProductSnapshot` 与 `qualityScore`

### 3. 类目页商品信息框 (`category.htm`)
- 注入「商品信息框」，展示源商品摘要与当前搬家配置
- 自动把类目关键词写入搜索框，**不强行确认类目**
- 检测到 SPA 状态时提示「请手动确认目标类目并点击下一步」

### 4. 发布页状态浮窗 (`publish.htm` / `draft.htm`)
- 注入「淘宝搬家」浮窗，按节点展示进度：初始化 → 主图上传 → 基础属性 → SKU → 等待人工确认
- 主图：通过 background 跨域 `fetch` 下载 → Blob → File → `DataTransfer` 注入 `input.files`
- 基础属性：标题截断、一口价、总库存、品牌、型号、商家编码
- SKU 表格：按行匹配 SKU 名称，写入价格与库存
- **不会点击「提交宝贝信息」**，始终停在人工确认阶段

### 5. Background Service Worker
- `chrome.action.onClicked`：在 SPA/未注入场景下按需注入侧边栏与配套脚本
- 消息路由：任务创建、状态更新、步骤上报、图片下载、配置读取、历史落盘
- `chrome.tabs.onUpdated`：捕获 `publish.htm` / `draft.htm` / `success.htm` 的 URL 变化并回写 `targetDraftUrl`
- 历史最多保留 50 条，按 `taskId` 去重

### 6. Options 配置页
- 标题最大字符数、默认库存、多件优惠、运费模板、图片策略、调试日志
- 仅写 `chrome.storage.local`，不会向任何外部服务发送数据

## 目录结构

```text
口袋助手/
├─ manifest.json
├─ preview.html
├─ src/
│  ├─ background/
│  │  └─ service_worker.js      # 任务存储 / 图片下载 / Tab 跟踪
│  ├─ content/
│  │  ├─ shared.js              # window.__PH 共享工具（DOM、事件、存储）
│  │  ├─ taobao_detail_collector.js  # ProductSnapshot 采集器
│  │  ├─ sidebar.js             # 详情页侧边栏 + 采集确认弹窗
│  │  ├─ category_panel.js      # 类目页商品信息框 + 自动输入类目关键词
│  │  ├─ publish_panel.js       # 发布页/草稿页状态浮窗 + 自动填表
│  │  └─ sidebar.css            # 三个面板共用样式
│  └─ options/
│     ├─ options.html           # 搬家配置表单
│     ├─ options.css
│     └─ options.js
└─ README.md
```

## 任务状态机

| 状态 | 触发 |
| --- | --- |
| `collecting` | 用户点击「搬去淘宝」 |
| `collected` / `waiting_user_confirm` | 采集弹窗出现 |
| `opening_category_page` | 用户确认搬运、background 打开类目页 |
| `category_page_ready` / `needs_user_category` | 类目页注入信息框、写入关键词 |
| `publish_page_ready` | 监听到 `publish.htm` / `draft.htm` URL |
| `initializing` → `uploading_main_images` → `filling_basic_fields` → `filling_sku_fields` | 发布页状态浮窗依次推进 |
| `needs_user_review` | 自动化完成，等待人工确认 |
| `submitted_by_user` / `completed` | 监听到 `success.htm` 或人工标记完成 |

## 安装方式

1. 打开 `chrome://extensions/`
2. 开启「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择本目录：`口袋助手`

## 调试提示

- 修改插件文件后，需要在 `chrome://extensions/` 点击「重新加载」
- 已打开的商品页 / 类目页 / 发布页需要刷新
- 也可以在淘宝/天猫商品页点击浏览器工具栏里的「口袋助手」图标，后台脚本会主动注入侧边栏
- 后台脚本日志在「扩展程序详情 -> Service Worker -> 检查视图」中查看
- 配置页可通过侧边栏底部「搬家配置」或 `chrome://extensions/` 详情页 -> 「扩展程序选项」打开

## 验证「搬去淘宝」流程

1. 打开任一淘宝商品详情页，确认右侧出现侧边栏
2. 点击「单品搬家 -> 搬去淘宝」，应弹出采集结果确认弹窗，展示标题、SKU、主图数量
3. 点击「确认搬运」，会自动打开 `https://item.upload.taobao.com/sell/ai/category.htm?type=category`
4. 类目页右上角出现「口袋助手」商品信息框，类目关键词被写入搜索框
5. 人工确认类目并进入发布页，右下角浮窗按节点显示自动化进度
6. 自动化结束后，状态显示「请人工核对全部字段后手动提交」——插件不会替你点击「提交宝贝信息」

## 合规边界

- 不复制第三方插件源码、logo 或图片素材
- 不读取 Cookie / Token / 账号凭证
- 不绕过登录、验证码、滑块、风控、签名
- 不自动点击「提交宝贝信息」「付款」「下单」按钮
- 自动化全程可见、可暂停、可重试，所有步骤状态写入本地存储

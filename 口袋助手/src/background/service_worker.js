/**
 * 口袋助手 - 后台 Service Worker
 *
 * 责任：
 * - 监听插件图标点击，按需注入侧边栏
 * - 维护当前 MigrationTask 与 TaskHistory 的持久化
 * - 代理 content script 不便直接发起的跨域图片下载
 * - 监听淘宝发布页 tab 变化，回写 targetDraftUrl 到任务
 * - 转发 content script 之间的消息
 */

const SUPPORTED_PAGE_REGEX =
  /https:\/\/(item\.taobao\.com|detail\.tmall\.com|item\.upload\.taobao\.com)\//;
const TAOBAO_CATEGORY_URL =
  "https://item.upload.taobao.com/sell/ai/category.htm?type=category";

const MESSAGE_TYPES = Object.freeze({
  OPEN_CATEGORY_PAGE: "PH_OPEN_TAOBAO_PUBLISH",
  GET_CURRENT_TASK: "PH_GET_CURRENT_TASK",
  UPDATE_STEP: "PH_UPDATE_TASK_STEP",
  UPDATE_STATUS: "PH_UPDATE_TASK_STATUS",
  FETCH_IMAGE: "PH_FETCH_IMAGE",
  FETCH_CATEGORY_BY_ID: "PH_FETCH_CATEGORY_BY_ID",
  LOAD_CONFIG: "PH_LOAD_CONFIG",
  SAVE_TASK_HISTORY: "PH_SAVE_TASK_HISTORY",
  DEV_RELOAD_EXTENSION: "PH_DEV_RELOAD_EXTENSION",
  IMAGE_DOWNLOAD_START: "PH_IMAGE_DOWNLOAD_START",
  IMAGE_DOWNLOAD_PROGRESS: "PH_IMAGE_DOWNLOAD_PROGRESS",
  IMAGE_DOWNLOAD_DONE: "PH_IMAGE_DOWNLOAD_DONE",
  IMAGE_DOWNLOAD_ERROR: "PH_IMAGE_DOWNLOAD_ERROR",
  IMAGE_DOWNLOAD_CANCEL: "PH_IMAGE_DOWNLOAD_CANCEL"
});

const DOWNLOAD_CONCURRENCY = 4;

const DEFAULT_CONFIG = Object.freeze({
  configName: "淘宝默认搬家配置",
  titleMaxLength: 60,
  defaultStock: 100,
  enableMultiDiscount: true,
  multiDiscountThreshold: 2,
  multiDiscountRate: 9.8,
  freightTemplateId: "",
  mainImageStrategy: "auto",
  detailImageStrategy: "auto",
  skuImageStrategy: "auto",
  debug: false
});

const HISTORY_LIMIT = 50;

// ============ 插件入口 ============

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id || !tab?.url || !SUPPORTED_PAGE_REGEX.test(tab.url)) return;
  try {
    const isPublishPage = /item\.upload\.taobao\.com\/sell\/v2\/(publish|draft)\.htm/.test(tab.url);
    const isCategoryPage = /item\.upload\.taobao\.com\/sell\/ai\/category\.htm/.test(tab.url);
    const cssFiles = isPublishPage
      ? ["src/content/sidebar.css", "src/content/publish_panel.css"]
      : isCategoryPage
        ? ["src/content/sidebar.css", "src/content/category_info_panel.css"]
        : ["src/content/sidebar.css", "src/content/image_download_panel.css"];
    const isolatedFiles = isPublishPage
      ? ["src/content/shared.js", "src/content/publish_core.js", "src/content/publish_panel.js"]
      : isCategoryPage
        ? [
            "src/content/shared.js",
            "src/content/category_matching.js",
            "src/content/category_info_panel.js",
            "src/content/category_panel.js"
          ]
        : [
            "src/content/shared.js",
            "src/content/source_category_core.js",
            "src/content/taobao_detail_collector.js",
            "src/content/image_download_panel.js",
            "src/content/sidebar.js"
          ];
    await chrome.scripting.insertCSS({
      target: { tabId: tab.id },
      files: cssFiles
    });
    if (isPublishPage) {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["src/content/publish_core.js", "src/content/publish_bridge.js"],
        world: "MAIN",
        injectImmediately: true
      });
    } else if (!isCategoryPage) {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["src/content/source_category_core.js", "src/content/source_detail_bridge.js"],
        world: "MAIN",
        injectImmediately: true
      });
    }
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: isolatedFiles
    });
  } catch (error) {
    console.warn("[PH] inject failed", error);
  }
});

chrome.runtime.onInstalled.addListener(async () => {
  const existing = await readStorage(["phConfig"]);
  if (!existing.phConfig) {
    await writeStorage({ phConfig: DEFAULT_CONFIG });
  }
});

// ============ 消息路由 ============

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || typeof message !== "object") return false;
  switch (message.type) {
    case MESSAGE_TYPES.OPEN_CATEGORY_PAGE:
      handleOpenCategoryPage(message.task).then(sendResponse);
      return true;
    case MESSAGE_TYPES.GET_CURRENT_TASK:
      readStorage(["phMoveTask"]).then((result) =>
        sendResponse({ ok: true, task: result.phMoveTask || null })
      );
      return true;
    case MESSAGE_TYPES.UPDATE_STEP:
      handleUpdateStep(message).then(sendResponse);
      return true;
    case MESSAGE_TYPES.UPDATE_STATUS:
      handleUpdateStatus(message.status).then(sendResponse);
      return true;
    case MESSAGE_TYPES.FETCH_IMAGE:
      handleFetchImage(message.url).then(sendResponse);
      return true;
    case MESSAGE_TYPES.FETCH_CATEGORY_BY_ID:
      handleFetchCategoryById(message.categoryId, message.headers).then(sendResponse);
      return true;
    case MESSAGE_TYPES.LOAD_CONFIG:
      readStorage(["phConfig"]).then((result) =>
        sendResponse({ ok: true, config: result.phConfig || DEFAULT_CONFIG })
      );
      return true;
    case MESSAGE_TYPES.SAVE_TASK_HISTORY:
      appendHistory(message.task).then((history) =>
        sendResponse({ ok: true, total: history.length })
      );
      return true;
    case MESSAGE_TYPES.DEV_RELOAD_EXTENSION:
      handleDevReloadExtension(message, _sender).then(sendResponse);
      return true;
    case MESSAGE_TYPES.IMAGE_DOWNLOAD_START:
      handleImageDownloadStart(message, _sender).then(sendResponse);
      return true;
    default:
      return false;
  }
});

// ============ 开发模式：扩展自重载 ============

async function handleDevReloadExtension(message, sender) {
  const tabId = sender?.tab?.id;
  const reloadPage = message?.reloadPage !== false;

  if (reloadPage && tabId) {
    try {
      await chrome.tabs.reload(tabId);
    } catch (error) {
      console.warn("[PH] dev reload tab failed", error);
    }
  }

  // 延迟一拍再触发 runtime.reload，保证 sendResponse 已经发回 content script
  setTimeout(() => {
    try {
      chrome.runtime.reload();
    } catch (error) {
      console.warn("[PH] runtime.reload failed", error);
    }
  }, 300);

  return { ok: true, reloadPage, tabId: tabId || null };
}

// ============ 任务管理 ============

/**
 * 打开淘宝发布入口。
 *
 * 类目仍由用户最终确认；进入 publish/draft 后由发布页脚本自动填写并保存草稿。
 */
async function handleOpenCategoryPage(task) {
  if (!task) return { ok: false, error: "missing task" };

  const now = Date.now();
  const targetUrl = TAOBAO_CATEGORY_URL;
  const runtimeStatus = "opening_category_page";

  await writeStorage({
    phMoveTask: {
      ...task,
      targetUrl,
      status: runtimeStatus,
      updatedAt: now
    },
    phMoveTaskUpdatedAt: now,
    phMoveTaskRuntime: { status: runtimeStatus, updatedAt: now }
  });

  try {
    const tab = await chrome.tabs.create({ url: targetUrl, active: true });
    return { ok: true, tabId: tab.id, path: "category" };
  } catch (error) {
    return { ok: false, error: error?.message || String(error) };
  }
}

async function handleUpdateStep({ stepKey, stepStatus, stepMessage }) {
  const { phMoveTask } = await readStorage(["phMoveTask"]);
  if (!phMoveTask) return { ok: false };
  const existing = Array.isArray(phMoveTask.steps) ? phMoveTask.steps : [];
  const next = upsertStep(existing, { name: stepKey, status: stepStatus, message: stepMessage });
  const updated = {
    ...phMoveTask,
    steps: next,
    updatedAt: Date.now()
  };
  await writeStorage({ phMoveTask: updated });
  return { ok: true };
}

function upsertStep(steps, patch) {
  const index = steps.findIndex((step) => step.name === patch.name);
  const now = Date.now();
  if (index < 0) {
    return [
      ...steps,
      { ...patch, startedAt: now, finishedAt: patch.status === "success" ? now : undefined }
    ];
  }
  const merged = [...steps];
  merged[index] = {
    ...merged[index],
    ...patch,
    startedAt: merged[index].startedAt || now,
    finishedAt:
      patch.status === "success" || patch.status === "failed" || patch.status === "warning"
        ? now
        : merged[index].finishedAt
  };
  return merged;
}

async function handleUpdateStatus(status) {
  if (!status) return { ok: false };
  const { phMoveTask } = await readStorage(["phMoveTask"]);
  if (!phMoveTask) return { ok: false };
  const updated = { ...phMoveTask, status, updatedAt: Date.now() };
  await writeStorage({ phMoveTask: updated });
  if (status === "needs_user_review" || status === "completed" || status === "failed") {
    await appendHistory(updated);
  }
  return { ok: true };
}

async function appendHistory(task) {
  if (!task) return [];
  const { phMoveTaskHistory } = await readStorage(["phMoveTaskHistory"]);
  const existing = Array.isArray(phMoveTaskHistory) ? phMoveTaskHistory : [];
  const filtered = existing.filter((item) => item.taskId !== task.taskId);
  const next = [...filtered, task].slice(-HISTORY_LIMIT);
  await writeStorage({ phMoveTaskHistory: next });
  return next;
}

// ============ 批量图片 / 视频下载 ============

/**
 * 处理 content script 发起的批量下载请求。
 * 入参：{ items: [{ url, savePath, category, ... }], productId, sourceUrl }
 * 出参：{ ok, total, succeeded, failed, errors: [{ url, savePath, error }] }
 */
async function handleImageDownloadStart(message, sender) {
  const items = Array.isArray(message?.items) ? message.items : [];
  if (items.length === 0) {
    return { ok: false, error: "no items" };
  }

  const tabId = sender?.tab?.id;
  let succeeded = 0;
  let failed = 0;
  const errors = [];
  let index = 0;

  const total = items.length;

  async function worker() {
    while (index < total) {
      const current = index;
      index += 1;
      const item = items[current];
      try {
        const id = await downloadOne(item, sender);
        if (!id) throw new Error("chrome.downloads.download returned no id");
        succeeded += 1;
      } catch (error) {
        failed += 1;
        errors.push({
          url: item.url,
          savePath: item.savePath,
          error: error?.message || String(error)
        });
      }
      if (tabId) {
        // 单条进度回推；content 端可订阅，不订阅则忽略
        chrome.tabs.sendMessage(
          tabId,
          {
            type: MESSAGE_TYPES.IMAGE_DOWNLOAD_PROGRESS,
            done: succeeded + failed,
            total,
            succeeded,
            failed,
            lastItem: { url: item.url, savePath: item.savePath }
          },
          () => {
            // 忽略 lastError：content 端可能没有监听
            void chrome.runtime.lastError;
          }
        );
      }
    }
  }

  const concurrency = Math.min(DOWNLOAD_CONCURRENCY, total);
  const workers = [];
  for (let i = 0; i < concurrency; i += 1) workers.push(worker());
  await Promise.all(workers);

  return { ok: true, total, succeeded, failed, errors };
}

/**
 * 调用 chrome.downloads.download 启动一个下载任务。
 * 返回 downloadId；失败时抛错让上层统计。
 */
function downloadOne(item, sender) {
  return new Promise((resolve, reject) => {
    if (!item || !item.url || !item.savePath) {
      reject(new Error("invalid item"));
      return;
    }
    try {
      const options = {
        url: item.url,
        filename: item.savePath,
        conflictAction: "uniquify",
        saveAs: false
      };
      // 传 referrer 头部以避开淘宝防盗链；MV3 service worker 中只能依赖 download 时的 referer 处理
      chrome.downloads.download(options, (downloadId) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }
        if (typeof downloadId !== "number") {
          reject(new Error("no downloadId"));
          return;
        }
        resolve(downloadId);
      });
    } catch (error) {
      reject(error);
    }
  });
}

// ============ 跨域图片下载 ============

async function handleFetchImage(url) {
  if (!url || typeof url !== "string") return { ok: false, error: "missing url" };
  try {
    const response = await fetch(url, { credentials: "omit", mode: "cors" });
    if (!response.ok) return { ok: false, error: `HTTP ${response.status}` };
    const contentType = response.headers.get("content-type") || guessContentType(url);
    const buffer = await response.arrayBuffer();
    const dataUrl = `data:${contentType};base64,${arrayBufferToBase64(buffer)}`;
    return { ok: true, dataUrl, contentType };
  } catch (error) {
    return { ok: false, error: error?.message || String(error) };
  }
}

function guessContentType(url) {
  if (/\.png(\?|$)/i.test(url)) return "image/png";
  if (/\.webp(\?|$)/i.test(url)) return "image/webp";
  if (/\.gif(\?|$)/i.test(url)) return "image/gif";
  return "image/jpeg";
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    const chunk = bytes.subarray(offset, offset + chunkSize);
    binary += String.fromCharCode.apply(null, chunk);
  }
  return btoa(binary);
}

// ============ 口袋参谋同款类目 ID 反查 ============

async function handleFetchCategoryById(categoryId, extraHeaders = {}) {
  const id = String(categoryId || "").trim();
  if (!id) return { ok: false, error: "missing_category_id" };

  const batch = await postKoudaiJson("/plugin/api/open/categoryBatch", [id], extraHeaders);
  if (batch.ok) {
    const record = batch.body?.extData?.[id] || batch.body?.data?.[id] || null;
    const fullPath = buildCategoryPath(record);
    if (fullPath) {
      return {
        ok: true,
        categoryId: id,
        categoryName: fullPath,
        leafName: leafFromCategoryPath(fullPath),
        source: "koudai_categoryBatch",
        debug: "categoryBatch_ok"
      };
    }
  }

  const tools = await postKoudaiJson("/plugin/api/tools/category", [id], extraHeaders);
  if (tools.ok) {
    const record = Array.isArray(tools.body?.data) ? tools.body.data[0]?.[id] : null;
    const name = String(record?.cate_name_qp || record?.cate_name || record?.name || "").replace(/\s/g, "").trim();
    if (name) {
      return {
        ok: true,
        categoryId: id,
        categoryName: name,
        leafName: leafFromCategoryPath(name),
        source: "koudai_tools_category",
        debug: "tools_category_ok"
      };
    }
  }

  return {
    ok: false,
    categoryId: id,
    error: tools.error || batch.error || "category_lookup_empty",
    debug: `categoryBatch:${batch.debug || batch.error || "empty"};tools:${tools.debug || tools.error || "empty"}`
  };
}

async function postKoudaiJson(path, body, extraHeaders = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...sanitizeHeaders(extraHeaders)
  };
  try {
    const resp = await fetch(`https://safe.koudai89.com${path}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      credentials: "omit"
    });
    const text = await resp.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch (_) {
      return { ok: false, error: "invalid_json", debug: `HTTP_${resp.status}` };
    }
    if (!resp.ok) return { ok: false, body: json, error: `HTTP_${resp.status}` };
    return { ok: true, body: json, debug: json?.msg || json?.message || "" };
  } catch (error) {
    return { ok: false, error: error?.message || String(error) };
  }
}

function sanitizeHeaders(headers) {
  const out = {};
  Object.entries(headers || {}).forEach(([key, value]) => {
    if (!/^(tools-plugin-token|user-token|cj-user-token)$/i.test(key)) return;
    const text = String(value || "").trim();
    if (text) out[key] = text;
  });
  return out;
}

function buildCategoryPath(record) {
  if (!record || typeof record !== "object") return "";
  const parts = [
    record.level1Name,
    record.level2Name,
    record.level3Name,
    record.level4Name,
    record.name
  ]
    .map((part) => String(part || "").trim())
    .filter(Boolean);
  return Array.from(new Set(parts)).join(" > ");
}

function leafFromCategoryPath(pathText) {
  return String(pathText || "")
    .split(/[>＞/》→]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .pop() || "";
}

// ============ 发布页 tab 跟踪 ============

chrome.tabs?.onUpdated.addListener(async (_tabId, changeInfo, tab) => {
  if (!changeInfo.url) return;
  const url = changeInfo.url;
  if (!/item\.upload\.taobao\.com/.test(url)) return;
  const { phMoveTask } = await readStorage(["phMoveTask"]);
  if (!phMoveTask) return;
  const patch = { targetDraftUrl: url, updatedAt: Date.now() };
  if (/\/sell\/v2\/(publish|draft)\.htm/.test(url)) {
    patch.status = "publish_page_ready";
  }
  if (/\/sell\/v2\/success\.htm/.test(url)) {
    patch.status = "submitted_by_user";
    await appendHistory({ ...phMoveTask, ...patch });
  }
  await writeStorage({ phMoveTask: { ...phMoveTask, ...patch } });
});

// ============ 存储辅助 ============

function readStorage(keys) {
  return new Promise((resolve) => {
    chrome.storage.local.get(keys, (result) => resolve(result || {}));
  });
}

function writeStorage(values) {
  return new Promise((resolve) => {
    chrome.storage.local.set(values, () => resolve(true));
  });
}

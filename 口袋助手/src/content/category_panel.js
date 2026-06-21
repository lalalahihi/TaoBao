/**
 * 口袋助手 - 淘宝发布类目页 (category.htm) 内容脚本入口
 *
 * 职责：
 *   1. 读取本地 MigrationTask
 *   2. 委托 category_info_panel.mountCategoryInfoPanel 渲染顶部信息框
 *   3. 把任务状态推进到 CATEGORY_PAGE_READY
 *
 * 注：详细 UI、类目搜索、确认下一步监听全部下沉到 category_info_panel.js
 */
(function () {
  if (!window.__PH) return;

  const {
    STATUS,
    MESSAGE_TYPES,
    showToast,
    sendRuntimeMessage,
    readStorage
  } = window.__PH;

  function isCategoryPage() {
    return window.__PH.detectPageType() === "taobao_category_page";
  }

  async function bootstrap() {
    if (!isCategoryPage()) return;

    const { phMoveTask, phMoveTaskRuntime } = await readStorage([
      "phMoveTask",
      "phMoveTaskRuntime"
    ]);
    if (!phMoveTask) {
      showToast(document.body, "未找到搬家任务，请回到商品详情页重新发起", 2200);
      return;
    }

    if (typeof window.__PH.mountCategoryInfoPanel !== "function") {
      window.console?.warn?.("[PH] category_info_panel.js 未加载，发布类目页注入退出");
      return;
    }

    window.__PH.mountCategoryInfoPanel(phMoveTask, phMoveTaskRuntime);

    await sendRuntimeMessage({
      type: MESSAGE_TYPES.UPDATE_STATUS,
      status: STATUS.CATEGORY_PAGE_READY
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();

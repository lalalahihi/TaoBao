/**
 * 口袋助手 - 配置页 (Options Page)
 *
 * 与 background service worker 中的 DEFAULT_CONFIG 对齐。
 * 仅使用 chrome.storage.local，本页面不会向外部发送任何数据。
 */
(function () {
  const DEFAULT_CONFIG = {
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
  };

  const FIELD_CASTERS = {
    titleMaxLength: Number,
    defaultStock: Number,
    enableMultiDiscount: Boolean,
    multiDiscountThreshold: Number,
    multiDiscountRate: Number,
    debug: Boolean
  };

  const form = document.getElementById("config-form");
  const status = document.getElementById("status");

  function readStorage(keys) {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.storage?.local) {
        resolve({});
        return;
      }
      chrome.storage.local.get(keys, (result) => resolve(result || {}));
    });
  }

  function writeStorage(values) {
    return new Promise((resolve, reject) => {
      if (typeof chrome === "undefined" || !chrome.storage?.local) {
        resolve(false);
        return;
      }
      chrome.storage.local.set(values, () => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
          return;
        }
        resolve(true);
      });
    });
  }

  function applyConfigToForm(config) {
    Object.entries(config).forEach(([key, value]) => {
      const field = form.elements.namedItem(key);
      if (!field) return;
      if (field.type === "checkbox") {
        field.checked = Boolean(value);
      } else {
        field.value = value ?? "";
      }
    });
  }

  function readConfigFromForm() {
    const next = {};
    Array.from(form.elements).forEach((field) => {
      if (!field.name) return;
      const caster = FIELD_CASTERS[field.name];
      if (field.type === "checkbox") {
        next[field.name] = field.checked;
      } else if (caster === Number) {
        next[field.name] = field.value === "" ? "" : Number(field.value);
      } else {
        next[field.name] = field.value;
      }
    });
    return { ...DEFAULT_CONFIG, ...next };
  }

  function showStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
    window.clearTimeout(showStatus.timer);
    showStatus.timer = window.setTimeout(() => (status.textContent = ""), 2400);
  }

  function validate(config) {
    if (!config.configName || !String(config.configName).trim()) {
      return "请填写配置名称";
    }
    if (!Number.isFinite(config.titleMaxLength) || config.titleMaxLength < 20) {
      return "标题最大字符数需要 ≥ 20";
    }
    if (!Number.isFinite(config.defaultStock) || config.defaultStock < 0) {
      return "默认总库存需要 ≥ 0";
    }
    if (config.enableMultiDiscount) {
      if (!Number.isFinite(config.multiDiscountThreshold) || config.multiDiscountThreshold < 2) {
        return "多件优惠门槛需要 ≥ 2";
      }
      if (
        !Number.isFinite(config.multiDiscountRate) ||
        config.multiDiscountRate <= 0 ||
        config.multiDiscountRate >= 10
      ) {
        return "多件优惠折扣需要在 (0, 10) 之间";
      }
    }
    return null;
  }

  async function loadInitial() {
    const result = await readStorage(["phConfig"]);
    applyConfigToForm({ ...DEFAULT_CONFIG, ...(result.phConfig || {}) });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const config = readConfigFromForm();
    const invalid = validate(config);
    if (invalid) {
      showStatus(invalid, true);
      return;
    }
    try {
      await writeStorage({ phConfig: config });
      showStatus("配置已保存，下次搬家立即生效");
    } catch (error) {
      showStatus(`保存失败：${error?.message || "未知错误"}`, true);
    }
  });

  document.getElementById("reset-defaults").addEventListener("click", async () => {
    applyConfigToForm(DEFAULT_CONFIG);
    await writeStorage({ phConfig: DEFAULT_CONFIG });
    showStatus("已恢复默认配置");
  });

  loadInitial();
})();

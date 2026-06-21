require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
var r = require("./491.js");
class i {
  constructor() {
    this.retryConfigs = new Map();
    this.errorCounts = new Map();
    this.reportedErrors = new Set();
    this.errorSeverity = {
      CRITICAL: {
        level: 4,
        shouldReport: true,
        maxRetries: 5,
      },
      HIGH: {
        level: 3,
        shouldReport: true,
        maxRetries: 3,
      },
      MEDIUM: {
        level: 2,
        shouldReport: false,
        maxRetries: 2,
      },
      LOW: {
        level: 1,
        shouldReport: false,
        maxRetries: 1,
      },
    };
    this.criticalErrorTypes = [
      "TITLE_NOT_FOUND",
      "MAIN_IMAGE_NOT_FOUND",
      "PLATFORM_DETECTION_FAILED",
      "COLLECTOR_INITIALIZATION_FAILED",
      "PUBLISHER_INITIALIZATION_FAILED",
      "API_COLLECTION_FAILED",
      "IMAGE_DOWNLOAD_FAILED",
      "STORAGE_SAVE_FAILED",
      "VIP_PERMISSION_CHECK_FAILED",
    ];
    this.defaultRetryConfig = {
      maxRetries: 3,
      baseDelay: 1000,
      maxDelay: 30000,
      exponentialBase: 2,
      jitter: true,
    };
    this.reportBatch = [];
    this.reportTimer = null;
    this.batchSize = 10;
    this.reportInterval = 30000;
  }
  async handleError(e, t = {}, n = "MEDIUM") {
    const r = this.generateErrorId(e, t);
    const i = this.errorSeverity[n];
    const s = this.incrementErrorCount(r);
    const a = {
      id: r,
      type: this.determineErrorType(e, t),
      message: e.message || "未知错误",
      stack: e.stack,
      severity: n,
      context: {
        operation: t.operation || "unknown",
        platform: t.platform || "unknown",
        url: t.url || window.location.href,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        attempt: s,
      },
      ...t,
    };
    this.logError(a);
    if (i.shouldReport && this.shouldReport(a)) {
      await this.reportError(a);
    }
    return s <= i.maxRetries;
  }
  async withRetry(e, t = {}, n = {}) {
    const r = {
      ...this.defaultRetryConfig,
      ...t,
    };
    let i = null;
    for (let a = 1; a <= r.maxRetries + 1; a++) {
      try {
        const t = await e();
        const r = this.generateErrorId(i, n);
        this.errorCounts.delete(r);
        return t;
      } catch (s) {
        i = s;
        if (a > r.maxRetries) {
          await this.handleError(
            s,
            {
              ...n,
              attempt: a,
            },
            "HIGH",
          );
          throw s;
        }
        await this.handleError(
          s,
          {
            ...n,
            attempt: a,
          },
          "MEDIUM",
        );
        const e = this.calculateDelay(a, r);
        await this.sleep(e);
      }
    }
  }
  async withNetworkRetry(e, t = {}, n = {}) {
    const r = {
      maxRetries: 3,
      baseDelay: 2000,
      maxDelay: 10000,
      exponentialBase: 1.5,
    };
    return this.withRetry(e, r, {
      ...n,
      operation: n.operation || "network_request",
    });
  }
  async withImageDownloadRetry(e, t, n = {}) {
    const r = {
      maxRetries: 2,
      baseDelay: 1500,
      maxDelay: 8000,
      exponentialBase: 2,
    };
    return this.withRetry(e, r, {
      ...n,
      operation: "image_download",
      imageUrl: t,
    });
  }
  determineErrorType(e, t) {
    if (!e) {
      return "UNKNOWN_ERROR";
    }
    const n = e.message?.toLowerCase() || "";
    const r = t.operation?.toLowerCase() || "";
    if (n.includes("fetch") || n.includes("network") || n.includes("cors")) {
      return "API_REQUEST_FAILED";
    } else if (r.includes("collect")) {
      if (n.includes("title") || t.selector?.includes("title")) {
        return "TITLE_NOT_FOUND";
      } else if (n.includes("image") || t.selector?.includes("image")) {
        return "MAIN_IMAGE_NOT_FOUND";
      } else {
        return "COLLECTION_FAILED";
      }
    } else if (r.includes("publish")) {
      return "PUBLISHING_FAILED";
    } else if (r.includes("storage") || r.includes("save")) {
      return "STORAGE_SAVE_FAILED";
    } else if (r.includes("image") || r.includes("download")) {
      return "IMAGE_DOWNLOAD_FAILED";
    } else if (r.includes("vip") || r.includes("permission")) {
      return "VIP_PERMISSION_CHECK_FAILED";
    } else {
      return "UNKNOWN_ERROR";
    }
  }
  generateErrorId(e, t) {
    if (!e) {
      return `UNKNOWN_ERROR_${t.operation || "unknown"}_${t.platform || "unknown"}`;
    }
    const n = this.determineErrorType(e, t);
    const r = t.operation || "unknown";
    const i = t.platform || "unknown";
    return `${n}_${r}_${i}`;
  }
  incrementErrorCount(e) {
    const t = this.errorCounts.get(e) || 0;
    this.errorCounts.set(e, t + 1);
    return t + 1;
  }
  calculateDelay(e, t) {
    let n = t.baseDelay * Math.pow(t.exponentialBase, e - 1);
    n = Math.min(n, t.maxDelay);
    if (t.jitter) {
      n *= 0.5 + Math.random() * 0.5;
    }
    return Math.round(n);
  }
  shouldReport(e) {
    if (!this.criticalErrorTypes.includes(e.type)) {
      return false;
    }
    const t = `${e.type}_${e.context.platform}_${e.context.url}`;
    return !this.reportedErrors.has(t) && (this.reportedErrors.add(t), true);
  }
  async reportError(e) {
    try {
      this.reportBatch.push(e);
      if (
        this.reportBatch.length >= this.batchSize ||
        e.severity === "CRITICAL"
      ) {
        await this.flushErrorReports();
      } else {
        this.scheduleErrorReport();
      }
    } catch (t) {}
  }
  async flushErrorReports() {
    if (this.reportBatch.length === 0) {
      return;
    }
    const e = [...this.reportBatch];
    this.reportBatch = [];
    if (this.reportTimer) {
      clearTimeout(this.reportTimer);
      this.reportTimer = null;
    }
    try {
      if (e.length === 1) {
        await new Promise((t, n) => {
          (0, r.apiPost)(
            "/plugin/api/error/report",
            {
              type: e[0].type,
              message: e[0].message,
              severity: e[0].severity,
              context: JSON.stringify(e[0].context),
              stack: e[0].stack,
            },
            (e) => {
              if (e.code === 0) {
                t(e);
              } else {
                n(new Error(e.msg || "上报失败"));
              }
            },
          );
        });
      } else {
        await new Promise((t, n) => {
          (0, r.apiPost)(
            "/plugin/api/error/reportBatch",
            {
              errors: JSON.stringify(
                e.map((e) => ({
                  type: e.type,
                  message: e.message,
                  severity: e.severity,
                  context: e.context,
                  stack: e.stack,
                })),
              ),
            },
            (e) => {
              if (e.code === 0) {
                t(e);
              } else {
                n(new Error(e.msg || "批量上报失败"));
              }
            },
          );
        });
      }
    } catch (t) {
      this.reportBatch.unshift(...e);
    }
  }
  scheduleErrorReport() {
    this.reportTimer ||= setTimeout(() => {
      this.flushErrorReports();
    }, this.reportInterval);
  }
  logError(e) {
    e.severity;
    const t = e.context;
    e.stack;
    t.selector;
    t.imageUrl;
  }
  sleep(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  cleanup() {
    if (this.reportTimer) {
      clearTimeout(this.reportTimer);
      this.reportTimer = null;
    }
    if (this.reportBatch.length > 0) {
      this.flushErrorReports();
    }
  }
  getErrorStats() {
    const e = {};
    for (const [t, n] of this.errorCounts.entries()) {
      e[t] = n;
    }
    return {
      errorCounts: e,
      pendingReports: this.reportBatch.length,
      reportedErrors: this.reportedErrors.size,
    };
  }
}
const s = new i();
exports.A = s;

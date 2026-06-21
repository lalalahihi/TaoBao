require("./4114.js");
class r {
  constructor(e) {
    this.platform = e;
    this.publishTime = new Date().toISOString();
    this.status = "pending";
    this.progress = 0;
    this.steps = {
      basicInfo: {
        status: "pending",
        errors: [],
        warnings: [],
        details: [],
      },
      images: {
        status: "pending",
        errors: [],
        warnings: [],
        details: [],
      },
      priceStock: {
        status: "pending",
        errors: [],
        warnings: [],
        details: [],
      },
      sku: {
        status: "pending",
        errors: [],
        warnings: [],
        details: [],
      },
      detail: {
        status: "pending",
        errors: [],
        warnings: [],
        details: [],
      },
      submit: {
        status: "pending",
        errors: [],
        warnings: [],
        details: [],
      },
    };
    this.summary = {
      totalErrors: 0,
      totalWarnings: 0,
      successSteps: 0,
      failedSteps: 0,
      completionRate: 0,
    };
    this.urls = {
      publishUrl: window.location.href,
      productUrl: null,
      editUrl: null,
    };
    this.performance = {
      startTime: Date.now(),
      endTime: null,
      duration: null,
      stepsTimings: {},
    };
    this.metadata = {
      userAgent: navigator.userAgent,
      timestamp: Date.now(),
      version: "1.0.0",
    };
  }
  addSuccess(e, t, n = null) {
    this.steps[e] ||= {
      status: "pending",
      errors: [],
      warnings: [],
      details: [],
    };
    this.steps[e].status = "success";
    this.steps[e].details.push({
      type: "success",
      message: t,
      timestamp: new Date().toISOString(),
      data: n,
    });
    this.updateSummary();
  }
  addError(e, t, n = null) {
    this.steps[e] ||= {
      status: "pending",
      errors: [],
      warnings: [],
      details: [],
    };
    this.steps[e].status = "failed";
    this.steps[e].errors.push({
      message: t,
      timestamp: new Date().toISOString(),
      data: n,
    });
    this.updateSummary();
  }
  addWarning(e, t, n = null) {
    this.steps[e] ||= {
      status: "pending",
      errors: [],
      warnings: [],
      details: [],
    };
    this.steps[e].warnings.push({
      message: t,
      timestamp: new Date().toISOString(),
      data: n,
    });
    this.updateSummary();
  }
  startStep(e) {
    this.performance.stepsTimings[e] = {
      startTime: Date.now(),
      endTime: null,
      duration: null,
    };
  }
  endStep(e) {
    if (this.performance.stepsTimings[e]) {
      this.performance.stepsTimings[e].endTime = Date.now();
      this.performance.stepsTimings[e].duration =
        this.performance.stepsTimings[e].endTime -
        this.performance.stepsTimings[e].startTime;
    }
  }
  updateProgress(e, t = "") {
    this.progress = Math.max(0, Math.min(100, e));
  }
  setStatus(e) {
    this.status = e;
    if (e === "success" || e === "failed" || e === "partial") {
      this.performance.endTime = Date.now();
      this.performance.duration =
        this.performance.endTime - this.performance.startTime;
    }
  }
  setProductUrls(e, t = null) {
    this.urls.productUrl = e;
    if (t) {
      this.urls.editUrl = t;
    }
  }
  updateSummary() {
    let e = 0;
    let t = 0;
    let n = 0;
    let r = 0;
    let i = 0;
    Object.values(this.steps).forEach((s) => {
      i++;
      e += s.errors.length;
      t += s.warnings.length;
      if (s.status === "success") {
        n++;
      } else if (s.status === "failed") {
        r++;
      }
    });
    this.summary = {
      totalErrors: e,
      totalWarnings: t,
      successSteps: n,
      failedSteps: r,
      completionRate: i > 0 ? Math.round((n / i) * 100) : 0,
    };
    if (r === 0 && n === i) {
      this.setStatus("success");
    } else if (r > 0 && n > 0) {
      this.setStatus("partial");
    } else if (r > 0) {
      this.setStatus("failed");
    }
  }
  getAllErrors() {
    const e = [];
    Object.entries(this.steps).forEach(([t, n]) => {
      n.errors.forEach((n) => {
        e.push({
          step: t,
          message: n.message,
          timestamp: n.timestamp,
          data: n.data,
        });
      });
    });
    return e;
  }
  getAllWarnings() {
    const e = [];
    Object.entries(this.steps).forEach(([t, n]) => {
      n.warnings.forEach((n) => {
        e.push({
          step: t,
          message: n.message,
          timestamp: n.timestamp,
          data: n.data,
        });
      });
    });
    return e;
  }
  isSuccess() {
    return this.status === "success" && this.summary.totalErrors === 0;
  }
  isPartialSuccess() {
    return (
      this.status === "partial" ||
      (this.summary.successSteps > 0 && this.summary.failedSteps > 0)
    );
  }
  isFailed() {
    return this.status === "failed" || this.summary.successSteps === 0;
  }
  generateReport() {
    const e = this.performance.duration
      ? `${Math.round(this.performance.duration / 1000)}秒`
      : "进行中";
    let t = `📊 ${this.platform} 发布报告\n`;
    t += "==========================================\n";
    t += `状态: ${this.getStatusText()}\n`;
    t += `进度: ${this.progress}%\n`;
    t += `耗时: ${e}\n`;
    t += `完成率: ${this.summary.completionRate}%\n`;
    t += `成功步骤: ${this.summary.successSteps}\n`;
    t += `失败步骤: ${this.summary.failedSteps}\n`;
    t += `错误数: ${this.summary.totalErrors}\n`;
    t += `警告数: ${this.summary.totalWarnings}\n`;
    t += "\n";
    t += "步骤详情:\n";
    Object.entries(this.steps).forEach(([e, n]) => {
      const r =
        n.status === "success" ? "✅" : n.status === "failed" ? "❌" : "⏳";
      t += `${r} ${e}: ${this.getStepStatusText(n.status)}\n`;
      if (n.errors.length > 0) {
        n.errors.forEach((e) => {
          t += `  ❌ ${e.message}\n`;
        });
      }
      if (n.warnings.length > 0) {
        n.warnings.forEach((e) => {
          t += `  ⚠️ ${e.message}\n`;
        });
      }
    });
    if (Object.keys(this.performance.stepsTimings).length > 0) {
      t += "\n性能分析:\n";
      Object.entries(this.performance.stepsTimings).forEach(([e, n]) => {
        if (n.duration) {
          t += `${e}: ${n.duration}ms\n`;
        }
      });
    }
    if (this.urls.productUrl) {
      t += `\n商品链接: ${this.urls.productUrl}\n`;
    }
    if (this.urls.editUrl) {
      t += `编辑链接: ${this.urls.editUrl}\n`;
    }
    return t;
  }
  getStatusText() {
    const e = {
      pending: "待发布",
      publishing: "发布中",
      success: "发布成功",
      failed: "发布失败",
      partial: "部分成功",
    };
    return e[this.status] || this.status;
  }
  getStepStatusText(e) {
    const t = {
      pending: "待执行",
      success: "成功",
      failed: "失败",
    };
    return t[e] || e;
  }
  toStorageData() {
    return {
      platform: this.platform,
      publishTime: this.publishTime,
      status: this.status,
      progress: this.progress,
      steps: this.steps,
      summary: this.summary,
      urls: this.urls,
      performance: this.performance,
      metadata: this.metadata,
    };
  }
  static fromStorageData(e) {
    const t = new r(e.platform);
    Object.assign(t, {
      publishTime: e.publishTime,
      status: e.status,
      progress: e.progress,
      steps: e.steps || t.steps,
      summary: e.summary || t.summary,
      urls: e.urls || t.urls,
      performance: e.performance || t.performance,
      metadata: e.metadata || t.metadata,
    });
    return t;
  }
  toJSON() {
    return JSON.stringify(this.toStorageData(), null, 2);
  }
  static fromJSON(e) {
    try {
      const t = JSON.parse(e);
      return r.fromStorageData(t);
    } catch (t) {
      return null;
    }
  }
}
exports.A = r;

require.d(exports, {
  A: function () {
    return g;
  },
});
var r = require("./9264.js");
const i = "goods_manager_batch_move_ack_bus_v1";
const s = "local";
const a = 1;
const o = 600000;
const l = 800;
const c = 500;
function u(e) {
  return new Promise((t) => setTimeout(t, e));
}
function d(e, t) {
  if (!e || !e.success) {
    const n = (e && e.error) || "扩展存储操作失败";
    throw new Error(`[BatchMoveAckBus] ${t}: ${n}`);
  }
}
function p(e) {
  if (e === "success") {
    return "success";
  } else {
    return "failed";
  }
}
function h(e, t, n) {
  const r = String(e || "").trim();
  const i = String(t || "").trim();
  const s = parseInt(n, 10);
  if (!r || !i || !(s > 0)) {
    throw new Error(
      "构建回执key失败：taskId/targetPlatform/productRowId 参数无效",
    );
  }
  return `${r}__${i}__${s}`;
}
function f(e) {
  if (e && typeof e === "object") {
    if (e.schemaVersion !== a || typeof e.records !== "object") {
      return {
        schemaVersion: a,
        records: {},
      };
    } else {
      return {
        schemaVersion: a,
        records: e.records || {},
      };
    }
  } else {
    return {
      schemaVersion: a,
      records: {},
    };
  }
}
function m(e, t = c) {
  const n = Object.keys(e || {});
  if (n.length <= t) {
    return e;
  }
  const r = n
    .map((t) => ({
      key: t,
      ts: Number(e[t] && e[t].ts) || 0,
    }))
    .sort((e, t) => t.ts - e.ts);
  const i = {};
  r.slice(0, t).forEach((t) => {
    i[t.key] = e[t.key];
  });
  return i;
}
class g {
  static async loadDoc() {
    try {
      const e = await r.default.getChromeStorage(i, null, s);
      if (e && e.success) {
        return f(e.data);
      } else {
        return f(null);
      }
    } catch (e) {
      return f(null);
    }
  }
  static async saveDoc(e) {
    const t = f(e);
    const n = await r.default.setChromeStorage(i, t, s);
    d(n, "saveDoc");
  }
  static getAckKey(e) {
    return h(e && e.taskId, e && e.targetPlatform, e && e.productRowId);
  }
  static async report(e) {
    const t = h(e.taskId, e.targetPlatform, e.productRowId);
    const n = [
      "system_close_after_success",
      "user_manual_close",
      "timeout",
      "publisher_failed",
      "",
    ];
    const r = n.includes(e.closeReason) ? e.closeReason : "";
    const i = {
      key: t,
      taskId: String(e.taskId).trim(),
      productRowId: parseInt(e.productRowId, 10),
      targetPlatform: String(e.targetPlatform).trim(),
      status: p(e.status),
      message: e.message ? String(e.message) : "",
      closeReason: r,
      ts: Number(e.ts) > 0 ? Number(e.ts) : Date.now(),
      extra: e.extra && typeof e.extra === "object" ? e.extra : undefined,
    };
    const s = await g.loadDoc();
    const a = {
      ...s,
      records: {
        ...s.records,
        [t]: i,
      },
    };
    a.records = m(a.records, c);
    await g.saveDoc(a);
    return i;
  }
  static async read(e) {
    const t = g.getAckKey(e);
    const n = await g.loadDoc();
    const r = n.records[t];
    return r || null;
  }
  static async consume(e) {
    const t = g.getAckKey(e);
    const n = await g.loadDoc();
    if (!n.records[t]) {
      return;
    }
    const r = {
      ...n.records,
    };
    delete r[t];
    await g.saveDoc({
      ...n,
      records: r,
    });
  }
  static async clearByTask(e) {
    const t = String(e || "").trim();
    if (!t) {
      return 0;
    }
    const n = await g.loadDoc();
    let r = 0;
    const i = {};
    Object.keys(n.records).forEach((e) => {
      const s = n.records[e];
      if (s && s.taskId === t) {
        r += 1;
      } else {
        i[e] = s;
      }
    });
    if (r > 0) {
      await g.saveDoc({
        ...n,
        records: i,
      });
    }
    return r;
  }
  static async waitForAck(e, t = {}) {
    const n = Number(t.timeoutMs) > 0 ? Number(t.timeoutMs) : o;
    const r = Number(t.pollMs) > 0 ? Number(t.pollMs) : l;
    const i = t.consume !== false;
    const s = Number(t.minTs) > 0 ? Number(t.minTs) : 0;
    const a = Date.now();
    while (Date.now() - a <= n) {
      const t = await g.read(e);
      if (t && (!s || Number(t.ts) >= s)) {
        if (i) {
          await g.consume(e);
        }
        return t;
      }
      await u(r);
    }
    throw new Error("等待批量回执超时");
  }
}

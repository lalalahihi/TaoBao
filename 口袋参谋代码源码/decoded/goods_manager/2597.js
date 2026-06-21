require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
var r = require("./9264.js");
var i = require("./491.js");
const s = "kdcm_move_active_config_map";
const a = "kdcm_move_active_config_reconcile_date";
const o = "sync";
const l = 200;
function c(e) {
  if (!e || typeof e !== "object") {
    return {};
  }
  const t = {};
  Object.keys(e).forEach((n) => {
    const r = parseInt(e[n], 10);
    if (n && r > 0) {
      t[n] = r;
    }
  });
  return t;
}
function u(e, t = {}) {
  return new Promise((n) => {
    (0, i.apiGet)(
      e,
      t,
      (e) => n(e || {}),
      false,
      () => n({}),
    );
  });
}
function d(e) {
  const t = {};
  if (e && typeof e === "object") {
    Object.keys(e).forEach((n) => {
      const r = parseInt(e[n], 10);
      if (n && r > 0) {
        t[n] = r;
      }
    });
    return t;
  } else {
    return t;
  }
}
function p() {
  const e = new Date();
  const t = (e) => String(e).padStart(2, "0");
  return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`;
}
function h(e) {
  return Number(e && (e.is_default ?? e.isDefault)) === 1;
}
function f(e, t) {
  if (!t || !Array.isArray(e)) {
    return null;
  }
  const n = e.find((e) => e && e.platform === t && h(e));
  const r = parseInt(n && n.id, 10);
  if (r > 0) {
    return r;
  } else {
    return null;
  }
}
function m(e) {
  const t = {};
  (Array.isArray(e) ? e : []).forEach((e) => {
    const n = e && e.platform;
    const r = parseInt(e && e.id, 10);
    if (n && r > 0) {
      t[n] ||= new Set();
      t[n].add(r);
    }
  });
  return t;
}
class g {
  static async getActiveConfigMap() {
    try {
      const e = await r.default.getChromeStorage(s, {}, o);
      if (e && e.success) {
        return c(e.data);
      } else {
        return {};
      }
    } catch (e) {
      return {};
    }
  }
  static async setActiveConfigMap(e) {
    const t = c(e);
    await r.default.setChromeStorage(s, t, o);
    return t;
  }
  static async getActiveConfigId(e) {
    if (!e) {
      return null;
    }
    const t = await g.getActiveConfigMap();
    const n = parseInt(t[e], 10);
    if (n > 0) {
      return n;
    } else {
      return null;
    }
  }
  static async setActiveConfigId(e, t) {
    if (!e) {
      return null;
    }
    const n = parseInt(t, 10);
    if (!(n > 0)) {
      return null;
    }
    const r = await g.getActiveConfigMap();
    r[e] = n;
    await g.setActiveConfigMap(r);
    return n;
  }
  static async loadConfigList(e) {
    const t = await u("/plugin/api/move/config/loadData", {
      platform: e,
      page: 1,
      pageSize: 200,
    });
    if (!t || t.code !== 0 || !t.data) {
      return [];
    }
    const n = Array.isArray(t.data.list) ? t.data.list : [];
    return n;
  }
  static async loadAllConfigList() {
    const e = await u("/plugin/api/move/config/loadData", {
      page: 1,
      pageSize: l,
    });
    if (e && e.code === 0 && e.data) {
      return {
        list: Array.isArray(e.data.list) ? e.data.list : [],
        ok: true,
      };
    } else {
      return {
        list: [],
        ok: false,
      };
    }
  }
  static async getConfigDetail(e) {
    const t = parseInt(e, 10);
    if (!(t > 0)) {
      return null;
    }
    const n = await u("/plugin/api/move/config/getConfig", {
      configId: t,
    });
    if (n && n.code === 0) {
      return {
        configId: t,
        configJson: n.data || {},
      };
    } else {
      return null;
    }
  }
  static async getLastReconcileDate() {
    try {
      const e = await r.default.getChromeStorage(a, "", o);
      if (e && e.success && typeof e.data === "string") {
        return e.data;
      } else {
        return "";
      }
    } catch (e) {
      return "";
    }
  }
  static async setLastReconcileDate(e) {
    await r.default.setChromeStorage(a, e || "", o);
  }
  static async loadUserPlatformDefaultConfigs() {
    const e = await u(
      "/plugin/api/move/config/getUserPlatformDefaultConfigs",
      {},
    );
    if (!e || e.code !== 0 || !e.data) {
      return {};
    }
    const t = d(e.data.platformDefaultMap);
    if (Object.keys(t).length > 0) {
      return t;
    }
    const n = Array.isArray(e.data.list) ? e.data.list : [];
    const r = {};
    n.forEach((e) => {
      const t = e && e.platform;
      const n = parseInt(e && (e.configId || e.id), 10);
      if (t && n > 0 && !r[t]) {
        r[t] = n;
      }
    });
    return r;
  }
  static resolveDefaultConfigId(e, t = {}) {
    if (!e) {
      return null;
    }
    const n = t.defaultsMap || {};
    const r = parseInt(n[e], 10);
    if (r > 0) {
      return r;
    }
    const i = t.allList || [];
    const s = f(i, e);
    if (s > 0) {
      return s;
    }
    const a = i.find((t) => t && t.platform === e);
    const o = parseInt(a && a.id, 10);
    if (o > 0) {
      return o;
    } else {
      return null;
    }
  }
  static reconcileActiveConfigForPlatform(e, t = {}) {
    if (!e) {
      return {
        configId: null,
        changed: false,
        reason: "invalid_platform",
      };
    }
    const n = t.map || {};
    const r = t.validIdsByPlatform || {};
    const i = parseInt(n[e], 10);
    const s = r[e] || new Set();
    const a = g.resolveDefaultConfigId(e, t);
    if (i > 0) {
      if (s.has(i)) {
        return {
          configId: i,
          changed: false,
          reason: "valid",
        };
      } else if (a > 0) {
        return {
          configId: a,
          changed: true,
          reason: "stale",
          from: i,
          to: a,
        };
      } else {
        return {
          configId: null,
          changed: true,
          reason: "stale_no_default",
          from: i,
          to: null,
        };
      }
    } else if (a > 0) {
      return {
        configId: a,
        changed: true,
        reason: "missing",
        from: null,
        to: a,
      };
    } else {
      return {
        configId: null,
        changed: false,
        reason: "no_default",
      };
    }
  }
  static async fillMissingActiveConfigsFromDefaults(e) {
    const t = await g.getActiveConfigMap();
    const n = Object.assign({}, t);
    let r = d(e);
    if (Object.keys(r).length === 0) {
      r = await g.loadUserPlatformDefaultConfigs();
    }
    if (Object.keys(r).length === 0) {
      return {
        changed: false,
        filledPlatforms: [],
        map: t,
      };
    }
    const i = [];
    Object.keys(r).forEach((e) => {
      const t = parseInt(n[e], 10);
      const s = parseInt(r[e], 10);
      if (!(t > 0) && s > 0) {
        n[e] = s;
        i.push(e);
      }
    });
    const s = i.length > 0;
    const a = s ? await g.setActiveConfigMap(n) : t;
    return {
      changed: s,
      filledPlatforms: i,
      map: a,
    };
  }
  static async reconcileActiveConfigMap(e = {}) {
    const t = e.silent !== false;
    const n = await g.getActiveConfigMap();
    const r = Object.assign({}, n);
    let i = d(e.prefetchedDefaultsMap);
    if (Object.keys(i).length === 0) {
      i = await g.loadUserPlatformDefaultConfigs();
    }
    const s = await g.loadAllConfigList();
    const a = s.list || [];
    const o = s.ok === true;
    const l = m(a);
    const c = {
      defaultsMap: i,
      allList: a,
      validIdsByPlatform: l,
      map: r,
    };
    const u = new Set();
    Object.keys(n).forEach((e) => u.add(e));
    Object.keys(i).forEach((e) => u.add(e));
    a.forEach((e) => {
      if (e && e.platform) {
        u.add(e.platform);
      }
    });
    const p = [];
    let h = false;
    u.forEach((e) => {
      let n;
      if (o) {
        n = g.reconcileActiveConfigForPlatform(e, c);
      } else {
        const t = parseInt(r[e], 10);
        const i = g.resolveDefaultConfigId(e, c);
        if (t > 0 || !(i > 0)) {
          return;
        }
        n = {
          configId: i,
          changed: true,
          reason: "missing_api_degraded",
          from: null,
          to: i,
        };
      }
      if (
        n.changed &&
        ((h = true),
        n.configId > 0
          ? (r[e] = n.configId)
          : Object.prototype.hasOwnProperty.call(r, e) && delete r[e],
        p.push({
          platform: e,
          reason: n.reason,
          from: n.from ?? null,
          to: n.configId ?? null,
        }),
        t)
      ) {
        if (n.from != null) {
          n.from;
        }
        if (n.configId != null) {
          n.configId;
        }
      }
    });
    if (!o) {
      p.length;
    }
    const f = h ? await g.setActiveConfigMap(r) : n;
    return {
      changed: h,
      repairs: p,
      map: f,
      listLoadOk: o,
    };
  }
  static async reconcileActiveConfigMapDailyIfNeeded(e = {}) {
    const t = p();
    const n = await g.getLastReconcileDate();
    if (n === t) {
      const e = await g.getActiveConfigMap();
      return {
        skipped: true,
        changed: false,
        repairs: [],
        map: e,
      };
    }
    try {
      const n = await g.reconcileActiveConfigMap({
        silent: true,
        prefetchedDefaultsMap: e.prefetchedDefaultsMap,
      });
      if (n.listLoadOk) {
        await g.setLastReconcileDate(t);
      }
      return {
        skipped: false,
        changed: n.changed,
        repairs: n.repairs,
        map: n.map,
        listLoadOk: n.listLoadOk,
      };
    } catch (r) {
      const e = await g.getActiveConfigMap();
      return {
        skipped: false,
        changed: false,
        repairs: [],
        map: e,
        error: r,
      };
    }
  }
  static async bootstrapActiveConfigRuntime() {
    let e = {};
    try {
      e = await g.loadUserPlatformDefaultConfigs();
    } catch (i) {}
    let t = {
      changed: false,
      filledPlatforms: [],
      map: await g.getActiveConfigMap(),
    };
    try {
      t = await g.fillMissingActiveConfigsFromDefaults(e);
    } catch (i) {}
    let n = {
      skipped: true,
      changed: false,
      repairs: [],
      map: t.map,
    };
    try {
      n = await g.reconcileActiveConfigMapDailyIfNeeded({
        prefetchedDefaultsMap: e,
      });
    } catch (i) {
      n = {
        skipped: false,
        changed: false,
        repairs: [],
        map: t.map,
        error: i,
      };
    }
    const r = (n && n.map) || t.map || (await g.getActiveConfigMap());
    return {
      fillResult: t,
      dailyResult: n,
      map: r,
    };
  }
  static async fallbackActiveToDefaultAfterDelete(e, t = {}) {
    if (!e) {
      return {
        ok: false,
        defaultId: null,
        configJson: null,
        message: "invalid_platform",
      };
    }
    const n = t.listHint || [];
    let r = f(n, e);
    if (!(r > 0)) {
      r = await g.getOrInitDefaultByPlatform(e);
    }
    if (!(r > 0)) {
      await g.clearActiveConfigId(e);
      return {
        ok: false,
        defaultId: null,
        configJson: null,
        message: "no_default",
      };
    }
    await g.setActiveConfigId(e, r);
    const i = await g.getConfigDetail(r);
    return {
      ok: true,
      defaultId: r,
      configJson: i ? i.configJson : {},
      message: "switched_to_default",
    };
  }
  static async initActiveConfigMapIfNeeded() {
    const e = await g.bootstrapActiveConfigRuntime();
    if (e && e.map) {
      return e.map;
    } else {
      return await g.getActiveConfigMap();
    }
  }
  static async ensurePlatformActiveConfig(e) {
    if (!e) {
      return null;
    }
    const t = await g.getActiveConfigMap();
    const n = parseInt(t[e], 10);
    if (n > 0) {
      return n;
    }
    const r = await g.loadUserPlatformDefaultConfigs();
    const i = parseInt(r[e], 10);
    if (i > 0) {
      t[e] = i;
      await g.setActiveConfigMap(t);
      return i;
    } else {
      return null;
    }
  }
  static async clearActiveConfigId(e) {
    if (!e) {
      return;
    }
    const t = await g.getActiveConfigMap();
    if (Object.prototype.hasOwnProperty.call(t, e)) {
      delete t[e];
      await g.setActiveConfigMap(t);
    }
  }
  static async getOrInitDefaultByPlatform(e) {
    if (!e) {
      return null;
    }
    const t = await g.loadUserPlatformDefaultConfigs();
    const n = parseInt(t[e], 10);
    if (n > 0) {
      return n;
    }
    const r = await g.loadConfigList(e);
    if (!r.length) {
      return null;
    }
    const i = r.find((e) => parseInt(e.is_default || e.isDefault, 10) === 1);
    const s = i || r[0];
    const a = parseInt(s.id, 10);
    if (a > 0) {
      return a;
    } else {
      return null;
    }
  }
  static async resolveConfigForPlatform(e) {
    if (!e) {
      return null;
    }
    let t = await g.getActiveConfigId(e);
    if (!(t > 0)) {
      t = await g.ensurePlatformActiveConfig(e);
      if (!(t > 0)) {
        t = await g.getOrInitDefaultByPlatform(e);
      }
      if (t > 0) {
        await g.setActiveConfigId(e, t);
      }
    }
    if (!(t > 0)) {
      return null;
    }
    let n = await g.getConfigDetail(t);
    if (!n) {
      await g.clearActiveConfigId(e);
      let r = await g.getOrInitDefaultByPlatform(e);
      if (!(r > 0)) {
        r = await g.ensurePlatformActiveConfig(e);
      }
      if (!(r > 0)) {
        return null;
      }
      await g.setActiveConfigId(e, r);
      n = await g.getConfigDetail(r);
      if (!n) {
        return null;
      }
      t = r;
    }
    return {
      configId: t,
      platform: e,
      schemaVersion: 2,
      configJson: n.configJson || {},
    };
  }
}
exports.A = g;

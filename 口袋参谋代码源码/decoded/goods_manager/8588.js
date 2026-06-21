require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
const r = {
  skuTable: '[class*="styles_skuTable__"]',
  graySection: '[class*="style_graySection__"]',
  skuFormItemLabel: '[class*="style_skuFormItemLabel__"]',
  customVirtualTable: '[class*="styles_customVirtualTable__"]',
  specName: '[class*="styles_specName__"], [class*="_specName"]',
};
function i(e, t) {
  if (e && e !== document && e.querySelector) {
    const n = e.querySelector(t);
    if (n) {
      return n;
    }
  }
  return document.querySelector(t);
}
function s(e, t) {
  if (e && e !== document && e.querySelectorAll) {
    const n = e.querySelectorAll(t);
    if (n && n.length) {
      return Array.from(n);
    }
  }
  return Array.from(document.querySelectorAll(t));
}
function a() {
  const e = document.querySelector('[attr-field-id="价格与库存"]');
  if (e) {
    return e;
  }
  const t = document.querySelector("#goodsEditScrollContainer-价格库存");
  if (t) {
    return t;
  }
  const n = s(document, r.skuFormItemLabel);
  for (const i of n) {
    const e = String(i.textContent || "")
      .replace(/\s+/g, "")
      .trim();
    if (!e.includes("价格与库存")) {
      continue;
    }
    const t = i.closest(r.graySection) || i.closest("#full-screen-card");
    if (t) {
      return t;
    }
  }
  const a = i(document, r.skuTable);
  if (a) {
    return (
      a.closest(r.graySection) ||
      a.closest("#full-screen-card") ||
      a.parentElement
    );
  } else {
    return null;
  }
}
function o(e) {
  const t = e || a();
  const n = i(t, r.skuTable);
  return n || i(document, r.skuTable);
}
function l(e) {
  const t = e || a();
  const n = o(t);
  const s = (e) => i(n, e) || i(t, e);
  const l =
    s(".ecom-g-table-tbody-virtual-holder") ||
    s(".ecom-g-table-tbody-virtual") ||
    i(document, ".ecom-g-table-tbody-virtual-holder") ||
    i(document, ".ecom-g-table-tbody-virtual");
  if (l) {
    return l;
  }
  const c =
    s(".ecom-g-table-body") ||
    (n && n.querySelector(`${r.customVirtualTable} .ecom-g-table-body`)) ||
    (n && n.querySelector(".ecom-g-table .ecom-g-table-body"));
  return c || null;
}
function c(e) {
  const t =
    "tr.ecom-g-table-row:not(.ecom-g-table-row-extra):not(.ecom-g-table-measure-row)";
  const n = o(e) || e;
  if (n && n.querySelectorAll) {
    const e = Array.from(n.querySelectorAll(t)).filter(
      (e) => !e.closest(".ecom-g-table-placeholder"),
    );
    if (e.length) {
      return e;
    }
  }
  const r = l(e);
  if (r && r.querySelectorAll) {
    const e = Array.from(r.querySelectorAll(t));
    if (e.length) {
      return e;
    }
  }
  return Array.from(document.querySelectorAll(t)).filter((e) =>
    e.querySelector(".attr-column-field_price"),
  );
}
function u() {
  const e = [r.skuTable, ".ecom-g-table-wrapper", ".ecom-g-table"];
  for (const t of e) {
    const e = document.querySelector(t);
    if (!e) {
      continue;
    }
    const n = Object.keys(e).find(
      (e) =>
        e.startsWith("__reactFiber") || e.startsWith("__reactInternalInstance"),
    );
    if (n && e[n]) {
      return {
        root: e,
        rootFiber: e[n],
        selector: t,
      };
    }
  }
  return null;
}
function d(e) {
  let t = null;
  let n = -1;
  const r = new Set();
  const i = [e];
  while (i.length) {
    const e = i.shift();
    if (!e || r.has(e)) {
      continue;
    }
    r.add(e);
    const s = e.memoizedProps;
    if (s && Array.isArray(s.dataSource) && s.dataSource.length > 0) {
      let r = s.dataSource.length;
      if (Array.isArray(s.value) && s.value.length === s.dataSource.length) {
        r += 2000;
      }
      if (s.name === "sku") {
        r += 1000000;
      }
      if (s.primaryKey === "skuId") {
        r += 500000;
      }
      if (r > n) {
        t = e;
        n = r;
      }
    }
    if (e.return) {
      i.push(e.return);
    }
    if (e.child) {
      i.push(e.child);
    }
    if (e.sibling) {
      i.push(e.sibling);
    }
  }
  if (t && t.memoizedProps) {
    return {
      fiber: t,
      props: t.memoizedProps,
    };
  } else {
    return null;
  }
}
function p(e) {
  if (typeof e === "number") {
    return Number.isFinite(e);
  }
  if (typeof e !== "string") {
    return false;
  }
  const t = e.trim();
  return !!t && /^-?\d+(\.\d+)?$/.test(t);
}
function h(e, t) {
  if (typeof e === "number") {
    return Number(t);
  } else if (typeof e === "string") {
    return String(t);
  } else {
    return t;
  }
}
function f(e, t) {
  let n = e;
  for (const r of t) {
    if (!n || typeof n !== "object") {
      return;
    }
    n = n[r];
  }
  return n;
}
function m(e, t, n) {
  let r = e;
  for (let s = 0; s < t.length - 1; s++) {
    const e = t[s];
    if (!r || typeof r !== "object") {
      return false;
    }
    r = r[e];
  }
  if (!r || typeof r !== "object") {
    return false;
  }
  const i = t[t.length - 1];
  r[i] = n;
  return true;
}
function g(e, t, n) {
  let r = e;
  for (let i = 0; i < t.length - 1; i++) {
    const e = t[i];
    if (!r || typeof r !== "object") {
      return false;
    }
    if (!r[e] || typeof r[e] !== "object" || !!Array.isArray(r[e])) {
      r[e] = {};
    }
    r = r[e];
  }
  return !!r && typeof r === "object" && ((r[t[t.length - 1]] = n), true);
}
function y(e, t, n = 3) {
  const r = [];
  const i = [
    {
      value: e,
      path: [],
      depth: 0,
      matchedAncestor: false,
    },
  ];
  const s = /(mode|type|status|id)$/i;
  while (i.length) {
    const e = i.pop();
    const a = e.value;
    if (a && typeof a === "object") {
      for (const o of Object.keys(a)) {
        const l = a[o];
        const c = e.path.concat(o);
        const u = String(o);
        const d = t(u) && !s.test(u);
        const h = e.matchedAncestor && !s.test(u);
        if ((d || h) && p(l)) {
          r.push(c);
        } else if (
          l &&
          typeof l === "object" &&
          !Array.isArray(l) &&
          e.depth < n
        ) {
          i.push({
            value: l,
            path: c,
            depth: e.depth + 1,
            matchedAncestor: e.matchedAncestor || d,
          });
        }
      }
    }
  }
  return r;
}
function _(e) {
  const t = new Set();
  const n = [];
  for (const r of e) {
    const e = r.join(".");
    if (!t.has(e)) {
      t.add(e);
      n.push(r);
    }
  }
  return n;
}
function w(e, t) {
  if (!e) {
    return;
  }
  const n = e._valueTracker;
  if (n) {
    n.setValue(t);
  }
  const r = new Event("input", {
    bubbles: true,
    cancelable: true,
  });
  r.simulated = true;
  e.dispatchEvent(r);
  const i = {
    target: e,
    currentTarget: e,
    type: "change",
    bubbles: true,
    cancelable: false,
  };
  for (const a in e) {
    if (a.includes("__reactProps")) {
      const t = e[a];
      if (t && typeof t.onChange === "function") {
        t.onChange(i);
      }
      break;
    }
  }
  const s = new Event("blur", {
    bubbles: true,
    cancelable: false,
  });
  e.dispatchEvent(s);
}
function b(e, t) {
  if (!e) {
    return;
  }
  const n = String(t);
  const r = e.value;
  if (String(r || "").trim() === n.trim()) {
    return;
  }
  try {
    e.focus();
  } catch (s) {}
  const i = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )?.set;
  if (i) {
    i.call(e, n);
  } else {
    e.value = n;
  }
  w(e, r);
}
function v(e, t) {
  const n = c();
  let r = 0;
  let i = 0;
  const s = new Set();
  for (const a of n) {
    const n = a.getAttribute("data-row-key");
    if (n) {
      s.add(String(n));
    }
    const o = a.querySelector(
      ".attr-column-field_price input.ecom-g-input-number-input",
    );
    if (o) {
      b(o, e);
      r++;
    }
    const l = a.querySelector(
      ".attr-column-field_stock_info input.ecom-g-input-number-input",
    );
    if (l) {
      b(l, t);
      i++;
    }
  }
  return {
    patchedPriceInputCount: r,
    patchedStockInputCount: i,
    visibleRowCount: n.length,
    touchedRowKeys: Array.from(s),
  };
}
function k(e, t, n) {
  let r = 0;
  for (const i of e) {
    if (i && typeof i === "object") {
      for (const e of t) {
        const t = f(i, e);
        if (!p(t)) {
          continue;
        }
        const s = h(t, n);
        if (m(i, e, s)) {
          r++;
        }
      }
    }
  }
  return r;
}
function S(e) {
  return !!e && typeof e === "object" && !Array.isArray(e);
}
function x(e) {
  if (!e || typeof e !== "object") {
    return null;
  }
  const t = ["getFieldsValue", "getFieldValueMap", "getValues", "getAllValues"];
  for (const i of t) {
    const t = e[i];
    if (typeof t === "function") {
      try {
        const n = t.call(e, true);
        if (S(n)) {
          return n;
        }
      } catch (n) {
        try {
          const n = t.call(e);
          if (S(n)) {
            return n;
          }
        } catch (r) {}
      }
    }
  }
  return null;
}
function C(e, t, n) {
  const r = {};
  let i = 0;
  for (const s of t) {
    const t = f(e, s);
    if (!p(t)) {
      continue;
    }
    const a = h(t, n);
    if (g(r, s, a)) {
      i++;
    }
  }
  return {
    patch: r,
    touched: i,
  };
}
function E(e, t) {
  if (!S(e) || !S(t)) {
    return e;
  }
  for (const n of Object.keys(t)) {
    const r = t[n];
    const i = e[n];
    if (S(r) && S(i)) {
      E(i, r);
    } else if (S(r)) {
      e[n] = E({}, r);
    } else {
      e[n] = r;
    }
  }
  return e;
}
function I(e, t, n) {
  if (!e || typeof e !== "object") {
    return false;
  }
  if (typeof e.setFieldsValue === "function" && S(t) && Object.keys(t).length) {
    try {
      e.setFieldsValue(t);
      return true;
    } catch (r) {}
  }
  if (typeof e.setFieldValue === "function" && Array.isArray(n) && n.length) {
    let r = false;
    for (const a of n) {
      const n = f(t, a);
      if (typeof n !== "undefined") {
        try {
          e.setFieldValue(a, n);
          r = true;
        } catch (i) {
          try {
            e.setFieldValue(a.join("."), n);
            r = true;
          } catch (s) {}
        }
      }
    }
    if (r) {
      return true;
    }
  }
  if (typeof e.setValues === "function" && S(t) && Object.keys(t).length) {
    try {
      e.setValues(t);
      return true;
    } catch (r) {}
  }
  return false;
}
function T(e, t, n) {
  const r = Array.isArray(e) ? e : [];
  const i = r
    .map((e, t) => ({
      row: e,
      idx: t,
      form: e && e.form,
    }))
    .filter((e) => e.form && typeof e.form === "object");
  if (!i.length) {
    return {
      enabled: false,
      reason: "dataSource 中未找到 row.form 实例",
      touchedRowCount: 0,
      priceFormPaths: [],
      stockFormPaths: [],
    };
  }
  const s = (e) => /price|sale|origin|cost|amount|售价|价格/i.test(e);
  const a = (e) => /stock|inventory|quantity|store|available|库存/i.test(e);
  let o = null;
  let l = [];
  let c = [];
  for (const h of i.slice(0, 8)) {
    const e = x(h.form);
    if (!S(e)) {
      continue;
    }
    const t = _(y(e, s, 5));
    const n = _(y(e, a, 5));
    if (t.length || n.length) {
      o = e;
      l = t;
      c = n;
      break;
    }
  }
  if (!l.length && !c.length) {
    return {
      enabled: false,
      reason: "row.form.getFieldsValue 未识别到价格/库存字段",
      touchedRowCount: 0,
      priceFormPaths: [],
      stockFormPaths: [],
      firstFormKeys: Object.keys(i[0].form || {}),
    };
  }
  let u = 0;
  let d = 0;
  let p = 0;
  for (const h of i) {
    const e = x(h.form) || o || {};
    const r = C(e, l, t);
    const i = C(e, c, n);
    const s = {};
    if (S(r.patch)) {
      E(s, r.patch);
    }
    if (S(i.patch)) {
      E(s, i.patch);
    }
    const a = l.concat(c);
    const f = I(h.form, s, a);
    if (f) {
      u++;
      d += r.touched;
      p += i.touched;
    }
  }
  return {
    enabled: true,
    touchedRowCount: u,
    totalFormRows: i.length,
    touchedPriceFieldCount: d,
    touchedStockFieldCount: p,
    priceFormPaths: l.map((e) => e.join(".")),
    stockFormPaths: c.map((e) => e.join(".")),
  };
}
function A(e) {
  const t = Array.isArray(e) ? e : [];
  const n = t.find((e) => e && e.form);
  if (!n) {
    return null;
  }
  const r = n.form;
  const i = Object.keys(r || {});
  const s = i.filter((e) => typeof r[e] === "function");
  const a = x(r);
  return {
    rowKey: n.key,
    formKeyCount: i.length,
    methodKeys: s,
    valuesSample: a,
  };
}
function P(e) {
  return new Promise((t) => setTimeout(t, e));
}
async function D(e, t, n = 0) {
  const r = l();
  if (!r) {
    return {
      enabled: false,
      reason: "未找到价表滚动容器（virtual-holder / ecom-g-table-body）",
      touchedRowKeys: [],
      loopCount: 0,
    };
  }
  const i = new Set();
  let s = 0;
  let a = 0;
  let o = 0;
  const c = document.querySelector(
    "tr.ecom-g-table-row:not(.ecom-g-table-row-extra)",
  );
  const u = c
    ? Math.max(24, Math.round(c.getBoundingClientRect().height || 0))
    : 48;
  const d = Math.max(16, Math.floor(u * 0.8));
  const p = Math.max(0, r.scrollHeight - r.clientHeight);
  async function h(n) {
    r.scrollTop = Math.max(0, Math.min(p, n));
    r.dispatchEvent(
      new Event("scroll", {
        bubbles: true,
      }),
    );
    await P(30);
    const l = v(e, t);
    s += l.patchedPriceInputCount;
    a += l.patchedStockInputCount;
    l.touchedRowKeys.forEach((e) => i.add(e));
    o++;
  }
  for (let l = 0; l <= p; l += d) {
    await h(l);
  }
  await h(p);
  for (let l = p; l >= 0; l -= d) {
    await h(l);
  }
  await h(0);
  const f = v(e, t);
  s += f.patchedPriceInputCount;
  a += f.patchedStockInputCount;
  f.touchedRowKeys.forEach((e) => i.add(e));
  return {
    enabled: true,
    loopCount: o,
    step: d,
    estimatedRowHeight: u,
    expectedRows: n,
    touchedRowCount: i.size,
    touchedRowKeys: Array.from(i),
    totalPatchedPriceInputs: s,
    totalPatchedStockInputs: a,
  };
}
async function M(e = {}) {
  const {
    priceList: t = [],
    stockList: n = [],
    expectedRows: r = Array.isArray(t) ? t.length : 0,
    writeStock: i = true,
    maxRewinds: s = 1,
    verbose: u = true,
  } = e;
  if (!Array.isArray(t) || t.length === 0) {
    return {
      ok: false,
      reason: "priceList 为空",
      expectedRows: 0,
      touchedRows: 0,
    };
  }
  const d = a();
  const p = l(d);
  if (!p) {
    return {
      ok: false,
      reason: "未找到价表滚动容器",
      expectedRows: r,
      touchedRows: 0,
    };
  }
  let h = new Map();
  let f = 0;
  try {
    const e = o(d) || p;
    const t =
      e &&
      Object.keys(e).find(
        (e) =>
          e.startsWith("__reactFiber") ||
          e.startsWith("__reactInternalInstance"),
      );
    if (t && e[t]) {
      const n = new Set();
      const i = [e[t]];
      let s = null;
      let a = 0;
      while (i.length && a < 15000 && !s) {
        a++;
        const e = i.shift();
        if (!e || n.has(e)) {
          continue;
        }
        n.add(e);
        const t = e.memoizedProps;
        if (
          t &&
          Array.isArray(t.dataSource) &&
          t.dataSource.length === r &&
          t.dataSource[0] &&
          (t.dataSource[0].key != null || t.dataSource[0].id != null)
        ) {
          s = t.dataSource;
          break;
        }
        if (e.return) {
          i.push(e.return);
        }
        if (e.child) {
          i.push(e.child);
        }
        if (e.sibling) {
          i.push(e.sibling);
        }
      }
      if (s) {
        s.forEach((e, t) => {
          if (!e) {
            return;
          }
          const n = e.key ?? e.id;
          if (n != null) {
            h.set(String(n), t);
          }
        });
        f = s.length;
      }
    }
  } catch (N) {}
  const m = h.size === r && r > 0;
  const g = (e) => {
    const t = (e) => {
      if (!e || e.nodeType !== 1) {
        return false;
      }
      const t = window.getComputedStyle(e);
      const n = (t.overflowY || "").toLowerCase();
      const r = n === "auto" || n === "scroll" || n === "overlay";
      return r && e.scrollHeight > e.clientHeight + 2;
    };
    if (t(e)) {
      return e;
    }
    let n = e.parentElement;
    for (let r = 0; r < 8 && n; r++) {
      if (t(n)) {
        return n;
      }
      n = n.parentElement;
    }
    return e;
  };
  const y = g(p);
  const _ = new Map();
  const w = new Set();
  const v = c(d);
  const k =
    v[0] ||
    document.querySelector("tr.ecom-g-table-row:not(.ecom-g-table-row-extra)");
  const S = k
    ? Math.max(24, Math.round(k.getBoundingClientRect().height || 0))
    : 48;
  const x = Math.max(18, Math.floor(S * 0.85));
  let C = 0;
  let E = 0;
  let I = 0;
  const T = () => {
    const e = Math.max(0, (y.scrollHeight || 0) - (y.clientHeight || 0));
    const t = Math.max(0, (p.scrollHeight || 0) - (p.clientHeight || 0));
    const n = Math.max(e, t);
    if (n > I) {
      I = n;
    }
    return n;
  };
  const A = () => {
    const e = y === p ? [p] : [y, p];
    for (const t of e) {
      if (t && typeof t.dispatchEvent === "function") {
        try {
          t.dispatchEvent(
            new WheelEvent("wheel", {
              bubbles: true,
              cancelable: true,
              deltaY: 520,
            }),
          );
        } catch (N) {}
        try {
          t.dispatchEvent(
            new Event("scroll", {
              bubbles: true,
            }),
          );
        } catch (N) {}
      }
    }
  };
  const D = () => {
    let e = 0;
    let r = 0;
    const s = c(d);
    for (const a of s) {
      const s = String(a.getAttribute("data-row-key") || "").trim();
      if (!s) {
        continue;
      }
      let o;
      if (m) {
        const e = h.get(s);
        if (e == null) {
          continue;
        }
        o = e;
      } else {
        o = _.get(s);
        if (o == null) {
          o = _.size;
          _.set(s, o);
        }
      }
      w.add(s);
      if (o >= t.length) {
        continue;
      }
      const l = t[o];
      const c = Array.isArray(n) ? n[o] : undefined;
      const u = a.querySelector(
        ".attr-column-field_price input.ecom-g-input-number-input",
      );
      if (u && l != null) {
        const t = String(l);
        if (String(u.value || "").trim() !== t) {
          b(u, t);
          e++;
        }
      }
      if (i) {
        const e = a.querySelector(
          ".attr-column-field_stock_info input.ecom-g-input-number-input",
        );
        if (e && c != null) {
          const t = String(c);
          if (String(e.value || "").trim() !== t) {
            b(e, t);
            r++;
          }
        }
      }
    }
    return {
      priceWrites: e,
      stockWrites: r,
      visibleRows: s.length,
    };
  };
  const M = async (e) => {
    const t = T();
    const n = Math.max(0, Math.min(t, e));
    y.scrollTop = n;
    if (p !== y) {
      try {
        p.scrollTop = n;
      } catch (N) {}
    }
    y.dispatchEvent(
      new Event("scroll", {
        bubbles: true,
      }),
    );
    if (p !== y) {
      p.dispatchEvent(
        new Event("scroll", {
          bubbles: true,
        }),
      );
    }
    await P(28);
    E++;
    return D();
  };
  const O = async () => {
    let e = 0;
    let t = 0;
    const n = Math.max(260, Math.min(1200, r * 10));
    await M(0);
    if (r > 0 && w.size >= r) {
      return true;
    }
    for (let i = 0; i < n; i++) {
      const n = T();
      const i = Math.min(n, e + x);
      if (i <= e + 0.5) {
        t++;
        A();
        await P(40);
        const r = T();
        if (r > n + 1) {
          t = 0;
          e = Math.min(r, e + x);
        } else if (t >= 3) {
          break;
        }
      } else {
        e = i;
      }
      await M(e);
      if (r > 0 && w.size >= r) {
        return true;
      }
    }
    return r > 0 && w.size >= r;
  };
  let L = await O();
  if (!L) {
    const e = Math.max(16, Math.floor(x * 0.9));
    for (let t = T(); t >= 0; t -= e) {
      await M(t);
      if (r > 0 && w.size >= r) {
        L = true;
        break;
      }
    }
  }
  while (!L && C < s && r > 0 && w.size < r) {
    C++;
    y.scrollTop = 0;
    if (p !== y) {
      try {
        p.scrollTop = 0;
      } catch (N) {}
    }
    y.dispatchEvent(
      new Event("scroll", {
        bubbles: true,
      }),
    );
    if (p !== y) {
      p.dispatchEvent(
        new Event("scroll", {
          bubbles: true,
        }),
      );
    }
    await P(44);
    L = await O();
  }
  await M(p.scrollTop);
  const R = {
    ok: true,
    expectedRows: r,
    touchedRows: w.size,
    boundRows: _.size,
    rewinds: C,
    loops: E,
    maxTop: I,
    scrollElementTag: y && y.tagName ? y.tagName : "",
    usedParentScrollElement: y !== p,
    coverageRate: r > 0 ? Number((w.size / r).toFixed(4)) : 0,
  };
  return R;
}
async function O(e = {}) {
  const { price: t = 1, stock: n = 2, verbose: r = true } = e;
  const i = u();
  if (!i) {
    throw new Error(
      "[DouyinSkuPatch] 未找到 SKU 表根节点，页面可能未加载到 SKU 区域",
    );
  }
  const s = d(i.rootFiber);
  if (!s || !s.props || !Array.isArray(s.props.dataSource)) {
    throw new Error("[DouyinSkuPatch] 未找到包含 dataSource 的 React props");
  }
  const a = s.props;
  const o = a.dataSource;
  const l = Array.isArray(a.value) ? a.value : [];
  const c = o.find((e) => e && typeof e === "object");
  if (typeof window !== "undefined") {
    window.__douyinSkuDataSource = o;
    window.__douyinSkuSampleRow = c || null;
  }
  if (!c) {
    throw new Error("[DouyinSkuPatch] dataSource 为空，无法回填 SKU");
  }
  const p = (e) => /price|sale|origin|cost|amount|售价|价格/i.test(e);
  const h = (e) => /stock|inventory|quantity|store|available|库存/i.test(e);
  const f = _(y(c, p, 2));
  const m = _(y(c, h, 2));
  const g = k(o, f, t);
  const w = k(o, m, n);
  const b = k(l, f, t);
  const S = k(l, m, n);
  let x = v(t, n);
  let C = null;
  let E = null;
  const I = f.length === 0 && m.length === 0;
  if (I) {
    C = T(o, t, n);
  }
  if (!!I && (!C || !C.enabled)) {
    f.length;
    m.length;
  }
  const A = I && (!C || C.touchedRowCount < o.length);
  if (A) {
    E = await D(t, n, o.length);
    x = {
      ...x,
      virtualFallback: true,
      virtualScrollResult: E,
    };
  }
  const P = {
    rootSelector: i.selector,
    rowCount: o.length,
    valueRowCount: l.length,
    pricePaths: f.map((e) => e.join(".")),
    stockPaths: m.map((e) => e.join(".")),
    touched: {
      dataSource: {
        price: g,
        stock: w,
      },
      value: {
        price: b,
        stock: S,
      },
      dom: x,
    },
    formFallbackResult: C,
    appliedValue: {
      price: t,
      stock: n,
    },
    fallback: {
      usedFormFallback: !!I,
      usedVirtualScroll: !!A,
      reason: A
        ? "未识别到 Fiber 字段，且 form 回填未覆盖全量，改用虚拟滚动补齐"
        : I
          ? "未识别到 Fiber 字段，已改用 row.form 直接回填"
          : "",
    },
  };
  return P;
}
if (typeof window !== "undefined") {
  window.DY_SKU_SEL = r;
  window.resolveDouyinSkuPriceSectionRoot = a;
  window.resolveDouyinSkuScrollMarker = l;
  window.resolveDouyinSkuTableRootEl = o;
  window.fillAllDouyinSkuPriceAndStock = O;
  window.fillDouyinSkuByList = M;
  window.inspectDouyinSkuFormKeys = () => {
    const e = window.__douyinSkuDataSource || [];
    const t = A(e);
    return t;
  };
}

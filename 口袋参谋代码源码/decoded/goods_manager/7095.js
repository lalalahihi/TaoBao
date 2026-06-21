require.d(exports, {
  default: function () {
    return f;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticClass: "plugin-wrapper pdd-move-dev-panel",
      class: {
        "is-dragging": e.dragging,
      },
      style: e.wrapperStyle,
    },
    [
      t(
        "div",
        {
          staticClass: "pdd-move-dev-inner",
          class: {
            "is-collapsed": e.collapsed,
          },
          style: {
            zIndex: e.panelZ,
          },
        },
        [
          t(
            "div",
            {
              staticClass: "pdd-move-dev-head",
              attrs: {
                title: "拖动标题栏移动（贴视口）· 单击展开/收起 · 双击复位",
              },
              on: {
                mousedown: function (t) {
                  t.preventDefault();
                  return e.onHeadMouseDown.apply(null, arguments);
                },
                dblclick: function (t) {
                  t.preventDefault();
                  return e.resetPanelPosition.apply(null, arguments);
                },
              },
            },
            [
              t(
                "span",
                {
                  staticClass: "pdd-move-dev-title",
                },
                [e._v("拼多多调试")],
              ),
              t(
                "span",
                {
                  staticClass: "pdd-move-dev-z",
                },
                [e._v("z=" + e._s(e.panelZ))],
              ),
              t("i", {
                class: e.collapsed ? "el-icon-arrow-down" : "el-icon-arrow-up",
              }),
            ],
          ),
          t(
            "div",
            {
              directives: [
                {
                  name: "show",
                  rawName: "v-show",
                  value: !e.collapsed,
                  expression: "!collapsed",
                },
              ],
              staticClass: "pdd-move-dev-body",
              on: {
                click: function (e) {
                  e.stopPropagation();
                },
              },
            },
            [
              e._m(0),
              t("el-input", {
                staticClass: "pdd-move-dev-json",
                attrs: {
                  type: "textarea",
                  rows: 4,
                  placeholder:
                    "粘贴 JSON；可减少重复：先侧栏搬家生成一次，再点「拉取 goodsDetail」",
                  size: "mini",
                },
                model: {
                  value: e.jsonText,
                  callback: function (t) {
                    e.jsonText = t;
                  },
                  expression: "jsonText",
                },
              }),
              t(
                "div",
                {
                  staticClass: "pdd-move-dev-row",
                },
                [
                  t(
                    "el-radio-group",
                    {
                      staticClass: "pdd-dev-radio",
                      attrs: {
                        size: "mini",
                      },
                      model: {
                        value: e.dataMode,
                        callback: function (t) {
                          e.dataMode = t;
                        },
                        expression: "dataMode",
                      },
                    },
                    [
                      t(
                        "el-radio-button",
                        {
                          attrs: {
                            label: "auto",
                          },
                        },
                        [e._v("自动")],
                      ),
                      t(
                        "el-radio-button",
                        {
                          attrs: {
                            label: "caiji",
                          },
                        },
                        [e._v("采集预处理")],
                      ),
                      t(
                        "el-radio-button",
                        {
                          attrs: {
                            label: "detail",
                          },
                        },
                        [e._v("detail")],
                      ),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              t(
                "div",
                {
                  staticClass: "pdd-move-dev-actions pdd-dev-btn-row",
                },
                [
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        type: "info",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: e.validateOnly,
                      },
                    },
                    [e._v("校验")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        type: "info",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: e.logDetailData,
                      },
                    },
                    [e._v("detail")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: e.saveDraft,
                      },
                    },
                    [e._v("存")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        size: "mini",
                      },
                      on: {
                        click: e.loadFromLocalGoodsDetail,
                      },
                    },
                    [e._v("拉取")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        size: "mini",
                      },
                      on: {
                        click: e.toggleZ,
                      },
                    },
                    [e._v(" " + e._s(e.useUltraZ ? "z:顶" : "z:高") + " ")],
                  ),
                ],
                1,
              ),
              t(
                "div",
                {
                  staticClass: "pdd-move-dev-step-title",
                },
                [e._v("主流程（分步）")],
              ),
              t(
                "div",
                {
                  staticClass: "pdd-move-dev-steps pdd-dev-btn-row",
                },
                [
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                        title: "等同 startFill 内首段等待 + 关引导弹窗",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("waitPageReady");
                        },
                      },
                    },
                    [e._v(" 0等页 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                        title: "须配置 video_url + video_radio",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("uploadMainVideoIfAny");
                        },
                      },
                    },
                    [e._v(" 0视频 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        type: "primary",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("uploadImages");
                        },
                      },
                    },
                    [e._v("1传图")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillTitleAttr");
                        },
                      },
                    },
                    [e._v("2标题属性")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillShipment");
                        },
                      },
                    },
                    [e._v("3发货")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                        title:
                          "按 num1×价+num2 写回 sku_price 并保存到 localStorage/IndexedDB；根字段缺省会从 movingConfig 补。请看控制台「重写价格条数」",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("applyPrice");
                        },
                      },
                    },
                    [e._v(" 4价规则 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("applySkuFilter");
                        },
                      },
                    },
                    [e._v("5SKU滤")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        type: "warning",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("applyPriceAndSkuFilter");
                        },
                      },
                    },
                    [e._v(" 4+5合并 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp pdd-dev-stp--accent",
                      attrs: {
                        type: "success",
                        plain: "",
                        loading: e.busy,
                        title:
                          "仅填规格矩阵（价表由后续请求劫持 fillSkuPriceData）",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillSku");
                        },
                      },
                    },
                    [e._v(" 6填规格 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                        title:
                          "写入 localStorage + IndexedDB，供劫持读 goodsDetail",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("persistStorage");
                        },
                      },
                    },
                    [e._v(" 写存储 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp pdd-dev-stp--accent",
                      attrs: {
                        type: "info",
                        plain: "",
                        loading: e.busy,
                        title:
                          "用当前 JSON 解析为 goodsDetail，与 kdds_pdd_requestBody 合并后仅内存执行 fillSkuPriceData，并写回 kdds_pdd_requestBody；不真实发网",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("testFillSkuPrice");
                        },
                      },
                    },
                    [e._v(" 测填价格 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "pdd-dev-stp",
                      attrs: {
                        type: "danger",
                        plain: "",
                        loading: e.busy,
                        title: "整段 startFill（含等页、传图、标题…填规格）",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("startFillFull");
                        },
                      },
                    },
                    [e._v(" 全流程 ")],
                  ),
                ],
                1,
              ),
              e.lastOk
                ? t("el-alert", {
                    staticClass: "pdd-move-dev-alert",
                    attrs: {
                      title: e.lastOk,
                      type: "success",
                      "show-icon": "",
                      closable: false,
                    },
                  })
                : e._e(),
              e.lastError
                ? t("el-alert", {
                    staticClass: "pdd-move-dev-alert",
                    attrs: {
                      title: e.lastError,
                      type: "error",
                      "show-icon": "",
                      closable: false,
                    },
                  })
                : e._e(),
            ],
            1,
          ),
        ],
      ),
    ],
  );
}
var i = [
  function () {
    var e = this;
    var t = e._self._c;
    return t(
      "p",
      {
        staticClass: "pdd-move-dev-hint",
      },
      [
        e._v(" 视口右侧悬浮 · "),
        t("code", [e._v("mms.pinduoduo.com/goods/goods_add")]),
        e._v(" · JSON 支持"),
        t("strong", [e._v("采集原对象")]),
        e._v("或"),
        t("strong", [e._v("已转换 detailData")]),
        e._v("（含 "),
        t("code", [e._v("sku_key / sku_price / movingConfig")]),
        e._v("）。"),
        t("strong", [e._v("测填价格")]),
        e._v("需先有 "),
        t("code", [e._v("localStorage.kdds_pdd_requestBody")]),
        e._v("（页面触发保存/提交或 transform 写入后）。生产包不加载本面板。 "),
      ],
    );
  },
];
var s = require("./8087.js");
const a = 2147483006;
const o = 2147483646;
const l = s.A.LOCALSTORAGE_KEYS.DEV_PANEL_JSON;
const c = "kdds_pdd_move_dev_panel_pos";
var u = {
  name: "PddMoveDevPanel",
  data() {
    return {
      jsonText: "",
      dataMode: "auto",
      busy: false,
      collapsed: true,
      lastOk: "",
      lastError: "",
      useUltraZ: true,
      panelZ: o,
      freePos: null,
      dragging: false,
    };
  },
  computed: {
    wrapperStyle() {
      if (this.freePos) {
        return {
          right: "auto",
          left: `${this.freePos.left}px`,
          top: `${this.freePos.top}px`,
          transform: "none",
        };
      } else {
        return {};
      }
    },
  },
  created() {
    this._boundMove = (e) => this.onDragMove(e);
    this._boundUp = (e) => this.onDragEnd(e);
  },
  mounted() {
    try {
      const e = localStorage.getItem(l);
      if (e) {
        this.jsonText = e;
      }
    } catch (e) {}
    try {
      const e = localStorage.getItem(c);
      if (e) {
        const t = JSON.parse(e);
        if (typeof t.left === "number" && typeof t.top === "number") {
          this.freePos = {
            left: t.left,
            top: t.top,
          };
        }
      }
    } catch (e) {}
  },
  beforeDestroy() {
    this.teardownDragListeners();
  },
  methods: {
    teardownDragListeners() {
      if (this.dragging) {
        this.dragging = false;
        document.removeEventListener("mousemove", this._boundMove, true);
        document.removeEventListener("mouseup", this._boundUp, true);
      }
    },
    resetPanelPosition() {
      this.freePos = null;
      try {
        localStorage.removeItem(c);
      } catch (e) {}
    },
    onHeadMouseDown(e) {
      if (e.button !== 0) {
        return;
      }
      const t = this.$el;
      if (!t) {
        return;
      }
      const n = t.getBoundingClientRect();
      this._dragOffset = {
        x: e.clientX - n.left,
        y: e.clientY - n.top,
      };
      this._dragStart = {
        x: e.clientX,
        y: e.clientY,
      };
      this._dragMoved = false;
      this.dragging = true;
      document.addEventListener("mousemove", this._boundMove, true);
      document.addEventListener("mouseup", this._boundUp, true);
    },
    onDragMove(e) {
      if (!this.dragging) {
        return;
      }
      const t = e.clientX - this._dragStart.x;
      const n = e.clientY - this._dragStart.y;
      if (t * t + n * n > 16) {
        this._dragMoved = true;
      }
      let r = e.clientX - this._dragOffset.x;
      let i = e.clientY - this._dragOffset.y;
      const s = window.innerWidth;
      const a = window.innerHeight;
      const o = this.$el.getBoundingClientRect();
      const l = o.width || 300;
      const c = o.height || 120;
      const u = 8;
      const d = 56;
      r = Math.max(u + d - l, Math.min(r, s - u - d));
      i = Math.max(u, Math.min(i, a - u - Math.max(d, c)));
      this.freePos = {
        left: r,
        top: i,
      };
    },
    onDragEnd() {
      if (this.dragging) {
        this.dragging = false;
        document.removeEventListener("mousemove", this._boundMove, true);
        document.removeEventListener("mouseup", this._boundUp, true);
        if (this._dragMoved) {
          if (this.freePos) {
            try {
              localStorage.setItem(c, JSON.stringify(this.freePos));
            } catch (e) {}
          }
        } else {
          this.collapsed = !this.collapsed;
        }
      }
    },
    toggleZ() {
      this.useUltraZ = !this.useUltraZ;
      this.panelZ = this.useUltraZ ? o : a;
    },
    parseJson() {
      return JSON.parse(this.jsonText || "{}");
    },
    validateOnly() {
      this.lastError = "";
      this.lastOk = "";
      try {
        this.parseJson();
        this.lastOk = "JSON 语法正确";
      } catch (e) {
        this.lastError = e.message || String(e);
      }
    },
    saveDraft() {
      try {
        localStorage.setItem(l, this.jsonText || "");
        this.lastOk = "已保存到 localStorage（面板草稿键）";
        this.lastError = "";
      } catch (e) {
        this.lastError = e.message || String(e);
      }
    },
    loadFromLocalGoodsDetail() {
      this.lastError = "";
      this.lastOk = "";
      try {
        const e = localStorage.getItem("goodsDetail");
        if (e) {
          this.jsonText = e;
          this.lastOk =
            "已从 localStorage.goodsDetail 填入（可再点「存」备份到面板草稿键）";
        } else {
          this.lastError = "localStorage 无 goodsDetail";
        }
      } catch (e) {
        this.lastError = e.message || String(e);
      }
    },
    async logDetailData() {
      this.busy = true;
      this.lastError = "";
      this.lastOk = "";
      try {
        if (typeof s.A.getDevInstance !== "function") {
          throw new Error("生产构建未注入拼多多 dev API，请使用开发包");
        }
        const e = this.parseJson();
        const t = s.A.getDevInstance();
        const { detailData: n, config: r } = await t.devResolveDetailData(
          e,
          this.dataMode,
        );
        this.lastOk = "已输出 detailData / config 到 console";
      } catch (e) {
        this.lastError = e.message || String(e);
      } finally {
        this.busy = false;
      }
    },
    async runStep(e) {
      this.busy = true;
      this.lastError = "";
      this.lastOk = "";
      try {
        if (typeof s.A.getDevInstance !== "function") {
          throw new Error("生产构建未注入拼多多 dev API，请使用开发包");
        }
        const t = this.parseJson();
        const n = s.A.getDevInstance();
        const { detailData: r, config: i } = await n.devResolveDetailData(
          t,
          this.dataMode,
        );
        await n.devRunFillStep(e, r, i);
        localStorage.setItem(l, this.jsonText || "");
        this.lastOk = `${e} 完成 ${new Date().toLocaleTimeString()}`;
      } catch (t) {
        this.lastError = `${e}: ${t.message || t}`;
      } finally {
        this.busy = false;
      }
    },
  },
};
var d = u;
var p = require("./845.js");
var h = (0, p.A)(d, r, i, false, null, "f3f2f042", null);
var f = h.exports;

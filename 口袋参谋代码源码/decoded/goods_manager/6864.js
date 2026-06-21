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
      staticClass: "plugin-wrapper tmall-move-dev-panel",
      class: {
        "is-dragging": e.dragging,
      },
      style: e.wrapperStyle,
    },
    [
      t(
        "div",
        {
          staticClass: "tmall-move-dev-inner",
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
              staticClass: "tmall-move-dev-head",
              attrs: {
                title:
                  "拖动标题栏移动（贴视口，不随页面滚）· 单击展开/收起 · 双击恢复右侧居中",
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
                  staticClass: "tmall-move-dev-title",
                },
                [e._v("天猫调试")],
              ),
              t(
                "span",
                {
                  staticClass: "tmall-move-dev-z",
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
              staticClass: "tmall-move-dev-body",
              on: {
                click: function (e) {
                  e.stopPropagation();
                },
              },
            },
            [
              e._m(0),
              t("el-input", {
                staticClass: "tmall-move-dev-json",
                attrs: {
                  type: "textarea",
                  rows: 4,
                  placeholder:
                    "JSON（sku_info / sku_img / price_detail.skuId …）",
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
                  staticClass: "tmall-move-dev-row",
                },
                [
                  t(
                    "el-radio-group",
                    {
                      staticClass: "tmall-dev-radio",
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
                  staticClass: "tmall-move-dev-actions tmall-dev-btn-row",
                },
                [
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "info",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: e.validateOnly,
                      },
                    },
                    [e._v(" 校验 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "info",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: e.logDetailData,
                      },
                    },
                    [e._v(" detail ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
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
                      staticClass: "tmall-dev-stp",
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
                  staticClass: "tmall-move-dev-step-title",
                },
                [e._v("主流程")],
              ),
              t(
                "div",
                {
                  staticClass: "tmall-move-dev-steps tmall-dev-btn-row",
                },
                [
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("handleImgUrl");
                        },
                      },
                    },
                    [e._v("1URL")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("uploadAllImages");
                        },
                      },
                    },
                    [e._v("2传图")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "primary",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillBasicInformation");
                        },
                      },
                    },
                    [e._v(" 3基础 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillFoodSecurity");
                        },
                      },
                    },
                    [e._v("4食安")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillDescription");
                        },
                      },
                    },
                    [e._v("5详描")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "primary",
                        plain: "",
                        loading: e.busy,
                        title:
                          "fillSalesInformation({ skipSetPrices: true })：仍会跑 preprocessSpec、_fillSkuData，且标准表单等分支末尾会 _fillPriceAndInventory（表内 _fillPrices，数据来自 JSON 的 price_detail）。仅跳过最后的 setPrices（一口价/件折/上架时间等）。完整搬家请再点 7价库 或全流程。",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillSalesSpecification");
                        },
                      },
                    },
                    [e._v(" 6规格 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillSalesInformation");
                        },
                      },
                    },
                    [e._v("7价库")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp tmall-dev-stp--accent",
                      attrs: {
                        type: "primary",
                        plain: "",
                        loading: e.busy,
                        title:
                          "仅价库：先 _fillSkuData；优先 Fiber 批量写 dataSource（hkset），失败再降级 V2 DOM。然后 setPrices。须已选好规格且 JSON 含 skuList",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillPriceAndInventoryOnly");
                        },
                      },
                    },
                    [e._v(" 测填价库 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "success",
                        plain: "",
                        loading: e.busy,
                        title:
                          "仅：对齐 _fillSkuData 后拼接价库中文指令写入「SKU助手·请输入指令」，不跑表格填价",
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("testSkuAssistantInput");
                        },
                      },
                    },
                    [e._v(" 测AI指令 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "warning",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("startFill");
                        },
                      },
                    },
                    [e._v("全流程")],
                  ),
                ],
                1,
              ),
              t(
                "div",
                {
                  staticClass: "tmall-move-dev-step-title",
                },
                [e._v("SKU 搜索主图（单独开发）")],
              ),
              e._m(1),
              t(
                "div",
                {
                  staticClass: "tmall-move-dev-steps tmall-dev-btn-row",
                },
                [
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp tmall-dev-stp--accent",
                      attrs: {
                        type: "warning",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("uploadSkuSearchImagesOnly");
                        },
                      },
                    },
                    [e._v(" ①传搜索主图 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "info",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("openSkuSearchBatchDialog");
                        },
                      },
                    },
                    [e._v(" ②开批量窗 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp tmall-dev-stp--accent",
                      attrs: {
                        type: "success",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillSkuSearchImagesBatch");
                        },
                      },
                    },
                    [e._v(" ③搜索主图回填 ")],
                  ),
                ],
                1,
              ),
              t(
                "div",
                {
                  staticClass: "tmall-move-dev-step-title",
                },
                [e._v("SKU 规格图")],
              ),
              t(
                "div",
                {
                  staticClass: "tmall-move-dev-steps tmall-dev-btn-row",
                },
                [
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        type: "success",
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillSkuImagesInSkuTable");
                        },
                      },
                    },
                    [e._v(" 规格主图·表内 ")],
                  ),
                  t(
                    "el-button",
                    {
                      staticClass: "tmall-dev-stp",
                      attrs: {
                        plain: "",
                        loading: e.busy,
                      },
                      on: {
                        click: function (t) {
                          return e.runStep("fillSkuPicturesAfterPrice");
                        },
                      },
                    },
                    [e._v(" 规格图+搜索链 ")],
                  ),
                ],
                1,
              ),
              e.lastOk
                ? t("el-alert", {
                    staticClass: "tmall-move-dev-alert",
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
                    staticClass: "tmall-move-dev-alert",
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
        staticClass: "tmall-move-dev-hint",
      },
      [
        e._v(
          " 视口右侧悬浮（不随滚动）· 拖标题栏可移动 · 双击标题栏复位 · publish / ",
        ),
        t("code", [e._v("/tmall/publish")]),
        e._v(" · JSON 须含 "),
        t("strong", [e._v("sku_info[skuId].skuSearchImg.searchImg")]),
        e._v(" 等。默认"),
        t("strong", [e._v("收起")]),
        e._v("。 "),
      ],
    );
  },
  function () {
    var e = this;
    var t = e._self._c;
    return t(
      "p",
      {
        staticClass: "tmall-move-dev-subhint",
      },
      [
        e._v(" 顺序建议："),
        t("strong", [e._v("仅传搜索主图素材")]),
        e._v(" → "),
        t("strong", [e._v("只开批量窗")]),
        e._v("（看 DOM）→ "),
        t("strong", [e._v("批量回填")]),
        e._v("；表内规格图另点「规格主图·表内」。 "),
      ],
    );
  },
];
var s = require("./6456.js");
const a = 2147483006;
const o = 2147483646;
const l = s.A.LOCALSTORAGE_KEYS.DEV_PANEL_JSON;
const c = "kdds_tmall_move_dev_panel_pos";
var u = {
  name: "TmallMoveDevPanel",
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
      const l = o.width || 292;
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
        this.lastOk = "已保存到 localStorage";
        this.lastError = "";
      } catch (e) {
        this.lastError = e.message || String(e);
      }
    },
    async logDetailData() {
      this.busy = true;
      this.lastError = "";
      this.lastOk = "";
      try {
        const e = this.parseJson();
        const t = s.A.getDevInstance();
        await t.devResolveDetailData(e, this.dataMode);
        this.lastOk = "已输出 detail 到 console";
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
        const t = this.parseJson();
        const n = s.A.getDevInstance();
        const r = await n.devResolveDetailData(t, this.dataMode);
        await n.devRunFillStep(e, r);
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
var h = (0, p.A)(d, r, i, false, null, "71736ae4", null);
var f = h.exports;

require.d(exports, {
  A: function () {
    return g;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        visible: t.dialogVisible,
        fullscreen: t.isFullscreen,
        title: "问大家分析-" + t.keyword,
        width: "90%",
        top: "30px",
        draggable: true,
        "show-fullscreen": true,
        "show-clear-cache": true,
        "show-footer": false,
        "max-height": "calc(100vh - 200px)",
      },
      on: {
        "update:visible": function (e) {
          t.dialogVisible = e;
        },
        "update:fullscreen": function (e) {
          t.isFullscreen = e;
        },
      },
    },
    [
      e(
        "div",
        {
          staticClass: "mode-switch-bar",
        },
        [
          e(
            "el-radio-group",
            {
              attrs: {
                size: "small",
              },
              on: {
                change: t.handleModeChange,
              },
              model: {
                value: t.loadMode,
                callback: function (e) {
                  t.loadMode = e;
                },
                expression: "loadMode",
              },
            },
            [
              e(
                "el-radio-button",
                {
                  attrs: {
                    label: "simple",
                  },
                },
                [
                  e("i", {
                    staticClass: "el-icon-lightning",
                  }),
                  t._v(" 精简模式 "),
                  e(
                    "el-tooltip",
                    {
                      attrs: {
                        content: "只显示问题列表，不加载答案详情，速度更快",
                        placement: "bottom",
                      },
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-question",
                        staticStyle: {
                          "margin-left": "4px",
                        },
                      }),
                    ],
                  ),
                ],
                1,
              ),
              e(
                "el-radio-button",
                {
                  attrs: {
                    label: "full",
                  },
                },
                [
                  e("i", {
                    staticClass: "el-icon-document",
                  }),
                  t._v(" 完整模式 "),
                  e(
                    "el-tooltip",
                    {
                      attrs: {
                        content: "加载完整的问答详情，包含所有答案",
                        placement: "bottom",
                      },
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-question",
                        staticStyle: {
                          "margin-left": "4px",
                        },
                      }),
                    ],
                  ),
                ],
                1,
              ),
            ],
            1,
          ),
        ],
        1,
      ),
      e(
        "el-radio-group",
        {
          staticStyle: {
            "margin-top": "12px",
          },
          attrs: {
            size: "small",
          },
          model: {
            value: t.radioWdjfx,
            callback: function (e) {
              t.radioWdjfx = e;
            },
            expression: "radioWdjfx",
          },
        },
        [
          e("el-radio-button", {
            attrs: {
              label: "全部",
            },
            nativeOn: {
              click: function (e) {
                return t.wdjfxSaiXuan("");
              },
            },
          }),
          t._l(t.wdjfxTypeList, function (s, i) {
            return e("el-radio-button", {
              key: i,
              attrs: {
                label: s.keyword,
                value: s.count,
              },
              nativeOn: {
                click: function (e) {
                  return t.wdjfxSaiXuan(s.keyword);
                },
              },
            });
          }),
        ],
        2,
      ),
      e(
        "div",
        {
          staticClass: "operation-bar",
        },
        [
          e(
            "div",
            {
              staticClass: "operation-left",
            },
            [
              e(
                "el-button",
                {
                  attrs: {
                    size: "small",
                    type: "primary",
                    icon: "el-icon-refresh",
                    disabled: t.loading || t.loadingDetail,
                  },
                  on: {
                    click: t.refreshData,
                  },
                },
                [
                  t._v(
                    " " +
                      t._s(
                        t.loading || t.loadingDetail ? "加载中..." : "刷新数据",
                      ) +
                      " ",
                  ),
                ],
              ),
              e("el-input", {
                staticStyle: {
                  width: "280px",
                },
                attrs: {
                  placeholder: "搜索关键词",
                  size: "small",
                  clearable: "",
                  "prefix-icon": "el-icon-search",
                },
                on: {
                  input: t.wdjfxSaiXuan,
                },
                model: {
                  value: t.wdjfxInput,
                  callback: function (e) {
                    t.wdjfxInput = e;
                  },
                  expression: "wdjfxInput",
                },
              }),
            ],
            1,
          ),
          e(
            "div",
            {
              staticClass: "operation-right",
            },
            [
              e(
                "el-button",
                {
                  attrs: {
                    size: "small",
                    icon: "el-icon-document-copy",
                  },
                  on: {
                    click: function (e) {
                      return t.copyLMFBText();
                    },
                  },
                },
                [t._v("复制")],
              ),
              e(
                "el-button",
                {
                  attrs: {
                    size: "small",
                    type: "success",
                    icon: "el-icon-download",
                  },
                  on: {
                    click: function (e) {
                      return t.getTableWdjfx();
                    },
                  },
                },
                [t._v("导出")],
              ),
            ],
            1,
          ),
        ],
      ),
      t.loadingDetail
        ? e(
            "div",
            {
              staticClass: "loading-progress-box",
            },
            [
              e(
                "div",
                {
                  staticClass: "progress-header",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "progress-info",
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-loading",
                      }),
                      e("span", [t._v("正在加载完整答案详情...")]),
                    ],
                  ),
                  e(
                    "span",
                    {
                      staticClass: "progress-count",
                    },
                    [
                      t._v(
                        t._s(t.loadingProgress.current) +
                          " / " +
                          t._s(t.loadingProgress.total),
                      ),
                    ],
                  ),
                ],
              ),
              e("el-progress", {
                attrs: {
                  percentage: Math.floor(
                    (t.loadingProgress.current / t.loadingProgress.total) * 100,
                  ),
                  "show-text": false,
                  "stroke-width": 8,
                },
              }),
              e(
                "div",
                {
                  staticClass: "progress-tip",
                },
                [
                  e("i", {
                    staticClass: "el-icon-info",
                  }),
                  t._v(" 为避免封控，每次请求间隔1-2秒，请耐心等待 "),
                ],
              ),
            ],
            1,
          )
        : t._e(),
      e(
        "el-table",
        {
          directives: [
            {
              name: "loading",
              rawName: "v-loading",
              value: t.loading,
              expression: "loading",
            },
          ],
          ref: "multipleTable",
          staticStyle: {
            width: "100%",
          },
          attrs: {
            data: t.displayList,
            size: "mini",
            height: "calc(100vh - 350px)",
            "element-loading-text": "正在努力加载...",
            "element-loading-spinner": "el-icon-loading",
            "element-loading-background": "rgba(0, 0, 0, 0.3)",
            "span-method": t.objectSpanMethod,
            border: "",
          },
        },
        [
          e("el-table-column", {
            attrs: {
              prop: "userNick",
              label: "提问人",
              width: "120",
              align: "center",
            },
          }),
          e("el-table-column", {
            attrs: {
              prop: "gmtCreate",
              label: "提问时间",
              width: "160",
              align: "center",
            },
          }),
          e("el-table-column", {
            attrs: {
              prop: "title",
              label: "问题内容",
              "min-width": "200",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    e(
                      "div",
                      {
                        staticStyle: {
                          padding: "8px 0",
                        },
                      },
                      [
                        s.row.loading
                          ? e(
                              "el-tag",
                              {
                                staticStyle: {
                                  "margin-right": "8px",
                                },
                                attrs: {
                                  type: "warning",
                                  size: "mini",
                                },
                              },
                              [
                                e("i", {
                                  staticClass: "el-icon-loading",
                                }),
                                t._v(" 加载中 "),
                              ],
                            )
                          : t._e(),
                        t._v(" " + t._s(s.row.title) + " "),
                      ],
                      1,
                    ),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              label: "回答内容",
              "min-width": "250",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    s.row.loading
                      ? e(
                          "div",
                          {
                            staticStyle: {
                              color: "#999",
                              "font-style": "italic",
                            },
                          },
                          [
                            e("i", {
                              staticClass: "el-icon-loading",
                            }),
                            t._v(" 正在加载答案详情... "),
                          ],
                        )
                      : e(
                          "div",
                          {
                            staticStyle: {
                              padding: "8px 0",
                            },
                          },
                          [
                            e(
                              "div",
                              {
                                staticStyle: {
                                  "margin-bottom": "4px",
                                  color: "#666",
                                  "font-size": "12px",
                                },
                              },
                              [
                                e(
                                  "span",
                                  {
                                    staticStyle: {
                                      "font-weight": "bold",
                                      color: "#1890ff",
                                    },
                                  },
                                  [t._v(t._s(s.row.daanUserNick))],
                                ),
                                e(
                                  "span",
                                  {
                                    staticStyle: {
                                      "margin-left": "8px",
                                    },
                                  },
                                  [t._v(t._s(s.row.daanGmtCreate))],
                                ),
                              ],
                            ),
                            e(
                              "div",
                              {
                                staticStyle: {
                                  color: "#333",
                                },
                              },
                              [t._v(t._s(s.row.daanTitle))],
                            ),
                          ],
                        ),
                  ];
                },
              },
            ]),
          }),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "pagination-bar",
        },
        [
          e(
            "div",
            {
              staticClass: "pagination-info",
            },
            [
              e(
                "span",
                {
                  staticClass: "info-text",
                },
                [
                  t._v(" 已加载 "),
                  e(
                    "span",
                    {
                      staticClass: "info-number",
                    },
                    [t._v(t._s(t.wdjfxList.length))],
                  ),
                  t._v(" / "),
                  e(
                    "span",
                    {
                      staticClass: "info-number",
                    },
                    [t._v(t._s(t.wdjfxTotal))],
                  ),
                  t._v(" 条数据 "),
                ],
              ),
              t.wdjfxTotal > t.wdjfxList.length
                ? e(
                    "span",
                    {
                      staticClass: "info-total",
                    },
                    [
                      t._v(" （当前显示 "),
                      e(
                        "span",
                        {
                          staticClass: "info-number",
                        },
                        [t._v(t._s(t.displayList.length))],
                      ),
                      t._v(" 条） "),
                    ],
                  )
                : t._e(),
            ],
          ),
          e(
            "div",
            {
              staticClass: "pagination-controls",
            },
            [
              t.hasMore
                ? e(
                    "div",
                    {
                      staticClass: "auto-load-controls",
                    },
                    [
                      e(
                        "el-button",
                        {
                          attrs: {
                            size: "small",
                            loading: t.loading || t.loadingDetail,
                            disabled: t.autoLoading,
                          },
                          on: {
                            click: t.loadMore,
                          },
                        },
                        [t._v(" 加载下一页 ")],
                      ),
                      e(
                        "el-button",
                        {
                          attrs: {
                            size: "small",
                            type: t.autoLoading ? "danger" : "primary",
                            icon: t.autoLoading
                              ? "el-icon-video-pause"
                              : "el-icon-video-play",
                          },
                          on: {
                            click: t.toggleAutoLoad,
                          },
                        },
                        [
                          t._v(
                            " " +
                              t._s(
                                t.autoLoading ? "停止自动加载" : "自动加载",
                              ) +
                              " ",
                          ),
                        ],
                      ),
                      t.hasMore
                        ? e(
                            "el-dropdown",
                            {
                              attrs: {
                                trigger: "click",
                              },
                              on: {
                                command: t.handleSpeedChange,
                              },
                            },
                            [
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "small",
                                    disabled: t.autoLoading,
                                  },
                                },
                                [
                                  t._v(" 加载速度: " + t._s(t.speedText) + " "),
                                  e("i", {
                                    staticClass:
                                      "el-icon-arrow-down el-icon--right",
                                  }),
                                ],
                              ),
                              e(
                                "el-dropdown-menu",
                                {
                                  attrs: {
                                    slot: "dropdown",
                                  },
                                  slot: "dropdown",
                                },
                                [
                                  e(
                                    "el-dropdown-item",
                                    {
                                      attrs: {
                                        command: "fast",
                                      },
                                    },
                                    [t._v("稍快 (2秒)")],
                                  ),
                                  e(
                                    "el-dropdown-item",
                                    {
                                      attrs: {
                                        command: "normal",
                                      },
                                    },
                                    [t._v("正常 (3秒)")],
                                  ),
                                  e(
                                    "el-dropdown-item",
                                    {
                                      attrs: {
                                        command: "slow",
                                      },
                                    },
                                    [t._v("稍慢 (5秒)")],
                                  ),
                                ],
                                1,
                              ),
                            ],
                            1,
                          )
                        : t._e(),
                    ],
                    1,
                  )
                : t._e(),
              e("el-pagination", {
                attrs: {
                  background: "",
                  layout: "prev, pager, next, sizes",
                  total: t.wdjfxList.length,
                  "current-page": t.currentPage,
                  "page-size": t.pageSize,
                  "page-sizes": [10, 20, 50, 100],
                },
                on: {
                  "size-change": t.handleSizeChange,
                  "current-change": t.handleCurrentChange,
                },
              }),
            ],
            1,
          ),
        ],
      ),
    ],
    1,
  );
}
var a = [];
require("./4114.js");
var o = require("./2224.js");
var n = require("./169.js");
var r = require("./898.js");
var l = require("./5784.js");
var c = require("./4887.js");
var d = {
  name: "Wdajiafenxi",
  components: {
    KdDialog: c.A,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    itemId: {
      type: String,
      required: true,
    },
    keyword: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      wdjfxTypeList: [],
      wdjfxList: [],
      wdjfxListRaw: [],
      wdjfxTotal: 0,
      wdjfxListLength: 0,
      wdjfxNumber: 0,
      wdjfxPage: 1,
      wdjfxSize: 10,
      loading: false,
      wdjfxObj: {
        blockUrl: "",
        dialogVisible: false,
        list: [],
        index: 0,
      },
      radioWdjfx: "全部",
      wdjfxInput: "",
      currentPage: 1,
      pageSize: 20,
      loadMode: "simple",
      loadingDetail: false,
      loadingProgress: {
        current: 0,
        total: 0,
      },
      hasMore: false,
      autoLoading: false,
      autoLoadSpeed: "normal",
      autoLoadTimer: null,
      isFullscreen: false,
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(t) {
        this.$emit("update:visible", t);
      },
    },
    displayList() {
      const t = (this.currentPage - 1) * this.pageSize;
      const e = t + this.pageSize;
      return this.wdjfxList.slice(t, e);
    },
    speedText() {
      const t = {
        fast: "稍快",
        normal: "正常",
        slow: "稍慢",
      };
      return t[this.autoLoadSpeed] || "正常";
    },
  },
  watch: {
    visible(t) {
      if (t) {
        if (this.wdjfxList.length === 0) {
          this.resetData();
          this.wdjfxClick();
        }
      } else if (this.autoLoading) {
        this.autoLoading = false;
        if (this.autoLoadTimer) {
          clearTimeout(this.autoLoadTimer);
          this.autoLoadTimer = null;
        }
      }
    },
  },
  beforeDestroy() {
    if (this.autoLoadTimer) {
      clearTimeout(this.autoLoadTimer);
      this.autoLoadTimer = null;
    }
  },
  methods: {
    resetData() {
      this.wdjfxTypeList = [];
      this.wdjfxList = [];
      this.wdjfxListRaw = [];
      this.wdjfxTotal = 0;
      this.wdjfxListLength = 0;
      this.wdjfxNumber = 0;
      this.wdjfxPage = 1;
      this.radioWdjfx = "全部";
      this.wdjfxInput = "";
      this.loading = false;
      this.currentPage = 1;
      this.pageSize = 20;
    },
    handleModeChange(t) {
      if (this.wdjfxList.length > 0) {
        const e =
          t === "full"
            ? "切换到完整模式将重新加载数据，包含所有答案详情，是否继续？"
            : "切换到精简模式将重新加载数据，只显示问题列表，是否继续？";
        this.$confirm(e, "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "info",
        })
          .then(() => {
            this.resetData();
            this.loadMode = t;
            this.startAnalysis();
          })
          .catch(() => {
            this.loadMode = t === "full" ? "simple" : "full";
          });
      }
    },
    wdjfxClick() {
      if ((0, r.requireLoginCheck)(this, "问大家分析")) {
        this.startAnalysis();
      }
    },
    startAnalysis() {
      this.getTypeWdjf();
      this.wdjfxPage = 1;
    },
    refreshData() {
      this.resetData();
      this.startAnalysis();
    },
    async getTypeWdjf() {
      const t = `wdjfx_tags_${this.itemId}`;
      const e = await l.A.get(t);
      if (e) {
        this.wdjfxTypeList = e;
        this.getListWdjf();
        return;
      }
      let s = {
        targetId: this.itemId,
      };
      (0, o.ML)({
        api: "mtop.alibaba.ugc.ask.tags.get",
        v: "1.0",
        jsv: "2.5.1",
        data: s,
        callback: async (e) => {
          if (e.state) {
            this.wdjfxTypeList = e.data.list;
            await l.A.set(t, e.data.list);
            this.getListWdjf();
          } else {
            this.$message.error(e.msg);
          }
        },
        urlParams: {},
      });
    },
    async getListWdjf() {
      let t = this.wdjfxPage;
      let e = this.wdjfxSize;
      const s = this.radioWdjfx === "全部" ? "all" : this.radioWdjfx;
      const i = `wdjfx_list_${this.itemId}_page${t}_tag${s}_mode${this.loadMode}`;
      const a = await l.A.get(i);
      if (a) {
        this.wdjfxTotal = a.total;
        this.wdjfxListLength = a.list.length;
        this.hasMore = a.hasMore;
        if (this.loadMode === "simple") {
          this.processSimpleList(a.list);
        } else {
          this.processFullModeWithBasicData(a.list);
        }
        return;
      }
      let n = {
        refId: this.itemId,
        namespace: 1,
        pageNum: t,
        pageSize: e,
      };
      let r = {
        cursor: "1",
        pageNum: t,
        pageId: 24501,
        bizVersion: 0,
        params: JSON.stringify(n),
      };
      this.loading = true;
      (0, o.ML)({
        api: "mtop.taobao.social.feed.aggregate",
        v: "1.0",
        data: r,
        callback: async (t) => {
          if (t.state) {
            this.wdjfxNumber = 0;
            this.wdjfxTotal = +t.data.total;
            this.wdjfxListLength = t.data.list.length;
            this.hasMore =
              t.data.pagination?.hasMore === "true" ||
              t.data.pagination?.hasMore === true;
            if (this.wdjfxListLength) {
              await l.A.set(i, {
                total: this.wdjfxTotal,
                list: t.data.list,
                hasMore: this.hasMore,
              });
              if (this.loadMode === "simple") {
                this.processSimpleList(t.data.list);
              } else {
                this.processFullModeWithBasicData(t.data.list);
              }
            } else {
              this.loading = false;
              this.$message.error("没有获取到问大家数据");
            }
          } else {
            this.loading = false;
            this.$message.error(t.msg);
          }
        },
        urlParams: {},
      });
    },
    processFullModeWithBasicData(t) {
      let e = [];
      t.forEach((t) => {
        const s = t[0] || t;
        let i = null;
        if (s.subFeeds && s.subFeeds.length > 0) {
          i = s.subFeeds[0];
        }
        e.push({
          userNick: s.user?.userNick || "匿名用户",
          gmtCreate: this.getDateText(s.gmtCreate),
          title: s.title || "",
          state: true,
          number: 1,
          daanGmtCreate: i ? this.getDateText(i.gmtCreate) : "",
          daanTitle: i ? i.title : "正在加载更多答案...",
          daanUserNick: i ? i.user?.userNick || "匿名" : "",
          loading: true,
        });
      });
      if (this.wdjfxPage === 1) {
        this.wdjfxList = e;
      } else {
        this.wdjfxList = [...this.wdjfxList, ...e];
      }
      this.loading = false;
      this.loadingDetail = true;
      this.loadingProgress.current = 0;
      this.loadingProgress.total = t.length;
      this.getListWdjfInfo(t, 0);
    },
    processSimpleList(t) {
      this.loading = true;
      let e = [];
      t.forEach((t) => {
        const s = t[0] || t;
        let i = null;
        if (s.subFeeds && s.subFeeds.length > 0) {
          i = s.subFeeds[0];
        }
        e.push({
          userNick: s.user?.userNick || "匿名用户",
          gmtCreate: this.getDateText(s.gmtCreate),
          title: s.title || "",
          state: true,
          number: 1,
          daanGmtCreate: i ? this.getDateText(i.gmtCreate) : "",
          daanTitle: i ? i.title : "暂无答案",
          daanUserNick: i ? i.user?.userNick || "匿名" : "",
        });
      });
      if (this.wdjfxPage === 1) {
        this.wdjfxList = e;
        this.wdjfxListRaw = e;
      } else {
        this.wdjfxList = [...this.wdjfxList, ...e];
        this.wdjfxListRaw = [...this.wdjfxListRaw, ...e];
      }
      this.loading = false;
      const s =
        this.wdjfxPage === 1
          ? `精简模式加载完成，共 ${this.wdjfxTotal} 条问题，当前显示 ${this.wdjfxList.length} 条`
          : `加载了 ${e.length} 条新数据，当前共 ${this.wdjfxList.length} 条`;
      this.$message.success(s);
    },
    wdjfxSearch(t) {
      if (t) {
        let e = [];
        this.wdjfxListRaw.forEach((s) => {
          if (s.title.indexOf(t) !== -1) {
            e.push(s);
          }
        });
        this.wdjfxList = e;
      } else {
        this.wdjfxList = this.wdjfxListRaw;
      }
    },
    wdjfxSaiXuan(t) {
      if (t !== undefined) {
        this.radioWdjfx = t || "全部";
      }
      const e = this.radioWdjfx === "全部" ? "" : this.radioWdjfx;
      const s = this.wdjfxInput || "";
      let i = [...this.wdjfxListRaw];
      if (e) {
        i = i.filter(
          (t) =>
            t.title.indexOf(e) !== -1 ||
            (t.daanTitle && t.daanTitle.indexOf(e) !== -1),
        );
      }
      if (s) {
        i = i.filter(
          (t) =>
            t.title.indexOf(s) !== -1 ||
            (t.daanTitle && t.daanTitle.indexOf(s) !== -1),
        );
      }
      this.wdjfxList = i;
      this.currentPage = 1;
    },
    async getListWdjfInfo(t, e) {
      const s = Math.floor(Math.random() * 1000) + 1000;
      setTimeout(
        async () => {
          let s = t[e];
          let i = s[0].clusterId || s[0].id;
          const a = `wdjfx_detail_${i}`;
          const n = await l.A.get(a);
          if (n) {
            this.loadingProgress.current = e + 1;
            this.processDetailData(n, e);
            if (e + 1 < this.wdjfxListLength) {
              this.getListWdjfInfo(t, e + 1);
            } else {
              this.loadingDetail = false;
              this.wdjfxListRaw = [...this.wdjfxList];
              const t =
                this.wdjfxPage === 1
                  ? `完整模式加载完成，共 ${this.wdjfxList.length} 条问答记录`
                  : `加载了 ${this.wdjfxListLength} 条新数据，当前共 ${this.wdjfxList.length} 条`;
              this.$message.success(t);
            }
            return;
          }
          let r = {
            clusterId: i,
            from: "answer",
          };
          let c = {
            id: i,
            params: JSON.stringify(r),
          };
          (0, o.ML)({
            api: "mtop.taobao.social.ugc.post.detail",
            v: "2.0",
            data: c,
            callback: async (s) => {
              if (s.state) {
                await l.A.set(a, s.data);
                this.loadingProgress.current = e + 1;
                this.processDetailData(s.data, e);
                if (e + 1 < this.wdjfxListLength) {
                  this.getListWdjfInfo(t, e + 1);
                } else {
                  this.loadingDetail = false;
                  this.wdjfxListRaw = [...this.wdjfxList];
                  const t =
                    this.wdjfxPage === 1
                      ? `完整模式加载完成，共 ${this.wdjfxList.length} 条问答记录`
                      : `加载了 ${this.wdjfxListLength} 条新数据，当前共 ${this.wdjfxList.length} 条`;
                  this.$message.success(t);
                }
              } else {
                this.loadingDetail = false;
                if (s.data && s.data.url) {
                  this.wdjfxObj.blockUrl = s.data.url;
                  this.wdjfxObj.dialogVisible = true;
                  this.wdjfxObj.list = t;
                  this.wdjfxObj.index = e;
                } else {
                  this.$message.error(s.ret ? s.ret[0] : "获取问答详情失败");
                }
              }
            },
            urlParams: {},
          });
        },
        e === 0 ? 0 : s,
      );
    },
    processDetailData(t, e) {
      const s = this.wdjfxList.findIndex(
        (e) => e.title === t.title && e.loading === true,
      );
      if (s !== -1) {
        const e = t.list && t.list.list ? t.list.list : [];
        if (e.length > 0) {
          const i = e.map((s, i) => ({
            userNick: t.userNick,
            gmtCreate: this.getDateText(t.gmtCreate),
            title: t.title,
            state: i === 0,
            number: e.length,
            daanGmtCreate: this.getDateText(s.gmtCreate),
            daanTitle: s.title,
            daanUserNick: s.user?.userNick || "匿名",
            loading: false,
          }));
          this.wdjfxList.splice(s, 1, ...i);
        } else {
          this.$set(this.wdjfxList[s], "loading", false);
          this.$set(this.wdjfxList[s], "daanTitle", "暂无答案");
          this.$set(this.wdjfxList[s], "number", 1);
        }
      }
    },
    toGetListWdjfInfo() {
      let { list: t, index: e } = {
        ...this.wdjfxObj,
      };
      this.wdjfxObj.dialogVisible = false;
      this.getListWdjfInfo(t, e);
    },
    objectSpanMethod({ row: t, column: e, rowIndex: s, columnIndex: i }) {
      if (i < 3) {
        if (t.state) {
          return {
            rowspan: t.number,
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
    },
    getDateText(t) {
      if (!t) {
        return "";
      }
      let e;
      if (typeof t === "string") {
        e =
          t.includes("-") || t.includes("/")
            ? new Date(t)
            : new Date(parseInt(t));
      } else {
        if (typeof t !== "number") {
          return "";
        }
        e = t.toString().length === 10 ? new Date(t * 1000) : new Date(t);
      }
      if (isNaN(e.getTime())) {
        return "";
      } else {
        return (
          e.getFullYear() +
          "-" +
          String(e.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(e.getDate()).padStart(2, "0") +
          " " +
          String(e.getHours()).padStart(2, "0") +
          ":" +
          String(e.getMinutes()).padStart(2, "0") +
          ":" +
          String(e.getSeconds()).padStart(2, "0")
        );
      }
    },
    copyLMFBText() {
      let t = "";
      t += "提问人\t";
      t += "提问时间\t";
      t += "问题内容\t";
      t += "回答人\t";
      t += "回答时间\t";
      t += "回答内容\n";
      this.wdjfxList.forEach((e) => {
        if (e.state) {
          t += (e.userNick || "") + "\t";
          t += (e.gmtCreate || "") + "\t";
          t += (e.title || "") + "\t";
        } else {
          t += "\t\t\t";
        }
        t += (e.daanUserNick || "") + "\t";
        t += (e.daanGmtCreate || "") + "\t";
        t += (e.daanTitle || "") + "\n";
      });
      (0, n.C)(t);
      this.$message.success(`已复制 ${this.wdjfxList.length} 条数据`);
    },
    getTableWdjfx() {
      var t = [];
      this.wdjfxList.forEach((e, s) => {
        if (e.state) {
          t.push({
            userNick: e.userNick || "",
            gmtCreate: e.gmtCreate || "",
            title: e.title || "",
            daanUserNick: e.daanUserNick || "",
            daanGmtCreate: e.daanGmtCreate || "",
            daanTitle: e.daanTitle || "",
          });
        } else {
          t.push({
            userNick: "",
            gmtCreate: "",
            title: "",
            daanUserNick: e.daanUserNick || "",
            daanGmtCreate: e.daanGmtCreate || "",
            daanTitle: e.daanTitle || "",
          });
        }
        const i = this.wdjfxList[s + 1];
        if (i && i.state) {
          t.push({
            userNick: "━━━━━━━━━━",
            gmtCreate: "━━━━━━━━━━",
            title: "━━━━━━━━━━━━━━━━━━━━",
            daanUserNick: "━━━━━━━━━━",
            daanGmtCreate: "━━━━━━━━━━",
            daanTitle: "━━━━━━━━━━━━━━━━━━━━",
          });
        }
      });
      var e = [
        "提问人",
        "提问时间",
        "问题内容",
        "回答人",
        "回答时间",
        "回答内容",
      ];
      var s = [
        "userNick",
        "gmtCreate",
        "title",
        "daanUserNick",
        "daanGmtCreate",
        "daanTitle",
      ];
      (0, n.Zc)(t, e, s, this.keyword + "-问大家分析");
      this.$message.success(`已导出 ${this.wdjfxList.length} 条数据到Excel`);
    },
    handleSizeChange(t) {
      this.pageSize = t;
      this.currentPage = 1;
    },
    handleCurrentChange(t) {
      this.currentPage = t;
    },
    loadMore() {
      if (this.hasMore) {
        if (this.loading || this.loadingDetail) {
          this.$message.warning("正在加载中，请稍候");
        } else {
          this.wdjfxPage++;
          this.getListWdjf();
        }
      } else {
        this.$message.info("没有更多数据了");
      }
    },
    toggleAutoLoad() {
      if (this.autoLoading) {
        this.autoLoading = false;
        if (this.autoLoadTimer) {
          clearTimeout(this.autoLoadTimer);
          this.autoLoadTimer = null;
        }
        this.$message.info("已停止自动加载");
      } else {
        if (!this.hasMore) {
          this.$message.info("没有更多数据了");
          return;
        }
        this.autoLoading = true;
        this.$message.success("开始自动加载，将持续加载直到所有数据加载完成");
        this.autoLoadNext();
      }
    },
    autoLoadNext() {
      if (!this.autoLoading) {
        return;
      }
      if (!this.hasMore) {
        this.autoLoading = false;
        this.$message.success(
          `自动加载完成！共加载 ${this.wdjfxList.length} 条数据`,
        );
        return;
      }
      if (this.loading || this.loadingDetail) {
        this.autoLoadTimer = setTimeout(() => {
          this.autoLoadNext();
        }, 1000);
        return;
      }
      const t = {
        fast: 2000,
        normal: 3000,
        slow: 5000,
      };
      const e = t[this.autoLoadSpeed] || 3000;
      this.autoLoadTimer = setTimeout(() => {
        if (this.autoLoading && this.hasMore) {
          this.wdjfxPage++;
          this.getListWdjf();
          const t = () => {
            if (this.loading || this.loadingDetail) {
              this.autoLoadTimer = setTimeout(t, 500);
            } else {
              this.autoLoadNext();
            }
          };
          this.autoLoadTimer = setTimeout(t, 500);
        }
      }, e);
    },
    handleSpeedChange(t) {
      this.autoLoadSpeed = t;
      this.$message.success(`已切换到${this.speedText}速度`);
    },
  },
};
var u = d;
var p = require("./845.js");
var h = (0, p.A)(u, i, a, false, null, "52749a93", null);
var g = h.exports;

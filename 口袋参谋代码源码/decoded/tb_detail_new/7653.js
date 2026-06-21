require.d(exports, {
  A: function () {
    return N;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        title: "宝贝诊断",
        visible: t.visible,
        width: "1200px",
        "close-on-click-modal": false,
        draggable: true,
        "show-clear-cache": true,
        "custom-class": "baby-diagnose-dialog",
      },
      on: {
        "update:visible": function (e) {
          t.visible = e;
        },
        close: t.handleClose,
      },
    },
    [
      e(
        "div",
        {
          staticClass: "content-view",
        },
        [
          e(
            "div",
            {
              staticClass: "search-box",
            },
            [
              e(
                "el-form",
                {
                  staticClass: "demo-form-inline",
                  staticStyle: {
                    margin: "0 auto",
                  },
                  attrs: {
                    inline: true,
                    model: t.formInline,
                    size: "small",
                  },
                },
                [
                  e(
                    "el-form-item",
                    {
                      attrs: {
                        label: "",
                      },
                    },
                    [
                      e(
                        "el-select",
                        {
                          attrs: {
                            placeholder: "请选择",
                          },
                          on: {
                            change: t.handleChange,
                          },
                          model: {
                            value: t.formInline.region,
                            callback: function (e) {
                              t.$set(t.formInline, "region", e);
                            },
                            expression: "formInline.region",
                          },
                        },
                        [
                          e("el-option", {
                            attrs: {
                              label: "诊断当前宝贝",
                              value: "1",
                            },
                          }),
                          e("el-option", {
                            attrs: {
                              label: "当前店铺前十宝贝",
                              value: "2",
                            },
                          }),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                  e(
                    "el-form-item",
                    {
                      attrs: {
                        label: "",
                      },
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "search-view",
                        },
                        [
                          e("el-input", {
                            staticStyle: {
                              width: "620px",
                            },
                            attrs: {
                              placeholder: "商品链接",
                            },
                            model: {
                              value: t.formInline.url,
                              callback: function (e) {
                                t.$set(t.formInline, "url", e);
                              },
                              expression: "formInline.url",
                            },
                          }),
                          e(
                            "div",
                            {
                              staticClass: "search-btn",
                              on: {
                                click: t.onSubmit,
                              },
                            },
                            [
                              e("i", {
                                attrs: {
                                  icon: "el-icon-search",
                                },
                              }),
                              t._v("搜 索"),
                            ],
                          ),
                        ],
                        1,
                      ),
                    ],
                  ),
                  e(
                    "el-form-item",
                    [
                      t.formInline.region == 2 &&
                      t.index != 0 &&
                      t.index != 10 &&
                      t.size == 10
                        ? e(
                            "el-button",
                            {
                              on: {
                                click: t.onSubmit2,
                              },
                            },
                            [t._v("继续搜索")],
                          )
                        : t._e(),
                    ],
                    1,
                  ),
                ],
                1,
              ),
            ],
            1,
          ),
          t.formInline.region == 2 && t.size == 10
            ? e("el-progress", {
                attrs: {
                  percentage: t.index * 10,
                },
              })
            : t._e(),
          e(
            "div",
            {
              staticClass: "title",
            },
            [t._v("数据汇总")],
          ),
          e("DiagnoseTable1", {
            key: t.tableKey,
            attrs: {
              data: t.tableData1,
            },
          }),
          e(
            "div",
            {
              staticClass: "title",
            },
            [t._v("详情数据")],
          ),
          e("DiagnoseTable2", {
            key: t.tableKey,
            attrs: {
              data: t.tableData2,
            },
          }),
        ],
        1,
      ),
    ],
  );
}
var a = [];
require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
var o = require("./2224.js");
var n = require("./9264.js");
function r() {
  var t = this;
  var e = t._self._c;
  return e(
    "el-table",
    {
      staticStyle: {
        width: "100%",
      },
      attrs: {
        data: t.data,
        border: "",
        size: "mini",
        "header-cell-style": t.getRowClass,
      },
    },
    [
      e("el-table-column", {
        attrs: {
          prop: "date",
          label: "诊断数",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (s) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("诊断数：" + t._s(s.row.zd.zds.success))],
                        ),
                        e(
                          "el-tooltip",
                          {
                            attrs: {
                              effect: "dark",
                              content: "诊断总数",
                              placement: "right",
                            },
                          },
                          [
                            e("i", {
                              staticClass: "el-icon-circle-check",
                            }),
                          ],
                        ),
                      ],
                      1,
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v(" 动销率：未开发 ")],
                        ),
                        e(
                          "el-tooltip",
                          {
                            attrs: {
                              effect: "dark",
                              content: "动销率：未开发",
                              placement: "right",
                            },
                          },
                          [
                            e("i", {
                              staticClass: "el-icon-circle-check",
                            }),
                          ],
                        ),
                      ],
                      1,
                    ),
                  ],
                ),
              ];
            },
          },
        ]),
      }),
      e("el-table-column", {
        attrs: {
          prop: "name",
          label: "店铺动态评分",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (s) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("物流评分：" + t._s(s.row.pf[2].score))],
                        ),
                        e(
                          "el-tooltip",
                          {
                            attrs: {
                              effect: "dark",
                              content: s.row.pf[2].score,
                              placement: "right",
                            },
                          },
                          [
                            s.row.pf[2].score > 4.7
                              ? e("i", {
                                  staticClass: "el-icon-circle-check",
                                })
                              : e("i", {
                                  staticClass: "el-icon-circle-close",
                                }),
                          ],
                        ),
                      ],
                      1,
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("描述评分：" + t._s(s.row.pf[1].score))],
                        ),
                        e(
                          "el-tooltip",
                          {
                            attrs: {
                              effect: "dark",
                              content: s.row.pf[1].score,
                              placement: "right",
                            },
                          },
                          [
                            s.row.pf[1].score > 4.7
                              ? e("i", {
                                  staticClass: "el-icon-circle-check",
                                })
                              : e("i", {
                                  staticClass: "el-icon-circle-close",
                                }),
                          ],
                        ),
                      ],
                      1,
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("服务评分：" + t._s(s.row.pf[0].score))],
                        ),
                        e(
                          "el-tooltip",
                          {
                            attrs: {
                              effect: "dark",
                              content: s.row.pf[0].score,
                              placement: "right",
                            },
                          },
                          [
                            s.row.pf[0].score > 4.7
                              ? e("i", {
                                  staticClass: "el-icon-circle-check",
                                })
                              : e("i", {
                                  staticClass: "el-icon-circle-close",
                                }),
                          ],
                        ),
                      ],
                      1,
                    ),
                  ],
                ),
              ];
            },
          },
        ]),
      }),
      e("el-table-column", {
        attrs: {
          prop: "address",
          label: "标题",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.bt.zfcd,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.bt.tszf,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.bt.cfc,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.bt.kgs,
                      },
                    }),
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
          prop: "address",
          label: "主图",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.zt.fbl,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.zt.sl,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.zt.xsp,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.zt.xspsc,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.zt.bbdt,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.zt.cft,
                      },
                    }),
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
          prop: "address",
          label: "详情图片",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.xptp.sl,
                      },
                    }),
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
          prop: "address",
          label: "评价",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.pj.hpsl,
                      },
                    }),
                    e("DiagnoseRow1", {
                      attrs: {
                        data: t.row.pj.cpsl,
                      },
                    }),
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
          prop: "address",
          label: "综合服务",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (s) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("品质体验：未开发")],
                        ),
                        e("i", {
                          staticClass: "el-icon-circle-check",
                        }),
                      ],
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("物流时效：未开发")],
                        ),
                        e("i", {
                          staticClass: "el-icon-circle-check",
                        }),
                      ],
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("纠纷解决：未开发")],
                        ),
                        e("i", {
                          staticClass: "el-icon-circle-check",
                        }),
                      ],
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("退货体验：未开发")],
                        ),
                        e("i", {
                          staticClass: "el-icon-circle-check",
                        }),
                      ],
                    ),
                    e(
                      "div",
                      {
                        staticClass: "row",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "text",
                          },
                          [t._v("采购咨询：未开发")],
                        ),
                        e("i", {
                          staticClass: "el-icon-circle-check",
                        }),
                      ],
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
  );
}
var l = [];
function c() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "row",
    },
    [
      e(
        "div",
        {
          staticClass: "text",
        },
        [t._v(t._s(t.data.msg))],
      ),
      e(
        "div",
        {
          staticClass: "row-num",
        },
        [
          e(
            "el-tooltip",
            {
              attrs: {
                effect: "dark",
                content: t.data.success.desc,
                placement: "right",
              },
            },
            [
              e("i", {
                staticClass: "el-icon-circle-check",
              }),
            ],
          ),
          e("span", [t._v(t._s(t.data.success.num))]),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "row-num",
        },
        [
          t.data.fail.num
            ? [
                e(
                  "el-tooltip",
                  {
                    attrs: {
                      effect: "dark",
                      content: t.data.fail.desc,
                      placement: "right",
                    },
                  },
                  [
                    e("i", {
                      staticClass: "el-icon-circle-close",
                    }),
                  ],
                ),
                e("span", [t._v(t._s(t.data.fail.num))]),
              ]
            : t._e(),
        ],
        2,
      ),
    ],
  );
}
var d = [];
var u = {
  name: "DiagnoseRow1",
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
  },
};
var p = u;
var h = require("./845.js");
var g = (0, h.A)(p, c, d, false, null, "630d5ef2", null);
var m = g.exports;
var f = {
  name: "DiagnoseTable1",
  components: {
    DiagnoseRow1: m,
  },
  props: {
    data: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      getRowClass: {
        "background-color": "#409EFF",
        color: "#fff",
        "font-weight": "bold",
      },
    };
  },
  mounted() {},
  methods: {},
};
var _ = f;
var w = (0, h.A)(_, r, l, false, null, "6a81c75d", null);
var y = w.exports;
function b() {
  var t = this;
  var e = t._self._c;
  return e(
    "el-table",
    {
      staticStyle: {
        width: "100%",
      },
      attrs: {
        data: t.data,
        border: "",
        size: "mini",
        "header-cell-style": t.getRowClass,
      },
    },
    [
      e("el-table-column", {
        attrs: {
          type: "index",
          label: "序号",
          align: "center",
        },
      }),
      e("el-table-column", {
        attrs: {
          label: "商品图片",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (s) {
              return [
                e("div", [
                  e("img", {
                    staticStyle: {
                      width: "50px",
                      height: "50px",
                    },
                    attrs: {
                      src: s.row.主图_去后缀,
                      alt: "",
                    },
                  }),
                ]),
                e("div", [
                  e(
                    "div",
                    {
                      staticClass: "good-title",
                      on: {
                        click: function (e) {
                          return t.toPage(s.row.url);
                        },
                      },
                    },
                    [t._v(t._s(s.row.标题_html))],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "row-txt",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "title",
                        },
                        [t._v("最低价：")],
                      ),
                      e(
                        "span",
                        {
                          staticClass: "value",
                        },
                        [t._v(t._s(s.row.minPrice))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "row-txt",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "title",
                        },
                        [t._v("最高价：")],
                      ),
                      e(
                        "span",
                        {
                          staticClass: "value",
                        },
                        [t._v(t._s(s.row.maxPrice))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "row-txt",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "title",
                        },
                        [t._v("创建时间：")],
                      ),
                      e(
                        "span",
                        {
                          staticClass: "value",
                        },
                        [t._v("未开发")],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "row-txt",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "title",
                        },
                        [t._v(t._s(s.row.价格.msg))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "row-txt",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "title",
                        },
                        [t._v(t._s(s.row.促销价.msg))],
                      ),
                      e("span", {
                        staticClass: "value",
                      }),
                    ],
                  ),
                ]),
              ];
            },
          },
        ]),
      }),
      e("el-table-column", {
        attrs: {
          label: "总销量",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (s) {
              return [
                e(
                  "span",
                  {
                    staticClass: "value",
                  },
                  [t._v(t._s(s.row.totalQuantities))],
                ),
              ];
            },
          },
        ]),
      }),
      e("el-table-column", {
        attrs: {
          label: "标题诊断",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.标题_字符长度,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.标题_不含特殊符号,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.标题_空格,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.标题_重复词,
                      },
                    }),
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
          prop: "address",
          label: "主图诊断",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.图片分辨率,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.主图数量,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.含主图小视频,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.主图小视频时长,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.主图_白底图,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.主图_重复图,
                      },
                    }),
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
          prop: "address",
          label: "详情图片诊断",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.详情图片数量,
                      },
                    }),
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
          prop: "address",
          label: "评价诊断",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.好评标签,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.差评标签,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.视频图片数,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.视频图片数,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.评价占比,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.货品评分,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.好评率,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.评价数,
                      },
                    }),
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
          prop: "address",
          label: "评价标签",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.标签数量,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.标签详情,
                      },
                    }),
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
          prop: "address",
          label: "活动标签",
          align: "center",
        },
        scopedSlots: t._u([
          {
            key: "default",
            fn: function (t) {
              return [
                e(
                  "div",
                  {
                    staticClass: "list",
                  },
                  [
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.活动数量,
                      },
                    }),
                    e("DiagnoseRow2", {
                      attrs: {
                        data: t.row.活动详情,
                      },
                    }),
                  ],
                  1,
                ),
              ];
            },
          },
        ]),
      }),
    ],
    1,
  );
}
var v = [];
function x() {
  var t = this;
  var e = t._self._c;
  if (t.data && t.data.msg) {
    return e(
      "div",
      {
        staticClass: "row",
      },
      [
        e(
          "div",
          {
            staticClass: "text",
          },
          [t._v(t._s(t.data.msg))],
        ),
        e(
          "el-tooltip",
          {
            attrs: {
              effect: "dark",
              content: t.data.desc,
              placement: "right",
            },
          },
          [
            t.data.isok
              ? e("i", {
                  staticClass: "el-icon-circle-check",
                })
              : e("i", {
                  staticClass: "el-icon-circle-close",
                }),
          ],
        ),
      ],
      1,
    );
  } else {
    return t._e();
  }
}
var C = [];
var k = {
  name: "DiagnoseRow2",
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
  },
};
var S = k;
var I = (0, h.A)(S, x, C, false, null, "94781312", null);
var P = I.exports;
var D = {
  name: "DiagnoseTable2",
  components: {
    DiagnoseRow2: P,
  },
  props: {
    data: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      getRowClass: {
        "background-color": "#409EFF",
        color: "#fff",
        "font-weight": "bold",
      },
    };
  },
  mounted() {},
  methods: {
    getStringLength(t) {
      if (typeof t === "string") {
        return t.length;
      } else {
        return "传入的参数不是字符串";
      }
    },
    hasDuplicates(t) {
      const e = new Set(t);
      return e.size !== t.length;
    },
    getVideoDurationFromURL(t, e) {
      const s = document.createElement("video");
      s.src = t;
      s.addEventListener("loadedmetadata", function () {
        if (s.readyState >= 2) {
          e(s.duration);
        } else {
          e(null);
        }
      });
      s.addEventListener("error", function () {
        e(null);
      });
      document.body.appendChild(s);
      s.pause();
    },
    toPage(t) {
      window.open(t);
    },
    getVideoDuration(t) {
      this.getVideoDurationFromURL(t.video, (e) => {
        if (e) {
          t.主图小视频时长 = {
            msg: "主图小视频时长：" + e.toFixed(2) + "秒",
            isok: e > 10,
            data: +e.toFixed(2),
            desc: e > 10 ? "主图小视频时长≥10秒" : "主图小视频时长<10秒",
          };
        }
        if (t.主图小视频时长.isok) {
          ++this.item1.zt.xspsc.success.num;
        } else {
          ++this.item1.zt.xspsc.fail.num;
        }
        ++this.tableKey;
      });
    },
  },
};
var T = D;
var E = (0, h.A)(T, b, v, false, null, "14dc4777", null);
var L = E.exports;
var $ = require("./4887.js");
window.$;
var A = {
  name: "BabyDiagnose",
  components: {
    KdDialog: $.A,
    DiagnoseTable1: y,
    DiagnoseTable2: L,
  },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    itemId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      visible: this.value,
      formInline: {
        url: "",
        region: "1",
      },
      tableKey: 0,
      tableData: [],
      tableData1: [],
      item: {
        zd: {
          zds: {
            success: 0,
            fail: 0,
          },
          dxl: {
            success: 0,
            fail: 0,
          },
        },
        pf: [
          {
            level: "1",
            levelText: "",
            score: "",
            title: "宝贝描述",
            type: "desc",
          },
          {
            level: "1",
            levelText: "",
            score: "0",
            title: "卖家服务",
            type: "serv",
          },
          {
            level: "1",
            levelText: "",
            score: "0 ",
            title: "物流服务",
            type: "post",
          },
        ],
        bt: {
          zfcd: {
            msg: "标题字符长度",
            success: {
              num: 0,
              desc: "字符数>=60个",
            },
            fail: {
              num: 0,
              desc: "字符数<60个",
            },
          },
          tszf: {
            msg: "标题特殊字符",
            success: {
              num: 0,
              desc: "不含特殊字符【】/。，.？、＞等",
            },
            fail: {
              num: 0,
              desc: "含特殊字符",
            },
          },
          cfc: {
            msg: "标题重复词",
            success: {
              num: 0,
              desc: "标题中无重复词",
            },
            fail: {
              num: 0,
              desc: "标题中含重复词",
            },
          },
          kgs: {
            msg: "标题空格数",
            success: {
              num: 0,
              desc: "标题中无空格",
            },
            fail: {
              num: 0,
              desc: "标题中含空格",
            },
          },
        },
        zt: {
          fbl: {
            msg: "分辨率",
            success: {
              num: 0,
              desc: "主图分辨率>=800*800",
            },
            fail: {
              num: 0,
              desc: "主图分辨率<800*800",
            },
          },
          sl: {
            msg: "数量",
            success: {
              num: 0,
              desc: "主图图片数量>=5",
            },
            fail: {
              num: 0,
              desc: "主图图片数量<5",
            },
          },
          xsp: {
            msg: "小视频",
            success: {
              num: 0,
              desc: "有设置主图小视频",
            },
            fail: {
              num: 0,
              desc: "未设置主图小视频",
            },
          },
          xspsc: {
            msg: "小视频时长",
            success: {
              num: 0,
              desc: "小视频时长>=10秒",
            },
            fail: {
              num: 0,
              desc: "小视频时长<10秒",
            },
          },
          bbdt: {
            msg: "白底图",
            success: {
              num: 0,
              desc: "主图最后一张为白底图",
            },
            fail: {
              num: 0,
              desc: "主图最后一张不为白底图",
            },
          },
          cft: {
            msg: "重复图",
            success: {
              num: 0,
              desc: "主图中无相识度高于99.0%的两张图",
            },
            fail: {
              num: 0,
              desc: "主图中有相识度高于99.0%的两张图",
            },
          },
        },
        xptp: {
          sl: {
            msg: "数量",
            success: {
              num: 0,
              desc: "详情图片数量>=5张",
            },
            fail: {
              num: 0,
              desc: "详情图片数量<5张",
            },
          },
        },
        pj: {
          hpsl: {
            msg: "好评数量",
            success: {
              num: 0,
              desc: "存在好评标签",
            },
            fail: {
              num: 0,
              desc: "不存在好评标签",
            },
          },
          cpsl: {
            msg: "差评数量",
            success: {
              num: 0,
              desc: "不存在差评标签",
            },
            fail: {
              num: 0,
              desc: "存在差评标签",
            },
          },
        },
      },
      item1: "",
      item2: {
        url: "",
        id: "",
        maxPrice: "暂无数据",
        minPrice: "暂无数据",
        价格: {
          msg: "价格：",
        },
        totalQuantities: "",
        促销价: {
          msg: "促销价： ",
        },
        video: "",
        标题: "",
        标题_字符长度: {
          msg: "标题字符数:",
          isok: false,
          data: "",
          desc: "",
        },
        标题_不含特殊符号: {
          msg: "标题特殊符号:无",
          isok: true,
          data: "",
          desc: "不含特殊字符【】/。，.？、＞等",
        },
        标题_空格: {
          msg: "标题不含空格",
          data: -1,
          isok: true,
          desc: "标题不含空格",
        },
        标题_重复词: {
          msg: "重复词:无",
          data: "无",
          isok: true,
          desc: "标题不含重复词",
        },
        标题_html: "",
        图片分辨率: {
          msg: "主图分辨率:无",
          isok: false,
          data: [],
          desc: "无主图",
        },
        主图_去后缀: "",
        主图数量: {
          msg: "主图图片数量:0",
          isok: false,
          data: [],
          desc: "图片数量<5张",
        },
        含主图小视频: {
          msg: "主图小视频数量:0",
          isok: false,
          data: "",
          desc: "未设置主图小视频",
        },
        videoDuration: 0,
        主图小视频时长: {
          msg: "无主图小视频",
          isok: false,
          data: 0,
          desc: "无主图小视频",
        },
        主图_白底图: {
          msg: "白底图:不合格",
          isok: false,
          data: "",
          desc: "主图最后一张不为白底图",
        },
        主图_重复图: {
          msg: "重复图:无",
          isok: true,
          data: [],
          desc: "主图无相似度高于99.5%的两张图",
        },
        好评标签: {
          msg: "好评标签：无",
          isok: false,
          data: "",
          desc: "没有好评标签",
        },
        差评标签: {
          msg: "差评标签：无",
          isok: true,
          data: "",
          desc: "没有差评标签",
        },
        详情图片数量: {
          msg: "详情图片数量:0",
          isok: false,
          data: 0,
          desc: "无详情图片",
        },
        创建时间: {
          msg: "创建时间:未开发",
          isok: true,
          data: 0,
          desc: "创建时间:未开发",
        },
        最低价: {
          msg: "最低价:未开发",
          isok: true,
          data: 0,
          desc: "最低价:未开发",
        },
        最高价: {
          msg: "最高价:未开发",
          isok: true,
          data: 0,
          desc: "最高价:未开发",
        },
        视频图片数: {
          msg: "视频图片数:未开发",
          isok: true,
          data: 0,
          desc: "视频图片数:未开发",
        },
        评价占比: {
          msg: "评价占比:未开发",
          isok: true,
          data: 0,
          desc: "评价占比:未开发",
        },
        货品评分: {
          msg: "货品评分:未开发",
          isok: true,
          data: 0,
          desc: "货品评分:未开发",
        },
        好评率: {
          msg: "好评率:未开发",
          isok: true,
          data: 0,
          desc: "好评率:未开发",
        },
        评价数: {
          msg: "评价数:未开发",
          isok: true,
          data: 0,
          desc: "评价数:未开发",
        },
        标签数量: {
          msg: "标签数量:未开发",
          isok: true,
          data: 0,
          desc: "标签数量:未开发",
        },
        标签详情: {
          msg: "标签详情:未开发",
          isok: true,
          data: 0,
          desc: "标签详情:未开发",
        },
        活动数量: {
          msg: "活动数量:未开发",
          isok: true,
          data: 0,
          desc: "活动数量:未开发",
        },
        活动详情: {
          msg: "活动详情:未开发",
          isok: true,
          data: 0,
          desc: "活动详情:未开发",
        },
      },
      tableData2: [],
      index: 0,
      sellerData: "",
      shopList: [],
      size: 1,
    };
  },
  watch: {
    value(t) {
      this.visible = t;
    },
    visible(t) {
      this.$emit("input", t);
      if (t) {
        this.$nextTick(() => {
          this.onSubmit();
        });
      }
    },
  },
  mounted() {
    this.formInline.url = location.href;
  },
  methods: {
    handleClose() {
      this.$emit("close");
    },
    handleChange() {},
    init() {
      this.index = 0;
      this.tableData1 = [];
      this.tableData2 = [];
      this.item1 = JSON.parse(JSON.stringify(this.item));
    },
    async onSubmit() {
      this.init();
      let t = this.itemId;
      if (this.formInline.region == 1) {
        this.size = 1;
        this.getData(t);
      } else {
        this.size = 10;
        await this.getData(t, true);
        if (
          this.sellerData.shopId &&
          (await this.getShopList(), this.shopList.length)
        ) {
          for (let e = 0; e < this.shopList.length; e++) {
            let t = this.shopList[e].itemId;
            let s = await this.getData(t);
            if (s == "hk") {
              break;
            }
          }
        }
      }
    },
    async getShopList() {
      try {
        const t = await new Promise((t) => {
          (0, o.ML)(
            "mtop.taobao.shop.simple.fetch",
            "1.0",
            {
              shopId: this.sellerData.shopId,
              sellerId: this.sellerData.sellerId,
            },
            (e) => {
              t(e);
            },
          );
        });
        if (!t.data) {
          this.$message.error("请求失败");
          return;
        }
        if (t.data.url) {
          this.$confirm("查询数据遇到滑块", "提示", {
            confirmButtonText: "前往验证",
            cancelButtonText: "取消",
            type: "warning",
          })
            .then(() => {
              window.open(t.data.url);
            })
            .catch(() => {});
          return;
        }
        let e = [];
        t.data.itemInfoDTO.data.forEach((t, s) => {
          if (s < 10) {
            e.push(t);
          }
        });
        this.shopList = e;
      } catch (t) {
        this.$message.error("获取店铺列表失败");
      }
    },
    async getData(t, e = false) {
      if (t) {
        try {
          const i = await new Promise((e) => {
            (0, o.ML)(
              "mtop.taobao.pcdetail.data.get",
              "1.0",
              {
                id: t,
                detail_v: "3.3.2",
              },
              (t) => {
                e(t);
              },
            );
          });
          if (!i || !i.data) {
            if (i && i.msg) {
              this.$message.error(i.msg || "请求失败");
            } else {
              this.$message.error("请求失败，请稍后重试");
            }
            return;
          }
          if (i.data.url) {
            this.$confirm("查询数据遇到滑块", "提示", {
              confirmButtonText: "前往验证",
              cancelButtonText: "取消",
              type: "warning",
            })
              .then(() => {
                window.open(i.data.url);
                this.$confirm("已验证，继续搜索？", "提示", {
                  confirmButtonText: "确定",
                  cancelButtonText: "取消",
                  type: "warning",
                })
                  .then(() => {
                    this.onSubmit2();
                  })
                  .catch(() => {});
              })
              .catch(() => {});
            return "hk";
          }
          this.sellerData = i.data.seller;
          if (e) {
            return;
          }
          let a = JSON.parse(JSON.stringify(this.item2));
          if (!i.data.item) {
            this.$message.warning(
              "未获取到商品信息，重新登录淘宝账号后再次尝试！",
            );
            return;
          }
          a.id = i.data.item.itemId;
          a.url = "https://detail.tmall.com/item.htm?id=" + i.data.item.itemId;
          a.totalQuantities = i.data.item.vagueSellCount;
          let n = await this.getProductInfoImg(a);
          if (n && n.data && n.data.url) {
            this.$confirm("查询数据遇到滑块", "提示", {
              confirmButtonText: "前往验证",
              cancelButtonText: "取消",
              type: "warning",
            })
              .then(() => {
                window.open(n.data.url);
                if (this.formInline.region == "2") {
                  this.$confirm("已验证，继续搜索？", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning",
                  })
                    .then(() => {
                      this.onSubmit2();
                    })
                    .catch(() => {});
                }
              })
              .catch(() => {});
            return "hk";
          }
          if (n && n.data && n.data.wdescContent && n.data.wdescContent.pages) {
            a.详情图片数量 = {
              msg: "详情图片数量：" + n.data.wdescContent.pages.length,
              isok: n.data.wdescContent.pages.length >= 5,
              data: n.data.wdescContent.pages.length,
              desc:
                n.data.wdescContent.pages.length >= 5
                  ? "详情图片数量≥5"
                  : "详情图片数量<5",
            };
          }
          a.价格.msg =
            "价格：" + i.data.skuCore.sku2info["0"].price.priceMoney / 100;
          if (i.data.skuCore.sku2info["0"].price.priceText) {
            let t = i.data.skuCore.sku2info["0"].price.priceText.split("-");
            a.minPrice = t[0];
            a.maxPrice = t[1];
          }
          a.促销价.msg =
            "促销价：" +
            (i.data.skuCore.sku2info["0"].subPrice
              ? i.data.skuCore.sku2info["0"].subPrice.priceText
              : "无");
          a.video =
            i.data.item.videos && i.data.item.videos.length
              ? i.data.item.videos[0].url
              : "";
          a.标题 = i.data.item.title;
          a.标题_字符长度 = {
            msg: "标题字符数：" + this.getUtf8ByteLength(a.标题),
            isok: this.getUtf8ByteLength(a.标题) >= 60,
            data: i.data.item.title,
            desc:
              this.getUtf8ByteLength(a.标题) >= 60
                ? "字符数≥60个"
                : "字符数<60个",
          };
          a.标题_不含特殊符号 = {
            msg:
              "标题特殊符号：" + (this.findSpecialCharacters(a.标题) || "无"),
            isok: !this.findSpecialCharacters(a.标题),
            data: this.findSpecialCharacters(a.标题),
            desc: this.findSpecialCharacters(a.标题)
              ? "含特殊字符" + this.findSpecialCharacters(a.标题)
              : "不含特殊字符【】/。，.？、＞等",
          };
          a.标题_空格 = {
            msg: this.hasSpaces(a.标题) ? "标题含空格" : "标题不含空格",
            isok: !this.hasSpaces(a.标题),
            data: "",
            desc: this.hasSpaces(a.标题) ? "标题含空格" : "标题不含空格",
          };
          a.标题_重复词 = {
            msg: "重复词：" + (this.hasDuplicateWords(a.标题) ? "有" : "无"),
            isok: !this.hasDuplicateWords(a.标题),
            data: "",
            desc: this.hasSpaces(a.标题) ? "标题含重复词" : "标题无重复词",
          };
          a.标题_html = i.data.item.title;
          if (i.data.item.images && i.data.item.images.length > 0) {
            this.getImageResolution(i.data.item.images[0], (t, e) => {
              a.图片分辨率 =
                t >= 800 && e >= 800
                  ? {
                      msg: "主图分辨率：" + t + "*" + e,
                      isok: true,
                      data: i.data.item.images,
                      desc: "主图分辨率≥800*800",
                    }
                  : {
                      msg: "主图分辨率：" + t + "*" + e,
                      isok: false,
                      data: i.data.item.images,
                      desc: "主图分辨率<800*800",
                    };
              if (a.图片分辨率.isok) {
                ++this.item1.zt.fbl.success.num;
              } else {
                ++this.item1.zt.fbl.fail.num;
              }
              ++this.tableKey;
            });
          }
          let r = i.data.item.images ? i.data.item.images.length : 0;
          if (r) {
            a.主图_去后缀 = i.data.item.images[0];
            a.主图数量 = {
              msg: "主图图片数量：" + r,
              isok: r >= 5,
              data: i.data.item.images,
              desc: r >= 5 ? "图片数量≥5张" : "图片数量<5张",
            };
          }
          let l = i.data.item.videos ? i.data.item.videos.length : 0;
          if (l) {
            a.含主图小视频 = {
              msg: "主图小视频数量：" + l,
              isok: !!l,
              data: l ? i.data.item.videos[0].url : "",
              desc: l ? "有设置主图小视频" : "没有设置主图小视频",
            };
          }
          if (l > 0) {
            try {
              this.getVideoDurationFromURL(i.data.item.videos[0].url, (t) => {
                if (t) {
                  a.主图小视频时长 = {
                    msg: "主图小视频时长：" + t.toFixed(2) + "秒",
                    isok: t > 10,
                    data: +t.toFixed(2),
                    desc:
                      t > 10 ? "主图小视频时长≥10秒" : "主图小视频时长<10秒",
                  };
                }
                if (a.主图小视频时长.isok) {
                  ++this.item1.zt.xspsc.success.num;
                } else {
                  ++this.item1.zt.xspsc.fail.num;
                }
                ++this.tableKey;
              });
            } catch (s) {
              a.主图小视频时长 = {
                msg: "主图小视频时长：获取失败！",
                isok: false,
                data: "",
                desc: "获取失败!",
              };
              if (a.主图小视频时长.isok) {
                ++this.item1.zt.xspsc.success.num;
              } else {
                ++this.item1.zt.xspsc.fail.num;
              }
              ++this.tableKey;
            }
          } else if (a.主图小视频时长.isok) {
            ++this.item1.zt.xspsc.success.num;
          } else {
            ++this.item1.zt.xspsc.fail.num;
          }
          if (i.data.item.images && i.data.item.images.length > 0) {
            let t = i.data.item.images.length - 1;
            this.isWhiteBackground(i.data.item.images[t], (e) => {
              a.主图_白底图 = {
                msg: "白底图：" + (e ? "合格" : "不合格"),
                isok: e,
                data: i.data.item.images[t],
                desc:
                  e > 10 ? "主图最后一张为白底图" : "主图最后一张不为白底图",
              };
              if (a.主图_白底图.isok) {
                ++this.item1.zt.bbdt.success.num;
              } else {
                ++this.item1.zt.bbdt.fail.num;
              }
              ++this.tableKey;
            });
          }
          let c = await this.getListTagClouds(a.id);
          if (c.length) {
            let t = c.filter((t) => t.posi);
            let e = c.filter((t) => !t.posi);
            if (t.length) {
              let e = "";
              t.forEach((t) => {
                e += t.tag + "(" + t.count + "); ";
              });
              a.好评标签 = {
                msg: "好评标签：" + t.length,
                isok: true,
                data: t,
                desc: e,
              };
            }
            if (e.length) {
              let t = "";
              e.forEach((e) => {
                t += e.tag + "(" + e.count + "); ";
              });
              a.差评标签 = {
                msg: "差评标签：" + e.length,
                isok: false,
                data: e,
                desc: t,
              };
            }
          }
          this.tableData2.push(a);
          this.item1.pf = i.data.seller.evaluates;
          this.updateNum(a);
          this.tableData1 = [this.item1];
          ++this.index;
        } catch (s) {
          this.$message.error("获取数据失败");
        }
      } else {
        this.$message.warning("宝贝id不能为空！");
      }
    },
    updateNum(t) {
      ++this.item1.zd.zds.success;
      if (t.标题_字符长度.isok) {
        ++this.item1.bt.zfcd.success.num;
      } else {
        ++this.item1.bt.zfcd.fail.num;
      }
      if (t.标题_不含特殊符号.isok) {
        ++this.item1.bt.tszf.success.num;
      } else {
        ++this.item1.bt.tszf.fail.num;
      }
      if (t.标题_空格.isok) {
        ++this.item1.bt.cfc.success.num;
      } else {
        ++this.item1.bt.cfc.fail.num;
      }
      if (t.标题_重复词.isok) {
        ++this.item1.bt.kgs.success.num;
      } else {
        ++this.item1.bt.kgs.fail.num;
      }
      if (t.主图数量.isok) {
        ++this.item1.zt.sl.success.num;
      } else {
        ++this.item1.zt.sl.fail.num;
      }
      if (t.含主图小视频.isok) {
        ++this.item1.zt.xsp.success.num;
      } else {
        ++this.item1.zt.xsp.fail.num;
      }
      if (t.主图_重复图.isok) {
        ++this.item1.zt.cft.success.num;
      } else {
        ++this.item1.zt.cft.fail.num;
      }
      if (t.详情图片数量.isok) {
        ++this.item1.xptp.sl.success.num;
      } else {
        ++this.item1.xptp.sl.fail.num;
      }
      if (t.好评标签.isok) {
        ++this.item1.pj.hpsl.success.num;
      } else {
        ++this.item1.pj.hpsl.fail.num;
      }
      if (t.差评标签.isok) {
        ++this.item1.pj.cpsl.success.num;
      } else {
        ++this.item1.pj.cpsl.fail.num;
      }
    },
    async getProductInfoImg(t) {
      try {
        const e = await new Promise((e) => {
          (0, o.ML)(
            "mtop.taobao.detail.getdesc",
            "6.0",
            {
              ft: "t",
              id: t.id,
              type: "0",
            },
            (t) => {
              e(t);
            },
          );
        });
        return e;
      } catch (e) {
        throw e;
      }
    },
    getVideoDurationFromURL(t, e) {
      const s = document.createElement("video");
      s.src = t;
      s.addEventListener("loadedmetadata", function () {
        if (s.readyState >= 2) {
          e(s.duration);
        } else {
          e(null);
        }
      });
      s.addEventListener("error", function () {
        e(null);
      });
      document.body.appendChild(s);
      s.pause();
    },
    getImageResolution(t, e) {
      const s = new Image();
      s.onload = function () {
        e(s.width, s.height);
      };
      s.onerror = function () {
        e(null, null);
      };
      s.src = t;
    },
    isWhiteBackground(t, e) {
      const s = new Image();
      s.onload = function () {
        const t = document.createElement("canvas");
        const i = t.getContext("2d");
        t.width = s.width;
        t.height = s.height;
        i.drawImage(s, 0, 0, s.width, s.height);
        const a = i.getImageData(0, 0, 100, 100);
        const o = a.data;
        let n = 0;
        for (let e = 0; e < o.length; e += 4) {
          if (o[e] > 240 && o[e + 1] > 240 && o[e + 2] > 240) {
            n++;
          }
        }
        const r = 0.2;
        const l = n / ((a.width * a.height * 4) / 4) >= r;
        e(l);
      };
      s.onerror = function () {
        e(false, "Failed to load image");
      };
      s.crossOrigin = "Anonymous";
      s.src = t;
    },
    findSpecialCharacters(t) {
      const e = /[!@#$%^&*()_+\-=[]{}|;':"\\,.<>?~`]/g;
      const s = t.match(e) || [];
      return s.join("");
    },
    hasSpaces(t) {
      return t.includes(" ");
    },
    hasDuplicateWords(t) {
      const e = t.replace(/[\W_]+/g, " ").toLowerCase();
      const s = e.split(/\s+/);
      const i = new Set();
      for (const a of s) {
        if (a && i.has(a)) {
          return true;
        }
        i.add(a);
      }
      return false;
    },
    getUtf8ByteLength(t) {
      let e = t.length;
      for (let s = 0; s < t.length; s++) {
        const i = t.charCodeAt(s);
        if (i > 127 && i <= 2047) {
          e += 1;
        } else if (i > 2047 && i <= 65535) {
          e += 2;
        }
        if (i >= 55296 && i <= 57343) {
          s++;
        }
      }
      return e;
    },
    async onSubmit2() {
      for (let t = this.index; t < this.shopList.length; t++) {
        let e = this.shopList[t].itemId;
        let s = await this.getData(e);
        if (s == "hk") {
          break;
        }
      }
    },
    async getListTagClouds(t) {
      try {
        const e = `https://dsr-rate.tmall.com/listTagClouds.htm?itemId=${t}&isAll=true`;
        const s = await n.default.fetch(e, {
          method: "GET",
          credentials: "include",
        });
        if (!s || !s.data) {
          return [];
        }
        let i = this.removeOuterParentheses(s.data);
        let a = JSON.parse(i);
        return a.tags.tagClouds || [];
      } catch (e) {
        return [];
      }
    },
    removeOuterParentheses(t) {
      if (typeof t != "string") {
        return JSON.stringify(t);
      }
      let e = t.indexOf("(");
      let s = t.lastIndexOf(")");
      return t.slice(e + 1, s);
    },
    getMatch(t, e) {
      const s = e.match(t);
      if (s) {
        return s[1];
      } else {
        return "";
      }
    },
  },
};
var M = A;
var O = (0, h.A)(M, i, a, false, null, "96698480", null);
var N = O.exports;

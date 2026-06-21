require.d(exports, {
  A: function () {
    return d;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        title: "违规词检测",
        visible: t.visible,
        width: "800px",
        "close-on-click-modal": false,
        draggable: true,
        "show-clear-cache": true,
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
          staticClass: "violation-content",
        },
        [
          t.violationList.length !== 0 || t.loading
            ? t._e()
            : e("el-alert", {
                attrs: {
                  title: "未检测到违规词",
                  type: "success",
                  closable: false,
                  "show-icon": "",
                },
              }),
          t.violationList.length > 0
            ? e(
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
                  staticStyle: {
                    width: "100%",
                  },
                  attrs: {
                    data: t.violationList,
                    border: "",
                    size: "mini",
                  },
                },
                [
                  e("el-table-column", {
                    attrs: {
                      type: "index",
                      label: "序号",
                      width: "60",
                      align: "center",
                    },
                  }),
                  e("el-table-column", {
                    attrs: {
                      prop: "word",
                      label: "违规词",
                      "min-width": "150",
                    },
                  }),
                  e("el-table-column", {
                    attrs: {
                      prop: "type",
                      label: "类型",
                      width: "120",
                      align: "center",
                    },
                    scopedSlots: t._u(
                      [
                        {
                          key: "default",
                          fn: function (s) {
                            return [
                              e(
                                "el-tag",
                                {
                                  attrs: {
                                    type: t.getTypeColor(s.row.type),
                                    size: "mini",
                                  },
                                },
                                [t._v(" " + t._s(s.row.type) + " ")],
                              ),
                            ];
                          },
                        },
                      ],
                      null,
                      false,
                      3589221866,
                    ),
                  }),
                  e("el-table-column", {
                    attrs: {
                      prop: "level",
                      label: "严重程度",
                      width: "100",
                      align: "center",
                    },
                    scopedSlots: t._u(
                      [
                        {
                          key: "default",
                          fn: function (s) {
                            return [
                              e(
                                "el-tag",
                                {
                                  attrs: {
                                    type: t.getLevelColor(s.row.level),
                                    size: "mini",
                                  },
                                },
                                [t._v(" " + t._s(s.row.level) + " ")],
                              ),
                            ];
                          },
                        },
                      ],
                      null,
                      false,
                      2589012996,
                    ),
                  }),
                  e("el-table-column", {
                    attrs: {
                      prop: "suggestion",
                      label: "建议",
                      "min-width": "200",
                    },
                  }),
                ],
                1,
              )
            : t._e(),
          t.violationList.length > 0
            ? e(
                "div",
                {
                  staticClass: "violation-tips",
                },
                [
                  e("h4", [t._v("处理建议：")]),
                  e("ul", [
                    e("li", [t._v("请尽快修改或删除违规词汇")]),
                    e("li", [t._v("高风险违规词可能导致商品下架")]),
                    e("li", [t._v("建议使用相近的合规词汇替代")]),
                  ]),
                ],
              )
            : t._e(),
        ],
        1,
      ),
      e(
        "span",
        {
          staticClass: "dialog-footer",
          attrs: {
            slot: "footer",
          },
          slot: "footer",
        },
        [
          e(
            "el-button",
            {
              attrs: {
                size: "small",
              },
              on: {
                click: t.handleClose,
              },
            },
            [t._v("关闭")],
          ),
          e(
            "el-button",
            {
              attrs: {
                type: "primary",
                size: "small",
                loading: t.loading,
              },
              on: {
                click: t.handleRecheck,
              },
            },
            [t._v(" 重新检测 ")],
          ),
        ],
        1,
      ),
    ],
  );
}
var a = [];
var o = require("./4887.js");
var n = {
  name: "ViolationDialog",
  components: {
    KdDialog: o.A,
  },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    violationList: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    visible: {
      get() {
        return this.value;
      },
      set(t) {
        this.$emit("input", t);
      },
    },
  },
  methods: {
    handleClose() {
      this.visible = false;
    },
    handleRecheck() {
      this.$emit("recheck");
    },
    getTypeColor(t) {
      const e = {
        广告法: "danger",
        敏感词: "warning",
        限制词: "info",
        违禁词: "danger",
      };
      return e[t] || "info";
    },
    getLevelColor(t) {
      const e = {
        高: "danger",
        中: "warning",
        低: "info",
      };
      return e[t] || "info";
    },
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "5a01d8ea", null);
var d = c.exports;

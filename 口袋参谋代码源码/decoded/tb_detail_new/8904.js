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
        title: "词根搜索",
        visible: t.visible,
        width: "900px",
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
          staticClass: "word-root-content",
        },
        [
          e(
            "el-form",
            {
              attrs: {
                inline: "",
                size: "small",
              },
            },
            [
              e(
                "el-form-item",
                {
                  attrs: {
                    label: "搜索词",
                  },
                },
                [
                  e("el-input", {
                    attrs: {
                      placeholder: "请输入要搜索的关键词",
                      clearable: "",
                    },
                    nativeOn: {
                      keyup: function (e) {
                        if (
                          !e.type.indexOf("key") &&
                          t._k(e.keyCode, "enter", 13, e.key, "Enter")
                        ) {
                          return null;
                        } else {
                          return t.handleSearch.apply(null, arguments);
                        }
                      },
                    },
                    model: {
                      value: t.keyword,
                      callback: function (e) {
                        t.keyword = e;
                      },
                      expression: "keyword",
                    },
                  }),
                ],
                1,
              ),
              e(
                "el-form-item",
                [
                  e(
                    "el-button",
                    {
                      attrs: {
                        type: "primary",
                        loading: t.loading,
                      },
                      on: {
                        click: t.handleSearch,
                      },
                    },
                    [t._v(" 搜索 ")],
                  ),
                ],
                1,
              ),
            ],
            1,
          ),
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
              staticStyle: {
                width: "100%",
              },
              attrs: {
                data: t.wordRootList,
                border: "",
                size: "mini",
                height: "400px",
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
                  prop: "keyword",
                  label: "关键词",
                  "min-width": "150",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (s) {
                      return [
                        e(
                          "span",
                          {
                            staticClass: "keyword-text",
                          },
                          [t._v(t._s(s.row.keyword))],
                        ),
                      ];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  prop: "searchVolume",
                  label: "搜索量",
                  width: "100",
                  align: "center",
                  sortable: "",
                },
              }),
              e("el-table-column", {
                attrs: {
                  prop: "competition",
                  label: "竞争度",
                  width: "100",
                  align: "center",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (s) {
                      return [
                        e("el-progress", {
                          attrs: {
                            percentage: s.row.competition,
                            color: t.getCompetitionColor(s.row.competition),
                            "show-text": false,
                          },
                        }),
                        e(
                          "span",
                          {
                            staticStyle: {
                              "font-size": "12px",
                            },
                          },
                          [t._v(t._s(s.row.competition) + "%")],
                        ),
                      ];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  prop: "category",
                  label: "类目",
                  width: "120",
                },
              }),
              e("el-table-column", {
                attrs: {
                  prop: "trend",
                  label: "趋势",
                  width: "80",
                  align: "center",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (s) {
                      return [
                        e("i", {
                          class: t.getTrendIcon(s.row.trend),
                          style: {
                            color: t.getTrendColor(s.row.trend),
                          },
                        }),
                      ];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  label: "操作",
                  width: "100",
                  align: "center",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (s) {
                      return [
                        e(
                          "el-button",
                          {
                            attrs: {
                              type: "text",
                              size: "mini",
                            },
                            on: {
                              click: function (e) {
                                return t.handleCopyKeyword(s.row.keyword);
                              },
                            },
                          },
                          [t._v(" 复制 ")],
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
              staticClass: "word-root-tips",
            },
            [
              e("p", [
                e("i", {
                  staticClass: "el-icon-info",
                }),
                t._v(
                  " 提示：词根搜索可以帮助您找到相关的长尾关键词和热门搜索词",
                ),
              ]),
            ],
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
  name: "WordRootDialog",
  components: {
    KdDialog: o.A,
  },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    wordRootList: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      keyword: "",
    };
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
    handleSearch() {
      if (this.keyword.trim()) {
        this.$emit("search", this.keyword);
      } else {
        this.$message.warning("请输入搜索词");
      }
    },
    handleCopyKeyword(t) {
      const e = document.createElement("textarea");
      e.value = t;
      document.body.appendChild(e);
      e.select();
      document.execCommand("copy");
      document.body.removeChild(e);
      this.$message.success("复制成功");
    },
    getCompetitionColor(t) {
      if (t < 30) {
        return "#67c23a";
      } else if (t < 70) {
        return "#e6a23c";
      } else {
        return "#f56c6c";
      }
    },
    getTrendIcon(t) {
      if (t > 0) {
        return "el-icon-top";
      } else if (t < 0) {
        return "el-icon-bottom";
      } else {
        return "el-icon-minus";
      }
    },
    getTrendColor(t) {
      if (t > 0) {
        return "#f56c6c";
      } else if (t < 0) {
        return "#67c23a";
      } else {
        return "#909399";
      }
    },
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "f9d78b04", null);
var d = c.exports;

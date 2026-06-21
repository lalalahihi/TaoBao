require.d(exports, {
  A: function () {
    return f;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        visible: t.show,
        width: "70%",
        title: "SKU列表",
        draggable: true,
      },
      on: {
        "update:visible": function (e) {
          t.show = e;
        },
        close: t.close,
      },
    },
    [
      e(
        "div",
        {
          staticClass: "dialog-content",
        },
        [
          e(
            "div",
            {
              staticClass: "operation-bar mgb10",
            },
            [
              e(
                "div",
                {
                  staticClass: "df-ac",
                },
                [
                  e(
                    "el-popover",
                    {
                      attrs: {
                        placement: "bottom",
                        title: "",
                        width: "500",
                        trigger: "manual",
                      },
                      model: {
                        value: t.popoverVisible,
                        callback: function (e) {
                          t.popoverVisible = e;
                        },
                        expression: "popoverVisible",
                      },
                    },
                    [
                      e("div", [
                        e(
                          "div",
                          {
                            staticClass: "df-ac fsb mgb10",
                          },
                          [
                            e(
                              "div",
                              {
                                staticStyle: {
                                  "font-size": "16px",
                                  "font-weight": "bold",
                                },
                              },
                              [t._v("设置计算公式")],
                            ),
                            e("i", {
                              staticClass: "el-icon-close cp",
                              staticStyle: {
                                "font-size": "18px",
                              },
                              on: {
                                click: function (e) {
                                  t.popoverVisible = false;
                                },
                              },
                            }),
                          ],
                        ),
                        e(
                          "div",
                          {
                            staticClass: "df-ac mgb10",
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "mgr10",
                              },
                              [t._v("计算公式")],
                            ),
                            e("el-input", {
                              staticClass: "mgr10",
                              staticStyle: {
                                width: "300px",
                              },
                              attrs: {
                                size: "mini",
                              },
                              model: {
                                value: t.str,
                                callback: function (e) {
                                  t.str = e;
                                },
                                expression: "str",
                              },
                            }),
                            e(
                              "el-button",
                              {
                                attrs: {
                                  size: "mini",
                                  type: "primary",
                                },
                                on: {
                                  click: t.setCalcPrice,
                                },
                              },
                              [t._v("计算价格")],
                            ),
                          ],
                          1,
                        ),
                        e(
                          "div",
                          {
                            staticStyle: {
                              padding: "10px",
                              background: "#f7f8fa",
                            },
                          },
                          [
                            e(
                              "div",
                              {
                                staticStyle: {
                                  color: "#333",
                                  "font-weight": "600",
                                },
                              },
                              [t._v("公式说明")],
                            ),
                            e(
                              "div",
                              {
                                staticClass: "mgb20",
                              },
                              [t._v("支持括号(),加+,减-,乘*,除/")],
                            ),
                            e("div", [t._v("举例:")]),
                            e("div", [
                              t._v(
                                "1.实现原价1.2倍再减去1元,公式为：原价*1.2-1",
                              ),
                            ]),
                            e("div", [
                              t._v(
                                "2.实现原价加1元,再乘1.2倍,公式为：(原价+1)*1.2",
                              ),
                            ]),
                            e("div", [
                              t._v(
                                "3.实现原价加10元,再乘1.2倍,再减去3元,公式为：(原价+10)*1.2-3",
                              ),
                            ]),
                          ],
                        ),
                      ]),
                      e(
                        "div",
                        {
                          staticClass: "setting-trigger cp",
                          attrs: {
                            slot: "reference",
                          },
                          on: {
                            click: function (e) {
                              e.stopPropagation();
                              return t.togglePopover.apply(null, arguments);
                            },
                          },
                          slot: "reference",
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-setting",
                          }),
                          t._v(" 价格设置 "),
                        ],
                      ),
                    ],
                  ),
                  e("el-input", {
                    staticStyle: {
                      width: "180px",
                    },
                    attrs: {
                      size: "mini",
                      readonly: "",
                      placeholder: "计算公式",
                    },
                    model: {
                      value: t.str,
                      callback: function (e) {
                        t.str = e;
                      },
                      expression: "str",
                    },
                  }),
                ],
                1,
              ),
              e("copy-btn", {
                staticClass: "copy-button",
                attrs: {
                  list: t.selectArr,
                  "field-arr": t.fieldArrData,
                  "check-fields": t.checkFieldsData,
                  check: true,
                },
              }),
            ],
            1,
          ),
        ],
      ),
      e(
        "el-table",
        {
          staticStyle: {
            width: "100%",
          },
          attrs: {
            data: t.tableData,
            height: "400px",
            "header-cell-style": {
              backgroundColor: "#f5f7fa",
              color: "#606266",
            },
          },
          on: {
            "selection-change": t.handleSelectionChangeFn,
          },
        },
        [
          e("el-table-column", {
            attrs: {
              type: "selection",
              width: "50",
              fixed: "left",
            },
          }),
          e("el-table-column", {
            attrs: {
              label: "序号",
              type: "index",
              width: "60",
              fixed: "left",
            },
          }),
          e("el-table-column", {
            attrs: {
              label: "SKU名称",
              prop: "skuName",
              "min-width": "350",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    e(
                      "div",
                      {
                        staticClass: "df-ac",
                      },
                      [
                        s.row.img
                          ? e("img", {
                              staticStyle: {
                                height: "52px",
                                width: "52px",
                                "object-fit": "cover",
                                "border-radius": "4px",
                                "margin-right": "8px",
                              },
                              attrs: {
                                src: s.row.img,
                                alt: "",
                              },
                            })
                          : t._e(),
                        e(
                          "div",
                          {
                            staticClass: "sku-info",
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "sku-name",
                              },
                              [t._v(t._s(s.row.skuName))],
                            ),
                            e(
                              "div",
                              {
                                staticClass: "sku-id",
                              },
                              [
                                t._v(
                                  "SKU ID: " +
                                    t._s(s.row.skuId || s.row.goodId || "--"),
                                ),
                              ],
                            ),
                          ],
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
              label: "价格",
              width: "120",
              align: "center",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (e) {
                  return [
                    t._v(
                      " " +
                        t._s(
                          e.row.discountPrice && e.row.discountPrice !== "--"
                            ? "￥" + e.row.discountPrice
                            : "￥" + e.row.price,
                        ) +
                        " ",
                    ),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              prop: "calcPrice",
              label: "计算价格",
              width: "120",
              align: "center",
            },
          }),
          e("el-table-column", {
            attrs: {
              prop: "stock",
              label: "库存",
              width: "100",
              align: "center",
            },
          }),
        ],
        1,
      ),
    ],
    1,
  );
}
var a = [];
function o() {
  var t = this;
  var e = t._self._c;
  return e(
    "el-dropdown",
    {
      attrs: {
        size: "mini",
      },
      on: {
        command: t.handleCommand,
      },
    },
    [
      e(
        "el-button",
        {
          attrs: {
            type: "primary",
            size: "mini",
          },
        },
        [
          t._v(" 复制导出 "),
          e("i", {
            staticClass: "el-icon-arrow-down el-icon--right",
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
                command: "copy",
              },
            },
            [
              e("i", {
                staticClass: "el-icon-document-copy",
                staticStyle: {
                  "margin-right": "5px",
                },
              }),
              t._v("复制 "),
            ],
          ),
          e(
            "el-dropdown-item",
            {
              attrs: {
                command: "exportTxt",
              },
            },
            [
              e("i", {
                staticClass: "el-icon-document",
                staticStyle: {
                  "margin-right": "5px",
                },
              }),
              t._v("导出文本 "),
            ],
          ),
          e(
            "el-dropdown-item",
            {
              attrs: {
                command: "exportExcel",
              },
            },
            [
              e("i", {
                staticClass: "el-icon-document",
                staticStyle: {
                  "margin-right": "5px",
                },
              }),
              t._v("导出Excel "),
            ],
          ),
          e(
            "el-dropdown-item",
            {
              attrs: {
                command: "exportCsv",
              },
            },
            [
              e("i", {
                staticClass: "el-icon-document",
                staticStyle: {
                  "margin-right": "5px",
                },
              }),
              t._v("导出CSV "),
            ],
          ),
        ],
        1,
      ),
    ],
    1,
  );
}
var n = [];
require("./4114.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var r = {
  name: "CopyBtn",
  props: {
    list: {
      type: Array,
      default: () => [],
    },
    fieldArr: {
      type: Array,
      default: () => [],
    },
    checkFields: {
      type: Array,
      default: () => [],
    },
    check: {
      type: Boolean,
      default: true,
    },
  },
  methods: {
    handleCommand(t) {
      switch (t) {
        case "copy":
          this.copyData();
          break;
        case "exportTxt":
          this.exportTxt();
          break;
        case "exportExcel":
          this.exportExcel();
          break;
        case "exportCsv":
          this.exportCsv();
          break;
      }
    },
    getExportFields() {
      let t = [];
      let e = [];
      const s = {
        skuName: {
          label: "SKU名称",
          field: "skuName",
        },
        goodId: {
          label: "商品ID",
          field: "goodId",
        },
        price: {
          label: "原价",
          field: "price",
        },
        calcPrice: {
          label: "计算价格",
          field: "calcPrice",
        },
        stock: {
          label: "库存",
          field: "stock",
        },
      };
      if (this.checkFields && this.checkFields.length > 0) {
        this.checkFields.forEach((i) => {
          const a = this.fieldArr.find((t) => t.code === i);
          if (a) {
            t.push(a.label);
            e.push(i);
          } else if (s[i]) {
            t.push(s[i].label);
            e.push(i);
          }
        });
      } else {
        Object.entries(s).forEach(([s, i]) => {
          t.push(i.label);
          e.push(s);
        });
      }
      return {
        headers: t,
        fields: e,
      };
    },
    copyData() {
      if (!this.list.length) {
        this.$message.warning("没有数据可复制");
        return;
      }
      const { headers: t, fields: e } = this.getExportFields();
      let s = t.join("\t") + "\n";
      this.list.forEach((t) => {
        const i = e.map((e) => t[e] || "").join("\t");
        s += i + "\n";
      });
      const i = document.createElement("textarea");
      i.value = s;
      document.body.appendChild(i);
      i.select();
      document.execCommand("copy");
      document.body.removeChild(i);
      this.$message.success(`已复制${this.list.length}条数据`);
    },
    exportTxt() {
      if (!this.list.length) {
        this.$message.warning("没有数据可导出");
        return;
      }
      const { headers: t, fields: e } = this.getExportFields();
      let s = t.join("\t") + "\n";
      this.list.forEach((t) => {
        const i = e.map((e) => t[e] || "").join("\t");
        s += i + "\n";
      });
      const i = new Blob([s], {
        type: "text/plain;charset=utf-8",
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(i);
      a.download = `SKU列表_${new Date().getTime()}.txt`;
      a.click();
      URL.revokeObjectURL(a.href);
      this.$message.success("导出成功");
    },
    exportExcel() {
      if (!this.list.length) {
        this.$message.warning("没有数据可导出");
        return;
      }
      const { headers: t, fields: e } = this.getExportFields();
      let s = '<html xmlns:x="urn:schemas-microsoft-com:office:excel">';
      s += '<head><meta charset="UTF-8"></head>';
      s += '<body><table border="1">';
      s += "<tr>";
      t.forEach((t) => {
        s += `<th>${t}</th>`;
      });
      s += "</tr>";
      this.list.forEach((t) => {
        s += "<tr>";
        e.forEach((e) => {
          s += `<td>${t[e] || ""}</td>`;
        });
        s += "</tr>";
      });
      s += "</table></body></html>";
      const i = new Blob([s], {
        type: "application/vnd.ms-excel",
      });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(i);
      a.download = `SKU列表_${new Date().getTime()}.xls`;
      a.click();
      URL.revokeObjectURL(a.href);
      this.$message.success("导出Excel成功");
    },
    exportCsv() {
      if (!this.list.length) {
        this.$message.warning("没有数据可导出");
        return;
      }
      const { headers: t, fields: e } = this.getExportFields();
      const s = "﻿";
      let i = s + t.join(",") + "\n";
      this.list.forEach((t) => {
        const s = e.map((e) => {
          const s = t[e] || "";
          if (s.toString().includes(",")) {
            return `"${s}"`;
          } else {
            return s;
          }
        });
        i += s.join(",") + "\n";
      });
      const a = new Blob([i], {
        type: "text/csv;charset=utf-8",
      });
      const o = document.createElement("a");
      o.href = URL.createObjectURL(a);
      o.download = `SKU列表_${new Date().getTime()}.csv`;
      o.click();
      URL.revokeObjectURL(o.href);
      this.$message.success("导出CSV成功");
    },
  },
};
var l = r;
var c = require("./845.js");
var d = (0, c.A)(l, o, n, false, null, null, null);
var u = d.exports;
var p = require("./4887.js");
var h = {
  name: "CopySkuDialog",
  components: {
    CopyBtn: u,
    KdDialog: p.A,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    tableData: {
      type: Array,
      default: () => [],
    },
    fieldArrData: {
      type: Array,
      default: () => [],
    },
    checkFieldsData: {
      type: Array,
      default: () => [],
    },
    str: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      popoverVisible: false,
      selectArr: [],
    };
  },
  computed: {
    show: {
      get() {
        return this.visible;
      },
      set(t) {
        this.$emit("update:visible", t);
      },
    },
  },
  methods: {
    close() {
      this.$emit("update:visible", false);
    },
    handleSelectionChangeFn(t) {
      this.selectArr = t;
    },
    setCalcPrice() {
      if (this.str) {
        this.$emit("setCalcPrice", this.str);
        this.popoverVisible = false;
      } else {
        this.$message.warning("请输入计算公式");
      }
    },
    togglePopover() {
      this.popoverVisible = !this.popoverVisible;
    },
  },
};
var g = h;
var m = (0, c.A)(g, i, a, false, null, "9d71042e", null);
var f = m.exports;

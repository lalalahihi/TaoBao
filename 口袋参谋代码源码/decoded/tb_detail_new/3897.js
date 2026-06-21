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
        visible: t.show,
        width: "85%",
        "append-to-body": "",
        title: "",
        "body-style": {
          padding: "15px",
        },
        "custom-class": "sku-preview-dialog",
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
          staticClass: "dialog-header",
          attrs: {
            slot: "title",
          },
          slot: "title",
        },
        [
          e(
            "span",
            {
              staticClass: "dialog-title",
            },
            [t._v("SKU预览")],
          ),
        ],
      ),
      e(
        "div",
        {
          staticClass: "dialog-content",
        },
        [
          t.showNotice
            ? e(
                "div",
                {
                  staticClass: "important-notice",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "notice-content",
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-warning",
                        staticStyle: {
                          color: "#e6a23c",
                          "margin-right": "8px",
                        },
                      }),
                      e(
                        "span",
                        {
                          staticClass: "notice-text",
                        },
                        [
                          t._v(
                            " 【重要提醒】您须确保，应当合法合规使用插件提供的服务，不侵犯第三方的任何合法权利。如因您的不当使用行为造成第三方权益受损，您将依法承担相应法律责任。 ",
                          ),
                        ],
                      ),
                      e("i", {
                        staticClass: "el-icon-close notice-close",
                        attrs: {
                          title: "关闭提醒",
                        },
                        on: {
                          click: t.closeNotice,
                        },
                      }),
                    ],
                  ),
                ],
              )
            : t._e(),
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
                    "el-button-group",
                    {
                      staticStyle: {
                        "margin-right": "15px",
                      },
                    },
                    [
                      e(
                        "el-button",
                        {
                          attrs: {
                            size: "mini",
                            type: t.viewMode === "grid" ? "primary" : "default",
                          },
                          on: {
                            click: function (e) {
                              t.viewMode = "grid";
                            },
                          },
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-menu",
                          }),
                          t._v(" 网格 "),
                        ],
                      ),
                      e(
                        "el-button",
                        {
                          attrs: {
                            size: "mini",
                            type:
                              t.viewMode === "table" ? "primary" : "default",
                          },
                          on: {
                            click: function (e) {
                              t.viewMode = "table";
                            },
                          },
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-s-grid",
                          }),
                          t._v(" 表格 "),
                        ],
                      ),
                    ],
                    1,
                  ),
                  e(
                    "el-input",
                    {
                      staticStyle: {
                        width: "200px",
                        "margin-right": "10px",
                      },
                      attrs: {
                        size: "mini",
                        placeholder: "搜索SKU...",
                      },
                      model: {
                        value: t.searchText,
                        callback: function (e) {
                          t.searchText = e;
                        },
                        expression: "searchText",
                      },
                    },
                    [
                      e("i", {
                        staticClass: "el-input__icon el-icon-search",
                        attrs: {
                          slot: "prefix",
                        },
                        slot: "prefix",
                      }),
                    ],
                  ),
                  e(
                    "el-select",
                    {
                      staticStyle: {
                        width: "120px",
                        "margin-right": "10px",
                      },
                      attrs: {
                        size: "mini",
                        placeholder: "排序方式",
                      },
                      model: {
                        value: t.sortBy,
                        callback: function (e) {
                          t.sortBy = e;
                        },
                        expression: "sortBy",
                      },
                    },
                    [
                      e("el-option", {
                        attrs: {
                          label: "原价升序",
                          value: "price_asc",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "原价降序",
                          value: "price_desc",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "库存升序",
                          value: "stock_asc",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "库存降序",
                          value: "stock_desc",
                        },
                      }),
                    ],
                    1,
                  ),
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "mini",
                        type: "primary",
                      },
                      on: {
                        click: t.exportSku,
                      },
                    },
                    [t._v("导出数据")],
                  ),
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "mini",
                        type: "success",
                        loading: t.downloadingImages,
                      },
                      on: {
                        click: t.downloadImages,
                      },
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-download",
                      }),
                      t._v(" 下载图片 "),
                    ],
                  ),
                ],
                1,
              ),
              e(
                "div",
                {
                  staticClass: "df-ac",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "info-text",
                    },
                    [t._v("共 " + t._s(t.filteredTableData.length) + " 个SKU")],
                  ),
                ],
              ),
            ],
          ),
          t.viewMode === "grid"
            ? e(
                "div",
                {
                  staticClass: "sku-grid-container",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "sku-grid",
                    },
                    t._l(t.filteredTableData, function (s, i) {
                      return e(
                        "div",
                        {
                          key: s.skuId || i,
                          staticClass: "sku-card",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "sku-image",
                            },
                            [
                              e("img", {
                                attrs: {
                                  src: s.img || s.image || t.defaultSkuImage,
                                  alt: "",
                                },
                              }),
                              e(
                                "div",
                                {
                                  staticClass: "sku-index",
                                },
                                [t._v(t._s(i + 1))],
                              ),
                            ],
                          ),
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
                                  attrs: {
                                    title: s.skuName,
                                  },
                                },
                                [t._v(t._s(s.skuName || "未知SKU"))],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "sku-price",
                                },
                                [
                                  e(
                                    "span",
                                    {
                                      staticClass: "price-label",
                                    },
                                    [t._v("原价：")],
                                  ),
                                  e(
                                    "span",
                                    {
                                      staticClass: "price-value",
                                    },
                                    [t._v("¥" + t._s(s.price || "--"))],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "sku-discount-price",
                                },
                                [
                                  e(
                                    "span",
                                    {
                                      staticClass: "price-label",
                                    },
                                    [t._v("卷后价：")],
                                  ),
                                  e(
                                    "span",
                                    {
                                      staticClass: "discount-price-value",
                                    },
                                    [t._v("¥" + t._s(s.discountPrice || "--"))],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "sku-stock",
                                },
                                [
                                  e(
                                    "span",
                                    {
                                      staticClass: "stock-label",
                                    },
                                    [t._v("库存：")],
                                  ),
                                  e(
                                    "span",
                                    {
                                      staticClass: "stock-value",
                                      class: {
                                        "low-stock": s.stock < 10,
                                      },
                                    },
                                    [t._v(" " + t._s(s.stock || "--") + " ")],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "sku-id",
                                },
                                [
                                  e(
                                    "span",
                                    {
                                      staticClass: "id-label",
                                    },
                                    [t._v("SKU ID：")],
                                  ),
                                  e(
                                    "span",
                                    {
                                      staticClass: "id-value",
                                    },
                                    [t._v(t._s(s.skuId || s.goodId || "--"))],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "sku-specs",
                                },
                                t._l(s.attributesList, function (i, a) {
                                  if (
                                    s.attributesList &&
                                    s.attributesList.length
                                  ) {
                                    return e(
                                      "div",
                                      {
                                        key: a,
                                        staticClass: "spec-item",
                                      },
                                      [
                                        e(
                                          "span",
                                          {
                                            staticClass: "spec-label",
                                          },
                                          [t._v(t._s(i.name) + ":")],
                                        ),
                                        e(
                                          "span",
                                          {
                                            staticClass: "spec-value",
                                          },
                                          [t._v(t._s(i.value))],
                                        ),
                                      ],
                                    );
                                  } else {
                                    return t._e();
                                  }
                                }),
                                0,
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "sku-actions",
                            },
                            [
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.copySkuInfo(s);
                                    },
                                  },
                                },
                                [t._v("复制")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "success",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.viewDetail(s);
                                    },
                                  },
                                },
                                [t._v("详情")],
                              ),
                            ],
                            1,
                          ),
                        ],
                      );
                    }),
                    0,
                  ),
                ],
              )
            : e(
                "el-table",
                {
                  staticStyle: {
                    width: "100%",
                  },
                  attrs: {
                    data: t.filteredTableData,
                    height: "calc(100% - 60px)",
                    "header-cell-style": {
                      backgroundColor: "#f5f7fa",
                      color: "#606266",
                    },
                  },
                },
                [
                  e("el-table-column", {
                    attrs: {
                      label: "序号",
                      type: "index",
                      width: "60",
                      fixed: "left",
                    },
                    scopedSlots: t._u([
                      {
                        key: "default",
                        fn: function (e) {
                          return [t._v(" " + t._s(e.$index + 1) + " ")];
                        },
                      },
                    ]),
                  }),
                  e("el-table-column", {
                    attrs: {
                      label: "SKU信息",
                      "min-width": "350",
                      fixed: "left",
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
                                s.row.img || s.row.image
                                  ? e("img", {
                                      staticStyle: {
                                        height: "52px",
                                        width: "52px",
                                        "object-fit": "cover",
                                        "border-radius": "4px",
                                        "margin-right": "8px",
                                      },
                                      attrs: {
                                        src:
                                          s.row.img ||
                                          s.row.image ||
                                          t.defaultSkuImage,
                                        alt: "",
                                      },
                                    })
                                  : t._e(),
                                e(
                                  "div",
                                  {
                                    staticClass: "sku-info-table",
                                  },
                                  [
                                    e(
                                      "div",
                                      {
                                        staticClass: "sku-name",
                                      },
                                      [t._v(t._s(s.row.skuName || "未知SKU"))],
                                    ),
                                    e(
                                      "div",
                                      {
                                        staticClass: "sku-specs",
                                      },
                                      t._l(
                                        s.row.attributesList,
                                        function (i, a) {
                                          if (
                                            s.row.attributesList &&
                                            s.row.attributesList.length
                                          ) {
                                            return e(
                                              "div",
                                              {
                                                key: a,
                                                staticClass: "spec-item-small",
                                              },
                                              [
                                                e(
                                                  "span",
                                                  {
                                                    staticClass:
                                                      "spec-label-small",
                                                  },
                                                  [t._v(t._s(i.name) + ":")],
                                                ),
                                                e(
                                                  "span",
                                                  {
                                                    staticClass:
                                                      "spec-value-small",
                                                  },
                                                  [t._v(t._s(i.value))],
                                                ),
                                              ],
                                            );
                                          } else {
                                            return t._e();
                                          }
                                        },
                                      ),
                                      0,
                                    ),
                                    e(
                                      "div",
                                      {
                                        staticClass: "sku-id-small",
                                      },
                                      [
                                        t._v(
                                          "SKU ID: " +
                                            t._s(
                                              s.row.skuId ||
                                                s.row.goodId ||
                                                "--",
                                            ),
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
                      label: "原价",
                      prop: "price",
                      width: "100",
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
                                staticClass: "price-text",
                              },
                              [t._v("¥" + t._s(s.row.price || "--"))],
                            ),
                          ];
                        },
                      },
                    ]),
                  }),
                  e("el-table-column", {
                    attrs: {
                      label: "卷后价",
                      prop: "discountPrice",
                      width: "100",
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
                                staticClass: "discount-price-text",
                              },
                              [t._v("¥" + t._s(s.row.discountPrice || "--"))],
                            ),
                          ];
                        },
                      },
                    ]),
                  }),
                  e("el-table-column", {
                    attrs: {
                      label: "库存",
                      prop: "stock",
                      width: "100",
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
                                class: {
                                  "low-stock": s.row.stock < 10,
                                },
                              },
                              [t._v(" " + t._s(s.row.stock || "--") + " ")],
                            ),
                          ];
                        },
                      },
                    ]),
                  }),
                  e("el-table-column", {
                    attrs: {
                      label: "规格属性",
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
                                staticClass: "specs-container",
                              },
                              t._l(s.row.specs, function (s, i) {
                                return e(
                                  "span",
                                  {
                                    key: i,
                                    staticClass: "spec-tag",
                                  },
                                  [t._v(" " + t._s(s) + " ")],
                                );
                              }),
                              0,
                            ),
                          ];
                        },
                      },
                    ]),
                  }),
                  e("el-table-column", {
                    attrs: {
                      label: "操作",
                      width: "140",
                      fixed: "right",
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
                                  size: "mini",
                                  type: "primary",
                                },
                                on: {
                                  click: function (e) {
                                    return t.copySkuInfo(s.row);
                                  },
                                },
                              },
                              [t._v("复制")],
                            ),
                            e(
                              "el-button",
                              {
                                attrs: {
                                  size: "mini",
                                  type: "success",
                                },
                                on: {
                                  click: function (e) {
                                    return t.viewDetail(s.row);
                                  },
                                },
                              },
                              [t._v("详情")],
                            ),
                          ];
                        },
                      },
                    ]),
                  }),
                ],
                1,
              ),
        ],
        1,
      ),
    ],
  );
}
var a = [];
require("./4114.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var o = require("./4887.js");
var n = {
  name: "SkuPreviewDialog",
  components: {
    KdDialog: o.A,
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
    productId: {
      type: String,
      default: "",
    },
    productTitle: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      searchText: "",
      sortBy: "price_asc",
      viewMode: "grid",
      showNotice: true,
      downloadingImages: false,
      defaultSkuImage:
        "https://cdn.lipinduihuan.com/v2_build/assets/images/tb_detail/default-sku.png",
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
    filteredTableData() {
      let t = [...this.tableData];
      if (this.searchText) {
        t = t.filter(
          (t) =>
            (t.skuName || "")
              .toLowerCase()
              .includes(this.searchText.toLowerCase()) ||
            (t.skuId || "").toString().includes(this.searchText) ||
            (t.goodId || "").toString().includes(this.searchText),
        );
      }
      t.sort((t, e) => {
        switch (this.sortBy) {
          case "price_asc":
            return (parseFloat(t.price) || 0) - (parseFloat(e.price) || 0);
          case "price_desc":
            return (parseFloat(e.price) || 0) - (parseFloat(t.price) || 0);
          case "stock_asc":
            return (parseInt(t.stock) || 0) - (parseInt(e.stock) || 0);
          case "stock_desc":
            return (parseInt(e.stock) || 0) - (parseInt(t.stock) || 0);
          default:
            return 0;
        }
      });
      return t.map((t) => ({
        ...t,
        specs: this.formatSpecs(t),
      }));
    },
  },
  methods: {
    close() {
      this.$emit("update:visible", false);
      this.resetDialog();
    },
    resetDialog() {
      this.searchText = "";
      this.sortBy = "price_asc";
      this.viewMode = "grid";
      this.showNotice = true;
      this.downloadingImages = false;
    },
    closeNotice() {
      this.showNotice = false;
    },
    formatSpecs(t) {
      const e = [];
      if (t.attributesList && t.attributesList.length) {
        t.attributesList.forEach((t) => {
          e.push(`${t.name}: ${t.value}`);
        });
      } else {
        if (t.properties) {
          Object.values(t.properties).forEach((t) => {
            if (t && t.name && t.value) {
              e.push(`${t.name}: ${t.value}`);
            }
          });
        }
        if (t.skuAttr) {
          e.push(...t.skuAttr);
        }
        if (t.attributes) {
          Object.entries(t.attributes).forEach(([t, s]) => {
            e.push(`${t}: ${s}`);
          });
        }
      }
      if (e.length) {
        return e;
      } else {
        return ["默认规格"];
      }
    },
    copySkuInfo(t) {
      let e = `SKU名称: ${t.skuName || "未知SKU"}\nSKU ID: ${t.skuId || "--"}\n商品ID: ${t.goodId || "--"}\n原价: ¥${t.price || "--"}\n卷后价: ¥${t.discountPrice || "--"}\n库存: ${t.stock || "--"}`;
      if (t.attributesList && t.attributesList.length) {
        e += "\n属性信息:";
        t.attributesList.forEach((t) => {
          e += `\n  ${t.name}: ${t.value}`;
        });
      }
      if (t.specs && t.specs.length) {
        e += `\n规格汇总: ${t.specs.join(", ")}`;
      }
      if (t.img || t.image) {
        e += `\n图片链接: ${t.img || t.image}`;
      }
      this.copyToClipboard(e);
      this.$message.success("SKU完整数据已复制到剪贴板");
    },
    viewDetail(t) {
      const e = {
        skuName: t.skuName || "未知SKU",
        skuId: t.skuId || "--",
        goodId: t.goodId || "--",
        price: t.price || "--",
        discountPrice: t.discountPrice || "--",
        stock: t.stock || "--",
        specs: t.specs || [],
        image: t.img || t.image || this.defaultSkuImage,
      };
      this.$alert(
        `<div style="text-align: left;">\n          <p><strong>SKU名称:</strong> ${e.skuName}</p>\n          <p><strong>SKU ID:</strong> ${e.skuId}</p>\n          <p><strong>商品ID:</strong> ${e.goodId}</p>\n          <p><strong>原价:</strong> ¥${e.price}</p>\n          <p><strong>卷后价:</strong> ¥${e.discountPrice}</p>\n          <p><strong>库存:</strong> ${e.stock}</p>\n          <p><strong>规格:</strong> ${e.specs.join(", ")}</p>\n        </div>`,
        "SKU详情",
        {
          dangerouslyUseHTMLString: true,
          confirmButtonText: "确定",
        },
      );
    },
    exportSku() {
      if (!this.filteredTableData.length) {
        this.$message.warning("没有数据可导出");
        return;
      }
      const t = this.filteredTableData.map((t, e) => {
        const s = {
          序号: e + 1,
          SKU名称: t.skuName || "",
          "SKU ID": t.skuId || "",
          商品ID: t.goodId || "",
          原价: t.price || "",
          卷后价: t.discountPrice || "",
          库存: t.stock || "",
        };
        if (t.attributesList && t.attributesList.length) {
          t.attributesList.forEach((t) => {
            s[t.name] = t.value;
          });
        }
        s.规格属性 = t.specs ? t.specs.join(", ") : "";
        return s;
      });
      const e = this.convertToCSV(t);
      const s = new Blob([e], {
        type: "text/csv;charset=utf-8;",
      });
      const i = document.createElement("a");
      const a = URL.createObjectURL(s);
      i.setAttribute("href", a);
      i.setAttribute("download", `SKU预览_${new Date().getTime()}.csv`);
      i.style.visibility = "hidden";
      document.body.appendChild(i);
      i.click();
      document.body.removeChild(i);
      this.$message.success("数据导出成功");
    },
    async downloadImages() {
      if (!this.filteredTableData.length) {
        this.$message.warning("没有SKU图片可下载");
        return;
      }
      const t = [];
      this.filteredTableData.forEach((e, s) => {
        const i = e.img || e.image;
        if (i && i !== this.defaultSkuImage) {
          let a = i;
          if (i.startsWith("//")) {
            a = "https:" + i;
          } else if (i.startsWith("/")) {
            a = "https://img.alicdn.com" + i;
          }
          const o = this.generateSafeFileName(e, s + 1);
          t.push({
            url: a,
            name: o,
          });
        }
      });
      if (t.length) {
        this.downloadingImages = true;
        this.$message.info(`开始下载 ${t.length} 张图片...`);
        try {
          if (!window.JSZip) {
            this.$message.error("缺少压缩库，无法打包下载");
            return;
          }
          const e = new window.JSZip();
          const s = e.folder("SKU图片");
          const i = t.map(async (t, e) => {
            try {
              return new Promise((e, i) => {
                this.getBase64(t.url)
                  .then((i) => {
                    if (i) {
                      const a = t.name
                        .replace(/[<>:"/\\|?*]/g, "_")
                        .substring(0, 100);
                      s.file(a, i.substring(22), {
                        base64: true,
                      });
                      e();
                    } else {
                      e();
                    }
                  })
                  .catch((i) => {
                    if (window.getChrome) {
                      window.getChrome({
                        type: "http_data",
                        data: {
                          requestUrl: t.url,
                          responseType: "blob",
                        },
                        fun: (i) => {
                          if (i.result && i.result.response) {
                            const a = t.name
                              .replace(/[<>:"/\\|?*]/g, "_")
                              .substring(0, 100);
                            s.file(a, i.result.response);
                            e();
                          } else {
                            e();
                          }
                        },
                      });
                    } else {
                      e();
                    }
                  });
              });
            } catch (i) {}
          });
          await Promise.all(i);
          const a = await e.generateAsync({
            type: "blob",
            compression: "DEFLATE",
            compressionOptions: {
              level: 6,
            },
          });
          const o = new Date().getTime();
          let n = "";
          if (this.productId) {
            n += this.productId;
          }
          if (this.productTitle) {
            const t = this.productTitle.substring(0, 20);
            n += n ? `_${t}` : t;
          }
          n += n ? `_SKU图片_${o}.zip` : `SKU图片_${o}.zip`;
          n = n.replace(/[<>:"/\\|?*\s\[\]]/g, "_");
          if (window.saveAs) {
            window.saveAs(a, n);
          } else {
            const t = document.createElement("a");
            const e = URL.createObjectURL(a);
            t.setAttribute("href", e);
            t.setAttribute("download", n);
            t.style.visibility = "hidden";
            document.body.appendChild(t);
            t.click();
            document.body.removeChild(t);
            URL.revokeObjectURL(e);
          }
          this.$message.success(`成功下载 ${t.length} 张SKU图片`);
        } catch (e) {
          this.$message.error("下载图片失败，请重试");
        } finally {
          this.downloadingImages = false;
        }
      } else {
        this.$message.warning("未找到SKU图片");
      }
    },
    generateSafeFileName(t, e) {
      let s = "";
      if (this.productId) {
        s += this.productId;
      }
      if (this.productTitle) {
        const t = this.productTitle.substring(0, 20);
        s += s ? `_${t}` : t;
      }
      s += s ? `_SKU${e}` : `SKU${e}`;
      if (t.attributesList && t.attributesList.length) {
        t.attributesList.forEach((t) => {
          if (t.value) {
            s += `_${t.value}`;
          }
        });
      } else if (t.attributes) {
        Object.values(t.attributes).forEach((t) => {
          if (t) {
            s += `_${t}`;
          }
        });
      }
      if (t.skuId) {
        s += `_${t.skuId}`;
      }
      s = s.replace(/[<>:"/\\|?*\s\[\]]/g, "_").substring(0, 100);
      return s + ".jpg";
    },
    convertToCSV(t) {
      if (!t.length) {
        return "";
      }
      const e = Object.keys(t[0]);
      const s = [
        e.join(","),
        ...t.map((t) => e.map((e) => `"${t[e] || ""}"`).join(",")),
      ].join("\n");
      return "﻿" + s;
    },
    getBase64(t) {
      return new Promise((e, s) => {
        const i = new Image();
        i.crossOrigin = "anonymous";
        i.onload = function () {
          try {
            const t = document.createElement("canvas");
            const s = t.getContext("2d");
            t.width = i.width;
            t.height = i.height;
            s.drawImage(i, 0, 0);
            const a = t.toDataURL("image/png");
            e(a);
          } catch (t) {
            s(t);
          }
        };
        i.onerror = function (t) {
          s(t);
        };
        i.src = t;
      });
    },
    copyToClipboard(t) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(t)
            .then(() => {})
            .catch((e) => {
              this.fallbackCopy(t);
            });
          return;
        }
        if (window.getChrome) {
          window.getChrome({
            type: "copy_text",
            data: {
              text: t,
            },
            fun: (t) => {},
          });
          return;
        }
        this.fallbackCopy(t);
      } catch (e) {
        this.fallbackCopy(t);
      }
    },
    fallbackCopy(t) {
      try {
        const e = document.createElement("textarea");
        e.value = t;
        e.style.position = "fixed";
        e.style.opacity = "0";
        document.body.appendChild(e);
        e.focus();
        e.select();
        document.execCommand("copy");
        document.body.removeChild(e);
      } catch (e) {}
    },
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "758fafe9", null);
var d = c.exports;

require.d(exports, {
  A: function () {
    return E;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "shop-export-wrapper",
    },
    [
      e(
        "div",
        {
          staticClass: "jc-top-btn-text",
          on: {
            click: t.openDialog,
          },
        },
        [t._v(t._s(t.mode === "analysis" ? "店铺分析" : "全店导出"))],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: t.mode === "analysis" ? "店铺分析" : "全店商品导出",
            visible: t.dialogVisible,
            width: "85%",
            top: "5vh",
            "append-to-body": "",
            "custom-class": "shop-export-dialog",
            "close-on-click-modal": false,
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisible = e;
            },
            opened: t.onDialogOpened,
          },
        },
        [
          t.mode === "analysis"
            ? e(
                "div",
                {
                  staticClass: "analysis-layout-container",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "analysis-area",
                    },
                    [
                      e(
                        "el-tabs",
                        {
                          staticClass: "analysis-tabs",
                          attrs: {
                            "tab-position": "top",
                          },
                          on: {
                            "tab-click": t.handleTabClick,
                          },
                          model: {
                            value: t.activeAnalysisTab,
                            callback: function (e) {
                              t.activeAnalysisTab = e;
                            },
                            expression: "activeAnalysisTab",
                          },
                        },
                        [
                          t.pageType !== "newShop"
                            ? e(
                                "el-tab-pane",
                                {
                                  attrs: {
                                    label: "类目分析",
                                    name: "category",
                                  },
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "analysis-content-wrapper",
                                    },
                                    [
                                      e("CategoryAnalysis", {
                                        key:
                                          "category-" +
                                          t.filteredProducts.length,
                                        attrs: {
                                          products: t.filteredProducts,
                                        },
                                      }),
                                    ],
                                    1,
                                  ),
                                ],
                              )
                            : t._e(),
                          e(
                            "el-tab-pane",
                            {
                              attrs: {
                                label: "价格分析",
                                name: "price",
                              },
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "analysis-content-wrapper",
                                },
                                [
                                  e("PriceAnalysis", {
                                    key: "price-" + t.filteredProducts.length,
                                    attrs: {
                                      products: t.filteredProducts,
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                          ),
                          e(
                            "el-tab-pane",
                            {
                              attrs: {
                                label: "销量分析",
                                name: "sales",
                              },
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "analysis-content-wrapper",
                                },
                                [
                                  e("SalesAnalysis", {
                                    key: "sales-" + t.filteredProducts.length,
                                    attrs: {
                                      products: t.filteredProducts,
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                          ),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "toolbar toolbar-fixed",
                    },
                    [
                      e("el-input", {
                        staticClass: "search-input",
                        attrs: {
                          placeholder: "全局搜索",
                          "prefix-icon": "el-icon-search",
                          clearable: "",
                        },
                        on: {
                          input: t.handleSearch,
                        },
                        model: {
                          value: t.searchKeyword,
                          callback: function (e) {
                            t.searchKeyword = e;
                          },
                          expression: "searchKeyword",
                        },
                      }),
                      e(
                        "div",
                        {
                          staticClass: "toolbar-right",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "sort-buttons",
                            },
                            [
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "wangpu_score"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("wangpu_score");
                                    },
                                  },
                                },
                                [t._v(" 综合 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "hotsell_desc"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("hotsell_desc");
                                    },
                                  },
                                },
                                [t._v(" 销量 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "time" ? "primary" : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("time");
                                    },
                                  },
                                },
                                [t._v(" 新品 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "price_desc"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("price_desc");
                                    },
                                  },
                                },
                                [
                                  t._v(" 价格 "),
                                  e("i", {
                                    staticClass: "el-icon-bottom",
                                  }),
                                ],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "price_asc"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("price_asc");
                                    },
                                  },
                                },
                                [
                                  t._v(" 价格 "),
                                  e("i", {
                                    staticClass: "el-icon-top",
                                  }),
                                ],
                              ),
                            ],
                            1,
                          ),
                          e(
                            "div",
                            {
                              staticClass: "toolbar-buttons",
                            },
                            [
                              e(
                                "el-popover",
                                {
                                  attrs: {
                                    placement: "bottom",
                                    width: "550",
                                    trigger: "click",
                                  },
                                  model: {
                                    value: t.showFilterDialog,
                                    callback: function (e) {
                                      t.showFilterDialog = e;
                                    },
                                    expression: "showFilterDialog",
                                  },
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "filter-content-popover",
                                    },
                                    [
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-tip",
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-warning",
                                          }),
                                          e("span", [
                                            t._v(
                                              "当多个条件同时存在时，筛选结果取其交集哦！",
                                            ),
                                          ]),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-item",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-label",
                                            },
                                            [t._v("标题")],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-control",
                                            },
                                            [
                                              e(
                                                "el-radio-group",
                                                {
                                                  attrs: {
                                                    size: "small",
                                                  },
                                                  model: {
                                                    value:
                                                      t.filterSettings
                                                        .titleMode,
                                                    callback: function (e) {
                                                      t.$set(
                                                        t.filterSettings,
                                                        "titleMode",
                                                        e,
                                                      );
                                                    },
                                                    expression:
                                                      "filterSettings.titleMode",
                                                  },
                                                },
                                                [
                                                  e(
                                                    "el-radio",
                                                    {
                                                      attrs: {
                                                        label: "equals",
                                                      },
                                                    },
                                                    [t._v("完全相等")],
                                                  ),
                                                  e(
                                                    "el-radio",
                                                    {
                                                      attrs: {
                                                        label: "contains",
                                                      },
                                                    },
                                                    [t._v("包含")],
                                                  ),
                                                  e(
                                                    "el-radio",
                                                    {
                                                      attrs: {
                                                        label: "excludes",
                                                      },
                                                    },
                                                    [t._v("排除")],
                                                  ),
                                                ],
                                                1,
                                              ),
                                              e("el-input", {
                                                staticClass: "filter-textarea",
                                                attrs: {
                                                  type: "textarea",
                                                  placeholder:
                                                    "输入过滤关键词，支持多个，一行一个",
                                                  rows: 3,
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings
                                                      .titleKeywords,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "titleKeywords",
                                                      e,
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.titleKeywords",
                                                },
                                              }),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-item",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-label",
                                            },
                                            [t._v("价格")],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass:
                                                "filter-control filter-range",
                                            },
                                            [
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最小值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.priceMin,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "priceMin",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.priceMin",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "range-separator",
                                                },
                                                [t._v("~")],
                                              ),
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最大值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.priceMax,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "priceMax",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.priceMax",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass: "range-unit",
                                                },
                                                [t._v("元")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-item",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-label",
                                            },
                                            [t._v("累计销量")],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass:
                                                "filter-control filter-range",
                                            },
                                            [
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最小值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.salesMin,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "salesMin",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.salesMin",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "range-separator",
                                                },
                                                [t._v("~")],
                                              ),
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最大值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.salesMax,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "salesMax",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.salesMax",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass: "range-unit",
                                                },
                                                [t._v("人")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-dialog-footer",
                                        },
                                        [
                                          e(
                                            "el-button",
                                            {
                                              attrs: {
                                                size: "small",
                                              },
                                              on: {
                                                click: t.resetFilter,
                                              },
                                            },
                                            [t._v("重置")],
                                          ),
                                          e(
                                            "el-button",
                                            {
                                              attrs: {
                                                size: "small",
                                                type: "primary",
                                              },
                                              on: {
                                                click: t.applyFilter,
                                              },
                                            },
                                            [t._v("确定")],
                                          ),
                                        ],
                                        1,
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        slot: "reference",
                                        size: "small",
                                      },
                                      slot: "reference",
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-s-operation",
                                      }),
                                      t._v(" 自定义过滤 "),
                                    ],
                                  ),
                                ],
                                1,
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "small",
                                  },
                                  on: {
                                    click: t.copyTable,
                                  },
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-document-copy",
                                  }),
                                  t._v(" 复制表格 "),
                                ],
                              ),
                              e(
                                "el-dropdown",
                                {
                                  attrs: {
                                    trigger: "click",
                                  },
                                  on: {
                                    command: t.handleDownloadCommand,
                                  },
                                },
                                [
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "small",
                                      },
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-download",
                                      }),
                                      t._v(" 商品下载 "),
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
                                            command: "excel",
                                          },
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-document",
                                          }),
                                          t._v(" 导出Excel "),
                                        ],
                                      ),
                                      e(
                                        "el-dropdown-item",
                                        {
                                          attrs: {
                                            command: "images",
                                          },
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-picture",
                                          }),
                                          t._v(" 下载主图 "),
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
                        ],
                      ),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "table-area",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "table-scroll-wrapper",
                        },
                        [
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
                              ref: "productTable",
                              staticStyle: {
                                width: "100%",
                              },
                              attrs: {
                                data: t.filteredProducts,
                                border: "",
                                stripe: "",
                                "row-key": (t) => t.itemId,
                                "element-loading-text": "正在加载商品数据...",
                              },
                              on: {
                                "selection-change": t.handleSelectionChange,
                                "sort-change": t.handleTableSortChange,
                              },
                            },
                            [
                              e("el-table-column", {
                                attrs: {
                                  type: "selection",
                                  width: "55",
                                  "reserve-selection": true,
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "商品信息",
                                  "min-width": "300",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          e(
                                            "div",
                                            {
                                              staticClass: "product-info",
                                            },
                                            [
                                              e("img", {
                                                staticClass: "product-image",
                                                attrs: {
                                                  src: s.row.picUrl,
                                                  referrerpolicy: "no-referrer",
                                                },
                                                on: {
                                                  error: t.handleImageError,
                                                },
                                              }),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "product-details",
                                                },
                                                [
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "product-title",
                                                    },
                                                    [t._v(t._s(s.row.title))],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass: "product-id",
                                                    },
                                                    [
                                                      t._v(
                                                        "ID: " +
                                                          t._s(s.row.itemId),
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
                                  ],
                                  null,
                                  false,
                                  2892553633,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "图片链接",
                                  width: "180",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          e(
                                            "div",
                                            {
                                              staticClass: "image-link-cell",
                                            },
                                            [
                                              e(
                                                "el-tooltip",
                                                {
                                                  attrs: {
                                                    content: s.row.picUrl,
                                                    placement: "top",
                                                  },
                                                },
                                                [
                                                  e(
                                                    "span",
                                                    {
                                                      staticClass: "link-text",
                                                    },
                                                    [
                                                      t._v(
                                                        t._s(
                                                          s.row.picUrl.substring(
                                                            0,
                                                            20,
                                                          ),
                                                        ) + "...",
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "el-button",
                                                {
                                                  staticStyle: {
                                                    "margin-left": "5px",
                                                  },
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                    icon: "el-icon-document-copy",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.copyText(
                                                        s.row.picUrl,
                                                        "图片链接",
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v(" 复制 ")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  3937644731,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "商品价格",
                                  width: "120",
                                  prop: "price",
                                  sortable: "custom",
                                  "sort-method": t.sortByPrice,
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (e) {
                                        return [
                                          t._v(" " + t._s(e.row.price) + " "),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2419043696,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "付款人数",
                                  width: "120",
                                  prop: "soldCount",
                                  sortable: "custom",
                                  "sort-method": t.sortBySoldCount,
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (e) {
                                        return [
                                          t._v(
                                            " " + t._s(e.row.soldCount) + " ",
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  1076322026,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "收藏",
                                  width: "100",
                                  prop: "collectCount",
                                  sortable: "custom",
                                  "sort-method": t.sortByCollectCount,
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          s.row.collectCount !== undefined
                                            ? e("span", [
                                                t._v(t._s(s.row.collectCount)),
                                              ])
                                            : e(
                                                "span",
                                                {
                                                  staticStyle: {
                                                    color: "#999",
                                                  },
                                                },
                                                [t._v("-")],
                                              ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  966360003,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "类目名称",
                                  width: "200",
                                  prop: "categoryName",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          s.row.categoryFullPath
                                            ? e(
                                                "el-tooltip",
                                                {
                                                  attrs: {
                                                    content:
                                                      s.row.categoryFullPath,
                                                    placement: "top",
                                                  },
                                                },
                                                [
                                                  e(
                                                    "span",
                                                    {
                                                      staticClass:
                                                        "category-text",
                                                    },
                                                    [
                                                      t._v(
                                                        t._s(
                                                          s.row.categoryName,
                                                        ),
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                              )
                                            : s.row.categoryName
                                              ? e(
                                                  "span",
                                                  {
                                                    staticClass:
                                                      "category-text",
                                                  },
                                                  [
                                                    t._v(
                                                      t._s(s.row.categoryName),
                                                    ),
                                                  ],
                                                )
                                              : e(
                                                  "span",
                                                  {
                                                    staticStyle: {
                                                      color: "#999",
                                                    },
                                                  },
                                                  [t._v("未知类目")],
                                                ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2179108469,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "链接",
                                  width: "180",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          e(
                                            "div",
                                            {
                                              staticClass: "link-cell",
                                            },
                                            [
                                              e(
                                                "el-tooltip",
                                                {
                                                  attrs: {
                                                    content: s.row.itemUrl,
                                                    placement: "top",
                                                  },
                                                },
                                                [
                                                  e(
                                                    "a",
                                                    {
                                                      staticClass: "link-text",
                                                      attrs: {
                                                        href: s.row.itemUrl,
                                                        target: "_blank",
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        " " +
                                                          t._s(
                                                            s.row.itemUrl.substring(
                                                              0,
                                                              25,
                                                            ),
                                                          ) +
                                                          "... ",
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "el-button",
                                                {
                                                  staticStyle: {
                                                    "margin-left": "5px",
                                                  },
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                    icon: "el-icon-document-copy",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.copyText(
                                                        s.row.itemUrl,
                                                        "商品链接",
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v(" 复制 ")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  1686350268,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "操作",
                                  width: "100",
                                  fixed: "right",
                                  align: "center",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          e(
                                            "el-button",
                                            {
                                              attrs: {
                                                type: "primary",
                                                size: "mini",
                                                icon: "el-icon-download",
                                                disabled: t.isDownloading,
                                              },
                                              on: {
                                                click: function (e) {
                                                  return t.downloadMainImage(
                                                    s.row,
                                                  );
                                                },
                                              },
                                            },
                                            [t._v(" 下载主图 ")],
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  1418407864,
                                ),
                              }),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
              )
            : e(
                "div",
                {
                  staticClass: "export-layout-container",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "toolbar toolbar-fixed",
                    },
                    [
                      e("el-input", {
                        staticClass: "search-input",
                        attrs: {
                          placeholder: "全局搜索",
                          "prefix-icon": "el-icon-search",
                          clearable: "",
                        },
                        on: {
                          input: t.handleSearch,
                        },
                        model: {
                          value: t.searchKeyword,
                          callback: function (e) {
                            t.searchKeyword = e;
                          },
                          expression: "searchKeyword",
                        },
                      }),
                      e(
                        "div",
                        {
                          staticClass: "toolbar-right",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "sort-buttons",
                            },
                            [
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "wangpu_score"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("wangpu_score");
                                    },
                                  },
                                },
                                [t._v(" 综合 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "hotsell_desc"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("hotsell_desc");
                                    },
                                  },
                                },
                                [t._v(" 销量 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "time" ? "primary" : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("time");
                                    },
                                  },
                                },
                                [t._v(" 新品 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "price_desc"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("price_desc");
                                    },
                                  },
                                },
                                [
                                  t._v(" 价格 "),
                                  e("i", {
                                    staticClass: "el-icon-bottom",
                                  }),
                                ],
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    type:
                                      t.orderType === "price_asc"
                                        ? "primary"
                                        : "",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      return t.changeSortType("price_asc");
                                    },
                                  },
                                },
                                [
                                  t._v(" 价格 "),
                                  e("i", {
                                    staticClass: "el-icon-top",
                                  }),
                                ],
                              ),
                            ],
                            1,
                          ),
                          e(
                            "div",
                            {
                              staticClass: "toolbar-buttons",
                            },
                            [
                              e(
                                "el-popover",
                                {
                                  attrs: {
                                    placement: "bottom",
                                    width: "550",
                                    trigger: "click",
                                  },
                                  model: {
                                    value: t.showFilterDialog,
                                    callback: function (e) {
                                      t.showFilterDialog = e;
                                    },
                                    expression: "showFilterDialog",
                                  },
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "filter-content-popover",
                                    },
                                    [
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-tip",
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-warning",
                                          }),
                                          e("span", [
                                            t._v(
                                              "当多个条件同时存在时，筛选结果取其交集哦！",
                                            ),
                                          ]),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-item",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-label",
                                            },
                                            [t._v("标题")],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-control",
                                            },
                                            [
                                              e(
                                                "el-radio-group",
                                                {
                                                  attrs: {
                                                    size: "small",
                                                  },
                                                  model: {
                                                    value:
                                                      t.filterSettings
                                                        .titleMode,
                                                    callback: function (e) {
                                                      t.$set(
                                                        t.filterSettings,
                                                        "titleMode",
                                                        e,
                                                      );
                                                    },
                                                    expression:
                                                      "filterSettings.titleMode",
                                                  },
                                                },
                                                [
                                                  e(
                                                    "el-radio",
                                                    {
                                                      attrs: {
                                                        label: "equals",
                                                      },
                                                    },
                                                    [t._v("完全相等")],
                                                  ),
                                                  e(
                                                    "el-radio",
                                                    {
                                                      attrs: {
                                                        label: "contains",
                                                      },
                                                    },
                                                    [t._v("包含")],
                                                  ),
                                                  e(
                                                    "el-radio",
                                                    {
                                                      attrs: {
                                                        label: "excludes",
                                                      },
                                                    },
                                                    [t._v("排除")],
                                                  ),
                                                ],
                                                1,
                                              ),
                                              e("el-input", {
                                                staticClass: "filter-textarea",
                                                attrs: {
                                                  type: "textarea",
                                                  placeholder:
                                                    "输入过滤关键词，支持多个，一行一个",
                                                  rows: 3,
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings
                                                      .titleKeywords,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "titleKeywords",
                                                      e,
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.titleKeywords",
                                                },
                                              }),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-item",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-label",
                                            },
                                            [t._v("价格")],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass:
                                                "filter-control filter-range",
                                            },
                                            [
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最小值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.priceMin,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "priceMin",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.priceMin",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "range-separator",
                                                },
                                                [t._v("~")],
                                              ),
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最大值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.priceMax,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "priceMax",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.priceMax",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass: "range-unit",
                                                },
                                                [t._v("元")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-item",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "filter-label",
                                            },
                                            [t._v("累计销量")],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass:
                                                "filter-control filter-range",
                                            },
                                            [
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最小值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.salesMin,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "salesMin",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.salesMin",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "range-separator",
                                                },
                                                [t._v("~")],
                                              ),
                                              e("el-input", {
                                                staticClass: "range-input",
                                                attrs: {
                                                  placeholder: "最大值",
                                                  size: "small",
                                                },
                                                model: {
                                                  value:
                                                    t.filterSettings.salesMax,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.filterSettings,
                                                      "salesMax",
                                                      t._n(e),
                                                    );
                                                  },
                                                  expression:
                                                    "filterSettings.salesMax",
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass: "range-unit",
                                                },
                                                [t._v("人")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "filter-dialog-footer",
                                        },
                                        [
                                          e(
                                            "el-button",
                                            {
                                              attrs: {
                                                size: "small",
                                              },
                                              on: {
                                                click: t.resetFilter,
                                              },
                                            },
                                            [t._v("重置")],
                                          ),
                                          e(
                                            "el-button",
                                            {
                                              attrs: {
                                                size: "small",
                                                type: "primary",
                                              },
                                              on: {
                                                click: t.applyFilter,
                                              },
                                            },
                                            [t._v("确定")],
                                          ),
                                        ],
                                        1,
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        slot: "reference",
                                        size: "small",
                                      },
                                      slot: "reference",
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-s-operation",
                                      }),
                                      t._v(" 自定义过滤 "),
                                    ],
                                  ),
                                ],
                                1,
                              ),
                              e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "small",
                                  },
                                  on: {
                                    click: t.copyTable,
                                  },
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-document-copy",
                                  }),
                                  t._v(" 复制表格 "),
                                ],
                              ),
                              e(
                                "el-dropdown",
                                {
                                  attrs: {
                                    trigger: "click",
                                  },
                                  on: {
                                    command: t.handleDownloadCommand,
                                  },
                                },
                                [
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "small",
                                      },
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-download",
                                      }),
                                      t._v(" 商品下载 "),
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
                                            command: "excel",
                                          },
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-document",
                                          }),
                                          t._v(" 导出Excel "),
                                        ],
                                      ),
                                      e(
                                        "el-dropdown-item",
                                        {
                                          attrs: {
                                            command: "images",
                                          },
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-picture",
                                          }),
                                          t._v(" 下载主图 "),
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
                        ],
                      ),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "table-scroll-container",
                    },
                    [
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
                          ref: "productTable",
                          staticStyle: {
                            width: "100%",
                          },
                          attrs: {
                            data: t.filteredProducts,
                            border: "",
                            stripe: "",
                            "row-key": (t) => t.itemId,
                            "element-loading-text": "正在加载商品数据...",
                          },
                          on: {
                            "selection-change": t.handleSelectionChange,
                            "sort-change": t.handleTableSortChange,
                          },
                        },
                        [
                          e("el-table-column", {
                            attrs: {
                              type: "selection",
                              width: "55",
                              "reserve-selection": true,
                            },
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "商品信息",
                              "min-width": "300",
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (s) {
                                  return [
                                    e(
                                      "div",
                                      {
                                        staticClass: "product-info",
                                      },
                                      [
                                        e("img", {
                                          staticClass: "product-image",
                                          attrs: {
                                            src: s.row.picUrl,
                                            referrerpolicy: "no-referrer",
                                          },
                                          on: {
                                            error: t.handleImageError,
                                          },
                                        }),
                                        e(
                                          "div",
                                          {
                                            staticClass: "product-details",
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "product-title",
                                              },
                                              [t._v(t._s(s.row.title))],
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "product-id",
                                              },
                                              [
                                                t._v(
                                                  "ID: " + t._s(s.row.itemId),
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
                              label: "图片链接",
                              width: "180",
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (s) {
                                  return [
                                    e(
                                      "div",
                                      {
                                        staticClass: "image-link-cell",
                                      },
                                      [
                                        e(
                                          "el-tooltip",
                                          {
                                            attrs: {
                                              content: s.row.picUrl,
                                              placement: "top",
                                            },
                                          },
                                          [
                                            e(
                                              "span",
                                              {
                                                staticClass: "link-text",
                                              },
                                              [
                                                t._v(
                                                  t._s(
                                                    s.row.picUrl.substring(
                                                      0,
                                                      20,
                                                    ),
                                                  ) + "...",
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                        e(
                                          "el-button",
                                          {
                                            staticStyle: {
                                              "margin-left": "5px",
                                            },
                                            attrs: {
                                              type: "text",
                                              size: "mini",
                                              icon: "el-icon-document-copy",
                                            },
                                            on: {
                                              click: function (e) {
                                                return t.copyText(
                                                  s.row.picUrl,
                                                  "图片链接",
                                                );
                                              },
                                            },
                                          },
                                          [t._v(" 复制 ")],
                                        ),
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
                              label: "商品价格",
                              width: "120",
                              prop: "price",
                              sortable: "custom",
                              "sort-method": t.sortByPrice,
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (e) {
                                  return [t._v(" " + t._s(e.row.price) + " ")];
                                },
                              },
                            ]),
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "付款人数",
                              width: "120",
                              prop: "soldCount",
                              sortable: "custom",
                              "sort-method": t.sortBySoldCount,
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (e) {
                                  return [
                                    t._v(" " + t._s(e.row.soldCount) + " "),
                                  ];
                                },
                              },
                            ]),
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "收藏",
                              width: "100",
                              prop: "collectCount",
                              sortable: "custom",
                              "sort-method": t.sortByCollectCount,
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (s) {
                                  return [
                                    s.row.collectCount !== undefined
                                      ? e("span", [
                                          t._v(t._s(s.row.collectCount)),
                                        ])
                                      : e(
                                          "span",
                                          {
                                            staticStyle: {
                                              color: "#999",
                                            },
                                          },
                                          [t._v("-")],
                                        ),
                                  ];
                                },
                              },
                            ]),
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "类目名称",
                              width: "200",
                              prop: "categoryName",
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (s) {
                                  return [
                                    s.row.categoryFullPath
                                      ? e(
                                          "el-tooltip",
                                          {
                                            attrs: {
                                              content: s.row.categoryFullPath,
                                              placement: "top",
                                            },
                                          },
                                          [
                                            e(
                                              "span",
                                              {
                                                staticClass: "category-text",
                                              },
                                              [t._v(t._s(s.row.categoryName))],
                                            ),
                                          ],
                                        )
                                      : s.row.categoryName
                                        ? e(
                                            "span",
                                            {
                                              staticClass: "category-text",
                                            },
                                            [t._v(t._s(s.row.categoryName))],
                                          )
                                        : e(
                                            "span",
                                            {
                                              staticStyle: {
                                                color: "#999",
                                              },
                                            },
                                            [t._v("未知类目")],
                                          ),
                                  ];
                                },
                              },
                            ]),
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "链接",
                              width: "180",
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (s) {
                                  return [
                                    e(
                                      "div",
                                      {
                                        staticClass: "link-cell",
                                      },
                                      [
                                        e(
                                          "el-tooltip",
                                          {
                                            attrs: {
                                              content: s.row.itemUrl,
                                              placement: "top",
                                            },
                                          },
                                          [
                                            e(
                                              "a",
                                              {
                                                staticClass: "link-text",
                                                attrs: {
                                                  href: s.row.itemUrl,
                                                  target: "_blank",
                                                },
                                              },
                                              [
                                                t._v(
                                                  " " +
                                                    t._s(
                                                      s.row.itemUrl.substring(
                                                        0,
                                                        25,
                                                      ),
                                                    ) +
                                                    "... ",
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                        e(
                                          "el-button",
                                          {
                                            staticStyle: {
                                              "margin-left": "5px",
                                            },
                                            attrs: {
                                              type: "text",
                                              size: "mini",
                                              icon: "el-icon-document-copy",
                                            },
                                            on: {
                                              click: function (e) {
                                                return t.copyText(
                                                  s.row.itemUrl,
                                                  "商品链接",
                                                );
                                              },
                                            },
                                          },
                                          [t._v(" 复制 ")],
                                        ),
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
                              label: "操作",
                              width: "100",
                              fixed: "right",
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
                                          type: "primary",
                                          size: "mini",
                                          icon: "el-icon-download",
                                          disabled: t.isDownloading,
                                        },
                                        on: {
                                          click: function (e) {
                                            return t.downloadMainImage(s.row);
                                          },
                                        },
                                      },
                                      [t._v(" 下载主图 ")],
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
              ),
          t._v(" "),
          e(
            "kd-dialog",
            {
              attrs: {
                title: "图片下载进度",
                visible: t.dialogVisibleDownload,
                width: "460px",
                "close-on-click-modal": false,
                "custom-class": "download-progress-dialog",
                "close-on-press-escape": false,
                "show-close": t.DowPercentage === 100,
                center: "",
                "modal-append-to-body": true,
                "append-to-body": true,
                modal: true,
              },
              on: {
                "update:visible": function (e) {
                  t.dialogVisibleDownload = e;
                },
                close: t.onDownloadDialogClose,
              },
            },
            [
              e(
                "div",
                {
                  staticStyle: {
                    "text-align": "center",
                    padding: "20px 0",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticStyle: {
                        "margin-bottom": "20px",
                      },
                    },
                    [
                      e("i", {
                        class:
                          t.DowPercentage === 100
                            ? "el-icon-check"
                            : "el-icon-download",
                        style: t.downloadIconStyle,
                      }),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticStyle: {
                        "margin-bottom": "15px",
                        "font-size": "16px",
                        color: "#606266",
                        "font-weight": "500",
                      },
                    },
                    [
                      t._v(
                        " " +
                          t._s(
                            t.DowPercentage === 100
                              ? "下载完成"
                              : "正在打包下载图片...",
                          ) +
                          " ",
                      ),
                    ],
                  ),
                  e("el-progress", {
                    attrs: {
                      percentage: t.DowPercentage,
                      "stroke-width": 10,
                      status: t.DowPercentage === 100 ? "success" : "",
                      "show-text": true,
                      color: t.progressColor,
                    },
                  }),
                  e(
                    "div",
                    {
                      staticStyle: {
                        "margin-top": "15px",
                        "font-size": "14px",
                        color: "#909399",
                      },
                    },
                    [t._v(" " + t._s(t.downloadStatusText) + " ")],
                  ),
                  t.currentFileName && t.DowPercentage < 100
                    ? e(
                        "div",
                        {
                          staticStyle: {
                            "margin-top": "8px",
                            "font-size": "12px",
                            color: "#C0C4CC",
                            "word-break": "break-all",
                            padding: "0 10px",
                          },
                        },
                        [t._v(" 当前文件: " + t._s(t.currentFileName) + " ")],
                      )
                    : t._e(),
                  t.DowPercentage === 100
                    ? e(
                        "div",
                        {
                          staticStyle: {
                            "margin-top": "20px",
                          },
                        },
                        [
                          e(
                            "el-button",
                            {
                              attrs: {
                                type: "success",
                                size: "medium",
                              },
                              on: {
                                click: function (e) {
                                  t.dialogVisibleDownload = false;
                                },
                              },
                            },
                            [
                              e("i", {
                                staticClass: "el-icon-check",
                              }),
                              t._v(" 完成 "),
                            ],
                          ),
                        ],
                        1,
                      )
                    : t._e(),
                ],
                1,
              ),
            ],
          ),
          e(
            "div",
            {
              staticClass: "pagination-toolbar-new pagination-toolbar-fixed",
            },
            [
              e(
                "div",
                {
                  staticClass: "toolbar-row info-row",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "info-item",
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-document",
                      }),
                      e("span", [
                        t._v("已加载: "),
                        e("strong", [t._v(t._s(t.loadedCount))]),
                        t._v(" / " + t._s(t.totalProducts) + " 条"),
                      ]),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "info-item selection-info",
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-circle-check",
                      }),
                      e("span", [
                        t._v("已选择: "),
                        e("strong", [t._v(t._s(t.selectedProducts.length))]),
                        t._v(" / " + t._s(t.loadedCount) + " 个"),
                      ]),
                    ],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "toolbar-row control-row",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "control-group",
                    },
                    [
                      e(
                        "el-button",
                        {
                          attrs: {
                            type: "primary",
                            size: "small",
                            icon: "el-icon-d-arrow-right",
                            loading: t.loadingNextPage,
                            disabled: t.isAllPagesLoaded,
                          },
                          on: {
                            click: t.loadNextPage,
                          },
                        },
                        [t._v(" 加载下一页 ")],
                      ),
                      e(
                        "el-button",
                        {
                          attrs: {
                            type: "success",
                            size: "small",
                            loading: t.autoLoading && t.countdownSeconds === 0,
                          },
                          on: {
                            click: t.toggleAutoLoad,
                          },
                        },
                        [
                          e("i", {
                            class: t.autoLoading
                              ? "el-icon-loading"
                              : "el-icon-video-play",
                          }),
                          t._v(" " + t._s(t.autoLoadButtonText) + " "),
                        ],
                      ),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "control-group page-range-group",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "control-label",
                        },
                        [t._v("页码范围")],
                      ),
                      e("el-input-number", {
                        staticClass: "page-number-input",
                        attrs: {
                          min: 1,
                          max: t.pageRangeEnd,
                          size: "small",
                          "controls-position": "right",
                        },
                        model: {
                          value: t.pageRangeStart,
                          callback: function (e) {
                            t.pageRangeStart = e;
                          },
                          expression: "pageRangeStart",
                        },
                      }),
                      e(
                        "span",
                        {
                          staticClass: "range-separator",
                        },
                        [t._v("~")],
                      ),
                      e("el-input-number", {
                        staticClass: "page-number-input",
                        attrs: {
                          min: t.pageRangeStart,
                          size: "small",
                          "controls-position": "right",
                        },
                        model: {
                          value: t.pageRangeEnd,
                          callback: function (e) {
                            t.pageRangeEnd = e;
                          },
                          expression: "pageRangeEnd",
                        },
                      }),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "control-group",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "control-label",
                        },
                        [t._v("速度")],
                      ),
                      e(
                        "el-select",
                        {
                          staticClass: "speed-select-compact",
                          attrs: {
                            size: "small",
                          },
                          model: {
                            value: t.loadSpeed,
                            callback: function (e) {
                              t.loadSpeed = e;
                            },
                            expression: "loadSpeed",
                          },
                        },
                        [
                          e("el-option", {
                            attrs: {
                              label: "快速",
                              value: "fast",
                            },
                          }),
                          e("el-option", {
                            attrs: {
                              label: "正常",
                              value: "normal",
                            },
                          }),
                          e("el-option", {
                            attrs: {
                              label: "慢速",
                              value: "slow",
                            },
                          }),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                ],
              ),
            ],
          ),
        ],
        1,
      ),
    ],
    1,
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
require("./4603.js");
require("./7566.js");
require("./8721.js");
var o = require("./2224.js");
var n = require("./898.js");
function r() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "category-analysis",
    },
    [
      e(
        "div",
        {
          staticClass: "analysis-header",
        },
        [
          e(
            "span",
            {
              staticClass: "header-label",
            },
            [t._v("类目名:")],
          ),
          e("el-input", {
            staticStyle: {
              width: "180px",
            },
            attrs: {
              placeholder: "全部",
              clearable: "",
              size: "small",
            },
            model: {
              value: t.categoryFilter,
              callback: function (e) {
                t.categoryFilter = e;
              },
              expression: "categoryFilter",
            },
          }),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "data-table",
        },
        [
          e(
            "el-table",
            {
              staticStyle: {
                width: "100%",
              },
              attrs: {
                data: t.categoryTableData,
                border: "",
                stripe: "",
                "default-sort": {
                  prop: "count",
                  order: "descending",
                },
                height: "calc(100% - 10px)",
              },
            },
            [
              e("el-table-column", {
                attrs: {
                  prop: "categoryName",
                  label: "类目名称",
                  "min-width": "400",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (s) {
                      return [
                        s.row.fullPath
                          ? e(
                              "el-tooltip",
                              {
                                attrs: {
                                  content: s.row.fullPath,
                                  placement: "top",
                                },
                              },
                              [e("span", [t._v(t._s(s.row.categoryName))])],
                            )
                          : e("span", [t._v(t._s(s.row.categoryName))]),
                      ];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  prop: "count",
                  label: "商品数",
                  width: "150",
                  sortable: "",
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
                            staticStyle: {
                              color: "#409EFF",
                              "font-weight": "bold",
                            },
                          },
                          [t._v(t._s(s.row.count))],
                        ),
                      ];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  prop: "percentage",
                  label: "商品数占比",
                  width: "150",
                  sortable: "",
                  align: "center",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (e) {
                      return [t._v(" " + t._s(e.row.percentage) + " ")];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  prop: "totalSales",
                  label: "总销量（参考值）",
                  width: "180",
                  sortable: "",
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
                            staticStyle: {
                              color: "#67C23A",
                              "font-weight": "bold",
                            },
                          },
                          [t._v(t._s(s.row.totalSales.toLocaleString()))],
                        ),
                      ];
                    },
                  },
                ]),
              }),
              e("el-table-column", {
                attrs: {
                  prop: "salesPercentage",
                  label: "销量占比",
                  width: "150",
                  sortable: "",
                  align: "center",
                },
                scopedSlots: t._u([
                  {
                    key: "default",
                    fn: function (e) {
                      return [t._v(" " + t._s(e.row.salesPercentage) + " ")];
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
var l = [];
var c = {
  name: "CategoryAnalysis",
  props: {
    products: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      categoryFilter: "",
    };
  },
  computed: {
    categoryTableData() {
      const t = new Map();
      let e = 0;
      this.products.forEach((s) => {
        const i = s.categoryName || "未知类目";
        const a = s.categoryFullPath || i;
        const o = typeof s.soldCount === "number" ? s.soldCount : 0;
        if (!t.has(i)) {
          t.set(i, {
            categoryName: i,
            fullPath: a,
            count: 0,
            totalSales: 0,
          });
        }
        const n = t.get(i);
        n.count++;
        n.totalSales += o;
        e += o;
      });
      const s = Array.from(t.values()).map((t) => ({
        ...t,
        percentage: ((t.count / this.products.length) * 100).toFixed(2) + "%",
        salesPercentage:
          e > 0 ? ((t.totalSales / e) * 100).toFixed(2) + "%" : "0.00%",
      }));
      s.sort((t, e) => e.count - t.count);
      if (this.categoryFilter) {
        return s.filter(
          (t) =>
            t.categoryName.includes(this.categoryFilter) ||
            t.fullPath.includes(this.categoryFilter),
        );
      } else {
        return s;
      }
    },
  },
};
var d = c;
var u = require("./845.js");
var p = (0, u.A)(d, r, l, false, null, "1be57a1d", null);
var h = p.exports;
function g() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "price-analysis",
    },
    [
      e(
        "div",
        {
          staticClass: "analysis-header",
        },
        [
          e(
            "span",
            {
              staticClass: "header-label",
            },
            [t._v("类目名:")],
          ),
          e(
            "el-select",
            {
              staticStyle: {
                width: "180px",
              },
              attrs: {
                placeholder: "全部",
                size: "small",
              },
              model: {
                value: t.selectedCategory,
                callback: function (e) {
                  t.selectedCategory = e;
                },
                expression: "selectedCategory",
              },
            },
            [
              e("el-option", {
                attrs: {
                  label: "全部",
                  value: "all",
                },
              }),
              t._l(t.categoryList, function (t) {
                return e("el-option", {
                  key: t,
                  attrs: {
                    label: t,
                    value: t,
                  },
                });
              }),
            ],
            2,
          ),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "price-range-controls",
        },
        [
          e("el-input-number", {
            attrs: {
              min: 0,
              precision: 0,
              size: "small",
              "controls-position": "right",
            },
            model: {
              value: t.priceRanges[0],
              callback: function (e) {
                t.$set(t.priceRanges, 0, e);
              },
              expression: "priceRanges[0]",
            },
          }),
          e(
            "span",
            {
              staticClass: "range-separator",
            },
            [t._v("-")],
          ),
          e("el-input-number", {
            attrs: {
              min: 0,
              precision: 0,
              size: "small",
              "controls-position": "right",
            },
            model: {
              value: t.priceRanges[1],
              callback: function (e) {
                t.$set(t.priceRanges, 1, e);
              },
              expression: "priceRanges[1]",
            },
          }),
          e(
            "span",
            {
              staticClass: "range-separator",
            },
            [t._v("-")],
          ),
          e("el-input-number", {
            attrs: {
              min: 0,
              precision: 0,
              size: "small",
              "controls-position": "right",
            },
            model: {
              value: t.priceRanges[2],
              callback: function (e) {
                t.$set(t.priceRanges, 2, e);
              },
              expression: "priceRanges[2]",
            },
          }),
          e(
            "span",
            {
              staticClass: "range-separator",
            },
            [t._v("-")],
          ),
          e("el-input-number", {
            attrs: {
              min: 0,
              precision: 0,
              size: "small",
              "controls-position": "right",
            },
            model: {
              value: t.priceRanges[3],
              callback: function (e) {
                t.$set(t.priceRanges, 3, e);
              },
              expression: "priceRanges[3]",
            },
          }),
          e(
            "span",
            {
              staticClass: "range-separator",
            },
            [t._v("-")],
          ),
          e("el-input-number", {
            attrs: {
              min: 0,
              precision: 0,
              size: "small",
              "controls-position": "right",
            },
            model: {
              value: t.priceRanges[4],
              callback: function (e) {
                t.$set(t.priceRanges, 4, e);
              },
              expression: "priceRanges[4]",
            },
          }),
          e(
            "span",
            {
              staticClass: "range-separator",
            },
            [t._v("+")],
          ),
          e(
            "el-button",
            {
              attrs: {
                type: "primary",
                size: "small",
              },
              on: {
                click: t.updateCharts,
              },
            },
            [t._v("刷新价格区间")],
          ),
          e(
            "el-button",
            {
              attrs: {
                size: "small",
              },
              on: {
                click: t.resetToDataRange,
              },
            },
            [t._v("初始化设置")],
          ),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "chart-section",
        },
        [
          e(
            "div",
            {
              staticClass: "chart-row",
            },
            [
              e(
                "div",
                {
                  staticClass: "chart-container half",
                },
                [
                  e("div", {
                    ref: "salesChart",
                    staticClass: "chart",
                  }),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "chart-container half",
                },
                [
                  e("div", {
                    ref: "collectChart",
                    staticClass: "chart",
                  }),
                ],
              ),
            ],
          ),
        ],
      ),
    ],
  );
}
var m = [];
var f = {
  name: "PriceAnalysis",
  props: {
    products: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      selectedCategory: "all",
      priceRanges: [0, 0, 0, 0, 0],
      salesChart: null,
      collectChart: null,
      barColors: ["#5470c6", "#91cc75", "#fac858", "#ee6666", "#73c0de"],
    };
  },
  computed: {
    categoryList() {
      const t = new Set();
      this.products.forEach((e) => {
        if (e.categoryName && e.categoryName !== "未知类目") {
          t.add(e.categoryName);
        }
      });
      return Array.from(t).sort();
    },
    filteredProducts() {
      if (this.selectedCategory === "all") {
        return this.products;
      } else {
        return this.products.filter(
          (t) => t.categoryName === this.selectedCategory,
        );
      }
    },
  },
  watch: {
    filteredProducts: {
      handler() {
        this.$nextTick(() => {
          this.calculatePriceRanges();
          this.updateCharts();
        });
      },
      immediate: false,
    },
  },
  mounted() {
    this.$nextTick(() => {
      setTimeout(() => {
        this.calculatePriceRanges();
        this.initCharts();
      }, 300);
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    if (this.salesChart) {
      this.salesChart.dispose();
    }
    if (this.collectChart) {
      this.collectChart.dispose();
    }
  },
  methods: {
    extractPrice(t) {
      if (!t || t === "价格未知" || t === "价格加密") {
        return null;
      }
      const e = t
        .toString()
        .replace(/[¥￥元,，]/g, "")
        .trim();
      const s = parseFloat(e);
      if (isNaN(s)) {
        return null;
      } else {
        return s;
      }
    },
    calculatePriceRanges() {
      const t = this.filteredProducts
        .map((t) => this.extractPrice(t.price))
        .filter((t) => t !== null && t > 0);
      if (t.length === 0) {
        this.priceRanges = [0, 100, 200, 500, 1000];
        return;
      }
      const e = Math.min(...t);
      const s = Math.max(...t);
      const i = (s - e) / 5;
      this.priceRanges = [
        Math.round(e + i),
        Math.round(e + i * 2),
        Math.round(e + i * 3),
        Math.round(e + i * 4),
        Math.round(s),
      ];
    },
    getPriceRangeData() {
      const t = this.priceRanges;
      const e = [
        {
          label: `0-${t[0]}`,
          min: 0,
          max: t[0],
          sales: 0,
          collect: 0,
        },
        {
          label: `${t[0]}-${t[1]}`,
          min: t[0],
          max: t[1],
          sales: 0,
          collect: 0,
        },
        {
          label: `${t[1]}-${t[2]}`,
          min: t[1],
          max: t[2],
          sales: 0,
          collect: 0,
        },
        {
          label: `${t[2]}-${t[3]}`,
          min: t[2],
          max: t[3],
          sales: 0,
          collect: 0,
        },
        {
          label: `${t[3]}+`,
          min: t[3],
          max: Infinity,
          sales: 0,
          collect: 0,
        },
      ];
      this.filteredProducts.forEach((t) => {
        const s = this.extractPrice(t.price);
        if (s === null) {
          return;
        }
        const i = typeof t.soldCount === "number" ? t.soldCount : 0;
        const a = typeof t.collectCount === "number" ? t.collectCount : 0;
        for (const o of e) {
          if (s >= o.min && s < o.max) {
            o.sales += i;
            o.collect += a;
            break;
          }
        }
      });
      return e;
    },
    initCharts() {
      if (window.echarts) {
        if (this.$refs.salesChart) {
          this.salesChart = window.echarts.init(this.$refs.salesChart);
        }
        if (this.$refs.collectChart) {
          this.collectChart = window.echarts.init(this.$refs.collectChart);
        }
        this.updateCharts();
        setTimeout(() => {
          if (this.salesChart) {
            this.salesChart.resize();
          }
          if (this.collectChart) {
            this.collectChart.resize();
          }
        }, 100);
      }
    },
    updateCharts() {
      if (!this.salesChart || !this.collectChart) {
        return;
      }
      const t = this.getPriceRangeData();
      const e = [...t].reverse();
      const s = e.map((t) => t.label);
      const i = e.map((t, e) => ({
        value: t.sales,
        itemStyle: {
          color: this.barColors[e % this.barColors.length],
        },
      }));
      const a = e.map((t, e) => ({
        value: t.collect,
        itemStyle: {
          color: this.barColors[e % this.barColors.length],
        },
      }));
      const o = {
        title: {
          text: "总销量（参考值）",
          left: "center",
          textStyle: {
            fontSize: 14,
          },
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
        },
        grid: {
          left: "15%",
          right: "10%",
          top: "20%",
          bottom: "5%",
          containLabel: true,
        },
        xAxis: {
          type: "value",
        },
        yAxis: {
          type: "category",
          data: s,
          axisLabel: {
            fontSize: 11,
          },
        },
        series: [
          {
            type: "bar",
            data: i,
            barWidth: "60%",
          },
        ],
      };
      const n = {
        title: {
          text: "收藏人数",
          left: "center",
          textStyle: {
            fontSize: 14,
          },
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
        },
        grid: {
          left: "15%",
          right: "10%",
          top: "20%",
          bottom: "5%",
          containLabel: true,
        },
        xAxis: {
          type: "value",
        },
        yAxis: {
          type: "category",
          data: s,
          axisLabel: {
            fontSize: 11,
          },
        },
        series: [
          {
            type: "bar",
            data: a,
            barWidth: "60%",
          },
        ],
      };
      this.salesChart.setOption(o);
      this.collectChart.setOption(n);
    },
    resetToDataRange() {
      this.calculatePriceRanges();
      this.updateCharts();
    },
    handleResize() {
      if (this.salesChart) {
        this.salesChart.resize();
      }
      if (this.collectChart) {
        this.collectChart.resize();
      }
    },
  },
};
var _ = f;
var w = (0, u.A)(_, g, m, false, null, "381a7b0e", null);
var y = w.exports;
function b() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "sales-analysis",
    },
    [
      e(
        "div",
        {
          staticClass: "analysis-header",
        },
        [
          e(
            "span",
            {
              staticClass: "header-label",
            },
            [t._v("类目名:")],
          ),
          e(
            "el-select",
            {
              staticStyle: {
                width: "180px",
              },
              attrs: {
                placeholder: "全部",
                size: "small",
              },
              model: {
                value: t.selectedCategory,
                callback: function (e) {
                  t.selectedCategory = e;
                },
                expression: "selectedCategory",
              },
            },
            [
              e("el-option", {
                attrs: {
                  label: "全部",
                  value: "all",
                },
              }),
              t._l(t.categoryList, function (t) {
                return e("el-option", {
                  key: t,
                  attrs: {
                    label: t,
                    value: t,
                  },
                });
              }),
            ],
            2,
          ),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "chart-section",
        },
        [
          e(
            "div",
            {
              staticClass: "chart-container",
            },
            [
              e("div", {
                ref: "salesChart",
                staticClass: "chart",
              }),
            ],
          ),
        ],
      ),
    ],
  );
}
var v = [];
var x = {
  name: "SalesAnalysis",
  props: {
    products: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      selectedCategory: "all",
      salesChart: null,
    };
  },
  computed: {
    categoryList() {
      const t = new Set();
      this.products.forEach((e) => {
        if (e.categoryName && e.categoryName !== "未知类目") {
          t.add(e.categoryName);
        }
      });
      return Array.from(t).sort();
    },
    filteredProducts() {
      if (this.selectedCategory === "all") {
        return this.products;
      } else {
        return this.products.filter(
          (t) => t.categoryName === this.selectedCategory,
        );
      }
    },
    topProducts() {
      return [...this.filteredProducts]
        .sort((t, e) => {
          const s = typeof t.soldCount === "number" ? t.soldCount : 0;
          const i = typeof e.soldCount === "number" ? e.soldCount : 0;
          return i - s;
        })
        .slice(0, 20);
    },
  },
  watch: {
    filteredProducts() {
      this.$nextTick(() => {
        this.updateChart();
      });
    },
  },
  mounted() {
    this.$nextTick(() => {
      setTimeout(() => {
        this.initChart();
      }, 300);
    });
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    if (this.salesChart) {
      this.salesChart.dispose();
    }
  },
  methods: {
    initChart() {
      if (window.echarts && this.$refs.salesChart) {
        this.salesChart = window.echarts.init(this.$refs.salesChart);
        this.updateChart();
        setTimeout(() => {
          if (this.salesChart) {
            this.salesChart.resize();
          }
        }, 100);
      }
    },
    updateChart() {
      if (!this.salesChart) {
        return;
      }
      const t = this.topProducts.slice(0, 20);
      const e = t.map((t, e) => `Top${e + 1}`);
      const s = t.map((t) =>
        typeof t.soldCount === "number" ? t.soldCount : 0,
      );
      const i = {
        title: {
          text: "商品销量排名（Top 20）",
          left: "center",
          textStyle: {
            fontSize: 16,
            fontWeight: "bold",
          },
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
          formatter: (e) => {
            const s = e[0];
            const i = t[s.dataIndex];
            return `${i.title.substring(0, 30)}...<br/>销量: ${i.soldCount.toLocaleString()}<br/>价格: ${i.price}`;
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "10%",
          top: "15%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: e,
          axisLabel: {
            interval: 0,
            rotate: 0,
            fontSize: 11,
          },
        },
        yAxis: {
          type: "value",
          name: "销量",
        },
        series: [
          {
            name: "销量",
            type: "bar",
            data: s,
            itemStyle: {
              color: (t) => {
                const e = [
                  new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#FF6B6B",
                    },
                    {
                      offset: 1,
                      color: "#FF8E8E",
                    },
                  ]),
                  new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#FFA500",
                    },
                    {
                      offset: 1,
                      color: "#FFB733",
                    },
                  ]),
                  new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#FFD700",
                    },
                    {
                      offset: 1,
                      color: "#FFE44D",
                    },
                  ]),
                ];
                if (t.dataIndex < 3) {
                  return e[t.dataIndex];
                } else {
                  return new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    {
                      offset: 0,
                      color: "#a8edea",
                    },
                    {
                      offset: 1,
                      color: "#fed6e3",
                    },
                  ]);
                }
              },
            },
            emphasis: {
              itemStyle: {
                color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: "#fed6e3",
                  },
                  {
                    offset: 1,
                    color: "#a8edea",
                  },
                ]),
              },
            },
          },
        ],
      };
      this.salesChart.setOption(i);
    },
    handleResize() {
      if (this.salesChart) {
        this.salesChart.resize();
      }
    },
  },
};
var C = x;
var k = (0, u.A)(C, b, v, false, null, "75048a86", null);
var S = k.exports;
var I = require("./4887.js");
var P = {
  name: "ShopExportDialog",
  components: {
    CategoryAnalysis: h,
    PriceAnalysis: y,
    SalesAnalysis: S,
    KdDialog: I.A,
  },
  props: {
    shopId: {
      type: String,
      default: "",
    },
    sellerId: {
      type: String,
      default: "",
    },
    mode: {
      type: String,
      default: "export",
      validator: (t) => ["export", "analysis"].includes(t),
    },
    shopDomain: {
      type: String,
      default: "",
    },
    mid: {
      type: String,
      default: "",
    },
    wid: {
      type: String,
      default: "",
    },
    pageType: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      dialogVisible: false,
      loading: false,
      loadingNextPage: false,
      showSettings: false,
      activeAnalysisTab: "category",
      orderType: "wangpu_score",
      currentPage: 1,
      pageSize: 60,
      totalProducts: 0,
      loadedPages: new Set(),
      loadedCount: 0,
      isLastPageLoaded: false,
      autoLoading: false,
      autoLoadTimer: null,
      loadSpeed: "normal",
      countdownSeconds: 0,
      countdownTimer: null,
      pageRangeStart: 1,
      pageRangeEnd: 1,
      allProducts: [],
      filteredProducts: [],
      selectedProducts: [],
      searchKeyword: "",
      showFilterDialog: false,
      filterSettings: {
        titleMode: "contains",
        titleKeywords: "",
        priceMin: null,
        priceMax: null,
        salesMin: null,
        salesMax: null,
      },
      filterActive: false,
      shopInfo: {
        wid: "",
        mid: "",
        shopUrl: "",
        shopDomain: "",
      },
      dialogVisibleDownload: false,
      DowPercentage: 0,
      downloadStatusText: "准备开始下载...",
      currentDownloadIndex: 0,
      totalDownloadCount: 0,
      currentFileName: "",
      isDownloading: false,
      sliderValidating: false,
      categoryCache: new Map(),
      categoryRequestQueue: new Set(),
    };
  },
  computed: {
    isAllSelected() {
      return (
        this.selectedProducts.length === this.filteredProducts.length &&
        this.filteredProducts.length > 0
      );
    },
    isAllPagesLoaded() {
      return this.isLastPageLoaded;
    },
    getLoadDelay() {
      const t = {
        fast: 2000,
        normal: 5000,
        slow: 7000,
      };
      return t[this.loadSpeed] || 5000;
    },
    downloadIconStyle() {
      return {
        fontSize: "48px",
        color: this.DowPercentage === 100 ? "#67C23A" : "#409EFF",
        transition: "all 0.3s ease",
      };
    },
    progressColor() {
      if (this.DowPercentage === 100) {
        return "#67C23A";
      } else if (this.DowPercentage > 60) {
        return "#409EFF";
      } else if (this.DowPercentage > 30) {
        return "#E6A23C";
      } else {
        return "#F56C6C";
      }
    },
    autoLoadButtonText() {
      if (this.autoLoading) {
        if (this.countdownSeconds > 0) {
          return `${this.countdownSeconds}秒后加载下一页`;
        } else {
          return "加载中...";
        }
      } else {
        return "自动加载";
      }
    },
  },
  methods: {
    handleTabClick(t) {
      this.$nextTick(() => {
        setTimeout(() => {
          window.dispatchEvent(new Event("resize"));
        }, 100);
      });
    },
    convertSoldCountToNumber(t) {
      if (!t) {
        return 0;
      }
      const e = t.toString().trim();
      let s = e.replace(/[人笔]/g, "");
      if (s.includes("万")) {
        const t = parseFloat(s.replace(/[万+]/g, ""));
        return Math.floor(t * 10000);
      }
      if (s.includes("+")) {
        const t = parseFloat(s.replace(/\+/g, ""));
        return Math.floor(t);
      }
      const i = parseFloat(s.replace(/[^0-9.]/g, ""));
      if (isNaN(i)) {
        return 0;
      } else {
        return Math.floor(i);
      }
    },
    sortByPrice(t, e) {
      const s = (t) => {
        if (!t || t === "价格未知") {
          return 0;
        }
        const e = t
          .toString()
          .replace(/[¥￥元,，]/g, "")
          .trim();
        const s = parseFloat(e);
        if (isNaN(s)) {
          return 0;
        } else {
          return s;
        }
      };
      const i = s(t.price);
      const a = s(e.price);
      return i - a;
    },
    sortBySoldCount(t, e) {
      const s = typeof t.soldCount === "number" ? t.soldCount : 0;
      const i = typeof e.soldCount === "number" ? e.soldCount : 0;
      return s - i;
    },
    sortByCollectCount(t, e) {
      const s = typeof t.collectCount === "number" ? t.collectCount : 0;
      const i = typeof e.collectCount === "number" ? e.collectCount : 0;
      return s - i;
    },
    async batchFetchCollectCounts(t) {
      if (!t || t.length === 0) {
        return;
      }
      const e = t.filter((t) => t.collectCount === undefined && t.itemId);
      if (e.length === 0) {
        return;
      }
      const s = 20;
      for (let i = 0; i < e.length; i += s) {
        const t = e.slice(i, i + s);
        await this.fetchCollectCountBatch(t);
      }
    },
    fetchCollectCountBatch(t) {
      return new Promise((e) => {
        const s = t.map((t) => t.itemId);
        const i = s.map((t) => `ICCP_1_${t}`).join(",");
        const a = `collectCallback_${Date.now()}`;
        const o = `collect_response_${a}`;
        let n = false;
        const r = (s) => {
          if (s.data && s.data.type === o && !n) {
            n = true;
            window.removeEventListener("message", r);
            const i = s.data.data;
            for (const e of t) {
              const t = `ICCP_1_${e.itemId}`;
              const s = (i && i[t] !== undefined && parseInt(i[t], 10)) || 0;
              const a = this.allProducts.find((t) => t.itemId === e.itemId);
              if (a) {
                this.$set(a, "collectCount", s);
              }
              const o = this.filteredProducts.find(
                (t) => t.itemId === e.itemId,
              );
              if (o) {
                this.$set(o, "collectCount", s);
              }
            }
            this.$forceUpdate();
            e();
          }
        };
        window.addEventListener("message", r);
        const l = document.createElement("script");
        l.textContent = `\n          (function() {\n            window['${a}'] = function(data) {\n              window.postMessage({ type: '${o}', data: data }, '*');\n              delete window['${a}'];\n            };\n            \n            var script = document.createElement('script');\n            script.src = 'https://count.taobao.com/counter3?callback=${a}&keys=${i}&_=${Date.now()}';\n            script.onerror = function() {\n              window.postMessage({ type: '${o}', data: {} }, '*');\n              delete window['${a}'];\n            };\n            document.head.appendChild(script);\n          })();\n        `;
        document.head.appendChild(l);
        l.remove();
        setTimeout(() => {
          if (!n) {
            n = true;
            window.removeEventListener("message", r);
            e();
          }
        }, 5000);
      });
    },
    buildCategoryPath(t) {
      const e = [];
      if (t.level1Name) {
        e.push(t.level1Name);
      }
      if (t.level2Name) {
        e.push(t.level2Name);
      }
      if (t.level3Name) {
        e.push(t.level3Name);
      }
      if (t.level4Name) {
        e.push(t.level4Name);
      }
      return e.join(" > ");
    },
    async batchFetchCategories(t) {
      if (t && t.length !== 0) {
        try {
          const e = [
            ...new Set(
              t
                .map((t) => t.categoryId)
                .filter((t) => t && t !== "null" && t !== "undefined"),
            ),
          ];
          if (e.length === 0) {
            return;
          }
          const i = e.filter(
            (t) =>
              !this.categoryCache.has(t) && !this.categoryRequestQueue.has(t),
          );
          if (i.length === 0) {
            this.updateProductsWithCategoryNames(t);
            return;
          }
          i.forEach((t) => this.categoryRequestQueue.add(t));
          const { apiPostJson: a } = await Promise.resolve().then(
            require.bind(require, 491),
          );
          await new Promise((e, s) => {
            a("/plugin/api/open/categoryBatch", i, (i) => {
              try {
                if (i.status === 0 && i.extData) {
                  Object.keys(i.extData).forEach((t) => {
                    const e = i.extData[t];
                    const s = this.buildCategoryPath(e);
                    this.categoryCache.set(t, {
                      id: e.id,
                      cid: e.cid,
                      name: e.name,
                      level1Name: e.level1Name,
                      level2Name: e.level2Name,
                      level3Name: e.level3Name,
                      level4Name: e.level4Name,
                      level: e.level,
                      fullPath: s,
                    });
                  });
                  this.updateProductsWithCategoryNames(t);
                  e(i);
                } else {
                  s(new Error(i.message || "类目查询失败"));
                }
              } catch (a) {
                s(a);
              }
            });
          });
        } catch (e) {
          this.$message.error("获取类目信息失败: " + e.message);
        } finally {
          const e = [
            ...new Set(
              t
                .map((t) => t.categoryId)
                .filter((t) => t && t !== "null" && t !== "undefined"),
            ),
          ];
          e.forEach((t) => this.categoryRequestQueue.delete(t));
        }
      }
    },
    updateProductsWithCategoryNames(t) {
      if (!t || t.length === 0) {
        return;
      }
      t.forEach((t, e) => {
        if (t.categoryId && this.categoryCache.has(t.categoryId)) {
          const e = this.categoryCache.get(t.categoryId);
          t.categoryFullPath = e.fullPath || e.name || "未知类目";
          const s = e.level || 1;
          if (s === 4 && e.level4Name) {
            t.categoryName = e.level4Name;
          } else if (s === 3 && e.level3Name) {
            t.categoryName = e.level3Name;
          } else if (s === 2 && e.level2Name) {
            t.categoryName = e.level2Name;
          } else if (e.level1Name) {
            t.categoryName = e.level1Name;
          } else {
            t.categoryName = e.name || "未知类目";
          }
        } else if (t.categoryId) {
          t.categoryName = "查询中...";
          t.categoryFullPath = "查询中...";
        } else {
          t.categoryName = "未知类目";
          t.categoryFullPath = "未知类目";
        }
      });
    },
    async openDialog() {
      if (await (0, n.isLoggedIn)()) {
        this.showDialog();
      } else {
        const t = this.mode === "analysis" ? "店铺分析" : "全店导出";
        (0, n.checkLoginStatus)(this, t).then(() => {
          this.showDialog();
        });
      }
    },
    showDialog() {
      this.dialogVisible = true;
    },
    onDialogOpened() {
      this.allProducts = [];
      this.filteredProducts = [];
      this.selectedProducts = [];
      this.currentPage = 1;
      this.searchKeyword = "";
      this.orderType = "wangpu_score";
      this.loadedPages.clear();
      this.loadedCount = 0;
      this.totalProducts = 0;
      this.pageRangeStart = 1;
      this.pageRangeEnd = 1;
      this.autoLoading = false;
      if (this.autoLoadTimer) {
        clearTimeout(this.autoLoadTimer);
        this.autoLoadTimer = null;
      }
      this.filterSettings = {
        titleMode: "contains",
        titleKeywords: "",
        priceMin: null,
        priceMax: null,
        salesMin: null,
        salesMax: null,
      };
      this.filterActive = false;
      this.showFilterDialog = false;
      this.shopInfo.wid = "";
      this.shopInfo.mid = "";
      this.shopInfo.shopDomain = "";
      if (this.pageType === "newShop") {
        this.activeAnalysisTab = "price";
      } else {
        this.activeAnalysisTab = "category";
      }
      this.getShopInfo();
    },
    getShopInfo() {
      if (this.mid && this.wid && this.shopDomain) {
        this.shopInfo.mid = this.mid;
        this.shopInfo.wid = this.wid;
        this.shopInfo.shopDomain = this.shopDomain;
        this.loadProducts();
        return;
      }
      if (this.shopId && this.sellerId) {
        this.shopInfo.wid = this.sellerId;
        this.shopInfo.mid = `w-${this.sellerId}-0`;
        this.shopInfo.shopDomain = this.buildShopDomain(this.shopId);
        this.loadProducts();
        return;
      }
      this.shopInfo.shopDomain = this.getShopDomain();
      const t = new URLSearchParams(window.location.search);
      const e = t.get("user_number_id");
      if (e) {
        this.shopInfo.wid = e;
        this.shopInfo.mid = `w-${e}-0`;
        this.loadProducts();
        return;
      }
      this.getShopIdFromPage();
    },
    buildShopDomain(t) {
      if (!t) {
        return "detail.tmall.com";
      }
      try {
        const e = window.location.hostname;
        const s = e.includes(".tmall.com") && !e.includes("detail.");
        const i = e.includes(".taobao.com") && !e.includes("item.");
        if (s && !e.includes("detail.") && !e.includes("login.")) {
          return e;
        }
        if (
          i &&
          !e.includes("item.") &&
          !e.includes("login.") &&
          e.startsWith("shop")
        ) {
          return e;
        }
        const a = `shop${t}.taobao.com`;
        if (s) {
          const t = [
            '.slogo a[href*=".tmall.com"]',
            '.shop-name a[href*=".tmall.com"]',
            '.tm-shop-name a[href*=".tmall.com"]',
            'a[href*=".tmall.com"][href*="/shop/"]',
            'a[href*=".tmall.com"][href*="shop.htm"]',
          ];
          for (const e of t) {
            const t = document.querySelectorAll(e);
            for (const e of t) {
              let t = e.getAttribute("href") || "";
              if (t.startsWith("//")) {
                t = "https:" + t;
              }
              const s = t.match(/([a-zA-Z0-9-]+\.tmall\.com)/);
              if (
                s &&
                !s[1].includes("detail.") &&
                !s[1].includes("login.") &&
                !s[1].includes("item.")
              ) {
                return s[1];
              }
            }
          }
          return a;
        }
        return a;
      } catch (e) {
        return `shop${t}.taobao.com`;
      }
    },
    getShopDomain() {
      try {
        const t = [
          'a[href*=".tmall.com"]',
          'a[href*=".taobao.com"]',
          ".shop-name a",
          ".slogo a",
          ".shop-info a",
          "[data-shop-url]",
          ".shop-link",
          ".slogo-shopname a",
          ".tm-shop-name a",
          ".shop-header a",
          'a[href*="/shop/"]',
          'a[href*="shop.htm"]',
        ];
        for (const a of t) {
          const t = document.querySelectorAll(a);
          for (const e of t) {
            let t =
              e.getAttribute("href") || e.getAttribute("data-shop-url") || "";
            if (t.startsWith("//")) {
              t = "https:" + t;
            } else if (t.startsWith("/")) {
              continue;
            }
            const s = t.match(/([a-zA-Z0-9-]+\.(?:tmall|taobao)\.com)/);
            if (
              s &&
              !s[1].includes("detail.") &&
              !s[1].includes("item.") &&
              !s[1].includes("www.") &&
              !s[1].includes("login.") &&
              !s[1].includes("passport.") &&
              !s[1].includes("security.")
            ) {
              return s[1];
            }
          }
        }
        const e = new URLSearchParams(window.location.search);
        const s = e.get("shopUrl") || e.get("shop_url");
        if (s) {
          const t = s.match(/([a-zA-Z0-9-]+\.(?:tmall|taobao)\.com)/);
          if (t) {
            return t[1];
          }
        }
        if (window.TB && window.TB.Global && window.TB.Global.shopDomain) {
          return window.TB.Global.shopDomain;
        }
        if (document.referer) {
          const t = document.referer.match(
            /([a-zA-Z0-9-]+\.(?:tmall|taobao)\.com)/,
          );
          if (t && !t[1].includes("detail.") && !t[1].includes("item.")) {
            return t[1];
          }
        }
        const i = window.location.hostname;
        if (
          (!i.includes(".tmall.com") && !i.includes(".taobao.com")) ||
          i.includes("detail.") ||
          i.includes("item.")
        ) {
          return "detail.tmall.com";
        } else {
          return i;
        }
      } catch (t) {
        return "detail.tmall.com";
      }
    },
    getShopIdFromPage() {
      try {
        const t = [
          "[data-seller-id]",
          "[data-userid]",
          ".shop-info-simple",
          ".shopinfo",
          ".slogo",
          ".shop-name",
          "[data-shop-id]",
        ];
        for (let e of t) {
          const t = document.querySelector(e);
          if (t) {
            const e =
              t.getAttribute("data-seller-id") ||
              t.getAttribute("data-userid") ||
              t.getAttribute("data-shop-id");
            if (e) {
              this.shopInfo.wid = e;
              this.shopInfo.mid = `w-${e}-0`;
              if (
                !this.shopInfo.shopDomain ||
                this.shopInfo.shopDomain === "detail.tmall.com"
              ) {
                const e = t.querySelector(
                  'a[href*=".tmall.com"], a[href*=".taobao.com"]',
                );
                if (e) {
                  const t = e.getAttribute("href");
                  const s = t.match(/([a-zA-Z0-9-]+\.(?:tmall|taobao)\.com)/);
                  if (s) {
                    this.shopInfo.shopDomain = s[1];
                  }
                }
              }
              this.loadProducts();
              return;
            }
          }
        }
        if (window.TB && window.TB.Global) {
          const t = window.TB.Global.sellerId || window.TB.Global.userId;
          if (t) {
            this.shopInfo.wid = t;
            this.shopInfo.mid = `w-${t}-0`;
            if (window.TB.Global.shopDomain) {
              this.shopInfo.shopDomain = window.TB.Global.shopDomain;
            }
            this.loadProducts();
            return;
          }
        }
        this.$message.error("无法获取店铺ID，请稍后重试");
      } catch (t) {
        this.$message.error("获取店铺信息失败");
      }
    },
    loadProducts(t = 1, e = false) {
      if (this.sliderValidating) {
        return;
      }
      if (this.pageType === "newShop") {
        this.loadProductsNewShop(t, e);
        return;
      }
      if (!this.shopInfo.wid) {
        this.$message.error("店铺ID为空，无法加载商品");
        return;
      }
      if (this.loadedPages.has(t) && !e) {
        return;
      }
      if (t !== 1 || e) {
        this.loadingNextPage = true;
      } else {
        this.loading = true;
      }
      const s = new Date().getTime();
      const i = `${s}_111`;
      const a = new URLSearchParams(window.location.search);
      const n = a.get("spm") || "";
      let r = "";
      if (this.shopId) {
        r = this.buildShopDomain(this.shopId);
        this.shopInfo.shopDomain = r;
      } else if (
        this.shopInfo.shopDomain &&
        this.shopInfo.shopDomain !== "detail.tmall.com" &&
        !this.shopInfo.shopDomain.includes("login.")
      ) {
        r = this.shopInfo.shopDomain;
      } else {
        r = this.getShopDomain();
        if (
          !r ||
          r === "detail.tmall.com" ||
          r.includes("login.") ||
          r.includes("item.")
        ) {
          r = window.location.hostname;
        }
        this.shopInfo.shopDomain = r;
      }
      if (
        !r ||
        r.includes("login.") ||
        r.includes("item.") ||
        r === "detail.tmall.com"
      ) {
        this.$message.error("无法获取有效的店铺域名，请检查shopId是否正确传入");
        this.loading = false;
        this.loadingNextPage = false;
        return;
      }
      const l = window.location.protocol;
      const c = `${l}//${r}`;
      const d = [];
      d.push(`mid=${this.shopInfo.mid}`);
      d.push(`wid=${this.shopInfo.wid}`);
      d.push("path=/search.htm");
      d.push("search=y");
      if (n) {
        d.push(`spm=${encodeURIComponent(n)}`);
      }
      d.push(`orderType=${this.orderType}`);
      d.push(`_ksTS=${i}`);
      d.push(`pageNo=${t}`);
      d.push(`_t=${s}`);
      d.push("callback=jsonp1");
      d.push(`_=${s}`);
      const u = `${c}/i/asynSearch.htm?${d.join("&")}`;
      (0, o.V1)({
        requestUrl: u,
        fun: (s) => {
          this.loading = false;
          this.loadingNextPage = false;
          if (s && s.ret && Array.isArray(s.ret)) {
            const t = s.ret.some(
              (t) =>
                typeof t === "string" && t.includes("FAIL_SYS_USER_VALIDATE"),
            );
            if (t && s.data && s.data.url) {
              if (this.autoLoading) {
                this.autoLoading = false;
                this.countdownSeconds = 0;
                if (this.autoLoadTimer) {
                  clearTimeout(this.autoLoadTimer);
                  this.autoLoadTimer = null;
                }
                if (this.countdownTimer) {
                  clearInterval(this.countdownTimer);
                  this.countdownTimer = null;
                }
              }
              const t = s.ret.find(
                (t) => typeof t === "string" && t.includes("::"),
              );
              const e = t ? t.split("::").pop() : "需要滑块验证";
              this.$alert(
                `<div style="line-height: 1.8;">\n                  <p style="color: #E6A23C; font-weight: bold; margin-bottom: 10px;">\n                    <i class="el-icon-warning"></i> ${e}\n                  </p>\n                  <p style="margin-bottom: 10px;">请点击下方链接完成滑块验证：</p>\n                  <a href="${s.data.url}" target="_blank"\n                     style="color: #409EFF; text-decoration: underline; word-break: break-all;">\n                    ${s.data.url}\n                  </a>\n                  <p style="margin-top: 15px; color: #909399; font-size: 12px;">\n                    <i class="el-icon-info"></i> 验证完成后，关闭此窗口即可继续加载\n                  </p>\n                </div>`,
                "需要滑块验证",
                {
                  dangerouslyUseHTMLString: true,
                  confirmButtonText: "我已验证",
                  type: "warning",
                  customClass: "slider-validation-alert",
                },
              )
                .then(() => {
                  this.$message.success("您可以继续加载数据了");
                })
                .catch(() => {});
              return;
            }
          }
          let i = "";
          if (s && s.result) {
            i = s.result;
          } else if (s && s.data) {
            i = s.data;
          } else if (typeof s === "string") {
            i = s;
          } else if (s) {
            i = s.html || s.content || JSON.stringify(s);
          }
          if (i) {
            try {
              const s = this.parseProductsFromHtml(i, t);
              const a = s.products || [];
              const o = s.hasNextPage;
              const n = s.totalPages;
              if (e && a.length > 0) {
                this.allProducts = [...this.allProducts, ...a];
                this.filteredProducts = [...this.allProducts];
                this.loadedPages.add(t);
                this.loadedCount = this.allProducts.length;
                if (o) {
                  if (n > 0) {
                    this.totalProducts = n * this.pageSize;
                    if (this.pageRangeEnd < n) {
                      this.pageRangeEnd = n;
                    }
                  } else {
                    this.totalProducts = Math.max(
                      this.totalProducts,
                      this.loadedPages.size * this.pageSize,
                    );
                    this.pageRangeEnd = Math.max(this.pageRangeEnd, t + 1);
                  }
                } else {
                  this.isLastPageLoaded = true;
                  this.totalProducts = this.loadedCount;
                  this.pageRangeEnd = t;
                }
                this.$message.success(`第${t}页加载成功，共${a.length}个商品`);
                this.batchFetchCategories(a).catch((t) => {});
                this.batchFetchCollectCounts(a).catch((t) => {});
              } else if (a.length > 0) {
                this.allProducts = a;
                this.filteredProducts = [...a];
                this.loadedPages.clear();
                this.loadedPages.add(t);
                this.loadedCount = a.length;
                this.currentPage = t;
                this.pageRangeStart = t;
                if (o) {
                  this.isLastPageLoaded = false;
                  if (n > 0) {
                    this.totalProducts = n * this.pageSize;
                    this.pageRangeEnd = n;
                  } else {
                    this.totalProducts = Math.max(
                      this.totalProducts,
                      (t + 1) * this.pageSize,
                    );
                    this.pageRangeEnd = t + 1;
                  }
                } else {
                  this.isLastPageLoaded = true;
                  this.totalProducts = a.length;
                  this.pageRangeEnd = t;
                }
                this.batchFetchCategories(a).catch((t) => {});
                this.batchFetchCollectCounts(a).catch((t) => {});
              }
              this.scheduleNextAutoLoad();
            } catch (a) {
              this.$message.error("解析商品数据失败: " + a.message);
            }
          } else {
            this.$message.error("获取商品列表失败：返回数据格式不正确");
          }
        },
      });
    },
    loadProductsNewShop(t = 1, e = false) {
      if (this.sliderValidating) {
        return;
      }
      if (this.loadedPages.has(t) && !e) {
        return;
      }
      if (t !== 1 || e) {
        this.loadingNextPage = true;
      } else {
        this.loading = true;
      }
      const s = this.orderType === "time";
      if (s) {
        this.loadProductsNewShopBySimpleFetch(t, e);
      } else {
        this.loadProductsNewShopByAppSearch(t, e);
      }
    },
    loadProductsNewShopByAppSearch(t = 1, e = false) {
      const s = {
        wangpu_score: "_coefp",
        hotsell_desc: "_sales",
        price_desc: "_bid",
        price_asc: "bid",
      };
      const i = s[this.orderType] || "_coefp";
      const a = {
        m: "shopitemsearch",
        vm: "nw",
        style: "wf",
        sort: i,
        shopId: this.shopId || "",
        sellerId: this.sellerId || "",
        page: t,
      };
      (0, o.ML)({
        api: "mtop.taobao.wsearch.appsearch",
        v: "1.0",
        data: a,
        callback: (s) => {
          this.loading = false;
          this.loadingNextPage = false;
          if (s && s.code === "USER_CANCELLED") {
            this.stopAutoLoadOnSlider();
          } else {
            if (s && s.ret && Array.isArray(s.ret)) {
              const t = s.ret.some(
                (t) =>
                  typeof t === "string" && t.includes("FAIL_SYS_USER_VALIDATE"),
              );
              if (t) {
                this.stopAutoLoadOnSlider();
                return;
              }
            }
            if (s && s.ret && Array.isArray(s.ret)) {
              const t = s.ret.some(
                (t) => typeof t === "string" && t.includes("SUCCESS"),
              );
              if (!t) {
                const t = s.ret.find(
                  (t) => typeof t === "string" && t.includes("::"),
                );
                const e = t ? t.split("::").pop() : "请求失败";
                this.$message.error(e);
                return;
              }
            }
            if (s && s.data) {
              const i = parseInt(s.data.totalResults || "0", 10);
              const a = s.data.itemsArray || [];
              const o = a.map((t) => {
                let e = t.pic_path || "";
                if (!e && t.uprightImg) {
                  e = t.uprightImg;
                }
                e &&= e.replace(
                  /^https?:\/\/g\.search\d*\.alicdn\.com/,
                  "https://img.alicdn.com",
                );
                return {
                  itemId: String(t.item_id || ""),
                  title: t.title || "",
                  picUrl: e,
                  itemUrl: `https://item.taobao.com/item.htm?id=${t.item_id}`,
                  price: t.priceWap || t.priceWithRate || "价格未知",
                  soldCount: this.parseRealSales(t.realSales || "0"),
                  categoryName: "",
                  categoryFullPath: "",
                };
              });
              if (e && o.length > 0) {
                this.allProducts = [...this.allProducts, ...o];
                this.filteredProducts = [...this.allProducts];
                this.loadedPages.add(t);
                this.loadedCount = this.allProducts.length;
                if (this.loadedCount >= i || o.length === 0) {
                  this.isLastPageLoaded = true;
                  this.totalProducts = i;
                } else {
                  this.totalProducts = i;
                  const t = parseInt(s.data.totalPage || "1", 10);
                  if (this.pageRangeEnd < t) {
                    this.pageRangeEnd = t;
                  }
                }
                this.batchFetchCollectCounts(o).catch((t) => {});
              } else {
                this.allProducts = o;
                this.filteredProducts = o;
                this.loadedPages.add(t);
                this.loadedCount = o.length;
                this.totalProducts = i;
                const e = parseInt(s.data.totalPage || "1", 10);
                this.pageRangeEnd = Math.max(this.pageRangeEnd, e);
                if (o.length === 0 || this.loadedCount >= i) {
                  this.isLastPageLoaded = true;
                }
                this.batchFetchCollectCounts(o).catch((t) => {});
              }
              this.scheduleNextAutoLoad();
            } else {
              this.$message.error("获取商品列表失败：返回数据格式不正确");
            }
          }
        },
      });
    },
    loadProductsNewShopBySimpleFetch(t = 1, e = false) {
      const s = {
        wangpu_score: "popular",
        hotsell_desc: "uvsum365",
        time: "first_new",
        price_desc: "inshop_discount_price",
        price_asc: "inshop_discount_price",
      };
      const i = s[this.orderType] || "popular";
      let a = "";
      if (this.orderType === "price_desc") {
        a = "des";
      } else if (this.orderType === "price_asc") {
        a = "asc";
      }
      const n = {
        orderType: i,
        sortType: a,
        page: t,
        catId: 0,
        shopId: this.shopId || "",
        sellerId: this.sellerId || "",
        keyword: "",
      };
      (0, o.ML)({
        api: "mtop.taobao.shop.simple.item.fetch",
        v: "1.0",
        data: n,
        callback: (s) => {
          this.loading = false;
          this.loadingNextPage = false;
          if (s && s.code === "USER_CANCELLED") {
            this.stopAutoLoadOnSlider();
          } else {
            if (s && s.ret && Array.isArray(s.ret)) {
              const t = s.ret.some(
                (t) => typeof t === "string" && t.includes("SUCCESS"),
              );
              if (!t) {
                const t = s.ret.some(
                  (t) =>
                    typeof t === "string" &&
                    t.includes("FAIL_SYS_USER_VALIDATE"),
                );
                if (t) {
                  this.stopAutoLoadOnSlider();
                  return;
                }
                const e = s.ret.find(
                  (t) => typeof t === "string" && t.includes("::"),
                );
                const i = e ? e.split("::").pop() : "请求失败";
                this.$message.error(i);
                return;
              }
            }
            if (s && s.data) {
              const i = s.data.totalCnt || 0;
              const a = s.data.data || [];
              const o = a.map((t) => ({
                itemId: String(t.itemId || ""),
                title: t.title || "",
                picUrl: t.image || "",
                itemUrl:
                  t.itemUrl ||
                  `https://detail.tmall.com/item.htm?id=${t.itemId}`,
                price: "价格加密",
                soldCount: this.parseVagueSold(t.vagueSold365 || "0"),
                categoryName: "",
                categoryFullPath: "",
              }));
              if (e && o.length > 0) {
                this.allProducts = [...this.allProducts, ...o];
                this.filteredProducts = [...this.allProducts];
                this.loadedPages.add(t);
                this.loadedCount = this.allProducts.length;
                if (this.loadedCount >= i || o.length === 0) {
                  this.isLastPageLoaded = true;
                  this.totalProducts = i;
                } else {
                  this.totalProducts = i;
                  const t = Math.ceil(i / 20);
                  if (this.pageRangeEnd < t) {
                    this.pageRangeEnd = t;
                  }
                }
                this.batchFetchCollectCounts(o).catch((t) => {});
              } else {
                this.allProducts = o;
                this.filteredProducts = o;
                this.loadedPages.add(t);
                this.loadedCount = o.length;
                this.totalProducts = i;
                const e = Math.ceil(i / 20);
                this.pageRangeEnd = Math.max(this.pageRangeEnd, e);
                if (o.length === 0 || this.loadedCount >= i) {
                  this.isLastPageLoaded = true;
                }
                this.batchFetchCollectCounts(o).catch((t) => {});
              }
              this.scheduleNextAutoLoad();
            } else {
              this.$message.error("获取商品列表失败：返回数据格式不正确");
            }
          }
        },
      });
    },
    parseRealSales(t) {
      if (!t) {
        return 0;
      }
      const e = String(t)
        .replace(/[人付款]/g, "")
        .trim();
      const s = parseInt(e, 10);
      if (isNaN(s)) {
        return 0;
      } else {
        return s;
      }
    },
    parseVagueSold(t) {
      if (!t) {
        return 0;
      }
      const e = String(t).replace(/\+/g, "").trim();
      const s = parseInt(e, 10);
      if (isNaN(s)) {
        return 0;
      } else {
        return s;
      }
    },
    stopAutoLoadOnSlider() {
      if (this.autoLoadTimer) {
        clearTimeout(this.autoLoadTimer);
        this.autoLoadTimer = null;
      }
      this.countdownSeconds = 0;
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
        this.countdownTimer = null;
      }
      this.autoLoading = false;
      this.loading = false;
      this.loadingNextPage = false;
    },
    handleSliderValidation(t) {
      if (this.autoLoadTimer) {
        clearTimeout(this.autoLoadTimer);
        this.autoLoadTimer = null;
      }
      this.autoLoading = false;
      if (this.sliderValidating) {
        return;
      }
      this.sliderValidating = true;
      this.loading = false;
      this.loadingNextPage = false;
      const e = t.ret.find((t) => typeof t === "string" && t.includes("::"));
      const s = e ? e.split("::").pop() : "需要滑块验证";
      this.$alert(
        `<div style="line-height: 1.8;">\n          <p style="color: #E6A23C; font-weight: bold; margin-bottom: 10px;">\n            <i class="el-icon-warning"></i> ${s}\n          </p>\n          <p style="margin-bottom: 10px;">请点击下方链接完成滑块验证：</p>\n          <a href="${t.data.url}" target="_blank"\n             style="color: #409EFF; text-decoration: underline; word-break: break-all;">\n            ${t.data.url}\n          </a>\n          <p style="margin-top: 15px; color: #909399; font-size: 12px;">\n            <i class="el-icon-info"></i> 验证完成后，关闭此窗口即可继续加载\n          </p>\n        </div>`,
        "需要滑块验证",
        {
          dangerouslyUseHTMLString: true,
          confirmButtonText: "我已验证",
          type: "warning",
        },
      )
        .then(() => {
          this.sliderValidating = false;
          this.$message.success("您可以继续加载数据了");
        })
        .catch(() => {
          this.sliderValidating = false;
        });
    },
    parseProductsFromHtml(t, e = 1) {
      try {
        let e = t;
        const a = t.match(/^[^(]*\("(.*)"\)\s*$/s);
        if (a) {
          e = a[1];
          try {
            e = JSON.parse('"' + e + '"');
          } catch (s) {
            e = e
              .replace(/\\\\/g, "\0")
              .replace(/\\"/g, '"')
              .replace(/\\'/g, "'")
              .replace(/\\n/g, "\n")
              .replace(/\\r/g, "\r")
              .replace(/\\t/g, "\t")
              .replace(/\x00/g, "\\");
          }
        }
        const o = document.createElement("div");
        o.innerHTML = e;
        const n = [];
        const r = o.querySelectorAll("script");
        let l = [];
        for (const t of r) {
          const e = t.textContent || t.innerHTML;
          const i =
            e.match(/g_config\s*=\s*(\{[\s\S]*?\});/) ||
            e.match(/itemList\s*:\s*(\[[\s\S]*?\])/) ||
            e.match(/items\s*:\s*(\[[\s\S]*?\])/);
          if (i) {
            try {
              const t = i[1];
              const e = JSON.parse(t);
              if (Array.isArray(e)) {
                l = e;
                break;
              }
              if (e.itemList && Array.isArray(e.itemList)) {
                l = e.itemList;
                break;
              }
            } catch (s) {}
          }
        }
        if (l.length > 0) {
          l.forEach((t, e) => {
            try {
              n.push({
                itemId: t.itemId || t.id || "",
                title: t.title || t.name || `商品${t.itemId}`,
                picUrl: (t.picUrl || t.img || "").startsWith("//")
                  ? "https:" + (t.picUrl || t.img)
                  : t.picUrl || t.img || "",
                price: t.discntPrice || t.price || "价格未知",
                soldCount: t.soldCount || t.sales || "0",
                itemUrl:
                  t.itemUrl ||
                  `https://item.taobao.com/item.htm?id=${t.itemId || t.id}`,
              });
            } catch (s) {}
          });
          return n;
        }
        const c = [
          ".item5line1 > .item",
          ".item[data-id]",
          "dl.item",
          ".item5line1 .item",
          ".item-list > .item",
          ".product-item",
          ".goods-item",
          "[data-item-id]",
        ];
        let d = [];
        let u = "";
        for (const t of c) {
          d = o.querySelectorAll(t);
          if (d.length > 0) {
            u = t;
            break;
          }
        }
        if (d.length === 0) {
          const t = o.querySelectorAll(
            'a[href*="item.htm"], a[href*="item.taobao.com"], a[href*="detail.tmall.com"]',
          );
          d = t;
        }
        const p = o.querySelector(".pagination");
        if (p) {
          const t = [];
          for (let e = 0; e < d.length; e++) {
            const s = d[e];
            const i = s.compareDocumentPosition(p);
            if (i & Node.DOCUMENT_POSITION_FOLLOWING) {
              t.push(s);
            }
          }
          if (t.length !== d.length) {
            d = t;
          }
        }
        if (d.length > 0) {
          for (let t = 0; t < Math.min(3, d.length); t++) {
            d[t];
          }
        }
        d.forEach((t, e) => {
          try {
            let s = t;
            let i =
              s.getAttribute("data-id") ||
              s.getAttribute("data-item-id") ||
              s.getAttribute("data-itemid") ||
              "";
            if (!i) {
              const t =
                s.querySelector('a[href*="item.htm"]') ||
                s.querySelector('a[href*="detail.tmall.com"]');
              if (t) {
                const e = t.getAttribute("href") || t.href || "";
                const s =
                  e.match(/[?&]id=(\d+)/) || e.match(/\/item\/(\d+)\.htm/);
                if (s) {
                  i = s[1];
                }
              }
            }
            const a =
              s.querySelector(".photo img") ||
              s.querySelector("img[data-ks-lazyload]") ||
              s.querySelector("img[data-ks-lazyload-custom]") ||
              s.querySelector("img");
            let o = "";
            if (a) {
              o = a.getAttribute("alt") || "";
            }
            const r =
              (a &&
                (a.getAttribute("data-ks-lazyload") ||
                  a.getAttribute("data-ks-lazyload-custom") ||
                  a.getAttribute("src") ||
                  a.getAttribute("data-src"))) ||
              "";
            let l = "";
            let c = null;
            const d = s.outerHTML.match(
              /<!--\s*item\.discntPrice:\s*([\d.]+)\s*-->/,
            );
            if (d) {
              l = d[1];
            } else {
              c =
                s.querySelector(".c-price") ||
                s.querySelector(".price") ||
                s.querySelector(".g_price");
              if (c) {
                const t = c.innerHTML.trim();
                const e = document.createElement("div");
                e.innerHTML = t;
                const s = e.textContent || e.innerText || "";
                if (/[\d.¥￥元]/.test(s)) {
                  l = s.trim();
                }
              }
            }
            const u =
              s.querySelector(".sale-area .sale-num") ||
              s.querySelector(".sale-num");
            const p = u ? u.textContent.trim() : "0";
            const h = this.convertSoldCountToNumber(p);
            const g = i ? `https://item.taobao.com/item.htm?id=${i}` : "";
            let m = null;
            let f = "";
            let _ = null;
            f = s.getAttribute("atpanel") || "";
            if (f) {
              _ = s;
            }
            if (!f) {
              const t = s.querySelector("a[atpanel]");
              if (t) {
                f = t.getAttribute("atpanel") || "";
                _ = t;
              }
            }
            if (!f) {
              const t = s.querySelector("[atpanel]");
              if (t) {
                f = t.getAttribute("atpanel") || "";
                _ = t;
              }
            }
            if (f) {
              const t = f.split(",");
              if (t.length > 2) {
                m = t[2].trim();
              }
            } else if (e < 3) {
              const t = s.querySelectorAll("*");
              Array.from(t)
                .slice(0, 5)
                .forEach((t, e) => {
                  Array.from(t.attributes)
                    .map((t) => t.name)
                    .join(", ");
                });
            }
            let w = r;
            if (w.includes("assets.alicdn.com/s.gif")) {
              w = "";
            }
            if (w && w.startsWith("//")) {
              w = "https:" + w;
            }
            w &&= w.replace("_180x180.jpg", "");
            if (i) {
              n.push({
                itemId: i,
                title: o || `商品${i}`,
                picUrl: w,
                price: l || "价格未知",
                soldCount: h || 0,
                itemUrl: g,
                categoryId: m || null,
                categoryName: null,
                categoryFullPath: null,
              });
            }
          } catch (s) {}
        });
        const h = [];
        const g = new Set();
        for (const t of n) {
          if (!g.has(t.itemId)) {
            g.add(t.itemId);
            h.push(t);
          }
        }
        if (d.length > 0) {
          if (h.length > 0) {
            h.filter((t) => t.title && t.title !== `商品${t.itemId}`).length;
            h.filter((t) => t.price && t.price !== "价格未知").length;
            h.filter((t) => t.picUrl).length;
          }
          if (h.length === 0) {
            d.length;
          }
        }
        let m = false;
        let f = 0;
        try {
          const t = o.querySelector(".pagination");
          if (t) {
            const e = Array.from(t.querySelectorAll("a"));
            const s = e.filter((t) => t.textContent.includes("下一页"));
            const i = s.find((t) => !t.classList.contains("disable"));
            m = !!i || (s.length, false);
            const a = t.querySelectorAll("span, b, strong");
            for (const t of a) {
              const e = t.textContent.trim();
              const s = e.match(/(\d+)\/(\d+)/);
              if (s) {
                f = parseInt(s[2]);
                break;
              }
              const i = e.match(/共\s*(\d+)\s*页/);
              if (i) {
                f = parseInt(i[1]);
                break;
              }
            }
          } else {
            m = false;
          }
        } catch (i) {}
        return {
          products: h,
          hasNextPage: m,
          totalPages: f,
        };
      } catch (i) {
        this.$message.error("解析商品数据失败");
        return {
          products: [],
          hasNextPage: false,
          totalPages: 0,
        };
      }
    },
    handleSearch() {
      this.applyFiltersAndSearch();
    },
    applyFiltersAndSearch() {
      let t = [...this.allProducts];
      if (this.filterActive) {
        t = this.applyCustomFilter(t);
      }
      if (this.searchKeyword.trim()) {
        const e = this.searchKeyword.toLowerCase();
        t = t.filter(
          (t) =>
            t.title.toLowerCase().includes(e) ||
            t.itemId.includes(e) ||
            t.price.includes(e),
        );
      }
      this.filteredProducts = t;
    },
    applyCustomFilter(t) {
      return t.filter((t) => {
        if (this.filterSettings.titleKeywords.trim()) {
          const e = this.filterSettings.titleKeywords
            .split("\n")
            .map((t) => t.trim())
            .filter((t) => t);
          const s = t.title.toLowerCase();
          const i = this.filterSettings.titleMode;
          if (i === "equals") {
            const t = e.some((t) => s === t.toLowerCase());
            if (!t) {
              return false;
            }
          } else if (i === "contains") {
            const t = e.every((t) => s.includes(t.toLowerCase()));
            if (!t) {
              return false;
            }
          } else if (i === "excludes") {
            const t = e.some((t) => s.includes(t.toLowerCase()));
            if (t) {
              return false;
            }
          }
        }
        if (
          this.filterSettings.priceMin !== null ||
          this.filterSettings.priceMax !== null
        ) {
          const e = t.price.replace(/[^0-9.]/g, "");
          const s = parseFloat(e);
          if (isNaN(s)) {
            return false;
          }
          if (
            this.filterSettings.priceMin !== null &&
            s < this.filterSettings.priceMin
          ) {
            return false;
          }
          if (
            this.filterSettings.priceMax !== null &&
            s > this.filterSettings.priceMax
          ) {
            return false;
          }
        }
        if (
          this.filterSettings.salesMin !== null ||
          this.filterSettings.salesMax !== null
        ) {
          const e = t.soldCount || 0;
          if (
            this.filterSettings.salesMin !== null &&
            e < this.filterSettings.salesMin
          ) {
            return false;
          }
          if (
            this.filterSettings.salesMax !== null &&
            e > this.filterSettings.salesMax
          ) {
            return false;
          }
        }
        return true;
      });
    },
    applyFilter() {
      const t =
        this.filterSettings.titleKeywords.trim() ||
        this.filterSettings.priceMin !== null ||
        this.filterSettings.priceMax !== null ||
        this.filterSettings.salesMin !== null ||
        this.filterSettings.salesMax !== null;
      this.filterActive = t;
      this.applyFiltersAndSearch();
      this.showFilterDialog = false;
      if (t) {
        this.$message.success("过滤条件已应用");
      } else {
        this.$message.info("未设置过滤条件");
      }
    },
    resetFilter() {
      this.filterSettings = {
        titleMode: "contains",
        titleKeywords: "",
        priceMin: null,
        priceMax: null,
        salesMin: null,
        salesMax: null,
      };
      this.filterActive = false;
      this.applyFiltersAndSearch();
      this.$message.success("过滤条件已重置");
    },
    handleSelectionChange(t) {
      this.selectedProducts = t;
    },
    toggleSelectAll() {
      if (this.isAllSelected) {
        this.$refs.productTable.clearSelection();
      } else {
        this.filteredProducts.forEach((t) => {
          this.$refs.productTable.toggleRowSelection(t, true);
        });
      }
    },
    changeSortType(t) {
      if (this.orderType !== t) {
        this.orderType = t;
        this.handleSortChange();
      }
    },
    handleSortChange() {
      this.allProducts = [];
      this.filteredProducts = [];
      this.selectedProducts = [];
      this.loadedPages.clear();
      this.loadedCount = 0;
      this.currentPage = 1;
      this.pageRangeStart = 1;
      this.pageRangeEnd = 1;
      this.isLastPageLoaded = false;
      this.loadProducts(1, false);
    },
    handleTableSortChange({ column: t, prop: e, order: s }) {
      if (!s) {
        this.filteredProducts = [...this.allProducts];
        return;
      }
      let i = null;
      if (e === "price") {
        i = this.sortByPrice;
      } else if (e === "soldCount") {
        i = this.sortBySoldCount;
      }
      if (!i) {
        return;
      }
      const a = [...this.filteredProducts].sort((t, e) => {
        const a = i(t, e);
        if (s === "ascending") {
          return a;
        } else {
          return -a;
        }
      });
      this.filteredProducts = a;
      this.$nextTick(() => {
        if (this.$refs.productTable) {
          this.$refs.productTable.clearSelection();
        }
      });
    },
    loadNextPage() {
      if (this.sliderValidating) {
        this.$message.warning("请先完成滑块验证");
        return;
      }
      if (this.isAllPagesLoaded) {
        this.$message.info("所有页面已加载完成");
        return;
      }
      let t = 1;
      if (this.loadedPages.size > 0) {
        t = Math.max(...Array.from(this.loadedPages)) + 1;
      }
      this.loadProducts(t, true);
    },
    toggleAutoLoad() {
      if (this.autoLoading) {
        this.autoLoading = false;
        this.countdownSeconds = 0;
        if (this.autoLoadTimer) {
          clearTimeout(this.autoLoadTimer);
          this.autoLoadTimer = null;
        }
        if (this.countdownTimer) {
          clearInterval(this.countdownTimer);
          this.countdownTimer = null;
        }
        this.$message.info("已停止自动加载");
      } else {
        this.autoLoading = true;
        this.startAutoLoad();
      }
    },
    startAutoLoad() {
      if (this.isAllPagesLoaded) {
        this.autoLoading = false;
        this.$message.info("所有页面已加载完成");
        return;
      }
      const t = () => {
        if (!this.autoLoading || this.isAllPagesLoaded) {
          this.autoLoading = false;
          if (this.autoLoadTimer) {
            clearTimeout(this.autoLoadTimer);
            this.autoLoadTimer = null;
          }
          if (this.isAllPagesLoaded) {
            this.$message.success("所有页面已自动加载完成");
          }
          return;
        }
        let t = 1;
        if (this.loadedPages.size > 0) {
          t = Math.max(...Array.from(this.loadedPages)) + 1;
        }
        this.loadProducts(t, true);
      };
      t();
    },
    scheduleNextAutoLoad() {
      if (this.isAllPagesLoaded) {
        this.autoLoading = false;
        this.countdownSeconds = 0;
        if (this.autoLoadTimer) {
          clearTimeout(this.autoLoadTimer);
          this.autoLoadTimer = null;
        }
        if (this.countdownTimer) {
          clearInterval(this.countdownTimer);
          this.countdownTimer = null;
        }
        this.$message.success("所有页面已自动加载完成");
        return;
      }
      if (!this.autoLoading) {
        this.countdownSeconds = 0;
        return;
      }
      if (this.autoLoadTimer) {
        clearTimeout(this.autoLoadTimer);
      }
      if (this.countdownTimer) {
        clearInterval(this.countdownTimer);
      }
      const t = Math.floor(this.getLoadDelay / 1000);
      this.countdownSeconds = t;
      this.countdownTimer = setInterval(() => {
        if (this.countdownSeconds > 0) {
          this.countdownSeconds--;
        } else {
          clearInterval(this.countdownTimer);
          this.countdownTimer = null;
        }
      }, 1000);
      this.autoLoadTimer = setTimeout(() => {
        this.countdownSeconds = 0;
        if (this.countdownTimer) {
          clearInterval(this.countdownTimer);
          this.countdownTimer = null;
        }
        if (!this.autoLoading || this.isAllPagesLoaded) {
          return;
        }
        let t = 1;
        if (this.loadedPages.size > 0) {
          t = Math.max(...Array.from(this.loadedPages)) + 1;
        }
        this.loadProducts(t, true);
      }, this.getLoadDelay);
    },
    handlePageRangeChange() {
      const t = Math.max(1, this.pageRangeStart || 1);
      const e = Math.max(t, this.pageRangeEnd || t);
      this.pageRangeStart = t;
      this.pageRangeEnd = e;
      this.loadPageRange(t, e);
    },
    loadPageRange(t, e) {
      const s = [];
      for (let o = t; o <= e; o++) {
        if (!this.loadedPages.has(o)) {
          s.push(o);
        }
      }
      if (s.length === 0) {
        this.$message.info("指定范围的页面已全部加载");
        return;
      }
      let i = 0;
      const a = () => {
        if (i >= s.length) {
          this.$message.success(`已加载第${t}-${e}页`);
          return;
        }
        const o = s[i];
        this.loadProducts(o, true);
        i++;
        if (i < s.length) {
          setTimeout(a, this.getLoadDelay);
        } else {
          this.$message.success(`已加载第${t}-${e}页`);
        }
      };
      a();
    },
    copyText(t, e = "内容") {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard
            .writeText(t)
            .then(() => {
              this.$message.success(`${e}已复制到剪贴板`);
            })
            .catch(() => {
              this.$message.error("复制失败");
            });
        } else {
          const s = document.createElement("textarea");
          s.value = t;
          s.style.position = "fixed";
          s.style.opacity = "0";
          document.body.appendChild(s);
          s.select();
          try {
            const t = document.execCommand("copy");
            if (t) {
              this.$message.success(`${e}已复制到剪贴板`);
            } else {
              this.$message.error("复制失败");
            }
          } finally {
            document.body.removeChild(s);
          }
        }
      } catch (s) {
        this.$message.error("复制失败");
      }
    },
    copyTable() {
      const t =
        this.selectedProducts.length > 0
          ? this.selectedProducts
          : this.filteredProducts;
      if (t.length === 0) {
        this.$message.warning("没有可复制的数据");
        return;
      }
      let e = "商品标题\t商品ID\t图片链接\t商品价格\t付款人数\t商品链接\n";
      t.forEach((t) => {
        e += `${t.title}\t${t.itemId}\t${t.picUrl}\t${t.price}\t${t.soldCount || 0}\t${t.itemUrl}\n`;
      });
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard
            .writeText(e)
            .then(() => {
              this.$message.success(`已复制 ${t.length} 个商品到剪贴板`);
            })
            .catch(() => {
              this.$message.error("复制失败");
            });
        } else {
          const s = document.createElement("textarea");
          s.value = e;
          s.style.position = "fixed";
          s.style.opacity = "0";
          document.body.appendChild(s);
          s.select();
          try {
            const e = document.execCommand("copy");
            if (e) {
              this.$message.success(`已复制 ${t.length} 个商品到剪贴板`);
            } else {
              this.$message.error("复制失败");
            }
          } finally {
            document.body.removeChild(s);
          }
        }
      } catch (s) {
        this.$message.error("复制失败");
      }
    },
    exportTable() {
      const t =
        this.selectedProducts.length > 0
          ? this.selectedProducts
          : this.filteredProducts;
      if (t.length !== 0) {
        try {
          const e = [
            "主图链接",
            "ID",
            "标题",
            "商品价格",
            "付款人数",
            "收藏数",
            "店铺",
            "商品链接",
          ];
          const s = [e];
          t.forEach((t) => {
            s.push([
              t.picUrl || "",
              t.itemId || "",
              t.title || "",
              t.price || "",
              t.soldCount || 0,
              t.collectCount !== undefined ? t.collectCount : "",
              this.shopInfo.shopDomain || "",
              t.itemUrl || "",
            ]);
          });
          const i = s
            .map((t) =>
              t
                .map((t) => {
                  const e = String(t);
                  if (e.includes(",") || e.includes("\n") || e.includes('"')) {
                    return `"${e.replace(/"/g, '""')}"`;
                  } else {
                    return e;
                  }
                })
                .join(","),
            )
            .join("\n");
          const a = "﻿";
          const o = new Blob([a + i], {
            type: "text/csv;charset=utf-8;",
          });
          const n = new Date().toISOString().slice(0, 10).replace(/-/g, "");
          const r = `商品导出_${this.shopInfo.shopDomain || "shop"}_${n}.csv`;
          if (window.saveAs) {
            window.saveAs(o, r);
            this.$message.success(`已导出 ${t.length} 个商品`);
          } else {
            const e = document.createElement("a");
            if (e.download !== undefined) {
              const s = URL.createObjectURL(o);
              e.setAttribute("href", s);
              e.setAttribute("download", r);
              e.style.visibility = "hidden";
              document.body.appendChild(e);
              e.click();
              document.body.removeChild(e);
              URL.revokeObjectURL(s);
              this.$message.success(`已导出 ${t.length} 个商品`);
            } else {
              this.$message.error("您的浏览器不支持文件下载");
            }
          }
        } catch (e) {
          this.$message.error("导出失败: " + e.message);
        }
      } else {
        this.$message.warning("没有可导出的数据");
      }
    },
    async downloadImages() {
      const t =
        this.selectedProducts.length > 0
          ? this.selectedProducts
          : this.filteredProducts;
      if (t.length !== 0) {
        if (window.JSZip) {
          this.dialogVisibleDownload = true;
          this.DowPercentage = 0;
          this.totalDownloadCount = t.length;
          this.currentDownloadIndex = 0;
          this.downloadStatusText = `准备下载 ${t.length} 张图片...`;
          this.currentFileName = "";
          try {
            const i = new window.JSZip();
            let a = 0;
            let o = 0;
            this.DowPercentage = 5;
            this.downloadStatusText = "开始下载图片...";
            for (let c = 0; c < t.length; c++) {
              const n = t[c];
              this.currentDownloadIndex = c + 1;
              const r = (n.title || "商品")
                .replace(/[<>:"/\\|?*]/g, "")
                .substring(0, 30);
              this.currentFileName = `${r}_${n.itemId}`;
              if (!n.picUrl) {
                o++;
                const t =
                  Math.floor(
                    (this.currentDownloadIndex / this.totalDownloadCount) * 85,
                  ) + 5;
                this.DowPercentage = t;
                this.downloadStatusText = `正在下载 ${this.currentDownloadIndex}/${this.totalDownloadCount} 张图片...`;
                continue;
              }
              try {
                let t = n.picUrl;
                if (t.startsWith("//")) {
                  t = "https:" + t;
                }
                const e = await fetch(t, {
                  mode: "cors",
                });
                if (!e.ok) {
                  throw new Error(`HTTP ${e.status}`);
                }
                const s = await e.blob();
                const o = t.split(".").pop().split("?")[0] || "jpg";
                const l = `${r}_${n.itemId}.${o}`;
                i.file(l, s);
                a++;
              } catch (e) {
                o++;
                try {
                  let t = n.picUrl;
                  if (t.startsWith("//")) {
                    t = "https:" + t;
                  }
                  const e = new Image();
                  e.crossOrigin = "Anonymous";
                  await new Promise((s, r) => {
                    e.onload = () => {
                      try {
                        const t = document.createElement("canvas");
                        t.width = e.width;
                        t.height = e.height;
                        const r = t.getContext("2d");
                        r.drawImage(e, 0, 0);
                        const l = t.toDataURL("image/jpeg");
                        if (l && l.length > 100) {
                          const t = (n.title || "商品")
                            .replace(/[<>:"/\\|?*]/g, "")
                            .substring(0, 30);
                          const e = `${t}_${n.itemId}.jpg`;
                          i.file(e, l.substring(23), {
                            base64: true,
                          });
                          a++;
                          o--;
                        }
                        s();
                      } catch (t) {
                        r(t);
                      }
                    };
                    e.onerror = r;
                    e.src = t;
                  });
                } catch (s) {}
              }
              const l =
                Math.floor(
                  (this.currentDownloadIndex / this.totalDownloadCount) * 85,
                ) + 5;
              this.DowPercentage = l;
              this.downloadStatusText = `正在下载 ${this.currentDownloadIndex}/${this.totalDownloadCount} 张图片 (成功: ${a}, 失败: ${o})`;
            }
            if (a === 0) {
              this.$message.error("所有图片下载失败，请检查网络连接");
              this.dialogVisibleDownload = false;
              return;
            }
            this.DowPercentage = 90;
            this.downloadStatusText = "正在生成ZIP文件...";
            this.currentFileName = "";
            const n = await i.generateAsync({
              type: "blob",
              compression: "DEFLATE",
              compressionOptions: {
                level: 6,
              },
            });
            this.DowPercentage = 95;
            this.downloadStatusText = "正在保存文件...";
            const r = new Date().toISOString().slice(0, 10).replace(/-/g, "");
            const l = `商品主图_${this.shopInfo.shopDomain || "shop"}_${r}.zip`;
            this.saveFile(n, l);
            this.DowPercentage = 100;
            this.downloadStatusText = `下载完成！成功 ${a} 张${o > 0 ? `，失败 ${o} 张` : ""}`;
            setTimeout(() => {
              this.dialogVisibleDownload = false;
              this.DowPercentage = 0;
              this.currentDownloadIndex = 0;
              this.totalDownloadCount = 0;
              this.currentFileName = "";
            }, 2000);
          } catch (e) {
            this.$message.error("打包下载失败: " + e.message);
            this.dialogVisibleDownload = false;
          }
        } else {
          this.$message.error("缺少JSZip库，无法打包下载");
        }
      } else {
        this.$message.warning("没有可下载的图片");
      }
    },
    handleDownloadCommand(t) {
      if (t === "excel") {
        this.exportTable();
      } else if (t === "images") {
        this.downloadImages();
      }
    },
    handleImageError(t) {
      t.target.src = "https://via.placeholder.com/50x50?text=No+Image";
    },
    async downloadMainImage(t) {
      if (this.isDownloading) {
        this.$message.warning("正在下载中，请稍候...");
      } else if (window.JSZip) {
        this.isDownloading = true;
        this.dialogVisibleDownload = true;
        this.DowPercentage = 0;
        this.downloadStatusText = "准备开始下载...";
        try {
          const e = new window.JSZip();
          const s = t.picUrl || t.imgUrl || "";
          if (!s) {
            this.$message.error("未找到商品主图");
            this.isDownloading = false;
            this.dialogVisibleDownload = false;
            return;
          }
          this.DowPercentage = 10;
          this.downloadStatusText = "正在下载图片...";
          this.currentFileName = t.title ? t.title.substring(0, 30) : "主图";
          const i = await fetch(s);
          if (!i.ok) {
            throw new Error("图片下载失败");
          }
          this.DowPercentage = 50;
          this.downloadStatusText = "正在处理图片数据...";
          const a = await i.blob();
          let o = "jpg";
          const n = s.split(".");
          if (n.length > 1) {
            const t = n[n.length - 1].toLowerCase();
            if (["jpg", "jpeg", "png", "gif", "webp"].includes(t)) {
              o = t;
            }
          }
          const r = (t.title || "主图")
            .replace(/[<>:"/\\|?*]/g, "")
            .substring(0, 30);
          const l = `${r}_${t.itemId || Date.now()}.${o}`;
          this.DowPercentage = 80;
          this.downloadStatusText = "正在打包ZIP文件...";
          this.currentFileName = l;
          e.file(l, a);
          this.DowPercentage = 90;
          this.downloadStatusText = "正在生成ZIP文件...";
          const c = await e.generateAsync({
            type: "blob",
          });
          const d = `${r}_主图.zip`;
          this.saveFile(c, d);
          this.DowPercentage = 100;
          this.downloadStatusText = "下载完成！";
          setTimeout(() => {
            this.dialogVisibleDownload = false;
            this.isDownloading = false;
            this.DowPercentage = 0;
            this.downloadStatusText = "准备开始下载...";
            this.currentFileName = "";
          }, 2000);
        } catch (e) {
          this.$message.error("下载失败: " + e.message);
          this.isDownloading = false;
          this.dialogVisibleDownload = false;
          this.DowPercentage = 0;
          this.downloadStatusText = "准备开始下载...";
          this.currentFileName = "";
        }
      } else {
        this.$message.error("缺少JSZip库，无法打包下载");
      }
    },
    onDownloadDialogClose() {
      this.isDownloading = false;
      this.DowPercentage = 0;
      this.downloadStatusText = "准备开始下载...";
      this.currentDownloadIndex = 0;
      this.totalDownloadCount = 0;
      this.currentFileName = "";
    },
    saveFile(t, e) {
      if (typeof window.saveAs === "function") {
        window.saveAs(t, e);
        return;
      }
      const s = URL.createObjectURL(t);
      const i = document.createElement("a");
      i.href = s;
      i.download = e;
      i.style.display = "none";
      document.body.appendChild(i);
      i.click();
      setTimeout(() => {
        document.body.removeChild(i);
        URL.revokeObjectURL(s);
      }, 100);
    },
  },
  beforeDestroy() {
    if (this.autoLoadTimer) {
      clearTimeout(this.autoLoadTimer);
      this.autoLoadTimer = null;
    }
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
  },
};
var D = P;
var T = (0, u.A)(D, i, a, false, null, "10ff9624", null);
var E = T.exports;

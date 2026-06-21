require.d(exports, {
  A: function () {
    return p;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    [
      e(
        "el-button",
        {
          attrs: {
            type: "text",
            size: "mini",
            icon: "el-icon-data-analysis",
          },
          on: {
            click: t.openAnalysisDialog,
          },
        },
        [t._v(" 市场分析 ")],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "市场分析 - 参数设置",
            visible: t.dialogVisible,
            width: "700px",
            "append-to-body": "",
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisible = e;
            },
          },
        },
        [
          e(
            "el-form",
            {
              ref: "analysisForm",
              attrs: {
                model: t.analysisForm,
                "label-width": "100px",
                size: "small",
              },
            },
            [
              e(
                "el-form-item",
                {
                  attrs: {
                    label: "搜索排序",
                    required: "",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "sort-radio-container",
                    },
                    [
                      e(
                        "el-radio-group",
                        {
                          attrs: {
                            size: "small",
                          },
                          model: {
                            value: t.analysisForm.sort,
                            callback: function (e) {
                              t.$set(t.analysisForm, "sort", e);
                            },
                            expression: "analysisForm.sort",
                          },
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "sort-row-single",
                            },
                            [
                              e(
                                "el-radio",
                                {
                                  staticClass: "sort-radio-item",
                                  attrs: {
                                    label: "_coefp",
                                  },
                                },
                                [t._v("综合排序")],
                              ),
                              e(
                                "el-radio",
                                {
                                  staticClass: "sort-radio-item",
                                  attrs: {
                                    label: "_sale",
                                  },
                                },
                                [t._v("销量排序")],
                              ),
                              e(
                                "el-radio",
                                {
                                  staticClass: "sort-radio-item",
                                  attrs: {
                                    label: "bid",
                                  },
                                },
                                [t._v("价格升序")],
                              ),
                              e(
                                "el-radio",
                                {
                                  staticClass: "sort-radio-item",
                                  attrs: {
                                    label: "_bid",
                                  },
                                },
                                [t._v("价格降序")],
                              ),
                              e(
                                "el-radio",
                                {
                                  staticClass: "sort-radio-item",
                                  attrs: {
                                    label: "credit",
                                  },
                                },
                                [t._v("信用排序")],
                              ),
                            ],
                            1,
                          ),
                        ],
                      ),
                    ],
                    1,
                  ),
                ],
              ),
              e(
                "el-form-item",
                {
                  attrs: {
                    label: "发货地",
                  },
                },
                [
                  e(
                    "el-popover",
                    {
                      attrs: {
                        placement: "bottom",
                        width: "600",
                        trigger: "click",
                        "popper-class": "location-popover",
                      },
                      model: {
                        value: t.locationPopoverVisible,
                        callback: function (e) {
                          t.locationPopoverVisible = e;
                        },
                        expression: "locationPopoverVisible",
                      },
                    },
                    [
                      e("el-input", {
                        staticStyle: {
                          width: "20%",
                        },
                        attrs: {
                          slot: "reference",
                          placeholder: "请选择发货地",
                          readonly: "",
                          clearable: "",
                          "suffix-icon": "el-icon-arrow-down",
                        },
                        on: {
                          clear: function (e) {
                            t.analysisForm.location = "";
                          },
                        },
                        slot: "reference",
                        model: {
                          value: t.analysisForm.location,
                          callback: function (e) {
                            t.$set(t.analysisForm, "location", e);
                          },
                          expression: "analysisForm.location",
                        },
                      }),
                      e(
                        "div",
                        {
                          staticClass: "location-selector-container",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "location-group",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "location-row",
                                },
                                t._l(t.hotCities, function (s) {
                                  return e(
                                    "span",
                                    {
                                      key: s,
                                      class: [
                                        "location-tag",
                                        {
                                          active: t.analysisForm.location === s,
                                        },
                                      ],
                                      on: {
                                        click: function (e) {
                                          return t.selectLocation(s);
                                        },
                                      },
                                    },
                                    [t._v(" " + t._s(s) + " ")],
                                  );
                                }),
                                0,
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "location-group",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "location-row",
                                },
                                t._l(t.regions, function (s) {
                                  return e(
                                    "span",
                                    {
                                      key: s,
                                      class: [
                                        "location-tag",
                                        {
                                          active: t.analysisForm.location === s,
                                        },
                                      ],
                                      on: {
                                        click: function (e) {
                                          return t.selectLocation(s);
                                        },
                                      },
                                    },
                                    [t._v(" " + t._s(s) + " ")],
                                  );
                                }),
                                0,
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "location-group",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "location-row",
                                },
                                t._l(t.otherCities, function (s) {
                                  return e(
                                    "span",
                                    {
                                      key: s,
                                      class: [
                                        "location-tag",
                                        {
                                          active: t.analysisForm.location === s,
                                        },
                                      ],
                                      on: {
                                        click: function (e) {
                                          return t.selectLocation(s);
                                        },
                                      },
                                    },
                                    [t._v(" " + t._s(s) + " ")],
                                  );
                                }),
                                0,
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "location-group",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "location-row",
                                },
                                t._l(t.provinces, function (s) {
                                  return e(
                                    "span",
                                    {
                                      key: s,
                                      class: [
                                        "location-tag",
                                        {
                                          active: t.analysisForm.location === s,
                                        },
                                      ],
                                      on: {
                                        click: function (e) {
                                          return t.selectLocation(s);
                                        },
                                      },
                                    },
                                    [t._v(" " + t._s(s) + " ")],
                                  );
                                }),
                                0,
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
              ),
              e(
                "el-form-item",
                {
                  attrs: {
                    label: "搜索内容",
                    required: "",
                  },
                },
                [
                  e("el-input", {
                    attrs: {
                      placeholder: "请输入搜索关键词",
                      clearable: "",
                      maxlength: "100",
                      "show-word-limit": "",
                    },
                    model: {
                      value: t.analysisForm.keyword,
                      callback: function (e) {
                        t.$set(t.analysisForm, "keyword", e);
                      },
                      expression: "analysisForm.keyword",
                    },
                  }),
                ],
                1,
              ),
              e(
                "el-row",
                {
                  attrs: {
                    gutter: 16,
                  },
                },
                [
                  e(
                    "el-col",
                    {
                      attrs: {
                        span: 12,
                      },
                    },
                    [
                      e(
                        "el-form-item",
                        {
                          attrs: {
                            label: "最低价格",
                          },
                        },
                        [
                          e("el-input-number", {
                            staticStyle: {
                              width: "100%",
                            },
                            attrs: {
                              min: 0,
                              precision: 2,
                              placeholder: "不限制",
                              "controls-position": "right",
                            },
                            model: {
                              value: t.analysisForm.startPrice,
                              callback: function (e) {
                                t.$set(t.analysisForm, "startPrice", e);
                              },
                              expression: "analysisForm.startPrice",
                            },
                          }),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                  e(
                    "el-col",
                    {
                      attrs: {
                        span: 12,
                      },
                    },
                    [
                      e(
                        "el-form-item",
                        {
                          attrs: {
                            label: "最高价格",
                          },
                        },
                        [
                          e("el-input-number", {
                            staticStyle: {
                              width: "100%",
                            },
                            attrs: {
                              min: 0,
                              precision: 2,
                              placeholder: "不限制",
                              "controls-position": "right",
                            },
                            model: {
                              value: t.analysisForm.endPrice,
                              callback: function (e) {
                                t.$set(t.analysisForm, "endPrice", e);
                              },
                              expression: "analysisForm.endPrice",
                            },
                          }),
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
            1,
          ),
          e(
            "div",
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
                  on: {
                    click: function (e) {
                      t.dialogVisible = false;
                    },
                  },
                },
                [t._v("取 消")],
              ),
              e(
                "el-button",
                {
                  attrs: {
                    type: "primary",
                    loading: t.analyzing,
                  },
                  on: {
                    click: t.startAnalysis,
                  },
                },
                [
                  t._v(
                    " " + t._s(t.analyzing ? "分析中..." : "开始分析") + " ",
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
        "kd-dialog",
        {
          attrs: {
            title: "市场分析结果",
            visible: t.resultDialogVisible,
            width: "80%",
            "append-to-body": "",
            top: "5vh",
            "close-on-click-modal": false,
          },
          on: {
            "update:visible": function (e) {
              t.resultDialogVisible = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticClass: "analysis-result-container",
            },
            [
              e(
                "el-tabs",
                {
                  staticClass: "result-tabs",
                  on: {
                    "tab-click": t.handleTabClick,
                  },
                  model: {
                    value: t.activeTab,
                    callback: function (e) {
                      t.activeTab = e;
                    },
                    expression: "activeTab",
                  },
                },
                [
                  e(
                    "el-tab-pane",
                    {
                      attrs: {
                        label: "源数据",
                        name: "source",
                      },
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "source-data-container",
                        },
                        [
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
                                  e("el-input", {
                                    staticStyle: {
                                      width: "250px",
                                      "margin-right": "10px",
                                    },
                                    attrs: {
                                      placeholder: "全局搜索商品...",
                                      "prefix-icon": "el-icon-search",
                                      size: "small",
                                      clearable: "",
                                    },
                                    on: {
                                      input: t.filterTableData,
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
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "small",
                                        icon: "el-icon-document-copy",
                                      },
                                      on: {
                                        click: t.copyTableData,
                                      },
                                    },
                                    [t._v(" 复制表格 ")],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "small",
                                        type: "primary",
                                        icon: "el-icon-download",
                                      },
                                      on: {
                                        click: t.exportTableData,
                                      },
                                    },
                                    [t._v(" 导出表格 ")],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "small",
                                        type: "success",
                                        icon: "el-icon-picture",
                                        loading: t.downloadingImages,
                                      },
                                      on: {
                                        click: t.downloadAllImages,
                                      },
                                    },
                                    [t._v(" 下载主图 ")],
                                  ),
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
                                    "span",
                                    {
                                      staticClass: "data-info",
                                    },
                                    [
                                      t._v(
                                        "共 " +
                                          t._s(t.filteredTableData.length) +
                                          " 条数据",
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "el-table",
                            {
                              ref: "sourceDataTable",
                              staticClass: "compact-table",
                              staticStyle: {
                                width: "100%",
                              },
                              attrs: {
                                data: t.paginatedTableData,
                                height: "450",
                                stripe: "",
                                size: "mini",
                                "header-cell-style": {
                                  padding: "6px 4px",
                                  fontSize: "12px",
                                },
                                "cell-style": {
                                  padding: "4px",
                                },
                              },
                            },
                            [
                              e("el-table-column", {
                                attrs: {
                                  type: "index",
                                  label: "#",
                                  width: "50",
                                  index: t.getTableIndex,
                                  align: "center",
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "title",
                                  label: "商品信息",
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
                                            staticClass: "product-info",
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "product-image",
                                              },
                                              [
                                                e("img", {
                                                  staticClass:
                                                    "product-thumbnail",
                                                  attrs: {
                                                    src: s.row.img,
                                                    alt: s.row.title,
                                                  },
                                                  on: {
                                                    error: t.handleImageError,
                                                  },
                                                }),
                                              ],
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "product-details",
                                              },
                                              [
                                                e(
                                                  "a",
                                                  {
                                                    staticClass: "product-link",
                                                    attrs: {
                                                      href: s.row.productUrl,
                                                      target: "_blank",
                                                      title: s.row.title,
                                                    },
                                                  },
                                                  [
                                                    t._v(
                                                      " " +
                                                        t._s(
                                                          t.truncateTitle(
                                                            s.row.title,
                                                            15,
                                                          ),
                                                        ) +
                                                        " ",
                                                    ),
                                                  ],
                                                ),
                                                s.row.itemId
                                                  ? e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "product-id",
                                                      },
                                                      [
                                                        t._v(
                                                          " ID: " +
                                                            t._s(s.row.itemId) +
                                                            " ",
                                                        ),
                                                      ],
                                                    )
                                                  : t._e(),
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
                                  prop: "originalPrice",
                                  label: "原价",
                                  "min-width": "80",
                                  sortable: "",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (s) {
                                      return [
                                        e(
                                          "span",
                                          {
                                            staticClass: "original-price",
                                          },
                                          [
                                            t._v(
                                              "¥" +
                                                t._s(
                                                  (
                                                    s.row.originalPrice || 0
                                                  ).toFixed(2),
                                                ),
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
                                  prop: "currentPrice",
                                  label: "现价",
                                  "min-width": "80",
                                  sortable: "",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (s) {
                                      return [
                                        e(
                                          "span",
                                          {
                                            staticClass: "current-price",
                                          },
                                          [
                                            t._v(
                                              "¥" +
                                                t._s(
                                                  (
                                                    s.row.currentPrice || 0
                                                  ).toFixed(2),
                                                ),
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
                                  prop: "paymentCountNum",
                                  label: "付款数",
                                  "min-width": "90",
                                  "show-overflow-tooltip": "",
                                  sortable: "",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (e) {
                                      return [
                                        t._v(
                                          " " + t._s(e.row.paymentCount) + " ",
                                        ),
                                      ];
                                    },
                                  },
                                ]),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "categoryName",
                                  label: "类目",
                                  "min-width": "120",
                                  "show-overflow-tooltip": true,
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (s) {
                                      return [
                                        e(
                                          "div",
                                          {
                                            staticClass: "category-content",
                                          },
                                          [
                                            t._v(
                                              " " +
                                                t._s(
                                                  s.row.categoryName ||
                                                    s.row.category ||
                                                    "未知类目",
                                                ) +
                                                " ",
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
                                  prop: "sameCount",
                                  label: "同款数",
                                  "min-width": "80",
                                  sortable: "",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (e) {
                                      return [
                                        t._v(
                                          " " +
                                            t._s(e.row.sameCount || 0) +
                                            " ",
                                        ),
                                      ];
                                    },
                                  },
                                ]),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "sellerNick",
                                  label: "掌柜名",
                                  "min-width": "120",
                                  "show-overflow-tooltip": "",
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "positionType",
                                  label: "占位类型",
                                  "min-width": "100",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (s) {
                                      return [
                                        e(
                                          "el-tag",
                                          {
                                            attrs: {
                                              type: t.getPositionTypeColor(
                                                s.row.positionType,
                                              ),
                                              size: "mini",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " +
                                                t._s(s.row.positionType) +
                                                " ",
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
                                  prop: "shopName",
                                  label: "店铺名称",
                                  "min-width": "140",
                                  "show-overflow-tooltip": "",
                                  sortable: "",
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "platform",
                                  label: "平台",
                                  "min-width": "70",
                                  sortable: "",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (s) {
                                      return [
                                        e(
                                          "el-tag",
                                          {
                                            attrs: {
                                              type:
                                                s.row.platform === "天猫"
                                                  ? "danger"
                                                  : "primary",
                                              size: "mini",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " + t._s(s.row.platform) + " ",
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
                                  prop: "shopType",
                                  label: "店铺类型",
                                  "min-width": "100",
                                  sortable: "",
                                },
                                scopedSlots: t._u([
                                  {
                                    key: "default",
                                    fn: function (s) {
                                      return [
                                        e(
                                          "el-tag",
                                          {
                                            attrs: {
                                              type: t.getShopTypeTagType(
                                                s.row.shopType,
                                              ),
                                              size: "mini",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " + t._s(s.row.shopType) + " ",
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
                                  prop: "location",
                                  label: "发货地",
                                  "min-width": "100",
                                  "show-overflow-tooltip": "",
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "操作",
                                  width: "70",
                                  align: "center",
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
                                              type: "text",
                                              size: "mini",
                                              disabled: !s.row.productUrl,
                                            },
                                            on: {
                                              click: function (e) {
                                                return t.openProduct(
                                                  s.row.productUrl,
                                                );
                                              },
                                            },
                                          },
                                          [t._v(" 查看 ")],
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
                              staticClass: "bottom-bar",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "bottom-left",
                                },
                                [
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "small",
                                        loading: t.loadingNextPage,
                                      },
                                      on: {
                                        click: t.loadNextPage,
                                      },
                                    },
                                    [t._v(" 加载下一页 ")],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "auto-load-section",
                                    },
                                    [
                                      e("span", [t._v("自动加载：")]),
                                      e("el-input-number", {
                                        staticStyle: {
                                          width: "80px",
                                          margin: "0 5px",
                                        },
                                        attrs: {
                                          min: 1,
                                          max: 100,
                                          size: "small",
                                          "controls-position": "right",
                                        },
                                        model: {
                                          value: t.autoLoadStart,
                                          callback: function (e) {
                                            t.autoLoadStart = e;
                                          },
                                          expression: "autoLoadStart",
                                        },
                                      }),
                                      e("span", [t._v("到")]),
                                      e("el-input-number", {
                                        staticStyle: {
                                          width: "80px",
                                          margin: "0 5px",
                                        },
                                        attrs: {
                                          min: 1,
                                          max: 100,
                                          size: "small",
                                          "controls-position": "right",
                                        },
                                        model: {
                                          value: t.autoLoadEnd,
                                          callback: function (e) {
                                            t.autoLoadEnd = e;
                                          },
                                          expression: "autoLoadEnd",
                                        },
                                      }),
                                      e("span", [t._v("页")]),
                                      e(
                                        "el-button",
                                        {
                                          staticStyle: {
                                            "margin-left": "10px",
                                          },
                                          attrs: {
                                            size: "small",
                                            type: "primary",
                                            loading: t.autoLoading,
                                          },
                                          on: {
                                            click: t.startAutoLoad,
                                          },
                                        },
                                        [
                                          t._v(
                                            " " +
                                              t._s(
                                                t.autoLoading
                                                  ? `加载中 ${t.autoLoadCurrent}/${t.autoLoadEnd}`
                                                  : "开始加载",
                                              ) +
                                              " ",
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
                                  staticClass: "bottom-right",
                                },
                                [
                                  e("el-pagination", {
                                    attrs: {
                                      "current-page": t.currentPage,
                                      "page-sizes": [20, 50, 100, 200],
                                      "page-size": t.pageSize,
                                      layout:
                                        "total, sizes, prev, pager, next, jumper",
                                      total: t.filteredTableData.length,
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
                      ),
                    ],
                  ),
                  e(
                    "el-tab-pane",
                    {
                      attrs: {
                        label: "统计分析",
                        name: "analysis",
                      },
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "analysis-charts-container",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "chart-section",
                            },
                            [
                              e(
                                "h3",
                                {
                                  staticClass: "chart-title",
                                },
                                [t._v("付款人数分布")],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "chart-wrapper",
                                },
                                [
                                  e("div", {
                                    staticStyle: {
                                      width: "100%",
                                      height: "300px",
                                    },
                                    attrs: {
                                      id: "paymentChart",
                                    },
                                  }),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "chart-section",
                            },
                            [
                              e(
                                "h3",
                                {
                                  staticClass: "chart-title",
                                },
                                [t._v("价格分布")],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "chart-controls",
                                },
                                [
                                  e("span", [t._v("搜索词：蓝牙机械键盘")]),
                                  e("span", [t._v("类目：全部")]),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "chart-wrapper",
                                },
                                [
                                  e("div", {
                                    staticStyle: {
                                      width: "100%",
                                      height: "300px",
                                    },
                                    attrs: {
                                      id: "priceChart",
                                    },
                                  }),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "chart-section",
                            },
                            [
                              e(
                                "h3",
                                {
                                  staticClass: "chart-title",
                                },
                                [t._v("地域分布")],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "chart-wrapper",
                                },
                                [
                                  e("div", {
                                    staticStyle: {
                                      width: "100%",
                                      height: "400px",
                                    },
                                    attrs: {
                                      id: "regionChart",
                                    },
                                  }),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "el-row",
                            {
                              attrs: {
                                gutter: 20,
                              },
                            },
                            [
                              e(
                                "el-col",
                                {
                                  attrs: {
                                    span: 12,
                                  },
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "chart-section",
                                    },
                                    [
                                      e(
                                        "h3",
                                        {
                                          staticClass: "chart-title",
                                        },
                                        [t._v("店铺类型分析")],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "chart-controls",
                                        },
                                        [
                                          e("span", [t._v("选择范围：全部")]),
                                          e("span", [
                                            t._v(
                                              "商品数量：" +
                                                t._s(
                                                  t.analysisResult
                                                    .totalProducts || 0,
                                                ),
                                            ),
                                          ]),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "chart-wrapper",
                                        },
                                        [
                                          e("div", {
                                            staticStyle: {
                                              width: "100%",
                                              height: "300px",
                                            },
                                            attrs: {
                                              id: "shopTypeChart",
                                            },
                                          }),
                                        ],
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                              e(
                                "el-col",
                                {
                                  attrs: {
                                    span: 12,
                                  },
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "chart-section",
                                    },
                                    [
                                      e(
                                        "h3",
                                        {
                                          staticClass: "chart-title",
                                        },
                                        [t._v("类目分析")],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "chart-controls",
                                        },
                                        [
                                          e("span", [t._v("选择范围：全部")]),
                                          e("span", [
                                            t._v(
                                              "类目数量：" +
                                                t._s(
                                                  t.analysisResult
                                                    .categoryCount || 0,
                                                ),
                                            ),
                                          ]),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "chart-wrapper",
                                        },
                                        [
                                          e("div", {
                                            staticStyle: {
                                              width: "100%",
                                              height: "300px",
                                            },
                                            attrs: {
                                              id: "categoryChart",
                                            },
                                          }),
                                        ],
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
                      ),
                    ],
                  ),
                ],
                1,
              ),
            ],
            1,
          ),
        ],
      ),
      e(
        "kd-dialog",
        {
          staticClass: "progress-dialog",
          attrs: {
            title: "正在下载商品图片",
            visible: t.downloadingImages,
            "close-on-click-modal": false,
            "close-on-press-escape": false,
            "show-close": false,
            width: "400px",
            center: "",
          },
          on: {
            "update:visible": function (e) {
              t.downloadingImages = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticClass: "download-progress",
            },
            [
              e(
                "div",
                {
                  staticClass: "progress-text",
                },
                [
                  t._v(
                    " 正在下载第 " +
                      t._s(t.downloadCurrent) +
                      " 张，共 " +
                      t._s(t.downloadTotal) +
                      " 张图片 ",
                  ),
                ],
              ),
              e("el-progress", {
                attrs: {
                  percentage: t.downloadProgress,
                  "stroke-width": 8,
                  status: "success",
                  "show-text": true,
                },
              }),
              e(
                "div",
                {
                  staticClass: "progress-text",
                },
                [t._v(" 请耐心等待，不要关闭页面... ")],
              ),
            ],
            1,
          ),
        ],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "市场分析进度",
            visible: t.progressDialogVisible,
            width: "500px",
            "append-to-body": "",
            "close-on-click-modal": false,
            "close-on-press-escape": false,
            "show-close": false,
          },
          on: {
            "update:visible": function (e) {
              t.progressDialogVisible = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticClass: "analysis-progress-content",
            },
            [
              e(
                "div",
                {
                  staticClass: "progress-section",
                },
                [
                  e("h4", [t._v("分析进度")]),
                  e("el-progress", {
                    attrs: {
                      percentage: t.analysisProgress,
                      status: t.analysisCompleted
                        ? "success"
                        : t.analysisFailed
                          ? "exception"
                          : "",
                      "stroke-width": 20,
                    },
                  }),
                  e(
                    "p",
                    {
                      staticClass: "progress-text",
                    },
                    [t._v(t._s(t.analysisProgressText))],
                  ),
                ],
                1,
              ),
              t.currentPageInfo
                ? e(
                    "div",
                    {
                      staticClass: "current-page-info",
                    },
                    [
                      e("p", [
                        e("strong", [t._v("当前页面：")]),
                        t._v("第 " + t._s(t.currentPageInfo.page) + " 页"),
                      ]),
                      e("p", [
                        e("strong", [t._v("本页商品：")]),
                        t._v(t._s(t.currentPageInfo.count) + " 个"),
                      ]),
                      e("p", [
                        e("strong", [t._v("累计商品：")]),
                        t._v(t._s(t.currentPageInfo.total) + " 个"),
                      ]),
                    ],
                  )
                : t._e(),
            ],
          ),
          t.analysisCompleted || t.analysisFailed
            ? e(
                "div",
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
                        type: "primary",
                      },
                      on: {
                        click: function (e) {
                          t.progressDialogVisible = false;
                        },
                      },
                    },
                    [
                      t._v(
                        " " +
                          t._s(t.analysisCompleted ? "查看结果" : "确定") +
                          " ",
                      ),
                    ],
                  ),
                ],
                1,
              )
            : t._e(),
        ],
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
var o = require("./2224.js");
require("./9264.js");
var n = require("./169.js");
var r = require("./4887.js");
var l = {
  name: "MarketAnalysis",
  components: {
    KdDialog: r.A,
  },
  props: {
    defaultKeyword: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      dialogVisible: false,
      resultDialogVisible: false,
      progressDialogVisible: false,
      analyzing: false,
      analysisCompleted: false,
      analysisFailed: false,
      analysisProgress: 0,
      analysisProgressText: "准备开始分析...",
      currentPageInfo: null,
      activeTab: "source",
      locationPopoverVisible: false,
      chartsInitialized: false,
      categoryCache: new Map(),
      categoryRequestQueue: new Set(),
      searchKeyword: "",
      filteredTableData: [],
      paginatedTableData: [],
      currentPage: 1,
      pageSize: 50,
      totalPages: 100,
      loadingNextPage: false,
      currentLoadedPage: 0,
      autoLoading: false,
      autoLoadStart: 2,
      autoLoadEnd: 5,
      autoLoadCurrent: 1,
      downloadingImages: false,
      downloadProgress: 0,
      downloadTotal: 0,
      downloadCurrent: 0,
      analysisForm: {
        keyword: "",
        sort: "_coefp",
        location: "",
        startPrice: null,
        endPrice: null,
      },
      analysisResult: {
        totalProducts: 0,
        avgPrice: 0,
        medianPrice: 0,
        productsWithSales: 0,
        priceRanges: [],
        salesRanges: [],
        tmallCount: 0,
        taobaoCount: 0,
        locationStats: [],
        detailData: [],
      },
      hotCities: ["北京", "上海", "广州", "深圳", "杭州", "海外"],
      regions: ["江浙沪", "珠三角", "港澳台"],
      otherCities: [
        "长沙",
        "长春",
        "成都",
        "重庆",
        "大连",
        "东莞",
        "佛山",
        "福州",
        "贵阳",
        "合肥",
        "金华",
        "济南",
        "嘉兴",
        "昆明",
        "宁波",
        "南昌",
        "南京",
        "青岛",
        "泉州",
        "沈阳",
        "苏州",
        "天津",
        "温州",
        "无锡",
        "武汉",
        "西安",
        "厦门",
        "郑州",
        "中山",
        "石家庄",
        "哈尔滨",
      ],
      provinces: [
        "安徽",
        "福建",
        "甘肃",
        "广东",
        "广西",
        "贵州",
        "海南",
        "河北",
        "河南",
        "湖北",
        "湖南",
        "江苏",
        "江西",
        "吉林",
        "辽宁",
        "宁夏",
        "青海",
        "山东",
        "山西",
        "陕西",
        "云南",
        "四川",
        "西藏",
        "新疆",
        "浙江",
        "澳门",
        "香港",
        "台湾",
        "内蒙古",
        "黑龙江",
      ],
    };
  },
  watch: {
    defaultKeyword: {
      immediate: true,
      handler(t) {
        if (t) {
          this.analysisForm.keyword = t;
        }
      },
    },
    dialogVisible(t, e) {
      if (e === true && t === false) {
        if (
          !this.analyzing &&
          !this.progressDialogVisible &&
          !this.resultDialogVisible
        ) {
          this.$emit("dialog-closed");
        }
      }
    },
    resultDialogVisible(t, e) {
      if (e === true && t === false) {
        this.$emit("dialog-closed");
      }
    },
  },
  methods: {
    selectLocation(t) {
      if (this.analysisForm.location === t) {
        this.analysisForm.location = "";
      } else {
        this.analysisForm.location = t;
      }
      this.locationPopoverVisible = false;
    },
    getShortShopType(t) {
      if (!t) {
        return "未知";
      }
      const e = {
        旗舰店: "旗舰",
        专营店: "专营",
        专卖店: "专卖",
        普通店: "普通",
        非金牌店铺: "普通",
      };
      return e[t] || t.substring(0, 2);
    },
    truncateTitle(t, e) {
      if (t) {
        if (t.length <= e) {
          return t;
        } else {
          return t.substring(0, e) + "...";
        }
      } else {
        return "";
      }
    },
    getBaxiaTokensSync() {
      try {
        const t = localStorage.getItem("dts_bxToken");
        if (t) {
          const e = JSON.parse(t);
          if (e.umidToken && e.etToken && e.getUA) {
            return e;
          }
        }
        if (window.__baxia__) {
          const t = {};
          if (
            window.__baxia__.getFYModule &&
            window.__baxia__.getFYModule.getUidToken
          ) {
            t.umidToken = window.__baxia__.getFYModule.getUidToken();
          }
          if (
            window.__baxia__.etModule &&
            window.__baxia__.etModule.getETToken
          ) {
            t.etToken = window.__baxia__.etModule.getETToken(
              window.location.href,
              {},
            );
          }
          if (
            window.__baxia__.postFYModule &&
            window.__baxia__.postFYModule.getFYToken
          ) {
            t.postUA = window.__baxia__.postFYModule.getFYToken(
              window.location.href,
            );
          }
          if (
            window.__baxia__.getFYModule &&
            window.__baxia__.getFYModule.getFYToken
          ) {
            t.getUA = window.__baxia__.getFYModule.getFYToken(
              window.location.href,
            );
          }
          if (t.umidToken || t.etToken || t.getUA) {
            localStorage.setItem("dts_bxToken", JSON.stringify(t));
            return t;
          }
        }
        return {};
      } catch (t) {
        return {};
      }
    },
    async getBaxiaTokensAsync() {
      return new Promise((t) => {
        const e = document.createElement("script");
        e.type = "text/javascript";
        e.innerHTML =
          "\n          function getBaxiaTokens() {\n            const result = {};\n            // 获取bx-umidtoken\n            if(window.__baxia__ && window.__baxia__.getFYModule && window.__baxia__.getFYModule.getUidToken) {\n              result.umidToken = window.__baxia__.getFYModule.getUidToken();\n            }\n            \n            // 获取bx_et\n            if(window.__baxia__ && window.__baxia__.etModule && window.__baxia__.etModule.getETToken) {\n              result.etToken = window.__baxia__.etModule.getETToken(window.location.href, {});\n            }\n            \n            // 获取bx-ua (POST)\n            if(window.__baxia__ && window.__baxia__.postFYModule && window.__baxia__.postFYModule.getFYToken) {\n              result.postUA = window.__baxia__.postFYModule.getFYToken(window.location.href);\n            }\n            \n            // 获取bx-ua (GET)\n            if(window.__baxia__ && window.__baxia__.getFYModule && window.__baxia__.getFYModule.getFYToken) {\n              result.getUA = window.__baxia__.getFYModule.getFYToken(window.location.href);\n            }\n            localStorage.setItem('dts_bxToken', JSON.stringify(result));\n          }\n          getBaxiaTokens();\n        ";
        document.body.appendChild(e);
        document.body.removeChild(e);
        setTimeout(() => {
          const e = JSON.parse(localStorage.getItem("dts_bxToken") || "{}");
          t(e);
        }, 100);
      });
    },
    openAnalysisDialog() {
      this.dialogVisible = true;
      if (this.defaultKeyword && !this.analysisForm.keyword) {
        this.analysisForm.keyword = this.defaultKeyword;
      }
    },
    async startAnalysis() {
      if (this.analysisForm.keyword.trim()) {
        this.analyzing = true;
        this.dialogVisible = false;
        this.progressDialogVisible = true;
        this.resetAnalysisState();
        try {
          await this.performMarketAnalysis();
          this.analysisCompleted = true;
          this.analysisProgressText = "分析完成！";
          this.$message.success("市场分析完成！");
          setTimeout(() => {
            this.progressDialogVisible = false;
            this.resultDialogVisible = true;
          }, 1000);
        } catch (t) {
          this.analysisFailed = true;
          this.analysisProgressText = `分析失败: ${t.message}`;
          this.$message.error("市场分析失败: " + t.message);
        } finally {
          this.analyzing = false;
        }
      } else {
        this.$message.warning("请输入搜索关键词");
      }
    },
    resetAnalysisState() {
      this.analysisCompleted = false;
      this.analysisFailed = false;
      this.analysisProgress = 0;
      this.analysisProgressText = "正在初始化分析...";
      this.currentPageInfo = null;
      this.analysisResult = {
        totalProducts: 0,
        avgPrice: 0,
        medianPrice: 0,
        productsWithSales: 0,
        priceRanges: [],
        salesRanges: [],
        tmallCount: 0,
        taobaoCount: 0,
        locationStats: [],
        detailData: [],
      };
    },
    async performMarketAnalysis() {
      const t = [];
      this.currentPageInfo = {
        page: 1,
        count: 0,
        total: 0,
      };
      this.analysisProgress = 20;
      this.analysisProgressText = "正在获取商品数据...";
      try {
        const e = await this.fetchPageData(1);
        t.push(...e);
        this.currentPageInfo.count = e.length;
        this.currentPageInfo.total = t.length;
      } catch (e) {
        throw e;
      }
      this.analysisProgressText = "正在分析数据...";
      this.analysisProgress = 80;
      this.processAnalysisData(t);
      this.analysisProgress = 100;
    },
    async fetchPageData(t) {
      return new Promise(async (e, s) => {
        const i = {
          device: "HMA-AL00",
          isBeta: "false",
          grayHair: "false",
          from: "nt_history",
          brand: "HUAWEI",
          info: "wifi",
          index: "4",
          rainbow: "",
          schemaType: "auction",
          elderHome: "false",
          isEnterSrpSearch: "true",
          newSearch: "false",
          network: "wifi",
          subtype: "",
          hasPreposeFilter: "false",
          prepositionVersion: "v2",
          client_os: "Android",
          gpsEnabled: "false",
          searchDoorFrom: "srp",
          debug_rerankNewOpenCard: "false",
          homePageVersion: "v7",
          searchElderHomeOpen: "false",
          search_action: "initiative",
          sugg: this.analysisForm.keyword,
          sversion: "13.6",
          style: "list",
          n: "48",
          q: this.analysisForm.keyword,
          pageSize: "20",
          page: t.toString(),
          sort: this.analysisForm.sort,
        };
        if (
          this.analysisForm.startPrice !== null &&
          this.analysisForm.startPrice !== undefined
        ) {
          i.startPrice = this.analysisForm.startPrice.toString();
        }
        if (
          this.analysisForm.endPrice !== null &&
          this.analysisForm.endPrice !== undefined
        ) {
          i.endPrice = this.analysisForm.endPrice.toString();
        }
        if (this.analysisForm.location) {
          i.loc = this.analysisForm.location;
        }
        const a = this.getBaxiaTokensSync();
        const n = {
          appId: "34385",
          params: JSON.stringify(i),
        };
        const r = encodeURIComponent(this.analysisForm.keyword);
        const l = `https://s.taobao.com/search?q=${r}`;
        const c = {};
        if (a.getUA) {
          c["bx-ua"] = a.getUA;
        }
        if (a.umidToken) {
          c["bx-umidtoken"] = a.umidToken;
        }
        if (a.etToken) {
          c["bx-et"] = a.etToken;
        }
        (0, o.ML)({
          api: "mtop.relationrecommend.wirelessrecommend.recommend",
          v: "2.0",
          jsv: "2.7.5",
          data: n,
          useFetch: true,
          customHeaders: {
            referer: l,
            origin: "https://s.taobao.com",
          },
          urlParams: c,
          callback: (i) => {
            if (i && i.state && i.data && i.data.itemsArray) {
              const t = this.parseProductsFromAPI(i.data.itemsArray);
              e(t);
            } else {
              s(
                new Error(
                  `第 ${t} 页数据获取失败: ${i?.msg || i?.ret || "未知错误"}`,
                ),
              );
            }
          },
        });
      });
    },
    generateSign(t) {
      try {
        const t = this.getH5Token();
        if (t) {
          const e = t.split("_");
          if (e.length > 0) {
            return e[0];
          }
        }
      } catch (e) {}
      return "";
    },
    getH5Token() {
      try {
        const t = document.cookie.split(";");
        for (let e of t) {
          const [t, s] = e.trim().split("=");
          if (t === "_m_h5_tk") {
            return s;
          }
        }
      } catch (t) {}
      return "";
    },
    parseProductsFromAPI(t) {
      const e = [];
      t.forEach((t) => {
        if (t && t.title && t.price) {
          const s = t.title.replace(/<[^>]*>/g, "");
          const i = {
            title: s || "未知商品",
            productUrl: t.auctionURL || t.url || "",
            itemId: t.item_id || t.itemId || "",
            originalPrice: parseFloat(t.price) || 0,
            currentPrice: parseFloat(t.price) || 0,
            price: parseFloat(t.price) || 0,
            paymentCount: t.realSales || "0人付款",
            paymentCountNum: this.convertPaymentToNumber(
              t.realSales || "0人付款",
            ),
            salesVolume: this.extractSalesVolume(t),
            salesNum: (0, n.Rd)(t.realSales || "0"),
            sales: t.realSales || "0人付款",
            category: this.extractCategory(t),
            leafCategory: t.leafCategory || null,
            categoryName: null,
            sellerNick: t.nick || "未知掌柜",
            shopName: this.extractShopName(t),
            shopType: this.determineShopType(t),
            platform: this.determinePlatform(t),
            positionType: this.determinePositionType(t),
            location: t.procity || t.location || "",
            shopLocation: t.procity || t.location || "",
            img: t.pic_path || t.pic || "",
            sameCount: t.sameCount || 0,
            rawData: t,
          };
          e.push(i);
        }
      });
      return e;
    },
    extractCategory(t) {
      if (t.categoryName) {
        return t.categoryName;
      }
      if (t.categoryPath) {
        return t.categoryPath;
      }
      if (t.category) {
        return t.category;
      }
      const e = t.title || "";
      if (e.includes("数据线")) {
        return "数据线/充电线";
      } else if (e.includes("充电器")) {
        return "充电器";
      } else if (e.includes("手机壳")) {
        return "手机保护壳";
      } else if (e.includes("耳机")) {
        return "耳机";
      } else {
        return "未知分类";
      }
    },
    extractShopName(t) {
      if (t.shopInfo && t.shopInfo.title) {
        return t.shopInfo.title;
      } else if (t.shopName) {
        return t.shopName;
      } else if (t.nick) {
        return t.nick;
      } else {
        return "未知店铺";
      }
    },
    extractSalesVolume(t) {
      if (t.realSales) {
        if (t.realSales.includes("人看过")) {
          return t.realSales.replace("人看过", "浏览量");
        } else {
          return t.realSales;
        }
      } else if (t.monthSellCount) {
        return `${t.monthSellCount}件/月`;
      } else if (t.sellCount) {
        return `${t.sellCount}件`;
      } else if (t.volume) {
        return `${t.volume}件`;
      } else if (t.sales) {
        return t.sales;
      } else {
        return "无数据";
      }
    },
    determineShopType(t) {
      const e = this.extractShopName(t);
      if (e.includes("旗舰店")) {
        return "旗舰店";
      }
      if (e.includes("专营店")) {
        return "专营店";
      }
      if (e.includes("专卖店")) {
        return "专卖店";
      }
      if (
        !t.iconList ||
        (!t.iconList.includes("tmall") && !t.iconList.includes("tmallPC"))
      ) {
        if (t.auctionURL) {
          t.auctionURL.includes("detail.tmall.com");
        }
      }
      return "非金牌店铺";
    },
    getSimpleShopType(t) {
      if (t === "旗舰店" || t === "专营店" || t === "专卖店") {
        return "TM";
      } else {
        return "C";
      }
    },
    determinePlatform(t) {
      const e = this.extractShopName(t);
      if (e && e.includes("旗舰店")) {
        return "天猫";
      } else {
        return "淘宝";
      }
    },
    determinePositionType(t) {
      if (
        t.p4pLabel === "true" ||
        t.p4pLabel === true ||
        (t.iconList && t.iconList.includes("p4p"))
      ) {
        return "直通车";
      } else if (t.iconList && t.iconList.includes("guanggao")) {
        return "广告位";
      } else if (
        t.iconList &&
        (t.iconList.includes("tuijian") || t.iconList.includes("recommend"))
      ) {
        return "推荐位";
      } else {
        return "自然位";
      }
    },
    processAnalysisData(t) {
      if (!t.length) {
        this.analysisResult.totalProducts = 0;
        return;
      }
      const e = t.filter((t) => t.price > 0).map((t) => t.price);
      const s = t.filter((t) => t.salesNum > 0);
      this.analysisResult.totalProducts = t.length;
      this.analysisResult.avgPrice =
        e.length > 0
          ? Math.round((e.reduce((t, e) => t + e, 0) / e.length) * 100) / 100
          : 0;
      if (e.length > 0) {
        const t = [...e].sort((t, e) => t - e);
        const s = Math.floor(t.length / 2);
        this.analysisResult.medianPrice =
          t.length % 2 === 0
            ? Math.round(((t[s - 1] + t[s]) / 2) * 100) / 100
            : t[s];
      }
      this.analysisResult.productsWithSales = s.length;
      this.analysisResult.priceRanges = this.calculatePriceRanges(e);
      this.analysisResult.salesRanges = this.calculateSalesRanges(t);
      const i = {};
      t.forEach((t) => {
        const e = t.shopType;
        i[e] = (i[e] || 0) + 1;
      });
      this.analysisResult.tmallCount =
        (i.旗舰店 || 0) + (i.专营店 || 0) + (i.专卖店 || 0);
      this.analysisResult.taobaoCount = i.非金牌店铺 || 0;
      this.analysisResult.shopTypeStats = i;
      this.analysisResult.flagshipCount = i.旗舰店 || 0;
      this.analysisResult.franchiseCount = i.专营店 || 0;
      this.analysisResult.authorizedCount = i.专卖店 || 0;
      this.analysisResult.regularCount = i.非金牌店铺 || 0;
      this.analysisResult.locationStats = this.calculateLocationStats(t);
      this.analysisResult.detailData = t.map((t) => ({
        ...t,
        price: Math.round(t.price * 100) / 100,
        url: t.productUrl,
      }));
      this.initializeTableData(t);
      this.chartsInitialized = false;
      this.fetchCategoriesForProducts(t);
    },
    initializeCharts() {
      if (this.filteredTableData.length !== 0) {
        setTimeout(() => {
          this.createPaymentChart();
          this.createPriceChart();
          this.createRegionChart();
          this.createShopTypeChart();
          this.createCategoryChart();
        }, 200);
      }
    },
    createPaymentChart() {
      const t = document.getElementById("paymentChart");
      if (!t || !window.echarts) {
        return;
      }
      const e = window.echarts.init(t);
      const s = this.processPaymentData();
      const i = {
        title: {
          text: "付款人数分布",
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
          formatter: function (t) {
            const e = t[0];
            return `${e.name}<br/>商品数量: ${e.value}`;
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: s.categories,
          axisLabel: {
            rotate: 45,
            fontSize: 12,
          },
        },
        yAxis: {
          type: "value",
          name: "商品数量",
          nameTextStyle: {
            fontSize: 12,
          },
        },
        series: [
          {
            name: "商品数量",
            type: "bar",
            data: s.values,
            itemStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#83bff6",
                },
                {
                  offset: 0.5,
                  color: "#188df0",
                },
                {
                  offset: 1,
                  color: "#188df0",
                },
              ]),
            },
            emphasis: {
              itemStyle: {
                color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 0,
                    color: "#2378f7",
                  },
                  {
                    offset: 0.7,
                    color: "#2378f7",
                  },
                  {
                    offset: 1,
                    color: "#83bff6",
                  },
                ]),
              },
            },
          },
        ],
      };
      e.setOption(i);
      window.addEventListener("resize", () => {
        e.resize();
      });
    },
    createPriceChart() {
      const t = document.getElementById("priceChart");
      if (!t || !window.echarts) {
        return;
      }
      const e = window.echarts.init(t);
      const s = this.processPriceData();
      const i = {
        title: {
          text: "价格分布分析",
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
        },
        legend: {
          top: "10%",
          data: ["商品数量", "销量", "付款人数"],
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "20%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: s.categories,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            name: "商品数量",
            type: "bar",
            data: s.productCount,
            itemStyle: {
              color: "#5470c6",
            },
          },
          {
            name: "销量",
            type: "bar",
            data: s.salesCount,
            itemStyle: {
              color: "#91cc75",
            },
          },
          {
            name: "付款人数",
            type: "bar",
            data: s.paymentCount,
            itemStyle: {
              color: "#fac858",
            },
          },
        ],
      };
      e.setOption(i);
      window.addEventListener("resize", () => {
        e.resize();
      });
    },
    createRegionChart() {
      const t = document.getElementById("regionChart");
      if (!t || !window.echarts) {
        return;
      }
      const e = window.echarts.init(t);
      const s = this.processRegionData();
      const i = {
        title: {
          text: "地域分布",
          left: "center",
          textStyle: {
            fontSize: 16,
            fontWeight: "bold",
          },
        },
        tooltip: {
          trigger: "item",
          formatter: function (t) {
            return `${t.name}<br/>商品数量: ${t.value || 0}`;
          },
        },
        visualMap: {
          min: 0,
          max: Math.max(...s.map((t) => t.value)) || 10,
          left: "left",
          top: "bottom",
          text: ["高", "低"],
          calculable: true,
          inRange: {
            color: ["#e0f3ff", "#006eff"],
          },
        },
        geo: {
          map: "china",
          roam: false,
          center: [104.114, 37.55],
          zoom: 1.2,
          itemStyle: {
            areaColor: "#f3f3f3",
            borderColor: "#999",
            borderWidth: 0.5,
          },
          emphasis: {
            itemStyle: {
              areaColor: "#ffeb3b",
            },
          },
        },
        series: [
          {
            name: "商品数量",
            type: "map",
            geoIndex: 0,
            data: s,
            emphasis: {
              label: {
                show: true,
                fontSize: 12,
                fontWeight: "bold",
              },
            },
          },
        ],
      };
      try {
        e.setOption(i);
      } catch (a) {
        this.createRegionBarChart(e, s);
      }
      window.addEventListener("resize", () => {
        e.resize();
      });
    },
    createRegionBarChart(t, e) {
      const s = e.map((t) => t.name);
      const i = e.map((t) => t.value);
      const a = {
        title: {
          text: "地域分布",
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
          formatter: function (t) {
            const e = t[0];
            return `${e.name}<br/>商品数量: ${e.value}`;
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "15%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: s,
          axisLabel: {
            rotate: 45,
            fontSize: 11,
          },
        },
        yAxis: {
          type: "value",
          name: "商品数量",
          nameTextStyle: {
            fontSize: 12,
          },
        },
        series: [
          {
            name: "商品数量",
            type: "bar",
            data: i,
            itemStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#73c0de",
                },
                {
                  offset: 0.5,
                  color: "#5470c6",
                },
                {
                  offset: 1,
                  color: "#3ba272",
                },
              ]),
            },
          },
        ],
      };
      t.setOption(a);
    },
    createShopTypeChart() {
      const t = document.getElementById("shopTypeChart");
      if (!t || !window.echarts) {
        return;
      }
      const e = window.echarts.init(t);
      const s = this.processShopTypeData();
      const i = this.processPlatformData();
      const a = {
        天猫: "#FF6900",
        淘宝: "#1890FF",
      };
      const o = {
        旗舰店: "#FF4D4F",
        专营店: "#FF7A45",
        专卖店: "#FFA940",
        非金牌店铺: "#13C2C2",
      };
      const n = i.map((t) => ({
        ...t,
        itemStyle: {
          color: a[t.name] || "#999",
        },
      }));
      const r = s.map((t) => ({
        ...t,
        itemStyle: {
          color: o[t.name] || "#999",
        },
      }));
      const l = {
        title: {
          text: "店铺类型分析",
          left: "center",
          top: "5%",
          textStyle: {
            fontSize: 16,
            fontWeight: "bold",
            color: "#333",
          },
        },
        tooltip: {
          trigger: "item",
          formatter: function (t) {
            t.seriesName;
            const e = t.percent.toFixed(1);
            return `${t.name}<br/>商品数量: ${t.value}<br/>比例: ${e}%`;
          },
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderColor: "#ccc",
          borderWidth: 1,
          textStyle: {
            color: "#333",
          },
        },
        legend: {
          data: [...i.map((t) => t.name), ...s.map((t) => t.name)],
          top: "15%",
          left: "center",
          textStyle: {
            fontSize: 11,
            color: "#666",
          },
        },
        series: [
          {
            name: "平台分布",
            type: "pie",
            radius: ["15%", "35%"],
            center: ["50%", "60%"],
            data: n,
            label: {
              show: true,
              position: "inside",
              fontSize: 12,
              fontWeight: "bold",
              color: "#fff",
              formatter: function (t) {
                const e = t.percent.toFixed(1);
                return `${t.name}\n${e}%`;
              },
            },
            labelLine: {
              show: false,
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)",
              },
            },
          },
          {
            name: "店铺类型",
            type: "pie",
            radius: ["45%", "70%"],
            center: ["50%", "60%"],
            data: r,
            label: {
              show: true,
              position: "outside",
              fontSize: 11,
              formatter: function (t) {
                const e = t.percent.toFixed(1);
                return `${t.name}\n${t.value}\n(${e}%)`;
              },
            },
            labelLine: {
              show: true,
              length: 5,
              length2: 15,
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 15,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.3)",
              },
              label: {
                fontSize: 12,
                fontWeight: "bold",
              },
            },
          },
        ],
      };
      e.setOption(l);
      window.addEventListener("resize", () => {
        e.resize();
      });
    },
    createCategoryChart() {
      const t = document.getElementById("categoryChart");
      if (!t || !window.echarts) {
        return;
      }
      const e = window.echarts.init(t);
      const s = this.processCategoryData();
      if (s.length === 0) {
        const t = {
          title: {
            text: "类目分析",
            left: "center",
            top: "5%",
            textStyle: {
              fontSize: 16,
              fontWeight: "bold",
              color: "#333",
            },
          },
          series: [
            {
              name: "类目分布",
              type: "pie",
              center: ["50%", "60%"],
              radius: ["30%", "60%"],
              data: [
                {
                  name: "暂无数据",
                  value: 1,
                },
              ],
              label: {
                show: true,
                position: "center",
                formatter: "暂无类目数据",
                fontSize: 14,
                color: "#999",
              },
              itemStyle: {
                color: "#f5f5f5",
              },
            },
          ],
        };
        e.setOption(t);
        return;
      }
      const i = [
        "#5470C6",
        "#91CC75",
        "#FAC858",
        "#EE6666",
        "#73C0DE",
        "#3BA272",
        "#FC8452",
        "#9A60B4",
        "#EA7CCC",
        "#FF9F7F",
        "#FFDB5C",
        "#37A2DA",
        "#32C5E9",
        "#67E0E3",
        "#9FE6B8",
        "#FFED6F",
        "#FF9F7F",
        "#FB7293",
        "#E062AE",
        "#E690D1",
      ];
      const a = s.map((t, e) => ({
        ...t,
        itemStyle: {
          color: i[e % i.length],
        },
      }));
      const o = {
        title: {
          text: "类目分析",
          left: "center",
          top: "5%",
          textStyle: {
            fontSize: 16,
            fontWeight: "bold",
            color: "#333",
          },
        },
        tooltip: {
          trigger: "item",
          formatter: function (t) {
            const e = t.percent.toFixed(1);
            return `${t.name}<br/>商品数量: ${t.value}<br/>占比: ${e}%`;
          },
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderColor: "#ccc",
          borderWidth: 1,
          textStyle: {
            color: "#333",
          },
        },
        legend: {
          orient: "vertical",
          left: "left",
          top: "middle",
          textStyle: {
            fontSize: 11,
            color: "#666",
          },
          formatter: function (t) {
            if (t.length > 12) {
              return t.substring(0, 12) + "...";
            } else {
              return t;
            }
          },
        },
        series: [
          {
            name: "类目分布",
            type: "pie",
            center: ["60%", "55%"],
            radius: ["30%", "65%"],
            data: a,
            label: {
              show: true,
              position: "outside",
              fontSize: 10,
              formatter: function (t) {
                const e = t.percent.toFixed(1);
                if (parseFloat(e) > 3) {
                  return `${e}%`;
                } else {
                  return "";
                }
              },
            },
            labelLine: {
              show: true,
              length: 5,
              length2: 10,
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 15,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.3)",
              },
              label: {
                fontSize: 11,
                fontWeight: "bold",
              },
            },
          },
        ],
      };
      e.setOption(o);
      window.addEventListener("resize", () => {
        e.resize();
      });
    },
    processPaymentData() {
      const t = [
        {
          label: "0-100人",
          min: 0,
          max: 100,
        },
        {
          label: "100-500人",
          min: 100,
          max: 500,
        },
        {
          label: "500-1000人",
          min: 500,
          max: 1000,
        },
        {
          label: "1000-5000人",
          min: 1000,
          max: 5000,
        },
        {
          label: "5000-1万人",
          min: 5000,
          max: 10000,
        },
        {
          label: "1万-5万人",
          min: 10000,
          max: 50000,
        },
        {
          label: "5万-10万人",
          min: 50000,
          max: 100000,
        },
        {
          label: "10万+人",
          min: 100000,
          max: Infinity,
        },
      ];
      const e = [];
      const s = [];
      t.forEach((t) => {
        const i = this.filteredTableData.filter((e) => {
          const s = this.convertPaymentToNumber(e.paymentCount);
          return s >= t.min && s < t.max;
        }).length;
        e.push(t.label);
        s.push(i);
      });
      return {
        categories: e,
        values: s,
      };
    },
    processPriceData() {
      const t = [
        {
          label: "0-50元",
          min: 0,
          max: 50,
        },
        {
          label: "50-100元",
          min: 50,
          max: 100,
        },
        {
          label: "100-200元",
          min: 100,
          max: 200,
        },
        {
          label: "200-500元",
          min: 200,
          max: 500,
        },
        {
          label: "500-1000元",
          min: 500,
          max: 1000,
        },
        {
          label: "1000元+",
          min: 1000,
          max: Infinity,
        },
      ];
      const e = [];
      const s = [];
      const i = [];
      const a = [];
      t.forEach((t) => {
        const o = this.filteredTableData.filter((e) => {
          const s = parseFloat(e.currentPrice) || 0;
          return s >= t.min && s < t.max;
        });
        e.push(t.label);
        s.push(o.length);
        const n = o.reduce((t, e) => t + (e.salesCount || 0), 0);
        i.push(n);
        const r = o.reduce(
          (t, e) => t + this.convertPaymentToNumber(e.paymentCount),
          0,
        );
        a.push(r);
      });
      return {
        categories: e,
        productCount: s,
        salesCount: i,
        paymentCount: a,
      };
    },
    processRegionData() {
      const t = {};
      let e = 0;
      this.filteredTableData.forEach((s, i) => {
        if (e < 10) {
          e++;
        }
        let a = s.location || s.shopLocation;
        if (!a && s.rawData) {
          a = s.rawData.procity || s.rawData.location || s.rawData.address;
        }
        if (a) {
          0;
          const s = e <= 10;
          const i = this.extractProvince(a, s);
          if (i) {
            t[i] = (t[i] || 0) + 1;
          }
        }
      });
      const s = Object.keys(t).map((e) => ({
        name: e,
        value: t[e],
      }));
      return s;
    },
    extractProvince(t, e = false) {
      if (!t) {
        return null;
      }
      let s = t.trim();
      if (s.includes(" ")) {
        s = s.split(" ")[0];
      } else if (s.includes("省")) {
        const t = s.match(/^(.+?)省/);
        if (t) {
          s = t[1];
        }
      } else if (s.includes("自治区")) {
        s = s.replace("自治区", "");
      } else if (s.includes("特别行政区")) {
        s = s.replace("特别行政区", "");
      } else if (
        s.endsWith("市") &&
        (s.includes("北京") ||
          s.includes("天津") ||
          s.includes("上海") ||
          s.includes("重庆"))
      ) {
        s = s.replace("市", "");
      }
      const i = {
        北京: "北京",
        天津: "天津",
        上海: "上海",
        重庆: "重庆",
        河北: "河北",
        山西: "山西",
        辽宁: "辽宁",
        吉林: "吉林",
        黑龙江: "黑龙江",
        江苏: "江苏",
        浙江: "浙江",
        安徽: "安徽",
        福建: "福建",
        江西: "江西",
        山东: "山东",
        河南: "河南",
        湖北: "湖北",
        湖南: "湖南",
        广东: "广东",
        海南: "海南",
        四川: "四川",
        贵州: "贵州",
        云南: "云南",
        陕西: "陕西",
        甘肃: "甘肃",
        青海: "青海",
        台湾: "台湾",
        内蒙古: "内蒙古",
        广西: "广西",
        西藏: "西藏",
        宁夏: "宁夏",
        新疆: "新疆",
        香港: "香港",
        澳门: "澳门",
      };
      if (i[s]) {
        return i[s];
      }
      for (const [a, o] of Object.entries(i)) {
        if (s.includes(a)) {
          return o;
        }
      }
      if (s.length > 0) {
        return s;
      } else {
        return null;
      }
    },
    processShopTypeData() {
      const t = {};
      this.filteredTableData.forEach((e, s) => {
        const i = e.shopType;
        t[i] = (t[i] || 0) + 1;
      });
      const e = ["旗舰店", "专营店", "专卖店", "非金牌店铺"];
      const s = [];
      e.forEach((e) => {
        if (t[e] > 0) {
          s.push({
            name: e,
            value: t[e],
          });
        }
      });
      return s;
    },
    processPlatformData() {
      const t = {};
      this.filteredTableData.forEach((e, s) => {
        const i = e.platform;
        t[i] = (t[i] || 0) + 1;
      });
      const e = ["天猫", "淘宝"];
      const s = [];
      e.forEach((e) => {
        if (t[e] > 0) {
          s.push({
            name: e,
            value: t[e],
          });
        }
      });
      return s;
    },
    processCategoryData() {
      const t = {};
      let e = 0;
      this.filteredTableData.forEach((s, i) => {
        const a = s.categoryName || s.category || "未知类目";
        t[a] = (t[a] || 0) + 1;
        e++;
      });
      const s = Object.keys(t)
        .map((s) => ({
          name: s,
          value: t[s],
          percentage: ((t[s] / e) * 100).toFixed(1),
        }))
        .sort((t, e) => e.value - t.value)
        .slice(0, 15);
      if (this.analysisResult) {
        this.analysisResult.categoryCount = s.length;
        this.analysisResult.categoryStats = s;
      }
      return s;
    },
    calculatePriceRanges(t) {
      if (!t.length) {
        return [];
      }
      const e = [
        {
          label: "0-50元",
          min: 0,
          max: 50,
        },
        {
          label: "50-100元",
          min: 50,
          max: 100,
        },
        {
          label: "100-200元",
          min: 100,
          max: 200,
        },
        {
          label: "200-500元",
          min: 200,
          max: 500,
        },
        {
          label: "500-1000元",
          min: 500,
          max: 1000,
        },
        {
          label: "1000元以上",
          min: 1000,
          max: Infinity,
        },
      ];
      return e.map((e) => {
        const s = t.filter((t) => t >= e.min && t < e.max).length;
        return {
          label: e.label,
          count: s,
          percentage: Math.round((s / t.length) * 100),
        };
      });
    },
    calculateSalesRanges(t) {
      const e = t.map((t) => t.salesNum);
      const s = [
        {
          label: "无销量",
          min: 0,
          max: 0,
        },
        {
          label: "1-10件",
          min: 1,
          max: 10,
        },
        {
          label: "10-100件",
          min: 10,
          max: 100,
        },
        {
          label: "100-1000件",
          min: 100,
          max: 1000,
        },
        {
          label: "1000件以上",
          min: 1000,
          max: Infinity,
        },
      ];
      return s.map((s) => {
        const i = e.filter((t) =>
          s.max === 0 ? t === 0 : t >= s.min && t < s.max,
        ).length;
        return {
          label: s.label,
          count: i,
          percentage: Math.round((i / t.length) * 100),
        };
      });
    },
    calculateLocationStats(t) {
      const e = {};
      t.forEach((t) => {
        const s = t.location || "未知";
        e[s] = (e[s] || 0) + 1;
      });
      return Object.entries(e)
        .map(([t, e]) => ({
          name: t,
          count: e,
        }))
        .sort((t, e) => e.count - t.count)
        .slice(0, 10);
    },
    exportAnalysisResult() {
      try {
        const t = {
          analysisTime: new Date().toLocaleString(),
          keyword: this.analysisForm.keyword,
          sort: this.analysisForm.sort,
          location: this.analysisForm.location,
          priceRange: `${this.analysisForm.startPrice || 0} - ${this.analysisForm.endPrice || "∞"}`,
          summary: {
            totalProducts: this.analysisResult.totalProducts,
            avgPrice: this.analysisResult.avgPrice,
            medianPrice: this.analysisResult.medianPrice,
            productsWithSales: this.analysisResult.productsWithSales,
            tmallCount: this.analysisResult.tmallCount,
            taobaoCount: this.analysisResult.taobaoCount,
          },
          detailData: this.analysisResult.detailData,
        };
        const e = JSON.stringify(t, null, 2);
        const s = new Blob([e], {
          type: "application/json",
        });
        const i = `市场分析-${this.analysisForm.keyword}-${new Date().toISOString().slice(0, 10)}.json`;
        window.saveAs(s, i);
        this.$message.success("数据导出成功！");
      } catch (t) {
        this.$message.error("导出失败: " + t.message);
      }
    },
    openProduct(t) {
      if (t) {
        window.open(t, "_blank");
      }
    },
    getPositionTypeColor(t) {
      const e = {
        直通车: "warning",
        广告位: "danger",
        推荐位: "success",
        自然位: "info",
      };
      return e[t] || "info";
    },
    getShopTypeText(t) {
      const e = {
        TM: "天猫",
        C: "淘宝C店",
        B: "企业店",
        旗舰店: "旗舰店",
        专营店: "专营店",
        专卖店: "专卖店",
        非金牌店铺: "非金牌店铺",
      };
      return e[t] || t || "未知";
    },
    getShopTypeTagType(t) {
      const e = {
        旗舰店: "danger",
        专营店: "warning",
        专卖店: "info",
        非金牌店铺: "success",
        TM: "danger",
        C: "success",
      };
      return e[t] || "primary";
    },
    async fetchCategoriesForProducts(t) {
      const e = new Set();
      t.forEach((t) => {
        if (
          t.leafCategory &&
          !this.categoryCache.has(t.leafCategory.toString())
        ) {
          e.add(t.leafCategory.toString());
        }
      });
      if (e.size !== 0) {
        try {
          await this.batchFetchCategories(Array.from(e));
          this.updateProductCategoryNames(t);
        } catch (s) {}
      }
    },
    async batchFetchCategories(t) {
      if (t.length === 0) {
        return;
      }
      const e = t.filter((t) => !this.categoryRequestQueue.has(t));
      if (e.length !== 0) {
        e.forEach((t) => this.categoryRequestQueue.add(t));
        try {
          const { apiPostJson: t } = await Promise.resolve().then(
            require.bind(require, 491),
          );
          await new Promise((s, i) => {
            t("/plugin/api/open/categoryBatch", e, (t) => {
              try {
                if (t.status === 0 && t.extData) {
                  Object.keys(t.extData).forEach((e) => {
                    const s = t.extData[e];
                    this.categoryCache.set(e, {
                      id: s.id,
                      cid: s.cid,
                      name: s.name,
                      level1Name: s.level1Name,
                      level2Name: s.level2Name,
                      level3Name: s.level3Name,
                      level4Name: s.level4Name,
                      level: s.level,
                      fullPath: this.buildCategoryPath(s),
                    });
                  });
                  s(t);
                } else {
                  i(new Error(t.message || "类目查询失败"));
                }
              } catch (e) {
                i(e);
              }
            });
          });
        } catch (i) {
        } finally {
          e.forEach((t) => this.categoryRequestQueue.delete(t));
        }
      }
    },
    buildCategoryPath(t) {
      const e = [];
      if (t.level1Name && t.level1Name.trim()) {
        e.push(t.level1Name.trim());
      }
      if (t.level2Name && t.level2Name.trim()) {
        e.push(t.level2Name.trim());
      }
      if (t.level3Name && t.level3Name.trim()) {
        e.push(t.level3Name.trim());
      }
      if (t.level4Name && t.level4Name.trim()) {
        e.push(t.level4Name.trim());
      }
      return e.join(" > ") || t.name || "未知类目";
    },
    updateProductCategoryNames(t) {
      let e = 0;
      t.forEach((t) => {
        if (t.leafCategory) {
          const s = t.leafCategory.toString();
          const i = this.categoryCache.get(s);
          if (i) {
            t.categoryName = i.fullPath;
            e++;
          } else {
            t.categoryName = t.category || "未知类目";
          }
        } else {
          t.categoryName = t.category || "未知类目";
        }
      });
      if (e > 0) {
        this.refreshTableData();
      }
    },
    refreshTableData() {
      this.$forceUpdate();
      this.updatePaginatedData();
    },
    convertPaymentToNumber(t) {
      if (!t || t === "0人付款") {
        return 0;
      }
      let e;
      e = t.match(/(\d+(?:\.\d+)?)万\+/);
      if (e) {
        return Math.floor(parseFloat(e[1]) * 10000);
      } else {
        e = t.match(/(\d+)\+/);
        if (e) {
          return parseInt(e[1]);
        } else {
          e = t.match(/(\d+(?:\.\d+)?)万/);
          if (e) {
            return Math.floor(parseFloat(e[1]) * 10000);
          } else {
            e = t.match(/(\d+(?:\.\d+)?)千/);
            if (e) {
              return Math.floor(parseFloat(e[1]) * 1000);
            } else {
              e = t.match(/(\d+)人/);
              if (e) {
                return parseInt(e[1]);
              } else {
                e = t.match(/(\d+)人看过/);
                if (e) {
                  return parseInt(e[1]);
                } else {
                  return 0;
                }
              }
            }
          }
        }
      }
    },
    initializeTableData(t) {
      this.filteredTableData = [...t];
      this.currentLoadedPage = 1;
      this.autoLoadStart = 2;
      this.autoLoadEnd = Math.min(5, this.totalPages);
      this.updatePaginatedData();
    },
    updatePaginatedData() {
      const t = (this.currentPage - 1) * this.pageSize;
      const e = t + this.pageSize;
      this.paginatedTableData = this.filteredTableData.slice(t, e);
    },
    getTableIndex(t) {
      return (this.currentPage - 1) * this.pageSize + t + 1;
    },
    filterTableData() {
      if (this.searchKeyword.trim()) {
        const t = this.searchKeyword.toLowerCase();
        this.filteredTableData = this.analysisResult.detailData.filter(
          (e) =>
            e.title.toLowerCase().includes(t) ||
            e.category.toLowerCase().includes(t) ||
            e.shopName.toLowerCase().includes(t) ||
            e.sellerNick.toLowerCase().includes(t),
        );
      } else {
        this.filteredTableData = [...this.analysisResult.detailData];
      }
      this.currentPage = 1;
      this.updatePaginatedData();
    },
    async copyTableData() {
      try {
        const t = [
          "编号",
          "商品名称",
          "商品链接",
          "原价",
          "现价",
          "付款人数",
          "类目",
          "同款数",
          "掌柜名",
          "占位类型",
          "店铺名称",
          "店铺类型",
        ];
        const e = this.filteredTableData.map((t, e) => [
          e + 1,
          t.title,
          t.productUrl,
          `¥${t.originalPrice.toFixed(2)}`,
          `¥${t.currentPrice.toFixed(2)}`,
          t.paymentCount,
          t.category,
          t.sameCount || 0,
          t.sellerNick,
          t.positionType,
          t.shopName,
          this.getShopTypeText(t.shopType),
        ]);
        const s = [t, ...e].map((t) => t.join("\t")).join("\n");
        await navigator.clipboard.writeText(s);
        this.$message.success("表格数据已复制到剪贴板");
      } catch (t) {
        this.$message.error("复制失败，请手动选择复制");
      }
    },
    exportTableData() {
      try {
        const t = [
          "编号",
          "商品名称",
          "商品链接",
          "原价",
          "现价",
          "付款人数",
          "类目",
          "同款数",
          "掌柜名",
          "占位类型",
          "店铺名称",
          "店铺类型",
        ];
        const e = this.filteredTableData.map((t, e) => [
          e + 1,
          t.title,
          t.productUrl,
          t.originalPrice.toFixed(2),
          t.currentPrice.toFixed(2),
          t.paymentCount,
          t.category,
          t.sameCount || 0,
          t.sellerNick,
          t.positionType,
          t.shopName,
          this.getShopTypeText(t.shopType),
        ]);
        const s = [t, ...e]
          .map((t) => t.map((t) => `"${t}"`).join(","))
          .join("\n");
        const i = new Blob(["﻿" + s], {
          type: "text/csv;charset=utf-8",
        });
        const a = `市场分析源数据-${this.analysisForm.keyword}-${new Date().toISOString().slice(0, 10)}.csv`;
        window.saveAs(i, a);
        this.$message.success("表格数据导出成功！");
      } catch (t) {
        this.$message.error("导出失败: " + t.message);
      }
    },
    async loadNextPage() {
      if (!this.loadingNextPage) {
        if (this.autoLoading) {
          this.$message.warning("正在自动加载中，请稍后再试");
        } else if (this.currentLoadedPage >= this.totalPages) {
          this.$message.info("已加载完所有页面数据");
        } else {
          this.loadingNextPage = true;
          try {
            const t = this.currentLoadedPage + 1;
            const e = await this.fetchPageData(t);
            if (e.length > 0) {
              const s = [...this.analysisResult.detailData, ...e];
              this.processAnalysisData(s);
              this.currentLoadedPage = t;
              this.autoLoadStart = t + 1;
              this.autoLoadEnd = Math.min(t + 4, this.totalPages);
              this.$forceUpdate();
              this.updateChartsData();
              this.$message.success(
                `第 ${t} 页数据加载成功，新增 ${e.length} 个商品，总计 ${s.length} 个商品`,
              );
            }
          } catch (t) {
            this.$message.error("加载下一页失败: " + t.message);
          } finally {
            this.loadingNextPage = false;
          }
        }
      }
    },
    async startAutoLoad() {
      if (this.autoLoading) {
        return;
      }
      if (this.loadingNextPage) {
        this.$message.warning("正在加载中，请稍后再试");
        return;
      }
      if (this.autoLoadStart > this.autoLoadEnd) {
        this.$message.warning("起始页不能大于结束页");
        return;
      }
      if (this.autoLoadStart <= this.currentLoadedPage) {
        this.$message.warning(
          `起始页不能小于等于当前已加载页（${this.currentLoadedPage}页）`,
        );
        return;
      }
      this.autoLoading = true;
      this.autoLoadCurrent = this.autoLoadStart;
      const t = this.currentLoadedPage;
      const e = this.autoLoadStart;
      const s = this.autoLoadEnd;
      try {
        for (let n = e; n <= s; n++) {
          if (!(n <= t)) {
            this.autoLoadCurrent = n;
            try {
              const t = await this.fetchPageData(n);
              if (t.length > 0) {
                this.analysisResult.detailData.push(
                  ...t.map((t) => ({
                    ...t,
                    price: Math.round(t.price * 100) / 100,
                    url: t.productUrl,
                  })),
                );
                this.currentLoadedPage = n;
              }
              await this.delay(1000);
            } catch (i) {}
          }
        }
        const a = [...this.analysisResult.detailData];
        this.processAnalysisData(a);
        this.updateChartsData();
        const o = this.currentLoadedPage - t;
        this.autoLoadStart = this.currentLoadedPage + 1;
        this.autoLoadEnd = Math.min(
          this.currentLoadedPage + 4,
          this.totalPages,
        );
        this.$forceUpdate();
        this.$message.success(
          `自动加载完成！已加载第${t + 1}-${this.currentLoadedPage}页，共${o}页，总计 ${a.length} 个商品`,
        );
      } catch (i) {
        this.$message.error("自动加载失败: " + i.message);
      } finally {
        this.autoLoading = false;
      }
    },
    handleSizeChange(t) {
      this.pageSize = t;
      this.currentPage = 1;
      this.updatePaginatedData();
    },
    handleCurrentChange(t) {
      this.currentPage = t;
      this.updatePaginatedData();
    },
    delay(t) {
      return new Promise((e) => setTimeout(e, t));
    },
    handleTabClick(t) {
      if (
        t.name === "analysis" &&
        this.filteredTableData.length > 0 &&
        !this.chartsInitialized
      ) {
        this.$nextTick(() => {
          this.initializeCharts();
          this.chartsInitialized = true;
        });
      }
    },
    updateChartsData() {
      if (this.chartsInitialized && this.activeTab === "analysis") {
        this.$nextTick(() => {
          this.createPaymentChart();
          this.createPriceChart();
          this.createRegionChart();
          this.createShopTypeChart();
          this.createCategoryChart();
        });
      }
    },
    async downloadAllImages() {
      if (this.filteredTableData && this.filteredTableData.length !== 0) {
        this.downloadingImages = true;
        this.downloadProgress = 0;
        this.downloadCurrent = 0;
        try {
          const e = this.filteredTableData
            .filter((t) => t.img)
            .map((t, e) => ({
              url: t.img,
              filename: `商品${e + 1}-${t.title?.substring(0, 20) || "unnamed"}.jpg`,
            }));
          this.downloadTotal = e.length;
          if (e.length === 0) {
            this.$message.warning("没有找到有效的商品图片");
            return;
          }
          const s = new window.JSZip();
          const i = this.analysisForm.keyword || "商品";
          for (let n = 0; n < e.length; n++) {
            const i = e[n];
            this.downloadCurrent = n + 1;
            this.downloadProgress = Math.round(
              (this.downloadCurrent / this.downloadTotal) * 100,
            );
            try {
              const t = await fetch(i.url);
              if (t.ok) {
                const e = await t.blob();
                s.file(i.filename, e);
              }
            } catch (t) {}
            if (n < e.length - 1) {
              await new Promise((t) => setTimeout(t, 200));
            }
          }
          const a = await s.generateAsync({
            type: "blob",
          });
          const o = `${i}-商品主图-${new Date().toISOString().slice(0, 10)}.zip`;
          window.saveAs(a, o);
          this.$message.success(
            `成功下载 ${this.downloadCurrent} 张商品主图！`,
          );
        } catch (t) {
          this.$message.error("下载图片失败: " + t.message);
        } finally {
          this.downloadingImages = false;
          this.downloadProgress = 0;
          this.downloadCurrent = 0;
          this.downloadTotal = 0;
        }
      } else {
        this.$message.warning("没有商品数据可以下载");
      }
    },
    handleImageError(t) {
      t.target.src =
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiBmaWxsPSIjRjVGNUY1Ii8+CjxwYXRoIGQ9Ik0yMCAyMEg0NFY0NEgyMFYyMFoiIGZpbGw9IiNEOUQ5RDkiLz4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMyIgZmlsbD0iI0JGQkZCRiIvPgo8cGF0aCBkPSJNMjAgMzhMMjcgMzFMMzMgMzdMMzggMzJMNDQgMzhWNDRIMjBWMzhaIiBmaWxsPSIjQkZCRkJGIi8+Cjwvc3ZnPgo=";
      t.target.style.opacity = "0.6";
    },
  },
};
var c = l;
var d = require("./845.js");
var u = (0, d.A)(c, i, a, false, null, "4615ef8e", null);
var p = u.exports;

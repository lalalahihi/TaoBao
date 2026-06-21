require.d(exports, {
  A: function () {
    return g;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "plfx-component",
    },
    [
      e(
        "kd-dialog",
        {
          attrs: {
            title: "评论分析",
            visible: t.dialogVisible,
            width: "600px",
            "modal-append-to-body": false,
            "close-on-click-modal": false,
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
              ref: "form",
              attrs: {
                model: t.form,
                "label-width": "80px",
              },
            },
            [
              e(
                "el-form-item",
                {
                  attrs: {
                    label: "评论顺序",
                  },
                },
                [
                  e(
                    "el-radio-group",
                    {
                      model: {
                        value: t.form.plsx,
                        callback: function (e) {
                          t.$set(t.form, "plsx", e);
                        },
                        expression: "form.plsx",
                      },
                    },
                    [
                      e(
                        "el-radio",
                        {
                          attrs: {
                            label: "sort_weight",
                          },
                        },
                        [t._v("默认")],
                      ),
                      e(
                        "el-radio",
                        {
                          attrs: {
                            label: "feedbackdate",
                          },
                        },
                        [t._v("时间")],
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
                    label: "活动性质",
                  },
                },
                [
                  e(
                    "el-checkbox-group",
                    {
                      model: {
                        value: t.form.hdxz,
                        callback: function (e) {
                          t.$set(t.form, "hdxz", e);
                        },
                        expression: "form.hdxz",
                      },
                    },
                    [
                      e("el-checkbox", {
                        attrs: {
                          label: "有内容",
                          name: "type",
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
                    label: "评论数量",
                  },
                },
                [
                  e(
                    "el-radio-group",
                    {
                      model: {
                        value: t.form.plsl,
                        callback: function (e) {
                          t.$set(t.form, "plsl", e);
                        },
                        expression: "form.plsl",
                      },
                    },
                    [
                      e("el-radio", {
                        attrs: {
                          label: "不限制",
                        },
                      }),
                      e("el-radio", {
                        attrs: {
                          label: "自定义",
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
                    label: "搜索条数",
                  },
                },
                [
                  e("el-input-number", {
                    attrs: {
                      disabled: t.form.plsl == "不限制",
                      size: "mini",
                      min: 1,
                    },
                    on: {
                      change: t.handleChange,
                    },
                    model: {
                      value: t.form.num,
                      callback: function (e) {
                        t.$set(t.form, "num", e);
                      },
                      expression: "form.num",
                    },
                  }),
                ],
                1,
              ),
              e(
                "el-form-item",
                {
                  attrs: {
                    label: "评论规则",
                  },
                },
                [
                  e(
                    "el-radio-group",
                    {
                      model: {
                        value: t.form.plgz,
                        callback: function (e) {
                          t.$set(t.form, "plgz", e);
                        },
                        expression: "form.plgz",
                      },
                    },
                    [
                      e(
                        "el-radio",
                        {
                          attrs: {
                            label: "",
                          },
                        },
                        [t._v("全部")],
                      ),
                      e(
                        "el-radio",
                        {
                          attrs: {
                            label: "3",
                          },
                        },
                        [t._v("图片")],
                      ),
                      e(
                        "el-radio",
                        {
                          attrs: {
                            label: "2",
                          },
                        },
                        [t._v("追评")],
                      ),
                      t.istm
                        ? t._e()
                        : [
                            e(
                              "el-radio",
                              {
                                attrs: {
                                  label: "1",
                                },
                              },
                              [t._v("好评")],
                            ),
                            e(
                              "el-radio",
                              {
                                attrs: {
                                  label: "0",
                                },
                              },
                              [t._v("中评")],
                            ),
                            e(
                              "el-radio",
                              {
                                attrs: {
                                  label: "-1",
                                },
                              },
                              [t._v("差评")],
                            ),
                          ],
                    ],
                    2,
                  ),
                ],
                1,
              ),
              t.djyxList.length
                ? e(
                    "el-form-item",
                    {
                      attrs: {
                        label: "大家印象",
                      },
                    },
                    [
                      e(
                        "el-radio-group",
                        {
                          attrs: {
                            size: "mini",
                          },
                          model: {
                            value: t.form.djyx,
                            callback: function (e) {
                              t.$set(t.form, "djyx", e);
                            },
                            expression: "form.djyx",
                          },
                        },
                        t._l(t.djyxList, function (s, i) {
                          return e(
                            "el-radio",
                            {
                              key: i,
                              staticStyle: {
                                "margin-bottom": "10px",
                                "margin-right": "10px",
                              },
                              attrs: {
                                label: s.attribute,
                                border: "",
                              },
                            },
                            [t._v(t._s(s.title) + "(" + t._s(s.count) + ")")],
                          );
                        }),
                        1,
                      ),
                    ],
                    1,
                  )
                : t._e(),
              e(
                "el-form-item",
                [
                  e(
                    "el-button",
                    {
                      staticStyle: {
                        width: "200px",
                      },
                      attrs: {
                        type: "primary",
                        loading: t.isLoad,
                      },
                      on: {
                        click: function (e) {
                          return t.onSubmit();
                        },
                      },
                    },
                    [
                      t._v(" 开始分析 "),
                      t.list.length
                        ? e("span", [t._v("(" + t._s(t.list.length) + ")")])
                        : t._e(),
                    ],
                  ),
                  e(
                    "el-button",
                    {
                      staticStyle: {
                        width: "200px",
                      },
                      on: {
                        click: function (e) {
                          t.dialogVisible = false;
                        },
                      },
                    },
                    [t._v("取消")],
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
        "kd-dialog",
        {
          attrs: {
            title: "评论透视",
            visible: t.dialogVisible3,
            width: "95%",
            top: "30px",
            "modal-append-to-body": false,
            "close-on-click-modal": false,
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisible3 = e;
            },
          },
        },
        [
          e(
            "el-tabs",
            {
              on: {
                "tab-click": t.handleClick,
              },
              model: {
                value: t.activeName,
                callback: function (e) {
                  t.activeName = e;
                },
                expression: "activeName",
              },
            },
            [
              e(
                "el-tab-pane",
                {
                  attrs: {
                    label: "评论分析",
                    name: "plfx",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticStyle: {
                        width: "100%",
                        height: "200px",
                        display: "flex",
                        "align-items": "center",
                      },
                    },
                    [
                      e("div", {
                        staticStyle: {
                          width: "25%",
                          height: "200px",
                        },
                        attrs: {
                          id: "plfxChart1",
                        },
                      }),
                      e("div", {
                        staticStyle: {
                          width: "25%",
                          height: "200px",
                        },
                        attrs: {
                          id: "plfxChart2",
                        },
                      }),
                      e("div", {
                        staticStyle: {
                          width: "25%",
                          height: "200px",
                        },
                        attrs: {
                          id: "plfxChart3",
                        },
                      }),
                      e("div", {
                        staticStyle: {
                          width: "25%",
                          height: "200px",
                        },
                        attrs: {
                          id: "plfxChart4",
                        },
                      }),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "gg-flex-end",
                    },
                    [
                      e(
                        "div",
                        [
                          e("el-input", {
                            staticStyle: {
                              width: "200px",
                              "margin-right": "12px",
                            },
                            attrs: {
                              placeholder: "搜索关键词",
                              size: "mini",
                              clearable: "",
                            },
                            on: {
                              change: t.onInput,
                            },
                            model: {
                              value: t.input,
                              callback: function (e) {
                                t.input = e;
                              },
                              expression: "input",
                            },
                          }),
                          e(
                            "el-button",
                            {
                              attrs: {
                                size: "mini",
                                icon: "el-icon-document-copy",
                              },
                              on: {
                                click: function (e) {
                                  return t.getTableList(1);
                                },
                              },
                            },
                            [t._v("复制表格")],
                          ),
                          e(
                            "el-button",
                            {
                              attrs: {
                                size: "mini",
                                icon: "el-icon-download",
                              },
                              on: {
                                click: function (e) {
                                  return t.getTableList(2);
                                },
                              },
                            },
                            [t._v("导出表格")],
                          ),
                          e(
                            "el-button",
                            {
                              attrs: {
                                size: "mini",
                                icon: "el-icon-folder-opened",
                              },
                              on: {
                                click: function (e) {
                                  return t.downloadComments();
                                },
                              },
                            },
                            [t._v("下载评论")],
                          ),
                        ],
                        1,
                      ),
                    ],
                  ),
                  e(
                    "el-table",
                    {
                      ref: "multipleTable",
                      staticStyle: {
                        width: "100%",
                      },
                      attrs: {
                        data: t.tableData,
                        size: "mini",
                        height: "calc(100vh - 500px)",
                      },
                    },
                    [
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "SUK",
                          width: "150",
                          sortable: "",
                        },
                        scopedSlots: t._u(
                          [
                            {
                              key: "default",
                              fn: function (s) {
                                if (s.row.auction && s.row.auction.sku) {
                                  return [
                                    e(
                                      "el-tooltip",
                                      {
                                        staticClass: "item",
                                        attrs: {
                                          effect: "dark",
                                          content: s.row.auction.sku,
                                          placement: "top",
                                        },
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "gg-text-overflow",
                                            staticStyle: {
                                              width: "140px",
                                              "font-size": "12px",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " +
                                                t._s(s.row.auction.sku) +
                                                " ",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ];
                                } else {
                                  return undefined;
                                }
                              },
                            },
                          ],
                          null,
                          true,
                        ),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "user.nick",
                          label: "旺旺名",
                          sortable: "",
                        },
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "会员等级",
                          sortable: "",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (t) {
                              return [
                                e("img", {
                                  staticStyle: {
                                    height: "12px",
                                  },
                                  attrs: {
                                    src:
                                      "https://assets.alicdn.com/sys/common/icon/rank_s/" +
                                      t.row.user.displayRatePic,
                                  },
                                }),
                              ];
                            },
                          },
                        ]),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "content",
                          label: "首次评价",
                          width: "150",
                          sortable: "",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (s) {
                              return [
                                e(
                                  "el-tooltip",
                                  {
                                    staticClass: "item",
                                    attrs: {
                                      effect: "dark",
                                      content: s.row.content,
                                      placement: "top",
                                    },
                                  },
                                  [
                                    e(
                                      "div",
                                      {
                                        staticClass: "gg-text-overflow",
                                        staticStyle: {
                                          width: "140px",
                                          "font-size": "12px",
                                        },
                                      },
                                      [t._v(" " + t._s(s.row.content) + " ")],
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
                          prop: "date",
                          label: "首评时间",
                          sortable: "",
                          width: "120",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (s) {
                              return [
                                e("div", [
                                  t._v(t._s(t.getDateText(s.row.date))),
                                ]),
                              ];
                            },
                          },
                        ]),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "首评图片",
                          width: "200",
                          sortable: "",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (s) {
                              return t._l(s.row.photos, function (t, s) {
                                return e("el-image", {
                                  key: s,
                                  staticStyle: {
                                    width: "30px",
                                    height: "30px",
                                    "margin-right": "5px",
                                  },
                                  attrs: {
                                    src: t.thumbnail,
                                    "preview-src-list": [t.url],
                                  },
                                });
                              });
                            },
                          },
                        ]),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "商家首次回复",
                          width: "150",
                          sortable: "",
                        },
                        scopedSlots: t._u(
                          [
                            {
                              key: "default",
                              fn: function (s) {
                                if (s.row.reply && s.row.reply.content) {
                                  return [
                                    e(
                                      "el-tooltip",
                                      {
                                        staticClass: "item",
                                        attrs: {
                                          effect: "dark",
                                          content: s.row.reply.content,
                                          placement: "top",
                                        },
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "gg-text-overflow",
                                            staticStyle: {
                                              width: "140px",
                                              "font-size": "12px",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " +
                                                t._s(s.row.reply.content) +
                                                " ",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ];
                                } else {
                                  return undefined;
                                }
                              },
                            },
                          ],
                          null,
                          true,
                        ),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "追加评价",
                          sortable: "",
                          width: "150",
                        },
                        scopedSlots: t._u(
                          [
                            {
                              key: "default",
                              fn: function (s) {
                                if (s.row.append && s.row.append.content) {
                                  return [
                                    e(
                                      "el-tooltip",
                                      {
                                        staticClass: "item",
                                        attrs: {
                                          effect: "dark",
                                          content: s.row.append.content,
                                          placement: "top",
                                        },
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "gg-text-overflow",
                                            staticStyle: {
                                              width: "140px",
                                              "font-size": "12px",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " +
                                                t._s(
                                                  s.row.append &&
                                                    s.row.append.content
                                                    ? s.row.append.content
                                                    : "",
                                                ) +
                                                " ",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ];
                                } else {
                                  return undefined;
                                }
                              },
                            },
                          ],
                          null,
                          true,
                        ),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "追加时间",
                          sortable: "",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (e) {
                              return [
                                t._v(
                                  " " +
                                    t._s(
                                      e.row.append &&
                                        e.row.append.dayAfterConfirm
                                        ? "确认收货后" +
                                            e.row.append.dayAfterConfirm +
                                            "天"
                                        : "",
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
                          prop: "",
                          label: "追评图片",
                          sortable: "",
                          width: "200",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (s) {
                              return [
                                s.row.append && s.row.append.photos
                                  ? e(
                                      "div",
                                      t._l(
                                        s.row.append.photos,
                                        function (t, s) {
                                          return e("el-image", {
                                            key: s,
                                            staticStyle: {
                                              width: "30px",
                                              height: "30px",
                                              "margin-right": "5px",
                                            },
                                            attrs: {
                                              src: t.thumbnail,
                                              "preview-src-list": [t.url],
                                            },
                                          });
                                        },
                                      ),
                                      1,
                                    )
                                  : t._e(),
                              ];
                            },
                          },
                        ]),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "",
                          label: "商家追加回复",
                          sortable: "",
                          width: "150",
                        },
                        scopedSlots: t._u(
                          [
                            {
                              key: "default",
                              fn: function (s) {
                                if (s.row.append && s.row.append.reply) {
                                  return [
                                    e(
                                      "el-tooltip",
                                      {
                                        staticClass: "item",
                                        attrs: {
                                          effect: "dark",
                                          content: s.row.append.content,
                                          placement: "top",
                                        },
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "gg-text-overflow",
                                            staticStyle: {
                                              width: "140px",
                                              "font-size": "12px",
                                            },
                                          },
                                          [
                                            t._v(
                                              " " +
                                                t._s(
                                                  s.row.append.reply.content,
                                                ) +
                                                " ",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ];
                                } else {
                                  return undefined;
                                }
                              },
                            },
                          ],
                          null,
                          true,
                        ),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "user.anony",
                          label: "匿名评价",
                          sortable: "",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (e) {
                              return [
                                t._v(
                                  " " +
                                    t._s(e.row.user.anony ? "是" : "否") +
                                    " ",
                                ),
                              ];
                            },
                          },
                        ]),
                      }),
                      e("el-table-column", {
                        attrs: {
                          prop: "video",
                          label: "评价视频",
                          sortable: "",
                        },
                        scopedSlots: t._u([
                          {
                            key: "default",
                            fn: function (e) {
                              return [
                                t._v(
                                  " " + t._s(e.row.video ? "有" : "无") + " ",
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
                      staticClass: "gg-flex-spb",
                      staticStyle: {
                        "margin-top": "10px",
                        color: "#999999",
                        "align-items": "center",
                      },
                    },
                    [
                      e("span", [
                        t._v("共 " + t._s(t.list.length) + " 行数据 "),
                      ]),
                      e("el-pagination", {
                        attrs: {
                          background: "",
                          layout: "prev, pager, next, sizes",
                          "page-size": t.size,
                          "page-sizes": [20, 100, 200, 300, 400],
                          "current-page": t.currentPage,
                          size: "mini",
                          total: t.list.length,
                        },
                        on: {
                          "update:currentPage": function (e) {
                            t.currentPage = e;
                          },
                          "update:current-page": function (e) {
                            t.currentPage = e;
                          },
                          "size-change": t.handleSizeChange,
                          "current-change": t.handleCurrentChange,
                        },
                      }),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              e(
                "el-tab-pane",
                {
                  attrs: {
                    label: "SKU分析",
                    name: "sku",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "sku-analysis",
                    },
                    [
                      e(
                        "div",
                        {
                          staticStyle: {
                            padding: "20px",
                          },
                        },
                        [
                          e(
                            "el-form",
                            {
                              attrs: {
                                inline: true,
                                size: "mini",
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "日期范围",
                                  },
                                },
                                [
                                  e("el-date-picker", {
                                    attrs: {
                                      type: "daterange",
                                      format: "yyyy-MM-dd",
                                      "value-format": "yyyy-MM-dd",
                                      "range-separator": "至",
                                      "start-placeholder": "开始日期",
                                      "end-placeholder": "结束日期",
                                    },
                                    model: {
                                      value: t.date,
                                      callback: function (e) {
                                        t.date = e;
                                      },
                                      expression: "date",
                                    },
                                  }),
                                ],
                                1,
                              ),
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "SKU类型",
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
                                        change: t.onSku,
                                      },
                                      model: {
                                        value: t.radio,
                                        callback: function (e) {
                                          t.radio = e;
                                        },
                                        expression: "radio",
                                      },
                                    },
                                    t._l(t.skuType, function (t) {
                                      return e("el-option", {
                                        key: t,
                                        attrs: {
                                          label: t,
                                          value: t,
                                        },
                                      });
                                    }),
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
                          staticStyle: {
                            display: "flex",
                          },
                        },
                        [
                          e("div", {
                            staticStyle: {
                              width: "50%",
                              height: "400px",
                            },
                            attrs: {
                              id: "plfxSkuChart1",
                            },
                          }),
                          e("div", {
                            staticStyle: {
                              width: "50%",
                              height: "400px",
                            },
                            attrs: {
                              id: "plfxSkuChart2",
                            },
                          }),
                        ],
                      ),
                      e(
                        "el-table",
                        {
                          staticStyle: {
                            width: "100%",
                          },
                          attrs: {
                            data: t.skuList,
                            size: "mini",
                          },
                        },
                        [
                          e("el-table-column", {
                            attrs: {
                              prop: "sku",
                              label: "SKU",
                              sortable: "",
                            },
                          }),
                          e("el-table-column", {
                            attrs: {
                              prop: "per",
                              label: "价格",
                              sortable: "",
                            },
                          }),
                          e("el-table-column", {
                            attrs: {
                              prop: "sales",
                              label: "销量",
                              sortable: "",
                            },
                          }),
                          e("el-table-column", {
                            attrs: {
                              prop: "salesZb",
                              label: "销量占比(%)",
                              sortable: "",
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
              e(
                "el-tab-pane",
                {
                  attrs: {
                    label: "每日评论趋势",
                    name: "plqs",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "trend-analysis",
                    },
                    [
                      e("div", {
                        staticStyle: {
                          width: "100%",
                          height: "400px",
                        },
                        attrs: {
                          id: "plfxMrplqsChart1",
                        },
                      }),
                      e("div", {
                        staticStyle: {
                          width: "100%",
                          height: "400px",
                        },
                        attrs: {
                          id: "plfxMrplqsChart2",
                        },
                      }),
                    ],
                  ),
                ],
              ),
              e(
                "el-tab-pane",
                {
                  attrs: {
                    label: "词频分析",
                    name: "spfx",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "word-frequency",
                    },
                    [
                      e(
                        "div",
                        {
                          staticStyle: {
                            padding: "20px",
                          },
                        },
                        [
                          e(
                            "el-form",
                            {
                              attrs: {
                                size: "mini",
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "关键词",
                                  },
                                },
                                [
                                  e("el-input", {
                                    staticStyle: {
                                      width: "400px",
                                    },
                                    attrs: {
                                      type: "textarea",
                                      placeholder:
                                        "请输入关键词，每行一个，多个关键词用'、'分隔",
                                      rows: 4,
                                    },
                                    model: {
                                      value: t.textarea,
                                      callback: function (e) {
                                        t.textarea = e;
                                      },
                                      expression: "textarea",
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
                                        size: "mini",
                                      },
                                      on: {
                                        click: t.onCpfx,
                                      },
                                    },
                                    [t._v("分析")],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                      },
                                      on: {
                                        click: t.onCpfxQk,
                                      },
                                    },
                                    [t._v("清空")],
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
                          staticStyle: {
                            display: "flex",
                          },
                        },
                        [
                          e("div", {
                            staticStyle: {
                              width: "50%",
                              height: "400px",
                            },
                            attrs: {
                              id: "plfxCpfxChart1",
                            },
                          }),
                          e("div", {
                            staticStyle: {
                              width: "50%",
                              height: "400px",
                            },
                            attrs: {
                              id: "plfxCpfxChart2",
                            },
                          }),
                        ],
                      ),
                      e(
                        "el-table",
                        {
                          staticStyle: {
                            width: "100%",
                          },
                          attrs: {
                            data: t.cpfxList,
                            size: "mini",
                          },
                        },
                        [
                          e("el-table-column", {
                            attrs: {
                              prop: "gjc",
                              label: "关键词",
                              width: "200",
                            },
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "评论数",
                            },
                            scopedSlots: t._u([
                              {
                                key: "default",
                                fn: function (e) {
                                  return [
                                    t._v(" " + t._s(e.row.list.length) + " "),
                                  ];
                                },
                              },
                            ]),
                          }),
                          e("el-table-column", {
                            attrs: {
                              label: "评论内容",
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
                                        },
                                        on: {
                                          click: function (e) {
                                            return t.showCpfxDetail(s.row);
                                          },
                                        },
                                      },
                                      [t._v("查看详情")],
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
            title: "正在下载...",
            visible: t.dialogVisibleDownload,
            width: "300px",
            "modal-append-to-body": false,
            top: "calc(50vh - 150px)",
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisibleDownload = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticClass: "gg-flex-center",
            },
            [
              e("el-progress", {
                attrs: {
                  type: "circle",
                  percentage: t.DowPercentage,
                },
              }),
            ],
            1,
          ),
        ],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "下载完毕",
            visible: t.dialogVisibleDownload1,
            width: "300px",
            "modal-append-to-body": false,
            top: "calc(50vh - 150px)",
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisibleDownload1 = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticClass: "gg-flex-center",
              staticStyle: {
                "margin-top": "50px",
                "margin-bottom": "50px",
                color: "#000",
                "font-size": "18px",
              },
            },
            [t._v(" 正在导出压缩包，请耐心等待。 ")],
          ),
        ],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "提示",
            visible: t.isContinueToDownload,
            width: "30%",
            "modal-append-to-body": false,
          },
          on: {
            "update:visible": function (e) {
              t.isContinueToDownload = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticStyle: {
                padding: "10px 0",
                "font-size": "16px",
              },
            },
            [t._v("下载进度：" + t._s(t.list.length) + "条")],
          ),
          e(
            "div",
            {
              staticStyle: {
                "font-size": "16px",
              },
            },
            [
              t._v(
                "下载过程中遇到滑块验证，请前往验证，再回到该页面点击继续下载。",
              ),
            ],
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
                  on: {
                    click: function (e) {
                      return t.openHttpYanZheng();
                    },
                  },
                },
                [t._v("前往验证")],
              ),
              e(
                "el-button",
                {
                  attrs: {
                    type: "primary",
                  },
                  on: {
                    click: function (e) {
                      t.pageNew = 1;
                      t.getLisNew();
                      t.isContinueToDownload = false;
                    },
                  },
                },
                [t._v("继续下载")],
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
            title: "提示",
            visible: t.isContinueToDownloadPlfx,
            width: "30%",
            "modal-append-to-body": false,
          },
          on: {
            "update:visible": function (e) {
              t.isContinueToDownloadPlfx = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticStyle: {
                padding: "10px 0",
                "font-size": "16px",
              },
            },
            [t._v("分析进度：" + t._s(t.list.length) + "条")],
          ),
          e(
            "div",
            {
              staticStyle: {
                "font-size": "16px",
              },
            },
            [
              t._v(
                "分析过程中遇到滑块验证，请前往验证，再回到该页面点击继续分析。",
              ),
            ],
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
                  on: {
                    click: function (e) {
                      return t.openHttpYanZheng();
                    },
                  },
                },
                [t._v("前往验证")],
              ),
              e(
                "el-button",
                {
                  attrs: {
                    type: "primary",
                  },
                  on: {
                    click: function (e) {
                      t.getList();
                      t.isContinueToDownloadPlfx = false;
                    },
                  },
                },
                [t._v("继续分析")],
              ),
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
var l = require("./4956.js");
var c = require("./4887.js");
var d = {
  name: "Plfx",
  components: {
    KdDialog: c.A,
  },
  props: {
    productid: {
      type: String,
      default: "",
    },
    istm: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dialogVisible: false,
      dialogVisible1: false,
      dialogVisible3: false,
      dialogVisibleDownload: false,
      dialogVisibleDownload1: false,
      httpYanZheng: "",
      list: [],
      listTotal: 0,
      listRow: [],
      form: {
        plsx: "sort_weight",
        hdxz: [],
        plsl: "自定义",
        num: 100,
        plgz: "3",
        djyx: "",
        dowType: "0",
      },
      djyxList: [],
      page: 1,
      pageNew: 1,
      folded: 0,
      tableData: [],
      activeName: "plfx",
      isLoad: false,
      DowPercentage: 0,
      currentPage: 1,
      size: 20,
      sizeNew: 3,
      input: "",
      textarea:
        "质量\n做工\n颜色\n尺码、大小\n版型\n物流、快递\n客服、服务\n味道、气味\n手感、面料\n包装",
      cpfxList: [],
      skuList: [],
      skuListRow: [],
      date: [],
      radio: "SKU总览",
      skuType: [],
      skuOptions: [
        {
          value: "1",
          label: "销量前10SKU",
        },
        {
          value: "2",
          label: "销量前5SKU",
        },
        {
          value: "3",
          label: "销量前20SKU",
        },
        {
          value: "4",
          label: "全部展示",
        },
      ],
      skuValue: "1",
      pickerOptions: {
        disabledDate(t) {
          return t.getTime() > Date.now() - 8640000;
        },
      },
      isContinueToDownload: false,
      isContinueToDownloadPlfx: false,
    };
  },
  async mounted() {
    try {
      const t = await l.A.setInterceptor({
        id: "taobao_rate_referer",
        urlPattern: "rate.taobao.com",
        headers: {
          Referer: "https://item.taobao.com/",
        },
      });
      t.success;
    } catch (t) {}
  },
  beforeDestroy() {},
  methods: {
    plfxChart(t, e, s, i, a) {
      if (!window.echarts) {
        return;
      }
      const o = ["#59ccf7", "#f5b031"];
      const n = {
        tooltip: {
          trigger: "item",
        },
        series: [
          {
            name: "",
            type: "pie",
            radius: "50%",
            data: [
              {
                value: i,
                name: e,
              },
              {
                value: a,
                name: s,
              },
            ],
            itemStyle: {
              color: function (t) {
                return o[t.dataIndex];
              },
            },
            label: {
              formatter: "{b}: {c} ({d}%)",
            },
          },
        ],
      };
      const r = window.echarts.init(document.getElementById(t));
      r.clear();
      r.setOption(n);
    },
    plfxChartTool(t) {
      let e = 0;
      let s = 0;
      let i = 0;
      let a = 0;
      let o = 0;
      let n = 0;
      let r = 0;
      let l = 0;
      for (let c = 0; c < t.length; c++) {
        const d = t[c];
        if (
          (d.photos && d.photos.length) ||
          (d.append && d.append.photos && d.append.photos.length) ||
          d.video
        ) {
          ++e;
        } else {
          ++s;
        }
        if (
          (d.append && d.append.content) ||
          (d.append && d.append.photos && d.append.photos.length)
        ) {
          ++i;
        } else {
          ++a;
        }
        if (
          d.content === "评价方未及时做出评价,系统默认好评!" ||
          d.content === "评价方未及时做出评价，系统默认好评!"
        ) {
          ++o;
        } else {
          ++n;
        }
        if (d.user && d.user.anony) {
          ++r;
        } else {
          ++l;
        }
      }
      setTimeout(() => {
        this.plfxChart("plfxChart1", "有买家秀", "没有买家秀", e, s);
        this.plfxChart("plfxChart2", "有追评", "没有追评", i, a);
        this.plfxChart("plfxChart3", "默认好评", "非默认评价", o, n);
        this.plfxChart("plfxChart4", "匿名评价", "非匿名评价", r, l);
      }, 500);
    },
    plfxMrplqsChart1(t, e, s) {
      const i = {
        title: {
          text: "每日评价趋势",
        },
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["初评有图", "初评无图"],
        },
        xAxis: {
          type: "category",
          data: t,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            name: "初评有图",
            data: e,
            type: "line",
            smooth: true,
          },
          {
            name: "初评无图",
            data: s,
            type: "line",
            smooth: true,
          },
        ],
      };
      const a = window.echarts.init(
        document.getElementById("plfxMrplqsChart1"),
      );
      a.clear();
      a.setOption(i);
    },
    plfxMrplqsChart2(t, e, s) {
      const i = {
        title: {
          text: "每日追评趋势",
        },
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["追评有图", "追评无图"],
        },
        xAxis: {
          type: "category",
          data: t,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            name: "追评有图",
            data: e,
            type: "line",
            smooth: true,
          },
          {
            name: "追评无图",
            data: s,
            type: "line",
            smooth: true,
          },
        ],
      };
      const a = window.echarts.init(
        document.getElementById("plfxMrplqsChart2"),
      );
      a.clear();
      a.setOption(i);
    },
    plfxMrplqsChartTool(t) {
      const e = {};
      const s = {};
      for (let a = 0; a < t.length; a++) {
        const i = t[a];
        let o = i.date.replace(/年/g, "-");
        o = o.replace(/月/g, "-");
        o = o.replace(/日/g, "");
        o = o.substr(0, 10);
        e[o] ||= {
          hasImage: 0,
          noImage: 0,
        };
        if (i.photos && i.photos.length) {
          e[o].hasImage++;
        } else {
          e[o].noImage++;
        }
        if (i.append && i.append.content) {
          const t = i.append.date || o;
          s[t] ||= {
            hasImage: 0,
            noImage: 0,
          };
          if (i.append.photos && i.append.photos.length) {
            s[t].hasImage++;
          } else {
            s[t].noImage++;
          }
        }
      }
      const i = Object.keys(e).sort();
      if (i.length > 0) {
        const t = this.getDateRange(i[0], i[i.length - 1]);
        const a = [];
        const o = [];
        const n = [];
        const r = [];
        const l = [];
        t.forEach((t) => {
          a.push(t);
          o.push(e[t] ? e[t].hasImage : 0);
          n.push(e[t] ? e[t].noImage : 0);
          r.push(s[t] ? s[t].hasImage : 0);
          l.push(s[t] ? s[t].noImage : 0);
        });
        setTimeout(() => {
          this.plfxMrplqsChart1(a, o, n);
          this.plfxMrplqsChart2(a, r, l);
        }, 200);
      }
    },
    plfxCpfxChart1(t, e) {
      const s = {
        tooltip: {
          trigger: "axis",
        },
        xAxis: {
          type: "category",
          data: t,
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            barMaxWidth: 50,
            data: e,
            type: "bar",
          },
        ],
      };
      const i = window.echarts.init(document.getElementById("plfxCpfxChart1"));
      i.clear();
      i.setOption(s);
    },
    plfxCpfxChart2(t, e, s) {
      const i = {
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: s,
          type: "scroll",
        },
        xAxis: {
          type: "category",
          data: t,
        },
        yAxis: {
          type: "value",
        },
        dataZoom: [
          {
            type: "inside",
            start: 0,
            end: 100,
          },
          {
            start: 0,
            end: 10,
          },
        ],
        series: e,
      };
      const a = window.echarts.init(document.getElementById("plfxCpfxChart2"));
      a.clear();
      a.setOption(i);
    },
    plfxCpfxChartTool(t, e) {
      let s = [];
      let i = [];
      let a = [];
      let o = {};
      let n = [];
      let r = JSON.parse(JSON.stringify(t));
      let l = JSON.parse(JSON.stringify(e));
      l.forEach((t) => {
        a.push(t.gjc);
        if (t.list.length) {
          t.list.forEach((t) => {
            t.date = t.date.replace(/年/g, "-");
            t.date = t.date.replace(/月/g, "-");
            t.date = t.date.replace(/日/g, "");
            t.date = t.date.substr(0, 10);
          });
        }
      });
      for (let g = 0; g < r.length; g++) {
        let t = r[g];
        t.date = t.date.replace(/年/g, "-");
        t.date = t.date.replace(/月/g, "-");
        t.date = t.date.replace(/日/g, "");
        t.date = t.date.substr(0, 10);
      }
      let c = new Date(r[0].date + " 00:00:00");
      let d = new Date(r[0].date + " 00:00:00");
      let u = r[0].date;
      let p = r[0].date;
      for (let g = 0; g < r.length; g++) {
        let t = new Date(r[g].date + " 00:00:00");
        if (t > c) {
          c = t;
          u = r[g].date;
        }
        if (d > t) {
          d = t;
          p = r[g].date;
        }
      }
      let h = this.getDateRange(p, u);
      h.forEach((t) => {
        o[t] = {};
        l.forEach((e) => {
          o[t][e.gjc] = 0;
          if (e.list.length) {
            e.list.forEach((s) => {
              if (s.date == t) {
                ++o[t][e.gjc];
              }
            });
          }
        });
      });
      l.forEach((t) => {
        s.push(t.gjc);
        i.push(t.list.length);
        let e = [];
        for (let s in o) {
          e.push(o[s][t.gjc]);
        }
        n.push({
          data: e,
          type: "line",
          name: t.gjc,
        });
      });
      setTimeout(() => {
        this.plfxCpfxChart1(s, i);
        this.plfxCpfxChart2(h, n, a);
      }, 200);
    },
    plfxSkuChart1(t) {
      const e = {
        tooltip: {
          trigger: "item",
        },
        series: [
          {
            type: "pie",
            radius: "50%",
            label: {
              formatter: "{d}% ",
            },
            data: t,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.5)",
              },
            },
            itemStyle: {
              borderRadius: 5,
            },
          },
        ],
      };
      const s = window.echarts.init(document.getElementById("plfxSkuChart1"));
      s.clear();
      s.setOption(e);
    },
    plfxSkuChart2(t, e) {
      const s = {
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: e.map((t) => t.name),
        },
        xAxis: {
          type: "category",
          data: t,
        },
        yAxis: {
          type: "value",
        },
        series: e,
      };
      const i = window.echarts.init(document.getElementById("plfxSkuChart2"));
      i.clear();
      i.setOption(s);
    },
    plfxSkuChartTool(t, e) {
      const s = [];
      const i = {};
      const a = [];
      const o = JSON.parse(JSON.stringify(e));
      const n = JSON.parse(JSON.stringify(t));
      for (let c = 0; c < o.length; c++) {
        const t = o[c];
        o[c].date = t.date.replace(/年/g, "-");
        o[c].date = t.date.replace(/月/g, "-");
        o[c].date = t.date.replace(/日/g, "");
        o[c].date = t.date.substr(0, 10);
      }
      const r = o.map((t) => t.date).sort();
      const l = this.getDateRange(r[0], r[r.length - 1]);
      l.forEach((t) => {
        i[t] = {};
        n.forEach((e) => {
          i[t][e.sku] = 0;
          if (e.list.length) {
            e.list.forEach((s) => {
              if (s.date === t) {
                ++i[t][e.sku];
              }
            });
          }
        });
      });
      n.forEach((t) => {
        const e = [];
        s.push({
          name: t.sku,
          value: t.sales,
        });
        for (let s in i) {
          e.push(i[s][t.sku]);
        }
        a.push({
          data: e,
          type: "line",
          name: t.sku,
          smooth: true,
        });
      });
      setTimeout(() => {
        this.plfxSkuChart1(s);
        this.plfxSkuChart2(l, a);
      }, 200);
    },
    getDateRange(t, e) {
      const s = [];
      const i = new Date(t);
      const a = new Date(e);
      while (a.getTime() - i.getTime() >= 0) {
        const t = i.getFullYear();
        const e = (i.getMonth() + 1).toString().padStart(2, "0");
        const a = i.getDate().toString().padStart(2, "0");
        s.push(`${t}-${e}-${a}`);
        i.setDate(i.getDate() + 1);
      }
      return s;
    },
    timeQj(t, e) {
      if (!e || e.length !== 2) {
        return t;
      }
      const [s, i] = e;
      const a = new Date(s);
      const o = new Date(i);
      return t.filter((t) => {
        let e = t.date.replace(/年/g, "-");
        e = e.replace(/月/g, "-");
        e = e.replace(/日/g, "");
        e = e.substr(0, 10);
        const s = new Date(e);
        return s >= a && s <= o;
      });
    },
    async getType(t) {
      if (await (0, r.checkLoginStatus)(this)) {
        if (t === undefined || t === "") {
          this.dialogVisible = true;
          this.getDjyxList();
        } else {
          this.$emit("openBuyerShow", t);
        }
      }
    },
    getDjyxList() {
      if (this.productid) {
        (0, o.V1)({
          requestUrl:
            "https://rate.taobao.com/detailCommon.htm?auctionNumId=" +
            this.productid,
          fun: (t) => {
            if (t && t.result) {
              try {
                let e = t.result;
                if (e.indexOf("(") > -1) {
                  e = e.substring(e.indexOf("(") + 1, e.lastIndexOf(")"));
                }
                const s = JSON.parse(e);
                if (s && s.data && s.data.impress) {
                  this.djyxList = s.data.impress || [];
                }
              } catch (e) {}
            }
          },
        });
      }
    },
    handleChange() {},
    handleSizeChange(t) {
      this.size = t;
      this.currentPage = 1;
      this.tableData = [];
      for (
        let e = this.size * (this.currentPage - 1);
        e < this.size * this.currentPage;
        e++
      ) {
        if (this.list[e]) {
          this.tableData.push(this.list[e]);
        }
      }
    },
    handleCurrentChange(t) {
      this.currentPage = t;
      this.tableData = [];
      for (
        let e = this.size * (this.currentPage - 1);
        e < this.size * this.currentPage;
        e++
      ) {
        if (this.list[e]) {
          this.tableData.push(this.list[e]);
        }
      }
    },
    async onSubmit(t = "") {
      if (await (0, r.isLoggedIn)()) {
        this.textarea = "";
        this.activeName = "plfx";
        this.list = [];
        this.folded = 0;
        this.page = 1;
        this.date = [(0, n.Xe)(), (0, n.o9)()];
        this.skuValue = "1";
        this.radio = "SKU总览";
        if (t) {
          this.getLisNew();
        } else {
          this.getList();
        }
      } else {
        (0, r.checkLoginStatus)(this);
      }
    },
    openHttpYanZheng() {
      window.open(this.httpYanZheng);
    },
    getList() {
      this.isLoad = true;
      const t =
        "https://rate.taobao.com/feedRateList.htm?currentPageNum=" +
        this.page +
        "&attribute=" +
        this.form.djyx +
        "&auctionNumId=" +
        this.productid +
        "&userNumId=&folded=" +
        this.folded +
        "&pageSize=20&rateType=" +
        this.form.plgz +
        "&orderType=" +
        this.form.plsx;
      (0, o.V1)({
        requestUrl: t,
        fun: (t) => {
          if (!t || !t.result) {
            this.isLoad = false;
            this.$message.error("获取评论数据失败");
            return;
          }
          try {
            let e = t.result;
            if (e.indexOf("(") > -1) {
              e = e.substring(e.indexOf("(") + 1, e.lastIndexOf(")"));
            }
            const s = JSON.parse(e);
            if (s.url) {
              this.isLoad = false;
              this.httpYanZheng = s.url;
              this.isContinueToDownloadPlfx = true;
            } else if (
              s.comments.length &&
              this.page < 260 &&
              (this.form.plsl == "不限制" || this.form.num > this.list.length)
            ) {
              ++this.page;
              this.getList();
              if (this.form.hdxz && this.form.hdxz.includes("有内容")) {
                s.comments.forEach((t) => {
                  if (t.auction && t.auction.sku) {
                    t.auction.sku = t.auction.sku.replace(/&nbsp/g, "");
                  }
                  if (
                    t.content &&
                    t.content != "评价方未及时做出评价,系统默认好评!" &&
                    t.content != "此用户没有填写评价。"
                  ) {
                    this.list.push(t);
                  }
                });
              } else {
                s.comments.forEach((t) => {
                  if (t.auction && t.auction.sku) {
                    t.auction.sku = t.auction.sku.replace(/&nbsp/g, "");
                  }
                  this.list.push(t);
                });
              }
            } else if (
              this.folded == 0 &&
              (this.form.plsl == "不限制" || this.form.num > this.list.length)
            ) {
              this.folded = 1;
              this.page = 1;
              this.getList();
            } else {
              if (this.form.plsl == "自定义") {
                this.list.splice(
                  this.form.num,
                  this.list.length - this.form.num,
                );
              }
              this.listRow = this.list;
              this.isLoad = false;
              this.currentPage = 1;
              this.tableData = [];
              for (let t = 0; t < this.size; t++) {
                if (this.list[t]) {
                  this.tableData.push(this.list[t]);
                }
              }
              this.dialogVisible3 = true;
              this.dialogVisible = false;
              this.dialogVisible2 = false;
              this.$nextTick(() => {
                this.plfxChartTool(this.list);
              });
            }
          } catch (e) {
            this.isLoad = false;
            this.$message.error("解析评论数据失败");
          }
        },
      });
    },
    getLisNew() {
      this.isLoad = true;
      let t = (this.page - 1) * this.sizeNew + this.pageNew;
      const e =
        "https://rate.taobao.com/feedRateList.htm?currentPageNum=" +
        t +
        "&attribute=" +
        this.form.djyx +
        "&auctionNumId=" +
        this.productid +
        "&userNumId=&folded=" +
        this.folded +
        "&pageSize=20&rateType=" +
        this.form.plgz +
        "&orderType=" +
        this.form.plsx;
      (0, o.V1)({
        requestUrl: e,
        fun: (t) => {
          if (!t || !t.result) {
            this.isLoad = false;
            this.$message.error("获取评论数据失败");
            return;
          }
          try {
            let e = t.result;
            if (e.indexOf("(") > -1) {
              e = e.substring(e.indexOf("(") + 1, e.lastIndexOf(")"));
            }
            const s = JSON.parse(e);
            if (s) {
              if (s.url) {
                this.isLoad = false;
                this.httpYanZheng = s.url;
                this.isContinueToDownload = true;
              } else {
                if (this.pageNew == 1) {
                  if (this.$refs.table) {
                    this.$refs.table.bodyWrapper.scrollTop = 0;
                  }
                  this.list = s.comments;
                } else {
                  this.list.push(...s.comments);
                }
                this.listTotal = s.total;
                ++this.pageNew;
                if (this.pageNew == this.sizeNew + 1) {
                  this.isLoad = false;
                  this.pageNew = 1;
                  this.listRow = this.list;
                  this.dialogVisible3 = true;
                  this.dialogVisible = false;
                  this.currentPage = 1;
                  this.updateTableData();
                  this.$nextTick(() => {
                    this.chartPlfx1();
                    this.chartPlfx2();
                    this.chartPlfx3();
                    this.chartPlfx4();
                  });
                } else {
                  this.getLisNew();
                }
              }
            } else {
              this.getLisNew();
            }
          } catch (e) {
            this.isLoad = false;
            this.$message.error("解析评论数据失败");
          }
        },
      });
    },
    toUrl(t) {
      window.open(t);
    },
    handleSizeChangeNew(t) {
      this.size = t;
      this.page = 1;
      this.pageNew = 1;
      this.sizeNew = this.size / 20;
      this.getLisNew();
    },
    handleCurrentChangeNew(t) {
      this.page = t;
      this.pageNew = 1;
      this.getLisNew();
    },
    getDateText(t) {
      if (t) {
        t = t.replace(/年/g, "-");
        t = t.replace(/月/g, "-");
        t = t.replace(/日/g, "");
        return t;
      } else {
        return "";
      }
    },
    getItemIdFromUrl() {
      const t = window.location.href;
      const e = t.match(/[?&]id=(\d+)/);
      if (e) {
        return e[1];
      } else {
        return null;
      }
    },
    handleClick() {
      if (this.activeName == "plfx") {
        this.plfxChartTool(this.list);
      } else if (this.activeName == "plqs") {
        this.plfxMrplqsChartTool(this.list);
      } else if (this.activeName == "sku") {
        this.getSkuType();
        this.onSku();
      } else {
        this.activeName;
      }
    },
    onInput() {
      if (this.input) {
        this.tableData = this.list.filter(
          (t) => t.content && t.content.includes(this.input),
        );
      } else {
        this.tableData = [];
        for (
          let t = this.size * (this.currentPage - 1);
          t < this.size * this.currentPage;
          t++
        ) {
          if (this.list[t]) {
            this.tableData.push(this.list[t]);
          }
        }
      }
    },
    getTableList(t) {
      let e = this.tableData;
      if (t == 1) {
        let t =
          "SKU,旺旺名,会员等级,首次评价,首评时间,首评图片,商家首次回复,追加评价,追加时间,追评图片,商家追加回复,匿名评价,评价视频\n";
        e.forEach((e) => {
          let s = "";
          s +=
            (e.auction && e.auction.sku
              ? e.auction.sku.replace(/,/g, "，")
              : "-") + ",";
          s += (e.user && e.user.nick ? e.user.nick : "-") + ",";
          s +=
            (e.user && e.user.displayRatePic
              ? "V" + e.user.displayRatePic.match(/\d+/)[0]
              : "-") + ",";
          s += (e.content ? e.content.replace(/[\r\n,]/g, " ") : "-") + ",";
          s += (this.getDateText(e.date) || "-") + ",";
          let i = "-";
          if (e.photos && e.photos.length > 0) {
            i = e.photos.map((t) => t.url || t.thumbnail).join(" ");
          }
          s += i + ",";
          s +=
            (e.reply && e.reply.content
              ? e.reply.content.replace(/[\r\n,]/g, " ")
              : "-") + ",";
          s +=
            (e.append && e.append.content
              ? e.append.content.replace(/[\r\n,]/g, " ")
              : "-") + ",";
          s +=
            (e.append && e.append.dayAfterConfirm
              ? "确认收货后" + e.append.dayAfterConfirm + "天"
              : "-") + ",";
          let a = "-";
          if (e.append && e.append.photos && e.append.photos.length > 0) {
            a = e.append.photos.map((t) => t.url || t.thumbnail).join(" ");
          }
          s += a + ",";
          s +=
            (e.append && e.append.reply && e.append.reply.content
              ? e.append.reply.content.replace(/[\r\n,]/g, " ")
              : "-") + ",";
          s += (e.user && e.user.anony ? "是" : "否") + ",";
          s += e.video ? "有" : "无";
          t += s + "\n";
        });
        (0, n.C)(t);
        this.$message.success("复制成功");
      } else {
        const t = [
          "SKU",
          "旺旺名",
          "会员等级",
          "首次评价",
          "首评时间",
          "首评图片",
          "商家首次回复",
          "追加评价",
          "追加时间",
          "追评图片",
          "商家追加回复",
          "匿名评价",
          "评价视频",
        ];
        const s = [
          "auction.sku",
          "user.nick",
          "user.displayRatePic",
          "content",
          "date",
          "photos",
          "reply.content",
          "append.content",
          "append.dayAfterConfirm",
          "append.photos",
          "append.reply.content",
          "user.anony",
          "video",
        ];
        const i = e.map((t) => {
          let e = "-";
          if (t.photos && t.photos.length > 0) {
            e = t.photos.map((t) => t.url || t.thumbnail).join("\n");
          }
          let s = "-";
          if (t.append && t.append.photos && t.append.photos.length > 0) {
            s = t.append.photos.map((t) => t.url || t.thumbnail).join("\n");
          }
          return {
            "auction.sku": t.auction && t.auction.sku ? t.auction.sku : "-",
            "user.nick": t.user && t.user.nick ? t.user.nick : "-",
            "user.displayRatePic":
              t.user && t.user.displayRatePic
                ? "V" + t.user.displayRatePic.match(/\d+/)[0]
                : "-",
            content: t.content || "-",
            date: this.getDateText(t.date) || "-",
            photos: e,
            "reply.content": t.reply && t.reply.content ? t.reply.content : "-",
            "append.content":
              t.append && t.append.content ? t.append.content : "-",
            "append.dayAfterConfirm":
              t.append && t.append.dayAfterConfirm
                ? "确认收货后" + t.append.dayAfterConfirm + "天"
                : "-",
            "append.photos": s,
            "append.reply.content":
              t.append && t.append.reply && t.append.reply.content
                ? t.append.reply.content
                : "-",
            "user.anony": t.user && t.user.anony ? "是" : "否",
            video: t.video ? "有" : "无",
          };
        });
        (0, n.Zc)(i, t, s, "评论分析");
      }
    },
    getSkuType() {
      this.skuType = ["SKU总览"];
      for (let t = 0; t < this.listRow.length; t++) {
        const e = this.listRow[t];
        if (e.auction && e.auction.sku) {
          const t = e.auction.sku.split(";");
          t.forEach((t) => {
            const e = t.split(":");
            if (e[0] && !this.skuType.includes(e[0])) {
              this.skuType.push(e[0]);
            }
          });
          break;
        }
      }
    },
    onSku() {
      let t = JSON.parse(JSON.stringify(this.listRow));
      t = this.timeQj(t, this.date);
      const e = {
        无SKU: [],
      };
      if (this.radio === "SKU总览") {
        t.forEach((t) => {
          if (t.auction && t.auction.sku) {
            if (e[t.auction.sku]) {
              e[t.auction.sku].push(t);
            } else {
              e[t.auction.sku] = [t];
            }
          } else if (e.无SKU) {
            e.无SKU.push(t);
          } else {
            e.无SKU = [t];
          }
        });
        this.skuList = [];
        for (let s in e) {
          if (e[s].length) {
            this.skuList.push({
              sku: s,
              per:
                e[s][0].bidPriceMoney && e[s][0].bidPriceMoney.amount
                  ? e[s][0].bidPriceMoney.amount
                  : "-",
              sales: e[s].length,
              salesZb: ((e[s].length / t.length) * 100).toFixed(2),
              list: e[s],
            });
          }
        }
      } else {
        t.forEach((t) => {
          if (t.auction && t.auction.sku) {
            const s = t.auction.sku.split(";");
            s.forEach((s) => {
              const i = s.split(":");
              if (i[0] === this.radio) {
                const s = i.length > 1 ? i[1] : "无";
                if (e[s]) {
                  e[s].push(t);
                } else {
                  e[s] = [t];
                }
              }
            });
          }
        });
        this.skuList = [];
        for (let s in e) {
          if (e[s].length) {
            this.skuList.push({
              sku: s,
              per:
                e[s][0].bidPriceMoney && e[s][0].bidPriceMoney.amount
                  ? e[s][0].bidPriceMoney.amount
                  : "-",
              sales: e[s].length,
              salesZb: ((e[s].length / t.length) * 100).toFixed(2),
              list: e[s],
            });
          }
        }
      }
      this.plfxSkuChartTool(this.skuList, t);
    },
    onCpfx() {
      const t = [];
      if (this.textarea) {
        const e = this.textarea.split("\n");
        e.forEach((e) => {
          if (e) {
            const s = e.split("、");
            const i = {
              gjc: e,
              list: [],
            };
            this.list.forEach((t) => {
              let e = 0;
              s.forEach((s) => {
                if (t.content && t.content.indexOf(s) !== -1) {
                  ++e;
                }
              });
              if (e === s.length) {
                i.list.push(t);
              }
            });
            t.push(i);
          }
        });
        this.cpfxList = t;
        this.plfxCpfxChartTool(this.listRow, this.cpfxList);
      } else {
        this.$message({
          message: "请输入关键词",
          type: "warning",
        });
      }
    },
    onCpfxQk() {
      this.textarea = "";
      this.cpfxList = [];
      this.plfxCpfxChartTool(this.listRow, this.cpfxList);
    },
    showCpfxDetail(t) {
      this.list = t.list;
      this.tableData = [];
      for (let e = 0; e < this.size && e < this.list.length; e++) {
        this.tableData.push(this.list[e]);
      }
      this.activeName = "plfx";
    },
    onCpfxQk() {
      this.textarea = "";
      this.cpfxList = [];
    },
    async downloadComments() {
      const t = this.tableData;
      if (t && t.length !== 0) {
        this.dialogVisibleDownload = true;
        this.DowPercentage = 0;
        try {
          const s = new window.JSZip();
          const i = t.length;
          let a = 0;
          for (let r = 0; r < t.length; r++) {
            const o = t[r];
            const n = `评论${r + 1}_${o.user && o.user.nick ? o.user.nick.replace(/[<>:"/\\|?*]/g, "_") : "unknown"}`;
            const l = s.folder(n);
            let c = "";
            c += `用户昵称：${o.user && o.user.nick ? o.user.nick : "匿名"}\n`;
            c += `会员等级：${o.user && o.user.displayRatePic ? "V" + o.user.displayRatePic.match(/\d+/)[0] : "-"}\n`;
            c += `SKU：${o.auction && o.auction.sku ? o.auction.sku : "-"}\n`;
            c += `评价时间：${this.getDateText(o.date) || "-"}\n`;
            c += `匿名评价：${o.user && o.user.anony ? "是" : "否"}\n`;
            c += `评价视频：${o.video ? "有" : "无"}\n\n`;
            c += "=== 首次评价 ===\n";
            c += o.content || "无评价内容";
            c += "\n\n";
            if (o.reply && o.reply.content) {
              c += "=== 商家首次回复 ===\n";
              c += o.reply.content;
              c += "\n\n";
            }
            if (o.append && o.append.content) {
              c += "=== 追加评价 ===\n";
              c += `追评时间：${o.append.dayAfterConfirm ? "确认收货后" + o.append.dayAfterConfirm + "天" : "-"}\n`;
              c += o.append.content;
              c += "\n\n";
              if (o.append.reply && o.append.reply.content) {
                c += "=== 商家追加回复 ===\n";
                c += o.append.reply.content;
                c += "\n\n";
              }
            }
            l.file("内容.txt", c);
            if (o.photos && o.photos.length > 0) {
              for (let t = 0; t < o.photos.length; t++) {
                const s = o.photos[t];
                const i = s.url || s.thumbnail;
                if (i) {
                  try {
                    const e = await fetch(i);
                    const s = await e.blob();
                    const a = this.getFileExtension(i);
                    const o = `首评图片_${t + 1}.${a}`;
                    l.file(o, s);
                  } catch (e) {}
                }
              }
            }
            if (o.append && o.append.photos && o.append.photos.length > 0) {
              for (let t = 0; t < o.append.photos.length; t++) {
                const s = o.append.photos[t];
                const i = s.url || s.thumbnail;
                if (i) {
                  try {
                    const e = await fetch(i);
                    const s = await e.blob();
                    const a = this.getFileExtension(i);
                    const o = `追评图片_${t + 1}.${a}`;
                    l.file(o, s);
                  } catch (e) {}
                }
              }
            }
            a++;
            this.DowPercentage = Math.floor((a / i) * 100);
          }
          const o = await s.generateAsync({
            type: "blob",
          });
          const n = `评论数据_${new Date().toLocaleDateString().replace(/\//g, "-")}.zip`;
          window.saveAs(o, n);
          this.dialogVisibleDownload = false;
          this.$message.success("评论下载完成");
        } catch (e) {
          this.dialogVisibleDownload = false;
          this.$message.error("下载评论失败：" + e.message);
        }
      } else {
        this.$message.warning("没有评论数据可下载");
      }
    },
    getFileExtension(t) {
      const e = t.split("?")[0];
      const s = e.split(".");
      const i = s[s.length - 1].toLowerCase();
      const a = ["jpg", "jpeg", "png", "gif", "webp", "bmp"];
      if (a.includes(i)) {
        return i;
      } else {
        return "jpg";
      }
    },
  },
};
var u = d;
var p = require("./845.js");
var h = (0, p.A)(u, i, a, false, null, "3b134e6a", null);
var g = h.exports;

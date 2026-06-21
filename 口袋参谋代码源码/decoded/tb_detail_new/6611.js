require.d(exports, {
  Ay: function () {
    return f;
  },
  if: function () {
    return m;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "product-library-drawer",
      class: {
        show: t.visible,
      },
      style: t.drawerStyle,
      on: {
        click: function (e) {
          if (e.target !== e.currentTarget) {
            return null;
          } else {
            return t.closeDrawer.apply(null, arguments);
          }
        },
      },
    },
    [
      e(
        "div",
        {
          staticClass: "drawer-content",
          style: t.contentStyle,
        },
        [
          e(
            "div",
            {
              staticClass: "drawer-header",
            },
            [
              e(
                "div",
                {
                  staticClass: "header-logo",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "logo-text",
                    },
                    [t._v(t._s(t.pluginName))],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "header-title",
                },
                [t._v("选品库")],
              ),
              e(
                "div",
                {
                  staticClass: "header-actions",
                },
                [
                  e("i", {
                    staticClass: "el-icon-refresh",
                    attrs: {
                      title: "刷新",
                    },
                    on: {
                      click: t.refreshData,
                    },
                  }),
                  e("i", {
                    staticClass: "el-icon-close",
                    attrs: {
                      title: "关闭",
                    },
                    on: {
                      click: t.closeDrawer,
                    },
                  }),
                ],
              ),
            ],
          ),
          t.currentProduct
            ? e(
                "div",
                {
                  staticClass: "current-product-section",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "current-product-header",
                    },
                    [
                      e(
                        "span",
                        {
                          staticClass: "section-title",
                        },
                        [t._v("当前商品")],
                      ),
                      e(
                        "span",
                        {
                          staticClass: "platform-tag",
                          class: t.getPlatformClass(t.currentProduct.platform),
                        },
                        [
                          t._v(
                            " " +
                              t._s(
                                t.getPlatformName(t.currentProduct.platform),
                              ) +
                              " ",
                          ),
                        ],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "current-product-content",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "product-image",
                        },
                        [
                          e("img", {
                            attrs: {
                              src:
                                t.currentProduct.itemPicUrl ||
                                t.currentProduct.image,
                              alt:
                                t.currentProduct.itemTitle ||
                                t.currentProduct.productName,
                            },
                          }),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "product-info",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "product-name",
                              attrs: {
                                title:
                                  t.currentProduct.itemTitle ||
                                  t.currentProduct.productName,
                              },
                            },
                            [
                              t._v(
                                " " +
                                  t._s(
                                    t.currentProduct.itemTitle ||
                                      t.currentProduct.productName,
                                  ) +
                                  " ",
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "product-price",
                            },
                            [
                              t._v(
                                " ¥" +
                                  t._s(
                                    t.currentProduct.itemPrice ||
                                      t.currentProduct.price,
                                  ) +
                                  " ",
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "product-shop",
                            },
                            [
                              e(
                                "span",
                                {
                                  staticClass: "shop-name-text",
                                },
                                [t._v(t._s(t.currentProduct.shopName))],
                              ),
                              t.currentProductShopFollowed
                                ? e(
                                    "el-button",
                                    {
                                      staticClass:
                                        "current-shop-follow-btn followed",
                                      attrs: {
                                        type: "success",
                                        size: "mini",
                                        plain: "",
                                        loading: t.currentShopFollowLoading,
                                      },
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-check",
                                      }),
                                      t._v(" 已关注 "),
                                    ],
                                  )
                                : e(
                                    "el-button",
                                    {
                                      staticClass: "current-shop-follow-btn",
                                      attrs: {
                                        type: "primary",
                                        size: "mini",
                                        plain: "",
                                        loading: t.currentShopFollowLoading,
                                      },
                                      on: {
                                        click: t.followCurrentShop,
                                      },
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-plus",
                                      }),
                                      t._v(" 关注店铺 "),
                                    ],
                                  ),
                            ],
                            1,
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "product-actions",
                        },
                        [
                          t.currentProductInLibrary
                            ? e(
                                "span",
                                {
                                  staticClass: "library-entered-text",
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-check",
                                  }),
                                  t._v(" 已入库 "),
                                ],
                              )
                            : e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                  },
                                  on: {
                                    click: t.addCurrentProductToLibrary,
                                  },
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-plus",
                                  }),
                                  t._v(" 商品库 "),
                                ],
                              ),
                          t.currentProductInPool
                            ? e(
                                "span",
                                {
                                  staticClass: "pool-entered-text",
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-check",
                                  }),
                                  t._v(" 已入池 "),
                                ],
                              )
                            : e(
                                "el-button",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "success",
                                  },
                                  on: {
                                    click: t.addCurrentProductToPool,
                                  },
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-star-off",
                                  }),
                                  t._v(" 选品池 "),
                                ],
                              ),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
              )
            : t._e(),
          e(
            "div",
            {
              staticClass: "drawer-tabs",
            },
            t._l(t.tabs, function (s) {
              return e(
                "div",
                {
                  key: s.key,
                  class: [
                    "tab-item",
                    {
                      active: t.activeTab === s.key,
                    },
                  ],
                  on: {
                    click: function (e) {
                      return t.switchTab(s.key);
                    },
                  },
                },
                [e("span", [t._v(t._s(s.label))])],
              );
            }),
            0,
          ),
          e(
            "div",
            {
              staticClass: "drawer-body",
            },
            [
              t.activeTab === "pool"
                ? e(
                    "div",
                    {
                      staticClass: "tab-content",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "content-header",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "stats-info",
                            },
                            [
                              e("i", {
                                staticClass: "el-icon-info",
                              }),
                              e("span", [
                                t._v(
                                  "我的选品池容量：" +
                                    t._s(t.poolStats.current) +
                                    "/" +
                                    t._s(t.poolStats.total),
                                ),
                              ]),
                              e(
                                "a",
                                {
                                  staticClass: "expand-link",
                                  attrs: {
                                    href: "#",
                                  },
                                },
                                [t._v("扩容")],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "filter-actions",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "filter-group",
                                },
                                [
                                  e("span", [t._v("分组：")]),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "primary",
                                      },
                                      on: {
                                        click: function (e) {
                                          t.selectedPoolGroupId = null;
                                          t.loadPoolData();
                                        },
                                      },
                                    },
                                    [t._v("全部")],
                                  ),
                                  t._l(t.poolGroups, function (s) {
                                    return e(
                                      "div",
                                      {
                                        key: s.id,
                                        staticClass: "group-button-wrapper",
                                        on: {
                                          mouseenter: function (e) {
                                            t.hoveredPoolGroupId = s.id;
                                          },
                                          mouseleave: function (e) {
                                            t.hoveredPoolGroupId = null;
                                          },
                                        },
                                      },
                                      [
                                        e(
                                          "el-button",
                                          {
                                            attrs: {
                                              size: "mini",
                                              type:
                                                t.selectedPoolGroupId === s.id
                                                  ? "primary"
                                                  : "default",
                                            },
                                            on: {
                                              click: function (e) {
                                                t.selectedPoolGroupId = s.id;
                                                t.loadPoolData();
                                              },
                                            },
                                          },
                                          [
                                            t._v(
                                              " " + t._s(s.group_name) + " ",
                                            ),
                                          ],
                                        ),
                                        t.hoveredPoolGroupId === s.id
                                          ? e("i", {
                                              staticClass:
                                                "el-icon-close group-delete-btn",
                                              attrs: {
                                                title: "删除分组",
                                              },
                                              on: {
                                                click: function (e) {
                                                  e.stopPropagation();
                                                  return t.deletePoolGroup(
                                                    s.id,
                                                    s.group_name,
                                                  );
                                                },
                                              },
                                            })
                                          : t._e(),
                                      ],
                                      1,
                                    );
                                  }),
                                  t.showAddPoolGroupInput
                                    ? t._e()
                                    : e(
                                        "el-button",
                                        {
                                          attrs: {
                                            size: "mini",
                                            plain: "",
                                          },
                                          on: {
                                            click: t.onAddPoolGroupClick,
                                          },
                                        },
                                        [t._v("+新增分组")],
                                      ),
                                  t.showAddPoolGroupInput
                                    ? e("el-input", {
                                        ref: "poolGroupInput",
                                        staticStyle: {
                                          width: "120px",
                                        },
                                        attrs: {
                                          size: "mini",
                                          placeholder: "输入分组名",
                                        },
                                        on: {
                                          blur: t.submitPoolGroup,
                                        },
                                        nativeOn: {
                                          keyup: function (e) {
                                            if (
                                              !e.type.indexOf("key") &&
                                              t._k(
                                                e.keyCode,
                                                "enter",
                                                13,
                                                e.key,
                                                "Enter",
                                              )
                                            ) {
                                              return null;
                                            } else {
                                              return t.submitPoolGroup.apply(
                                                null,
                                                arguments,
                                              );
                                            }
                                          },
                                        },
                                        model: {
                                          value: t.newPoolGroupName,
                                          callback: function (e) {
                                            t.newPoolGroupName = e;
                                          },
                                          expression: "newPoolGroupName",
                                        },
                                      })
                                    : t._e(),
                                ],
                                2,
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "action-buttons",
                                },
                                [
                                  e("el-input", {
                                    staticStyle: {
                                      width: "200px",
                                    },
                                    attrs: {
                                      placeholder: "全局搜索",
                                      size: "mini",
                                    },
                                  }),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "danger",
                                        disabled:
                                          t.selectedPoolItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchDeleteItems("pool");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 批量删除(" +
                                          t._s(t.selectedPoolItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "primary",
                                        disabled:
                                          t.selectedPoolItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.exportMainImages("pool");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 导出主图(" +
                                          t._s(t.selectedPoolItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                      },
                                    },
                                    [t._v("设置")],
                                  ),
                                ],
                                1,
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "table-container",
                        },
                        [
                          e(
                            "el-table",
                            {
                              staticStyle: {
                                width: "100%",
                              },
                              attrs: {
                                data: t.poolData,
                                size: "mini",
                                border: "",
                              },
                              on: {
                                "selection-change": t.handlePoolSelectionChange,
                              },
                            },
                            [
                              e("el-table-column", {
                                attrs: {
                                  type: "selection",
                                  width: "55",
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "addTime",
                                  label: "加入时间",
                                  width: "140",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (e) {
                                        return [
                                          t._v(
                                            " " +
                                              t._s(
                                                t.formatDateTime(e.row.addTime),
                                              ) +
                                              " ",
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2340280522,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "productName",
                                  label: "商品名称",
                                  width: "300",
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
                                              staticClass: "product-name-cell",
                                            },
                                            [
                                              e("img", {
                                                staticClass: "product-thumb",
                                                attrs: {
                                                  src: s.row.image,
                                                  alt: s.row.productName,
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass: "product-title",
                                                },
                                                [t._v(t._s(s.row.productName))],
                                              ),
                                            ],
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2263334514,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "productLink",
                                  label: "商品链接",
                                  width: "120",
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
                                              attrs: {
                                                title: s.row.productLink,
                                              },
                                            },
                                            [
                                              e(
                                                "a",
                                                {
                                                  staticClass: "product-link",
                                                  attrs: {
                                                    href: s.row.productLink,
                                                    target: "_blank",
                                                  },
                                                },
                                                [t._v(t._s(s.row.productLink))],
                                              ),
                                            ],
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2594693130,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "features",
                                  label: "特征标签",
                                  width: "120",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          t.editingPoolFeatureId !== s.row.id
                                            ? e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "feature-display",
                                                },
                                                [
                                                  s.row.features
                                                    ? e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "feature-tag",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(
                                                              s.row.features,
                                                            ),
                                                          ),
                                                        ],
                                                      )
                                                    : e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "no-feature",
                                                        },
                                                        [t._v("暂无标签")],
                                                      ),
                                                  e("i", {
                                                    staticClass:
                                                      "el-icon-edit feature-edit-btn",
                                                    attrs: {
                                                      title: "编辑特征标签",
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.startEditPoolFeature(
                                                          s.row,
                                                        );
                                                      },
                                                    },
                                                  }),
                                                ],
                                              )
                                            : e("el-input", {
                                                ref: "poolFeatureInput",
                                                attrs: {
                                                  type: "textarea",
                                                  rows: 2,
                                                  size: "mini",
                                                  placeholder: "输入特征标签",
                                                },
                                                on: {
                                                  blur: function (e) {
                                                    return t.submitPoolFeature(
                                                      s.row.id,
                                                    );
                                                  },
                                                },
                                                nativeOn: {
                                                  keyup: function (e) {
                                                    if (
                                                      !e.type.indexOf("key") &&
                                                      t._k(
                                                        e.keyCode,
                                                        "enter",
                                                        13,
                                                        e.key,
                                                        "Enter",
                                                      )
                                                    ) {
                                                      return null;
                                                    } else {
                                                      return t.submitPoolFeature(
                                                        s.row.id,
                                                      );
                                                    }
                                                  },
                                                },
                                                model: {
                                                  value:
                                                    t.editingPoolFeatureValue,
                                                  callback: function (e) {
                                                    t.editingPoolFeatureValue =
                                                      e;
                                                  },
                                                  expression:
                                                    "editingPoolFeatureValue",
                                                },
                                              }),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  3971866884,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "group",
                                  label: "分组",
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
                                            "select",
                                            {
                                              directives: [
                                                {
                                                  name: "model",
                                                  rawName: "v-model",
                                                  value: s.row.group,
                                                  expression: "scope.row.group",
                                                },
                                              ],
                                              staticStyle: {
                                                width: "100%",
                                                padding: "4px",
                                                border: "1px solid #dcdfe6",
                                                "border-radius": "4px",
                                                "font-size": "12px",
                                                "text-align": "center",
                                              },
                                              on: {
                                                change: [
                                                  function (e) {
                                                    var i =
                                                      Array.prototype.filter
                                                        .call(
                                                          e.target.options,
                                                          function (t) {
                                                            return t.selected;
                                                          },
                                                        )
                                                        .map(function (t) {
                                                          var e =
                                                            "_value" in t
                                                              ? t._value
                                                              : t.value;
                                                          return e;
                                                        });
                                                    t.$set(
                                                      s.row,
                                                      "group",
                                                      e.target.multiple
                                                        ? i
                                                        : i[0],
                                                    );
                                                  },
                                                  function (e) {
                                                    return t.updatePoolItemGroup(
                                                      s.row.id,
                                                      s.row.group,
                                                    );
                                                  },
                                                ],
                                              },
                                            },
                                            [
                                              e(
                                                "option",
                                                {
                                                  attrs: {
                                                    value: "0",
                                                  },
                                                },
                                                [t._v("默认分组")],
                                              ),
                                              t._l(t.poolGroups, function (s) {
                                                return e(
                                                  "option",
                                                  {
                                                    key: s.id,
                                                    domProps: {
                                                      value: s.id,
                                                    },
                                                  },
                                                  [
                                                    t._v(
                                                      " " +
                                                        t._s(s.group_name) +
                                                        " ",
                                                    ),
                                                  ],
                                                );
                                              }),
                                            ],
                                            2,
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  3716022674,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "shopName",
                                  label: "店铺名称",
                                  width: "150",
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
                                              staticClass: "shop-name-cell",
                                            },
                                            [
                                              e(
                                                "span",
                                                {
                                                  staticClass: "shop-name",
                                                },
                                                [t._v(t._s(s.row.shopName))],
                                              ),
                                              s.row.plat
                                                ? e(
                                                    "el-tag",
                                                    {
                                                      attrs: {
                                                        size: "mini",
                                                        type: t.getTagType(
                                                          s.row.plat,
                                                        ),
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        " " +
                                                          t._s(
                                                            t.getPlatName(
                                                              s.row.plat,
                                                            ),
                                                          ) +
                                                          " ",
                                                      ),
                                                    ],
                                                  )
                                                : t._e(),
                                            ],
                                            1,
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2727093057,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "notes",
                                  label: "备注",
                                  width: "120",
                                  align: "center",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          t.editingPoolNoteId !== s.row.id
                                            ? e(
                                                "div",
                                                {
                                                  staticClass: "note-display",
                                                },
                                                [
                                                  s.row.notes
                                                    ? e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "note-text",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(s.row.notes),
                                                          ),
                                                        ],
                                                      )
                                                    : e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "no-note",
                                                        },
                                                        [t._v("暂无备注")],
                                                      ),
                                                  e("i", {
                                                    staticClass:
                                                      "el-icon-edit note-edit-btn",
                                                    attrs: {
                                                      title: "编辑备注",
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.startEditPoolNote(
                                                          s.row,
                                                        );
                                                      },
                                                    },
                                                  }),
                                                ],
                                              )
                                            : e("el-input", {
                                                ref: "poolNoteInput",
                                                attrs: {
                                                  size: "mini",
                                                  type: "textarea",
                                                  rows: 2,
                                                  placeholder: "输入备注",
                                                },
                                                on: {
                                                  blur: function (e) {
                                                    return t.submitPoolNote(
                                                      s.row.id,
                                                    );
                                                  },
                                                },
                                                nativeOn: {
                                                  keyup: function (e) {
                                                    if (
                                                      !e.type.indexOf("key") &&
                                                      t._k(
                                                        e.keyCode,
                                                        "enter",
                                                        13,
                                                        e.key,
                                                        "Enter",
                                                      )
                                                    ) {
                                                      return null;
                                                    } else {
                                                      return t.submitPoolNote(
                                                        s.row.id,
                                                      );
                                                    }
                                                  },
                                                },
                                                model: {
                                                  value: t.editingPoolNoteValue,
                                                  callback: function (e) {
                                                    t.editingPoolNoteValue = e;
                                                  },
                                                  expression:
                                                    "editingPoolNoteValue",
                                                },
                                              }),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  1353807453,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "操作",
                                  width: "120",
                                  fixed: "right",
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
                                              staticClass: "action-buttons",
                                            },
                                            [
                                              e(
                                                "el-button",
                                                {
                                                  staticClass: "data-btn",
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                  },
                                                },
                                                [t._v("数据")],
                                              ),
                                              e(
                                                "el-button",
                                                {
                                                  staticClass: "delete-btn",
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.deletePoolItem(
                                                        s.row.id,
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v("删除")],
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
                                  829273240,
                                ),
                              }),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                    ],
                  )
                : t._e(),
              t.activeTab === "library"
                ? e(
                    "div",
                    {
                      staticClass: "tab-content",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "content-header",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "stats-info",
                            },
                            [
                              e("i", {
                                staticClass: "el-icon-info",
                              }),
                              e("span", [
                                t._v(
                                  "我的商品库容量：" +
                                    t._s(t.libraryStats.current) +
                                    "/" +
                                    t._s(t.libraryStats.total),
                                ),
                              ]),
                              e(
                                "a",
                                {
                                  staticClass: "expand-link",
                                  attrs: {
                                    href: "#",
                                  },
                                },
                                [t._v("扩容")],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "filter-actions",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "filter-group",
                                },
                                [
                                  e("span", [t._v("分组：")]),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "primary",
                                      },
                                      on: {
                                        click: function (e) {
                                          t.selectedLibraryGroupId = null;
                                          t.loadLibraryData();
                                        },
                                      },
                                    },
                                    [t._v("全部")],
                                  ),
                                  t._l(t.libraryGroups, function (s) {
                                    return e(
                                      "div",
                                      {
                                        key: s.id,
                                        staticClass: "group-button-wrapper",
                                        on: {
                                          mouseenter: function (e) {
                                            t.hoveredLibraryGroupId = s.id;
                                          },
                                          mouseleave: function (e) {
                                            t.hoveredLibraryGroupId = null;
                                          },
                                        },
                                      },
                                      [
                                        e(
                                          "el-button",
                                          {
                                            attrs: {
                                              size: "mini",
                                              type:
                                                t.selectedLibraryGroupId ===
                                                s.id
                                                  ? "primary"
                                                  : "default",
                                            },
                                            on: {
                                              click: function (e) {
                                                t.selectedLibraryGroupId = s.id;
                                                t.loadLibraryData();
                                              },
                                            },
                                          },
                                          [
                                            t._v(
                                              " " + t._s(s.group_name) + " ",
                                            ),
                                          ],
                                        ),
                                        t.hoveredLibraryGroupId === s.id
                                          ? e("i", {
                                              staticClass:
                                                "el-icon-close group-delete-btn",
                                              attrs: {
                                                title: "删除分组",
                                              },
                                              on: {
                                                click: function (e) {
                                                  e.stopPropagation();
                                                  return t.deleteLibraryGroup(
                                                    s.id,
                                                    s.group_name,
                                                  );
                                                },
                                              },
                                            })
                                          : t._e(),
                                      ],
                                      1,
                                    );
                                  }),
                                  t.showAddLibraryGroupInput
                                    ? t._e()
                                    : e(
                                        "el-button",
                                        {
                                          attrs: {
                                            size: "mini",
                                            plain: "",
                                          },
                                          on: {
                                            click: t.onAddLibraryGroupClick,
                                          },
                                        },
                                        [t._v("+新增分组")],
                                      ),
                                  t.showAddLibraryGroupInput
                                    ? e("el-input", {
                                        ref: "libraryGroupInput",
                                        staticStyle: {
                                          width: "120px",
                                        },
                                        attrs: {
                                          size: "mini",
                                          placeholder: "输入分组名",
                                        },
                                        on: {
                                          blur: t.submitLibraryGroup,
                                        },
                                        nativeOn: {
                                          keyup: function (e) {
                                            if (
                                              !e.type.indexOf("key") &&
                                              t._k(
                                                e.keyCode,
                                                "enter",
                                                13,
                                                e.key,
                                                "Enter",
                                              )
                                            ) {
                                              return null;
                                            } else {
                                              return t.submitLibraryGroup.apply(
                                                null,
                                                arguments,
                                              );
                                            }
                                          },
                                        },
                                        model: {
                                          value: t.newLibraryGroupName,
                                          callback: function (e) {
                                            t.newLibraryGroupName = e;
                                          },
                                          expression: "newLibraryGroupName",
                                        },
                                      })
                                    : t._e(),
                                ],
                                2,
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "action-buttons",
                                },
                                [
                                  e("el-input", {
                                    staticStyle: {
                                      width: "200px",
                                    },
                                    attrs: {
                                      placeholder: "全局搜索",
                                      size: "mini",
                                    },
                                  }),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "danger",
                                        disabled:
                                          t.selectedLibraryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchDeleteItems("library");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 批量删除(" +
                                          t._s(t.selectedLibraryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "primary",
                                        disabled:
                                          t.selectedLibraryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.exportMainImages("library");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 导出主图(" +
                                          t._s(t.selectedLibraryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "success",
                                        disabled:
                                          t.selectedLibraryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchAddToPool("library");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 加入选品池(" +
                                          t._s(t.selectedLibraryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                      },
                                    },
                                    [t._v("设置")],
                                  ),
                                ],
                                1,
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "table-container",
                        },
                        [
                          e(
                            "el-table",
                            {
                              staticStyle: {
                                width: "100%",
                              },
                              attrs: {
                                data: t.libraryData,
                                size: "mini",
                                border: "",
                              },
                              on: {
                                "selection-change":
                                  t.handleLibrarySelectionChange,
                              },
                            },
                            [
                              e("el-table-column", {
                                attrs: {
                                  type: "selection",
                                  width: "35",
                                },
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "addTime",
                                  label: "加入时间",
                                  width: "90",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (e) {
                                        return [
                                          t._v(
                                            " " +
                                              t._s(
                                                t.formatDateTime(e.row.addTime),
                                              ) +
                                              " ",
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2340280522,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "productName",
                                  label: "商品名称",
                                  width: "200",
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
                                              staticClass: "product-name-cell",
                                            },
                                            [
                                              e("img", {
                                                staticClass: "product-thumb",
                                                attrs: {
                                                  src: s.row.image,
                                                  alt: s.row.productName,
                                                },
                                              }),
                                              e(
                                                "span",
                                                {
                                                  staticClass: "product-title",
                                                },
                                                [t._v(t._s(s.row.productName))],
                                              ),
                                            ],
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2263334514,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "productLink",
                                  label: "商品链接",
                                  width: "120",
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
                                              attrs: {
                                                title: s.row.productLink,
                                              },
                                            },
                                            [
                                              e(
                                                "a",
                                                {
                                                  staticClass: "product-link",
                                                  attrs: {
                                                    href: s.row.productLink,
                                                    target: "_blank",
                                                  },
                                                },
                                                [t._v(t._s(s.row.productLink))],
                                              ),
                                            ],
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2594693130,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "features",
                                  label: "特征标签",
                                  width: "120",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          t.editingFeatureId !== s.row.id
                                            ? e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "feature-display",
                                                },
                                                [
                                                  s.row.features
                                                    ? e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "feature-tag",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(
                                                              s.row.features,
                                                            ),
                                                          ),
                                                        ],
                                                      )
                                                    : e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "no-feature",
                                                        },
                                                        [t._v("暂无标签")],
                                                      ),
                                                  e("i", {
                                                    staticClass:
                                                      "el-icon-edit feature-edit-btn",
                                                    attrs: {
                                                      title: "编辑特征标签",
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.startEditFeature(
                                                          s.row,
                                                        );
                                                      },
                                                    },
                                                  }),
                                                ],
                                              )
                                            : e("el-input", {
                                                ref: "featureInput",
                                                attrs: {
                                                  type: "textarea",
                                                  rows: 2,
                                                  size: "mini",
                                                  placeholder: "输入特征标签",
                                                },
                                                on: {
                                                  blur: function (e) {
                                                    return t.submitFeature(
                                                      s.row.id,
                                                    );
                                                  },
                                                },
                                                nativeOn: {
                                                  keyup: function (e) {
                                                    if (
                                                      !e.type.indexOf("key") &&
                                                      t._k(
                                                        e.keyCode,
                                                        "enter",
                                                        13,
                                                        e.key,
                                                        "Enter",
                                                      )
                                                    ) {
                                                      return null;
                                                    } else {
                                                      return t.submitFeature(
                                                        s.row.id,
                                                      );
                                                    }
                                                  },
                                                },
                                                model: {
                                                  value: t.editingFeatureValue,
                                                  callback: function (e) {
                                                    t.editingFeatureValue = e;
                                                  },
                                                  expression:
                                                    "editingFeatureValue",
                                                },
                                              }),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  3203869956,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "group",
                                  label: "分组",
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
                                            "select",
                                            {
                                              directives: [
                                                {
                                                  name: "model",
                                                  rawName: "v-model",
                                                  value: s.row.group,
                                                  expression: "scope.row.group",
                                                },
                                              ],
                                              staticStyle: {
                                                width: "100%",
                                                padding: "4px",
                                                border: "1px solid #dcdfe6",
                                                "border-radius": "4px",
                                                "font-size": "12px",
                                                "text-align": "center",
                                              },
                                              on: {
                                                change: [
                                                  function (e) {
                                                    var i =
                                                      Array.prototype.filter
                                                        .call(
                                                          e.target.options,
                                                          function (t) {
                                                            return t.selected;
                                                          },
                                                        )
                                                        .map(function (t) {
                                                          var e =
                                                            "_value" in t
                                                              ? t._value
                                                              : t.value;
                                                          return e;
                                                        });
                                                    t.$set(
                                                      s.row,
                                                      "group",
                                                      e.target.multiple
                                                        ? i
                                                        : i[0],
                                                    );
                                                  },
                                                  function (e) {
                                                    return t.updateItemGroup(
                                                      s.row.id,
                                                      s.row.group,
                                                    );
                                                  },
                                                ],
                                              },
                                            },
                                            [
                                              e(
                                                "option",
                                                {
                                                  attrs: {
                                                    value: "0",
                                                  },
                                                },
                                                [t._v("默认分组")],
                                              ),
                                              t._l(
                                                t.libraryGroups,
                                                function (s) {
                                                  return e(
                                                    "option",
                                                    {
                                                      key: s.id,
                                                      domProps: {
                                                        value: s.id,
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        " " +
                                                          t._s(s.group_name) +
                                                          " ",
                                                      ),
                                                    ],
                                                  );
                                                },
                                              ),
                                            ],
                                            2,
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2527579021,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "shopName",
                                  label: "店铺名称",
                                  width: "150",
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
                                              staticClass: "shop-name-cell",
                                            },
                                            [
                                              e(
                                                "span",
                                                {
                                                  staticClass: "shop-name",
                                                },
                                                [t._v(t._s(s.row.shopName))],
                                              ),
                                              s.row.plat
                                                ? e(
                                                    "el-tag",
                                                    {
                                                      attrs: {
                                                        size: "mini",
                                                        type: t.getTagType(
                                                          s.row.plat,
                                                        ),
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        " " +
                                                          t._s(
                                                            t.getPlatName(
                                                              s.row.plat,
                                                            ),
                                                          ) +
                                                          " ",
                                                      ),
                                                    ],
                                                  )
                                                : t._e(),
                                            ],
                                            1,
                                          ),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  2727093057,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  prop: "notes",
                                  label: "备注",
                                  width: "120",
                                  align: "center",
                                },
                                scopedSlots: t._u(
                                  [
                                    {
                                      key: "default",
                                      fn: function (s) {
                                        return [
                                          t.editingNoteId !== s.row.id
                                            ? e(
                                                "div",
                                                {
                                                  staticClass: "note-display",
                                                },
                                                [
                                                  s.row.notes
                                                    ? e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "note-text",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(s.row.notes),
                                                          ),
                                                        ],
                                                      )
                                                    : e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "no-note",
                                                        },
                                                        [t._v("暂无备注")],
                                                      ),
                                                  e("i", {
                                                    staticClass:
                                                      "el-icon-edit note-edit-btn",
                                                    attrs: {
                                                      title: "编辑备注",
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.startEditNote(
                                                          s.row,
                                                        );
                                                      },
                                                    },
                                                  }),
                                                ],
                                              )
                                            : e("el-input", {
                                                ref: "noteInput",
                                                attrs: {
                                                  size: "mini",
                                                  type: "textarea",
                                                  rows: 2,
                                                  placeholder: "输入备注",
                                                },
                                                on: {
                                                  blur: function (e) {
                                                    return t.submitNote(
                                                      s.row.id,
                                                    );
                                                  },
                                                },
                                                nativeOn: {
                                                  keyup: function (e) {
                                                    if (
                                                      !e.type.indexOf("key") &&
                                                      t._k(
                                                        e.keyCode,
                                                        "enter",
                                                        13,
                                                        e.key,
                                                        "Enter",
                                                      )
                                                    ) {
                                                      return null;
                                                    } else {
                                                      return t.submitNote(
                                                        s.row.id,
                                                      );
                                                    }
                                                  },
                                                },
                                                model: {
                                                  value: t.editingNoteValue,
                                                  callback: function (e) {
                                                    t.editingNoteValue = e;
                                                  },
                                                  expression:
                                                    "editingNoteValue",
                                                },
                                              }),
                                        ];
                                      },
                                    },
                                  ],
                                  null,
                                  false,
                                  406639069,
                                ),
                              }),
                              e("el-table-column", {
                                attrs: {
                                  label: "操作",
                                  width: "150",
                                  fixed: "right",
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
                                              staticClass: "action-buttons",
                                            },
                                            [
                                              e(
                                                "el-button",
                                                {
                                                  staticClass: "data-btn",
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                  },
                                                },
                                                [t._v("数据")],
                                              ),
                                              s.row.pool !== true
                                                ? e(
                                                    "el-button",
                                                    {
                                                      staticClass: "pool-btn",
                                                      attrs: {
                                                        type: "text",
                                                        size: "mini",
                                                      },
                                                      on: {
                                                        click: function (e) {
                                                          return t.addToPool(
                                                            s.row,
                                                          );
                                                        },
                                                      },
                                                    },
                                                    [t._v(" 加入池 ")],
                                                  )
                                                : s.row.pool === true
                                                  ? e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "pool-entered-text",
                                                      },
                                                      [t._v("已入池")],
                                                    )
                                                  : t._e(),
                                              e(
                                                "el-button",
                                                {
                                                  staticClass: "delete-btn",
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.deleteLibraryItem(
                                                        s.row.id,
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v("删除")],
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
                                  645884425,
                                ),
                              }),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                    ],
                  )
                : t._e(),
              t.activeTab === "shops"
                ? e(
                    "div",
                    {
                      staticClass: "tab-content",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "content-header",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "stats-info",
                            },
                            [
                              e("i", {
                                staticClass: "el-icon-info",
                              }),
                              e("span", [
                                t._v(
                                  "关注店铺容量：" +
                                    t._s(t.shopsStats.current) +
                                    "/" +
                                    t._s(t.shopsStats.total),
                                ),
                              ]),
                              e(
                                "a",
                                {
                                  staticClass: "expand-link",
                                  attrs: {
                                    href: "#",
                                  },
                                },
                                [t._v("扩容")],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "filter-actions",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "filter-group",
                                },
                                [
                                  e("span", [t._v("分组：")]),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "primary",
                                      },
                                      on: {
                                        click: function (e) {
                                          t.selectedShopGroupId = null;
                                          t.loadShopData();
                                        },
                                      },
                                    },
                                    [t._v("全部")],
                                  ),
                                  t._l(t.shopGroups, function (s) {
                                    return e(
                                      "div",
                                      {
                                        key: s.id,
                                        staticClass: "group-button-wrapper",
                                        on: {
                                          mouseenter: function (e) {
                                            t.hoveredShopGroupId = s.id;
                                          },
                                          mouseleave: function (e) {
                                            t.hoveredShopGroupId = null;
                                          },
                                        },
                                      },
                                      [
                                        e(
                                          "el-button",
                                          {
                                            attrs: {
                                              size: "mini",
                                              type:
                                                t.selectedShopGroupId === s.id
                                                  ? "primary"
                                                  : "default",
                                            },
                                            on: {
                                              click: function (e) {
                                                t.selectedShopGroupId = s.id;
                                                t.loadShopData();
                                              },
                                            },
                                          },
                                          [
                                            t._v(
                                              " " + t._s(s.group_name) + " ",
                                            ),
                                          ],
                                        ),
                                        t.hoveredShopGroupId === s.id
                                          ? e("i", {
                                              staticClass:
                                                "el-icon-close group-delete-btn",
                                              attrs: {
                                                title: "删除分组",
                                              },
                                              on: {
                                                click: function (e) {
                                                  e.stopPropagation();
                                                  return t.deleteShopGroup(
                                                    s.id,
                                                    s.group_name,
                                                  );
                                                },
                                              },
                                            })
                                          : t._e(),
                                      ],
                                      1,
                                    );
                                  }),
                                  t.showAddShopGroupInput
                                    ? t._e()
                                    : e(
                                        "el-button",
                                        {
                                          attrs: {
                                            size: "mini",
                                            plain: "",
                                          },
                                          on: {
                                            click: t.onAddShopGroupClick,
                                          },
                                        },
                                        [t._v("+新增分组")],
                                      ),
                                  t.showAddShopGroupInput
                                    ? e("el-input", {
                                        ref: "shopGroupInput",
                                        staticStyle: {
                                          width: "120px",
                                        },
                                        attrs: {
                                          size: "mini",
                                          placeholder: "输入分组名",
                                        },
                                        on: {
                                          blur: t.submitShopGroup,
                                        },
                                        nativeOn: {
                                          keyup: function (e) {
                                            if (
                                              !e.type.indexOf("key") &&
                                              t._k(
                                                e.keyCode,
                                                "enter",
                                                13,
                                                e.key,
                                                "Enter",
                                              )
                                            ) {
                                              return null;
                                            } else {
                                              return t.submitShopGroup.apply(
                                                null,
                                                arguments,
                                              );
                                            }
                                          },
                                        },
                                        model: {
                                          value: t.newShopGroupName,
                                          callback: function (e) {
                                            t.newShopGroupName = e;
                                          },
                                          expression: "newShopGroupName",
                                        },
                                      })
                                    : t._e(),
                                ],
                                2,
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "action-buttons",
                                },
                                [
                                  e("el-input", {
                                    staticStyle: {
                                      width: "200px",
                                    },
                                    attrs: {
                                      placeholder: "全局搜索",
                                      size: "mini",
                                    },
                                  }),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "danger",
                                        disabled:
                                          t.selectedShopItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchDeleteItems("shops");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 批量删除(" +
                                          t._s(t.selectedShopItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                      },
                                    },
                                    [t._v("设置")],
                                  ),
                                ],
                                1,
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "table-container",
                        },
                        [
                          Array.isArray(t.shopsData)
                            ? e(
                                "el-table",
                                {
                                  staticStyle: {
                                    width: "100%",
                                  },
                                  attrs: {
                                    data: t.shopsData,
                                    size: "mini",
                                    border: "",
                                    "row-key": "id",
                                  },
                                  on: {
                                    "selection-change":
                                      t.handleShopSelectionChange,
                                  },
                                },
                                [
                                  e("el-table-column", {
                                    attrs: {
                                      type: "selection",
                                      width: "55",
                                    },
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "shop_name",
                                      label: "店铺名称",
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
                                                  staticClass: "shop-name-cell",
                                                },
                                                [
                                                  e(
                                                    "span",
                                                    {
                                                      staticClass: "shop-name",
                                                    },
                                                    [
                                                      t._v(
                                                        t._s(s.row.shop_name),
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
                                      3108565565,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "shop_url",
                                      label: "店铺链接",
                                      width: "120",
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
                                                  s.row.shop_url
                                                    ? e(
                                                        "a",
                                                        {
                                                          staticClass:
                                                            "product-link",
                                                          attrs: {
                                                            href: s.row
                                                              .shop_url,
                                                            target: "_blank",
                                                          },
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(
                                                              s.row.shop_url,
                                                            ),
                                                          ),
                                                        ],
                                                      )
                                                    : e("span", [
                                                        t._v("链接未获取"),
                                                      ]),
                                                ],
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      1697526396,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "plat",
                                      label: "平台",
                                      width: "80",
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
                                                    size: "mini",
                                                    type: t.getPlatformTagType(
                                                      s.row.plat,
                                                    ),
                                                  },
                                                },
                                                [
                                                  t._v(
                                                    " " +
                                                      t._s(
                                                        t.getPlatformNameByCode(
                                                          s.row.plat,
                                                        ),
                                                      ) +
                                                      " ",
                                                  ),
                                                ],
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      3304144995,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      label: "分组",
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
                                                "el-select",
                                                {
                                                  staticStyle: {
                                                    width: "100%",
                                                  },
                                                  attrs: {
                                                    size: "mini",
                                                    placeholder: "选择分组",
                                                  },
                                                  on: {
                                                    change: function (e) {
                                                      return t.updateShopGroup(
                                                        s.row.id,
                                                        s.row.group_id,
                                                      );
                                                    },
                                                  },
                                                  model: {
                                                    value: s.row.group_id,
                                                    callback: function (e) {
                                                      t.$set(
                                                        s.row,
                                                        "group_id",
                                                        e,
                                                      );
                                                    },
                                                    expression:
                                                      "scope.row.group_id",
                                                  },
                                                },
                                                [
                                                  e("el-option", {
                                                    attrs: {
                                                      label: "默认分组",
                                                      value: 0,
                                                    },
                                                  }),
                                                  t._l(
                                                    t.shopGroups,
                                                    function (t) {
                                                      return e("el-option", {
                                                        key: t.id,
                                                        attrs: {
                                                          label: t.group_name,
                                                          value: t.id,
                                                        },
                                                      });
                                                    },
                                                  ),
                                                ],
                                                2,
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      4004486045,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "create_time",
                                      label: "关注时间",
                                      width: "160",
                                      align: "center",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(
                                                    t.formatDateTime(
                                                      e.row.create_time,
                                                    ),
                                                  ) +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      3418142224,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      label: "备注",
                                      align: "center",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (s) {
                                            return [
                                              t.editingShopRemarkId === s.row.id
                                                ? e(
                                                    "div",
                                                    {
                                                      staticClass: "edit-input",
                                                    },
                                                    [
                                                      e("el-input", {
                                                        ref: "shopRemarkInput",
                                                        attrs: {
                                                          size: "mini",
                                                          placeholder:
                                                            "输入备注",
                                                        },
                                                        on: {
                                                          blur: function (e) {
                                                            return t.submitShopRemark(
                                                              s.row.id,
                                                            );
                                                          },
                                                        },
                                                        nativeOn: {
                                                          keyup: function (e) {
                                                            if (
                                                              !e.type.indexOf(
                                                                "key",
                                                              ) &&
                                                              t._k(
                                                                e.keyCode,
                                                                "enter",
                                                                13,
                                                                e.key,
                                                                "Enter",
                                                              )
                                                            ) {
                                                              return null;
                                                            } else {
                                                              return t.submitShopRemark(
                                                                s.row.id,
                                                              );
                                                            }
                                                          },
                                                        },
                                                        model: {
                                                          value:
                                                            t.editingShopRemarkValue,
                                                          callback: function (
                                                            e,
                                                          ) {
                                                            t.editingShopRemarkValue =
                                                              e;
                                                          },
                                                          expression:
                                                            "editingShopRemarkValue",
                                                        },
                                                      }),
                                                    ],
                                                    1,
                                                  )
                                                : e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "remark-cell",
                                                      on: {
                                                        click: function (e) {
                                                          return t.startEditShopRemark(
                                                            s.row,
                                                          );
                                                        },
                                                      },
                                                    },
                                                    [
                                                      s.row.remark
                                                        ? e("span", [
                                                            t._v(
                                                              t._s(
                                                                s.row.remark,
                                                              ),
                                                            ),
                                                          ])
                                                        : e(
                                                            "span",
                                                            {
                                                              staticClass:
                                                                "placeholder-text",
                                                            },
                                                            [
                                                              t._v(
                                                                "点击添加备注",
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
                                      2826407778,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      label: "操作",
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
                                                  staticClass: "delete-btn",
                                                  attrs: {
                                                    type: "text",
                                                    size: "mini",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.deleteShopItem(
                                                        s.row.id,
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v("删除")],
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      2679773986,
                                    ),
                                  }),
                                ],
                                1,
                              )
                            : t._e(),
                        ],
                        1,
                      ),
                    ],
                  )
                : t._e(),
              t.activeTab === "history"
                ? e(
                    "div",
                    {
                      staticClass: "tab-content",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "content-header",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "browse-switch-section",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "switch-control",
                                },
                                [
                                  e("span", [t._v("保存浏览记录")]),
                                  e("el-switch", {
                                    on: {
                                      change: t.handleBrowseSwitchChange,
                                    },
                                    model: {
                                      value: t.browseHistorySwitchEnabled,
                                      callback: function (e) {
                                        t.browseHistorySwitchEnabled = e;
                                      },
                                      expression: "browseHistorySwitchEnabled",
                                    },
                                  }),
                                ],
                                1,
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "switch-notice",
                                },
                                [
                                  t.browseHistorySwitchEnabled
                                    ? e(
                                        "div",
                                        {
                                          staticClass: "notice-enabled",
                                        },
                                        [
                                          e("i", {
                                            staticClass:
                                              "el-icon-warning-outline",
                                            staticStyle: {
                                              color: "#E6A23C",
                                            },
                                          }),
                                          e("span", [
                                            t._v(
                                              '温馨提示："浏览历史"功能已被您手动开启。当您停留商品详情页面超过3秒就会自动保留，同一个商品同一天只保留一次。请您在使用时务必遵守各平台数据使用公约和相关法规，切勿用于商用，如因不当使用导致的风险需自行承担！',
                                            ),
                                          ]),
                                        ],
                                      )
                                    : e(
                                        "div",
                                        {
                                          staticClass: "notice-disabled",
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-info",
                                            staticStyle: {
                                              color: "#409EFF",
                                            },
                                          }),
                                          e("span", [
                                            t._v(
                                              '【功能说明】如您需要"浏览历史"的功能来帮助您记录浏览过的商品信息，请您知晓、同意并手动开启此功能。同时，请您务必遵守各平台数据使用公约！',
                                            ),
                                          ]),
                                        ],
                                      ),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "filter-actions",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "view-mode",
                                },
                                [
                                  e("span", [t._v("展示方式")]),
                                  e("el-switch", {
                                    attrs: {
                                      "active-text": "卡片",
                                      "inactive-text": "表格",
                                    },
                                    model: {
                                      value: t.isCardMode,
                                      callback: function (e) {
                                        t.isCardMode = e;
                                      },
                                      expression: "isCardMode",
                                    },
                                  }),
                                ],
                                1,
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "date-filter",
                                },
                                [
                                  e("span", [t._v("时间筛选")]),
                                  e("el-date-picker", {
                                    attrs: {
                                      type: "daterange",
                                      "range-separator": "至",
                                      "start-placeholder": "开始日期",
                                      "end-placeholder": "结束日期",
                                      "value-format": "yyyy-MM-dd",
                                      size: "mini",
                                    },
                                    on: {
                                      change: t.handleDateRangeChange,
                                    },
                                    model: {
                                      value: t.dateRange,
                                      callback: function (e) {
                                        t.dateRange = e;
                                      },
                                      expression: "dateRange",
                                    },
                                  }),
                                ],
                                1,
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "action-buttons",
                                },
                                [
                                  e("el-input", {
                                    staticStyle: {
                                      width: "200px",
                                    },
                                    attrs: {
                                      placeholder: "全局搜索",
                                      size: "mini",
                                    },
                                  }),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "danger",
                                        disabled:
                                          t.selectedHistoryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchDeleteItems("history");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 批量删除(" +
                                          t._s(t.selectedHistoryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "primary",
                                        disabled:
                                          t.selectedHistoryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchAddToLibrary("history");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 加入商品库(" +
                                          t._s(t.selectedHistoryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "success",
                                        disabled:
                                          t.selectedHistoryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.batchAddToPool("history");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 加入选品池(" +
                                          t._s(t.selectedHistoryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                  e(
                                    "el-button",
                                    {
                                      attrs: {
                                        size: "mini",
                                        type: "info",
                                        disabled:
                                          t.selectedHistoryItems.length === 0,
                                      },
                                      on: {
                                        click: function (e) {
                                          return t.exportMainImages("history");
                                        },
                                      },
                                    },
                                    [
                                      t._v(
                                        " 导出主图(" +
                                          t._s(t.selectedHistoryItems.length) +
                                          ") ",
                                      ),
                                    ],
                                  ),
                                ],
                                1,
                              ),
                            ],
                          ),
                        ],
                      ),
                      t.isCardMode
                        ? e(
                            "div",
                            {
                              staticClass: "card-container",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "product-cards",
                                },
                                t._l(t.historyData, function (s) {
                                  return e(
                                    "div",
                                    {
                                      key: s.id,
                                      staticClass: "product-card",
                                    },
                                    [
                                      e(
                                        "div",
                                        {
                                          staticClass: "card-image",
                                        },
                                        [
                                          e("img", {
                                            attrs: {
                                              src: s.image,
                                              alt: s.productName,
                                            },
                                          }),
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-badges",
                                            },
                                            [
                                              e(
                                                "el-tag",
                                                {
                                                  staticClass: "platform-tag",
                                                  attrs: {
                                                    type: t.getTagType(s.plat),
                                                    size: "mini",
                                                  },
                                                },
                                                [
                                                  t._v(
                                                    t._s(
                                                      t.getPlatformNameByCode(
                                                        s.plat,
                                                      ),
                                                    ),
                                                  ),
                                                ],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "card-content",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-title",
                                              attrs: {
                                                title: s.productName,
                                              },
                                            },
                                            [t._v(t._s(s.productName))],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-price",
                                            },
                                            [t._v("¥" + t._s(s.price || "-"))],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-sales",
                                            },
                                            [
                                              t._v(
                                                "销量：" + t._s(s.sales || "-"),
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-id",
                                            },
                                            [t._v("ID：" + t._s(s.productId))],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-shop",
                                            },
                                            [
                                              t._v(
                                                "店铺：" +
                                                  t._s(s.shopName || "-"),
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "card-actions",
                                            },
                                            [
                                              s.library !== true
                                                ? e(
                                                    "el-button",
                                                    {
                                                      attrs: {
                                                        type: "primary",
                                                        size: "mini",
                                                        plain: "",
                                                      },
                                                      on: {
                                                        click: function (e) {
                                                          return t.addToLibrary(
                                                            s,
                                                          );
                                                        },
                                                      },
                                                    },
                                                    [t._v(" 加入库 ")],
                                                  )
                                                : e(
                                                    "span",
                                                    {
                                                      staticClass:
                                                        "entered-text",
                                                    },
                                                    [t._v("已入库")],
                                                  ),
                                              s.pool !== true
                                                ? e(
                                                    "el-button",
                                                    {
                                                      attrs: {
                                                        type: "success",
                                                        size: "mini",
                                                        plain: "",
                                                      },
                                                      on: {
                                                        click: function (e) {
                                                          return t.addToPool(s);
                                                        },
                                                      },
                                                    },
                                                    [t._v(" 加入池 ")],
                                                  )
                                                : e(
                                                    "span",
                                                    {
                                                      staticClass:
                                                        "entered-text",
                                                    },
                                                    [t._v("已入池")],
                                                  ),
                                              e(
                                                "el-button",
                                                {
                                                  attrs: {
                                                    type: "danger",
                                                    size: "mini",
                                                    plain: "",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.deleteHistoryItem(
                                                        s.id,
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v(" 删除 ")],
                                              ),
                                            ],
                                            1,
                                          ),
                                        ],
                                      ),
                                    ],
                                  );
                                }),
                                0,
                              ),
                            ],
                          )
                        : e(
                            "div",
                            {
                              staticClass: "table-container",
                            },
                            [
                              e(
                                "el-table",
                                {
                                  staticStyle: {
                                    width: "100%",
                                  },
                                  attrs: {
                                    data: t.historyData,
                                    size: "mini",
                                    border: "",
                                  },
                                  on: {
                                    "selection-change":
                                      t.handleHistorySelectionChange,
                                  },
                                },
                                [
                                  e("el-table-column", {
                                    attrs: {
                                      type: "selection",
                                      width: "55",
                                    },
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "browseTime",
                                      label: "浏览时间",
                                      width: "140",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(
                                                    t.formatDateTime(
                                                      e.row.browseTime,
                                                    ),
                                                  ) +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      406052341,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "productName",
                                      label: "商品名称",
                                      width: "350",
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
                                                  staticClass:
                                                    "product-name-cell",
                                                },
                                                [
                                                  e("img", {
                                                    staticClass:
                                                      "product-thumb",
                                                    attrs: {
                                                      src: s.row.itemImage,
                                                      alt: s.row.productName,
                                                    },
                                                  }),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "product-info",
                                                    },
                                                    [
                                                      e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "product-title",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(
                                                              s.row.productName,
                                                            ),
                                                          ),
                                                        ],
                                                      ),
                                                      e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "product-id",
                                                        },
                                                        [
                                                          t._v(
                                                            "ID:" +
                                                              t._s(
                                                                s.row.itemId,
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
                                      ],
                                      null,
                                      false,
                                      1964399390,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "productLink",
                                      label: "商品链接",
                                      width: "120",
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
                                                    "a",
                                                    {
                                                      staticClass:
                                                        "product-link",
                                                      attrs: {
                                                        href: s.row.productLink,
                                                        target: "_blank",
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        t._s(s.row.productLink),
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
                                      1815300363,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "price",
                                      label: "价格",
                                      width: "120",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " ¥" +
                                                  t._s(e.row.price || "-") +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      3891340728,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "sales",
                                      label: "销量",
                                      width: "100",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(e.row.sales || "-") +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      1391015768,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "channel",
                                      label: "渠道",
                                      width: "80",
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
                                                    size: "mini",
                                                    type: t.getTagType(
                                                      s.row.channel,
                                                    ),
                                                  },
                                                },
                                                [
                                                  t._v(
                                                    t._s(
                                                      t.getPlatformNameByCode(
                                                        s.row.channel,
                                                      ),
                                                    ),
                                                  ),
                                                ],
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      2494228124,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "shopName",
                                      label: "店铺名称",
                                      width: "150",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(e.row.shopName || "-") +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      2380152659,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "collectCount",
                                      label: "商品收藏人数",
                                      width: "120",
                                      align: "center",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(
                                                    e.row.collectCount || "-",
                                                  ) +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      1568016269,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "category",
                                      label: "类目",
                                      width: "100",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(e.row.category || "-") +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      1272299232,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "reviewCount",
                                      label: "评论数",
                                      width: "80",
                                      align: "center",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(
                                                    e.row.reviewCount || "-",
                                                  ) +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      3456849705,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      prop: "monthSales",
                                      label: "30天销量",
                                      width: "100",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(
                                                    e.row.monthSales || "-",
                                                  ) +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      2677307176,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      label: "好评率",
                                      width: "80",
                                      align: "center",
                                    },
                                    scopedSlots: t._u(
                                      [
                                        {
                                          key: "default",
                                          fn: function (e) {
                                            return [
                                              t._v(
                                                " " +
                                                  t._s(
                                                    t.calculateRating(
                                                      e.row.rating,
                                                    ),
                                                  ) +
                                                  " ",
                                              ),
                                            ];
                                          },
                                        },
                                      ],
                                      null,
                                      false,
                                      156629784,
                                    ),
                                  }),
                                  e("el-table-column", {
                                    attrs: {
                                      label: "操作",
                                      width: "180",
                                      fixed: "right",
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
                                                  staticClass: "action-buttons",
                                                },
                                                [
                                                  s.row.library !== true
                                                    ? e(
                                                        "el-button",
                                                        {
                                                          staticClass:
                                                            "library-btn",
                                                          attrs: {
                                                            type: "text",
                                                            size: "mini",
                                                          },
                                                          on: {
                                                            click: function (
                                                              e,
                                                            ) {
                                                              return t.addToLibrary(
                                                                s.row,
                                                              );
                                                            },
                                                          },
                                                        },
                                                        [t._v(" 加入库 ")],
                                                      )
                                                    : s.row.library === true
                                                      ? e(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "library-entered-text",
                                                          },
                                                          [t._v("已入库")],
                                                        )
                                                      : t._e(),
                                                  s.row.pool !== true
                                                    ? e(
                                                        "el-button",
                                                        {
                                                          staticClass:
                                                            "pool-btn",
                                                          attrs: {
                                                            type: "text",
                                                            size: "mini",
                                                          },
                                                          on: {
                                                            click: function (
                                                              e,
                                                            ) {
                                                              return t.addToPool(
                                                                s.row,
                                                              );
                                                            },
                                                          },
                                                        },
                                                        [t._v(" 加入池 ")],
                                                      )
                                                    : s.row.pool === true
                                                      ? e(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "pool-entered-text",
                                                          },
                                                          [t._v("已入池")],
                                                        )
                                                      : t._e(),
                                                  e(
                                                    "el-button",
                                                    {
                                                      staticClass: "delete-btn",
                                                      attrs: {
                                                        type: "text",
                                                        size: "mini",
                                                      },
                                                      on: {
                                                        click: function (e) {
                                                          return t.deleteHistoryItem(
                                                            s.row.id,
                                                          );
                                                        },
                                                      },
                                                    },
                                                    [t._v("删除")],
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
                                      437653286,
                                    ),
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                    ],
                  )
                : t._e(),
            ],
          ),
          e(
            "div",
            {
              staticClass: "drawer-footer",
            },
            [
              e("el-pagination", {
                attrs: {
                  background: "",
                  layout: "total, prev, pager, next",
                  total: t.currentTotal,
                  "page-size": 20,
                  "current-page": t.currentPage,
                },
                on: {
                  "current-change": t.handlePageChange,
                },
              }),
            ],
            1,
          ),
        ],
      ),
    ],
  );
}
var a = [];
require("./4114.js");
var o = require("./491.js");
var n = require("./898.js");
var r = {
  name: "ProductPool",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    defaultActiveTab: {
      type: String,
      default: "pool",
      validator: (t) => ["pool", "library", "shops", "history"].includes(t),
    },
    currentProduct: {
      type: Object,
      default: () => null,
    },
    pluginName: {
      type: String,
      default: () => null,
    },
  },
  data() {
    return {
      activeTab: "pool",
      isCardMode: false,
      currentPage: 1,
      currentTotal: 0,
      dateRange: [],
      startDate: "",
      endDate: "",
      browseDate: "2024-04-29",
      tabs: [
        {
          key: "pool",
          label: "选品池",
        },
        {
          key: "library",
          label: "商品库",
        },
        {
          key: "shops",
          label: "关注店铺",
        },
        {
          key: "history",
          label: "浏览历史",
        },
      ],
      poolStats: {
        current: 2,
        total: 100,
      },
      libraryStats: {
        current: 2,
        total: 200,
      },
      shopsStats: {
        current: 2,
        total: 100,
      },
      poolData: [],
      libraryData: [],
      shopsData: [],
      historyData: [
        {
          id: 1,
          productId: "623456789012",
          browseTime: "2024-04-29 11:39:12",
          productName: "2u3u4u机柜电机电源元器厂家直采量过千可PDU插座操...",
          productLink: "https://ite...",
          price: "¥ 10.00-450.00",
          sales: "已售+300+",
          channel: "淘宝",
          shopName: "机房专家",
          shopLevel: "皇冠",
          collectCount: "202",
          category: "工业设备",
          reviewCount: "63",
          monthSales: "300+",
          rating: "99%",
          image: "https://picsum.photos/300/300?random=4",
        },
        {
          id: 2,
          productId: "623456789013",
          browseTime: "2024-04-29 10:39:30",
          productName: "服务器机柜底座机柜房基础高度可定制uten前置板力井...",
          productLink: "https://ite...",
          price: "¥ 10.00-400.00",
          sales: "已售+1000+",
          channel: "淘宝",
          shopName: "机房专家",
          shopLevel: "皇冠",
          collectCount: "86",
          category: "工业设备",
          reviewCount: "47",
          monthSales: "1000+",
          rating: "98%",
          image: "https://picsum.photos/300/300?random=5",
        },
      ],
      poolGroups: [],
      selectedPoolGroupId: null,
      libraryGroups: [],
      selectedLibraryGroupId: null,
      shopGroups: [],
      selectedShopGroupId: null,
      showAddLibraryGroupInput: false,
      newLibraryGroupName: "",
      showAddPoolGroupInput: false,
      newPoolGroupName: "",
      showAddShopGroupInput: false,
      newShopGroupName: "",
      hoveredPoolGroupId: null,
      hoveredLibraryGroupId: null,
      hoveredShopGroupId: null,
      editingFeatureId: null,
      editingFeatureValue: "",
      editingNoteId: null,
      editingNoteValue: "",
      editingPoolFeatureId: null,
      editingPoolFeatureValue: "",
      editingPoolNoteId: null,
      editingPoolNoteValue: "",
      editingShopRemarkId: null,
      editingShopRemarkValue: "",
      selectedPoolItems: [],
      selectedLibraryItems: [],
      selectedShopItems: [],
      selectedHistoryItems: [],
      currentProductInLibrary: false,
      currentProductInPool: false,
      currentProductInShop: false,
      currentProductShopFollowed: false,
      currentShopFollowLoading: false,
      browseHistorySwitchEnabled: false,
    };
  },
  computed: {
    drawerStyle() {
      return {
        position: "fixed",
        top: "0px",
        right: "0px",
        width: "100vw",
        height: "100vh",
        zIndex: 2147483647,
        background: "rgba(0, 0, 0, 0.5)",
        transition: "all 0.3s ease",
      };
    },
    contentStyle() {
      return {
        position: "absolute",
        top: "0px",
        right: "0px",
        width: "85%",
        maxWidth: "1200px",
        height: "100vh",
        background: "white",
        zIndex: 2147483647,
        boxShadow: "-8px 0 24px rgba(0, 0, 0, 0.15)",
      };
    },
  },
  methods: {
    closeDrawer() {
      this.$emit("close");
    },
    formatDateTime(t) {
      if (!t) {
        return "";
      }
      const e = new Date(t);
      if (isNaN(e.getTime())) {
        return t;
      } else {
        return e.toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        });
      }
    },
    calculateRating(t) {
      if (!t) {
        return "-";
      }
      try {
        const e = t.split(",").map((t) => {
          const e = t.trim().split(":");
          return parseFloat(e[1]) || 0;
        });
        if (e.length > 0) {
          const t = e.reduce((t, e) => t + e, 0) / e.length;
          return (t * 20).toFixed(1) + "%";
        }
      } catch (e) {}
      return "-";
    },
    refreshData() {
      this.loadTabData(this.activeTab);
    },
    switchTab(t) {
      this.activeTab = t;
      this.currentPage = 1;
      this.selectedPoolGroupId = null;
      this.selectedLibraryGroupId = null;
      this.selectedShopGroupId = null;
      this.loadTabData(t);
    },
    loadTabData(t) {
      switch (t) {
        case "pool":
          this.loadPoolGroups();
          this.loadPoolData();
          break;
        case "library":
          this.loadLibraryGroups();
          this.loadLibraryData();
          break;
        case "shops":
          this.loadShopGroups();
          this.loadShopData();
          break;
        case "history":
          this.loadHistoryData();
          this.getBrowseHistorySwitch();
          break;
      }
    },
    loadPoolData() {
      const t = {
        page: this.currentPage,
        size: 20,
        groupId: this.selectedPoolGroupId || undefined,
      };
      (0, o.$P)("/plugin/api/product/xp/listPoolItem", t, (t) => {
        if (t && t.code === 0 && t.data) {
          const e = (t.data.list || []).map((t) => ({
            id: t.id,
            addTime: t.create_time,
            productName: t.item_title,
            productLink: t.item_href,
            features: t.item_feature,
            group: t.group_id || 0,
            shopName: t.shop_name,
            shopLevel: t.shop_label,
            notes: t.remark,
            image: t.item_pic_url,
            pool: t.pool,
            library: t.library,
            plat: t.plat,
          }));
          this.poolData = e;
          this.currentTotal = t.data.totalRow || 0;
        } else {
          this.poolData = [];
          this.currentTotal = 0;
        }
      });
    },
    loadLibraryData() {
      const t = {
        page: this.currentPage,
        size: 20,
        groupId: this.selectedLibraryGroupId || undefined,
      };
      (0, o.$P)("/plugin/api/product/xp/listLibraryItem", t, (t) => {
        if (t && t.code === 0 && t.data) {
          const e = (t.data.list || []).map((t) => ({
            id: t.id,
            addTime: t.create_time,
            productName: t.item_title,
            productLink: t.item_href,
            features: t.item_feature,
            group: t.group_id || 0,
            shopName: t.shop_name,
            shopLevel: t.shop_label,
            notes: t.remark,
            image: t.item_pic_url,
            itemId: t.item_id,
            pool: t.pool,
            library: t.library,
            plat: t.plat,
          }));
          this.libraryData = e;
          this.currentTotal = t.data.totalRow || 0;
        } else {
          this.libraryData = [];
          this.currentTotal = 0;
        }
      });
    },
    copyLink(t) {
      navigator.clipboard.writeText(t);
      this.$message.success("链接已复制到剪贴板");
    },
    handlePageChange(t) {
      this.currentPage = t;
    },
    loadCapacity() {
      (0, o.$P)("/plugin/api/product/xp/getCapacity", {}, (t) => {
        if (t && t.code === 0 && t.data) {
          this.poolStats.total = t.data.pool.total || 200;
          this.poolStats.current = t.data.pool.used || 0;
          this.libraryStats.total = t.data.library.total || 200;
          this.libraryStats.current = t.data.library.used || 0;
          this.shopsStats.total = t.data.shop.total || 200;
          this.shopsStats.current = t.data.shop.used || 0;
        }
      });
    },
    loadLibraryGroups() {
      (0, o.$P)("/plugin/api/product/xp/listItemGroup", {}, (t) => {
        if (t && t.code === 0) {
          this.libraryGroups = t.data || [];
          this.$forceUpdate();
        }
      });
    },
    addLibraryGroup(t) {
      (0, o.$P)(
        "/plugin/api/product/xp/addItemGroup",
        {
          groupName: t,
        },
        (t) => {
          if (t && t.code === 0) {
            this.loadLibraryGroups();
            this.$message.success("分组添加成功");
          } else {
            this.$message.error(t.msg || "添加失败");
          }
        },
      );
    },
    loadPoolGroups() {
      (0, o.$P)("/plugin/api/product/xp/listPoolItemGroup", {}, (t) => {
        if (t && t.code === 0) {
          this.poolGroups = t.data || [];
        }
      });
    },
    addPoolGroup(t) {
      (0, o.$P)(
        "/plugin/api/product/xp/addPoolItemGroup",
        {
          groupName: t,
        },
        (t) => {
          if (t && t.code === 0) {
            this.loadPoolGroups();
            this.$message.success("分组添加成功");
          } else {
            this.$message.error(t.msg || "添加失败");
          }
        },
      );
    },
    loadShopGroups() {
      (0, o.$P)("/plugin/api/product/xp/listShopGroup", {}, (t) => {
        if (t && t.code === 0) {
          this.shopGroups = t.data || [];
        }
      });
    },
    addShopGroup(t) {
      (0, o.$P)(
        "/plugin/api/product/xp/addShopGroup",
        {
          groupName: t,
        },
        (t) => {
          if (t && t.code === 0) {
            this.loadShopGroups();
            this.$message.success("分组添加成功");
          } else {
            this.$message.error(t.msg || "添加失败");
          }
        },
      );
    },
    onAddLibraryGroupClick() {
      this.showAddLibraryGroupInput = true;
      this.$nextTick(() => {
        if (this.$refs.libraryGroupInput) {
          this.$refs.libraryGroupInput.focus();
        }
      });
    },
    onAddPoolGroupClick() {
      this.showAddPoolGroupInput = true;
      this.$nextTick(() => {
        if (this.$refs.poolGroupInput) {
          this.$refs.poolGroupInput.focus();
        }
      });
    },
    onAddShopGroupClick() {
      this.showAddShopGroupInput = true;
      this.$nextTick(() => {
        if (this.$refs.shopGroupInput) {
          this.$refs.shopGroupInput.focus();
        }
      });
    },
    submitLibraryGroup() {
      if (this.newLibraryGroupName.trim()) {
        this.addLibraryGroup(this.newLibraryGroupName.trim());
      }
      this.showAddLibraryGroupInput = false;
      this.newLibraryGroupName = "";
    },
    submitPoolGroup() {
      if (this.newPoolGroupName.trim()) {
        this.addPoolGroup(this.newPoolGroupName.trim());
      }
      this.showAddPoolGroupInput = false;
      this.newPoolGroupName = "";
    },
    submitShopGroup() {
      if (this.newShopGroupName.trim()) {
        this.addShopGroup(this.newShopGroupName.trim());
      }
      this.showAddShopGroupInput = false;
      this.newShopGroupName = "";
    },
    loadShopData() {
      const t = {
        page: this.currentPage,
        size: 20,
        groupId: this.selectedShopGroupId || undefined,
      };
      (0, o.$P)("/plugin/api/product/xp/listShop", t, (t) => {
        if (t && t.code === 0 && t.data) {
          const e = (t.data.list || []).map((t) => ({
            ...t,
            group_id: t.group_id || 0,
          }));
          this.shopsData = e;
          this.currentTotal = t.data.totalRow || 0;
        } else {
          this.shopsData = [];
          this.currentTotal = 0;
        }
      });
    },
    initDateRange() {
      const t = new Date();
      const e = t.toISOString().slice(0, 10);
      this.dateRange = [e, e];
      this.startDate = e;
      this.endDate = e;
    },
    handleDateRangeChange(t) {
      if (t && t.length === 2) {
        this.startDate = t[0];
        this.endDate = t[1];
      } else {
        this.initDateRange();
      }
      if (this.activeTab === "history") {
        this.currentPage = 1;
        this.loadHistoryData();
      }
    },
    loadHistoryData() {
      const t = {
        page: this.currentPage,
        size: 20,
        startDate: this.startDate,
        endDate: this.endDate,
      };
      (0, o.$P)("/plugin/api/product/xp/listHistory", t, (t) => {
        if (t && t.code === 0 && t.data) {
          const e = (t.data.list || []).map((t) => ({
            id: t.id,
            browseTime: t.create_time,
            productName: t.item_title,
            itemTitle: t.item_title,
            productId: t.item_id,
            itemId: t.item_id,
            image: t.item_pic_url,
            itemImage: t.item_pic_url,
            productLink: t.item_href,
            price: t.item_price,
            itemPrice: t.item_price,
            sales: t.item_sale || "-",
            channel: t.plat,
            plat: t.plat,
            shopName: t.shop_name,
            shopLevel: t.plat,
            collectCount: "-",
            category: "-",
            reviewCount: "-",
            monthSales: "-",
            rating: "-",
            pool: t.pool,
            library: t.library,
          }));
          this.historyData = e;
          this.currentTotal = t.data.totalRow || 0;
        } else {
          this.historyData = [];
          this.currentTotal = 0;
        }
      });
    },
    deletePoolGroup(t, e) {
      this.$confirm(
        `确定要删除分组 "${e}"? 删除后该分组下的数据会移动到默认分组`,
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        },
      ).then(() => {
        (0, o.$P)(
          "/plugin/api/product/xp/deletePoolItemGroup",
          {
            id: t,
          },
          (t) => {
            if (t && t.code === 0) {
              this.loadPoolGroups();
              this.selectedPoolGroupId = null;
              this.loadPoolData();
              this.$message.success(t.msg || "分组删除成功");
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          },
        );
      });
    },
    deleteLibraryGroup(t, e) {
      this.$confirm(
        `确定要删除分组 "${e}"? 删除后该分组下的数据会移动到默认分组`,
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        },
      ).then(() => {
        (0, o.$P)(
          "/plugin/api/product/xp/deleteItemGroup",
          {
            id: t,
          },
          (t) => {
            if (t && t.code === 0) {
              this.loadLibraryGroups();
              this.selectedLibraryGroupId = null;
              this.loadLibraryData();
              this.$message.success(t.msg || "分组删除成功");
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          },
        );
      });
    },
    deleteShopGroup(t, e) {
      this.$confirm(
        `确定要删除分组 "${e}"? 删除后该分组下的数据会移动到默认分组`,
        "提示",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        },
      ).then(() => {
        (0, o.$P)(
          "/plugin/api/product/xp/deleteShopGroup",
          {
            id: t,
          },
          (t) => {
            if (t && t.code === 0) {
              this.loadShopGroups();
              this.selectedShopGroupId = null;
              this.loadShopData();
              this.$message.success(t.msg || "分组删除成功");
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          },
        );
      });
    },
    startEditFeature(t) {
      this.editingFeatureId = t.id;
      this.editingFeatureValue = t.features || "";
      this.$nextTick(() => {
        const t = this.$refs.featureInput;
        if (t && t.length) {
          t[0].focus();
        } else if (t) {
          t.focus();
        }
      });
    },
    submitFeature(t) {
      if (this.editingFeatureId !== t) {
        return;
      }
      const e = this.editingFeatureValue.trim();
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemFeature",
        {
          id: t,
          feature: e,
        },
        (s) => {
          if (s && s.code === 0) {
            const s = this.libraryData.find((e) => e.id === t);
            if (s) {
              s.features = e;
            }
            this.$message.success("特征标签更新成功");
          } else {
            this.$message.error(s.msg || "更新失败");
          }
        },
      );
      this.editingFeatureId = null;
      this.editingFeatureValue = "";
    },
    startEditNote(t) {
      this.editingNoteId = t.id;
      this.editingNoteValue = t.notes || "";
      this.$nextTick(() => {
        const t = this.$refs.noteInput;
        if (t && t.length) {
          t[0].focus();
        } else if (t) {
          t.focus();
        }
      });
    },
    submitNote(t) {
      if (this.editingNoteId !== t) {
        return;
      }
      const e = this.editingNoteValue.trim();
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemRemark",
        {
          id: t,
          remark: e,
        },
        (s) => {
          if (s && s.code === 0) {
            const s = this.libraryData.find((e) => e.id === t);
            if (s) {
              s.notes = e;
            }
            this.$message.success("备注更新成功");
          } else {
            this.$message.error(s.msg || "更新失败");
          }
        },
      );
      this.editingNoteId = null;
      this.editingNoteValue = "";
    },
    startEditPoolFeature(t) {
      this.editingPoolFeatureId = t.id;
      this.editingPoolFeatureValue = t.features || "";
      this.$nextTick(() => {
        const t = this.$refs.poolFeatureInput;
        if (t && t.length) {
          t[0].focus();
        } else if (t) {
          t.focus();
        }
      });
    },
    submitPoolFeature(t) {
      if (this.editingPoolFeatureId !== t) {
        return;
      }
      const e = this.editingPoolFeatureValue.trim();
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemFeature",
        {
          id: t,
          feature: e,
        },
        (s) => {
          if (s && s.code === 0) {
            const s = this.poolData.find((e) => e.id === t);
            if (s) {
              s.features = e;
            }
            this.$message.success("特征标签更新成功");
          } else {
            this.$message.error(s.msg || "更新失败");
          }
        },
      );
      this.editingPoolFeatureId = null;
      this.editingPoolFeatureValue = "";
    },
    startEditPoolNote(t) {
      this.editingPoolNoteId = t.id;
      this.editingPoolNoteValue = t.notes || "";
      this.$nextTick(() => {
        const t = this.$refs.poolNoteInput;
        if (t && t.length) {
          t[0].focus();
        } else if (t) {
          t.focus();
        }
      });
    },
    submitPoolNote(t) {
      if (this.editingPoolNoteId !== t) {
        return;
      }
      const e = this.editingPoolNoteValue.trim();
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemRemark",
        {
          id: t,
          remark: e,
        },
        (s) => {
          if (s && s.code === 0) {
            const s = this.poolData.find((e) => e.id === t);
            if (s) {
              s.notes = e;
            }
            this.$message.success("备注更新成功");
          } else {
            this.$message.error(s.msg || "更新失败");
          }
        },
      );
      this.editingPoolNoteId = null;
      this.editingPoolNoteValue = "";
    },
    updatePoolItemGroup(t, e) {
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemGroup",
        {
          id: t,
          groupId: e,
        },
        (t) => {
          if (t && t.code === 0) {
            this.$message.success("分组更新成功");
          } else {
            this.$message.error(t.msg || "更新失败");
            this.loadPoolData();
          }
        },
      );
    },
    deletePoolItem(t) {
      this.$confirm("确定要删除这个商品吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const e = {
            type: "pool",
            ids: t,
          };
          (0, o.$P)("/plugin/api/product/xp/batchDelete", e, (t) => {
            if (t && t.code === 0) {
              this.$message.success("删除成功");
              this.loadPoolData();
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          });
        })
        .catch(() => {});
    },
    updateItemGroup(t, e) {
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemGroup",
        {
          id: t,
          groupId: e,
        },
        (t) => {
          if (t && t.code === 0) {
            this.$message.success("分组更新成功");
          } else {
            this.$message.error(t.msg || "更新失败");
            this.loadLibraryData();
          }
        },
      );
    },
    copyToPool(t) {
      (0, o.$P)(
        "/plugin/api/product/xp/updateItemPool",
        {
          id: t.id,
          pool: 1,
        },
        (e) => {
          if (e && e.code === 0) {
            t.isInPool = true;
            this.$message.success("已加入选品池");
          } else {
            this.$message.error(e.msg || "加入失败");
          }
        },
      );
    },
    deleteLibraryItem(t) {
      this.$confirm("确定要删除这个商品吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const e = {
            type: "library",
            ids: t,
          };
          (0, o.$P)("/plugin/api/product/xp/batchDelete", e, (t) => {
            if (t && t.code === 0) {
              this.$message.success("删除成功");
              this.loadLibraryData();
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          });
        })
        .catch(() => {});
    },
    handlePoolSelectionChange(t) {
      this.selectedPoolItems = t;
    },
    handleLibrarySelectionChange(t) {
      this.selectedLibraryItems = t;
    },
    handleShopSelectionChange(t) {
      this.selectedShopItems = t;
    },
    handleHistorySelectionChange(t) {
      this.selectedHistoryItems = t;
    },
    batchDeleteItems(t) {
      let e = [];
      let s = "";
      let i = null;
      let a = "";
      switch (t) {
        case "pool":
          e = this.selectedPoolItems;
          s = "/plugin/api/product/xp/batchDeleteItems";
          i = this.loadPoolData;
          a = "选品池";
          break;
        case "library":
          e = this.selectedLibraryItems;
          s = "/plugin/api/product/xp/batchDeleteItems";
          i = this.loadLibraryData;
          a = "商品库";
          break;
        case "shops":
          e = this.selectedShopItems;
          s = "/plugin/api/product/xp/batchDeleteShops";
          i = this.loadShopData;
          a = "关注店铺";
          break;
        case "history":
          e = this.selectedHistoryItems;
          s = "/plugin/api/product/xp/batchDeleteItems";
          i = this.loadHistoryData;
          a = "浏览历史";
          break;
      }
      if (e.length !== 0) {
        this.$confirm(
          `确定要删除选中的 ${e.length} 个${a}项目吗？`,
          "批量删除确认",
          {
            confirmButtonText: "确定删除",
            cancelButtonText: "取消",
            type: "warning",
          },
        )
          .then(() => {
            const s = e.map((t) => t.id);
            const a = {
              type: t,
              ids: s.join(","),
            };
            (0, o.$P)("/plugin/api/product/xp/batchDelete", a, (s) => {
              if (s && s.code === 0) {
                this.$message.success(`成功删除 ${e.length} 个项目`);
                if (i) {
                  i.call(this);
                }
                this.clearSelection(t);
              } else {
                this.$message.error(s.msg || "批量删除失败");
              }
            });
          })
          .catch(() => {});
      } else {
        this.$message.warning("请先选择要删除的项目");
      }
    },
    async exportMainImages(t) {
      let e = [];
      let s = "";
      switch (t) {
        case "pool":
          e = this.selectedPoolItems;
          s = "选品池";
          break;
        case "library":
          e = this.selectedLibraryItems;
          s = "商品库";
          break;
        case "history":
          e = this.selectedHistoryItems;
          s = "浏览历史";
          break;
      }
      if (e.length !== 0) {
        this.$message.info(`正在下载 ${e.length} 个商品的主图，请稍候...`);
        try {
          const t = new window.JSZip();
          const i = [];
          e.forEach((e, s) => {
            const a =
              e.itemImage || e.image || e.productImage || e.item_pic_url;
            if (a) {
              const o = this.downloadImageAsBlob(a)
                .then((i) => {
                  if (i && i.size > 0) {
                    const a = this.getPlatformNameByCode(e.plat || 1);
                    const o = (
                      e.itemTitle ||
                      e.productName ||
                      e.item_title ||
                      "商品"
                    ).replace(/[\\/:*?"<>|]/g, "");
                    const n =
                      e.itemId || e.productId || e.item_id || e.id || s + 1;
                    const r = `${a}_${o}_${n}.jpg`;
                    t.file(r, i);
                  }
                })
                .catch((t) => {});
              i.push(o);
            }
          });
          await Promise.all(i);
          const a = await t.generateAsync({
            type: "blob",
          });
          const o = `${s}_主图_${new Date().toISOString().slice(0, 10)}.zip`;
          window.saveAs(a, o);
          this.$message.success(`导出完成！已下载 ${e.length} 个商品主图`);
        } catch (i) {
          this.$message.error("导出主图失败，请重试");
        }
      } else {
        this.$message.warning("请先选择要导出主图的商品");
      }
    },
    async downloadImageAsBlob(t) {
      try {
        return new Promise((e, s) => {
          fetch(t, {
            mode: "no-cors",
            credentials: "omit",
          })
            .then((t) => t.blob())
            .then((t) => {
              if (t.size > 0) {
                e(t);
              } else {
                const t = new Blob(["image placeholder"], {
                  type: "image/jpeg",
                });
                e(t);
              }
            })
            .catch((t) => {
              const s = new Blob(["download failed"], {
                type: "image/jpeg",
              });
              e(s);
            });
        });
      } catch (e) {
        return null;
      }
    },
    batchAddToPool(t) {
      let e = [];
      let s = null;
      switch (t) {
        case "library":
          e = this.selectedLibraryItems;
          s = this.loadLibraryData;
          break;
        case "history":
          e = this.selectedHistoryItems;
          s = this.loadHistoryData;
          break;
      }
      if (e.length === 0) {
        this.$message.warning("请先选择要添加到选品池的商品");
        return;
      }
      const i = e.map((t) => t.id);
      const a = {
        ids: i.join(","),
        dataType: 2,
      };
      (0, o.apiPostJson)("/plugin/api/product/xp/batchAddItemInfo", a, (i) => {
        if (i && i.code === 0) {
          this.$message.success(`成功添加 ${e.length} 个商品到选品池`);
          if (s) {
            s.call(this);
          }
          this.clearSelection(t);
        } else {
          this.$message.error(i.msg || "批量添加失败");
        }
      });
    },
    batchAddToLibrary(t) {
      let e = [];
      let s = null;
      if (t === "history") {
        e = this.selectedHistoryItems;
        s = this.loadHistoryData;
      }
      if (e.length === 0) {
        this.$message.warning("请先选择要添加到商品库的商品");
        return;
      }
      const i = e.map((t) => t.id);
      const a = {
        ids: i.join(","),
        dataType: 1,
      };
      (0, o.apiPostJson)("/plugin/api/product/xp/batchAddItemInfo", a, (i) => {
        if (i && i.code === 0) {
          this.$message.success(`成功添加 ${e.length} 个商品到商品库`);
          if (s) {
            s.call(this);
          }
          this.clearSelection(t);
        } else {
          this.$message.error(i.msg || "批量添加失败");
        }
      });
    },
    clearSelection(t) {
      switch (t) {
        case "pool":
          this.selectedPoolItems = [];
          break;
        case "library":
          this.selectedLibraryItems = [];
          break;
        case "shops":
          this.selectedShopItems = [];
          break;
        case "history":
          this.selectedHistoryItems = [];
          break;
      }
    },
    addToPool(t) {
      if (!t || (!t.id && !t.productId && !t.itemId)) {
        this.$message.error("商品信息无效，无法添加到选品池");
        return;
      }
      const e = t.id || t.productId || t.itemId;
      const s = {
        ids: e,
        dataType: 2,
      };
      (0, o.apiPostJson)("/plugin/api/product/xp/batchAddItemInfo", s, (t) => {
        if (t && t.code === 0) {
          this.$message.success("商品已加入选品池");
          this.loadTabData(this.activeTab);
        } else {
          this.$message.error(t.msg || "加入选品池失败");
        }
      });
    },
    addToLibrary(t) {
      if (!t || (!t.id && !t.productId && !t.itemId)) {
        this.$message.error("商品信息无效，无法添加到商品库");
        return;
      }
      const e = t.id || t.productId || t.itemId;
      const s = {
        ids: e,
        dataType: 1,
      };
      (0, o.apiPostJson)("/plugin/api/product/xp/batchAddItemInfo", s, (t) => {
        if (t && t.code === 0) {
          this.$message.success("商品已加入商品库");
          this.loadTabData(this.activeTab);
        } else {
          this.$message.error(t.msg || "加入商品库失败");
        }
      });
    },
    getTagType(t) {
      const e = parseInt(t);
      switch (e) {
        case 1:
          return "danger";
        case 2:
          return "warning";
        case 3:
          return "primary";
        case 4:
          return "success";
        case 5:
          return "info";
        default:
          return "default";
      }
    },
    getPlatName(t) {
      const e = parseInt(t);
      switch (e) {
        case 1:
          return "淘宝";
        case 2:
          return "1688";
        case 3:
          return "京东";
        case 4:
          return "拼多多";
        case 5:
          return "抖音商城";
        default:
          return "未知平台";
      }
    },
    deleteShopItem(t) {
      this.$confirm("确认删除这个关注的店铺吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const e = {
            type: "shops",
            ids: t,
          };
          (0, o.$P)("/plugin/api/product/xp/batchDelete", e, (t) => {
            if (t && t.code === 0) {
              this.$message.success("删除成功");
              this.loadTabData(this.activeTab);
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          });
        })
        .catch(() => {});
    },
    followCurrentShop() {
      if (this.currentProduct && this.currentProduct.shopName) {
        this.currentShopFollowLoading = true;
        (0, o.apiPostJson)(
          "/plugin/api/product/xp/createItemInfo",
          {
            ...this.currentProduct,
            dataType: 3,
          },
          (t) => {
            this.currentShopFollowLoading = false;
            if (t && t.state === true) {
              this.$message.success("关注成功");
              this.currentProductShopFollowed = true;
              this.loadTabData("shops");
            } else {
              this.$message.error(t.msg || "关注失败");
            }
          },
        );
      } else {
        this.$message.warning("当前商品店铺信息不完整");
      }
    },
    unfollowCurrentShop() {
      this.$confirm("确认取消关注当前店铺吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.currentShopFollowLoading = true;
          const t = this.shopsData.find(
            (t) => t.shop_name === this.currentProduct.shopName,
          );
          if (t && t.id) {
            const e = {
              type: "shops",
              ids: t.id,
            };
            (0, o.$P)("/plugin/api/product/xp/batchDelete", e, (t) => {
              this.currentShopFollowLoading = false;
              if (t && t.code === 0) {
                this.$message.success("取消关注成功");
                this.currentProductShopFollowed = false;
                this.loadTabData("shops");
              } else {
                this.$message.error(t.msg || "取消关注失败");
              }
            });
          } else {
            this.currentShopFollowLoading = false;
            this.currentProductShopFollowed = false;
            this.$message.success("取消关注成功");
          }
        })
        .catch(() => {});
    },
    deleteHistoryItem(t) {
      this.$confirm("确认删除这条浏览历史吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const e = {
            type: "history",
            ids: t,
          };
          (0, o.$P)("/plugin/api/product/xp/batchDelete", e, (t) => {
            if (t && t.code === 0) {
              this.$message.success("删除成功");
              this.loadTabData(this.activeTab);
            } else {
              this.$message.error(t.msg || "删除失败");
            }
          });
        })
        .catch(() => {});
    },
    fixElementUIZIndex() {
      const t = this.$confirm;
      this.$confirm = (e, s, i) => {
        const a = t.call(this, e, s, {
          ...i,
          customClass: "product-pool-confirm-dialog",
        });
        this.$nextTick(() => {
          const t = document.querySelectorAll(".el-message-box__wrapper");
          t.forEach((t) => {
            if (t.style.zIndex < 2147483648) {
              t.style.zIndex = "2147483648";
            }
          });
        });
        return a;
      };
    },
    checkCurrentShopFollowStatus() {
      if (this.currentProduct && this.currentProduct.shopName) {
        (0, o.$P)(
          "/plugin/api/product/xp/existItem",
          {
            itemId: this.currentProduct.shopId,
            dataType: 3,
          },
          (t) => {
            if (t && t.state === true) {
              this.currentProductShopFollowed = t && t.state === true;
            }
          },
        );
      } else {
        this.currentProductShopFollowed = false;
      }
    },
    normalizeCurrentProduct(t) {
      return t;
    },
    getPlatformName(t) {
      if (typeof t === "string" && /[\u4e00-\u9fa5]/.test(t)) {
        return t;
      }
      const e = {
        taobao: "淘宝",
        tmall: "天猫",
        jd: "京东",
        1688: "1688",
        pdd: "拼多多",
        douyin: "抖音",
      };
      return e[t] || "淘宝";
    },
    getPlatformClass(t) {
      const e = {
        taobao: "platform-taobao",
        tmall: "platform-tmall",
        jd: "platform-jd",
        1688: "platform-1688",
        pdd: "platform-pdd",
        douyin: "platform-douyin",
      };
      return e[t] || "platform-taobao";
    },
    addCurrentProductToLibrary() {
      if (this.currentProduct) {
        this.callCreateItemInfo(this.currentProduct, "商品库");
      } else {
        this.$message.warning("没有获取到当前商品信息");
      }
    },
    addCurrentProductToPool() {
      if (this.currentProduct) {
        this.callCreateItemInfo(this.currentProduct, "选品池");
      } else {
        this.$message.warning("没有获取到当前商品信息");
      }
    },
    callCreateItemInfo(t, e) {
      (0, o.apiPostJson)(
        "/plugin/api/product/xp/createItemInfo",
        {
          ...t,
          dataType: e === "选品池" ? 2 : 1,
        },
        (s) => {
          if (s && s.code === 0) {
            this.$message.success(`成功添加到${e}`);
            if (t.dataType === 1) {
              this.loadLibraryData();
              this.currentProductInLibrary = true;
            } else if (t.dataType === 2) {
              this.loadPoolData();
              this.currentProductInPool = true;
            } else if (t.dataType === 3) {
              this.loadShopData();
              this.currentProductInShop = true;
            }
          } else {
            this.$message.error(s.msg || `添加到${e}失败`);
          }
        },
      );
    },
    getPlatformId(t) {
      const e = {
        taobao: 1,
        1688: 2,
        jd: 3,
        pdd: 4,
        douyin: 5,
      };
      return e[t] || 1;
    },
    async checkCurrentProductExist() {
      if (!this.currentProduct) {
        return;
      }
      if (!(await (0, n.checkLoginStatus)(this))) {
        return;
      }
      const t = this.currentProduct;
      if (t.itemId) {
        (0, o.$P)(
          "/plugin/api/product/xp/existItem",
          {
            itemId: t.itemId,
            dataType: 1,
          },
          (t) => {
            if (t && t.code === 0) {
              this.currentProductInLibrary = t && t.state === true;
            }
          },
        );
        (0, o.$P)(
          "/plugin/api/product/xp/existItem",
          {
            itemId: t.itemId,
            dataType: 2,
          },
          (t) => {
            if (t && t.code === 0) {
              this.currentProductInPool = t && t.state === true;
            }
          },
        );
        (0, o.$P)(
          "/plugin/api/product/xp/existItem",
          {
            itemId: t.shopId,
            dataType: 3,
          },
          (t) => {
            if (t && t.code === 0) {
              this.currentProductInShop = t && t.state === true;
              this.currentProductShopFollowed = t && t.state === true;
            }
          },
        );
      }
    },
    async getBrowseHistorySwitch() {
      if (await (0, n.checkLoginStatus)(this)) {
        (0, o.$P)("/plugin/api/product/xp/getUserXpSwtich", {}, (t) => {
          if (t && t.state) {
            this.browseHistorySwitchEnabled = t.data && t.data.swtich === true;
          }
        });
      }
    },
    handleBrowseSwitchChange(t) {
      (0, o.$P)(
        "/plugin/api/product/xp/enableOffHistory",
        {
          enabled: t,
        },
        (e) => {
          if (e && e.code === 0) {
            this.$message.success(
              t ? "浏览历史功能已开启" : "浏览历史功能已关闭",
            );
          } else {
            this.browseHistorySwitchEnabled = !t;
            this.$message.error(e.msg || "设置失败");
          }
        },
      );
    },
    startEditShopRemark(t) {
      this.editingShopRemarkId = t.id;
      this.editingShopRemarkValue = t.remark || "";
      this.$nextTick(() => {
        const t = this.$refs.shopRemarkInput;
        if (t && t.length) {
          t[0].focus();
        } else if (t) {
          t.focus();
        }
      });
    },
    submitShopRemark(t) {
      if (this.editingShopRemarkId !== t) {
        return;
      }
      const e = this.editingShopRemarkValue.trim();
      (0, o.$P)(
        "/plugin/api/product/xp/updateShopRemark",
        {
          id: t,
          remark: e,
        },
        (s) => {
          if (s && s.code === 0) {
            const s = this.shopsData.find((e) => e.id === t);
            if (s) {
              s.remark = e;
            }
            this.$message.success("备注更新成功");
          } else {
            this.$message.error(s.msg || "更新失败");
          }
        },
      );
      this.editingShopRemarkId = null;
      this.editingShopRemarkValue = "";
    },
    updateShopGroup(t, e) {
      const s = e === 0 ? null : e;
      (0, o.$P)(
        "/plugin/api/product/xp/updateShopGroup",
        {
          id: t,
          groupId: s,
        },
        (t) => {
          if (t && t.code === 0) {
            this.$message.success("分组更新成功");
          } else {
            this.$message.error(t.msg || "更新失败");
            this.loadShopData();
          }
        },
      );
    },
    getPlatformNameByCode(t) {
      const e = {
        1: "淘宝",
        2: "1688",
        3: "京东",
        4: "拼多多",
        5: "抖音",
      };
      return e[t] || "未知";
    },
    getPlatformTagType(t) {
      const e = {
        1: "warning",
        2: "success",
        3: "danger",
        4: "",
        5: "info",
      };
      return e[t] || "";
    },
  },
  watch: {
    visible(t) {
      if (t) {
        if (this.defaultActiveTab) {
          this.activeTab = this.defaultActiveTab;
        }
        this.loadCapacity();
        this.loadLibraryGroups();
        this.loadPoolGroups();
        this.loadShopGroups();
        this.loadTabData(this.activeTab);
        this.$nextTick(() => {
          const t = this.$el;
          if (t) {
            t.style.zIndex = "2147483647";
            t.style.position = "fixed";
            t.style.top = "0";
            t.style.right = "0";
            t.style.width = "100vw";
            t.style.height = "100vh";
            if (t.parentNode !== document.body) {
              document.body.appendChild(t);
            }
          }
        });
      }
    },
    currentPage() {
      this.loadTabData(this.activeTab);
    },
    defaultActiveTab(t) {
      if (t && this.visible) {
        this.activeTab = t;
        this.loadTabData(t);
      }
    },
    currentProduct(t) {
      if (t) {
        this.currentProductInLibrary = false;
        this.currentProductInPool = false;
        this.currentProductShopFollowed = false;
        this.currentShopFollowLoading = false;
        this.$nextTick(() => {
          this.checkCurrentProductExist();
        });
      } else {
        this.currentProductInLibrary = false;
        this.currentProductInPool = false;
        this.currentProductShopFollowed = false;
        this.currentShopFollowLoading = false;
      }
    },
  },
  mounted() {
    this.$nextTick(() => {
      if (
        this.$el &&
        this.$el.nodeType === 1 &&
        this.$el.parentNode !== document.body
      ) {
        document.body.appendChild(this.$el);
      }
    });
    this.initDateRange();
    this.fixElementUIZIndex();
    if (this.currentProduct) {
      this.checkCurrentProductExist();
    }
  },
  beforeDestroy() {
    if (
      this.$el &&
      this.$el.nodeType === 1 &&
      this.$el.parentNode === document.body
    ) {
      document.body.removeChild(this.$el);
    }
  },
};
var l = r;
var c = require("./845.js");
var d = (0, c.A)(l, i, a, false, null, null, null);
var u = d.exports;
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
class p {
  constructor() {
    this.processingItems = new Set();
  }
  async saveBrowseHistory(t, e = {}) {
    const { delay: s = 0, onSuccess: i, onError: a } = e;
    if (!t || !t.itemId || !t.itemTitle) {
      if (a) {
        a(new Error("商品数据不完整"));
      }
      return false;
    }
    const o = `${t.itemId}`;
    if (this.processingItems.has(o)) {
      return false;
    }
    try {
      this.processingItems.add(o);
      if (s > 0) {
        await new Promise((t) => setTimeout(t, s));
      }
      if (!this.checkLoginStatus()) {
        if (a) {
          a(new Error("用户未登录"));
        }
        return false;
      }
      const e = await this.checkBrowseHistorySwitch();
      if (!e) {
        if (a) {
          a(new Error("浏览历史功能未开启"));
        }
        return false;
      }
      const n = await this.saveToBackend(t);
      if (n) {
        if (i) {
          i({
            saved: true,
            data: t,
          });
        }
        return true;
      } else {
        if (a) {
          a(new Error("后端保存失败"));
        }
        return false;
      }
    } catch (n) {
      if (a) {
        a(n);
      }
      return false;
    } finally {
      this.processingItems.delete(o);
    }
  }
  checkLoginStatus() {
    if (typeof window.isLoggedIn === "function") {
      return window.isLoggedIn();
    }
    if (typeof window.isCjLogin === "function") {
      return window.isCjLogin();
    }
    const t = localStorage.getItem("cj-user-token");
    const e = localStorage.getItem("cj-user-info");
    return !!t && !!e;
  }
  async checkBrowseHistorySwitch() {
    return new Promise((t) => {
      (0, o.$P)("/plugin/api/product/xp/getUserXpSwtich", {}, (e) => {
        if (e && e.code === 0 && e.data) {
          t(e.data.swtich === true);
        } else {
          t(false);
        }
      });
    });
  }
  async saveToBackend(t) {
    return new Promise((e) => {
      (0, o.apiPostJson)("/plugin/api/product/xp/addHistory", t, (t) => {
        if (t && t.code === 0) {
          e(true);
        } else {
          e(false);
        }
      });
    });
  }
  clearProcessingItems() {
    this.processingItems.clear();
  }
  async forceSave(t, e = {}) {
    try {
      if (!this.checkLoginStatus()) {
        throw new Error("用户未登录");
      }
      if (!t || !t.itemId || !t.itemTitle) {
        throw new Error("商品数据不完整");
      }
      const s = await this.saveToBackend(t);
      if (s) {
        if (e.onSuccess) {
          e.onSuccess({
            saved: true,
            data: t,
          });
        }
        return {
          success: true,
          data: t,
        };
      }
      throw new Error("后端保存失败");
    } catch (s) {
      if (e.onError) {
        e.onError(s);
      }
      return {
        success: false,
        error: s.message,
      };
    }
  }
}
const h = new p();
const g = (t, e = {}) => h.saveBrowseHistory(t, e);
const m = g;
var f = u;

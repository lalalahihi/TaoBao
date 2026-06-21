require.d(exports, {
  default: function () {
    return g;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticClass: "cards",
      staticStyle: {
        width: "1100px",
      },
    },
    [
      t(
        "el-card",
        {
          staticStyle: {
            border: "1px solid #e0e0e0",
            "border-radius": "4px",
            padding: "16px 0",
            "margin-bottom": "16px",
          },
          attrs: {
            shadow: "none",
          },
        },
        [
          e.isDialog
            ? e._e()
            : t("SelectCateryUser", {
                attrs: {
                  platform: e.platform,
                },
              }),
          e.isDialog
            ? e._e()
            : t("SelectCaterySearch", {
                attrs: {
                  platform: e.platform,
                },
              }),
          t("SelectCateryProduct", {
            attrs: {
              platform: e.platform,
            },
          }),
          e.isMoveConfigV2Enabled && !e.isDialog
            ? t("SelectMoveConfig", {
                attrs: {
                  platform: e.platform,
                },
              })
            : e._e(),
          e.isMoveConfigV1Enabled
            ? t(
                "div",
                {
                  staticStyle: {
                    background: "#fafafa",
                    padding: "16px",
                    "border-radius": "4px",
                    "margin-top": "16px",
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticStyle: {
                        display: "flex",
                        "align-items": "center",
                        "margin-bottom": "16px",
                        "white-space": "nowrap",
                      },
                    },
                    [
                      t(
                        "el-tooltip",
                        {
                          attrs: {
                            content: "所有的sku规格价格通过该设置，统一调整",
                            placement: "top",
                            effect: "light",
                          },
                        },
                        [
                          t("i", {
                            staticClass: "el-icon-question",
                            staticStyle: {
                              color: "#999",
                              "font-size": "14px",
                              "margin-right": "4px",
                              cursor: "pointer",
                            },
                          }),
                        ],
                      ),
                      t(
                        "span",
                        {
                          staticStyle: {
                            color: "#666",
                            "font-size": "13px",
                            "margin-right": "8px",
                            "white-space": "nowrap",
                          },
                        },
                        [e._v("价格设置：")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
                          },
                          model: {
                            value: e.form.type,
                            callback: function (t) {
                              e.$set(e.form, "type", t);
                            },
                            expression: "form.type",
                          },
                        },
                        [e._v("原价")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 2,
                          },
                          model: {
                            value: e.form.type,
                            callback: function (t) {
                              e.$set(e.form, "type", t);
                            },
                            expression: "form.type",
                          },
                        },
                        [e._v("券后价")],
                      ),
                      t(
                        "span",
                        {
                          staticStyle: {
                            "font-size": "13px",
                            "margin-right": "4px",
                          },
                        },
                        [e._v("乘")],
                      ),
                      t("el-input", {
                        staticStyle: {
                          width: "80px",
                        },
                        attrs: {
                          type: "number",
                          min: "1",
                          size: "small",
                        },
                        model: {
                          value: e.form.multiplier,
                          callback: function (t) {
                            e.$set(e.form, "multiplier", t);
                          },
                          expression: "form.multiplier",
                        },
                      }),
                      t(
                        "span",
                        {
                          staticStyle: {
                            "font-size": "13px",
                            margin: "0 8px",
                          },
                        },
                        [e._v("加")],
                      ),
                      t("el-input", {
                        staticStyle: {
                          width: "80px",
                        },
                        attrs: {
                          type: "number",
                          size: "small",
                        },
                        model: {
                          value: e.form.addition,
                          callback: function (t) {
                            e.$set(e.form, "addition", t);
                          },
                          expression: "form.addition",
                        },
                      }),
                      t(
                        "span",
                        {
                          staticStyle: {
                            color: "#999",
                            "font-size": "12px",
                            "margin-left": "8px",
                            "white-space": "nowrap",
                          },
                        },
                        [e._v('（"减"用负数）')],
                      ),
                      t(
                        "el-select",
                        {
                          staticStyle: {
                            width: "120px",
                          },
                          attrs: {
                            size: "small",
                          },
                          model: {
                            value: e.form.priceType,
                            callback: function (t) {
                              e.$set(e.form, "priceType", t);
                            },
                            expression: "form.priceType",
                          },
                        },
                        e._l(e.priceType, function (e) {
                          return t("el-option", {
                            key: e.value,
                            attrs: {
                              label: e.label,
                              value: e.value,
                            },
                          });
                        }),
                        1,
                      ),
                    ],
                    1,
                  ),
                  t(
                    "div",
                    {
                      staticStyle: {
                        display: "flex",
                        "align-items": "center",
                        "margin-bottom": "16px",
                        "white-space": "nowrap",
                      },
                    },
                    [
                      e.isDialog
                        ? e._e()
                        : t(
                            "div",
                            {
                              staticStyle: {
                                "margin-left": "auto",
                                display: "flex",
                                "align-items": "center",
                                "flex-shrink": "0",
                              },
                            },
                            [
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#999",
                                    "font-size": "12px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("说明:设置完为默认")],
                              ),
                              t(
                                "el-button",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                    "white-space": "nowrap",
                                  },
                                  attrs: {
                                    size: "small",
                                    type: "text",
                                  },
                                  on: {
                                    click: e.toggleCardExpand,
                                  },
                                },
                                [
                                  e._v(
                                    " " +
                                      e._s(
                                        e.cardExpanded ? "收起" : "展开设置 ",
                                      ) +
                                      " ",
                                  ),
                                ],
                              ),
                            ],
                            1,
                          ),
                    ],
                  ),
                  t(
                    "div",
                    {
                      directives: [
                        {
                          name: "show",
                          rawName: "v-show",
                          value: e.cardExpanded,
                          expression: "cardExpanded",
                        },
                      ],
                    },
                    [
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "margin-bottom": "16px",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "选择品牌来源：默认使用原品牌，或自定义输入新品牌名称",
                                placement: "top",
                                effect: "light",
                              },
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-question",
                                staticStyle: {
                                  color: "#999",
                                  "font-size": "14px",
                                  "margin-right": "4px",
                                  cursor: "pointer",
                                },
                              }),
                            ],
                          ),
                          t(
                            "span",
                            {
                              staticStyle: {
                                color: "#666",
                                "font-size": "13px",
                                "margin-right": "8px",
                                "white-space": "nowrap",
                              },
                            },
                            [e._v("品牌设置：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.brandType,
                                callback: function (t) {
                                  e.$set(e.form, "brandType", t);
                                },
                                expression: "form.brandType",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: "original",
                                  },
                                },
                                [e._v("默认原品牌")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: "custom",
                                  },
                                },
                                [e._v("自定义品牌")],
                              ),
                            ],
                            1,
                          ),
                          e.form.brandType === "custom"
                            ? t("el-input", {
                                staticStyle: {
                                  width: "150px",
                                  "margin-left": "10px",
                                },
                                attrs: {
                                  size: "small",
                                  placeholder: "请输入品牌名称",
                                },
                                model: {
                                  value: e.form.customBrand,
                                  callback: function (t) {
                                    e.$set(e.form, "customBrand", t);
                                  },
                                  expression: "form.customBrand",
                                },
                              })
                            : e._e(),
                        ],
                        1,
                      ),
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "margin-bottom": "16px",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "自定义标题过滤词，留空则使用采集的原标题",
                                placement: "top",
                                effect: "light",
                              },
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-question",
                                staticStyle: {
                                  color: "#999",
                                  "font-size": "14px",
                                  "margin-right": "4px",
                                  cursor: "pointer",
                                },
                              }),
                            ],
                          ),
                          t(
                            "span",
                            {
                              staticStyle: {
                                color: "#666",
                                "font-size": "13px",
                                "margin-right": "8px",
                                "white-space": "nowrap",
                              },
                            },
                            [e._v("标题设置：")],
                          ),
                          t("el-input", {
                            staticStyle: {
                              width: "400px",
                            },
                            attrs: {
                              size: "small",
                              placeholder: "请输入标题过滤词（留空使用原标题）",
                            },
                            model: {
                              value: e.form.customTitle,
                              callback: function (t) {
                                e.$set(e.form, "customTitle", t);
                              },
                              expression: "form.customTitle",
                            },
                          }),
                        ],
                        1,
                      ),
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "margin-bottom": "16px",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content: "设置主图尺寸和处理方式",
                                placement: "top",
                                effect: "light",
                              },
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-question",
                                staticStyle: {
                                  color: "#999",
                                  "font-size": "14px",
                                  "margin-right": "4px",
                                  cursor: "pointer",
                                },
                              }),
                            ],
                          ),
                          t(
                            "span",
                            {
                              staticStyle: {
                                color: "#666",
                                "font-size": "13px",
                                "margin-right": "8px",
                                "white-space": "nowrap",
                              },
                            },
                            [e._v("主图设置：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.imageSize,
                                callback: function (t) {
                                  e.$set(e.form, "imageSize", t);
                                },
                                expression: "form.imageSize",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: "original",
                                  },
                                },
                                [e._v("原图默认尺寸")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: "800x800",
                                  },
                                },
                                [e._v("800px×800px")],
                              ),
                            ],
                            1,
                          ),
                          t(
                            "el-checkbox",
                            {
                              staticStyle: {
                                "margin-left": "20px",
                              },
                              model: {
                                value: e.form.imageMd5,
                                callback: function (t) {
                                  e.$set(e.form, "imageMd5", t);
                                },
                                expression: "form.imageMd5",
                              },
                            },
                            [e._v("图片MD5值")],
                          ),
                          t(
                            "el-checkbox",
                            {
                              staticStyle: {
                                "margin-left": "10px",
                              },
                              model: {
                                value: e.form.videoUpload,
                                callback: function (t) {
                                  e.$set(e.form, "videoUpload", t);
                                },
                                expression: "form.videoUpload",
                              },
                            },
                            [e._v("搬运主图视频")],
                          ),
                        ],
                        1,
                      ),
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "margin-bottom": "16px",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "div",
                            {
                              staticStyle: {
                                display: "flex",
                                "align-items": "center",
                                "flex-shrink": "0",
                              },
                            },
                            [
                              t(
                                "el-tooltip",
                                {
                                  attrs: {
                                    content:
                                      "SKU过滤词：多个过滤词通过空格分开，过滤所有设置的词，目的：防止跨平台字符超出影响到搬家",
                                    placement: "top",
                                    effect: "light",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-question",
                                    staticStyle: {
                                      color: "#999",
                                      "font-size": "14px",
                                      "margin-right": "4px",
                                      cursor: "pointer",
                                    },
                                  }),
                                ],
                              ),
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#666",
                                    "font-size": "13px",
                                    "margin-right": "8px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("SKU过滤词：")],
                              ),
                              t("el-input", {
                                staticStyle: {
                                  width: "150px",
                                },
                                attrs: {
                                  size: "small",
                                  placeholder: "输入过滤词",
                                },
                                model: {
                                  value: e.form.skuFilter,
                                  callback: function (t) {
                                    e.$set(e.form, "skuFilter", t);
                                  },
                                  expression: "form.skuFilter",
                                },
                              }),
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#999",
                                    "font-size": "12px",
                                    "margin-left": "8px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("多个词空格隔开")],
                              ),
                            ],
                            1,
                          ),
                          t(
                            "div",
                            {
                              staticStyle: {
                                display: "flex",
                                "align-items": "center",
                                "margin-left": "30px",
                                "flex-shrink": "0",
                              },
                            },
                            [
                              t(
                                "el-tooltip",
                                {
                                  attrs: {
                                    content:
                                      "手动输入统一设置库存，只能输入整数",
                                    placement: "top",
                                    effect: "light",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-question",
                                    staticStyle: {
                                      color: "#999",
                                      "font-size": "14px",
                                      "margin-right": "4px",
                                      cursor: "pointer",
                                    },
                                  }),
                                ],
                              ),
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#666",
                                    "font-size": "13px",
                                    "margin-right": "8px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("库存设置：")],
                              ),
                              t("el-input", {
                                staticStyle: {
                                  width: "100px",
                                },
                                attrs: {
                                  size: "small",
                                },
                                on: {
                                  input: e.handleStockInput,
                                },
                                model: {
                                  value: e.form.stock,
                                  callback: function (t) {
                                    e.$set(e.form, "stock", t);
                                  },
                                  expression: "form.stock",
                                },
                              }),
                            ],
                            1,
                          ),
                        ],
                      ),
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "margin-bottom": "16px",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "1.不填写商品编码\n2.采集商品ID设置商品编码：平台+商品宝贝链接ID\n3.商品编码默认为货号（属性）：商品属性里面的货号",
                                placement: "top",
                                effect: "light",
                              },
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-question",
                                staticStyle: {
                                  color: "#999",
                                  "font-size": "14px",
                                  "margin-right": "4px",
                                  cursor: "pointer",
                                },
                              }),
                            ],
                          ),
                          t(
                            "span",
                            {
                              staticStyle: {
                                color: "#666",
                                "font-size": "13px",
                                "margin-right": "8px",
                                "white-space": "nowrap",
                              },
                            },
                            [e._v("商品编码：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.productCode,
                                callback: function (t) {
                                  e.$set(e.form, "productCode", t);
                                },
                                expression: "form.productCode",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: "1",
                                  },
                                },
                                [e._v("不填写商品编码")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: "2",
                                  },
                                },
                                [e._v("采集商品ID设置商品编码")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: "3",
                                  },
                                },
                                [e._v("商品编码默认货号(宝贝属性)")],
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "margin-bottom": "16px",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "1.获取后台的图片空间接口，\n2.新增图片位置需去商家后台新增。",
                                placement: "top",
                                effect: "light",
                              },
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-question",
                                staticStyle: {
                                  color: "#999",
                                  "font-size": "14px",
                                  "margin-right": "4px",
                                  cursor: "pointer",
                                },
                              }),
                            ],
                          ),
                          t(
                            "span",
                            {
                              staticStyle: {
                                color: "#666",
                                "font-size": "13px",
                                "margin-right": "8px",
                                "white-space": "nowrap",
                              },
                            },
                            [e._v("图片存储位置(图片空间)：")],
                          ),
                          t("el-cascader", {
                            staticStyle: {
                              width: "220px",
                            },
                            attrs: {
                              options: e.imageSaveFile,
                              props: {
                                value: "folderId",
                                label: "folderName",
                                children: "childrens",
                                emitPath: false,
                                checkStrictly: true,
                                expandTrigger: "hover",
                                showAllLevels: false,
                              },
                              size: "small",
                              placeholder: "请选择图片存储位置",
                            },
                            on: {
                              change: e.onFolderChange,
                            },
                            model: {
                              value: e.form.folderId,
                              callback: function (t) {
                                e.$set(e.form, "folderId", t);
                              },
                              expression: "form.folderId",
                            },
                          }),
                        ],
                        1,
                      ),
                      t(
                        "div",
                        {
                          staticStyle: {
                            display: "flex",
                            "align-items": "center",
                            "white-space": "nowrap",
                          },
                        },
                        [
                          t(
                            "div",
                            {
                              staticStyle: {
                                display: "flex",
                                "align-items": "center",
                                "flex-shrink": "0",
                              },
                            },
                            [
                              t(
                                "el-tooltip",
                                {
                                  attrs: {
                                    content: "设置运费承担方式",
                                    placement: "top",
                                    effect: "light",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-question",
                                    staticStyle: {
                                      color: "#999",
                                      "font-size": "14px",
                                      "margin-right": "4px",
                                      cursor: "pointer",
                                    },
                                  }),
                                ],
                              ),
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#666",
                                    "font-size": "13px",
                                    "margin-right": "8px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("邮寄方式：")],
                              ),
                              t(
                                "el-select",
                                {
                                  staticStyle: {
                                    width: "140px",
                                  },
                                  attrs: {
                                    size: "small",
                                  },
                                  model: {
                                    value: e.form.shipping_method,
                                    callback: function (t) {
                                      e.$set(e.form, "shipping_method", t);
                                    },
                                    expression: "form.shipping_method",
                                  },
                                },
                                [
                                  t("el-option", {
                                    attrs: {
                                      label: "买家承担运费",
                                      value: "buyer",
                                    },
                                  }),
                                  t("el-option", {
                                    attrs: {
                                      label: "卖家承担运费",
                                      value: "seller",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                          t(
                            "div",
                            {
                              staticStyle: {
                                display: "flex",
                                "align-items": "center",
                                "margin-left": "30px",
                                "flex-shrink": "0",
                              },
                            },
                            [
                              t(
                                "el-tooltip",
                                {
                                  attrs: {
                                    content: "选择商品上架方式",
                                    placement: "top",
                                    effect: "light",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-question",
                                    staticStyle: {
                                      color: "#999",
                                      "font-size": "14px",
                                      "margin-right": "4px",
                                      cursor: "pointer",
                                    },
                                  }),
                                ],
                              ),
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#666",
                                    "font-size": "13px",
                                    "margin-right": "8px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("上架方式：")],
                              ),
                              t(
                                "el-select",
                                {
                                  staticStyle: {
                                    width: "140px",
                                  },
                                  attrs: {
                                    size: "small",
                                  },
                                  model: {
                                    value: e.form.shelfMethod,
                                    callback: function (t) {
                                      e.$set(e.form, "shelfMethod", t);
                                    },
                                    expression: "form.shelfMethod",
                                  },
                                },
                                [
                                  t("el-option", {
                                    attrs: {
                                      label: "放入仓库",
                                      value: "warehouse",
                                    },
                                  }),
                                  t("el-option", {
                                    attrs: {
                                      label: "立即上架",
                                      value: "online",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                          t(
                            "div",
                            {
                              staticStyle: {
                                display: "flex",
                                "align-items": "center",
                                "margin-left": "30px",
                                "flex-shrink": "0",
                              },
                            },
                            [
                              t(
                                "el-tooltip",
                                {
                                  attrs: {
                                    content: "设置发货时效",
                                    placement: "top",
                                    effect: "light",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-question",
                                    staticStyle: {
                                      color: "#999",
                                      "font-size": "14px",
                                      "margin-right": "4px",
                                      cursor: "pointer",
                                    },
                                  }),
                                ],
                              ),
                              t(
                                "span",
                                {
                                  staticStyle: {
                                    color: "#666",
                                    "font-size": "13px",
                                    "margin-right": "8px",
                                    "white-space": "nowrap",
                                  },
                                },
                                [e._v("发货时效：")],
                              ),
                              t(
                                "el-radio-group",
                                {
                                  attrs: {
                                    size: "small",
                                  },
                                  model: {
                                    value: e.form.deliveryTime,
                                    callback: function (t) {
                                      e.$set(e.form, "deliveryTime", t);
                                    },
                                    expression: "form.deliveryTime",
                                  },
                                },
                                [
                                  t(
                                    "el-radio",
                                    {
                                      attrs: {
                                        label: "today",
                                      },
                                    },
                                    [e._v("今日发")],
                                  ),
                                  t(
                                    "el-radio",
                                    {
                                      staticStyle: {
                                        color: "#ff9800",
                                      },
                                      attrs: {
                                        label: "48h",
                                      },
                                    },
                                    [e._v("48小时")],
                                  ),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                          e.isDialog
                            ? t(
                                "el-button",
                                {
                                  staticStyle: {
                                    "margin-left": "20px",
                                  },
                                  attrs: {
                                    size: "small",
                                    type: "primary",
                                  },
                                  on: {
                                    click: e.handleSubmit,
                                  },
                                },
                                [e._v("批量搬家")],
                              )
                            : e._e(),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
              )
            : e._e(),
          e.isDialog
            ? t("div", [
                t(
                  "div",
                  {
                    staticStyle: {
                      "margin-top": "10px",
                    },
                  },
                  [
                    t("el-input", {
                      staticStyle: {
                        width: "100%",
                        border: "1px solid #ffe1bc",
                        background: "#fffbe6",
                      },
                      attrs: {
                        type: "textarea",
                        rows: 4,
                        resize: "vertical",
                        placeholder:
                          "请输入商品链接,一行一个(当前仅支持拼多多/京东/京东国际/1688/淘宝/天猫的链接上传淘宝，最多10个)",
                      },
                      model: {
                        value: e.collectUrls,
                        callback: function (t) {
                          e.collectUrls = t;
                        },
                        expression: "collectUrls",
                      },
                    }),
                    t("div", {
                      staticStyle: {
                        color: "#e4393c",
                        "font-size": "12px",
                        "margin-top": "4px",
                      },
                    }),
                  ],
                  1,
                ),
              ])
            : e._e(),
        ],
        1,
      ),
    ],
    1,
  );
}
var i = [];
import * as s from "./5250.js";
import * as a from "./2224.js";
require("./898.js");
import * as o from "./9131.js";
import * as l from "./3911.js";
import * as c from "./9547.js";
import * as u from "./8371.js";
import * as d from "./2388.js";
var p = {
  name: "SelectCateryTmall",
  components: {
    SelectCateryProduct: o.A,
    SelectCaterySearch: l.A,
    SelectCateryUser: c.A,
    SelectMoveConfig: u.A,
  },
  props: {
    platform: {
      type: String,
      default: "tmall",
    },
    productId: {
      type: String | Number,
      default: "",
    },
    isDialog: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      collectUrls: "",
      form: {
        type: 1,
        multiplier: 1,
        addition: 0,
        priceType: 2,
        brandType: "original",
        customBrand: "",
        customTitle: "",
        imageSize: "original",
        imageMd5: false,
        videoUpload: true,
        skuFilter: "",
        stock: "999",
        productCode: "1",
        folderId: "0",
        folderName: [],
        folderPath: "",
        shipping_method: "seller",
        shippingMethod: "seller",
        shelfMethod: "warehouse",
        deliveryTime: "today",
      },
      imageSaveFile: [
        {
          folderId: "0",
          folderName: "全部图片",
        },
      ],
      priceType: [
        {
          label: "保留角分",
          value: 2,
        },
        {
          label: "保留角",
          value: 1,
        },
        {
          label: "不保留角分",
          value: 0,
        },
      ],
      allPrice: 0,
      taobaoCollectData: {
        mainMedia: [],
      },
      productUrl: "",
      cardExpanded: false,
    };
  },
  computed: {
    isMoveConfigV2Enabled() {
      return d.A.enableMoveConfigV2;
    },
    isMoveConfigV1Enabled() {
      return !this.isMoveConfigV2Enabled;
    },
  },
  methods: {
    normalizeShippingMethod() {
      const e =
        this.form.shipping_method || this.form.shippingMethod || "seller";
      const t = e === "buyer" ? "buyer" : "seller";
      if (this.form.shipping_method !== t) {
        this.$set(this.form, "shipping_method", t);
      }
      if (this.form.shippingMethod !== t) {
        this.$set(this.form, "shippingMethod", t);
      }
    },
    handleStockInput(e) {
      this.form.stock = String(e).replace(/[^0-9]/g, "") || "0";
    },
    async handleSubmit() {
      let e = this.collectUrls.split("\n").filter((e) => e.trim() !== "");
      let t = e.map((e) => ({
        url: encodeURI(e),
        status: false,
        cardId: "",
      }));
      e = t;
      if (e && e.length > 0) {
        await s.default.setProductId(this.platform, e, "collectUrls");
        if (e && e.length > 0) {
          window.open(e[0].url);
        }
      }
    },
    onFolderChange(e) {
      this.getFolderName();
    },
    getFolderName() {
      function e(t, n, r = []) {
        for (const i of t) {
          const t = [...r, i.folderName];
          if (i.folderId === n) {
            return t;
          }
          if (i.childrens && i.childrens.length > 0) {
            const r = e(i.childrens, n, t);
            if (r) {
              return r;
            }
          }
        }
        return null;
      }
      const t = e(this.imageSaveFile, this.form.folderId);
      if (t && t.length > 0) {
        this.form.folderName = t;
        this.form.folderPath = t.join("/");
      } else {
        this.form.folderName = ["全部图片"];
        this.form.folderPath = "全部图片";
      }
    },
    handleCollect() {
      if (this.productUrl) {
        this.$message.info("采集功能开发中...");
      } else {
        this.$message.warning("请输入商品URL");
      }
    },
    handleReset() {
      this.productUrl = "";
      this.allPrice = 0;
      this.$message.success("已重置");
    },
    toggleCardExpand() {
      this.cardExpanded = !this.cardExpanded;
    },
    async getFolderList() {
      try {
        const e = await new Promise((e, t) => {
          (0, a.ML)({
            api: "mtop.taobao.picturecenter.console.dir.query",
            v: "1.0",
            data: {},
            method: "GET",
            jsonp: true,
            platform: "tmall",
            callback: (t) => {
              e(t);
            },
            error: (e) => {
              t(e);
            },
          });
        });
        if (!e || !e.state || !e.data || !e.data.dirs) {
          return;
        }
        const t = (e) => {
          const n = {
            folderId: String(e.id),
            folderName: e.name,
          };
          if (Array.isArray(e.children) && e.children.length > 0) {
            n.childrens = e.children.map(t);
          }
          return n;
        };
        const n = e.data.dirs;
        const r = Array.isArray(n.children) ? n.children.map(t) : [];
        this.imageSaveFile = [
          {
            folderId: "0",
            folderName: "全部图片",
          },
          ...r,
        ];
      } catch (e) {}
    },
  },
  async mounted() {
    if (this.isMoveConfigV2Enabled) {
      return;
    }
    if (this.isDialog) {
      this.cardExpanded = true;
    }
    this.getFolderList();
    const e = await s.default.getCateryData(this.platform || "tmall");
    if (e) {
      this.form = {
        ...this.form,
        ...e,
      };
    }
    this.normalizeShippingMethod();
    this.$forceUpdate();
    const t = () => {
      if (!this.taobaoCollectData || !this.taobaoCollectData.price) {
        return 0;
      }
      const e = Number(this.taobaoCollectData.price) || 0;
      const t = Number(this.form.multiplier) || 1;
      const n = Number(this.form.addition) || 0;
      let r = e + e * t + n;
      r =
        this.form.priceType === 2
          ? Number(r).toFixed(2)
          : this.form.priceType === 1
            ? Number(r).toFixed(1)
            : Math.round(r);
      return r;
    };
    this.allPrice = t();
    this.$watch(
      () => this.form,
      async () => {
        this.normalizeShippingMethod();
        this.allPrice = t();
        if (this.form.folderId && Array.isArray(this.imageSaveFile)) {
          localStorage.setItem(
            "tmallSelectCateryForm",
            JSON.stringify(this.form),
          );
          await s.default.setCateryData(this.platform || "tmall", this.form);
        }
      },
      {
        immediate: true,
        deep: true,
      },
    );
  },
};
var h = p;
import * as f from "./845.js";
var m = (0, f.A)(h, r, i, false, null, null, null);
var g = m.exports;

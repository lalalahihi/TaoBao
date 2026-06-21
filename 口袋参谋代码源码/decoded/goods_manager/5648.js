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
                                content: "SKU图是否上传",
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
                            [e._v("SKU图是否上传：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.skuUpload,
                                callback: function (t) {
                                  e.$set(e.form, "skuUpload", t);
                                },
                                expression: "form.skuUpload",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: true,
                                  },
                                },
                                [e._v("是")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: false,
                                  },
                                },
                                [e._v("否")],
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
                            "margin-left": "40px",
                            "flex-shrink": "0",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "选择是就是搬运主图视频（上传的视频需要审核时间）\n（1）如果搬家前审核完成工具会默认填充，\n（2）如果搬家前未审核完成(等待时长10s)，需搬完自行从图片空间选择填充。",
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
                            [e._v("搬运主图视频：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.videoUpload,
                                callback: function (t) {
                                  e.$set(e.form, "videoUpload", t);
                                },
                                expression: "form.videoUpload",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: true,
                                  },
                                },
                                [e._v("是")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: false,
                                  },
                                },
                                [e._v("否")],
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
                            "margin-left": "40px",
                            "flex-shrink": "0",
                          },
                        },
                        [
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "SKU过滤词：多个过滤词通过空格分开，过滤所有设置的词，\n目的：防止跨平台字符超出影响到搬家",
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
                            [e._v("图片MD5值：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.md5Value,
                                callback: function (t) {
                                  e.$set(e.form, "md5Value", t);
                                },
                                expression: "form.md5Value",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: true,
                                  },
                                },
                                [e._v("是")],
                              ),
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: false,
                                  },
                                },
                                [e._v("否")],
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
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
                                      "SKU过滤词：多个过滤词通过空格分开，过滤所有设置的词，\n目的：防止跨平台字符超出影响到搬家",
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
                                [e._v("sku处理：")],
                              ),
                              t("el-input", {
                                staticStyle: {
                                  width: "120px",
                                },
                                attrs: {
                                  size: "small",
                                  placeholder: "sku过滤词",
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
                                [e._v("多个词空格隔")],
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
                                    content: "手动输入统一设置库存\n",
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
                                  width: "80px",
                                },
                                attrs: {
                                  size: "small",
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
                                  "所有的sku规格价格通过该设置，统一调整(淘宝：无单买价时，单买价是拼单价的1.2倍+1；)",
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
                                value: e.form.priceTypes,
                                callback: function (t) {
                                  e.$set(e.form, "priceTypes", t);
                                },
                                expression: "form.priceTypes",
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
                                value: e.form.priceTypes,
                                callback: function (t) {
                                  e.$set(e.form, "priceTypes", t);
                                },
                                expression: "form.priceTypes",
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
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "1.不填写商品编码\n2.上家宝贝ID设置商品编码：平台+商品宝贝链接ID\n3.商品编码默认为货号（属性）：商品属性里面的货号",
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
                                [e._v("上家宝贝ID设置商品编码")],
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
                                [e._v(" 商品编码默认为货号(宝贝属性)")],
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
                                  "1.不填写商规格编码\n2.规格编码-sku规格拼接：表格里商品规格的sku类型拼接",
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
                            [e._v("规格编码：")],
                          ),
                          t(
                            "el-radio-group",
                            {
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: e.form.specCode,
                                callback: function (t) {
                                  e.$set(e.form, "specCode", t);
                                },
                                expression: "form.specCode",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  staticStyle: {
                                    color: "#ff9800",
                                  },
                                  attrs: {
                                    label: "0",
                                  },
                                },
                                [e._v("不填写规格编码")],
                              ),
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: "1",
                                  },
                                },
                                [e._v("规格编码=sku规格拼接")],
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
                                      "调用店铺后台设置的运费模板\n新增运费模板，需到后台店铺设置",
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
                                [e._v("运费模板：")],
                              ),
                              t(
                                "el-select",
                                {
                                  staticStyle: {
                                    width: "140px",
                                  },
                                  attrs: {
                                    size: "small",
                                    clear: "",
                                  },
                                  model: {
                                    value: e.form.freightTemplate,
                                    callback: function (t) {
                                      e.$set(e.form, "freightTemplate", t);
                                    },
                                    expression: "form.freightTemplate",
                                  },
                                },
                                e._l(e.templateList, function (e) {
                                  return t("el-option", {
                                    key: e.value,
                                    attrs: {
                                      label: e.text,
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
                                      "（1）当日发货\n（2）24小时\n（3）48小时\n设置完后默认缓存生效",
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
                                e._l(e.tmDeliveryTime, function (n) {
                                  return t(
                                    "el-radio",
                                    {
                                      key: n.type,
                                      style: n.style ? n.style : "",
                                      attrs: {
                                        label: n.type,
                                      },
                                    },
                                    [e._v(" " + e._s(n.value) + " ")],
                                  );
                                }),
                                1,
                              ),
                              e.form.deliveryTime == "4" ||
                              e.form.deliveryTime === 4
                                ? [
                                    t(
                                      "span",
                                      {
                                        staticStyle: {
                                          color: "#666",
                                          "font-size": "13px",
                                          padding: "0 8px",
                                          "white-space": "nowrap",
                                        },
                                      },
                                      [e._v("最迟")],
                                    ),
                                    t("el-input", {
                                      staticStyle: {
                                        width: "84px",
                                      },
                                      attrs: {
                                        size: "small",
                                        placeholder: "最长15天",
                                        min: "1",
                                        max: "15",
                                      },
                                      model: {
                                        value: e.form.freightvalue,
                                        callback: function (t) {
                                          e.$set(e.form, "freightvalue", t);
                                        },
                                        expression: "form.freightvalue",
                                      },
                                    }),
                                    t(
                                      "span",
                                      {
                                        staticStyle: {
                                          "margin-left": "4px",
                                          color: "#666",
                                        },
                                      },
                                      [e._v("天")],
                                    ),
                                  ]
                                : e._e(),
                            ],
                            2,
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
                                    content: "上架方式",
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
                                      label: "保存到草稿箱",
                                      value: "保存到草稿箱",
                                    },
                                  }),
                                ],
                                1,
                              ),
                              e.isDialog
                                ? t(
                                    "el-button",
                                    {
                                      staticStyle: {
                                        "margin-left": "10px",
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
import * as a from "./5282.js";
require("./898.js");
import * as o from "./9131.js";
import * as l from "./3911.js";
import * as c from "./9547.js";
import * as u from "./8371.js";
import * as d from "./2388.js";
var p = {
  name: "SelectCatery",
  components: {
    SelectCateryProduct: o.A,
    SelectCaterySearch: l.A,
    SelectCateryUser: c.A,
    SelectMoveConfig: u.A,
  },
  props: {
    platform: {
      type: String,
      default: "taobao",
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
      templateList: [],
      collectUrls: "",
      form: {
        multiplier: 1,
        addition: 0,
        skuUpload: true,
        videoUpload: true,
        md5Value: false,
        skuFilter: "",
        stock: "999",
        folderId: "0",
        folderName: [],
        productCode: "1",
        specCode: "none",
        freightTemplate: "",
        freightvalue: "",
        deliveryTime: "2",
        shelfMethod: "保存到草稿箱",
        priceTypes: "1",
        priceType: 2,
      },
      tmDeliveryTime: [
        {
          type: "1",
          value: "今日发",
        },
        {
          type: "2",
          value: "24小时",
        },
        {
          type: "3",
          value: "48小时",
        },
        {
          type: "4",
          value: "48小时后",
        },
      ],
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
    async getCostTemplate() {
      let e = await new Promise((e, t) => {
        window.$.ajax({
          type: "GET",
          url: "https://adpmanager.taobao.com/user/template_list.htm?currency=&toolAuth=cm-tool-manage",
          dataType: "text",
          xhrFields: {
            withCredentials: true,
          },
          success: function (n, r, i) {
            if (
              i &&
              (i.status === 302 ||
                (typeof i.getResponseHeader === "function" &&
                  i.getResponseHeader("Location")))
            ) {
              const n = i.getResponseHeader && i.getResponseHeader("Location");
              if (n) {
                fetch(n, {
                  method: "GET",
                  credentials: "include",
                })
                  .then((e) => {
                    if (!e.ok) {
                      throw new Error(`重定向后获取失败: ${e.status}`);
                    }
                    return e.text();
                  })
                  .then((t) => {
                    e({
                      data: t,
                    });
                  })
                  .catch(t);
                return;
              }
            }
            e({
              data: n,
            });
          },
          error: function (n, r, i) {
            if (n && n.status === 302 && n.getResponseHeader("Location")) {
              const r = n.getResponseHeader("Location");
              fetch(r, {
                method: "GET",
                credentials: "include",
              })
                .then((e) => {
                  if (!e.ok) {
                    throw new Error(`重定向后获取失败: ${e.status}`);
                  }
                  return e.text();
                })
                .then((t) => {
                  e({
                    data: t,
                  });
                })
                .catch(t);
            } else {
              t(i);
            }
          },
        });
      });
      let t = new DOMParser().parseFromString(e.data, "text/html");
      let n = [...t.querySelectorAll("script")].find((e) =>
        e.innerHTML.includes("listData"),
      );
      let r = new Function(`${n.innerHTML} \n return listData;`)();
      let i = r.allData.tables.map((e) => ({
        text: e.title.name,
        value: Number(e.templateId),
      }));
      this.templateList = i || [];
    },
    fillKeywordAndSearch(e, t = 30, n = 200) {
      let r = 0;
      function i() {
        const s = $(".general-category-searchwrap-header .header-search input");
        if (s && s.length > 0) {
          s.focus();
          s.val(e);
          s[0].setAttribute("value", e);
          const t = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype,
            "value",
          ).set;
          t.call(s[0], e);
          s[0].dispatchEvent(
            new Event("input", {
              bubbles: true,
            }),
          );
          s[0].dispatchEvent(
            new Event("change", {
              bubbles: true,
            }),
          );
          s.trigger("input");
          s.trigger("change");
          setTimeout(() => {
            const e = $.Event("keydown", {
              keyCode: 13,
              which: 13,
            });
            s.trigger(e);
            const t = new KeyboardEvent("keydown", {
              key: "Enter",
              code: "Enter",
              keyCode: 13,
              which: 13,
              bubbles: true,
            });
            s[0].dispatchEvent(t);
            setTimeout(() => {
              let t = 0;
              const n = 20;
              async function r() {
                const i = $(
                  ".sell-component-general-category-result-cate-path",
                );
                if (i && i.length > 0) {
                  i.click();
                  try {
                    var s = $(
                      ".sell-component-general-category-result-cate-path",
                    ).text();
                    s.split(">")[s.split(">").length - 1];
                  } catch (e) {
                    alert("请选择类目！");
                  }
                } else if (t < n) {
                  t++;
                  setTimeout(r, 300);
                }
              }
              r();
            }, 120);
          }, 100);
        } else if (r < t) {
          r++;
          setTimeout(i, n);
        } else {
          const e = "未找到关键词输入框，回填失败，已重试" + t + "次";
          if (window.ELEMENT && window.ELEMENT.Message) {
            window.ELEMENT.Message.error(e);
          } else if (window.ElMessage) {
            window.ElMessage.error(e);
          }
        }
      }
      if (document.readyState === "complete") {
        i();
      } else {
        window.addEventListener("load", i);
      }
    },
    async getCateDatas(e) {
      return new Promise((t, n) => {
        const r = `https://item.upload.taobao.com/router/asyncOpt.htm?optType=categorySearch&fromSmart=true&keyword=${encodeURIComponent(e)}`;
        if (window.$ && typeof window.$.ajax === "function") {
          window.$.ajax({
            url: r,
            type: "GET",
            dataType: "json",
            xhrFields: {
              withCredentials: true,
            },
            crossDomain: false,
            success: function (e) {
              t(e);
            },
            error: function (e, t, r) {
              n(r);
            },
          });
        } else {
          fetch(r, {
            method: "GET",
            credentials: "include",
          })
            .then((e) => e.json())
            .then((e) => t(e))
            .catch((e) => {
              n(e);
            });
        }
      });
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
        let e = window.location.origin;
        const t = await a.au.getCurrentCookies(e);
        let n = "";
        if (t && t.length > 0) {
          n = t.find((e) => e.name === "_tb_token_")?.value;
        }
        if (!n) {
          return;
        }
        let r =
          "https://stream.taobao.com/api/get_folders.api?_input_charset=utf-8&parentFolderId=&sort=0&appkey=tu&_tb_token_=" +
          n;
        if (window.$ && typeof window.$.ajax === "function") {
          await new Promise((e, t) => {
            window.$.ajax({
              url: r,
              type: "GET",
              xhrFields: {
                withCredentials: true,
              },
              dataType: "json",
              crossDomain: true,
              success: function (t) {
                if (t && t.object) {
                  if (Array.isArray(t.object.childrens)) {
                    function n(e) {
                      if (Array.isArray(e)) {
                        for (let t = e.length - 1; t >= 0; t--) {
                          const r = e[t];
                          if (Array.isArray(r.childrens)) {
                            if (r.childrens.length === 0) {
                              delete r.childrens;
                            } else {
                              n(r.childrens);
                              if (
                                Array.isArray(r.childrens) &&
                                r.childrens.length === 0
                              ) {
                                delete r.childrens;
                              }
                            }
                          }
                        }
                      }
                    }
                    const r = JSON.parse(JSON.stringify(t.object.childrens));
                    n(r);
                    this.imageSaveFile = [
                      {
                        folderId: "0",
                        folderName: "全部图片",
                      },
                      ...r,
                    ];
                  } else {
                    this.imageSaveFile = [
                      {
                        folderId: "0",
                        folderName: "全部图片",
                      },
                    ];
                    this.form.folderId = "0";
                    this.form.folderName = "";
                  }
                }
                e(t);
              }.bind(this),
              error: function (n, r, i) {
                this.$message.warning("通过ajax获取图片文件夹失败，正在重试…");
                window.$.ajax({
                  url: n.responseURL || n.url,
                  type: "GET",
                  dataType: "json",
                  xhrFields: {
                    withCredentials: true,
                  },
                  crossDomain: true,
                  success: function (t) {
                    if (t && t.object && Array.isArray(t.object.childrens)) {
                      function n(e) {
                        if (Array.isArray(e)) {
                          for (let t = e.length - 1; t >= 0; t--) {
                            const r = e[t];
                            if (Array.isArray(r.childrens)) {
                              if (r.childrens.length === 0) {
                                delete r.childrens;
                              } else {
                                n(r.childrens);
                                if (
                                  Array.isArray(r.childrens) &&
                                  r.childrens.length === 0
                                ) {
                                  delete r.childrens;
                                }
                              }
                            }
                          }
                        }
                      }
                      const r = JSON.parse(JSON.stringify(t.object.childrens));
                      n(r);
                      this.imageSaveFile = [
                        {
                          folderId: "0",
                          folderName: "全部图片",
                        },
                        ...r,
                      ];
                    } else {
                      this.imageSaveFile = [
                        {
                          folderId: "0",
                          folderName: "全部图片",
                        },
                      ];
                      this.form.folderId = "0";
                      this.form.folderName = "";
                    }
                    e(t);
                  }.bind(this),
                  error: function (e, n, r) {
                    this.$message.warning(
                      "通过ajax二次获取图片文件夹依然失败，使用默认设置",
                    );
                    t(r);
                  }.bind(this),
                });
              }.bind(this),
            });
          });
          return;
        }
        let i = await fetch(r);
        if (!i.ok) {
          throw new Error(`HTTP error! status: ${i.status}`);
        }
        let s = await i.json();
        if (s && s.childrens) {
          this.imageSaveFile = s;
        }
      } catch (e) {
        this.$message.warning("获取图片文件夹失败，使用默认设置");
      }
    },
    validateFreightTemplate() {
      if (!this.templateList || this.templateList.length === 0) {
        return;
      }
      if (!this.form.freightTemplate) {
        this.form.freightTemplate = this.templateList[0].value;
        return;
      }
      const e = this.templateList.some(
        (e) => e.value === this.form.freightTemplate,
      );
      if (!e) {
        const e = this.templateList.find(
          (e) =>
            e.text.includes("全国包邮") ||
            e.text.includes("包邮") ||
            e.text.toLowerCase().includes("free"),
        );
        if (e) {
          this.form.freightTemplate = e.value;
          this.$message.warning(
            `之前的运费模板已删除，已自动切换为"${e.text}"`,
          );
        } else {
          this.form.freightTemplate = this.templateList[0].value;
          this.$message.warning(
            `之前的运费模板已删除，已自动切换为"${this.templateList[0].text}"`,
          );
        }
      }
    },
    validateFolderId() {
      if (!this.imageSaveFile || this.imageSaveFile.length === 0) {
        return;
      }
      if (!this.form.folderId) {
        this.form.folderId = "0";
        this.form.folderName = ["全部图片"];
        return;
      }
      const e = (t, n) => {
        for (const r of t) {
          if (r.folderId === n) {
            return true;
          }
          if (r.childrens && r.childrens.length > 0 && e(r.childrens, n)) {
            return true;
          }
        }
        return false;
      };
      const t = e(this.imageSaveFile, this.form.folderId);
      if (t) {
        if (!this.form.folderName || this.form.folderName.length === 0) {
          this.getFolderName();
        }
      } else {
        this.form.folderId = "0";
        this.form.folderName = ["全部图片"];
        this.$message.warning(
          '之前选择的图片文件夹已删除，已自动切换为"全部图片"',
        );
      }
    },
  },
  async mounted() {
    if (this.isMoveConfigV2Enabled) {
      return;
    }
    if (this.isDialog) {
      this.cardExpanded = true;
    }
    await this.getCostTemplate();
    await this.getFolderList();
    const e = await s.default.getCateryData(this.platform || "taobao");
    if (e && typeof e === "object" && !Array.isArray(e)) {
      if (e.priceTypes == null) {
        e.priceTypes = 1;
      }
      this.form = {
        ...this.form,
        ...e,
      };
      this.form.freightTemplate &&= Number(this.form.freightTemplate);
    }
    this.validateFreightTemplate();
    this.validateFolderId();
    this.$watch(
      () => this.form,
      async () => {
        if (this.form.folderId && Array.isArray(this.imageSaveFile)) {
          localStorage.setItem(
            "taobaoSelectCateryForm",
            JSON.stringify(this.form),
          );
          await s.default.setCateryData(this.platform || "taobao", this.form);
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

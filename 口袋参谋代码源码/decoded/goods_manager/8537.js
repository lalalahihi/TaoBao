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
                                  "popper-class": "jd-folder-cascader-popper",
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
                                  on: {
                                    change: e.onFreightTemplateChange,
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
                                    key: e.id,
                                    attrs: {
                                      label: e.templateName,
                                      value: e.id,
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
require("./5282.js");
require("./898.js");
import * as a from "./9131.js";
import * as o from "./3911.js";
import * as l from "./9547.js";
import * as c from "./8371.js";
require("./2340.js");
import * as u from "./7011.js";
import * as d from "./2388.js";
var p = {
  name: "JdSelectCatery",
  components: {
    SelectCateryProduct: a.A,
    SelectCaterySearch: o.A,
    SelectCateryUser: l.A,
    SelectMoveConfig: c.A,
  },
  props: {
    platform: {
      type: String,
      default: "jd",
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
        freightTemplateName: "默认模版",
        freightvalue: "",
        deliveryTime: "2",
        shelfMethod: "保存到草稿箱",
        priceType: 2,
      },
      tmDeliveryTime: [
        {
          type: "1",
          value: "当日发货",
        },
        {
          type: "2",
          value: "24小时发货",
        },
        {
          type: "3",
          value: "48小时发货",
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
      try {
        const e = await (0, u.uv)({
          appId: "JJZ621CAGWRTEBI2Q0FH",
          api: "dsm.seller.delivery.center.FreightTemplateDsmService.queryFreightList",
          v: "1.0",
          body: {},
          headers: {
            referer:
              "https://shop.jd.com/jdm/trade/delivery/freightTemplate/TempList",
            origin: "https://shop.jd.com",
            "x-requested-with": "XMLHttpRequest",
            "sec-ch-ua":
              '"Microsoft Edge";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
            "sec-ch-ua-mobile": "?0",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-site",
          },
          baseUrl: "https://sff.jd.com/api",
          options: {
            signAppId: "0248a",
            signVersion: "ParamsSign_4",
            cookieUrl: "https://shop.jd.com/",
            timeout: 15000,
            retryCount: 3,
          },
        });
        if (e?.data && Array.isArray(e.data)) {
          this.templateList = e.data.map((e) => ({
            id: String(e.id || e.templateId),
            templateName: e.templateName || e.name || `模版${e.id}`,
          }));
        } else {
          this.templateList = [];
        }
      } catch (e) {
        this.templateList = [];
      }
    },
    onFolderChange(e) {
      this.getFolderName();
    },
    onFreightTemplateChange(e) {
      const t = this.templateList.find((t) => t.id === e);
      if (t) {
        this.form.freightTemplateName = t.templateName;
      }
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
    transformFolderData(e) {
      if (e && Array.isArray(e)) {
        return e.map((e) => {
          const t = {
            folderId: String(e.cateId),
            folderName: e.cateName,
          };
          if (e.cateList && e.cateList.length > 0) {
            t.childrens = this.transformFolderData(e.cateList);
          }
          return t;
        });
      } else {
        return [];
      }
    },
    checkFolderExists(e, t) {
      if (!e || !Array.isArray(e)) {
        return false;
      }
      for (const n of e) {
        if (n.folderId === t) {
          return true;
        }
        if (n.childrens && this.checkFolderExists(n.childrens, t)) {
          return true;
        }
      }
      return false;
    },
    async getFolderList() {
      try {
        const e = await (0, u.uv)({
          appId: "YYGSNPYN2EN5LVUEWU4Y",
          api: "dsm.media.image.imageCategoryService.getCategory",
          v: "1.0",
          body: {
            accessContext: {
              source: "web",
            },
            parentCateId: 0,
          },
          headers: {
            referer: "https://imgzone.shop.jd.com/",
            origin: "https://imgzone.shop.jd.com",
            "x-referer-page": "https://imgzone.shop.jd.com/",
            "x-rp-client": "h5_1.0.0",
            "sec-ch-ua":
              '"Microsoft Edge";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
            "sec-ch-ua-mobile": "?0",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "same-site",
          },
          baseUrl: "https://sff.jd.com/api",
          options: {
            signAppId: "0248a",
            signVersion: "ParamsSign_4",
            cookieUrl: "https://shop.jd.com/",
            timeout: 15000,
            retryCount: 3,
          },
        });
        if (e?.data && Array.isArray(e.data)) {
          const t = this.transformFolderData(e.data);
          this.imageSaveFile = [
            {
              folderId: "0",
              folderName: "全部图片",
            },
            ...t,
          ];
        }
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
    const e = await s.default.getCateryData(this.platform || "jd");
    await Promise.all([this.getCostTemplate(), this.getFolderList()]);
    if (e && typeof e === "object" && !Array.isArray(e)) {
      const { freightTemplate: t, folderId: n, ...r } = e;
      this.form = {
        ...this.form,
        ...r,
      };
      if (e.freightTemplate && this.templateList.length > 0) {
        const t = String(e.freightTemplate);
        const n = this.templateList.find((e) => e.id === t);
        if (n) {
          this.form.freightTemplate = t;
          this.form.freightTemplateName = n.templateName;
        } else {
          this.form.freightTemplate = this.templateList[0].id;
          this.form.freightTemplateName = this.templateList[0].templateName;
        }
      } else if (this.templateList.length > 0) {
        this.form.freightTemplate = this.templateList[0].id;
        this.form.freightTemplateName = this.templateList[0].templateName;
      }
      if (e.folderId && e.folderId !== "0" && this.imageSaveFile.length > 0) {
        const t = String(e.folderId);
        const n = this.checkFolderExists(this.imageSaveFile, t);
        this.form.folderId = n ? t : this.imageSaveFile[0].folderId;
      }
    } else if (this.templateList.length > 0) {
      this.form.freightTemplate = this.templateList[0].id;
      this.form.freightTemplateName = this.templateList[0].templateName;
    }
    this.$nextTick(() => {
      this.$watch(
        () => this.form,
        async () => {
          if (this.form.folderId && Array.isArray(this.imageSaveFile)) {
            localStorage.setItem(
              "jdSelectCateryForm",
              JSON.stringify(this.form),
            );
            await s.default.setCateryData(this.platform || "jd", this.form);
          }
        },
        {
          deep: true,
        },
      );
    });
  },
};
var h = p;
import * as f from "./845.js";
var m = (0, f.A)(h, r, i, false, null, "73dd5094", null);
var g = m.exports;

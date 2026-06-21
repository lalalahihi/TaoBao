require.d(exports, {
  default: function () {
    return m;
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
                                    value: e.form.shippingMethod,
                                    callback: function (t) {
                                      e.$set(e.form, "shippingMethod", t);
                                    },
                                    expression: "form.shippingMethod",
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
                                      label: "保存草稿",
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
                                      attrs: {
                                        label: "1",
                                      },
                                    },
                                    [e._v("24小时发")],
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
require("./5282.js");
require("./898.js");
import * as a from "./9131.js";
import * as o from "./3911.js";
import * as l from "./9547.js";
import * as c from "./8371.js";
import * as u from "./2388.js";
var d = {
  name: "SelectCateryKuaiShou",
  components: {
    SelectCateryProduct: a.A,
    SelectCaterySearch: o.A,
    SelectCateryUser: l.A,
    SelectMoveConfig: c.A,
  },
  props: {
    platform: {
      type: String,
      default: "kuaishou",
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
        imageSize: "original",
        imageMd5: false,
        videoUpload: true,
        skuFilter: "",
        stock: "999",
        productCode: "1",
        folderId: "0",
        folderName: [],
        folderPath: "",
        freightTemplateList: [],
        freightTemplateId: "",
        freightTemplateName: "",
        freightTemplateObj: {},
        shelfMethod: "warehouse",
        deliveryTime: "2",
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
      return u.A.enableMoveConfigV2;
    },
    isMoveConfigV1Enabled() {
      return !this.isMoveConfigV2Enabled;
    },
  },
  methods: {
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
    async getFreightTemplate() {
      const e =
        "https://s.kwaixiaodian.com/rest/pc/product/manage/item/publish/asyncOpt?asyncOpt=asyncExpressTemplateListQuery";
      const t = {
        limit: 100,
        model: "add",
        step: 1,
        offset: 0,
        keyword: "",
      };
      if (window.$ && typeof window.$.ajax === "function") {
        await new Promise((n, r) => {
          window.$.ajax({
            url: e,
            type: "POST",
            data: t,
            xhrFields: {
              withCredentials: true,
            },
            dataType: "json",
            crossDomain: true,
            success: function (e) {
              if (e && e.object) {
                this.freightTemplateList = e.object;
              }
              n(e);
            }.bind(this),
            error: function (e, t, n) {}.bind(this),
          });
        });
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
    const e = await s.default.getCateryData(this.platform || "kuaishou");
    if (e) {
      this.form = {
        ...this.form,
        ...e,
      };
    }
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
        this.allPrice = t();
        if (this.form.folderId && Array.isArray(this.imageSaveFile)) {
          localStorage.setItem(
            "kuaishouSelectCateryForm",
            JSON.stringify(this.form),
          );
          await s.default.setCateryData(this.platform || "kuaishou", this.form);
        }
      },
      {
        immediate: true,
        deep: true,
      },
    );
  },
};
var p = d;
import * as h from "./845.js";
var f = (0, h.A)(p, r, i, false, null, null, null);
var m = f.exports;

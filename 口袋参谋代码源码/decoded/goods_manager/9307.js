require.d(exports, {
  A: function () {
    return x;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "kd-dialog",
    {
      attrs: {
        visible: e.visible,
        width: "860px",
        "show-footer": true,
        "destroy-on-close": true,
        "custom-class": e.dialogCustomClass,
      },
      on: {
        "update:visible": e.handleClose,
        open: e.onOpen,
      },
    },
    [
      t(
        "div",
        {
          staticClass: "dialog-header",
          attrs: {
            slot: "title",
          },
          slot: "title",
        },
        [
          t(
            "span",
            {
              staticClass: "dialog-title",
            },
            [e._v("编辑配置 · " + e._s(e.title || ""))],
          ),
        ],
      ),
      t(
        "div",
        {
          staticClass: "mced-body-scroll",
        },
        [
          e.loadingConfig
            ? t(
                "div",
                {
                  directives: [
                    {
                      name: "loading",
                      rawName: "v-loading",
                      value: true,
                      expression: "true",
                    },
                  ],
                  staticClass: "mced-loading",
                },
                [t("span", [e._v("正在加载配置与平台数据...")])],
              )
            : e._e(),
          e.loadingConfig
            ? e._e()
            : t(
                "div",
                {
                  staticClass: "mced-header",
                },
                [
                  t(
                    "el-tag",
                    {
                      attrs: {
                        type: "info",
                        size: "small",
                      },
                    },
                    [e._v(e._s(e.getPlatformLabel(e.platform)))],
                  ),
                  t(
                    "span",
                    {
                      staticClass: "mced-header__title",
                    },
                    [e._v(e._s(e.title))],
                  ),
                ],
                1,
              ),
          e.loadingConfig
            ? e._e()
            : t("move-public-config", {
                attrs: {
                  platform: e.platform,
                  "external-value": e.externalFormData,
                  "freight-template-list": e.freightTemplateList,
                  "freight-supported": e.freightSupported,
                  "freight-error-msg": e.freightErrorMsg,
                  "image-space-tree": e.imageSpaceTree,
                  "delivery-time-list": e.deliveryTimeList,
                  "listing-method-list": e.listingMethodList,
                  "section-flags": e.editorSectionFlags,
                },
                on: {
                  change: e.onFormChange,
                },
              }),
        ],
        1,
      ),
      t(
        "div",
        {
          staticClass: "mced-footer",
          attrs: {
            slot: "footer",
          },
          slot: "footer",
        },
        [
          t(
            "el-button",
            {
              attrs: {
                size: "small",
              },
              on: {
                click: e.handleClose,
              },
            },
            [e._v("取消")],
          ),
          t(
            "el-button",
            {
              attrs: {
                size: "small",
                type: "primary",
                loading: e.saving,
              },
              on: {
                click: e.handleSave,
              },
            },
            [e._v("保存配置")],
          ),
        ],
        1,
      ),
    ],
  );
}
var i = [];
require("./4114.js");
var s = require("./1866.js");
function a() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticClass: "plugin-wrapper move-public-config",
    },
    [
      t(
        "el-form",
        {
          ref: "formRef",
          staticClass: "move-public-config__form",
          attrs: {
            model: e.formModel,
            "label-width": "130px",
            size: "small",
          },
        },
        [
          t(
            "div",
            {
              staticClass: "move-public-config__section",
            },
            [
              t(
                "div",
                {
                  staticClass: "move-public-config__section-title",
                },
                [e._v("公共配置")],
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "价格设置",
                  },
                },
                [
                  t(
                    "el-radio-group",
                    {
                      model: {
                        value: e.formModel.price_type,
                        callback: function (t) {
                          e.$set(e.formModel, "price_type", t);
                        },
                        expression: "formModel.price_type",
                      },
                    },
                    [
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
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
                        },
                        [e._v("券后价")],
                      ),
                    ],
                    1,
                  ),
                  t(
                    "span",
                    {
                      staticClass: "move-public-config__inline-label",
                    },
                    [e._v("乘")],
                  ),
                  t("el-input-number", {
                    staticClass: "move-public-config__num",
                    attrs: {
                      min: 0,
                      step: 0.1,
                      precision: 2,
                      "controls-position": "right",
                    },
                    model: {
                      value: e.formModel.price_multiplier,
                      callback: function (t) {
                        e.$set(e.formModel, "price_multiplier", t);
                      },
                      expression: "formModel.price_multiplier",
                    },
                  }),
                  t(
                    "span",
                    {
                      staticClass: "move-public-config__inline-label",
                    },
                    [e._v("加")],
                  ),
                  t("el-input-number", {
                    staticClass: "move-public-config__num",
                    attrs: {
                      step: 0.1,
                      precision: 2,
                      "controls-position": "right",
                    },
                    model: {
                      value: e.formModel.price_addition,
                      callback: function (t) {
                        e.$set(e.formModel, "price_addition", t);
                      },
                      expression: "formModel.price_addition",
                    },
                  }),
                  t(
                    "span",
                    {
                      staticClass: "move-public-config__hint",
                    },
                    [e._v("（减用负数）")],
                  ),
                  t(
                    "el-select",
                    {
                      staticClass: "move-public-config__select-sm",
                      attrs: {
                        "popper-append-to-body": false,
                        "popper-class": "move-public-config-popper",
                      },
                      model: {
                        value: e.formModel.price_decimal_mode,
                        callback: function (t) {
                          e.$set(e.formModel, "price_decimal_mode", t);
                        },
                        expression: "formModel.price_decimal_mode",
                      },
                    },
                    [
                      t("el-option", {
                        attrs: {
                          label: "保留角分",
                          value: 2,
                        },
                      }),
                      t("el-option", {
                        attrs: {
                          label: "保留角",
                          value: 1,
                        },
                      }),
                      t("el-option", {
                        attrs: {
                          label: "不保留角分",
                          value: 0,
                        },
                      }),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              e.platform === "pinduoduo"
                ? t(
                    "el-form-item",
                    {
                      attrs: {
                        label: "拼多多单买价",
                      },
                    },
                    [
                      t(
                        "div",
                        {
                          staticClass:
                            "move-public-config__row move-public-config__row--block",
                        },
                        [
                          t(
                            "el-radio-group",
                            {
                              model: {
                                value: e.formModel.pdd_single_buy_rule_type,
                                callback: function (t) {
                                  e.$set(
                                    e.formModel,
                                    "pdd_single_buy_rule_type",
                                    t,
                                  );
                                },
                                expression:
                                  "formModel.pdd_single_buy_rule_type",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: 1,
                                  },
                                },
                                [e._v("按比例加价")],
                              ),
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: 2,
                                  },
                                },
                                [e._v("固定加价")],
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                      e.formModel.pdd_single_buy_rule_type === 1
                        ? t(
                            "div",
                            {
                              staticClass: "move-public-config__row",
                            },
                            [
                              t(
                                "span",
                                {
                                  staticClass: "move-public-config__sub-label",
                                },
                                [e._v("加价比例")],
                              ),
                              t("el-input-number", {
                                staticClass: "move-public-config__num-sm",
                                attrs: {
                                  min: 0,
                                  max: 500,
                                  step: 1,
                                  precision: 0,
                                  "controls-position": "right",
                                },
                                model: {
                                  value: e.formModel.pdd_single_buy_percent,
                                  callback: function (t) {
                                    e.$set(
                                      e.formModel,
                                      "pdd_single_buy_percent",
                                      t,
                                    );
                                  },
                                  expression:
                                    "formModel.pdd_single_buy_percent",
                                },
                              }),
                              t(
                                "span",
                                {
                                  staticClass: "move-public-config__hint",
                                },
                                [
                                  e._v(
                                    "%（单买价 = 拼单价 × (1 + 比例÷100)，如 20 表示 ×1.2）",
                                  ),
                                ],
                              ),
                            ],
                            1,
                          )
                        : e._e(),
                      e.formModel.pdd_single_buy_rule_type === 2
                        ? t(
                            "div",
                            {
                              staticClass: "move-public-config__row",
                            },
                            [
                              t(
                                "span",
                                {
                                  staticClass: "move-public-config__sub-label",
                                },
                                [e._v("加价金额")],
                              ),
                              t("el-input-number", {
                                staticClass: "move-public-config__num-sm",
                                attrs: {
                                  min: 0,
                                  step: 0.01,
                                  precision: 2,
                                  "controls-position": "right",
                                },
                                model: {
                                  value: e.formModel.pdd_single_buy_fixed_yuan,
                                  callback: function (t) {
                                    e.$set(
                                      e.formModel,
                                      "pdd_single_buy_fixed_yuan",
                                      t,
                                    );
                                  },
                                  expression:
                                    "formModel.pdd_single_buy_fixed_yuan",
                                },
                              }),
                              t(
                                "span",
                                {
                                  staticClass: "move-public-config__hint",
                                },
                                [e._v("元（单买价 = 拼单价 + 金额）")],
                              ),
                            ],
                            1,
                          )
                        : e._e(),
                    ],
                  )
                : e._e(),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "类目设置",
                  },
                },
                [
                  t(
                    "el-radio-group",
                    {
                      model: {
                        value: e.formModel.category_type,
                        callback: function (t) {
                          e.$set(e.formModel, "category_type", t);
                        },
                        expression: "formModel.category_type",
                      },
                    },
                    [
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
                          },
                        },
                        [e._v("原商品类目")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 2,
                          },
                        },
                        [e._v("自定义类目")],
                      ),
                    ],
                    1,
                  ),
                  e.formModel.category_type === 2
                    ? t("el-input", {
                        staticClass: "move-public-config__block-input",
                        attrs: {
                          placeholder: "请输入完整类目名称",
                          clearable: "",
                        },
                        model: {
                          value: e.formModel.category_custom_name,
                          callback: function (t) {
                            e.$set(e.formModel, "category_custom_name", t);
                          },
                          expression: "formModel.category_custom_name",
                        },
                      })
                    : e._e(),
                ],
                1,
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "品牌设置",
                  },
                },
                [
                  t(
                    "el-radio-group",
                    {
                      model: {
                        value: e.formModel.brand_type,
                        callback: function (t) {
                          e.$set(e.formModel, "brand_type", t);
                        },
                        expression: "formModel.brand_type",
                      },
                    },
                    [
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
                          },
                        },
                        [e._v("默认原品牌")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 2,
                          },
                        },
                        [e._v("不要品牌")],
                      ),
                      t(
                        "el-radio",
                        {
                          staticClass: "move-public-config__radio-with-help",
                          attrs: {
                            label: 3,
                          },
                        },
                        [
                          t("span", [e._v("固定其他")]),
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content: "默认选中 其他相关的品牌",
                                placement: "top",
                              },
                            },
                            [
                              t("i", {
                                staticClass:
                                  "el-icon-question move-public-config__help-icon",
                                on: {
                                  click: function (e) {
                                    e.stopPropagation();
                                    e.preventDefault();
                                  },
                                },
                              }),
                            ],
                          ),
                        ],
                        1,
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 4,
                          },
                        },
                        [e._v("自定义品牌")],
                      ),
                    ],
                    1,
                  ),
                  e.formModel.brand_type === 4
                    ? t("el-input", {
                        staticClass: "move-public-config__block-input",
                        attrs: {
                          placeholder: "自定义品牌名",
                          clearable: "",
                        },
                        model: {
                          value: e.formModel.brand_custom_name,
                          callback: function (t) {
                            e.$set(e.formModel, "brand_custom_name", t);
                          },
                          expression: "formModel.brand_custom_name",
                        },
                      })
                    : e._e(),
                ],
                1,
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "标题设置",
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("过滤词")],
                      ),
                      t("el-input", {
                        staticStyle: {
                          width: "220px",
                        },
                        attrs: {
                          placeholder: "多个过滤词空格分隔",
                          clearable: "",
                        },
                        model: {
                          value: e.formModel.title_filter_words,
                          callback: function (t) {
                            e.$set(e.formModel, "title_filter_words", t);
                          },
                          expression: "formModel.title_filter_words",
                        },
                      }),
                    ],
                    1,
                  ),
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("前缀")],
                      ),
                      t("el-input", {
                        staticStyle: {
                          width: "220px",
                        },
                        attrs: {
                          clearable: "",
                        },
                        model: {
                          value: e.formModel.title_prefix,
                          callback: function (t) {
                            e.$set(e.formModel, "title_prefix", t);
                          },
                          expression: "formModel.title_prefix",
                        },
                      }),
                    ],
                    1,
                  ),
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("后缀")],
                      ),
                      t("el-input", {
                        staticStyle: {
                          width: "220px",
                        },
                        attrs: {
                          clearable: "",
                        },
                        model: {
                          value: e.formModel.title_suffix,
                          callback: function (t) {
                            e.$set(e.formModel, "title_suffix", t);
                          },
                          expression: "formModel.title_suffix",
                        },
                      }),
                    ],
                    1,
                  ),
                ],
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "主图设置",
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("尺寸")],
                      ),
                      t(
                        "el-radio-group",
                        {
                          model: {
                            value: e.formModel.main_image_size_mode,
                            callback: function (t) {
                              e.$set(e.formModel, "main_image_size_mode", t);
                            },
                            expression: "formModel.main_image_size_mode",
                          },
                        },
                        [
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 1,
                              },
                            },
                            [e._v("默认原图尺寸")],
                          ),
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 2,
                              },
                            },
                            [e._v("800×800px")],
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
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("主图来源")],
                      ),
                      t(
                        "el-radio-group",
                        {
                          model: {
                            value: e.formModel.main_image_source_mode,
                            callback: function (t) {
                              e.$set(e.formModel, "main_image_source_mode", t);
                            },
                            expression: "formModel.main_image_source_mode",
                          },
                        },
                        [
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 3,
                              },
                            },
                            [e._v("智能匹配")],
                          ),
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 1,
                              },
                            },
                            [e._v("PC端主图")],
                          ),
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 2,
                              },
                            },
                            [e._v("手机端主图")],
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
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "el-checkbox",
                        {
                          model: {
                            value: e.formModel.main_image_encrypt,
                            callback: function (t) {
                              e.$set(e.formModel, "main_image_encrypt", t);
                            },
                            expression: "formModel.main_image_encrypt",
                          },
                        },
                        [e._v("图片加密")],
                      ),
                      t(
                        "el-checkbox",
                        {
                          model: {
                            value: e.formModel.main_image_video,
                            callback: function (t) {
                              e.$set(e.formModel, "main_image_video", t);
                            },
                            expression: "formModel.main_image_video",
                          },
                        },
                        [e._v("搬运主图视频")],
                      ),
                    ],
                    1,
                  ),
                ],
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "详情图设置",
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "el-checkbox",
                        {
                          model: {
                            value: e.formModel.detail_image_upload,
                            callback: function (t) {
                              e.$set(e.formModel, "detail_image_upload", t);
                            },
                            expression: "formModel.detail_image_upload",
                          },
                        },
                        [e._v("是否上传详情图")],
                      ),
                    ],
                    1,
                  ),
                ],
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "SKU设置",
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("SKU过滤词")],
                      ),
                      t("el-input", {
                        staticStyle: {
                          width: "200px",
                        },
                        attrs: {
                          placeholder: "多个词空格分隔",
                          clearable: "",
                        },
                        model: {
                          value: e.formModel.sku_filter_words,
                          callback: function (t) {
                            e.$set(e.formModel, "sku_filter_words", t);
                          },
                          expression: "formModel.sku_filter_words",
                        },
                      }),
                    ],
                    1,
                  ),
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("满两件")],
                      ),
                      t("el-input-number", {
                        staticClass: "move-public-config__num-sm",
                        attrs: {
                          min: 0,
                          max: 10,
                          step: 0.1,
                          precision: 1,
                          "controls-position": "right",
                        },
                        model: {
                          value: e.formModel.sku_multi_discount,
                          callback: function (t) {
                            e.$set(e.formModel, "sku_multi_discount", t);
                          },
                          expression: "formModel.sku_multi_discount",
                        },
                      }),
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__hint",
                        },
                        [e._v("折")],
                      ),
                    ],
                    1,
                  ),
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__row",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "move-public-config__sub-label",
                        },
                        [e._v("SKU主图")],
                      ),
                      t(
                        "el-radio-group",
                        {
                          model: {
                            value: e.formModel.sku_image_mode,
                            callback: function (t) {
                              e.$set(e.formModel, "sku_image_mode", t);
                            },
                            expression: "formModel.sku_image_mode",
                          },
                        },
                        [
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 1,
                              },
                            },
                            [e._v("原SKU主图")],
                          ),
                          t(
                            "el-radio",
                            {
                              attrs: {
                                label: 4,
                              },
                            },
                            [e._v("不上传SKU主图")],
                          ),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                ],
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "库存设置",
                  },
                },
                [
                  t(
                    "el-radio-group",
                    {
                      model: {
                        value: e.formModel.stock_mode,
                        callback: function (t) {
                          e.$set(e.formModel, "stock_mode", t);
                        },
                        expression: "formModel.stock_mode",
                      },
                    },
                    [
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
                          },
                        },
                        [e._v("同步库存")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 2,
                          },
                        },
                        [e._v("自定义库存")],
                      ),
                    ],
                    1,
                  ),
                  e.formModel.stock_mode === 2
                    ? t("el-input", {
                        staticClass: "move-public-config__stock-input",
                        attrs: {
                          placeholder: "整数 ≥ 0",
                          clearable: "",
                        },
                        on: {
                          blur: e.normalizeStockCustom,
                        },
                        model: {
                          value: e.formModel.stock_custom_value,
                          callback: function (t) {
                            e.$set(e.formModel, "stock_custom_value", t);
                          },
                          expression: "formModel.stock_custom_value",
                        },
                      })
                    : e._e(),
                ],
                1,
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "商品编码",
                  },
                },
                [
                  t(
                    "el-radio-group",
                    {
                      model: {
                        value: e.formModel.product_code_mode,
                        callback: function (t) {
                          e.$set(e.formModel, "product_code_mode", t);
                        },
                        expression: "formModel.product_code_mode",
                      },
                    },
                    [
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
                          },
                        },
                        [e._v("不填写商品编码")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 2,
                          },
                        },
                        [e._v("商品ID设置商品编码")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 3,
                          },
                        },
                        [e._v("商品链接设置商品编码")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 4,
                          },
                        },
                        [e._v("商品属性（货号）设置商品编码")],
                      ),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "规格编码",
                  },
                },
                [
                  t(
                    "el-radio-group",
                    {
                      model: {
                        value: e.formModel.spec_code_mode,
                        callback: function (t) {
                          e.$set(e.formModel, "spec_code_mode", t);
                        },
                        expression: "formModel.spec_code_mode",
                      },
                    },
                    [
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 1,
                          },
                        },
                        [e._v("不填写规格编码")],
                      ),
                      t(
                        "el-radio",
                        {
                          attrs: {
                            label: 2,
                          },
                        },
                        [e._v("SKU规格拼接规格编码")],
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
          e.hasPlatformSection
            ? t(
                "div",
                {
                  staticClass:
                    "move-public-config__section move-public-config__section--dynamic",
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "move-public-config__section-title",
                    },
                    [e._v("平台相关")],
                  ),
                  e.platform === "tmall"
                    ? t(
                        "el-form-item",
                        {
                          attrs: {
                            label: "提取方式",
                          },
                        },
                        [
                          t(
                            "el-radio-group",
                            {
                              model: {
                                value: e.formModel.shipping_method,
                                callback: function (t) {
                                  e.$set(e.formModel, "shipping_method", t);
                                },
                                expression: "formModel.shipping_method",
                              },
                            },
                            [
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: "seller",
                                  },
                                },
                                [e._v("卖家承担运费")],
                              ),
                              t(
                                "el-radio",
                                {
                                  attrs: {
                                    label: "buyer",
                                  },
                                },
                                [e._v("买家承担运费")],
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      )
                    : e._e(),
                  e.platform === "tmall"
                    ? t(
                        "el-form-item",
                        {
                          attrs: {
                            label: "SKU搜索主图",
                          },
                        },
                        [
                          t(
                            "el-checkbox",
                            {
                              model: {
                                value:
                                  e.formModel.tmall_upload_sku_search_image,
                                callback: function (t) {
                                  e.$set(
                                    e.formModel,
                                    "tmall_upload_sku_search_image",
                                    t,
                                  );
                                },
                                expression:
                                  "formModel.tmall_upload_sku_search_image",
                              },
                            },
                            [e._v("上传 SKU 搜索主图到图片空间并回填")],
                          ),
                          t(
                            "span",
                            {
                              staticClass: "move-public-config__hint",
                            },
                            [e._v("不勾选则「SKU搜索主图」列不投图（仅天猫）")],
                          ),
                        ],
                        1,
                      )
                    : e._e(),
                  e.showImageSpaceEffective
                    ? t(
                        "el-form-item",
                        {
                          attrs: {
                            label: "图片空间",
                          },
                        },
                        [
                          t("el-cascader", {
                            staticStyle: {
                              width: "100%",
                            },
                            attrs: {
                              options: e.imageSpaceTree,
                              props: e.cascaderPropsMerged,
                              "popper-append-to-body": false,
                              "popper-class": "move-config-image-space-popper",
                              clearable: "",
                              filterable: "",
                              placeholder: "请选择图片目录",
                            },
                            on: {
                              change: e.handleImageSpaceChange,
                            },
                            model: {
                              value: e.formModel.image_space_path,
                              callback: function (t) {
                                e.$set(e.formModel, "image_space_path", t);
                              },
                              expression: "formModel.image_space_path",
                            },
                          }),
                        ],
                        1,
                      )
                    : e._e(),
                  e.showFreightEffective
                    ? t(
                        "el-form-item",
                        {
                          attrs: {
                            label: "运费模板",
                          },
                        },
                        [
                          t(
                            "el-select",
                            {
                              staticStyle: {
                                width: "100%",
                              },
                              attrs: {
                                placeholder: e.freightPlaceholder,
                                "popper-append-to-body": false,
                                "popper-class":
                                  "move-config-freight-template-popper",
                                disabled: e.freightSelectDisabled,
                                clearable: "",
                                filterable: "",
                              },
                              on: {
                                change: e.onFreightTemplateChange,
                              },
                              model: {
                                value: e.formModel.freight_template_id,
                                callback: function (t) {
                                  e.$set(e.formModel, "freight_template_id", t);
                                },
                                expression: "formModel.freight_template_id",
                              },
                            },
                            [
                              e.freightLeaves.length
                                ? e._e()
                                : t("el-option", {
                                    key: "__freight_empty__",
                                    attrs: {
                                      label: "暂无可用运费模板",
                                      value: "",
                                      disabled: "",
                                    },
                                  }),
                              e._l(e.freightLeaves, function (e) {
                                return t("el-option", {
                                  key: String(e.id),
                                  attrs: {
                                    label: e.name,
                                    value: String(e.id),
                                  },
                                });
                              }),
                            ],
                            2,
                          ),
                          e.freightErrorMsg
                            ? t(
                                "div",
                                {
                                  staticClass:
                                    "move-public-config__freight-error",
                                },
                                [
                                  e._v(
                                    " 获取失败：" +
                                      e._s(e.freightErrorMsg) +
                                      " ",
                                  ),
                                ],
                              )
                            : e._e(),
                        ],
                        1,
                      )
                    : e._e(),
                  e.showDeliveryEffective
                    ? t(
                        "el-form-item",
                        {
                          attrs: {
                            label: "发货时效",
                          },
                        },
                        [
                          t(
                            "el-radio-group",
                            {
                              staticClass: "move-public-config__delivery-group",
                              model: {
                                value: e.formModel.delivery_time,
                                callback: function (t) {
                                  e.$set(e.formModel, "delivery_time", t);
                                },
                                expression: "formModel.delivery_time",
                              },
                            },
                            e._l(e.deliveryTimeList, function (n) {
                              return t(
                                "el-radio",
                                {
                                  key: String(n.value),
                                  attrs: {
                                    label: n.value,
                                  },
                                },
                                [e._v(" " + e._s(n.label) + " ")],
                              );
                            }),
                            1,
                          ),
                          e.isDeliveryCustom
                            ? t(
                                "div",
                                {
                                  staticClass: "move-public-config__custom-day",
                                },
                                [
                                  t(
                                    "span",
                                    {
                                      staticClass: "move-public-config__hint",
                                    },
                                    [
                                      e._v(
                                        "自定义天数（0～" +
                                          e._s(e.deliveryCustomMaxDay) +
                                          "）",
                                      ),
                                    ],
                                  ),
                                  t("el-input-number", {
                                    staticClass: "move-public-config__num-sm",
                                    attrs: {
                                      value: e.deliveryCustomNumForInput,
                                      min: 0,
                                      max: e.deliveryCustomMaxDay,
                                      precision: 0,
                                      "controls-position": "right",
                                    },
                                    on: {
                                      change: e.onDeliveryCustomDayChange,
                                    },
                                  }),
                                ],
                                1,
                              )
                            : e._e(),
                        ],
                        1,
                      )
                    : e._e(),
                  e.showListingEffective
                    ? t(
                        "el-form-item",
                        {
                          attrs: {
                            label: "上架方式",
                          },
                        },
                        [
                          t(
                            "el-radio-group",
                            {
                              model: {
                                value: e.formModel.listing_method,
                                callback: function (t) {
                                  e.$set(e.formModel, "listing_method", t);
                                },
                                expression: "formModel.listing_method",
                              },
                            },
                            e._l(e.listingMethodList, function (n) {
                              return t(
                                "el-radio",
                                {
                                  key: String(n.value),
                                  attrs: {
                                    label: n.value,
                                  },
                                },
                                [e._v(" " + e._s(n.label) + " ")],
                              );
                            }),
                            1,
                          ),
                        ],
                        1,
                      )
                    : e._e(),
                  e.platform === "xianyu"
                    ? [
                        t(
                          "el-form-item",
                          {
                            attrs: {
                              label: "发货方式",
                            },
                          },
                          [
                            t(
                              "el-radio-group",
                              {
                                staticClass:
                                  "move-public-config__delivery-group",
                                model: {
                                  value: e.formModel.xianyu_shipping_type,
                                  callback: function (t) {
                                    e.$set(
                                      e.formModel,
                                      "xianyu_shipping_type",
                                      t,
                                    );
                                  },
                                  expression: "formModel.xianyu_shipping_type",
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
                                  [e._v("包邮")],
                                ),
                                t(
                                  "el-radio",
                                  {
                                    attrs: {
                                      label: "2",
                                    },
                                  },
                                  [e._v("按距离计费")],
                                ),
                                t(
                                  "el-radio",
                                  {
                                    attrs: {
                                      label: "3",
                                    },
                                  },
                                  [e._v("一口价")],
                                ),
                                t(
                                  "el-radio",
                                  {
                                    attrs: {
                                      label: "4",
                                    },
                                  },
                                  [e._v("无需邮寄")],
                                ),
                              ],
                              1,
                            ),
                          ],
                          1,
                        ),
                        e.formModel.xianyu_shipping_type === "3"
                          ? t(
                              "el-form-item",
                              {
                                attrs: {
                                  label: "一口价邮费",
                                },
                              },
                              [
                                t("el-input-number", {
                                  staticClass: "move-public-config__num-sm",
                                  attrs: {
                                    min: 0,
                                    step: 0.01,
                                    precision: 2,
                                    "controls-position": "right",
                                  },
                                  model: {
                                    value:
                                      e.formModel.xianyu_flat_shipping_yuan,
                                    callback: function (t) {
                                      e.$set(
                                        e.formModel,
                                        "xianyu_flat_shipping_yuan",
                                        t,
                                      );
                                    },
                                    expression:
                                      "formModel.xianyu_flat_shipping_yuan",
                                  },
                                }),
                                t(
                                  "span",
                                  {
                                    staticClass: "move-public-config__hint",
                                  },
                                  [
                                    e._v(
                                      "元（默认 12，仅「一口价」时填写并生效）",
                                    ),
                                  ],
                                ),
                              ],
                              1,
                            )
                          : e._e(),
                        t(
                          "el-form-item",
                          {
                            attrs: {
                              label: "支持自提",
                            },
                          },
                          [
                            t("el-switch", {
                              model: {
                                value: e.formModel.xianyu_support_pickup,
                                callback: function (t) {
                                  e.$set(
                                    e.formModel,
                                    "xianyu_support_pickup",
                                    t,
                                  );
                                },
                                expression: "formModel.xianyu_support_pickup",
                              },
                            }),
                          ],
                          1,
                        ),
                      ]
                    : e._e(),
                  e.enablePlatformExtraSlot
                    ? t(
                        "div",
                        {
                          staticClass: "move-public-config__platform-extra",
                        },
                        [
                          e._t("platform-extra", null, {
                            formModel: e.formModel,
                          }),
                        ],
                        2,
                      )
                    : e._e(),
                ],
                2,
              )
            : t("el-alert", {
                staticClass: "move-public-config__alert",
                attrs: {
                  title: "未传入平台列表",
                  type: "info",
                  closable: false,
                  "show-icon": "",
                  description:
                    "请在壳组件传入 image-space-tree、freight-template-list、delivery-time-list、listing-method-list。",
                },
              }),
        ],
        1,
      ),
    ],
    1,
  );
}
var o = [];
var l = require("./5250.js");
function c(e, t) {
  const n =
    e && typeof e === "object" && !Array.isArray(e)
      ? JSON.parse(JSON.stringify(e))
      : {};
  if (!t || typeof t !== "object" || Array.isArray(t)) {
    return n;
  }
  for (const r of Object.keys(t)) {
    const e = t[r];
    if (e === undefined) {
      continue;
    }
    const i = n[r];
    if (
      e === null ||
      typeof e !== "object" ||
      Array.isArray(e) ||
      i === null ||
      typeof i !== "object" ||
      Array.isArray(i)
    ) {
      if (Array.isArray(e)) {
        n[r] = e.slice();
      } else {
        n[r] = e;
      }
    } else {
      n[r] = c(i, e);
    }
  }
  return n;
}
const u = "custom";
function d() {
  return {
    schema_version: 1,
    price_type: 1,
    price_multiplier: 1,
    price_addition: 0,
    price_decimal_mode: 2,
    pdd_single_buy_rule_type: 2,
    pdd_single_buy_percent: 20,
    pdd_single_buy_fixed_yuan: 1,
    category_type: 1,
    category_custom_name: "",
    brand_type: 1,
    brand_other_name: "",
    brand_custom_name: "",
    title_filter_words: "",
    title_prefix: "",
    title_suffix: "",
    main_image_size_mode: 1,
    main_image_source_mode: 3,
    main_image_encrypt: false,
    main_image_video: true,
    detail_image_upload: true,
    sku_filter_words: "",
    sku_multi_discount: 9.9,
    sku_image_mode: 1,
    tmall_upload_sku_search_image: false,
    stock_mode: 1,
    stock_custom_value: "",
    product_code_mode: 1,
    spec_code_mode: 1,
    image_space_full_name: "",
    image_space_name: "",
    image_space_id: "",
    image_space_path: [],
    image_space_data: null,
    shipping_method: "seller",
    freight_template_id: "",
    freight_template_name: "",
    freight_template_data: null,
    delivery_time: "48h",
    delivery_custom_day: "7",
    listing_method: "draft",
    xianyu_shipping_type: "1",
    xianyu_flat_shipping_yuan: 12,
    xianyu_support_pickup: false,
  };
}
function p(e, t) {
  const n = [];
  function r(e) {
    if (Array.isArray(e) && e.length) {
      e.forEach((e) => {
        const i = e[t];
        if (i && i.length > 0) {
          r(i);
        } else {
          n.push(e);
        }
      });
    }
  }
  r(e);
  return n;
}
var h = {
  name: "MovePublicConfig",
  props: {
    platform: {
      type: String,
      required: true,
    },
    freightTemplateList: {
      type: Array,
      default: () => [],
    },
    freightSupported: {
      type: Boolean,
      default: true,
    },
    freightErrorMsg: {
      type: String,
      default: "",
    },
    imageSpaceTree: {
      type: Array,
      default: () => [],
    },
    deliveryTimeList: {
      type: Array,
      default: () => [],
    },
    listingMethodList: {
      type: Array,
      default: () => [],
    },
    deliveryCustomMaxDay: {
      type: Number,
      default: 15,
    },
    imageSpaceFieldNames: {
      type: Object,
      default: () => ({
        id: "id",
        name: "name",
        children: "childrens",
      }),
    },
    sectionFlags: {
      type: Object,
      default: () => ({}),
    },
    enablePlatformExtraSlot: {
      type: Boolean,
      default: false,
    },
    externalValue: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      hydrating: true,
      formModel: d(),
      _persistTimer: null,
    };
  },
  computed: {
    storageKey() {
      return `${this.platform}_move_public_config`;
    },
    childrenKey() {
      return this.imageSpaceFieldNames.children || "childrens";
    },
    freightLeaves() {
      return p(this.freightTemplateList, this.childrenKey);
    },
    cascaderPropsMerged() {
      const e = this.imageSpaceFieldNames;
      return {
        value: e.id || "id",
        label: e.name || "name",
        children: e.children || "childrens",
        emitPath: true,
        checkStrictly: true,
        expandTrigger: "hover",
      };
    },
    showImageSpaceEffective() {
      return (
        (!this.sectionFlags || this.sectionFlags.imageSpace !== false) &&
        Array.isArray(this.imageSpaceTree) &&
        this.imageSpaceTree.length > 0
      );
    },
    showFreightEffective() {
      return (
        (!this.sectionFlags || this.sectionFlags.freight !== false) &&
        !!this.freightSupported &&
        (this.freightLeaves.length > 0 || !!this.freightErrorMsg)
      );
    },
    freightSelectDisabled() {
      return this.freightLeaves.length === 0;
    },
    freightPlaceholder() {
      if (this.freightLeaves.length > 0) {
        return "请选择运费模板";
      } else if (this.freightErrorMsg) {
        return "运费模板获取失败";
      } else {
        return "暂无可用运费模板";
      }
    },
    showDeliveryEffective() {
      return (
        this.platform !== "weidian" &&
        (!this.sectionFlags || this.sectionFlags.delivery !== false) &&
        Array.isArray(this.deliveryTimeList) &&
        this.deliveryTimeList.length > 0
      );
    },
    showListingEffective() {
      return (
        (!this.sectionFlags || this.sectionFlags.listing !== false) &&
        Array.isArray(this.listingMethodList) &&
        this.listingMethodList.length > 0
      );
    },
    hasPlatformSection() {
      return (
        this.showImageSpaceEffective ||
        this.showFreightEffective ||
        this.showDeliveryEffective ||
        this.showListingEffective ||
        this.enablePlatformExtraSlot
      );
    },
    isDeliveryCustom() {
      return String(this.formModel.delivery_time) === u;
    },
    deliveryCustomNumForInput() {
      const e = this.formModel.delivery_custom_day;
      if (e === "" || e == null) {
        return;
      }
      const t = parseInt(String(e), 10);
      if (Number.isNaN(t)) {
        return undefined;
      } else {
        return t;
      }
    },
  },
  watch: {
    freightTemplateList: {
      deep: true,
      handler() {
        if (!this.hydrating) {
          this.ensureFreightTemplateValid();
        }
      },
    },
    imageSpaceTree: {
      deep: true,
      handler() {
        if (!this.hydrating) {
          this.ensureImageSpaceValid();
        }
      },
    },
    listingMethodList: {
      deep: true,
      handler() {
        if (!this.hydrating) {
          this.ensureListingMethodValid();
        }
      },
    },
    deliveryTimeList: {
      deep: true,
      handler() {
        if (!this.hydrating) {
          this.ensureDeliveryTimeValid();
        }
      },
    },
    "formModel.delivery_time"(e) {
      if (String(e) === u) {
        const e = this.formModel.delivery_custom_day;
        if (e === "" || e == null || Number.isNaN(parseInt(String(e), 10))) {
          this.formModel.delivery_custom_day = "7";
        }
      }
    },
    platform() {
      this.reloadForPlatform();
    },
    externalValue(e) {
      if (e !== null) {
        this.hydrate();
      }
    },
    formModel: {
      deep: true,
      handler() {
        if (!this.hydrating) {
          this.schedulePersist();
          this.emitChange();
        }
      },
    },
  },
  mounted() {
    this.hydrate();
  },
  beforeDestroy() {
    if (this._persistTimer) {
      clearTimeout(this._persistTimer);
      this._persistTimer = null;
    }
  },
  methods: {
    onDeliveryCustomDayChange(e) {
      this.formModel.delivery_custom_day =
        e === undefined || e === null || e === "" ? "" : String(e);
    },
    normalizeStockCustom() {
      if (this.formModel.stock_mode !== 2) {
        return;
      }
      const e = String(this.formModel.stock_custom_value || "").trim();
      if (e === "") {
        return;
      }
      const t = parseInt(e, 10);
      this.formModel.stock_custom_value =
        Number.isNaN(t) || t < 0 ? "0" : String(t);
    },
    handleImageSpaceChange() {
      const e = this.formModel.image_space_path;
      const t = this.imageSpaceFieldNames;
      const n = t.id || "id";
      const r = t.name || "name";
      const i = t.children || "childrens";
      const s = [];
      let a = this.imageSpaceTree;
      let o = null;
      if (!Array.isArray(e) || e.length === 0) {
        this.formModel.image_space_full_name = "";
        this.formModel.image_space_name = "";
        this.formModel.image_space_id = "";
        this.formModel.image_space_data = null;
        return;
      }
      for (let l = 0; l < e.length; l++) {
        const t = e[l];
        const c = (a || []).find((e) => String(e[n]) === String(t));
        if (!c) {
          break;
        }
        s.push(c[r]);
        o = c;
        a = c[i];
      }
      this.formModel.image_space_full_name = s.join("/");
      this.formModel.image_space_name = s.length ? s[s.length - 1] : "";
      this.formModel.image_space_id = e.length ? String(e[e.length - 1]) : "";
      this.formModel.image_space_data = o;
    },
    ensureImageSpaceValid() {
      const e = Array.isArray(this.imageSpaceTree) ? this.imageSpaceTree : [];
      if (!e.length) {
        return;
      }
      const t = Array.isArray(this.formModel.image_space_path)
        ? this.formModel.image_space_path
        : [];
      const n = this.formModel.image_space_id
        ? String(this.formModel.image_space_id)
        : "";
      const r = t.length > 0 && this.findNodeByPath(e, t);
      const i = n ? this.findNodeById(e, n) : null;
      if (!r && !i) {
        const t = this.findNodeById(e, "0");
        if (t) {
          this.formModel.image_space_path = ["0"];
          this.formModel.image_space_id = "0";
        } else {
          const t = this.findFirstSelectableNode(e);
          if (t) {
            this.formModel.image_space_path = t.path.map((e) => String(e));
            this.formModel.image_space_id = String(t.node.id);
          } else {
            this.formModel.image_space_path = [];
            this.formModel.image_space_id = "";
          }
        }
      }
      this.handleImageSpaceChange();
    },
    findNodeByPath(e, t) {
      const n = this.imageSpaceFieldNames.id || "id";
      const r = this.imageSpaceFieldNames.children || "childrens";
      let i = e;
      let s = null;
      for (let a = 0; a < t.length; a++) {
        const e = String(t[a]);
        s = (i || []).find((t) => String(t[n]) === e);
        if (!s) {
          return null;
        }
        i = s[r];
      }
      return s;
    },
    findNodeById(e, t) {
      const n = this.imageSpaceFieldNames.id || "id";
      const r = this.imageSpaceFieldNames.children || "childrens";
      const i = Array.isArray(e) ? [...e] : [];
      while (i.length) {
        const e = i.shift();
        if (String(e[n]) === String(t)) {
          return e;
        }
        const s = e[r];
        if (Array.isArray(s) && s.length) {
          i.push(...s);
        }
      }
      return null;
    },
    findFirstSelectableNode(e, t = []) {
      const n = this.imageSpaceFieldNames.id || "id";
      const r = this.imageSpaceFieldNames.children || "childrens";
      const i = Array.isArray(e) ? e : [];
      for (let s = 0; s < i.length; s++) {
        const e = i[s];
        if (!e || e[n] == null) {
          continue;
        }
        const a = [...t, String(e[n])];
        const o = e[r];
        if (Array.isArray(o) && o.length > 0) {
          const e = this.findFirstSelectableNode(o, a);
          if (e) {
            return e;
          }
        }
        return {
          node: e,
          path: a,
        };
      }
      return null;
    },
    onFreightTemplateChange(e) {
      const t = e != null && e !== "" ? String(e) : "";
      this.formModel.freight_template_id = t;
      const n = this.freightLeaves.find((e) => String(e.id) === t);
      if (!n) {
        this.formModel.freight_template_name = "";
        this.formModel.freight_template_data = null;
        return;
      }
      this.formModel.freight_template_name = n.name;
      this.formModel.freight_template_data = n;
    },
    ensureFreightTemplateValid() {
      if (!this.freightLeaves.length) {
        return;
      }
      const e = this.formModel.freight_template_id
        ? String(this.formModel.freight_template_id)
        : "";
      const t = e ? this.freightLeaves.find((t) => String(t.id) === e) : null;
      if (t) {
        this.onFreightTemplateChange(e);
        return;
      }
      const n = this.freightLeaves[0];
      this.onFreightTemplateChange(n.id);
    },
    ensureListingMethodValid() {
      const e = Array.isArray(this.listingMethodList)
        ? this.listingMethodList
        : [];
      if (!e.length) {
        return;
      }
      const t = this.formModel.listing_method;
      const n = e.some((e) => String(e.value) === String(t));
      if (!n) {
        this.formModel.listing_method = e[0].value;
      }
    },
    ensureDeliveryTimeValid() {
      const e = Array.isArray(this.deliveryTimeList)
        ? this.deliveryTimeList
        : [];
      if (!e.length) {
        return;
      }
      const t = this.formModel.delivery_time;
      const n = e.some((e) => String(e.value) === String(t));
      if (n) {
        return;
      }
      const r = e.find((e) => String(e.value) === "48h");
      if (r) {
        this.formModel.delivery_time = r.value;
        return;
      }
      const i = e.find((e) => String(e.value) === "24h");
      this.formModel.delivery_time = i ? i.value : e[0].value;
    },
    async hydrate() {
      this.hydrating = true;
      const e = d();
      let t = null;
      if (
        this.externalValue !== null &&
        typeof this.externalValue === "object"
      ) {
        t = this.externalValue;
      } else {
        try {
          t = await l.default.storage.getItem(this.storageKey, null);
        } catch (r) {}
      }
      const n = t && typeof t === "object" && !Array.isArray(t);
      this.formModel = n ? c(e, t) : e;
      if (this.formModel.listing_schedule_time !== undefined) {
        this.$delete(this.formModel, "listing_schedule_time");
      }
      await this.$nextTick();
      this.handleImageSpaceChange();
      this.ensureImageSpaceValid();
      this.ensureFreightTemplateValid();
      this.ensureDeliveryTimeValid();
      this.ensureListingMethodValid();
      this.applyXianyuExclusiveFormScope();
      this.hydrating = false;
      this.emitChange();
    },
    async reloadForPlatform() {
      await this.hydrate();
    },
    schedulePersist() {
      if (!this.hydrating) {
        if (this._persistTimer) {
          clearTimeout(this._persistTimer);
        }
        this._persistTimer = setTimeout(() => {
          this._persistTimer = null;
          this.persist();
        }, 400);
      }
    },
    async persist() {
      if (this.externalValue === null) {
        try {
          const e = this.buildPersistSnapshot();
          await l.default.storage.setItem(this.storageKey, e);
        } catch (e) {}
      }
    },
    emitChange() {
      this.$emit("change", this.buildPersistSnapshot());
    },
    buildPersistSnapshot() {
      const e = JSON.parse(JSON.stringify(this.formModel));
      delete e.listing_schedule_time;
      if (this.platform !== "xianyu") {
        delete e.xianyu_shipping_type;
        delete e.xianyu_flat_shipping_yuan;
        delete e.xianyu_support_pickup;
      }
      return e;
    },
    applyXianyuExclusiveFormScope() {
      if (this.platform !== "xianyu") {
        [
          "xianyu_shipping_type",
          "xianyu_flat_shipping_yuan",
          "xianyu_support_pickup",
        ].forEach((e) => {
          if (Object.prototype.hasOwnProperty.call(this.formModel, e)) {
            this.$delete(this.formModel, e);
          }
        });
        return;
      }
      const e = ["1", "2", "3", "4"];
      const t = String(this.formModel.xianyu_shipping_type || "1");
      this.$set(
        this.formModel,
        "xianyu_shipping_type",
        e.includes(t) ? t : "1",
      );
      let n = this.formModel.xianyu_flat_shipping_yuan;
      if (n === "" || n == null || Number.isNaN(Number(n))) {
        this.$set(this.formModel, "xianyu_flat_shipping_yuan", 12);
      } else {
        const e = Number(n);
        this.$set(
          this.formModel,
          "xianyu_flat_shipping_yuan",
          e < 0 ? 0 : Math.round(e * 100) / 100,
        );
      }
      if (typeof this.formModel.xianyu_support_pickup !== "boolean") {
        this.$set(
          this.formModel,
          "xianyu_support_pickup",
          !!this.formModel.xianyu_support_pickup,
        );
      }
    },
  },
};
var f = h;
var m = require("./845.js");
var g = (0, m.A)(f, a, o, false, null, "ea47b9f2", null);
var y = g.exports;
var _ = require("./491.js");
var w = require("./5656.js");
const b = {
  taobao: "淘宝",
  tmall: "天猫",
  pinduoduo: "拼多多",
  douyin: "抖店",
  xiaohongshu: "小红书",
  1688: "1688",
  kuaishou: "快手",
  weidian: "微信小店",
  jd: "京东",
  xianyu: "闲鱼",
};
var v = {
  name: "MoveConfigEditorDialog",
  components: {
    KdDialog: s.A,
    MovePublicConfig: y,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    configId: {
      type: Number,
      default: null,
    },
    platform: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loadingConfig: false,
      saving: false,
      externalFormData: null,
      currentFormModel: null,
      freightTemplateList: [],
      freightErrorMsg: "",
      freightSupported: true,
      imageSpaceTree: [],
      deliveryTimeList: [],
      listingMethodList: [],
    };
  },
  computed: {
    dialogCustomClass() {
      if (this.platform === "jd") {
        return "mced-dialog mced-dialog--jd";
      } else {
        return "mced-dialog";
      }
    },
    editorSectionFlags() {
      if (this.platform === "xianyu") {
        return {
          imageSpace: false,
          freight: false,
          delivery: false,
        };
      } else if (this.platform === "1688") {
        return {
          imageSpace: false,
          freight: false,
        };
      } else {
        return {};
      }
    },
  },
  methods: {
    onOpen() {
      this.currentFormModel = null;
      this.externalFormData = null;
      this.freightTemplateList = [];
      this.freightErrorMsg = "";
      this.freightSupported = true;
      this.imageSpaceTree = [];
      this.deliveryTimeList = [];
      this.listingMethodList = [];
      this.fetchConfigAndDynamic();
    },
    fetchConfigAndDynamic() {
      this.loadingConfig = true;
      const e = [this.fetchDynamicData()];
      if (this.configId) {
        e.push(this.fetchConfig());
      } else {
        this.externalFormData = {};
      }
      Promise.all(e)
        .catch(() => {})
        .finally(() => {
          this.loadingConfig = false;
        });
    },
    fetchConfig() {
      return new Promise((e) => {
        (0, _.apiGet)(
          "/plugin/api/move/config/getConfig",
          {
            configId: this.configId,
          },
          (t) => {
            if (t.code === 0) {
              const e = t.data;
              if (e && typeof e === "string") {
                try {
                  this.externalFormData = JSON.parse(e);
                } catch (n) {
                  this.externalFormData = {};
                }
              } else {
                this.externalFormData = e || {};
              }
            } else {
              this.externalFormData = {};
              this.$message.error(t.msg || "加载配置失败");
            }
            e();
          },
        );
      });
    },
    async fetchDynamicData() {
      try {
        const e = await (0, w.A)(this.platform);
        this.freightTemplateList = e.freightTemplateList || [];
        this.freightErrorMsg = e.freightErrorMsg || "";
        this.freightSupported = e.freightSupported !== false;
        this.imageSpaceTree = e.imageSpaceTree || [];
        this.deliveryTimeList = e.deliveryTimeList || [];
        this.listingMethodList = e.listingMethodList || [];
        if (this.freightSupported && this.freightErrorMsg) {
          this.$message.warning(
            `${this.getPlatformLabel(this.platform)}运费模板获取失败：${this.freightErrorMsg}`,
          );
        }
      } catch (e) {
        this.freightTemplateList = [];
        this.freightErrorMsg = "";
        this.freightSupported = true;
        this.imageSpaceTree = [];
        this.deliveryTimeList = [];
        this.listingMethodList = [];
        this.$message.warning("平台动态配置加载失败，已使用基础项");
      }
    },
    onFormChange(e) {
      this.currentFormModel = e;
    },
    handleSave() {
      if (this.currentFormModel) {
        this.saving = true;
        (0, _.apiPostJson)(
          "/plugin/api/move/config/updateConfig",
          {
            configId: this.configId,
            configJson: this.currentFormModel,
          },
          (e) => {
            this.saving = false;
            if (e.code === 0) {
              this.$message.success("保存成功");
              this.$emit("saved", {
                configId: this.configId,
              });
              this.handleClose();
            } else {
              this.$message.error(e.msg || "保存失败");
            }
          },
        );
      } else {
        this.$message.warning("配置内容为空，请先完成配置");
      }
    },
    handleClose() {
      this.$emit("update:visible", false);
    },
    getPlatformLabel(e) {
      return b[e] || e;
    },
  },
};
var k = v;
var S = (0, m.A)(k, r, i, false, null, "92e712c4", null);
var x = S.exports;

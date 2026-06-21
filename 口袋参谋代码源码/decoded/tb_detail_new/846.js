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
        title: "店铺诊断",
        visible: t.visible,
        width: "900px",
        "close-on-click-modal": false,
        draggable: true,
        "show-clear-cache": true,
      },
      on: {
        "update:visible": function (e) {
          t.visible = e;
        },
        close: t.handleClose,
      },
    },
    [
      e(
        "div",
        {
          directives: [
            {
              name: "loading",
              rawName: "v-loading",
              value: t.loading,
              expression: "loading",
            },
          ],
          staticClass: "shop-dialog-content",
        },
        [
          t.shopInfo.name
            ? e(
                "div",
                {
                  staticClass: "shop-info-header",
                },
                [
                  t.shopInfo.logo
                    ? e("img", {
                        staticClass: "shop-logo",
                        attrs: {
                          src: t.shopInfo.logo,
                        },
                      })
                    : t._e(),
                  e(
                    "div",
                    {
                      staticClass: "shop-basic",
                    },
                    [
                      e("h3", [t._v(t._s(t.shopInfo.name))]),
                      e(
                        "div",
                        {
                          staticClass: "shop-tags",
                        },
                        [
                          t.shopInfo.level
                            ? e(
                                "el-tag",
                                {
                                  attrs: {
                                    size: "mini",
                                  },
                                },
                                [t._v(t._s(t.shopInfo.level))],
                              )
                            : t._e(),
                          t.shopInfo.isTmall
                            ? e(
                                "el-tag",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "success",
                                  },
                                },
                                [t._v("天猫店铺")],
                              )
                            : e(
                                "el-tag",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "info",
                                  },
                                },
                                [t._v("淘宝店铺")],
                              ),
                          t.shopInfo.dsr && t.shopInfo.dsr.score
                            ? e(
                                "el-tag",
                                {
                                  attrs: {
                                    size: "mini",
                                    type: "warning",
                                  },
                                },
                                [
                                  t._v(
                                    " DSR: " + t._s(t.shopInfo.dsr.score) + " ",
                                  ),
                                ],
                              )
                            : t._e(),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
              )
            : t._e(),
          e(
            "el-tabs",
            {
              attrs: {
                type: "card",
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
                    label: "基础数据",
                    name: "basic",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "data-grid",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "data-item",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "data-label",
                            },
                            [t._v("店铺等级")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "data-value",
                            },
                            [t._v(t._s(t.shopInfo.level || "-"))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "data-item",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "data-label",
                            },
                            [t._v("开店时间")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "data-value",
                            },
                            [t._v(t._s(t.shopInfo.createTime || "-"))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "data-item",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "data-label",
                            },
                            [t._v("主营类目")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "data-value",
                            },
                            [t._v(t._s(t.shopInfo.mainCategory || "-"))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "data-item",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "data-label",
                            },
                            [t._v("所在地")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "data-value",
                            },
                            [t._v(t._s(t.shopInfo.location || "-"))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "data-item",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "data-label",
                            },
                            [t._v("商品数量")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "data-value",
                            },
                            [t._v(t._s(t.shopInfo.itemCount || 0))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "data-item",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "data-label",
                            },
                            [t._v("收藏人数")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "data-value",
                            },
                            [t._v(t._s(t.shopInfo.favoriteCount || 0))],
                          ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
              t.shopInfo.dsr
                ? e(
                    "el-tab-pane",
                    {
                      attrs: {
                        label: "DSR评分",
                        name: "dsr",
                      },
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "dsr-content",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "dsr-item",
                            },
                            [
                              e(
                                "span",
                                {
                                  staticClass: "dsr-label",
                                },
                                [t._v("描述相符：")],
                              ),
                              e("el-rate", {
                                attrs: {
                                  disabled: "",
                                  "show-score": "",
                                },
                                model: {
                                  value: t.shopInfo.dsr.description,
                                  callback: function (e) {
                                    t.$set(t.shopInfo.dsr, "description", e);
                                  },
                                  expression: "shopInfo.dsr.description",
                                },
                              }),
                              e(
                                "span",
                                {
                                  staticClass: "dsr-compare",
                                  class: t.getDsrClass(
                                    t.shopInfo.dsr.descriptionCompare,
                                  ),
                                },
                                [
                                  t._v(
                                    " " +
                                      t._s(t.shopInfo.dsr.descriptionCompare) +
                                      "% ",
                                  ),
                                ],
                              ),
                            ],
                            1,
                          ),
                          e(
                            "div",
                            {
                              staticClass: "dsr-item",
                            },
                            [
                              e(
                                "span",
                                {
                                  staticClass: "dsr-label",
                                },
                                [t._v("服务态度：")],
                              ),
                              e("el-rate", {
                                attrs: {
                                  disabled: "",
                                  "show-score": "",
                                },
                                model: {
                                  value: t.shopInfo.dsr.service,
                                  callback: function (e) {
                                    t.$set(t.shopInfo.dsr, "service", e);
                                  },
                                  expression: "shopInfo.dsr.service",
                                },
                              }),
                              e(
                                "span",
                                {
                                  staticClass: "dsr-compare",
                                  class: t.getDsrClass(
                                    t.shopInfo.dsr.serviceCompare,
                                  ),
                                },
                                [
                                  t._v(
                                    " " +
                                      t._s(t.shopInfo.dsr.serviceCompare) +
                                      "% ",
                                  ),
                                ],
                              ),
                            ],
                            1,
                          ),
                          e(
                            "div",
                            {
                              staticClass: "dsr-item",
                            },
                            [
                              e(
                                "span",
                                {
                                  staticClass: "dsr-label",
                                },
                                [t._v("物流服务：")],
                              ),
                              e("el-rate", {
                                attrs: {
                                  disabled: "",
                                  "show-score": "",
                                },
                                model: {
                                  value: t.shopInfo.dsr.logistics,
                                  callback: function (e) {
                                    t.$set(t.shopInfo.dsr, "logistics", e);
                                  },
                                  expression: "shopInfo.dsr.logistics",
                                },
                              }),
                              e(
                                "span",
                                {
                                  staticClass: "dsr-compare",
                                  class: t.getDsrClass(
                                    t.shopInfo.dsr.logisticsCompare,
                                  ),
                                },
                                [
                                  t._v(
                                    " " +
                                      t._s(t.shopInfo.dsr.logisticsCompare) +
                                      "% ",
                                  ),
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
                "el-tab-pane",
                {
                  attrs: {
                    label: "经营分析",
                    name: "analysis",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "analysis-content",
                    },
                    [
                      e("el-alert", {
                        attrs: {
                          title: "店铺综合评分",
                          type: t.getScoreType(t.shopInfo.score),
                          description: t.getScoreDesc(t.shopInfo.score),
                          "show-icon": "",
                          closable: false,
                        },
                      }),
                      e(
                        "div",
                        {
                          staticClass: "analysis-tips",
                        },
                        [
                          e("h4", [t._v("优化建议：")]),
                          e(
                            "ul",
                            t._l(t.getOptimizeTips(), function (s, i) {
                              return e(
                                "li",
                                {
                                  key: i,
                                },
                                [t._v(" " + t._s(s) + " ")],
                              );
                            }),
                            0,
                          ),
                        ],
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
              attrs: {
                size: "small",
              },
              on: {
                click: t.handleClose,
              },
            },
            [t._v("关闭")],
          ),
          e(
            "el-button",
            {
              attrs: {
                type: "primary",
                size: "small",
                loading: t.loading,
              },
              on: {
                click: t.handleRefresh,
              },
            },
            [t._v(" 刷新数据 ")],
          ),
        ],
        1,
      ),
    ],
  );
}
var a = [];
require("./4114.js");
var o = require("./4887.js");
var n = {
  name: "ShopDialog",
  components: {
    KdDialog: o.A,
  },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    shopInfo: {
      type: Object,
      default: () => ({}),
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      activeTab: "basic",
    };
  },
  computed: {
    visible: {
      get() {
        return this.value;
      },
      set(t) {
        this.$emit("input", t);
      },
    },
  },
  methods: {
    handleClose() {
      this.visible = false;
    },
    handleRefresh() {
      this.$emit("refresh");
    },
    getDsrClass(t) {
      if (t > 0) {
        return "positive";
      } else if (t < 0) {
        return "negative";
      } else {
        return "neutral";
      }
    },
    getScoreType(t) {
      if (t >= 80) {
        return "success";
      } else if (t >= 60) {
        return "warning";
      } else {
        return "error";
      }
    },
    getScoreDesc(t) {
      if (t >= 80) {
        return "店铺经营状况良好，继续保持";
      } else if (t >= 60) {
        return "店铺经营状况一般，需要改进";
      } else {
        return "店铺经营状况较差，建议重点优化";
      }
    },
    getOptimizeTips() {
      const t = [];
      const e = this.shopInfo;
      if (e.dsr && e.dsr.description < 4.5) {
        t.push("提升商品描述准确性，减少买家预期差异");
      }
      if (e.dsr && e.dsr.service < 4.5) {
        t.push("改善客服响应速度和服务质量");
      }
      if (e.dsr && e.dsr.logistics < 4.5) {
        t.push("优化物流配送，提高发货速度");
      }
      if (e.itemCount < 50) {
        t.push("增加商品数量，丰富店铺产品线");
      }
      if (e.favoriteCount < 1000) {
        t.push("开展营销活动，提高店铺收藏量");
      }
      if (t.length === 0) {
        t.push("店铺整体表现优秀，建议维持现有经营策略");
      }
      return t;
    },
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "0b8e4a7a", null);
var d = c.exports;

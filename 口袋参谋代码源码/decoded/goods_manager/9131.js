require.d(exports, {
  A: function () {
    return u;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticStyle: {
        "margin-top": "16px",
      },
    },
    [
      e.productData && e.productData.title
        ? t("div", [
            e._m(0),
            t(
              "div",
              {
                staticStyle: {
                  display: "flex",
                  "align-items": "center",
                  "justify-content": "space-between",
                },
              },
              [
                t(
                  "div",
                  {
                    staticStyle: {
                      flex: "1",
                      display: "flex",
                      gap: "12px",
                    },
                  },
                  [
                    t(
                      "div",
                      {
                        staticStyle: {
                          width: "80px",
                          height: "80px",
                          "flex-shrink": "0",
                        },
                      },
                      [
                        e.productData.mainMedia &&
                        e.productData.mainMedia.length > 0 &&
                        e.productData.mainMedia[0].url
                          ? t("img", {
                              staticStyle: {
                                width: "100%",
                                height: "100%",
                                "object-fit": "cover",
                                "border-radius": "4px",
                              },
                              attrs: {
                                src: e.productData.mainMedia[0].url,
                                alt: "商品图片",
                              },
                            })
                          : e._e(),
                      ],
                    ),
                    t(
                      "div",
                      {
                        staticStyle: {
                          flex: "1",
                          display: "flex",
                          "flex-direction": "column",
                          "justify-content": "space-around",
                        },
                      },
                      [
                        t(
                          "div",
                          {
                            staticStyle: {
                              "font-size": "13px",
                              color: "#333",
                              "line-height": "1.4",
                              "margin-bottom": "4px",
                            },
                          },
                          [e._v(" " + e._s(e.productData.title) + " ")],
                        ),
                        t(
                          "div",
                          {
                            staticStyle: {
                              color: "#999",
                              "font-size": "12px",
                            },
                          },
                          [
                            e._v(
                              " 类目：" +
                                e._s(e.productData.categoryName) +
                                " ",
                            ),
                          ],
                        ),
                      ],
                    ),
                  ],
                ),
                t(
                  "div",
                  {
                    staticStyle: {
                      display: "flex",
                      "margin-left": "50px",
                    },
                  },
                  [
                    t(
                      "div",
                      {
                        staticStyle: {
                          width: "200px",
                        },
                      },
                      [
                        t(
                          "div",
                          {
                            staticStyle: {
                              "font-size": "14px",
                              color: "#333",
                            },
                          },
                          [e._v("￥" + e._s(e.productData.originalPrice))],
                        ),
                      ],
                    ),
                    t(
                      "div",
                      {
                        staticStyle: {
                          width: "200px",
                        },
                      },
                      [
                        t(
                          "div",
                          {
                            staticStyle: {
                              "font-size": "14px",
                              color: "#333",
                            },
                          },
                          [e._v("￥" + e._s(e.productData.price))],
                        ),
                      ],
                    ),
                    t(
                      "div",
                      {
                        staticStyle: {
                          width: "200px",
                        },
                      },
                      [
                        t(
                          "div",
                          {
                            staticStyle: {
                              "font-size": "14px",
                              color: "#333",
                            },
                          },
                          [e._v(e._s(e.productData.shopName))],
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ])
        : t(
            "div",
            {
              staticStyle: {
                display: "flex",
                "align-items": "center",
                "justify-content": "center",
                padding: "24px 16px",
                background: "#f5f7fa",
                "border-radius": "4px",
                border: "1px dashed #ddd",
              },
            },
            [
              t("i", {
                staticClass: "el-icon-warning-outline",
                staticStyle: {
                  color: "#999",
                  "font-size": "18px",
                  "margin-right": "8px",
                },
              }),
              t(
                "span",
                {
                  staticStyle: {
                    color: "#999",
                    "font-size": "14px",
                  },
                },
                [e._v("未采集数据，请先采集商品")],
              ),
            ],
          ),
    ],
  );
}
var i = [
  function () {
    var e = this;
    var t = e._self._c;
    return t(
      "div",
      {
        staticStyle: {
          display: "flex",
          background: "#f5f7fa",
          padding: "16px 16px",
          "border-radius": "4px 4px 0 0",
          margin: "16px 0px 16px 0px",
          "justify-content": "space-between",
        },
      },
      [
        t("div", [
          t(
            "span",
            {
              staticStyle: {
                color: "#666",
                "font-size": "13px",
              },
            },
            [e._v("商品信息")],
          ),
        ]),
        t(
          "div",
          {
            staticStyle: {
              display: "flex",
              "margin-left": "50px",
            },
          },
          [
            t(
              "div",
              {
                staticStyle: {
                  width: "200px",
                },
              },
              [
                t(
                  "span",
                  {
                    staticStyle: {
                      color: "#666",
                      "font-size": "13px",
                    },
                  },
                  [e._v("原价")],
                ),
              ],
            ),
            t(
              "div",
              {
                staticStyle: {
                  width: "200px",
                },
              },
              [
                t(
                  "span",
                  {
                    staticStyle: {
                      color: "#666",
                      "font-size": "13px",
                    },
                  },
                  [e._v("券后价")],
                ),
              ],
            ),
            t(
              "div",
              {
                staticStyle: {
                  width: "200px",
                },
              },
              [
                t(
                  "span",
                  {
                    staticStyle: {
                      color: "#666",
                      "font-size": "13px",
                    },
                  },
                  [e._v("店铺名")],
                ),
              ],
            ),
          ],
        ),
      ],
    );
  },
];
var s = require("./5250.js");
var a = {
  name: "SelectCateryProduct",
  props: {
    platform: {
      type: String,
      required: true,
      default: "",
    },
  },
  data() {
    return {
      productData: {
        mainMedia: [],
        title: "",
        categoryName: "",
        originalPrice: "",
        price: "",
        shopName: "",
      },
    };
  },
  async mounted() {
    await this.loadProductData();
  },
  methods: {
    async loadProductData() {
      try {
        const e = `goods_manager_execute_productData_${this.platform}`;
        const t = await s.default.getCachedData(e);
        if (t) {
          const e = t.cjProductId;
          const n = t.cjPt;
          const r = t.status;
          if (r !== "complete") {
            const t = await s.default.getProductByPlatformId(n, e);
            if (t) {
              this.productData = t;
            }
          }
        }
      } catch (e) {}
    },
  },
};
var o = a;
var l = require("./845.js");
var c = (0, l.A)(o, r, i, false, null, null, null);
var u = c.exports;

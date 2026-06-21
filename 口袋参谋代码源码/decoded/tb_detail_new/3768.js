require.d(exports, {
  A: function () {
    return w;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "shop-new-wrapper",
    },
    [
      e(
        "div",
        {
          staticClass: "jc-top-btn-text",
          on: {
            click: function (e) {
              t.dialogVisible = true;
            },
          },
        },
        [t._v("店铺上新")],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "店铺上新",
            visible: t.dialogVisible,
            width: "90%",
            top: "30px",
            draggable: true,
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisible = e;
            },
          },
        },
        [
          e("shopList", {
            attrs: {
              itemId: t.itemId,
            },
          }),
        ],
        1,
      ),
    ],
    1,
  );
}
var a = [];
function o() {
  var t = this;
  var e = t._self._c;
  if (t.finish) {
    return e(
      "div",
      {
        staticClass: "content-view",
      },
      [
        e(
          "div",
          {
            staticStyle: {
              display: "flex",
              "justify-content": "flex-end",
              "margin-bottom": "10px",
            },
          },
          [
            e(
              "el-button-group",
              [
                e(
                  "el-button",
                  {
                    attrs: {
                      icon: "el-icon-document-copy",
                    },
                    on: {
                      click: t.copyCtxzText,
                    },
                  },
                  [t._v("复制表格")],
                ),
              ],
              1,
            ),
            e(
              "el-button-group",
              [
                e(
                  "el-button",
                  {
                    attrs: {
                      icon: "el-icon-download",
                    },
                    on: {
                      click: t.getTableSTRB,
                    },
                  },
                  [t._v("导出表格")],
                ),
              ],
              1,
            ),
          ],
          1,
        ),
        e(
          "el-table",
          {
            staticStyle: {
              width: "100%",
            },
            attrs: {
              data: t.data,
              border: "",
              size: "mini",
              height: "80vh",
              "header-cell-style": t.getRowClass,
            },
          },
          [
            e("el-table-column", {
              attrs: {
                prop: "address",
                label: "商品名称",
                align: "center",
              },
              scopedSlots: t._u([
                {
                  key: "default",
                  fn: function (s) {
                    return [
                      e(
                        "div",
                        {
                          staticClass: "list",
                          staticStyle: {
                            display: "flex",
                            "text-align": "left",
                          },
                        },
                        [
                          e(
                            "el-tooltip",
                            {
                              attrs: {
                                placement: "right",
                                effect: "light",
                              },
                            },
                            [
                              e(
                                "div",
                                {
                                  attrs: {
                                    slot: "content",
                                  },
                                  slot: "content",
                                },
                                [
                                  e("img", {
                                    staticStyle: {
                                      width: "150px",
                                      height: "150px",
                                      "margin-right": "10px",
                                    },
                                    attrs: {
                                      src: s.row.pic_path,
                                    },
                                  }),
                                ],
                              ),
                              e("img", {
                                staticStyle: {
                                  width: "36px",
                                  height: "36px",
                                  "margin-right": "10px",
                                },
                                attrs: {
                                  src: s.row.pic_path,
                                },
                              }),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticStyle: {
                                "font-size": "12px",
                                width: "calc(100% - 41px)",
                                "line-height": "18px",
                                color: "#000",
                              },
                            },
                            [
                              e(
                                "a",
                                {
                                  staticStyle: {
                                    display: "block",
                                    "text-overflow": "ellipsis",
                                    overflow: "hidden",
                                    "white-space": "nowrap",
                                  },
                                  attrs: {
                                    href: s.row.auctionUrl,
                                    target: "_blank",
                                  },
                                },
                                [t._v(t._s(s.row.title))],
                              ),
                              e("div", [t._v("ID:" + t._s(s.row.item_id))]),
                            ],
                          ),
                        ],
                        1,
                      ),
                    ];
                  },
                },
              ]),
            }),
            e("el-table-column", {
              attrs: {
                prop: "price",
                label: "价格",
                align: "center",
                sortable: "",
                "sort-method": t.sortPrice,
              },
              scopedSlots: t._u([
                {
                  key: "default",
                  fn: function (s) {
                    return [
                      e(
                        "div",
                        {
                          staticClass: "list",
                        },
                        [t._v(" " + t._s(s.row.price))],
                      ),
                    ];
                  },
                },
              ]),
            }),
            e("el-table-column", {
              attrs: {
                prop: "priceWap",
                label: "促销价",
                align: "center",
                sortable: "",
                "sort-method": t.sortPriceWap,
              },
              scopedSlots: t._u([
                {
                  key: "default",
                  fn: function (s) {
                    return [
                      e(
                        "div",
                        {
                          staticClass: "list",
                        },
                        [t._v(" " + t._s(s.row.priceWap))],
                      ),
                    ];
                  },
                },
              ]),
            }),
            e("el-table-column", {
              attrs: {
                prop: "payNum",
                label: "付款人数",
                align: "center",
                sortable: "",
                "sort-method": t.sortPayNum,
              },
              scopedSlots: t._u([
                {
                  key: "default",
                  fn: function (e) {
                    return [t._v(" " + t._s(e.row.payNum) + " ")];
                  },
                },
              ]),
            }),
          ],
          1,
        ),
      ],
      1,
    );
  } else {
    return e(
      "div",
      {
        staticClass: "content-view",
        staticStyle: {
          display: "flex",
          "align-items": "center",
          "justify-content": "center",
        },
      },
      [
        e(
          "div",
          [
            e("el-progress", {
              staticStyle: {
                width: "250px",
              },
              attrs: {
                "text-inside": true,
                "stroke-width": "20",
                percentage: t.loadPercen,
              },
            }),
            e(
              "div",
              {
                staticStyle: {
                  width: "250px",
                  "text-align": "center",
                  "margin-top": "10px",
                },
              },
              [
                t.loadPercen < 100
                  ? e("i", {
                      staticClass: "el-icon-loading",
                    })
                  : t._e(),
                t._v(
                  " " +
                    t._s(t.loadPercen >= 100 ? "加载完成" : "拼命加载中...") +
                    " ",
                ),
              ],
            ),
          ],
          1,
        ),
      ],
    );
  }
}
var n = [];
var r = require("./169.js");
var l = require("./2224.js");
var c = {
  name: "diagnose",
  components: {},
  props: {
    itemId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      sellerData: "",
      data: [],
      page: 1,
      finish: false,
      loadPercen: 0,
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    getTableSTRB() {
      var t = this.data;
      var e = "商品名称,商品ID,商品图片,价格,促销价,付款人数\n";
      var s = ["title", "item_id", "pic_path", "price", "priceWap", "payNum"];
      (0, r.Zc)(t, e, s, "店铺上新");
    },
    async getData() {
      let t = this.itemId;
      let e = await new Promise((e) => {
        (0, l.ML)({
          api: "mtop.taobao.pcdetail.data.get",
          v: "1.0",
          jsv: "2.7.4",
          data: {
            id: t,
            detail_v: "3.3.2",
          },
          callback: e,
          urlParams: {
            appKey: "12574478",
          },
        });
      });
      if (e.data) {
        if (e.data.url) {
          this.$confirm("查询数据遇到滑块", "提示", {
            confirmButtonText: "前往验证",
            cancelButtonText: "取消",
            type: "warning",
          })
            .then(() => {
              window.open(e.data.url);
            })
            .catch(() => {});
          return "hk";
        }
        this.sellerData = e.data.seller;
        if (this.sellerData.sellerId) {
          await this.getShopList();
        } else {
          this.$confirm("未获取到数据请重试", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          })
            .then(() => {})
            .catch(() => {});
        }
      } else {
        this.$message.error("请求失败");
      }
    },
    async getShopList() {
      let t = await new Promise((t) => {
        (0, l.ML)({
          api: "mtop.taobao.wsearch.appsearch",
          v: "1.0",
          jsv: "2.7.2",
          data: {
            m: "shopitemsearch",
            vm: "nw",
            style: "wf",
            sort: "first_new",
            sellerId: this.sellerData.sellerId,
            page: this.page,
          },
          callback: t,
          urlParams: {
            appKey: "12574478",
          },
        });
      });
      if (!t || t.state === false) {
        this.$message.error(t?.msg || "请求失败");
        this.finish = true;
        return;
      }
      if (!t.data) {
        this.$message.error("获取数据失败，返回数据为空");
        this.finish = true;
        return;
      }
      if (t.data.url) {
        this.$confirm("查询数据遇到滑块", "提示", {
          confirmButtonText: "前往验证",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            window.open(t.data.url);
          })
          .catch(() => {});
        return;
      }
      this.page++;
      if (t.data.totalPage >= 0) {
        this.loadPercen += 10;
      }
      if (t.data.itemsArray && t.data.itemsArray.length && this.page <= 10) {
        if (t.data.itemsArray.length < 10 && t.data.totalPage < 10) {
          this.loadPercen = 100;
        }
        t.data.itemsArray.forEach((t, e) => {
          t.payNum = t.realSales.split("人付款")[0] || "";
          t.pic_path = t.pic_path.replace(
            /(https|http):\/\/g\.search\d?\.alicdn\.com\/img\/bao\/uploaded/,
            "https://img.alicdn.com/imgextra/i",
          );
        });
        this.data = this.data.concat(t.data.itemsArray);
        setTimeout((t) => {
          this.getShopList();
        }, 800);
      }
      if (t.data.totalPage && this.page >= t.data.totalPage) {
        this.loadPercen = 100;
      }
      if (this.loadPercen > 100) {
        this.loadPercen = 100;
      }
      if (this.loadPercen == 100) {
        setTimeout((t) => {
          this.finish = true;
        }, 500);
      }
    },
    copyCtxzText() {
      let t = "";
      t += "商品名称\t";
      t += "商品ID\t";
      t += "商品图片\t";
      t += "价格\t";
      t += "促销价\t";
      t += "付款人数\n";
      this.data.forEach((e) => {
        t += e.title + "\t";
        t += e.item_id + "\t";
        t += e.pic_path + "\t";
        t += e.price + "\t";
        t += e.priceWap + "\t";
        t += e.payNum + "\n";
      });
      (0, r.C)(t);
    },
    sortPrice(t, e) {
      const s = this.parsePrice(t.price);
      const i = this.parsePrice(e.price);
      return s - i;
    },
    sortPriceWap(t, e) {
      const s = this.parsePrice(t.priceWap);
      const i = this.parsePrice(e.priceWap);
      return s - i;
    },
    sortPayNum(t, e) {
      const s = this.parseNumber(t.payNum);
      const i = this.parseNumber(e.payNum);
      return s - i;
    },
    parsePrice(t) {
      if (!t) {
        return 0;
      }
      const e = t.toString().replace(/[^\d.-]/g, "");
      return parseFloat(e) || 0;
    },
    parseNumber(t) {
      if (!t) {
        return 0;
      }
      const e = t.toString().replace(/[^\d]/g, "");
      return parseInt(e) || 0;
    },
  },
};
var d = c;
var u = require("./845.js");
var p = (0, u.A)(d, o, n, false, null, "f9f0e1fa", null);
var h = p.exports;
var g = require("./4887.js");
var m = {
  name: "ShopNewDialog",
  components: {
    shopList: h,
    KdDialog: g.A,
  },
  props: {
    itemId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      isKdcm: window.isCjUiType && window.isCjUiType() === "kdcm",
      dialogVisible: false,
    };
  },
};
var f = m;
var _ = (0, u.A)(f, i, a, false, null, "279221fe", null);
var w = _.exports;

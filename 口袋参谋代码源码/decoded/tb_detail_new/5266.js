require.d(exports, {
  A: function () {
    return C;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "similar-products-wrapper",
    },
    [
      e(
        "div",
        {
          staticClass: "btn-group",
        },
        [
          e("img", {
            staticClass: "platform-icon",
            attrs: {
              src: "https://gw.alicdn.com/imgextra/i4/O1CN01qOI6vB1zaqrBKbyFr_!!6000000006731-73-tps-64-64.ico",
              alt: "淘宝",
            },
            on: {
              click: t.goTaobao,
            },
          }),
          e("img", {
            staticClass: "platform-icon",
            attrs: {
              src: "https://p1.ssl.qhimg.com/dmsmfl/120_115_/t01466596de1a7b0e72.webp",
              alt: "拼多多",
            },
            on: {
              click: t.goPdd,
            },
          }),
          e("img", {
            staticClass: "platform-icon",
            attrs: {
              src: "https://www.1688.com/favicon.ico",
              alt: "1688",
            },
            on: {
              click: t.goAli,
            },
          }),
          e(
            "div",
            {
              staticClass: "search-btn",
              on: {
                click: t.searchSimilar,
              },
            },
            [t._v("搜相似同款")],
          ),
        ],
      ),
      e(
        "div",
        {
          staticClass: "popover-group",
        },
        [
          e(
            "el-popover",
            {
              attrs: {
                placement: "bottom-start",
                width: "600",
                trigger: "hover",
              },
            },
            [
              e("list", {
                attrs: {
                  list: t.tbList,
                },
                on: {
                  sort: t.sortTb,
                },
              }),
              e(
                "span",
                {
                  staticClass: "btn-same",
                  attrs: {
                    slot: "reference",
                  },
                  slot: "reference",
                },
                [
                  t._v(
                    " " +
                      t._s(t.pageType === "tb" ? "相似" : "1688同款") +
                      "(" +
                      t._s(t.tbList.length) +
                      ") ",
                  ),
                ],
              ),
            ],
            1,
          ),
          e(
            "el-popover",
            {
              attrs: {
                placement: "bottom-start",
                width: "600",
                trigger: "hover",
              },
            },
            [
              e("list", {
                attrs: {
                  list: t.aliList,
                },
              }),
              e(
                "span",
                {
                  staticClass: "btn-same yel",
                  attrs: {
                    slot: "reference",
                  },
                  slot: "reference",
                },
                [t._v(" 1688相似(" + t._s(t.aliList.length) + ") ")],
              ),
            ],
            1,
          ),
        ],
        1,
      ),
    ],
  );
}
var a = [];
function o() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    [
      e(
        "div",
        {
          staticClass: "fsb df-ac top",
        },
        [
          e(
            "div",
            {
              staticClass: "df-ac cp",
            },
            [
              e(
                "div",
                {
                  staticClass: "mgr10",
                  on: {
                    click: function (e) {
                      return t.sortFn("sale");
                    },
                  },
                },
                [t._v("销量排序")],
              ),
              e(
                "div",
                {
                  on: {
                    click: function (e) {
                      return t.sortFn("price");
                    },
                  },
                },
                [t._v("价格排序")],
              ),
            ],
          ),
          e(
            "div",
            {
              staticClass: "df-ac select cp",
            },
            [
              e(
                "div",
                {
                  on: {
                    click: t.toggle,
                  },
                },
                [
                  t._v(
                    "全选(" +
                      t._s(t.selArr.length) +
                      "/" +
                      t._s(t.arr.length) +
                      ")",
                  ),
                ],
              ),
              e(
                "div",
                {
                  on: {
                    click: t.selectSale,
                  },
                },
                [t._v("有销量")],
              ),
              e(
                "div",
                {
                  on: {
                    click: function (e) {
                      t.showCondition = true;
                    },
                  },
                },
                [t._v("自定义")],
              ),
              e(
                "el-popover",
                {
                  attrs: {
                    placement: "bottom",
                    width: "200",
                    trigger: "hover",
                    "popper-class": "mg0 custom-condition",
                  },
                  model: {
                    value: t.isShow,
                    callback: function (e) {
                      t.isShow = e;
                    },
                    expression: "isShow",
                  },
                },
                [
                  e(
                    "div",
                    t._l(t.checkArr, function (s) {
                      return e(
                        "div",
                        {
                          key: s.prop,
                          staticClass: "df-ac mgb10",
                        },
                        [
                          e("el-checkbox", {
                            model: {
                              value: s.check,
                              callback: function (e) {
                                t.$set(s, "check", e);
                              },
                              expression: "item.check",
                            },
                          }),
                          e(
                            "div",
                            {
                              staticClass: "mgl5",
                            },
                            [t._v(t._s(s.name))],
                          ),
                        ],
                        1,
                      );
                    }),
                    0,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "copy",
                      attrs: {
                        slot: "reference",
                      },
                      on: {
                        click: t.copyFn,
                      },
                      slot: "reference",
                    },
                    [
                      t._v("复制 "),
                      e("i", {
                        staticClass: "el-icon-setting",
                      }),
                    ],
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
          staticStyle: {
            height: "400px",
            "overflow-y": "auto",
          },
        },
        t._l(t.arr, function (s, i) {
          return e(
            "div",
            {
              key: i,
              staticClass: "df list-item",
              on: {
                click: function (e) {
                  return t.detail(s);
                },
              },
            },
            [
              e(
                "div",
                {
                  staticClass: "img",
                  on: {
                    mouseenter: function (t) {
                      s.showCover = true;
                    },
                    mouseleave: function (t) {
                      s.showCover = false;
                    },
                    click: function (e) {
                      e.stopPropagation();
                      return t.searchPic(s);
                    },
                  },
                },
                [
                  e("img", {
                    attrs: {
                      src: s.img,
                      alt: "",
                    },
                  }),
                  e(
                    "div",
                    {
                      directives: [
                        {
                          name: "show",
                          rawName: "v-show",
                          value: s.showCover,
                          expression: "item.showCover",
                        },
                      ],
                      staticClass: "cover",
                    },
                    [t._v("搜图")],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticStyle: {
                    flex: "1",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "mgb5 row df-ac",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "r1",
                          staticStyle: {
                            "padding-right": "10px",
                          },
                        },
                        [t._v(t._s(s.title))],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "org r2",
                        },
                        [t._v("销量：" + t._s(s.sale))],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "red r3",
                        },
                        [t._v("¥" + t._s(s.price))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "gray mgb5",
                    },
                    [t._v(t._s(s.shopName))],
                  ),
                  e("div", [
                    e(
                      "div",
                      {
                        staticClass: "gray",
                      },
                      [t._v(t._s(s.category))],
                    ),
                  ]),
                ],
              ),
            ],
          );
        }),
        0,
      ),
      e("customConditin", {
        attrs: {
          show: t.showCondition,
          form: t.condition,
        },
        on: {
          confirm: function (e) {
            return t.filterList(t.arr);
          },
          close: function (e) {
            t.showCondition = false;
          },
        },
      }),
    ],
    1,
  );
}
var n = [];
function r() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        title: "提示",
        visible: t.isShow,
        width: "40%",
      },
      on: {
        "update:visible": function (e) {
          t.isShow = e;
        },
        close: t.close,
      },
    },
    [
      e(
        "div",
        {
          staticClass: "df-cc bg-primary pd10",
        },
        [
          e("span", {
            staticClass: "el-icon-warning mgr5",
          }),
          t._v(
            "根据输入的条件过滤数据是否勾选，并且根据关键词过滤数据的标题;(关键字包含：指的是只要标题里有这个关键字就勾选,多个关键字以空格分开),金额和销量输入0则不过滤 ",
          ),
        ],
      ),
      e(
        "el-form",
        {
          attrs: {
            model: t.form,
            "label-position": "right",
            inline: "",
            "label-width": "100px",
          },
        },
        [
          e(
            "el-form-item",
            {
              attrs: {
                label: "最小金额：",
              },
            },
            [
              e("el-input", {
                attrs: {
                  size: "mini",
                },
                model: {
                  value: t.form.minPrice,
                  callback: function (e) {
                    t.$set(t.form, "minPrice", e);
                  },
                  expression: "form.minPrice",
                },
              }),
            ],
            1,
          ),
          e(
            "el-form-item",
            {
              attrs: {
                label: "最大金额：",
              },
            },
            [
              e("el-input", {
                attrs: {
                  size: "mini",
                },
                model: {
                  value: t.form.maxPrice,
                  callback: function (e) {
                    t.$set(t.form, "maxPrice", e);
                  },
                  expression: "form.maxPrice",
                },
              }),
            ],
            1,
          ),
          e(
            "el-form-item",
            {
              attrs: {
                label: "最小销量：",
              },
            },
            [
              e("el-input", {
                attrs: {
                  size: "mini",
                },
                model: {
                  value: t.form.minSale,
                  callback: function (e) {
                    t.$set(t.form, "minSale", e);
                  },
                  expression: "form.minSale",
                },
              }),
            ],
            1,
          ),
          e(
            "el-form-item",
            {
              attrs: {
                label: "最大销量：",
              },
            },
            [
              e("el-input", {
                attrs: {
                  size: "mini",
                },
                model: {
                  value: t.form.maxSale,
                  callback: function (e) {
                    t.$set(t.form, "maxSale", e);
                  },
                  expression: "form.maxSale",
                },
              }),
            ],
            1,
          ),
          e(
            "el-form-item",
            {
              attrs: {
                label: "包含关键字：",
              },
            },
            [
              e("el-input", {
                attrs: {
                  size: "mini",
                },
                model: {
                  value: t.form.includeKeyword,
                  callback: function (e) {
                    t.$set(t.form, "includeKeyword", e);
                  },
                  expression: "form.includeKeyword",
                },
              }),
            ],
            1,
          ),
          e(
            "el-form-item",
            {
              attrs: {
                label: "排除关键字：",
              },
            },
            [
              e("el-input", {
                attrs: {
                  size: "mini",
                },
                model: {
                  value: t.form.excludeKeyword,
                  callback: function (e) {
                    t.$set(t.form, "excludeKeyword", e);
                  },
                  expression: "form.excludeKeyword",
                },
              }),
            ],
            1,
          ),
          e(
            "div",
            {
              staticStyle: {
                display: "flex",
                "justify-content": "flex-end",
              },
            },
            [
              e(
                "el-button",
                {
                  attrs: {
                    size: "mini",
                  },
                  on: {
                    click: function (e) {
                      t.isShow = false;
                    },
                  },
                },
                [t._v("取消")],
              ),
              e(
                "el-button",
                {
                  attrs: {
                    type: "primary",
                    size: "mini",
                  },
                  on: {
                    click: t.filterList,
                  },
                },
                [t._v("确定")],
              ),
            ],
            1,
          ),
        ],
        1,
      ),
    ],
    1,
  );
}
var l = [];
var c = require("./4887.js");
var d = {
  components: {
    KdDialog: c.A,
  },
  props: {
    form: {
      type: Object,
    },
    show: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      isShow: false,
    };
  },
  watch: {
    show(t) {
      this.isShow = t;
    },
  },
  methods: {
    filterList() {
      this.$emit("confirm");
      this.isShow = false;
    },
    close() {
      this.isShow = false;
      this.$emit("close");
    },
  },
};
var u = d;
var p = require("./845.js");
var h = (0, p.A)(u, r, l, false, null, null, null);
var g = h.exports;
var m = {
  components: {
    customConditin: g,
  },
  props: {
    list: {
      type: Object,
      default: () => [],
    },
  },
  data() {
    return {
      show: false,
      arr: [],
      flag: true,
      condition: {
        minPrice: "",
        maxPrice: "",
        minSale: "",
        maxSale: "",
        includeKeyword: "",
        excludeKeyword: "",
      },
      showCondition: false,
      checkArr: [
        {
          name: "标题",
          prop: "title",
          check: true,
        },
        {
          name: "链接",
          prop: "url",
          check: true,
        },
        {
          name: "价格",
          prop: "price",
          check: false,
        },
        {
          name: "销量",
          prop: "sale",
          check: false,
        },
        {
          name: "类目",
          prop: "cagtegory",
          check: false,
        },
      ],
    };
  },
  watch: {
    list(t) {
      this.arr = t;
    },
  },
  computed: {
    selArr() {
      return this.arr.filter((t) => t.check);
    },
  },
  methods: {
    searchPic(t) {
      const e = `https://s.taobao.com/search?tab=all&q=${encodeURIComponent(t.title)}`;
      window.open(e);
    },
    detail(t) {
      window.open(t.url);
    },
    sortFn(t) {
      this.arr.sort((e, s) => s[t] - e[t]);
    },
    toggle() {
      this.flag = !this.flag;
      this.arr.forEach((t) => {
        t.check = this.flag;
      });
    },
    selectSale() {
      this.arr.forEach((t) => {
        t.check = t.sale > 0;
      });
    },
    copyFn() {
      this.copy(this.getCheckedStr());
    },
    copy(t) {
      const e = document.createElement("textarea");
      e.value = t;
      e.style.position = "fixed";
      e.style.opacity = "0";
      document.body.appendChild(e);
      e.select();
      document.execCommand("copy");
      document.body.removeChild(e);
      this.$message.success("复制成功！");
    },
    getCheckedStr() {
      let t = this.arr
        .filter((t) => t.check)
        .map((t) => {
          let e = this.checkArr.filter((t) => t.check).map((t) => t.prop);
          let s = "";
          e.forEach((e) => {
            s += `${t[e] || ""}    `;
          });
          return s;
        });
      let e = t.join("\n");
      return e;
    },
    filterList(t) {
      t.forEach((t) => {
        let e = true;
        let {
          minPrice: s,
          maxPrice: i,
          minSale: a,
          maxSale: o,
          includeKeyword: n,
          excludeKeyword: r,
        } = this.condition;
        s = s / 1 || 0;
        i = i / 1 || 0;
        a = a / 1 || 0;
        o = o / 1 || 0;
        if (s && t.price / 1 < s) {
          e = false;
        }
        if (i && t.price / 1 > i) {
          e = false;
        }
        if (a && t.sale / 1 < a) {
          e = false;
        }
        if (o && t.sale / 1 > o) {
          e = false;
        }
        if (n && !t.title.includes(n)) {
          e = false;
        }
        if (r && t.title.includes(r)) {
          e = false;
        }
        t.check = e;
      });
      this.showCondition = false;
    },
  },
};
var f = m;
var _ = (0, p.A)(f, o, n, false, null, "e6f7914a", null);
var w = _.exports;
var y = require("./2224.js");
var b = {
  name: "SimilarProducts",
  components: {
    list: w,
  },
  props: {
    productId: {
      type: String,
      required: true,
    },
    productTitle: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      tbList: [],
      aliList: [],
      img: "",
      keyword: "",
      pageType: "",
      offerIds: "",
    };
  },
  watch: {
    productId: {
      immediate: true,
      handler(t) {
        if (t) {
          this.init();
        }
      },
    },
  },
  methods: {
    init() {
      this.pageType = this.getPageType();
      this.offerIds = this.getMatch(/\/(\d+)\.htm/, location.href);
      if (this.pageType === "tb") {
        this.img = this.getTaobaoImage();
        this.keyword = this.productTitle || this.getTaobaoTitle();
        this.searchTaobaoSimilar();
      } else if (this.pageType === "1688") {
        this.img =
          document.querySelector(".detail-gallery-img")?.getAttribute("src") ||
          "";
        this.keyword =
          document
            .querySelector(".title-content .title-text")
            ?.textContent?.trim() || "";
        this.search1688Same();
      }
      this.search1688Similar();
    },
    getPageType() {
      const t = document.domain;
      if (t.includes("taobao.com") || t.includes("tmall.com")) {
        return "tb";
      } else if (t.includes("1688.com")) {
        return "1688";
      } else {
        return "";
      }
    },
    getMatch(t, e) {
      const s = e.match(t);
      if (s) {
        return s[1];
      } else {
        return "";
      }
    },
    getTaobaoImage() {
      const t = [
        ".thumbnail--TxeB1sWz img",
        ".tb-thumb img",
        ".tb-booth img",
        "#J_ImgBooth",
        '[class*="thumb"] img',
      ];
      for (let e of t) {
        const t = document.querySelector(e);
        if (t && t.src) {
          return t.src.replace(/_\d+x\d+.*?\.(jpg|jpeg|png|gif)/i, ".$1");
        }
      }
      return "";
    },
    getTaobaoTitle() {
      const t = [
        ".ItemTitle--D0kVngQM h1",
        ".tb-detail-hd h1",
        ".tb-main-title",
        '[class*="title"] h1',
      ];
      for (let e of t) {
        const t = document.querySelector(e);
        if (t && t.textContent) {
          return t.textContent.trim();
        }
      }
      return "";
    },
    async searchTaobaoSimilar() {},
    async search1688Similar() {},
    async search1688Same() {},
    convertImageUrlToBase64(t, e) {
      return new Promise((s, i) => {
        const a = new Image();
        a.crossOrigin = "anonymous";
        a.onload = function () {
          const t = document.createElement("canvas");
          t.width = a.width;
          t.height = a.height;
          const i = t.getContext("2d");
          i.drawImage(a, 0, 0);
          const o = t.toDataURL("image/jpeg");
          s(o);
          if (e) {
            e(o);
          }
        };
        a.onerror = i;
        a.src = t;
      });
    },
    ajaxTbH5SearchPic(t) {
      return new Promise((e, s) => {
        (0, y.ML)(
          t.api,
          t.v,
          t.data,
          (t) => {
            if (t) {
              e(t);
            } else {
              s(new Error("请求失败"));
            }
          },
          true,
        );
      });
    },
    goTaobao() {
      window.open("https://www.taobao.com");
    },
    goPdd() {
      window.open("https://www.pinduoduo.com");
    },
    goAli() {
      window.open("https://www.1688.com");
    },
    searchSimilar() {
      if (this.pageType === "1688" && this.offerIds && this.img) {
        const t = `https://s.1688.com/selloffer/similar_search.html?offerIds=${this.offerIds}&imageAddress=${encodeURIComponent(this.img)}&scene=same_search&postCatPaths=&sameDesignEnable=false&filt=y&sortField=booked&sortType=desc`;
        window.open(t);
      } else if (this.pageType === "tb") {
        this.$message.info("淘宝搜索相似功能暂未实现");
      } else {
        this.$message.error("无法识别当前页面类型");
      }
    },
    sortTb(t) {
      this.tbList.sort((e, s) => s[t] - e[t]);
    },
  },
};
var v = b;
var x = (0, p.A)(v, i, a, false, null, "5b0b89f3", null);
var C = x.exports;

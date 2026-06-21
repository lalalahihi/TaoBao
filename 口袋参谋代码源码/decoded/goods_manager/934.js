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
                          "请输入商品链接,一行一个(当前仅支持拼多多/京东/京东国际/1688/闲鱼/天猫的链接上传闲鱼，最多10个)",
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
  name: "SelectCateryXianyu",
  components: {
    SelectCateryProduct: a.A,
    SelectCaterySearch: o.A,
    SelectCateryUser: l.A,
    SelectMoveConfig: c.A,
  },
  props: {
    platform: {
      type: String,
      default: "xianyu",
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
      return u.A.enableMoveConfigV2;
    },
    isMoveConfigV1Enabled() {
      return !this.isMoveConfigV2Enabled;
    },
  },
  methods: {},
  async mounted() {
    if (this.isMoveConfigV2Enabled) {
      return;
    }
    if (this.isDialog) {
      this.cardExpanded = true;
    }
    const e = await s.default.getCateryData(this.platform || "xianyu");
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
    this.$watch(
      () => this.form,
      async () => {
        if (this.form.folderId && Array.isArray(this.imageSaveFile)) {
          localStorage.setItem(
            "xianyuSelectCateryForm",
            JSON.stringify(this.form),
          );
          await s.default.setCateryData(this.platform || "xianyu", this.form);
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

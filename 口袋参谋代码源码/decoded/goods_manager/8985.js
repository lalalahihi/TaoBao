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
        ],
        1,
      ),
    ],
    1,
  );
}
var i = [];
import * as s from "./5250.js";
import * as a from "./9131.js";
import * as o from "./3911.js";
import * as l from "./9547.js";
import * as c from "./8371.js";
import * as u from "./2388.js";
var d = {
  name: "SelectCatery1688",
  components: {
    SelectCateryProduct: a.A,
    SelectCaterySearch: o.A,
    SelectCateryUser: l.A,
    SelectMoveConfig: c.A,
  },
  props: {
    platform: {
      type: String,
      default: "1688",
    },
    productId: {
      type: [String, Number],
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
      cardExpanded: false,
      imageSaveFile: [
        {
          folderId: "0",
          folderName: "全部图片",
        },
      ],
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
  async mounted() {
    if (this.isMoveConfigV2Enabled) {
      return;
    }
    if (this.isDialog) {
      this.cardExpanded = true;
    }
    const e = await s.default.getCateryData(this.platform || "1688");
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
            "al1688SelectCateryForm",
            JSON.stringify(this.form),
          );
          await s.default.setCateryData(this.platform || "1688", this.form);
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

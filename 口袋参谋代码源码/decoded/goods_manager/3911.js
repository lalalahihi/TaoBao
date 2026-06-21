require.d(exports, {
  A: function () {
    return c;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticClass: "select-catery-search",
    },
    [
      t(
        "el-input",
        {
          staticStyle: {
            width: "100%",
          },
          attrs: {
            placeholder: "请输入商品链接",
            size: "small",
          },
          model: {
            value: e.productUrl,
            callback: function (t) {
              e.productUrl = t;
            },
            expression: "productUrl",
          },
        },
        [
          t(
            "template",
            {
              slot: "append",
            },
            [
              t(
                "el-button",
                {
                  staticStyle: {
                    color: "#ff6600 !important",
                    "border-left": "1px solid #dcdfe6 !important",
                  },
                  on: {
                    click: e.handleCollect,
                  },
                },
                [e._v(" 采集 ")],
              ),
              t(
                "el-button",
                {
                  staticStyle: {
                    "border-left": "1px solid #dcdfe6 !important",
                  },
                  on: {
                    click: e.handleReset,
                  },
                },
                [e._v(" 重置 ")],
              ),
            ],
            1,
          ),
        ],
        2,
      ),
    ],
    1,
  );
}
var i = [];
var s = {
  name: "SelectCaterySearch",
  props: {
    platform: {
      type: String,
      required: true,
      default: "",
    },
  },
  data() {
    return {
      productUrl: "",
    };
  },
  mounted() {},
  methods: {
    handleCollect() {
      this.$message.warning("暂不支持在这里进行采集，请前往商品详情页面");
    },
    handleReset() {
      this.productUrl = "";
      this.$emit("reset", {
        platform: this.platform,
      });
    },
  },
};
var a = s;
var o = require("./845.js");
var l = (0, o.A)(a, r, i, false, null, null, null);
var c = l.exports;

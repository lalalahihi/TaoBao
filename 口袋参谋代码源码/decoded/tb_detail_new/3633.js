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
        visible: t.dialogVisible,
        width: "400px",
        "append-to-body": "",
        "close-on-click-modal": false,
      },
      on: {
        "update:visible": function (e) {
          t.dialogVisible = e;
        },
      },
    },
    [
      e(
        "div",
        {
          staticClass: "center",
        },
        [
          e(
            "el-tag",
            {
              attrs: {
                size: "mini",
                type: "danger",
              },
            },
            [t._v("请用手机APP扫描打开")],
          ),
          e(
            "div",
            {
              staticClass: "df-cc mgb20 mgt20",
            },
            [
              e("div", {
                ref: "qrcode",
                attrs: {
                  id: "qrcode12",
                },
              }),
            ],
          ),
          e(
            "div",
            [
              e(
                "el-button",
                {
                  attrs: {
                    size: "mini",
                    type: "primary",
                  },
                  on: {
                    click: t.openUrl,
                  },
                },
                [t._v("跳转")],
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
var o = require("./4887.js");
var n = {
  name: "QrCodeDialog",
  components: {
    KdDialog: o.A,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    url: {
      type: String,
      default: "",
    },
    productId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      qrCodeUrl: "",
    };
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible;
      },
      set(t) {
        this.$emit("update:visible", t);
      },
    },
  },
  watch: {
    visible(t) {
      if (t) {
        this.$nextTick(() => {
          this.generateQRCode();
        });
      }
    },
  },
  methods: {
    show(t) {
      this.qrCodeUrl = t || window.location.href;
      this.dialogVisible = true;
    },
    generateQRCode() {
      setTimeout(() => {
        const t = this.$refs.qrcode;
        if (t && t.innerHTML) {
          t.innerHTML = "";
        }
        const e = {
          width: 200,
          height: 200,
          text: `https://h5.m.taobao.com/awp/core/detail.htm?id=${this.productId}`,
          correctLevel: 1,
          background: "#FFFFFF",
          foreground: "#000000",
        };
        if (window.$ && window.$.fn.qrcode) {
          try {
            window.$("#qrcode12").qrcode(e);
          } catch (s) {
            this.showFallbackQR();
          }
        } else {
          this.showFallbackQR();
        }
      }, 200);
    },
    getMatch(t, e) {
      const s = e.match(t);
      if (s) {
        return s[1];
      } else {
        return "";
      }
    },
    showFallbackQR() {
      const t = this.$refs.qrcode;
      if (t) {
        t.innerHTML =
          '\n          <div style="width: 200px; height: 200px; border: 1px solid #ddd; display: flex; align-items: center; justify-content: center; background: #f5f5f5;">\n            <span style="color: #999;">二维码生成失败</span>\n          </div>\n        ';
      }
    },
    openUrl() {
      if (this.productId) {
        const t = `https://h5.m.taobao.com/awp/core/detail.htm?id=${this.productId}`;
        window.open(t, "_blank");
      } else {
        const t = this.url || this.qrCodeUrl || window.location.href;
        window.open(t, "_blank");
      }
    },
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "4c85ba2d", null);
var d = c.exports;

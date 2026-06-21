require.d(exports, {
  A: function () {
    return d;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "copy-title-wrapper",
    },
    [
      e(
        "el-dropdown",
        {
          attrs: {
            trigger: "hover",
            placement: "bottom-start",
            "hide-on-click": false,
          },
          on: {
            command: t.handleCommand,
          },
        },
        [
          e(
            "span",
            {
              staticClass: "jc-top-btn-text",
            },
            [
              t._v(" 复制标题 "),
              e("i", {
                staticClass: "el-icon-arrow-down",
              }),
            ],
          ),
          e(
            "el-dropdown-menu",
            {
              staticClass: "copy-dropdown-menu",
              attrs: {
                slot: "dropdown",
              },
              slot: "dropdown",
            },
            [
              e(
                "el-dropdown-item",
                {
                  attrs: {
                    command: "copyUrl",
                    icon: "el-icon-link",
                  },
                },
                [t._v(" 复制链接 ")],
              ),
              e(
                "el-dropdown-item",
                {
                  attrs: {
                    command: "copyText",
                    icon: "el-icon-document",
                  },
                },
                [t._v(" 复制标题 ")],
              ),
              e(
                "el-dropdown-item",
                {
                  attrs: {
                    command: "copyTextAndUrl",
                    icon: "el-icon-copy-document",
                  },
                },
                [t._v(" 复制标题+链接 ")],
              ),
              e(
                "el-dropdown-item",
                {
                  attrs: {
                    command: "openUrl",
                    icon: "el-icon-top-right",
                    divided: "",
                  },
                },
                [t._v(" 打开链接 ")],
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
var a = [];
var o = require("./6077.js");
var n = {
  name: "CopyTitleDialog",
  props: {
    productId: {
      type: String,
      required: true,
    },
    productTitle: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      url: "",
      title: "",
    };
  },
  watch: {
    productId: {
      immediate: true,
      handler(t) {
        if (t) {
          this.updateUrl();
        }
      },
    },
    productTitle: {
      immediate: true,
      handler(t) {
        if (t) {
          this.title = t;
        }
      },
    },
  },
  methods: {
    updateUrl() {
      if (window.location.hostname === "detail.tmall.com") {
        this.url = "https://detail.tmall.com/item.htm?id=" + this.productId;
      } else {
        this.url = "https://item.taobao.com/item.htm?id=" + this.productId;
      }
    },
    handleCommand(t) {
      switch (t) {
        case "copyUrl":
          this.copyUrl();
          break;
        case "copyText":
          this.copyText();
          break;
        case "copyTextAndUrl":
          this.copyTextAndUrl();
          break;
        case "openUrl":
          this.openUrl();
          break;
      }
    },
    copyUrl() {
      (0, o.kM)("tb_detail_copy_url");
      this.copy(this.url);
    },
    copyText() {
      (0, o.kM)("tb_detail_copy_title");
      this.copy(this.title);
    },
    copyTextAndUrl() {
      (0, o.kM)("tb_detail_copy_title_url");
      this.copy(this.title + " " + this.url);
    },
    openUrl() {
      (0, o.kM)("tb_detail_open_url");
      window.open(this.url);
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
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "33d2f903", null);
var d = c.exports;

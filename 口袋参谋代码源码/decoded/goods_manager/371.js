require.d(exports, {
  default: function () {
    return u;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "el-dialog",
    {
      staticClass: "notify-dialog",
      attrs: {
        visible: e.dialogVisible,
        "close-on-click-modal": false,
        "close-on-press-escape": false,
        "show-close": false,
        width: "460px",
        "modal-append-to-body": true,
        "append-to-body": true,
        modal: true,
        "custom-class": "notify-dialog-custom",
        "z-index": 1000000,
      },
      on: {
        "update:visible": function (t) {
          e.dialogVisible = t;
        },
      },
    },
    [
      t(
        "div",
        {
          staticClass: "notify-dialog-title",
          attrs: {
            slot: "title",
          },
          slot: "title",
        },
        [
          t("i", {
            staticClass: "el-icon-warning",
            staticStyle: {
              color: "#ff9800",
              "margin-right": "8px",
            },
          }),
          t("span", [e._v("类目需手动确认")]),
        ],
      ),
      t(
        "div",
        {
          staticClass: "notify-dialog-content",
        },
        [
          t("p", [e._v('检测到"商品类目"在该平台无法完全匹配类目。。。')]),
          t("p", [e._v("为保证商品流量，请手动指定类目并点击“下一步”按钮。")]),
        ],
      ),
      t(
        "div",
        {
          staticClass: "notify-dialog-footer",
          attrs: {
            slot: "footer",
          },
          slot: "footer",
        },
        [
          t(
            "el-button",
            {
              on: {
                click: e.handleTodayNoRemind,
              },
            },
            [e._v("今日不再提醒")],
          ),
          t(
            "el-button",
            {
              attrs: {
                type: "primary",
              },
              on: {
                click: e.handleConfirm,
              },
            },
            [e._v("确定")],
          ),
        ],
        1,
      ),
    ],
  );
}
var i = [];
var s = {
  name: "NotifyDialog",
  data() {
    return {
      dialogVisible: false,
      platform: "",
      resolvePromise: null,
    };
  },
  watch: {
    dialogVisible(e) {
      if (e) {
        this.$nextTick(() => {
          const e = document.querySelector(
            ".el-dialog__wrapper .notify-dialog-custom",
          );
          if (e) {
            const t = e.closest(".el-dialog__wrapper");
            if (t) {
              t.style.zIndex = "1000001";
            }
          }
          const t = document.querySelectorAll(".v-modal");
          if (t.length > 0) {
            const e = t[t.length - 1];
            e.style.zIndex = "1000000";
          }
        });
      }
    },
  },
  methods: {
    show(e) {
      this.platform = e;
      const t = this.getStorageKey();
      const n = localStorage.getItem(t) === "true";
      if (n) {
        return Promise.resolve("todayNoRemind");
      } else {
        this.dialogVisible = true;
        return new Promise((e) => {
          this.resolvePromise = e;
        });
      }
    },
    getStorageKey() {
      const e = this.getTodayDate();
      return `${this.platform}_kdbj_publisher_category_confirm_${e}`;
    },
    getTodayDate() {
      const e = new Date();
      const t = e.getFullYear();
      const n = String(e.getMonth() + 1).padStart(2, "0");
      const r = String(e.getDate()).padStart(2, "0");
      return `${t}-${n}-${r}`;
    },
    handleTodayNoRemind() {
      const e = this.getStorageKey();
      localStorage.setItem(e, "true");
      this.dialogVisible = false;
      if (this.resolvePromise) {
        this.resolvePromise("todayNoRemind");
        this.resolvePromise = null;
      }
    },
    handleConfirm() {
      this.dialogVisible = false;
      if (this.resolvePromise) {
        this.resolvePromise("confirm");
        this.resolvePromise = null;
      }
    },
  },
};
var a = s;
import * as o from "./845.js";
var l = (0, o.A)(a, r, i, false, null, "9812fba2", null);
var c = l.exports;
var u = c;

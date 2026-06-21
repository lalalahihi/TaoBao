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
        title: "批量查询",
        visible: t.visible,
        width: "800px",
        "close-on-click-modal": false,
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
          staticClass: "ali-batch-content",
        },
        [e("p", [t._v("批量查询功能正在开发中...")])],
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
              on: {
                click: t.handleClose,
              },
            },
            [t._v("取 消")],
          ),
          e(
            "el-button",
            {
              attrs: {
                type: "primary",
              },
              on: {
                click: t.handleConfirm,
              },
            },
            [t._v("确 定")],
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
  name: "AliBatch",
  components: {
    KdDialog: o.A,
  },
  props: {
    value: {
      type: Boolean,
      default: false,
    },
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
    handleConfirm() {
      this.$message.info("批量查询功能正在开发中");
      this.handleClose();
    },
  },
};
var r = n;
var l = require("./845.js");
var c = (0, l.A)(r, i, a, false, null, "0d032aa7", null);
var d = c.exports;

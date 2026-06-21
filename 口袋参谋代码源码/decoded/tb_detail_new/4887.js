require.d(exports, {
  A: function () {
    return p;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "transition",
    {
      attrs: {
        name: "kd-dialog-fade",
      },
    },
    [
      t.visible
        ? e("div", [
            t.modal
              ? e("div", {
                  staticClass: "kd-dialog-mask",
                  style: {
                    zIndex: t.currentZIndex,
                  },
                  on: {
                    click: t.handleMaskClick,
                  },
                })
              : t._e(),
            e(
              "div",
              {
                staticClass: "kd-dialog-wrapper",
                class: {
                  "is-fullscreen": t.isFullscreen,
                },
                style: {
                  zIndex: t.currentZIndex + 1,
                },
              },
              [
                e(
                  "div",
                  {
                    ref: "dialog",
                    staticClass: "kd-dialog",
                    class: [
                      t.customClass,
                      {
                        "is-fullscreen": t.isFullscreen,
                        "is-draggable": t.draggable,
                      },
                    ],
                    style: t.dialogStyle,
                  },
                  [
                    t.showHeader
                      ? e(
                          "div",
                          {
                            staticClass: "kd-dialog-header",
                            class: {
                              "is-draggable": t.draggable,
                            },
                            on: {
                              mousedown: t.handleDragStart,
                            },
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "kd-dialog-header-left",
                              },
                              [
                                t.pluginConfig.pluginImg
                                  ? e("img", {
                                      staticClass: "kd-dialog-logo",
                                      attrs: {
                                        src: t.pluginConfig.pluginImg,
                                        alt: "logo",
                                      },
                                    })
                                  : t._e(),
                                t.pluginConfig.pluginName
                                  ? e(
                                      "span",
                                      {
                                        staticClass: "kd-dialog-plugin-name",
                                      },
                                      [t._v(t._s(t.pluginConfig.pluginName))],
                                    )
                                  : t._e(),
                              ],
                            ),
                            e(
                              "div",
                              {
                                staticClass: "kd-dialog-header-content",
                              },
                              [
                                t._t("title", function () {
                                  return [
                                    e(
                                      "span",
                                      {
                                        staticClass: "kd-dialog-title",
                                      },
                                      [t._v(t._s(t.title))],
                                    ),
                                  ];
                                }),
                              ],
                              2,
                            ),
                            e(
                              "div",
                              {
                                staticClass: "kd-dialog-header-actions",
                              },
                              [
                                t.showClearCache
                                  ? e(
                                      "button",
                                      {
                                        staticClass:
                                          "kd-dialog-header-btn kd-dialog-btn-with-text",
                                        attrs: {
                                          title: "清除缓存",
                                        },
                                        on: {
                                          click: function (e) {
                                            e.stopPropagation();
                                            return t.handleClearCache.apply(
                                              null,
                                              arguments,
                                            );
                                          },
                                        },
                                      },
                                      [
                                        e("i", {
                                          staticClass: "el-icon-delete",
                                        }),
                                        e("span", [t._v("清除缓存")]),
                                      ],
                                    )
                                  : t._e(),
                                t.pluginConfig.kfImg
                                  ? e(
                                      "div",
                                      {
                                        ref: "serviceContainer",
                                        staticClass:
                                          "kd-dialog-service-container",
                                        on: {
                                          mouseenter: t.showServiceQrcode,
                                          mouseleave: t.hideServiceQrcode,
                                        },
                                      },
                                      [
                                        e(
                                          "button",
                                          {
                                            staticClass:
                                              "kd-dialog-header-btn kd-dialog-btn-with-text",
                                            attrs: {
                                              title: "联系客服",
                                            },
                                          },
                                          [
                                            e("i", {
                                              staticClass: "el-icon-service",
                                            }),
                                            e("span", [t._v("联系客服")]),
                                          ],
                                        ),
                                      ],
                                    )
                                  : t._e(),
                                t.showFullscreen
                                  ? e(
                                      "button",
                                      {
                                        staticClass: "kd-dialog-header-btn",
                                        attrs: {
                                          title: t.isFullscreen
                                            ? "退出全屏"
                                            : "全屏",
                                        },
                                        on: {
                                          click: function (e) {
                                            e.stopPropagation();
                                            return t.toggleFullscreen.apply(
                                              null,
                                              arguments,
                                            );
                                          },
                                        },
                                      },
                                      [
                                        e("i", {
                                          class: t.isFullscreen
                                            ? "el-icon-copy-document"
                                            : "el-icon-full-screen",
                                        }),
                                      ],
                                    )
                                  : t._e(),
                                t.showClose
                                  ? e(
                                      "button",
                                      {
                                        staticClass:
                                          "kd-dialog-header-btn kd-dialog-close",
                                        attrs: {
                                          title: "关闭",
                                        },
                                        on: {
                                          click: function (e) {
                                            e.stopPropagation();
                                            return t.handleClose.apply(
                                              null,
                                              arguments,
                                            );
                                          },
                                        },
                                      },
                                      [
                                        e("i", {
                                          staticClass: "el-icon-close",
                                        }),
                                      ],
                                    )
                                  : t._e(),
                              ],
                            ),
                          ],
                        )
                      : t._e(),
                    e(
                      "div",
                      {
                        staticClass: "kd-dialog-body",
                        style: t.bodyStyle,
                      },
                      [t._t("default")],
                      2,
                    ),
                    t.showFooter || t.$slots.footer
                      ? e(
                          "div",
                          {
                            staticClass: "kd-dialog-footer",
                          },
                          [
                            t._t("footer", function () {
                              return [
                                e(
                                  "el-button",
                                  {
                                    on: {
                                      click: t.handleClose,
                                    },
                                  },
                                  [t._v("取消")],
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
                                  [t._v("确定")],
                                ),
                              ];
                            }),
                          ],
                          2,
                        )
                      : t._e(),
                  ],
                ),
              ],
            ),
            t.showServiceDialog
              ? e(
                  "div",
                  {
                    staticClass: "kd-service-qrcode-dropdown",
                    style: t.serviceQrcodePosition,
                  },
                  [
                    e("img", {
                      attrs: {
                        src: t.pluginConfig.kfImg,
                        width: "160",
                        height: "160",
                        alt: "客服二维码",
                      },
                    }),
                    e(
                      "div",
                      {
                        staticStyle: {
                          "text-align": "center",
                          color: "#666",
                          "margin-top": "5px",
                          "font-size": "12px",
                        },
                      },
                      [t._v(" 请用微信扫一扫添加微信客服 ")],
                    ),
                  ],
                )
              : t._e(),
          ])
        : t._e(),
    ],
  );
}
var a = [];
var o = require("./4335.js");
class n {
  constructor() {
    this.baseZIndex = 2000;
    this.currentZIndex = this.baseZIndex;
  }
  getNextZIndex() {
    this.currentZIndex += 10;
    return this.currentZIndex;
  }
  reset() {
    this.currentZIndex = this.baseZIndex;
  }
}
const r = new n();
var l = {
  name: "KdDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    fullscreen: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "",
    },
    width: {
      type: String,
      default: "50%",
    },
    height: {
      type: String,
      default: "auto",
    },
    top: {
      type: String,
      default: "15vh",
    },
    showHeader: {
      type: Boolean,
      default: true,
    },
    showClose: {
      type: Boolean,
      default: true,
    },
    showFooter: {
      type: Boolean,
      default: false,
    },
    modal: {
      type: Boolean,
      default: true,
    },
    closeOnClickModal: {
      type: Boolean,
      default: true,
    },
    closeOnPressEscape: {
      type: Boolean,
      default: true,
    },
    zIndex: {
      type: Number,
      default: 0,
    },
    appendToBody: {
      type: Boolean,
      default: true,
    },
    lockScroll: {
      type: Boolean,
      default: true,
    },
    customClass: {
      type: String,
      default: "",
    },
    destroyOnClose: {
      type: Boolean,
      default: false,
    },
    draggable: {
      type: Boolean,
      default: false,
    },
    showFullscreen: {
      type: Boolean,
      default: false,
    },
    showClearCache: {
      type: Boolean,
      default: false,
    },
    maxHeight: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      currentZIndex: 0,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      dialogLeft: 0,
      dialogTop: 0,
      pluginConfig: {
        pluginName: "插件工具",
        pluginImg: "",
        kfImg: "",
      },
      showServiceDialog: false,
      serviceQrcodePosition: {},
    };
  },
  computed: {
    isFullscreen() {
      return this.fullscreen;
    },
    dialogStyle() {
      const t = {
        width: this.isFullscreen ? "100%" : this.width,
        height: this.isFullscreen ? "100%" : this.height,
        marginTop: this.isFullscreen ? "0" : this.top,
      };
      if (this.isFullscreen) {
        t.position = "relative";
        t.left = "0";
        t.top = "0";
      } else if (
        !!this.draggable &&
        (this.dialogLeft !== 0 || this.dialogTop !== 0)
      ) {
        t.position = "absolute";
        t.left = this.dialogLeft + "px";
        t.top = this.dialogTop + "px";
        t.marginTop = "0";
      }
      return t;
    },
    bodyStyle() {
      const t = {};
      if (this.maxHeight) {
        t.maxHeight = this.maxHeight;
        t.overflowY = "auto";
      }
      return t;
    },
  },
  watch: {
    visible(t) {
      if (t) {
        this.open();
      } else {
        this.close();
      }
    },
  },
  mounted() {
    if (this.appendToBody) {
      document.body.appendChild(this.$el);
    }
    if (this.closeOnPressEscape) {
      document.addEventListener("keydown", this.handleKeydown);
    }
    this.loadPluginConfig();
    if (this.visible) {
      this.open();
    }
  },
  beforeDestroy() {
    if (this.closeOnPressEscape) {
      document.removeEventListener("keydown", this.handleKeydown);
    }
    document.removeEventListener("mousemove", this.handleDragMove);
    document.removeEventListener("mouseup", this.handleDragEnd);
    if (this.appendToBody && this.$el && this.$el.parentNode) {
      this.$el.parentNode.removeChild(this.$el);
    }
    if (this.lockScroll) {
      document.body.style.overflow = "";
    }
  },
  methods: {
    async loadPluginConfig() {
      try {
        const t = await o.Ay.getData();
        this.pluginConfig = {
          pluginName: t?.pluginName || "插件工具",
          pluginImg: t?.pluginImg || "",
          kfImg: t?.kfImg || "",
        };
      } catch (t) {
        this.pluginConfig = {
          pluginName: "插件工具",
          pluginImg: "",
          kfImg: "",
        };
      }
    },
    showServiceQrcode() {
      if (this.pluginConfig.kfImg) {
        this.calculateServiceQrcodePosition();
        this.showServiceDialog = true;
      }
    },
    hideServiceQrcode() {
      this.showServiceDialog = false;
    },
    calculateServiceQrcodePosition() {
      this.$nextTick(() => {
        const t = this.$refs.serviceContainer;
        if (t) {
          const e = t.getBoundingClientRect();
          this.serviceQrcodePosition = {
            position: "fixed",
            top: e.bottom + 8 + "px",
            left: e.left + e.width / 2 - 90 + "px",
            zIndex: this.currentZIndex + 10,
          };
        }
      });
    },
    open() {
      if (this.zIndex > 0) {
        this.currentZIndex = this.zIndex;
      } else {
        this.currentZIndex = r.getNextZIndex();
      }
      if (window.ELEMENT && window.ELEMENT.MessageBox) {
        window.ELEMENT.MessageBox.setDefaults({
          zIndex: this.currentZIndex + 100,
        });
      }
      if (this.lockScroll) {
        document.body.style.overflow = "hidden";
      }
      this.$emit("open");
      this.$nextTick(() => {
        this.$emit("opened");
      });
    },
    close() {
      if (this.lockScroll) {
        document.body.style.overflow = "";
      }
      if (this.isFullscreen) {
        this.$emit("update:fullscreen", false);
      }
      if (this.draggable) {
        this.dialogLeft = 0;
        this.dialogTop = 0;
      }
      this.$emit("close");
      this.$nextTick(() => {
        this.$emit("closed");
      });
    },
    handleClose() {
      this.$emit("update:visible", false);
      this.$emit("close");
    },
    handleConfirm() {
      this.$emit("confirm");
    },
    handleMaskClick() {
      if (this.closeOnClickModal) {
        this.handleClose();
      }
    },
    handleKeydown(t) {
      if (t.key === "Escape" && this.visible) {
        this.handleClose();
      }
    },
    toggleFullscreen() {
      this.$emit("update:fullscreen", !this.isFullscreen);
      this.$emit("fullscreen-change", !this.isFullscreen);
    },
    handleClearCache() {
      this.$confirm("确定要清除所有缓存并刷新页面吗？", "清除缓存", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          if (
            window.chrome &&
            window.chrome.runtime &&
            window.chrome.runtime.sendMessage
          ) {
            chrome.runtime.sendMessage(
              {
                type: "clear_cache_and_refresh",
              },
              (t) => {
                this.$message.success("缓存清除成功，页面即将刷新");
                setTimeout(() => {
                  location.reload();
                }, 500);
              },
            );
          } else {
            this.$message.warning("缓存清除功能不可用，将直接刷新页面");
            setTimeout(() => {
              location.reload();
            }, 500);
          }
        })
        .catch(() => {});
    },
    handleDragStart(t) {
      if (!this.draggable || this.isFullscreen) {
        return;
      }
      this.isDragging = true;
      const e = this.$refs.dialog;
      const s = e.getBoundingClientRect();
      this.dragStartX = t.clientX - s.left;
      this.dragStartY = t.clientY - s.top;
      if (this.dialogLeft === 0 && this.dialogTop === 0) {
        this.dialogLeft = s.left;
        this.dialogTop = s.top;
      }
      document.addEventListener("mousemove", this.handleDragMove);
      document.addEventListener("mouseup", this.handleDragEnd);
      e.style.cursor = "move";
      document.body.style.userSelect = "none";
    },
    handleDragMove(t) {
      if (!this.isDragging) {
        return;
      }
      let e = t.clientX - this.dragStartX;
      let s = t.clientY - this.dragStartY;
      const i = this.$refs.dialog;
      const a = i.getBoundingClientRect();
      const o = window.innerWidth - a.width;
      const n = window.innerHeight - a.height;
      e = Math.max(0, Math.min(e, o));
      s = Math.max(0, Math.min(s, n));
      this.dialogLeft = e;
      this.dialogTop = s;
    },
    handleDragEnd() {
      if (!this.isDragging) {
        return;
      }
      this.isDragging = false;
      document.removeEventListener("mousemove", this.handleDragMove);
      document.removeEventListener("mouseup", this.handleDragEnd);
      const t = this.$refs.dialog;
      t.style.cursor = "";
      document.body.style.userSelect = "";
    },
  },
};
var c = l;
var d = require("./845.js");
var u = (0, d.A)(c, i, a, false, null, "e207c374", null);
var p = u.exports;

require.d(exports, {
  e: function () {
    return b;
  },
  A: function () {
    return C;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "transition",
    {
      attrs: {
        name: "kd-dialog-fade",
      },
    },
    [
      e.visible
        ? t("div", [
            e.modal
              ? t("div", {
                  staticClass: "kd-dialog-mask",
                  style: {
                    zIndex: e.currentZIndex,
                  },
                  on: {
                    click: e.handleMaskClick,
                  },
                })
              : e._e(),
            t(
              "div",
              {
                staticClass: "kd-dialog-wrapper",
                class: {
                  "is-fullscreen": e.isFullscreen,
                },
                style: {
                  zIndex: e.currentZIndex + 1,
                },
              },
              [
                t(
                  "div",
                  {
                    ref: "dialog",
                    staticClass: "kd-dialog",
                    class: [
                      e.customClass,
                      {
                        "is-fullscreen": e.isFullscreen,
                        "is-draggable": e.draggable,
                      },
                    ],
                    style: e.dialogStyle,
                  },
                  [
                    e.showHeader
                      ? t(
                          "div",
                          {
                            staticClass: "kd-dialog-header",
                            class: {
                              "is-draggable": e.draggable,
                            },
                            on: {
                              mousedown: e.handleDragStart,
                            },
                          },
                          [
                            t(
                              "div",
                              {
                                staticClass: "kd-dialog-header-left",
                              },
                              [
                                e.pluginConfig.pluginImg
                                  ? t("img", {
                                      staticClass: "kd-dialog-logo",
                                      attrs: {
                                        src: e.pluginConfig.pluginImg,
                                        alt: "logo",
                                      },
                                    })
                                  : e._e(),
                                e.showPluginNameLeft
                                  ? t(
                                      "span",
                                      {
                                        staticClass: "kd-dialog-plugin-name",
                                      },
                                      [
                                        e._v(
                                          " " +
                                            e._s(e.pluginConfig.pluginName) +
                                            " ",
                                        ),
                                      ],
                                    )
                                  : e._e(),
                              ],
                            ),
                            t(
                              "div",
                              {
                                staticClass: "kd-dialog-header-content",
                                style: e.kdDialogHeaderContentHostSafeStyle,
                              },
                              [
                                t(
                                  "div",
                                  {
                                    staticClass: "kd-dialog-header-title-slot",
                                    style: e.kdDialogTitleSlotHostSafeStyle,
                                  },
                                  [
                                    e._t("title", function () {
                                      return [
                                        e.titleText
                                          ? t(
                                              "span",
                                              {
                                                staticClass: "kd-dialog-title",
                                                style:
                                                  e.kdDialogTitleHostSafeStyle,
                                              },
                                              [e._v(e._s(e.titleText))],
                                            )
                                          : e._e(),
                                      ];
                                    }),
                                  ],
                                  2,
                                ),
                                e.showPluginNameSuffix
                                  ? t(
                                      "span",
                                      {
                                        staticClass: "kd-dialog-site-name",
                                        style: e.kdDialogSiteNameHostSafeStyle,
                                      },
                                      [
                                        e._v(
                                          " " +
                                            e._s(e.pluginConfig.pluginName) +
                                            " ",
                                        ),
                                      ],
                                    )
                                  : e._e(),
                              ],
                            ),
                            t(
                              "div",
                              {
                                staticClass: "kd-dialog-header-actions",
                              },
                              [
                                e.showClearCache
                                  ? t(
                                      "button",
                                      {
                                        staticClass:
                                          "kd-dialog-header-btn kd-dialog-btn-with-text",
                                        attrs: {
                                          title: "清除缓存",
                                        },
                                        on: {
                                          click: function (t) {
                                            t.stopPropagation();
                                            return e.handleClearCache.apply(
                                              null,
                                              arguments,
                                            );
                                          },
                                        },
                                      },
                                      [
                                        t("i", {
                                          staticClass: "el-icon-delete",
                                        }),
                                        t("span", [e._v("清除缓存")]),
                                      ],
                                    )
                                  : e._e(),
                                e.pluginConfig.kfImg
                                  ? t(
                                      "div",
                                      {
                                        ref: "serviceContainer",
                                        staticClass:
                                          "kd-dialog-service-container",
                                        on: {
                                          mouseenter: e.showServiceQrcode,
                                          mouseleave: e.hideServiceQrcode,
                                        },
                                      },
                                      [
                                        t(
                                          "button",
                                          {
                                            staticClass:
                                              "kd-dialog-header-btn kd-dialog-btn-with-text",
                                            attrs: {
                                              title: "联系客服",
                                            },
                                          },
                                          [
                                            t("i", {
                                              staticClass: "el-icon-service",
                                            }),
                                            t("span", [e._v("联系客服")]),
                                          ],
                                        ),
                                      ],
                                    )
                                  : e._e(),
                                e.showFullscreen
                                  ? t(
                                      "button",
                                      {
                                        staticClass: "kd-dialog-header-btn",
                                        attrs: {
                                          title: e.isFullscreen
                                            ? "退出全屏"
                                            : "全屏",
                                        },
                                        on: {
                                          click: function (t) {
                                            t.stopPropagation();
                                            return e.toggleFullscreen.apply(
                                              null,
                                              arguments,
                                            );
                                          },
                                        },
                                      },
                                      [
                                        t("i", {
                                          class: e.isFullscreen
                                            ? "el-icon-copy-document"
                                            : "el-icon-full-screen",
                                        }),
                                      ],
                                    )
                                  : e._e(),
                                e.showClose
                                  ? t(
                                      "button",
                                      {
                                        staticClass:
                                          "kd-dialog-header-btn kd-dialog-close",
                                        attrs: {
                                          title: "关闭",
                                        },
                                        on: {
                                          click: function (t) {
                                            t.stopPropagation();
                                            return e.handleClose.apply(
                                              null,
                                              arguments,
                                            );
                                          },
                                        },
                                      },
                                      [
                                        t("i", {
                                          staticClass: "el-icon-close",
                                        }),
                                      ],
                                    )
                                  : e._e(),
                              ],
                            ),
                          ],
                        )
                      : e._e(),
                    t(
                      "div",
                      {
                        staticClass: "kd-dialog-body",
                        style: e.bodyStyle,
                      },
                      [e._t("default")],
                      2,
                    ),
                    e.showFooter || e.$slots.footer
                      ? t(
                          "div",
                          {
                            staticClass: "kd-dialog-footer",
                          },
                          [
                            e._t("footer", function () {
                              return [
                                t(
                                  "el-button",
                                  {
                                    on: {
                                      click: e.handleClose,
                                    },
                                  },
                                  [e._v("取消")],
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
                              ];
                            }),
                          ],
                          2,
                        )
                      : e._e(),
                  ],
                ),
              ],
            ),
            e.showServiceDialog
              ? t(
                  "div",
                  {
                    staticClass: "kd-service-qrcode-dropdown",
                    style: e.serviceQrcodePosition,
                  },
                  [
                    t("img", {
                      attrs: {
                        src: e.pluginConfig.kfImg,
                        width: "160",
                        height: "160",
                        alt: "客服二维码",
                      },
                    }),
                    t(
                      "div",
                      {
                        staticStyle: {
                          "text-align": "center",
                          color: "#666",
                          "margin-top": "5px",
                          "font-size": "12px",
                        },
                      },
                      [e._v(" 请用微信扫一扫添加微信客服 ")],
                    ),
                  ],
                )
              : e._e(),
          ])
        : e._e(),
    ],
  );
}
var i = [];
require("./4114.js");
var s = require("./4335.js");
var a = require("./9883.js");
const o = [];
function l(e) {
  try {
    o.push(a.A.zIndex);
    a.A.zIndex = Math.max(a.A.zIndex, e);
  } catch (t) {}
}
function c() {
  try {
    const e = o.pop();
    if (e !== undefined) {
      a.A.zIndex = e;
    }
  } catch (e) {}
}
class u {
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
const d = new u();
const p = [];
function h() {
  if (p.length) {
    return Math.max(...p.map((e) => e.maskZ));
  } else {
    return 0;
  }
}
function f(e, t) {
  const n = h();
  const r = n > 0 ? n + 2 : 0;
  if (e > 0) {
    return Math.max(e, r || e);
  }
  if (r > 0) {
    return r;
  }
  let i = d.getNextZIndex();
  if (t > 0) {
    i = Math.max(i, t);
  }
  return i;
}
const m = 10000;
function g(e) {
  const t = Number(e);
  if (!Number.isFinite(t)) {
    return 2000;
  }
  const n = Math.floor(t);
  return Math.min(Math.max(n, 1), 2147483646);
}
const y = "cj-kd-toast-z-bridge";
function _() {
  if (typeof document === "undefined") {
    return;
  }
  if (document.getElementById(y)) {
    return;
  }
  const e = document.createElement("style");
  e.id = y;
  e.textContent =
    ".el-message,.el-notification{ z-index: var(--cj-kd-toast-z, 50000) !important; }";
  document.head.appendChild(e);
}
function w() {
  if (typeof document === "undefined") {
    return;
  }
  const e = h();
  if (e <= 0) {
    document.documentElement.style.removeProperty("--cj-kd-toast-z");
  } else {
    document.documentElement.style.setProperty(
      "--cj-kd-toast-z",
      String(g(e + 25000)),
    );
  }
}
function b(e) {
  const t = Number(e);
  if (typeof t !== "number" || !(t > 10)) {
    return;
  }
  const n = t - 10;
  d.baseZIndex = n;
  d.currentZIndex = n;
}
var v = {
  name: "KdDialog",
  inheritAttrs: false,
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    fullscreen: {
      type: Boolean,
      default: false,
    },
    dialogTitle: {
      type: [String, Number],
      default: "",
    },
    title: {
      type: [String, Number],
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
    hostFloorZIndex: {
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
      kdSyncedElementPopupZ: false,
      _kdMbDefaultsSnapshot: undefined,
    };
  },
  computed: {
    titleText() {
      const e = (e) => {
        if (e === null || e === undefined) {
          return "";
        }
        const t = String(e).trim();
        if (t === "") {
          return "";
        } else {
          return String(e);
        }
      };
      const t = [];
      t.push(this.dialogTitle, this.title);
      if (this.$attrs) {
        t.push(
          this.$attrs["dialog-title"],
          this.$attrs.dialogTitle,
          this.$attrs.title,
        );
      }
      const n = this.$vnode;
      if (n && n.componentOptions && n.componentOptions.propsData) {
        const e = n.componentOptions.propsData;
        t.push(e.dialogTitle, e.title);
      }
      if (n && n.data) {
        const e = n.data.attrs;
        if (e) {
          t.push(e["dialog-title"], e.dialogTitle, e.title);
        }
        if (n.data.domProps && n.data.domProps.title != null) {
          t.push(n.data.domProps.title);
        }
      }
      for (let r = 0; r < t.length; r++) {
        const n = e(t[r]);
        if (n) {
          return n;
        }
      }
      return "";
    },
    hasTitleSlotContent() {
      const e = this.$slots.title;
      return !!e && (Array.isArray(e) ? e.length > 0 : typeof e === "function");
    },
    showPluginNameLeft() {
      const e = this.pluginConfig && this.pluginConfig.pluginName;
      return (
        !!e && !String(this.titleText || "").trim() && !this.hasTitleSlotContent
      );
    },
    showPluginNameSuffix() {
      const e = this.pluginConfig && this.pluginConfig.pluginName;
      if (!e) {
        return false;
      }
      const t = String(this.titleText || "").trim().length > 0;
      return t || this.hasTitleSlotContent;
    },
    kdDialogHeaderContentHostSafeStyle() {
      return "flex:1 1 0% !important;-webkit-flex:1 1 0% !important;min-width:0 !important;width:0 !important;display:flex !important;align-items:center !important;gap:8px !important;overflow:hidden !important;";
    },
    kdDialogTitleSlotHostSafeStyle() {
      return "flex:1 1 0% !important;-webkit-flex:1 1 0% !important;min-width:0 !important;width:0 !important;overflow:hidden !important;max-width:100% !important;";
    },
    kdDialogTitleHostSafeStyle() {
      if (this.titleText) {
        return "display:block !important;visibility:visible !important;opacity:1 !important;font-size:16px !important;font-weight:600 !important;color:#303133 !important;line-height:24px !important;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;min-width:1px !important;max-width:100% !important;box-sizing:border-box !important;";
      } else {
        return "";
      }
    },
    kdDialogSiteNameHostSafeStyle() {
      return "flex-shrink:0 !important;max-width:42% !important;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;";
    },
    isFullscreen() {
      return this.fullscreen;
    },
    dialogStyle() {
      const e = {
        width: this.isFullscreen ? "100%" : this.width,
        height: this.isFullscreen ? "100%" : this.height,
        marginTop: this.isFullscreen ? "0" : this.top,
      };
      if (this.isFullscreen) {
        e.position = "relative";
        e.left = "0";
        e.top = "0";
      } else if (
        !!this.draggable &&
        (this.dialogLeft !== 0 || this.dialogTop !== 0)
      ) {
        e.position = "absolute";
        e.left = this.dialogLeft + "px";
        e.top = this.dialogTop + "px";
        e.marginTop = "0";
      }
      return e;
    },
    bodyStyle() {
      const e = {};
      if (this.maxHeight) {
        e.maxHeight = this.maxHeight;
        e.overflowY = "auto";
      }
      return e;
    },
  },
  watch: {
    visible(e) {
      if (e) {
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
    this.cleanupKdDialogLayer();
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
    cleanupKdDialogLayer() {
      const e = p.findIndex((e) => e.instance === this);
      if (e >= 0) {
        p.splice(e, 1);
      }
      if (this.kdSyncedElementPopupZ) {
        c();
        this.kdSyncedElementPopupZ = false;
      }
      if (this._kdMbDefaultsSnapshot !== undefined) {
        try {
          if (
            typeof window !== "undefined" &&
            window.ELEMENT &&
            window.ELEMENT.MessageBox
          ) {
            const e = this._kdMbDefaultsSnapshot;
            window.ELEMENT.MessageBox.setDefaults(
              e && typeof e === "object"
                ? {
                    ...e,
                  }
                : {},
            );
          }
        } catch (t) {}
        this._kdMbDefaultsSnapshot = undefined;
      }
      w();
    },
    async loadPluginConfig() {
      try {
        const e = await s.Ay.getData();
        this.pluginConfig = {
          pluginName: e?.pluginName || "插件工具",
          pluginImg: e?.pluginImg || "",
          kfImg: e?.kfImg || "",
        };
      } catch (e) {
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
        const e = this.$refs.serviceContainer;
        if (e) {
          const t = e.getBoundingClientRect();
          this.serviceQrcodePosition = {
            position: "fixed",
            top: t.bottom + 8 + "px",
            left: t.left + t.width / 2 - 90 + "px",
            zIndex: g(this.currentZIndex + 10),
          };
        }
      });
    },
    open() {
      const e = p.findIndex((e) => e.instance === this);
      if (e >= 0) {
        p.splice(e, 1);
      }
      if (this.kdSyncedElementPopupZ) {
        c();
        this.kdSyncedElementPopupZ = false;
      }
      if (this._kdMbDefaultsSnapshot !== undefined) {
        try {
          if (
            typeof window !== "undefined" &&
            window.ELEMENT &&
            window.ELEMENT.MessageBox
          ) {
            const e = this._kdMbDefaultsSnapshot;
            window.ELEMENT.MessageBox.setDefaults(
              e && typeof e === "object"
                ? {
                    ...e,
                  }
                : {},
            );
          }
        } catch (u) {}
        this._kdMbDefaultsSnapshot = undefined;
      }
      this.currentZIndex = g(f(this.zIndex, this.hostFloorZIndex));
      p.push({
        instance: this,
        maskZ: this.currentZIndex,
      });
      const t = this.currentZIndex;
      const n = g(t + 1);
      const r = g(t + m);
      const i = Math.max(n + 1, r);
      if (window.ELEMENT && window.ELEMENT.MessageBox) {
        const e = window.ELEMENT.MessageBox;
        const t =
          e.defaults && typeof e.defaults === "object"
            ? {
                ...e.defaults,
              }
            : {};
        this._kdMbDefaultsSnapshot = t;
        e.setDefaults({
          ...t,
          zIndex: i,
        });
      }
      const s = g(t + 500);
      const a = g(t + m);
      const o = Math.max(s, a);
      try {
        l(o);
        this.kdSyncedElementPopupZ = true;
      } catch (u) {}
      _();
      w();
      if (this.lockScroll) {
        document.body.style.overflow = "hidden";
      }
      this.$emit("open");
      this.$nextTick(() => {
        this.$emit("opened");
      });
    },
    close() {
      this.cleanupKdDialogLayer();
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
    handleKeydown(e) {
      if (e.key === "Escape" && this.visible) {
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
              (e) => {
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
    handleDragStart(e) {
      if (!this.draggable || this.isFullscreen) {
        return;
      }
      this.isDragging = true;
      const t = this.$refs.dialog;
      const n = t.getBoundingClientRect();
      this.dragStartX = e.clientX - n.left;
      this.dragStartY = e.clientY - n.top;
      if (this.dialogLeft === 0 && this.dialogTop === 0) {
        this.dialogLeft = n.left;
        this.dialogTop = n.top;
      }
      document.addEventListener("mousemove", this.handleDragMove);
      document.addEventListener("mouseup", this.handleDragEnd);
      t.style.cursor = "move";
      document.body.style.userSelect = "none";
    },
    handleDragMove(e) {
      if (!this.isDragging) {
        return;
      }
      let t = e.clientX - this.dragStartX;
      let n = e.clientY - this.dragStartY;
      const r = this.$refs.dialog;
      const i = r.getBoundingClientRect();
      const s = window.innerWidth - i.width;
      const a = window.innerHeight - i.height;
      t = Math.max(0, Math.min(t, s));
      n = Math.max(0, Math.min(n, a));
      this.dialogLeft = t;
      this.dialogTop = n;
    },
    handleDragEnd() {
      if (!this.isDragging) {
        return;
      }
      this.isDragging = false;
      document.removeEventListener("mousemove", this.handleDragMove);
      document.removeEventListener("mouseup", this.handleDragEnd);
      const e = this.$refs.dialog;
      e.style.cursor = "";
      document.body.style.userSelect = "";
    },
  },
};
var k = v;
var S = require("./845.js");
var x = (0, S.A)(k, r, i, false, null, null, null);
var C = x.exports;

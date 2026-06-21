require.d(exports, {
  A: function () {
    return f;
  },
});
var r = require("./4335.js");
function i() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticClass: "move-progress-popup-root",
    },
    [
      e.center.visible
        ? t(
            "div",
            {
              staticClass: "kdds-center-dialog",
              class: {
                "kdds-center-dialog--loading": e.center.isSuccess,
              },
              attrs: {
                id: "kdds-center-dialog",
                "data-is-success": e.center.isSuccess,
              },
              on: {
                click: function (t) {
                  if (t.target !== t.currentTarget) {
                    return null;
                  } else {
                    return e.onCenterMaskClick.apply(null, arguments);
                  }
                },
              },
            },
            [
              t(
                "div",
                {
                  staticClass: "kdds-center-panel",
                  class: e.center.isSuccess
                    ? "kdds-center-panel--ok"
                    : "kdds-center-panel--err",
                },
                [
                  t(
                    "button",
                    {
                      staticClass: "kdds-center-close",
                      attrs: {
                        id: "kdds-center-close-btn",
                        type: "button",
                        title: "关闭弹窗",
                      },
                      on: {
                        click: function (t) {
                          return e.closeCenterDialog(true);
                        },
                      },
                    },
                    [e._v(" × ")],
                  ),
                  t(
                    "div",
                    {
                      staticClass: "kdds-center-icon-wrap",
                    },
                    [
                      t(
                        "div",
                        {
                          staticClass: "kdds-center-icon",
                          class: e.center.isSuccess
                            ? "kdds-center-icon--pulse"
                            : "kdds-center-icon--shake",
                          attrs: {
                            id: "kdds-center-icon",
                          },
                        },
                        [
                          e._v(
                            " " + e._s(e.center.isSuccess ? "🚀" : "❌") + " ",
                          ),
                        ],
                      ),
                    ],
                  ),
                  t(
                    "h2",
                    {
                      staticClass: "kdds-center-title",
                      attrs: {
                        id: "kdds-center-title",
                      },
                    },
                    [e._v(e._s(e.center.title))],
                  ),
                  t(
                    "p",
                    {
                      staticClass: "kdds-center-message",
                      attrs: {
                        id: "kdds-center-message",
                      },
                    },
                    [e._v(e._s(e.center.message))],
                  ),
                  e.center.isSuccess
                    ? t(
                        "p",
                        {
                          staticClass: "kdds-center-captcha-hint",
                        },
                        [
                          e._v(
                            " 若页面出现滑块/验证码，可直接在下方操作；本弹窗不拦截点击。 ",
                          ),
                        ],
                      )
                    : e._e(),
                  t(
                    "div",
                    {
                      staticClass: "kdds-center-loading",
                      style: {
                        display: e.center.isSuccess ? "block" : "none",
                      },
                      attrs: {
                        id: "kdds-center-loading",
                      },
                    },
                    [
                      t("div", {
                        staticClass: "kdds-center-spinner",
                      }),
                    ],
                  ),
                ],
              ),
            ],
          )
        : e._e(),
      t(
        "transition",
        {
          attrs: {
            name: "kdds-pb-slide",
          },
        },
        [
          e.progressMounted
            ? t(
                "div",
                {
                  key: "kdds-progress-bar",
                  class: [
                    "kdds-progress-bar",
                    e.progress.expanded ? "expanded" : "collapsed",
                  ],
                  attrs: {
                    id: "kdds-progress-bar",
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "kdds-progress-header",
                      class: {
                        "kdds-progress-header--done": e.progress.flowCompleted,
                      },
                    },
                    [
                      t(
                        "div",
                        {
                          staticClass: "kdds-progress-header-left",
                        },
                        [
                          e.logo
                            ? t("img", {
                                staticClass: "kdds-progress-logo",
                                attrs: {
                                  src: e.logo,
                                  alt: "logo",
                                },
                              })
                            : t(
                                "span",
                                {
                                  staticClass: "kdds-progress-logo-fallback",
                                },
                                [e._v("📊")],
                              ),
                          t(
                            "span",
                            {
                              staticClass: "kdds-progress-title",
                            },
                            [e._v(e._s(e.panelTitle))],
                          ),
                        ],
                      ),
                      t(
                        "div",
                        {
                          staticClass: "kdds-progress-header-actions",
                        },
                        [
                          e.contactInfo.qrcode
                            ? t(
                                "button",
                                {
                                  staticClass: "kdds-progress-icon-btn",
                                  attrs: {
                                    id: "kdds-contact-btn",
                                    type: "button",
                                    title: "联系客服",
                                  },
                                  on: {
                                    click: e.openContact,
                                  },
                                },
                                [e._v(" 💬 ")],
                              )
                            : e._e(),
                          t(
                            "button",
                            {
                              staticClass: "kdds-progress-icon-btn",
                              attrs: {
                                id: "kdds-close-btn",
                                type: "button",
                                title: "关闭111",
                              },
                              on: {
                                click: e.closeProgressBar,
                              },
                            },
                            [e._v(" × ")],
                          ),
                        ],
                      ),
                    ],
                  ),
                  t(
                    "div",
                    {
                      staticClass: "kdds-progress-toggle-wrap",
                    },
                    [
                      t(
                        "button",
                        {
                          staticClass: "kdds-progress-toggle",
                          attrs: {
                            id: "kdds-toggle-btn",
                            type: "button",
                          },
                          on: {
                            click: e.toggleExpand,
                          },
                        },
                        [
                          t(
                            "span",
                            {
                              attrs: {
                                id: "kdds-toggle-icon",
                              },
                            },
                            [e._v(e._s(e.progress.expanded ? "▲" : "▼"))],
                          ),
                          t(
                            "span",
                            {
                              attrs: {
                                id: "kdds-toggle-text",
                              },
                            },
                            [e._v(e._s(e.progress.expanded ? "收起" : "展开"))],
                          ),
                        ],
                      ),
                    ],
                  ),
                  t(
                    "div",
                    {
                      staticClass: "kdds-steps-container",
                      style: {
                        display: e.progress.expanded ? "block" : "none",
                      },
                      attrs: {
                        id: "kdds-steps-container",
                      },
                    },
                    [
                      t(
                        "div",
                        {
                          staticClass: "kdds-steps-caption",
                        },
                        [
                          t("span", [e._v("步骤详情")]),
                          t("span", [e._v("状态")]),
                        ],
                      ),
                      t(
                        "div",
                        {
                          staticClass: "kdds-steps-list",
                          attrs: {
                            id: "kdds-steps-list",
                          },
                        },
                        [
                          e.stepsOrdered.length === 0
                            ? [
                                t(
                                  "div",
                                  {
                                    staticClass: "kdds-steps-empty",
                                  },
                                  [e._v("暂无步骤")],
                                ),
                              ]
                            : e._e(),
                          e._l(e.stepsOrdered, function (n) {
                            return t(
                              "div",
                              {
                                key: n.name,
                                staticClass: "kdds-step",
                                class: n.isSuccess
                                  ? "kdds-step--ok"
                                  : "kdds-step--fail",
                                attrs: {
                                  id: "kdds-step-" + e.hashCode(n.name),
                                },
                              },
                              [
                                t(
                                  "div",
                                  {
                                    staticClass: "kdds-step-head",
                                  },
                                  [
                                    t(
                                      "span",
                                      {
                                        staticClass: "kdds-step-name",
                                      },
                                      [e._v(e._s(n.name))],
                                    ),
                                    t(
                                      "span",
                                      {
                                        staticClass: "kdds-step-icon",
                                      },
                                      [e._v(e._s(n.isSuccess ? "✅" : "❌"))],
                                    ),
                                  ],
                                ),
                                n.details && n.details.trim()
                                  ? t(
                                      "div",
                                      {
                                        staticClass: "kdds-step-details",
                                        attrs: {
                                          title: n.details,
                                        },
                                      },
                                      [
                                        e._v(
                                          " " +
                                            e._s(e.truncateDetails(n.details)) +
                                            " ",
                                        ),
                                      ],
                                    )
                                  : e._e(),
                                n.timestamp
                                  ? t(
                                      "div",
                                      {
                                        staticClass: "kdds-step-time",
                                      },
                                      [
                                        e._v(
                                          " " +
                                            e._s(e.formatTime(n.timestamp)) +
                                            " ",
                                        ),
                                      ],
                                    )
                                  : e._e(),
                              ],
                            );
                          }),
                        ],
                        2,
                      ),
                    ],
                  ),
                ],
              )
            : e._e(),
        ],
      ),
      e.contact.visible
        ? t(
            "div",
            {
              staticClass: "kdds-contact-overlay",
              attrs: {
                id: "kdds-contact-dialog",
              },
              on: {
                click: function (t) {
                  if (t.target !== t.currentTarget) {
                    return null;
                  } else {
                    return e.closeContact.apply(null, arguments);
                  }
                },
              },
            },
            [
              t(
                "div",
                {
                  staticClass: "kdds-contact-panel",
                },
                [
                  t(
                    "button",
                    {
                      staticClass: "kdds-contact-close",
                      attrs: {
                        id: "kdds-contact-close-btn",
                        type: "button",
                        title: "关闭",
                      },
                      on: {
                        click: e.closeContact,
                      },
                    },
                    [e._v(" × ")],
                  ),
                  t(
                    "h2",
                    {
                      staticClass: "kdds-contact-title",
                    },
                    [e._v("联系客服")],
                  ),
                  e.contactInfo.qrcode
                    ? [
                        t(
                          "div",
                          {
                            staticClass: "kdds-contact-qr-wrap",
                          },
                          [
                            t(
                              "p",
                              {
                                staticClass: "kdds-contact-hint",
                              },
                              [e._v("扫码添加客服微信")],
                            ),
                            t("img", {
                              staticClass: "kdds-contact-qr",
                              attrs: {
                                src: e.contactInfo.qrcode,
                                alt: "客服二维码",
                              },
                            }),
                          ],
                        ),
                      ]
                    : e._e(),
                  e.contactInfo.phone
                    ? t(
                        "div",
                        {
                          staticClass: "kdds-contact-line",
                        },
                        [
                          e._v(
                            " 📞 客服电话：" + e._s(e.contactInfo.phone) + " ",
                          ),
                        ],
                      )
                    : e._e(),
                  e.contactInfo.qq
                    ? t(
                        "div",
                        {
                          staticClass: "kdds-contact-line",
                        },
                        [e._v(" 💬 QQ：" + e._s(e.contactInfo.qq) + " ")],
                      )
                    : e._e(),
                  e.contactInfo.wechat
                    ? t(
                        "div",
                        {
                          staticClass: "kdds-contact-line",
                        },
                        [e._v(" 📱 微信：" + e._s(e.contactInfo.wechat) + " ")],
                      )
                    : e._e(),
                ],
                2,
              ),
            ],
          )
        : e._e(),
    ],
    1,
  );
}
var s = [];
require("./4114.js");
var a = {
  name: "MoveProgressPopupView",
  data() {
    return {
      panelTitle: "口袋搬家",
      logo: "",
      contactInfo: {
        qrcode: "",
        phone: "",
        qq: "",
        wechat: "",
      },
      center: {
        visible: false,
        title: "",
        message: "",
        isSuccess: true,
      },
      centerUserClosed: false,
      progressMounted: false,
      progress: {
        expanded: true,
        flowCompleted: false,
      },
      stepsMap: {},
      stepsOrder: [],
      contact: {
        visible: false,
      },
    };
  },
  computed: {
    stepsOrdered() {
      return this.stepsOrder.map((e) => {
        const t = this.stepsMap[e];
        if (t) {
          return {
            name: e,
            ...t,
          };
        } else {
          return {
            name: e,
            isSuccess: true,
            details: "",
            timestamp: 0,
          };
        }
      });
    },
  },
  methods: {
    syncBranding({ title: e, logo: t, contactInfo: n }) {
      if (e != null) {
        this.panelTitle = e;
      }
      if (t != null) {
        this.logo = t || "";
      }
      if (n && typeof n === "object") {
        this.contactInfo = {
          qrcode: n.qrcode || "",
          phone: n.phone || "",
          qq: n.qq || "",
          wechat: n.wechat || "",
        };
      }
    },
    showCenterDialog(e, t = "", n = true) {
      if (!this.centerUserClosed || !n) {
        if (!n) {
          this.centerUserClosed = false;
        }
        this.center = {
          visible: true,
          title: e,
          message: t,
          isSuccess: n,
        };
      }
    },
    updateCenterMessage(e) {
      this.center.message = e;
    },
    hideCenterDialog() {
      this.center.visible = false;
    },
    closeCenterDialog(e = false) {
      if (e) {
        this.centerUserClosed = true;
      }
      this.hideCenterDialog();
    },
    onCenterMaskClick() {},
    showProgressBar(e = true) {
      this.progress.flowCompleted = false;
      this.progress.expanded = e !== false;
      this.progressMounted = true;
    },
    hideProgressBar() {
      this.progressMounted = false;
    },
    closeProgressBar() {
      this.hideProgressBar();
    },
    toggleExpand() {
      this.progress.expanded = !this.progress.expanded;
    },
    openContact() {
      this.contact.visible ||= true;
    },
    closeContact() {
      this.contact.visible = false;
    },
    hashCode(e) {
      let t = 0;
      for (let n = 0; n < e.length; n++) {
        const r = e.charCodeAt(n);
        t = (t << 5) - t + r;
        t |= 0;
      }
      return Math.abs(t).toString(36);
    },
    truncateDetails(e) {
      const t = 50;
      if (!e || e.length <= t) {
        return e || "";
      } else {
        return e.substring(0, t) + "...";
      }
    },
    formatTime(e) {
      const t = Date.now();
      const n = t - e;
      if (n < 1000) {
        return "刚刚";
      } else if (n < 60000) {
        return `${Math.floor(n / 1000)}秒前`;
      } else if (n < 3600000) {
        return `${Math.floor(n / 60000)}分钟前`;
      } else if (n < 86400000) {
        return `${Math.floor(n / 3600000)}小时前`;
      } else {
        return new Date(e).toLocaleString("zh-CN", {
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        });
      }
    },
    addStep(e, t, n = "") {
      const r = Object.prototype.hasOwnProperty.call(this.stepsMap, e);
      const i = Date.now();
      this.$set(this.stepsMap, e, {
        isSuccess: t,
        details: n || "",
        timestamp: i,
      });
      if (!r) {
        this.stepsOrder.push(e);
      }
    },
    clearSteps() {
      this.stepsMap = {};
      this.stepsOrder = [];
      this.centerUserClosed = false;
    },
    getState() {
      const e = {};
      this.stepsOrder.forEach((t) => {
        const n = this.stepsMap[t];
        if (n) {
          e[t] = {
            isSuccess: n.isSuccess,
            details: n.details,
            timestamp: n.timestamp,
          };
        }
      });
      return {
        progressBar: {
          visible: this.progressMounted,
          expanded: this.progress.expanded,
          steps: e,
        },
      };
    },
    setState(e) {
      if (!e || !e.progressBar) {
        return;
      }
      const t = e.progressBar.steps;
      if (t && typeof t === "object") {
        this.stepsMap = {};
        this.stepsOrder = Object.keys(t);
        this.stepsOrder.forEach((e) => {
          this.$set(this.stepsMap, e, {
            ...t[e],
          });
        });
      }
      if (e.progressBar.visible) {
        const t = e.progressBar.expanded !== false;
        this.showProgressBar(t);
      }
    },
    onComplete() {
      this.center.visible = false;
      this.progress.flowCompleted = true;
    },
    destroyUi() {
      this.center.visible = false;
      this.progressMounted = false;
      this.contact.visible = false;
    },
  },
};
var o = a;
var l = require("./845.js");
var c = (0, l.A)(o, i, s, false, null, "69eef56d", null);
var u = c.exports;
const d = u && u.default != null ? u.default : u;
function p() {
  if (typeof window === "undefined") {
    return null;
  }
  const e = (e) =>
    e == null ? null : e.__esModule && e.default != null ? e.default : e;
  const t = (t) => {
    const n = e(t);
    if (typeof n === "function" && typeof n.extend === "function") {
      return n;
    } else {
      return null;
    }
  };
  const n = t(window.PluginVue);
  if (n) {
    return n;
  }
  const r = t(window.Vue);
  return r;
}
class h {
  constructor(e) {
    this.title = e.title || "口袋搬家";
    this.logo = e.logo || "";
    this.contactInfo = e.contactInfo || {};
    this.agentDetailLogo = "";
    this.pluginName = "";
    this.kfImg = "";
    this._configLoaded = false;
    this._loadConfigPromise = this.loadAppConfig();
    this._mountVm = null;
    this._viewVm = null;
  }
  static async create(e = {}) {
    const t = new h(e);
    await t.loadAppConfig();
    return t;
  }
  async loadAppConfig() {
    try {
      const e = await r.Ay.getData();
      this.agentDetailLogo = e?.agentDetailLogo || this.agentDetailLogo;
      this.pluginName = e?.pluginName || this.pluginName;
      this.kfImg = e?.kfImg || this.kfImg;
      if (this.agentDetailLogo) {
        this.logo = this.agentDetailLogo;
      }
      if (this.kfImg) {
        this.contactInfo.qrcode = this.kfImg;
      }
      this.contactInfo.phone = "";
      this.contactInfo.qq = "";
      this.contactInfo.wechat = "";
      this._configLoaded = true;
    } catch (e) {
      this._configLoaded = true;
    }
    this._syncBrandingToView();
  }
  async waitForConfig() {
    if (this._loadConfigPromise) {
      await this._loadConfigPromise;
    }
  }
  _ensureView() {
    if (this._viewVm) {
      return;
    }
    const e = p();
    if (!e) {
      return;
    }
    if (!d || (typeof d !== "object" && typeof d !== "function")) {
      return;
    }
    const t = document.createElement("div");
    document.body.appendChild(t);
    const n = new e({
      render: (e) =>
        e(d, {
          ref: "root",
        }),
    }).$mount(t);
    this._mountVm = n;
    const r = () => {
      const e = n.$refs.root;
      if (e) {
        this._viewVm = e;
        this._syncBrandingToView();
      }
    };
    r();
    if (!this._viewVm) {
      n.$nextTick(r);
    }
  }
  _syncBrandingToView() {
    if (this._viewVm) {
      this._viewVm.syncBranding({
        title: this.title,
        logo: this.logo,
        contactInfo: {
          ...this.contactInfo,
        },
      });
    }
  }
  showCenterDialog(e, t = "", n = true) {
    this._ensureView();
    if (this._viewVm) {
      this._viewVm.showCenterDialog(e, t, n);
    }
  }
  updateCenterMessage(e) {
    this._ensureView();
    if (this._viewVm) {
      this._viewVm.updateCenterMessage(e);
    }
  }
  hideCenterDialog() {
    if (this._viewVm) {
      this._viewVm.hideCenterDialog();
    } else {
      const e = document.getElementById("kdds-center-dialog");
      if (e) {
        e.remove();
      }
    }
  }
  async show(e = true) {
    await this.waitForConfig();
    this._ensureView();
    if (this._viewVm) {
      if (!this._viewVm.progressMounted) {
        this._viewVm.showProgressBar(e);
      }
    }
  }
  addStep(e, t, n = "") {
    this._ensureView();
    if (this._viewVm) {
      this._viewVm.addStep(e, t, n);
    }
  }
  toggle() {
    if (this._viewVm) {
      this._viewVm.toggleExpand();
    }
  }
  hide() {
    if (this._viewVm) {
      this._viewVm.hideProgressBar();
    } else {
      const e = document.getElementById("kdds-progress-bar");
      if (e) {
        e.remove();
      }
    }
  }
  showContactDialog() {
    this._ensureView();
    if (this._viewVm) {
      this._viewVm.openContact();
    }
  }
  getState() {
    if (this._viewVm) {
      return this._viewVm.getState();
    } else {
      return {
        progressBar: {
          visible: false,
          expanded: true,
          steps: {},
        },
      };
    }
  }
  setState(e) {
    return (async () => {
      await this.waitForConfig();
      this._ensureView();
      if (this._viewVm) {
        this._viewVm.setState(e);
      }
    })();
  }
  clearSteps() {
    if (this._viewVm) {
      this._viewVm.centerUserClosed = false;
      this._viewVm.clearSteps();
    }
  }
  onComplete() {
    if (this._viewVm) {
      this._viewVm.onComplete();
    } else {
      this.hideCenterDialog();
    }
  }
  destroy() {
    this.hideCenterDialog();
    this.hide();
    if (this._viewVm) {
      this._viewVm.destroyUi();
    }
    const e = document.getElementById("kdds-contact-dialog");
    if (e) {
      e.remove();
    }
    if (this._mountVm) {
      this._mountVm.$destroy();
      if (this._mountVm.$el && this._mountVm.$el.parentNode) {
        this._mountVm.$el.parentNode.removeChild(this._mountVm.$el);
      }
      this._mountVm = null;
      this._viewVm = null;
    }
  }
}
var f = h;
if (typeof window !== "undefined") {
  window.MoveProgressPopup = h;
}

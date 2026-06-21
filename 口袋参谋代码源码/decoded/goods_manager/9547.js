require.d(exports, {
  A: function () {
    return p;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "div",
    {
      staticClass: "select-catery-user",
      staticStyle: {
        display: "flex",
        "align-items": "center",
        "justify-content": "space-between",
        padding: "12px 16px",
        background: "#fff8e6",
        "border-radius": "4px",
        "margin-bottom": "12px",
        border: "1px solid #ffe1bc",
      },
    },
    [
      t(
        "div",
        {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            gap: "16px",
          },
        },
        [
          e.agentDetailLogo
            ? t(
                "div",
                {
                  staticStyle: {
                    display: "flex",
                    "align-items": "center",
                  },
                },
                [
                  t("img", {
                    staticStyle: {
                      width: "24px",
                      height: "24px",
                      "border-radius": "4px",
                    },
                    attrs: {
                      src: e.agentDetailLogo,
                      alt: "平台logo",
                    },
                  }),
                ],
              )
            : e._e(),
          e.pluginName
            ? t(
                "div",
                {
                  staticStyle: {
                    display: "flex",
                    "align-items": "center",
                  },
                },
                [
                  t(
                    "span",
                    {
                      staticStyle: {
                        color: "#333",
                        "font-size": "14px",
                        "font-weight": "bold",
                      },
                    },
                    [e._v(e._s(e.pluginName))],
                  ),
                ],
              )
            : e._e(),
          e.pluginName || e.agentDetailLogo
            ? t("div", {
                staticStyle: {
                  width: "1px",
                  height: "16px",
                  background: "#ddd",
                },
              })
            : e._e(),
          e.userName
            ? t("div", [
                t(
                  "span",
                  {
                    staticStyle: {
                      color: "#666",
                      "font-size": "13px",
                    },
                  },
                  [e._v("账号：")],
                ),
                t(
                  "span",
                  {
                    staticStyle: {
                      color: "#333",
                      "font-size": "13px",
                    },
                  },
                  [e._v(e._s(e.userName))],
                ),
              ])
            : e._e(),
          e.userName
            ? t("div", {
                staticStyle: {
                  width: "1px",
                  height: "16px",
                  background: "#ddd",
                },
              })
            : e._e(),
          t(
            "div",
            {
              staticStyle: {
                display: "flex",
                "align-items": "center",
              },
            },
            [
              t(
                "span",
                {
                  staticStyle: {
                    color: "#666",
                    "font-size": "13px",
                  },
                },
                [e._v("今日剩余次数：")],
              ),
              t(
                "span",
                {
                  staticStyle: {
                    color: "#ff6600",
                    "font-size": "14px",
                    "font-weight": "bold",
                  },
                },
                [e._v(e._s(e.remainCount))],
              ),
            ],
          ),
          t("div", {
            staticStyle: {
              width: "1px",
              height: "16px",
              background: "#ddd",
            },
          }),
          t(
            "div",
            {
              staticStyle: {
                display: "flex",
                "align-items": "center",
              },
            },
            [
              t(
                "span",
                {
                  staticStyle: {
                    color: "#666",
                    "font-size": "13px",
                  },
                },
                [e._v("已使用次数：")],
              ),
              t(
                "span",
                {
                  staticStyle: {
                    color: "#333",
                    "font-size": "14px",
                    "font-weight": "bold",
                  },
                },
                [e._v(e._s(e.usedCount))],
              ),
            ],
          ),
        ],
      ),
      t(
        "div",
        {
          staticStyle: {
            display: "flex",
            "align-items": "center",
            gap: "12px",
          },
        },
        [
          t(
            "el-button",
            {
              attrs: {
                size: "mini",
                icon: "el-icon-trophy",
              },
              on: {
                click: e.handleViewBenefits,
              },
            },
            [e._v(" 查看我的权益 ")],
          ),
          t(
            "el-button",
            {
              attrs: {
                size: "mini",
                icon: "el-icon-service",
              },
              on: {
                click: e.handleContactService,
              },
            },
            [e._v(" 联系客服 ")],
          ),
          t(
            "el-button",
            {
              attrs: {
                type: "warning",
                size: "mini",
                plain: "",
              },
              on: {
                click: e.handleRecharge,
              },
            },
            [e._v(" 前往充值 ")],
          ),
          t(
            "el-button",
            {
              attrs: {
                size: "mini",
                icon: "el-icon-refresh",
                loading: e.refreshLoading,
              },
              on: {
                click: e.handleRefresh,
              },
            },
            [e._v(" 刷新 ")],
          ),
        ],
        1,
      ),
      t(
        "el-dialog",
        {
          attrs: {
            title: "联系客服",
            visible: e.showServiceDialog,
            width: "300px",
            "append-to-body": true,
            center: "",
          },
          on: {
            "update:visible": function (t) {
              e.showServiceDialog = t;
            },
          },
        },
        [
          t(
            "div",
            {
              staticStyle: {
                "text-align": "center",
              },
            },
            [
              e.kfImg
                ? t("img", {
                    staticStyle: {
                      width: "200px",
                      height: "200px",
                    },
                    attrs: {
                      src: e.kfImg,
                      alt: "客服二维码",
                    },
                  })
                : e._e(),
              t(
                "p",
                {
                  staticStyle: {
                    color: "#666",
                    "font-size": "13px",
                    "margin-top": "12px",
                  },
                },
                [e._v("扫码添加客服微信")],
              ),
            ],
          ),
        ],
      ),
      t(
        "el-dialog",
        {
          staticClass: "benefit-dialog-wrapper",
          attrs: {
            visible: e.showBenefitDialog,
            title: "我的VIP权益",
            width: "880px",
            "close-on-click-modal": false,
            "append-to-body": true,
          },
          on: {
            "update:visible": function (t) {
              e.showBenefitDialog = t;
            },
            close: e.handleBenefitClose,
          },
        },
        [
          t(
            "div",
            {
              staticClass: "benefit-content",
            },
            [
              e.benefitLoading
                ? t(
                    "div",
                    {
                      staticClass: "loading-container",
                    },
                    [
                      t("i", {
                        staticClass: "el-icon-loading",
                      }),
                      t("span", [e._v("加载中...")]),
                    ],
                  )
                : !e.benefitLoading && e.benefits && e.benefits.length > 0
                  ? t(
                      "div",
                      {
                        staticClass: "benefits-list",
                      },
                      [
                        t(
                          "div",
                          {
                            staticClass: "benefits-header",
                          },
                          [
                            t(
                              "div",
                              {
                                staticClass: "header-icon",
                              },
                              [
                                t("i", {
                                  staticClass: "el-icon-trophy",
                                }),
                              ],
                            ),
                            t(
                              "div",
                              {
                                staticClass: "header-content",
                              },
                              [
                                t("h3", [e._v("您的VIP权益")]),
                                t("p", [
                                  e._v(
                                    "共有 " +
                                      e._s(e.benefits.length) +
                                      " 项权益，其中 " +
                                      e._s(
                                        e.benefits.filter((e) => e.status === 1)
                                          .length,
                                      ) +
                                      " 项有效",
                                  ),
                                ]),
                              ],
                            ),
                          ],
                        ),
                        t(
                          "div",
                          {
                            staticClass: "benefits-table",
                          },
                          [
                            t(
                              "table",
                              {
                                staticClass: "custom-table",
                              },
                              [
                                t("thead", [
                                  t("tr", [
                                    t(
                                      "th",
                                      {
                                        staticStyle: {
                                          width: "260px",
                                        },
                                      },
                                      [e._v("权益详情")],
                                    ),
                                    t(
                                      "th",
                                      {
                                        staticStyle: {
                                          width: "110px",
                                        },
                                      },
                                      [e._v("类型")],
                                    ),
                                    t(
                                      "th",
                                      {
                                        staticStyle: {
                                          width: "95px",
                                        },
                                      },
                                      [e._v("状态")],
                                    ),
                                    t(
                                      "th",
                                      {
                                        staticStyle: {
                                          width: "140px",
                                        },
                                      },
                                      [e._v("剩余次数/时长")],
                                    ),
                                    t(
                                      "th",
                                      {
                                        staticStyle: {
                                          width: "150px",
                                        },
                                      },
                                      [e._v("有效期")],
                                    ),
                                    t(
                                      "th",
                                      {
                                        staticStyle: {
                                          width: "125px",
                                        },
                                      },
                                      [e._v("到期时间")],
                                    ),
                                  ]),
                                ]),
                                t(
                                  "tbody",
                                  e._l(e.benefits, function (n) {
                                    return t(
                                      "tr",
                                      {
                                        key: n.id,
                                        class: {
                                          "row-disabled": n.status === 0,
                                        },
                                      },
                                      [
                                        t(
                                          "td",
                                          {
                                            staticClass: "benefit-detail-cell",
                                          },
                                          [
                                            t(
                                              "div",
                                              {
                                                staticClass: "benefit-info",
                                              },
                                              [
                                                t(
                                                  "div",
                                                  {
                                                    staticClass:
                                                      "benefit-header",
                                                  },
                                                  [
                                                    t(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "benefit-id",
                                                      },
                                                      [e._v("#" + e._s(n.id))],
                                                    ),
                                                    n.packageType !== "traffic"
                                                      ? t(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "benefit-type-small",
                                                          },
                                                          [
                                                            e._v(
                                                              " " +
                                                                e._s(
                                                                  e.getBenefitTypeName(
                                                                    n.targetType,
                                                                    n.scopeLevel,
                                                                  ),
                                                                ) +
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
                                                    staticClass: "benefit-name",
                                                  },
                                                  [
                                                    e._v(
                                                      " " +
                                                        e._s(n.fullName) +
                                                        " ",
                                                    ),
                                                    n.packageType === "traffic"
                                                      ? t(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "traffic-label",
                                                          },
                                                          [e._v("流量包")],
                                                        )
                                                      : e._e(),
                                                  ],
                                                ),
                                                n.domainName || n.platformName
                                                  ? t(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "benefit-tags",
                                                      },
                                                      [
                                                        n.domainName
                                                          ? t(
                                                              "span",
                                                              {
                                                                staticClass:
                                                                  "domain-tag",
                                                              },
                                                              [
                                                                e._v(
                                                                  e._s(
                                                                    n.domainName,
                                                                  ),
                                                                ),
                                                              ],
                                                            )
                                                          : e._e(),
                                                        n.platformName
                                                          ? t(
                                                              "span",
                                                              {
                                                                staticClass:
                                                                  "platform-tag",
                                                              },
                                                              [
                                                                e._v(
                                                                  e._s(
                                                                    n.platformName,
                                                                  ),
                                                                ),
                                                              ],
                                                            )
                                                          : e._e(),
                                                      ],
                                                    )
                                                  : e._e(),
                                              ],
                                            ),
                                          ],
                                        ),
                                        t(
                                          "td",
                                          {
                                            staticClass: "text-center",
                                          },
                                          [
                                            t(
                                              "div",
                                              {
                                                staticClass: "package-badge",
                                                class:
                                                  n.packageType === "traffic"
                                                    ? "package-traffic"
                                                    : e.getPackageClass(
                                                        n.packageType,
                                                      ),
                                              },
                                              [
                                                e._v(
                                                  " " +
                                                    e._s(
                                                      n.packageType ===
                                                        "traffic"
                                                        ? "流量包"
                                                        : e.getPackageTypeName(
                                                            n.packageType,
                                                          ),
                                                    ) +
                                                    " ",
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                        t(
                                          "td",
                                          {
                                            staticClass: "text-center",
                                          },
                                          [
                                            t(
                                              "div",
                                              {
                                                staticClass: "status-badge",
                                                class: {
                                                  "status-active":
                                                    n.status === 1,
                                                  "status-inactive":
                                                    n.status === 0,
                                                },
                                              },
                                              [
                                                t("i", {
                                                  class:
                                                    n.status === 1
                                                      ? "el-icon-circle-check"
                                                      : "el-icon-circle-close",
                                                }),
                                                e._v(
                                                  " " +
                                                    e._s(
                                                      n.status === 1
                                                        ? "有效"
                                                        : "已作废",
                                                    ) +
                                                    " ",
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                        t(
                                          "td",
                                          {
                                            staticClass: "text-center",
                                          },
                                          [
                                            n.packageType === "traffic"
                                              ? t(
                                                  "div",
                                                  {
                                                    staticClass: "usage-times",
                                                  },
                                                  [
                                                    t(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "times-main",
                                                      },
                                                      [
                                                        e._v("剩余 "),
                                                        t(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "times-value",
                                                          },
                                                          [
                                                            e._v(
                                                              e._s(
                                                                n.remainingTimes ||
                                                                  0,
                                                              ),
                                                            ),
                                                          ],
                                                        ),
                                                        e._v(" 次"),
                                                      ],
                                                    ),
                                                    t(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "times-sub",
                                                      },
                                                      [
                                                        e._v(
                                                          "共" +
                                                            e._s(
                                                              n.totalTimes || 0,
                                                            ) +
                                                            "次",
                                                        ),
                                                      ],
                                                    ),
                                                  ],
                                                )
                                              : t(
                                                  "div",
                                                  {
                                                    staticClass:
                                                      "duration-info",
                                                  },
                                                  [
                                                    t(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "duration-value",
                                                      },
                                                      [
                                                        e._v(
                                                          e._s(
                                                            n.durationDays ||
                                                              "-",
                                                          ),
                                                        ),
                                                      ],
                                                    ),
                                                    e._v(" 天 "),
                                                  ],
                                                ),
                                          ],
                                        ),
                                        t(
                                          "td",
                                          {
                                            staticClass: "text-center",
                                          },
                                          [
                                            t(
                                              "div",
                                              {
                                                staticClass: "validity-info",
                                              },
                                              [
                                                t(
                                                  "div",
                                                  {
                                                    staticClass: "date-line",
                                                  },
                                                  [
                                                    e._v(
                                                      e._s(
                                                        e.formatDate(
                                                          n.startTime,
                                                        ),
                                                      ),
                                                    ),
                                                  ],
                                                ),
                                                t(
                                                  "div",
                                                  {
                                                    staticClass: "date-divider",
                                                  },
                                                  [e._v("至")],
                                                ),
                                                t(
                                                  "div",
                                                  {
                                                    staticClass: "date-line",
                                                  },
                                                  [
                                                    e._v(
                                                      e._s(
                                                        e.formatDate(n.endTime),
                                                      ),
                                                    ),
                                                  ],
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                        t(
                                          "td",
                                          {
                                            staticClass: "text-center",
                                          },
                                          [
                                            t(
                                              "div",
                                              {
                                                staticClass: "remaining-time",
                                                class: {
                                                  "time-normal":
                                                    n.status === 1 &&
                                                    !n.isExpired &&
                                                    !n.isExpiringSoon,
                                                  "time-warning":
                                                    n.status === 1 &&
                                                    n.isExpiringSoon,
                                                  "time-danger":
                                                    n.status === 1 &&
                                                    n.isExpired,
                                                  "time-disabled":
                                                    n.status === 0,
                                                },
                                              },
                                              [
                                                e._v(
                                                  " " +
                                                    e._s(
                                                      e.getRemainingDays(
                                                        n.endTime,
                                                      ),
                                                    ) +
                                                    " ",
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                      ],
                                    );
                                  }),
                                  0,
                                ),
                              ],
                            ),
                          ],
                        ),
                      ],
                    )
                  : e.benefitLoading || (e.benefits && e.benefits.length !== 0)
                    ? e._e()
                    : t(
                        "div",
                        {
                          staticClass: "empty-state",
                        },
                        [
                          t(
                            "div",
                            {
                              staticClass: "empty-icon",
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-box",
                              }),
                            ],
                          ),
                          t("h3", [e._v("暂无VIP权益")]),
                          t("p", [e._v("您还没有开通任何VIP服务")]),
                          t(
                            "el-button",
                            {
                              attrs: {
                                type: "primary",
                              },
                              on: {
                                click: e.handleRecharge,
                              },
                            },
                            [e._v("立即购买")],
                          ),
                        ],
                        1,
                      ),
            ],
          ),
          t(
            "div",
            {
              staticClass: "dialog-footer",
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
                    click: e.handleBenefitClose,
                  },
                },
                [e._v("关闭")],
              ),
              t(
                "el-button",
                {
                  attrs: {
                    type: "primary",
                    loading: e.benefitLoading,
                  },
                  on: {
                    click: e.refreshBenefits,
                  },
                },
                [
                  t("i", {
                    staticClass: "el-icon-refresh",
                  }),
                  e._v("刷新 "),
                ],
              ),
            ],
            1,
          ),
        ],
      ),
    ],
    1,
  );
}
var i = [];
var s = require("./898.js");
var a = require("./491.js");
var o = require("./4335.js");
var l = {
  name: "SelectCateryUser",
  props: {
    platform: {
      type: String,
      required: true,
      default: "",
    },
  },
  data() {
    return {
      userName: "",
      remainCount: 0,
      usedCount: 0,
      refreshLoading: false,
      agentDetailLogo: "",
      pluginName: "",
      kfImg: "",
      pluginHostName: "",
      showServiceDialog: false,
      showBenefitDialog: false,
      benefitLoading: false,
      benefits: [],
    };
  },
  async mounted() {
    await this.loadAppConfig();
    if (!(0, s.requireLoginCheck)(this, "商品搬家")) {
      return;
    }
    const e = (0, s.getUserInfo)();
    this.userName = e.username || e.userName;
    this.loadUserCount();
  },
  methods: {
    async loadUserCount() {
      try {
        (0, a.apiGet)(
          "/plugin/api/move/loadUseNumConfig",
          {
            platform: this.platform,
          },
          (e) => {
            if (e.state) {
              this.remainCount = e.data.todayRemaining;
              this.usedCount = e.data.todayUsed;
            }
          },
        );
      } catch (e) {}
    },
    handleRecharge() {
      const e = `${this.pluginHostName}/vip/plugin`;
      window.open(e, "_blank");
      this.$emit("recharge", {
        platform: this.platform,
      });
    },
    async handleRefresh() {
      this.refreshLoading = true;
      try {
        await this.loadUserCount();
        this.$message.success("刷新成功");
        this.$emit("refresh", {
          platform: this.platform,
        });
      } catch (e) {
        this.$message.error("刷新失败");
      } finally {
        this.refreshLoading = false;
      }
    },
    loadBenefits() {
      this.benefitLoading = true;
      (0, a.apiGet)("/plugin/api/move/getUserBenefits", {}, (e) => {
        this.benefitLoading = false;
        if (e && e.state && e.data) {
          const t = e.data.benefits || [];
          this.benefits = t.map((e) => {
            const t = new Date();
            const n = e.endTime ? new Date(e.endTime) : null;
            const r = n ? Math.ceil((n - t) / 86400000) : 0;
            return {
              ...e,
              isExpired: r < 0,
              isExpiringSoon: r >= 0 && r <= 7,
            };
          });
        } else {
          this.$message.error(e.msg || "获取权益失败");
          this.benefits = [];
        }
      });
    },
    handleContactService() {
      if (this.kfImg) {
        this.showServiceDialog = true;
      } else {
        this.$message.warning("客服二维码未配置");
      }
    },
    async loadAppConfig() {
      try {
        const e = await o.Ay.getData();
        this.agentDetailLogo =
          e.pluginImg || e.agentDetailLogo || e.titleIcon || "";
        this.pluginName = e.pluginName || "";
        this.kfImg = e.kfImg || "";
        this.pluginHostName = e.agentUrl || "";
      } catch (e) {}
    },
    handleViewBenefits() {
      this.showBenefitDialog = true;
      this.loadBenefits();
    },
    handleBenefitClose() {
      this.showBenefitDialog = false;
    },
    refreshBenefits() {
      this.loadBenefits();
    },
    getBenefitTypeName(e, t) {
      if (e === "domain") {
        return "产品域全家桶";
      } else if (e === "platform") {
        return "平台全家桶";
      } else if (e === "module") {
        if (t === "multiple") {
          return "多模块组合";
        } else {
          return "单模块";
        }
      } else {
        return e;
      }
    },
    getPackageTypeName(e) {
      const t = {
        trial: "体验版",
        monthly: "月卡",
        quarterly: "季卡",
        half_yearly: "半年卡",
        yearly: "年卡",
      };
      return t[e] || e;
    },
    getPackageClass(e) {
      const t = {
        trial: "package-trial",
        monthly: "package-monthly",
        quarterly: "package-quarterly",
        half_yearly: "package-half-yearly",
        yearly: "package-yearly",
      };
      return t[e] || "package-monthly";
    },
    formatDate(e) {
      if (!e) {
        return "-";
      }
      const t = new Date(e);
      return t.toLocaleDateString("zh-CN");
    },
    getRemainingDays(e) {
      if (!e) {
        return "-";
      }
      const t = new Date(e);
      const n = new Date();
      const r = t.getTime() - n.getTime();
      const i = Math.ceil(r / 86400000);
      if (i <= 0) {
        return "已过期";
      } else if (i === 1) {
        return "今天到期";
      } else if (i <= 7) {
        return `${i}天后到期`;
      } else {
        return `剩余${i}天`;
      }
    },
    isExpiringSoon(e) {
      if (!e) {
        return false;
      }
      const t = new Date(e);
      const n = new Date();
      const r = (t.getTime() - n.getTime()) / 86400000;
      return r > 0 && r <= 7;
    },
    isExpired(e) {
      if (!e) {
        return false;
      }
      const t = new Date(e);
      const n = new Date();
      return t.getTime() <= n.getTime();
    },
    getBadgeClass(e) {
      if (this.isExpired(e.endTime)) {
        return "expired";
      } else if (this.isExpiringSoon(e.endTime)) {
        return "expiring";
      } else {
        return "active";
      }
    },
    getBadgeIcon(e) {
      if (this.isExpired(e.endTime)) {
        return "el-icon-circle-close";
      } else if (this.isExpiringSoon(e.endTime)) {
        return "el-icon-warning";
      } else {
        return "el-icon-circle-check";
      }
    },
    getBadgeText(e) {
      if (e.status === 0) {
        return "已作废";
      } else if (this.isExpired(e.endTime)) {
        return "已过期";
      } else if (this.isExpiringSoon(e.endTime)) {
        return "即将到期";
      } else {
        return "有效";
      }
    },
    getStatusTagType(e, t) {
      if (t === 0) {
        return "info";
      } else if (this.isExpired(e)) {
        return "danger";
      } else if (this.isExpiringSoon(e)) {
        return "warning";
      } else {
        return "success";
      }
    },
  },
};
var c = l;
var u = require("./845.js");
var d = (0, u.A)(c, r, i, false, null, "3bcd897c", null);
var p = d.exports;

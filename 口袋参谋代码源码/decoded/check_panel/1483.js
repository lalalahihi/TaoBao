require.d(exports, {
  default: function () {
    return Z;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "plugin-wrapper order-risk-detector",
    },
    [
      t.configReady
        ? e(
            "div",
            {
              staticClass: "compact-panel",
            },
            [
              e(
                "div",
                {
                  staticClass: "compact-header",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "header-left",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "brand-section",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "brand-logo",
                            },
                            [
                              t.appLogo
                                ? e("img", {
                                    attrs: {
                                      src: t.appLogo,
                                      alt: t.appName,
                                    },
                                  })
                                : e("i", {
                                    staticClass: "el-icon-shield",
                                  }),
                            ],
                          ),
                          e(
                            "span",
                            {
                              staticClass: "brand-name",
                            },
                            [t._v(t._s(t.appName))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "left-controls",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "auto-detection",
                            },
                            [
                              e(
                                "span",
                                {
                                  staticClass: "switch-label",
                                },
                                [t._v("自动排查")],
                              ),
                              e("el-switch", {
                                attrs: {
                                  size: "mini",
                                },
                                on: {
                                  change: t.handleAutoDetectionChange,
                                },
                                model: {
                                  value: t.autoDetection,
                                  callback: function (e) {
                                    t.autoDetection = e;
                                  },
                                  expression: "autoDetection",
                                },
                              }),
                            ],
                            1,
                          ),
                          e(
                            "el-button",
                            {
                              staticClass: "detection-records-btn",
                              attrs: {
                                size: "mini",
                                icon: "el-icon-document-checked",
                              },
                              on: {
                                click: t.openDetectionRecordsDialog,
                              },
                            },
                            [t._v(" 检测记录 ")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "tool-buttons-group",
                            },
                            [
                              e(
                                "el-button",
                                {
                                  staticClass: "tool-btn batch-flag-btn",
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                    icon: "el-icon-s-flag",
                                  },
                                  on: {
                                    click: t.openBatchFlag,
                                  },
                                },
                                [t._v(" 批量插旗 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  staticClass: "tool-btn comment-insight-btn",
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                    icon: "el-icon-view",
                                    plain: "",
                                  },
                                  on: {
                                    click: t.openCommentInsight,
                                  },
                                },
                                [t._v(" 评论透视 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  staticClass: "tool-btn order-analysis-btn",
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                    icon: "el-icon-pie-chart",
                                    plain: "",
                                  },
                                  on: {
                                    click: t.openOrderAnalysis,
                                  },
                                },
                                [t._v(" 订单分析 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  staticClass: "tool-btn region-analysis-btn",
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                    icon: "el-icon-location",
                                    plain: "",
                                  },
                                  on: {
                                    click: t.openRegionAnalysis,
                                  },
                                },
                                [t._v(" 地域分析 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  staticClass: "tool-btn batch-shipping-btn",
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                    icon: "el-icon-truck",
                                    plain: "",
                                  },
                                  on: {
                                    click: t.openBatchShipping,
                                  },
                                },
                                [t._v(" 礼品代发 ")],
                              ),
                              e(
                                "el-button",
                                {
                                  staticClass: "tool-btn feature-nav-btn",
                                  attrs: {
                                    size: "mini",
                                    type: "primary",
                                    icon: "el-icon-more",
                                    plain: "",
                                  },
                                  on: {
                                    click: t.openFeatureNav,
                                  },
                                },
                                [t._v(" 功能导航 ")],
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "header-right",
                    },
                    [
                      e(
                        "el-popover",
                        {
                          attrs: {
                            placement: "bottom",
                            width: "210",
                            trigger: "hover",
                            "popper-class": "service-qr-popover",
                          },
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "service-qr-tooltip",
                              staticStyle: {
                                "text-align": "center",
                                padding: "8px 0",
                              },
                            },
                            [
                              t.appKfImg
                                ? e("img", {
                                    staticClass: "qr-image",
                                    staticStyle: {
                                      width: "160px",
                                      height: "160px",
                                      "object-fit": "contain",
                                      display: "block",
                                      margin: "0 auto",
                                    },
                                    attrs: {
                                      src: t.appKfImg,
                                      alt: "客服二维码",
                                    },
                                  })
                                : e(
                                    "div",
                                    {
                                      staticClass: "qr-placeholder",
                                      staticStyle: {
                                        width: "160px",
                                        height: "160px",
                                        display: "flex",
                                        "align-items": "center",
                                        "justify-content": "center",
                                        "flex-direction": "column",
                                      },
                                    },
                                    [
                                      e("i", {
                                        staticClass: "el-icon-warning",
                                        staticStyle: {
                                          "font-size": "28px",
                                        },
                                      }),
                                      e(
                                        "p",
                                        {
                                          staticStyle: {
                                            "font-size": "12px",
                                          },
                                        },
                                        [t._v("客服二维码未配置")],
                                      ),
                                    ],
                                  ),
                              e(
                                "p",
                                {
                                  staticClass: "qr-text",
                                  staticStyle: {
                                    "margin-top": "6px",
                                    "font-size": "12px",
                                  },
                                },
                                [
                                  t._v(
                                    t._s(
                                      t.appKfImg
                                        ? "扫码联系客服"
                                        : "请联系管理员配置",
                                    ),
                                  ),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "el-button",
                            {
                              staticClass: "header-service-btn",
                              attrs: {
                                slot: "reference",
                                size: "mini",
                                icon: "el-icon-service",
                              },
                              slot: "reference",
                            },
                            [t._v(" 客服 ")],
                          ),
                        ],
                        1,
                      ),
                      e(
                        "el-button",
                        {
                          staticClass: "header-user-btn",
                          attrs: {
                            size: "mini",
                            icon: "el-icon-user",
                          },
                          on: {
                            click: t.openUserCenter,
                          },
                        },
                        [t._v("个人中心")],
                      ),
                    ],
                    1,
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "main-content",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "stats-container",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "stats-left",
                        },
                        [
                          t._m(0),
                          e(
                            "div",
                            {
                              staticClass: "compact-stats-grid",
                              staticStyle: {
                                "margin-top": "8px",
                              },
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "stat-card",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-number",
                                    },
                                    [t._v(t._s(t.pageStats.totalOrders))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-label",
                                    },
                                    [t._v("总订单")],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "stat-card",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-number",
                                    },
                                    [t._v(t._s(t.pageStats.detectedOrders))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-label",
                                    },
                                    [t._v("已检测")],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "stat-card normal",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-number",
                                    },
                                    [t._v(t._s(t.pageStats.normalOrders))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-label",
                                    },
                                    [t._v("正常")],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "stat-card low-risk",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-number",
                                    },
                                    [t._v(t._s(t.pageStats.lowRiskOrders))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-label",
                                    },
                                    [t._v("低风险")],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "stat-card medium-risk",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-number",
                                    },
                                    [t._v(t._s(t.pageStats.mediumRiskOrders))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-label",
                                    },
                                    [t._v("中风险")],
                                  ),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "stat-card high-risk",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-number",
                                    },
                                    [t._v(t._s(t.pageStats.highRiskOrders))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "stat-label",
                                    },
                                    [t._v("高风险")],
                                  ),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "shop-section",
                            },
                            [
                              e("div", {
                                staticClass: "shop-divider",
                              }),
                              e(
                                "div",
                                {
                                  staticClass: "shop-horizontal-layout",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "shop-info-compact",
                                    },
                                    [
                                      e(
                                        "div",
                                        {
                                          staticClass: "shop-name",
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-shop",
                                          }),
                                          e("span", [
                                            t._v(
                                              t._s(
                                                t.shopStatus.shopName ||
                                                  "未知店铺",
                                              ),
                                            ),
                                          ]),
                                        ],
                                      ),
                                      t.shopStatus.bound
                                        ? e(
                                            "div",
                                            {
                                              staticClass:
                                                "vip-info-horizontal",
                                            },
                                            [
                                              e(
                                                "span",
                                                {
                                                  staticClass: "vip-badge",
                                                  class: {
                                                    "vip-active":
                                                      t.shopStatus.isVip &&
                                                      !t.shopStatus.isTrial,
                                                    "vip-trial":
                                                      t.shopStatus.isTrial,
                                                    "vip-expired":
                                                      !t.shopStatus.isVip,
                                                  },
                                                },
                                                [
                                                  t._v(
                                                    " " +
                                                      t._s(t.vipDisplayText) +
                                                      " ",
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "el-button",
                                                {
                                                  staticClass: "vip-renew-btn",
                                                  attrs: {
                                                    size: "mini",
                                                    type: t.hasPermission
                                                      ? "success"
                                                      : "danger",
                                                  },
                                                  on: {
                                                    click: t.showVipPurchase,
                                                  },
                                                },
                                                [
                                                  e("i", {
                                                    staticClass: "el-icon-coin",
                                                  }),
                                                  t._v(
                                                    " " +
                                                      t._s(
                                                        t.hasPermission
                                                          ? "续费"
                                                          : "开通会员",
                                                      ) +
                                                      " ",
                                                  ),
                                                ],
                                              ),
                                            ],
                                            1,
                                          )
                                        : e(
                                            "div",
                                            {
                                              staticClass: "unbound-status",
                                            },
                                            [
                                              t._m(1),
                                              e(
                                                "el-button",
                                                {
                                                  staticClass: "bind-shop-btn",
                                                  attrs: {
                                                    size: "mini",
                                                    type: "primary",
                                                    loading: t.loading.binding,
                                                  },
                                                  on: {
                                                    click: t.confirmBindShop,
                                                  },
                                                },
                                                [
                                                  e("i", {
                                                    staticClass: "el-icon-link",
                                                  }),
                                                  t._v(" 一键绑定 "),
                                                ],
                                              ),
                                            ],
                                            1,
                                          ),
                                    ],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "shop-actions-right",
                                    },
                                    [
                                      e(
                                        "el-button",
                                        {
                                          attrs: {
                                            size: "mini",
                                            type: "primary",
                                            loading: t.loading.detection,
                                            disabled: !t.canStartDetection,
                                          },
                                          on: {
                                            click: t.startDetection,
                                          },
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-search",
                                          }),
                                          t._v(" 排查本页 "),
                                        ],
                                      ),
                                    ],
                                    1,
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "stats-right",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "stats-section-header",
                            },
                            [
                              t._m(2),
                              e(
                                "div",
                                {
                                  staticClass: "period-tabs",
                                },
                                [
                                  e(
                                    "el-button-group",
                                    {
                                      attrs: {
                                        size: "mini",
                                      },
                                    },
                                    [
                                      e(
                                        "el-button",
                                        {
                                          attrs: {
                                            type:
                                              t.selectedPeriod === "today"
                                                ? "primary"
                                                : "",
                                            size: "mini",
                                          },
                                          on: {
                                            click: function (e) {
                                              return t.switchPeriod("today");
                                            },
                                          },
                                        },
                                        [t._v("今天")],
                                      ),
                                      e(
                                        "el-button",
                                        {
                                          attrs: {
                                            type:
                                              t.selectedPeriod === "week"
                                                ? "primary"
                                                : "",
                                            size: "mini",
                                          },
                                          on: {
                                            click: function (e) {
                                              return t.switchPeriod("week");
                                            },
                                          },
                                        },
                                        [t._v("本周")],
                                      ),
                                      e(
                                        "el-button",
                                        {
                                          attrs: {
                                            type:
                                              t.selectedPeriod === "month"
                                                ? "primary"
                                                : "",
                                            size: "mini",
                                          },
                                          on: {
                                            click: function (e) {
                                              return t.switchPeriod("month");
                                            },
                                          },
                                        },
                                        [t._v("30天")],
                                      ),
                                    ],
                                    1,
                                  ),
                                ],
                                1,
                              ),
                            ],
                          ),
                          t.loading.statistics
                            ? e(
                                "div",
                                {
                                  staticClass: "stats-loading",
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-loading",
                                  }),
                                  e("span", [t._v("加载中...")]),
                                ],
                              )
                            : e(
                                "div",
                                {
                                  staticClass: "historical-stats",
                                },
                                [
                                  e(
                                    "div",
                                    {
                                      staticClass: "stats-overview-horizontal",
                                    },
                                    [
                                      e(
                                        "div",
                                        {
                                          staticClass: "stat-item primary",
                                          staticStyle: {
                                            cursor: "pointer",
                                          },
                                          on: {
                                            click: function (e) {
                                              return t.handleStatClick("total");
                                            },
                                          },
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-number",
                                            },
                                            [
                                              t._v(
                                                t._s(
                                                  t.currentStats
                                                    .totalDetections || 0,
                                                ),
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-label",
                                            },
                                            [t._v("总检测")],
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "stat-item success",
                                          staticStyle: {
                                            cursor: "pointer",
                                          },
                                          on: {
                                            click: function (e) {
                                              return t.handleStatClick("safe");
                                            },
                                          },
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-number",
                                            },
                                            [
                                              t._v(
                                                t._s(
                                                  t.currentStats.safeOrders ||
                                                    0,
                                                ),
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-label",
                                            },
                                            [t._v("安全订单")],
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "stat-item warning",
                                          staticStyle: {
                                            cursor: "pointer",
                                          },
                                          on: {
                                            click: function (e) {
                                              return t.handleStatClick("risk");
                                            },
                                          },
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-number",
                                            },
                                            [t._v(t._s(t.getTotalRiskCount()))],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-label",
                                            },
                                            [t._v("风险订单")],
                                          ),
                                        ],
                                      ),
                                      e(
                                        "div",
                                        {
                                          staticClass: "stat-item info",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-number",
                                            },
                                            [
                                              t._v(
                                                t._s(
                                                  t.formatPassRate(
                                                    t.currentStats.passRate,
                                                  ),
                                                ),
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "stat-label",
                                            },
                                            [t._v("合格率")],
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "compact-risk-distribution",
                                    },
                                    [
                                      e(
                                        "div",
                                        {
                                          staticClass: "risk-bar-container",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "risk-progress",
                                            },
                                            [
                                              e("div", {
                                                staticClass: "risk-segment low",
                                                style: {
                                                  width:
                                                    t.getRiskPercent("low"),
                                                },
                                              }),
                                              e("div", {
                                                staticClass:
                                                  "risk-segment medium",
                                                style: {
                                                  width:
                                                    t.getRiskPercent("medium"),
                                                },
                                              }),
                                              e("div", {
                                                staticClass:
                                                  "risk-segment high",
                                                style: {
                                                  width:
                                                    t.getRiskPercent("high"),
                                                },
                                              }),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "risk-labels",
                                            },
                                            [
                                              e(
                                                "span",
                                                {
                                                  staticClass: "risk-label low",
                                                },
                                                [
                                                  t._v(
                                                    "低" +
                                                      t._s(
                                                        t.currentStats
                                                          .lowRiskOrders || 0,
                                                      ),
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "risk-label medium",
                                                },
                                                [
                                                  t._v(
                                                    "中" +
                                                      t._s(
                                                        t.currentStats
                                                          .mediumRiskOrders ||
                                                          0,
                                                      ),
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "risk-label high",
                                                },
                                                [
                                                  t._v(
                                                    "高" +
                                                      t._s(
                                                        t.currentStats
                                                          .highRiskOrders || 0,
                                                      ),
                                                  ),
                                                ],
                                              ),
                                            ],
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ],
          )
        : t._e(),
      t.loading.detection
        ? e(
            "div",
            {
              staticClass: "detection-progress-bar",
            },
            [
              e(
                "div",
                {
                  staticClass: "progress-content",
                },
                [
                  e("el-progress", {
                    attrs: {
                      percentage: t.detectionProgress,
                      status: t.detectionProgress === 100 ? "success" : "",
                      "stroke-width": 6,
                    },
                  }),
                  e(
                    "span",
                    {
                      staticClass: "progress-text",
                    },
                    [
                      t._v(
                        "正在排查订单 " +
                          t._s(t.currentDetectionIndex) +
                          "/" +
                          t._s(t.selectedOrdersCount),
                      ),
                    ],
                  ),
                ],
                1,
              ),
            ],
          )
        : t._e(),
      e(
        "el-dialog",
        {
          attrs: {
            title: "检测统计详情",
            visible: t.showStatistics,
            width: "800px",
            modal: false,
            "append-to-body": "",
          },
          on: {
            "update:visible": function (e) {
              t.showStatistics = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticClass: "statistics-dialog-content",
            },
            [
              e(
                "div",
                {
                  staticClass: "time-range-selector",
                },
                [
                  e(
                    "el-radio-group",
                    {
                      attrs: {
                        size: "small",
                      },
                      on: {
                        change: t.refreshStatistics,
                      },
                      model: {
                        value: t.selectedDays,
                        callback: function (e) {
                          t.selectedDays = e;
                        },
                        expression: "selectedDays",
                      },
                    },
                    [
                      e(
                        "el-radio-button",
                        {
                          attrs: {
                            label: 7,
                          },
                        },
                        [t._v("最近7天")],
                      ),
                      e(
                        "el-radio-button",
                        {
                          attrs: {
                            label: 30,
                          },
                        },
                        [t._v("最近30天")],
                      ),
                      e(
                        "el-radio-button",
                        {
                          attrs: {
                            label: 90,
                          },
                        },
                        [t._v("最近90天")],
                      ),
                    ],
                    1,
                  ),
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "small",
                        icon: "el-icon-refresh",
                        loading: t.loading.statistics,
                      },
                      on: {
                        click: t.refreshStatistics,
                      },
                    },
                    [t._v(" 刷新数据 ")],
                  ),
                ],
                1,
              ),
              e(
                "div",
                {
                  directives: [
                    {
                      name: "loading",
                      rawName: "v-loading",
                      value: t.loading.statistics,
                      expression: "loading.statistics",
                    },
                  ],
                  staticClass: "statistics-cards",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "stat-card",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "card-header",
                        },
                        [t._v("总检测数")],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "card-value",
                        },
                        [t._v(t._s(t.statistics.total_detections || 0))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "stat-card safe",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "card-header",
                        },
                        [t._v("安全订单")],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "card-value",
                        },
                        [t._v(t._s(t.statistics.safe_orders || 0))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "stat-card risk",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "card-header",
                        },
                        [t._v("风险订单")],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "card-value",
                        },
                        [t._v(t._s(t.statistics.risk_orders || 0))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "stat-card rate",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "card-header",
                        },
                        [t._v("风险率")],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "card-value",
                        },
                        [t._v(t._s(t.riskRate) + "%")],
                      ),
                    ],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "dialog-actions",
                },
                [
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "small",
                        icon: "el-icon-download",
                      },
                      on: {
                        click: t.exportStatistics,
                      },
                    },
                    [t._v(" 导出统计数据 ")],
                  ),
                  t.lastDetectionResult
                    ? e(
                        "el-button",
                        {
                          attrs: {
                            size: "small",
                            icon: "el-icon-download",
                          },
                          on: {
                            click: t.exportResults,
                          },
                        },
                        [t._v(" 导出检测结果 ")],
                      )
                    : t._e(),
                ],
                1,
              ),
            ],
          ),
        ],
      ),
      t.loading.detection
        ? e(
            "div",
            {
              staticClass: "detection-progress-bar",
            },
            [
              e(
                "div",
                {
                  staticClass: "progress-content",
                },
                [
                  e("el-progress", {
                    attrs: {
                      percentage: t.detectionProgress,
                      status: t.detectionProgress === 100 ? "success" : "",
                      "stroke-width": 6,
                    },
                  }),
                  e(
                    "span",
                    {
                      staticClass: "progress-text",
                    },
                    [
                      t._v(
                        "正在排查订单 " +
                          t._s(t.currentDetectionIndex) +
                          "/" +
                          t._s(t.selectedOrdersCount),
                      ),
                    ],
                  ),
                ],
                1,
              ),
            ],
          )
        : t._e(),
      t.vipPurchaseVisible
        ? e(
            "div",
            {
              staticClass: "vip-modal-overlay",
              on: {
                click: function (e) {
                  t.vipPurchaseVisible = false;
                },
              },
            },
            [
              e("VipPurchasePanel", {
                staticClass: "vip-modal-container",
                attrs: {
                  shopInfo: t.shopStatus,
                  webTile: t.appName,
                },
                on: {
                  close: function (e) {
                    t.vipPurchaseVisible = false;
                  },
                  "purchase-success": t.onVipPurchaseSuccess,
                  click: function (t) {
                    t.stopPropagation();
                  },
                },
              }),
            ],
            1,
          )
        : t._e(),
      e("UserInfo", {
        attrs: {
          visible: t.userCenterVisible,
        },
        on: {
          close: function (e) {
            t.userCenterVisible = false;
          },
        },
      }),
      e("DetectionRecordsDialog", {
        attrs: {
          visible: t.detectionRecordsVisible,
          "record-type": t.recordType,
          "time-range": t.selectedTimeRange,
          "shop-id": t.shopStatus.shopId,
        },
        on: {
          close: t.closeDetectionRecords,
        },
      }),
      e("ReportDialog", {
        attrs: {
          visible: t.reportDialogVisible,
          "buyer-info": t.reportTarget,
        },
        on: {
          close: t.closeReportDialog,
          "report-success": t.onReportSuccess,
        },
      }),
    ],
    1,
  );
}
var n = [
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "stats-section-title",
      },
      [
        e("i", {
          staticClass: "el-icon-document",
        }),
        e("span", [t._v("本页数据")]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "span",
      {
        staticClass: "unbound-text",
      },
      [
        e("i", {
          staticClass: "el-icon-warning-outline",
        }),
        e("span", [t._v("店铺未绑定")]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "stats-section-title",
      },
      [
        e("i", {
          staticClass: "el-icon-data-line",
        }),
        e("span", [t._v("历史汇总数据")]),
      ],
    );
  },
];
require("./4114.js");
require("./7642.js");
require("./8004.js");
require("./3853.js");
require("./5876.js");
require("./2475.js");
require("./5024.js");
require("./1698.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
import * as o from "./491.js";
import * as r from "./6806.js";
import * as s from "./4061.js";
var c = s;
function d() {
  var t = this;
  var e = t._self._c;
  return e(
    "el-dialog",
    {
      staticClass: "feature-nav-dialog",
      attrs: {
        visible: t.visible,
        width: "85%",
        top: "5vh",
        "close-on-click-modal": true,
        "close-on-press-escape": true,
        "show-close": false,
        "custom-class": "feature-dialog-custom",
        "z-index": 100010,
      },
      on: {
        "update:visible": function (e) {
          t.visible = e;
        },
        close: t.onClose,
      },
    },
    [
      e(
        "div",
        {
          staticClass: "feature-nav-wrapper",
        },
        [
          e(
            "div",
            {
              staticClass: "feature-header",
            },
            [
              e(
                "div",
                {
                  staticClass: "header-content",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "header-left",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "header-icon-wrapper",
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-s-grid header-icon",
                          }),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "header-text",
                        },
                        [
                          e("h2", [t._v("淘宝卖家中心功能导航")]),
                          e("p", [t._v("全面提升您的电商运营效率")]),
                        ],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "header-right",
                    },
                    [
                      e(
                        "el-button",
                        {
                          staticClass: "close-btn",
                          attrs: {
                            type: "text",
                          },
                          on: {
                            click: t.onClose,
                          },
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-close",
                          }),
                        ],
                      ),
                    ],
                    1,
                  ),
                ],
              ),
            ],
          ),
          e(
            "div",
            {
              staticClass: "feature-body",
            },
            [
              e(
                "div",
                {
                  staticClass: "features-container",
                },
                t._l(t.features, function (a) {
                  return e(
                    "div",
                    {
                      key: a.name,
                      staticClass: "feature-card",
                      on: {
                        click: function (e) {
                          return t.handleFeatureClick(a);
                        },
                      },
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "card-content",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "card-header",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "feature-icon",
                                },
                                [
                                  e("i", {
                                    class: a.icon,
                                  }),
                                ],
                              ),
                              e(
                                "div",
                                {
                                  staticClass: "feature-info",
                                },
                                [
                                  e(
                                    "h4",
                                    {
                                      staticClass: "feature-title",
                                    },
                                    [t._v(t._s(a.name))],
                                  ),
                                  e(
                                    "div",
                                    {
                                      staticClass: "feature-tags",
                                    },
                                    [
                                      a.status
                                        ? e(
                                            "el-tag",
                                            {
                                              attrs: {
                                                type: t.getTagType(a.status),
                                                size: "mini",
                                              },
                                            },
                                            [t._v(" " + t._s(a.status) + " ")],
                                          )
                                        : t._e(),
                                    ],
                                    1,
                                  ),
                                ],
                              ),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "card-body",
                            },
                            [
                              e(
                                "p",
                                {
                                  staticClass: "feature-desc",
                                },
                                [t._v(t._s(a.description))],
                              ),
                              a.highlights
                                ? e(
                                    "div",
                                    {
                                      staticClass: "feature-highlights",
                                    },
                                    t._l(a.highlights, function (a) {
                                      return e(
                                        "span",
                                        {
                                          key: a,
                                          staticClass: "highlight-item",
                                        },
                                        [t._v(" " + t._s(a) + " ")],
                                      );
                                    }),
                                    0,
                                  )
                                : t._e(),
                            ],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "card-footer",
                            },
                            [
                              e(
                                "el-button",
                                {
                                  staticClass: "go-button",
                                  attrs: {
                                    type: "primary",
                                    size: "small",
                                  },
                                  on: {
                                    click: function (e) {
                                      e.stopPropagation();
                                      return t.handleFeatureClick(a);
                                    },
                                  },
                                },
                                [
                                  t._v(" 前往使用 "),
                                  e("i", {
                                    staticClass: "el-icon-arrow-right",
                                  }),
                                ],
                              ),
                            ],
                            1,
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
  );
}
var l = [];
var p = {
  name: "FeatureNav",
  data() {
    return {
      visible: false,
      features: [
        {
          name: "订单管理",
          icon: "el-icon-shopping-bag-2",
          description:
            "包含评价透视，批量插旗，订单分析，地域分析，批量发货等功能",
          status: "核心功能",
          highlights: [
            "评价透视",
            "批量插旗",
            "订单分析",
            "地域分析",
            "批量发货",
          ],
          usage: "5000",
          url: "https://myseller.taobao.com/home.htm/trade-platform/tp/sold",
        },
        {
          name: "商品管理",
          icon: "el-icon-goods",
          description: "批量设置商品属性，商品一键导出，提升商品管理效率",
          status: "热门",
          highlights: ["批量设置属性", "商品一键导出", "智能管理"],
          usage: "4200",
          url: "https://myseller.taobao.com/home.htm/SellManage/all?current=1&pageSize=20",
        },
        {
          name: "批量商品素材",
          icon: "el-icon-picture-outline",
          description: "批量设置素材-商品基础素材，快速管理商品图片和视频",
          status: "常用",
          highlights: ["批量设置素材", "商品基础素材", "图片管理"],
          usage: "3800",
          url: "https://myseller.taobao.com/home.htm/tmc-material/material-center/material_upload/item",
        },
        {
          name: "优惠券管理",
          icon: "el-icon-present",
          description: "批量创建优惠券，批量操作优惠卷，智能优惠券发放和管理",
          status: "推荐",
          highlights: ["批量创建优惠券", "批量操作优惠卷", "智能发放"],
          usage: "2100",
          url: "https://qn.taobao.com/home.htm/coupon",
        },
        {
          name: "店铺宝管理",
          icon: "el-icon-star-on",
          description: "批量创建店铺宝，批量操作店铺宝，提升店铺营销效果",
          status: "新功能",
          highlights: ["批量创建店铺宝", "批量操作店铺宝", "营销增效"],
          usage: "1800",
          url: "https://qn.taobao.com/home.htm/shop-act-app",
        },
      ],
    };
  },
  methods: {
    open() {
      this.visible = true;
    },
    onClose() {
      this.visible = false;
    },
    getTagType(t) {
      const e = {
        核心功能: "danger",
        热门: "warning",
        新功能: "success",
        推荐: "primary",
        常用: "info",
      };
      return e[t] || "info";
    },
    handleFeatureClick(t) {
      window.open(t.url, "_blank");
      this.$message({
        message: `正在为您跳转到${t.name}页面`,
        type: "success",
        duration: 2000,
      });
      this.onClose();
    },
  },
};
var u = p;
require("./3054.js");
import * as m from "./845.js";
var g = (0, m.A)(u, d, l, false, null, "7a52807d", null);
var f = g.exports;
let h = null;
function b() {
  if (h) {
    return h;
  }
  const t = c.extend(f);
  h = new t({
    el: document.createElement("div"),
  });
  document.body.appendChild(h.$el);
  return h;
}
function x() {
  try {
    const t = b();
    t.open();
  } catch (t) {}
}
function v() {
  if (h) {
    h.$destroy();
    if (h.$el && h.$el.parentNode) {
      h.$el.parentNode.removeChild(h.$el);
    }
    h = null;
  }
}
function y(t) {
  t.component("FeatureNav", f);
  t.prototype.$openFeatureNav = x;
  if (typeof window !== "undefined") {
    window.openFeatureNav = x;
    window.destroyFeatureNav = v;
  }
}
if (typeof window !== "undefined" && window.Vue) {
  y(window.Vue);
}
function w() {
  var t = this;
  var e = t._self._c;
  if (t.isVisible) {
    return e(
      "div",
      {
        staticClass: "uc-overlay",
        on: {
          click: function (e) {
            if (e.target !== e.currentTarget) {
              return null;
            } else {
              return t.closeUserCenter.apply(null, arguments);
            }
          },
        },
      },
      [
        e(
          "div",
          {
            staticClass: "uc-modal",
          },
          [
            e(
              "div",
              {
                staticClass: "uc-header",
              },
              [
                e(
                  "div",
                  {
                    staticClass: "uc-header-left",
                  },
                  [
                    t._m(0),
                    e(
                      "span",
                      {
                        staticClass: "uc-header-title",
                      },
                      [
                        t._v(
                          t._s(t.appConfig.titleName || "电商工具网") +
                            " — 用户中心",
                        ),
                      ],
                    ),
                    e(
                      "span",
                      {
                        staticClass: "uc-version-badge",
                      },
                      [
                        t._v(
                          t._s(t.pluginVersion ? "v" + t.pluginVersion : "v--"),
                        ),
                      ],
                    ),
                  ],
                ),
                e(
                  "div",
                  {
                    staticClass: "uc-header-right",
                  },
                  [
                    e(
                      "button",
                      {
                        staticClass: "uc-btn-circle",
                        attrs: {
                          title: "刷新",
                        },
                        on: {
                          click: t.refreshData,
                        },
                      },
                      [
                        e("i", {
                          staticClass: "el-icon-refresh",
                        }),
                      ],
                    ),
                    e(
                      "button",
                      {
                        staticClass: "uc-btn-circle uc-btn-close",
                        attrs: {
                          title: "关闭",
                        },
                        on: {
                          click: t.closeUserCenter,
                        },
                      },
                      [
                        e("i", {
                          staticClass: "el-icon-close",
                        }),
                      ],
                    ),
                  ],
                ),
              ],
            ),
            e(
              "div",
              {
                staticClass: "uc-body",
              },
              [
                e(
                  "div",
                  {
                    staticClass: "uc-sidebar",
                  },
                  [
                    e(
                      "div",
                      {
                        staticClass: "uc-user-card",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "uc-user-top",
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "uc-avatar-wrap",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-avatar",
                                  },
                                  [
                                    t.userInfo.avatar
                                      ? e("img", {
                                          staticClass: "uc-avatar-img",
                                          attrs: {
                                            src: t.userInfo.avatar,
                                            alt: "头像",
                                          },
                                        })
                                      : e("span", [
                                          t._v(
                                            t._s(
                                              t.displayName.charAt(0) || "用",
                                            ),
                                          ),
                                        ]),
                                  ],
                                ),
                                e("div", {
                                  staticClass: "uc-avatar-dot",
                                }),
                              ],
                            ),
                            e(
                              "div",
                              {
                                staticClass: "uc-user-meta",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-username",
                                  },
                                  [t._v(t._s(t.displayName))],
                                ),
                                e(
                                  "button",
                                  {
                                    staticClass: "uc-logout-btn",
                                    on: {
                                      click: t.handleLogout,
                                    },
                                  },
                                  [
                                    e("i", {
                                      staticClass: "el-icon-switch-button",
                                    }),
                                    t._v(" 退出登录 "),
                                  ],
                                ),
                              ],
                            ),
                          ],
                        ),
                        e(
                          "div",
                          {
                            staticClass: "uc-balance-block",
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "uc-balance-info",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-balance-label",
                                  },
                                  [t._v("账户余额")],
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-balance-amount",
                                  },
                                  [
                                    t._v(
                                      "¥ " +
                                        t._s(
                                          parseFloat(
                                            t.userInfo.balance || 0,
                                          ).toFixed(2),
                                        ),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                            e(
                              "button",
                              {
                                staticClass: "uc-recharge-btn",
                                on: {
                                  click: t.handleRecharge,
                                },
                              },
                              [t._v("立即充值")],
                            ),
                          ],
                        ),
                      ],
                    ),
                    (t.appConfig.kfImg,
                    e(
                      "div",
                      {
                        staticClass: "uc-qr-card",
                      },
                      [
                        t._m(1),
                        e(
                          "div",
                          {
                            staticClass: "uc-qr-img-wrap",
                          },
                          [
                            t.appConfig.kfImg
                              ? e("img", {
                                  staticClass: "uc-qr-img",
                                  attrs: {
                                    src: t.appConfig.kfImg,
                                    alt: "客服二维码",
                                  },
                                })
                              : e(
                                  "div",
                                  {
                                    staticClass: "uc-qr-placeholder",
                                  },
                                  [
                                    e(
                                      "svg",
                                      {
                                        attrs: {
                                          viewBox: "0 0 200 200",
                                          width: "148",
                                          height: "148",
                                        },
                                      },
                                      [
                                        e("rect", {
                                          attrs: {
                                            width: "200",
                                            height: "200",
                                            fill: "#fff",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "10",
                                            y: "10",
                                            width: "50",
                                            height: "50",
                                            fill: "#1e293b",
                                            rx: "4",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "16",
                                            y: "16",
                                            width: "38",
                                            height: "38",
                                            fill: "#fff",
                                            rx: "2",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "22",
                                            y: "22",
                                            width: "26",
                                            height: "26",
                                            fill: "#1e293b",
                                            rx: "2",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "140",
                                            y: "10",
                                            width: "50",
                                            height: "50",
                                            fill: "#1e293b",
                                            rx: "4",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "146",
                                            y: "16",
                                            width: "38",
                                            height: "38",
                                            fill: "#fff",
                                            rx: "2",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "152",
                                            y: "22",
                                            width: "26",
                                            height: "26",
                                            fill: "#1e293b",
                                            rx: "2",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "10",
                                            y: "140",
                                            width: "50",
                                            height: "50",
                                            fill: "#1e293b",
                                            rx: "4",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "16",
                                            y: "146",
                                            width: "38",
                                            height: "38",
                                            fill: "#fff",
                                            rx: "2",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "22",
                                            y: "152",
                                            width: "26",
                                            height: "26",
                                            fill: "#1e293b",
                                            rx: "2",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "75",
                                            y: "10",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "85",
                                            y: "10",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "95",
                                            y: "10",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "105",
                                            y: "10",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "115",
                                            y: "10",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "75",
                                            y: "30",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "95",
                                            y: "30",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "115",
                                            y: "30",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "75",
                                            y: "50",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "95",
                                            y: "50",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "115",
                                            y: "50",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "10",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "30",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "60",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "90",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "110",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "140",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "170",
                                            y: "75",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "20",
                                            y: "95",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "50",
                                            y: "95",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "80",
                                            y: "95",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "100",
                                            y: "95",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "130",
                                            y: "95",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "160",
                                            y: "95",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "10",
                                            y: "105",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "40",
                                            y: "105",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "70",
                                            y: "105",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "100",
                                            y: "105",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "130",
                                            y: "105",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "170",
                                            y: "105",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "75",
                                            y: "140",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "105",
                                            y: "140",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "135",
                                            y: "140",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "165",
                                            y: "140",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "75",
                                            y: "160",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "95",
                                            y: "160",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "125",
                                            y: "160",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "155",
                                            y: "160",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "75",
                                            y: "180",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "105",
                                            y: "180",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "145",
                                            y: "180",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                        e("rect", {
                                          attrs: {
                                            x: "185",
                                            y: "180",
                                            width: "8",
                                            height: "8",
                                            fill: "#1e293b",
                                            rx: "1",
                                          },
                                        }),
                                      ],
                                    ),
                                  ],
                                ),
                          ],
                        ),
                        e(
                          "div",
                          {
                            staticClass: "uc-qr-footer",
                          },
                          [
                            e(
                              "span",
                              {
                                staticClass: "uc-qr-tip",
                              },
                              [t._v("扫码添加客服微信")],
                            ),
                            t.officialWebsite
                              ? e(
                                  "a",
                                  {
                                    staticClass: "uc-qr-link",
                                    attrs: {
                                      href: t.officialWebsite,
                                      target: "_blank",
                                    },
                                  },
                                  [
                                    t._v(" 在线客服 "),
                                    e("i", {
                                      staticClass: "el-icon-arrow-right",
                                    }),
                                  ],
                                )
                              : t._e(),
                          ],
                        ),
                      ],
                    )),
                    e(
                      "div",
                      {
                        staticClass: "uc-quick-card",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "uc-quick-title",
                          },
                          [t._v("常用操作")],
                        ),
                        e(
                          "div",
                          {
                            staticClass: "uc-quick-grid",
                          },
                          [
                            e(
                              "button",
                              {
                                staticClass: "uc-quick-item",
                                staticStyle: {
                                  background: "#eff6ff",
                                },
                                on: {
                                  click: function (e) {
                                    return t.openUrl(
                                      t.officialWebsite +
                                        "/apiMarket/appDetail",
                                    );
                                  },
                                },
                              },
                              [
                                t._m(2),
                                e(
                                  "span",
                                  {
                                    staticStyle: {
                                      color: "#2563eb",
                                    },
                                  },
                                  [t._v("使用教程")],
                                ),
                              ],
                            ),
                            e(
                              "button",
                              {
                                staticClass: "uc-quick-item",
                                staticStyle: {
                                  background: "#f5f3ff",
                                },
                                on: {
                                  click: function (e) {
                                    return t.openUrl(
                                      t.officialWebsite +
                                        "/personalCenter/feedback",
                                    );
                                  },
                                },
                              },
                              [
                                t._m(3),
                                e(
                                  "span",
                                  {
                                    staticStyle: {
                                      color: "#7c3aed",
                                    },
                                  },
                                  [t._v("提交工单")],
                                ),
                              ],
                            ),
                            e(
                              "button",
                              {
                                staticClass: "uc-quick-item",
                                staticStyle: {
                                  background: "#fffbeb",
                                },
                                on: {
                                  click: function (e) {
                                    return t.openUrl(
                                      t.officialWebsite + "/vip/plugin",
                                    );
                                  },
                                },
                              },
                              [
                                t._m(4),
                                e(
                                  "span",
                                  {
                                    staticStyle: {
                                      color: "#d97706",
                                    },
                                  },
                                  [t._v("购买会员")],
                                ),
                              ],
                            ),
                            e(
                              "button",
                              {
                                staticClass: "uc-quick-item",
                                staticStyle: {
                                  background: "#f0fdf4",
                                },
                                on: {
                                  click: function (e) {
                                    return t.openUrl(
                                      t.officialWebsite +
                                        "/personalCenter/notice",
                                    );
                                  },
                                },
                              },
                              [
                                t._m(5),
                                e(
                                  "span",
                                  {
                                    staticStyle: {
                                      color: "#059669",
                                    },
                                  },
                                  [t._v("官方公告")],
                                ),
                              ],
                            ),
                          ],
                        ),
                      ],
                    ),
                  ],
                ),
                e(
                  "div",
                  {
                    staticClass: "uc-content",
                  },
                  [
                    e(
                      "div",
                      {
                        staticClass: "uc-tab-bar",
                      },
                      t._l(t.tabs, function (a) {
                        return e(
                          "button",
                          {
                            key: a.key,
                            staticClass: "uc-tab-btn",
                            class: {
                              active: t.activeTab === a.key,
                            },
                            on: {
                              click: function (e) {
                                t.activeTab = a.key;
                              },
                            },
                          },
                          [t._v(t._s(a.label))],
                        );
                      }),
                      0,
                    ),
                    e(
                      "div",
                      {
                        staticClass: "uc-tab-panel",
                      },
                      [
                        t.activeTab === "benefits"
                          ? e(
                              "div",
                              {
                                staticClass: "uc-tab-inner",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-invite-banner",
                                  },
                                  [
                                    e("div", {
                                      staticClass: "uc-invite-stripe",
                                    }),
                                    e(
                                      "div",
                                      {
                                        staticClass: "uc-invite-body",
                                      },
                                      [
                                        t._m(6),
                                        e("div", {
                                          staticClass: "uc-invite-divider",
                                        }),
                                        e(
                                          "div",
                                          {
                                            staticClass: "uc-invite-link-row",
                                          },
                                          [
                                            e(
                                              "span",
                                              {
                                                staticClass:
                                                  "uc-invite-link-label",
                                              },
                                              [t._v("专属链接")],
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass:
                                                  "uc-invite-link-input",
                                              },
                                              [t._v(t._s(t.inviteUrl))],
                                            ),
                                            e(
                                              "button",
                                              {
                                                staticClass: "uc-copy-btn",
                                                class: {
                                                  copied: t.copied,
                                                },
                                                on: {
                                                  click: t.handleCopy,
                                                },
                                              },
                                              [
                                                e("i", {
                                                  class: t.copied
                                                    ? "el-icon-check"
                                                    : "el-icon-document-copy",
                                                }),
                                                t._v(
                                                  " " +
                                                    t._s(
                                                      t.copied
                                                        ? "已复制"
                                                        : "复制链接",
                                                    ) +
                                                    " ",
                                                ),
                                              ],
                                            ),
                                          ],
                                        ),
                                        e("div", {
                                          staticClass: "uc-invite-divider",
                                        }),
                                        t._m(7),
                                      ],
                                    ),
                                  ],
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-benefits-section",
                                  },
                                  [
                                    e(
                                      "div",
                                      {
                                        staticClass: "uc-section-head",
                                      },
                                      [
                                        t._m(8),
                                        e(
                                          "span",
                                          {
                                            staticClass: "uc-section-count",
                                          },
                                          [
                                            t._v(
                                              "共 " +
                                                t._s(t.benefits.length) +
                                                " 条权益",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                    t._m(9),
                                    e(
                                      "div",
                                      {
                                        staticClass: "uc-table-body",
                                      },
                                      [
                                        t.benefitsLoading
                                          ? e(
                                              "div",
                                              {
                                                staticClass: "uc-table-empty",
                                              },
                                              [
                                                e("i", {
                                                  staticClass:
                                                    "el-icon-loading",
                                                }),
                                                t._v(" 加载中... "),
                                              ],
                                            )
                                          : t.benefits.length === 0
                                            ? e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-benefits-empty",
                                                },
                                                [
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefits-empty-icon",
                                                    },
                                                    [
                                                      e(
                                                        "svg",
                                                        {
                                                          attrs: {
                                                            width: "64",
                                                            height: "64",
                                                            viewBox:
                                                              "0 0 64 64",
                                                            fill: "none",
                                                            xmlns:
                                                              "http://www.w3.org/2000/svg",
                                                          },
                                                        },
                                                        [
                                                          e("circle", {
                                                            attrs: {
                                                              cx: "32",
                                                              cy: "32",
                                                              r: "32",
                                                              fill: "url(#bg_grad)",
                                                            },
                                                          }),
                                                          e("path", {
                                                            attrs: {
                                                              d: "M20 28h24M20 36h16M32 20l4 4-4 4",
                                                              stroke: "#fff",
                                                              "stroke-width":
                                                                "2.5",
                                                              "stroke-linecap":
                                                                "round",
                                                              "stroke-linejoin":
                                                                "round",
                                                            },
                                                          }),
                                                          e("circle", {
                                                            attrs: {
                                                              cx: "44",
                                                              cy: "44",
                                                              r: "8",
                                                              fill: "#fff",
                                                              opacity: "0.2",
                                                            },
                                                          }),
                                                          e("path", {
                                                            attrs: {
                                                              d: "M41 44h6M44 41v6",
                                                              stroke: "#fff",
                                                              "stroke-width":
                                                                "2",
                                                              "stroke-linecap":
                                                                "round",
                                                            },
                                                          }),
                                                          e(
                                                            "defs",
                                                            [
                                                              e(
                                                                "linearGradient",
                                                                {
                                                                  attrs: {
                                                                    id: "bg_grad",
                                                                    x1: "0",
                                                                    y1: "0",
                                                                    x2: "64",
                                                                    y2: "64",
                                                                    gradientUnits:
                                                                      "userSpaceOnUse",
                                                                  },
                                                                },
                                                                [
                                                                  e("stop", {
                                                                    attrs: {
                                                                      "stop-color":
                                                                        "#a78bfa",
                                                                    },
                                                                  }),
                                                                  e("stop", {
                                                                    attrs: {
                                                                      offset:
                                                                        "1",
                                                                      "stop-color":
                                                                        "#ec4899",
                                                                    },
                                                                  }),
                                                                ],
                                                                1,
                                                              ),
                                                            ],
                                                            1,
                                                          ),
                                                        ],
                                                      ),
                                                    ],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefits-empty-title",
                                                    },
                                                    [t._v("暂无插件权益")],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefits-empty-desc",
                                                    },
                                                    [
                                                      t._v(
                                                        "开通插件会员，解锁搬家工具、打标、验号等全部功能",
                                                      ),
                                                    ],
                                                  ),
                                                  t.officialWebsite
                                                    ? e(
                                                        "button",
                                                        {
                                                          staticClass:
                                                            "uc-benefits-buy-btn",
                                                          on: {
                                                            click: function (
                                                              e,
                                                            ) {
                                                              return t.openUrl(
                                                                t.officialWebsite +
                                                                  "/vip/plugin",
                                                              );
                                                            },
                                                          },
                                                        },
                                                        [
                                                          e("i", {
                                                            staticClass:
                                                              "el-icon-s-goods",
                                                          }),
                                                          t._v(
                                                            " 立即开通插件会员 ",
                                                          ),
                                                        ],
                                                      )
                                                    : t._e(),
                                                ],
                                              )
                                            : t._e(),
                                        t._l(t.benefits, function (a, i) {
                                          return e(
                                            "div",
                                            {
                                              key: i,
                                              staticClass: "uc-table-row",
                                            },
                                            [
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-detail",
                                                },
                                                [
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefit-id",
                                                    },
                                                    [
                                                      t._v(t._s(a.id) + " "),
                                                      a.category
                                                        ? e(
                                                            "span",
                                                            {
                                                              staticClass:
                                                                "uc-benefit-cat",
                                                            },
                                                            [
                                                              t._v(
                                                                t._s(
                                                                  a.category,
                                                                ),
                                                              ),
                                                            ],
                                                          )
                                                        : t._e(),
                                                    ],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefit-name",
                                                    },
                                                    [t._v(t._s(a.name))],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefit-tags",
                                                    },
                                                    t._l(
                                                      a.tags,
                                                      function (a, i) {
                                                        return e(
                                                          "span",
                                                          {
                                                            key: i,
                                                            staticClass:
                                                              "uc-tag",
                                                            style: {
                                                              background: a.bg,
                                                              color: a.color,
                                                            },
                                                          },
                                                          [t._v(t._s(a.label))],
                                                        );
                                                      },
                                                    ),
                                                    0,
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-type",
                                                },
                                                [
                                                  e(
                                                    "span",
                                                    {
                                                      staticClass:
                                                        "uc-type-badge",
                                                      style: {
                                                        background: a.typeBg,
                                                        color: a.typeColor,
                                                      },
                                                    },
                                                    [t._v(t._s(a.type))],
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-status",
                                                },
                                                [
                                                  e(
                                                    "span",
                                                    {
                                                      staticClass:
                                                        "uc-status-badge",
                                                      class: a.statusActive
                                                        ? "status-active"
                                                        : "status-invalid",
                                                    },
                                                    [
                                                      e("i", {
                                                        class: a.statusActive
                                                          ? "el-icon-check"
                                                          : "el-icon-close",
                                                      }),
                                                      t._v(
                                                        " " +
                                                          t._s(a.statusLabel) +
                                                          " ",
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-remain",
                                                  staticStyle: {
                                                    "text-align": "center",
                                                  },
                                                },
                                                [
                                                  e("div", [
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-remain-label",
                                                      },
                                                      [t._v("剩余 ")],
                                                    ),
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-remain-val",
                                                      },
                                                      [
                                                        t._v(
                                                          t._s(a.remainValue),
                                                        ),
                                                      ],
                                                    ),
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-remain-label",
                                                      },
                                                      [
                                                        t._v(
                                                          " " +
                                                            t._s(a.remainUnit),
                                                        ),
                                                      ],
                                                    ),
                                                  ]),
                                                  a.remainTotal
                                                    ? e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "uc-remain-total",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(a.remainTotal),
                                                          ),
                                                        ],
                                                      )
                                                    : t._e(),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-period",
                                                  staticStyle: {
                                                    "text-align": "center",
                                                    "font-size": "11px",
                                                    color: "#6b7280",
                                                  },
                                                },
                                                [
                                                  t._v(
                                                    " " +
                                                      t._s(a.periodStart) +
                                                      " ",
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticStyle: {
                                                        color: "#9ca3af",
                                                      },
                                                    },
                                                    [t._v("至")],
                                                  ),
                                                  t._v(
                                                    " " +
                                                      t._s(a.periodEnd) +
                                                      " ",
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-expire",
                                                  staticStyle: {
                                                    "text-align": "center",
                                                  },
                                                },
                                                [
                                                  a.daysLeftType === "ok"
                                                    ? e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "uc-days ok",
                                                        },
                                                        [
                                                          t._v(
                                                            "剩余" +
                                                              t._s(a.daysLeft) +
                                                              "天",
                                                          ),
                                                        ],
                                                      )
                                                    : a.daysLeftType ===
                                                        "expired"
                                                      ? e(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "uc-days expired",
                                                          },
                                                          [t._v("今天到期")],
                                                        )
                                                      : e(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "uc-days warning",
                                                          },
                                                          [
                                                            t._v(
                                                              "剩余" +
                                                                t._s(
                                                                  a.daysLeft,
                                                                ) +
                                                                "天",
                                                            ),
                                                          ],
                                                        ),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-td-cell col-action",
                                                },
                                                [
                                                  e(
                                                    "button",
                                                    {
                                                      staticClass: "uc-use-btn",
                                                      class: {
                                                        disabled:
                                                          !a.statusActive,
                                                      },
                                                      attrs: {
                                                        disabled:
                                                          !a.statusActive,
                                                      },
                                                      on: {
                                                        click: function (e) {
                                                          return t.openUrl(
                                                            a.url,
                                                          );
                                                        },
                                                      },
                                                    },
                                                    [t._v("去使用")],
                                                  ),
                                                ],
                                              ),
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
                          : t._e(),
                        t.activeTab === "membership"
                          ? e(
                              "div",
                              {
                                staticClass: "uc-tab-inner",
                              },
                              [
                                t._m(10),
                                t.membershipLoading
                                  ? e(
                                      "div",
                                      {
                                        staticClass: "uc-membership-loading",
                                      },
                                      [
                                        e("i", {
                                          staticClass: "el-icon-loading",
                                        }),
                                        t._v(" 加载中... "),
                                      ],
                                    )
                                  : e(
                                      "div",
                                      {
                                        staticClass: "uc-membership-grid",
                                      },
                                      t._l(t.memberships, function (a, i) {
                                        return e(
                                          "div",
                                          {
                                            key: i,
                                            staticClass: "uc-member-card",
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "uc-member-top",
                                                style: {
                                                  background: a.gradient,
                                                },
                                              },
                                              [
                                                e("div", {
                                                  staticClass:
                                                    "uc-member-deco1",
                                                }),
                                                e("div", {
                                                  staticClass:
                                                    "uc-member-deco2",
                                                }),
                                                e(
                                                  "div",
                                                  {
                                                    staticClass:
                                                      "uc-member-info",
                                                  },
                                                  [
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-member-icon-wrap",
                                                      },
                                                      [
                                                        e(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "uc-member-emoji",
                                                          },
                                                          [t._v(t._s(a.icon))],
                                                        ),
                                                      ],
                                                    ),
                                                    e("div", [
                                                      e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "uc-member-name",
                                                        },
                                                        [t._v(t._s(a.name))],
                                                      ),
                                                      e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "uc-member-type-txt",
                                                        },
                                                        [t._v(t._s(a.type))],
                                                      ),
                                                    ]),
                                                  ],
                                                ),
                                                e(
                                                  "div",
                                                  {
                                                    staticClass:
                                                      "uc-member-days",
                                                  },
                                                  [
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-days-num",
                                                        class: {
                                                          expiring:
                                                            a.status ===
                                                            "expiring",
                                                        },
                                                      },
                                                      [
                                                        t._v(
                                                          t._s(
                                                            a.status === "none"
                                                              ? "—"
                                                              : a.daysLeft,
                                                          ),
                                                        ),
                                                      ],
                                                    ),
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-days-unit",
                                                      },
                                                      [
                                                        t._v(
                                                          t._s(
                                                            a.status === "none"
                                                              ? "未开通"
                                                              : "天后到期",
                                                          ),
                                                        ),
                                                      ],
                                                    ),
                                                  ],
                                                ),
                                              ],
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "uc-member-body",
                                              },
                                              [
                                                e(
                                                  "div",
                                                  {
                                                    staticClass:
                                                      "uc-member-status-row",
                                                  },
                                                  [
                                                    e(
                                                      "span",
                                                      {
                                                        staticStyle: {
                                                          "font-size": "12px",
                                                          color: "#6b7280",
                                                        },
                                                      },
                                                      [t._v("当前状态")],
                                                    ),
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-member-status",
                                                        class: a.status,
                                                      },
                                                      [
                                                        e("span", {
                                                          staticClass:
                                                            "uc-status-dot",
                                                        }),
                                                        t._v(
                                                          " " +
                                                            t._s(
                                                              a.statusLabel,
                                                            ) +
                                                            " ",
                                                        ),
                                                      ],
                                                    ),
                                                  ],
                                                ),
                                                e(
                                                  "div",
                                                  {
                                                    staticClass:
                                                      "uc-member-detail-rows",
                                                  },
                                                  [
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-detail-row",
                                                      },
                                                      [
                                                        e("span", [
                                                          t._v("会员类型"),
                                                        ]),
                                                        e("span", [
                                                          t._v(t._s(a.type)),
                                                        ]),
                                                      ],
                                                    ),
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-detail-row",
                                                      },
                                                      [
                                                        e("span", [
                                                          t._v("开通时间"),
                                                        ]),
                                                        e("span", [
                                                          t._v(
                                                            t._s(a.startDate),
                                                          ),
                                                        ]),
                                                      ],
                                                    ),
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-detail-row",
                                                      },
                                                      [
                                                        e("span", [
                                                          t._v("到期时间"),
                                                        ]),
                                                        e("span", [
                                                          t._v(t._s(a.endDate)),
                                                        ]),
                                                      ],
                                                    ),
                                                  ],
                                                ),
                                                e(
                                                  "button",
                                                  {
                                                    staticClass:
                                                      "uc-upgrade-btn",
                                                    style: {
                                                      background: a.gradient,
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.openUrl(a.url);
                                                      },
                                                    },
                                                  },
                                                  [
                                                    t._v(
                                                      t._s(
                                                        a.status === "none"
                                                          ? "立即开通"
                                                          : "会员升级",
                                                      ),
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
                                t._m(11),
                              ],
                            )
                          : t._e(),
                        t.activeTab === "updates"
                          ? e(
                              "div",
                              {
                                staticClass: "uc-tab-inner",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-section-head",
                                    staticStyle: {
                                      "margin-bottom": "16px",
                                    },
                                  },
                                  [
                                    t._m(12),
                                    e(
                                      "span",
                                      {
                                        staticClass: "uc-version-tag",
                                      },
                                      [
                                        t._v(
                                          "当前版本 " +
                                            t._s(
                                              t.pluginVersion
                                                ? "v" + t.pluginVersion
                                                : "",
                                            ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-update-list",
                                  },
                                  t._l(t.displayedNotices, function (a, i) {
                                    return e(
                                      "div",
                                      {
                                        key: i,
                                        staticClass: "uc-update-item",
                                        class: {
                                          latest: i === 0,
                                        },
                                      },
                                      [
                                        e(
                                          "button",
                                          {
                                            staticClass: "uc-update-header",
                                            on: {
                                              click: function (e) {
                                                return t.toggleUpdate(i);
                                              },
                                            },
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "uc-update-meta",
                                              },
                                              [
                                                i === 0
                                                  ? e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "uc-latest-badge",
                                                      },
                                                      [t._v("最新")],
                                                    )
                                                  : t._e(),
                                                e(
                                                  "span",
                                                  {
                                                    staticClass:
                                                      "uc-update-date",
                                                  },
                                                  [t._v(t._s(a.date))],
                                                ),
                                                e(
                                                  "span",
                                                  {
                                                    staticClass:
                                                      "uc-update-version",
                                                    class: {
                                                      highlight: i === 0,
                                                    },
                                                  },
                                                  [
                                                    t._v(
                                                      "版本 " + t._s(a.version),
                                                    ),
                                                  ],
                                                ),
                                              ],
                                            ),
                                            e("i", {
                                              staticClass:
                                                "el-icon-arrow-down uc-expand-icon",
                                              class: {
                                                rotated:
                                                  t.expandedUpdates.includes(i),
                                              },
                                            }),
                                          ],
                                        ),
                                        t.expandedUpdates.includes(i)
                                          ? e(
                                              "div",
                                              {
                                                staticClass:
                                                  "uc-update-content",
                                              },
                                              t._l(a.items, function (i, n) {
                                                return e(
                                                  "div",
                                                  {
                                                    key: n,
                                                    staticClass:
                                                      "uc-update-group",
                                                  },
                                                  [
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-update-timeline",
                                                      },
                                                      [
                                                        e("div", {
                                                          staticClass:
                                                            "uc-update-dot",
                                                          class: i.type,
                                                        }),
                                                        n < a.items.length - 1
                                                          ? e("div", {
                                                              staticClass:
                                                                "uc-update-line",
                                                              class: i.type,
                                                            })
                                                          : t._e(),
                                                      ],
                                                    ),
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-update-group-body",
                                                      },
                                                      [
                                                        e(
                                                          "span",
                                                          {
                                                            staticClass:
                                                              "uc-update-type-tag",
                                                            class: i.type,
                                                          },
                                                          [t._v(t._s(i.type))],
                                                        ),
                                                        e(
                                                          "div",
                                                          {
                                                            staticClass:
                                                              "uc-update-entries",
                                                          },
                                                          t._l(
                                                            i.content,
                                                            function (a, i) {
                                                              return e(
                                                                "div",
                                                                {
                                                                  key: i,
                                                                  staticClass:
                                                                    "uc-update-entry",
                                                                },
                                                                [
                                                                  e("span", {
                                                                    staticClass:
                                                                      "uc-entry-dot",
                                                                  }),
                                                                  t._v(
                                                                    t._s(a) +
                                                                      " ",
                                                                  ),
                                                                ],
                                                              );
                                                            },
                                                          ),
                                                          0,
                                                        ),
                                                      ],
                                                    ),
                                                  ],
                                                );
                                              }),
                                              0,
                                            )
                                          : t._e(),
                                      ],
                                    );
                                  }),
                                  0,
                                ),
                                t.hasMoreNotices
                                  ? e(
                                      "div",
                                      {
                                        staticClass: "uc-load-more",
                                        on: {
                                          click: t.loadMoreNotices,
                                        },
                                      },
                                      [
                                        t._v(" 加载更多 "),
                                        e("i", {
                                          staticClass: "el-icon-arrow-down",
                                        }),
                                      ],
                                    )
                                  : t._e(),
                              ],
                            )
                          : t._e(),
                        t.activeTab === "navigation"
                          ? e(
                              "div",
                              {
                                staticClass: "uc-tab-inner uc-nav-tab",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-platform-tabs",
                                  },
                                  [
                                    t._l(t.navGroups, function (a, i) {
                                      return e(
                                        "button",
                                        {
                                          key: i,
                                          staticClass: "uc-platform-tab",
                                          class: {
                                            active: t.activePlatform === i,
                                          },
                                          style:
                                            t.activePlatform === i
                                              ? {
                                                  color: a.color,
                                                  background: a.bgColor,
                                                  borderBottomColor: a.color,
                                                }
                                              : {},
                                          on: {
                                            click: function (e) {
                                              t.activePlatform = i;
                                            },
                                          },
                                        },
                                        [
                                          e("i", {
                                            class: a.icon,
                                            style:
                                              t.activePlatform === i
                                                ? {
                                                    color: a.color,
                                                  }
                                                : {},
                                          }),
                                          t._v(" " + t._s(a.platform) + " "),
                                          e(
                                            "span",
                                            {
                                              staticClass: "uc-platform-count",
                                              style:
                                                t.activePlatform === i
                                                  ? {
                                                      background: a.color,
                                                      color: "#fff",
                                                    }
                                                  : {},
                                            },
                                            [t._v(t._s(a.items.length))],
                                          ),
                                        ],
                                      );
                                    }),
                                    t._m(13),
                                  ],
                                  2,
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "uc-nav-content",
                                  },
                                  [
                                    t.navGroups.length > 0
                                      ? [
                                          e(
                                            "div",
                                            {
                                              staticClass: "uc-platform-banner",
                                              style: {
                                                background:
                                                  t.navGroups[t.activePlatform]
                                                    .bgColor,
                                                border:
                                                  "1px solid " +
                                                  t.navGroups[t.activePlatform]
                                                    .color +
                                                  "30",
                                              },
                                            },
                                            [
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "uc-platform-banner-icon",
                                                  style: {
                                                    background:
                                                      t.navGroups[
                                                        t.activePlatform
                                                      ].color,
                                                  },
                                                },
                                                [
                                                  e("i", {
                                                    class:
                                                      t.navGroups[
                                                        t.activePlatform
                                                      ].icon,
                                                    staticStyle: {
                                                      color: "#fff",
                                                    },
                                                  }),
                                                ],
                                              ),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "uc-platform-banner-name",
                                                  style: {
                                                    color:
                                                      t.navGroups[
                                                        t.activePlatform
                                                      ].color,
                                                  },
                                                },
                                                [
                                                  t._v(
                                                    " " +
                                                      t._s(
                                                        t.navGroups[
                                                          t.activePlatform
                                                        ].platform,
                                                      ) +
                                                      " 平台工具 ",
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "span",
                                                {
                                                  staticClass:
                                                    "uc-platform-banner-count",
                                                },
                                                [
                                                  t._v(
                                                    "共 " +
                                                      t._s(
                                                        t.navGroups[
                                                          t.activePlatform
                                                        ].items.length,
                                                      ) +
                                                      " 个功能模块",
                                                  ),
                                                ],
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "uc-tool-grid",
                                            },
                                            t._l(
                                              t.navGroups[t.activePlatform]
                                                .items,
                                              function (a, i) {
                                                return e(
                                                  "button",
                                                  {
                                                    key: i,
                                                    staticClass: "uc-tool-card",
                                                    style:
                                                      t.hoverTool ===
                                                      t.activePlatform + "-" + i
                                                        ? {
                                                            borderColor:
                                                              t.navGroups[
                                                                t.activePlatform
                                                              ].color + "60",
                                                            boxShadow:
                                                              "0 4px 16px " +
                                                              t.navGroups[
                                                                t.activePlatform
                                                              ].color +
                                                              "18",
                                                          }
                                                        : {},
                                                    on: {
                                                      click: function (e) {
                                                        return t.openToolUrl(a);
                                                      },
                                                      mouseenter: function (e) {
                                                        t.hoverTool =
                                                          t.activePlatform +
                                                          "-" +
                                                          i;
                                                      },
                                                      mouseleave: function (e) {
                                                        t.hoverTool = "";
                                                      },
                                                    },
                                                  },
                                                  [
                                                    e("div", {
                                                      staticClass:
                                                        "uc-tool-accent",
                                                      style: {
                                                        background:
                                                          t.navGroups[
                                                            t.activePlatform
                                                          ].color,
                                                      },
                                                    }),
                                                    e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "uc-tool-body",
                                                      },
                                                      [
                                                        e(
                                                          "div",
                                                          {
                                                            staticClass:
                                                              "uc-tool-title-row",
                                                          },
                                                          [
                                                            e(
                                                              "span",
                                                              {
                                                                staticClass:
                                                                  "uc-tool-name",
                                                              },
                                                              [
                                                                t._v(
                                                                  t._s(a.name),
                                                                ),
                                                              ],
                                                            ),
                                                            a.tag
                                                              ? e(
                                                                  "span",
                                                                  {
                                                                    staticClass:
                                                                      "uc-tool-tag",
                                                                    style:
                                                                      t.getTagStyle(
                                                                        a.tagColor,
                                                                      ),
                                                                  },
                                                                  [
                                                                    t._v(
                                                                      t._s(
                                                                        a.tag,
                                                                      ),
                                                                    ),
                                                                  ],
                                                                )
                                                              : t._e(),
                                                            e("i", {
                                                              staticClass:
                                                                "el-icon-top-right uc-tool-arrow",
                                                              style: {
                                                                color:
                                                                  t.navGroups[
                                                                    t
                                                                      .activePlatform
                                                                  ].color,
                                                              },
                                                            }),
                                                          ],
                                                        ),
                                                        e(
                                                          "p",
                                                          {
                                                            staticClass:
                                                              "uc-tool-desc",
                                                          },
                                                          [t._v(t._s(a.desc))],
                                                        ),
                                                        e(
                                                          "div",
                                                          {
                                                            staticClass:
                                                              "uc-tool-hover-footer",
                                                            class: {
                                                              visible:
                                                                t.hoverTool ===
                                                                t.activePlatform +
                                                                  "-" +
                                                                  i,
                                                            },
                                                            style: {
                                                              borderTopColor:
                                                                t.navGroups[
                                                                  t
                                                                    .activePlatform
                                                                ].color + "30",
                                                              color:
                                                                t.navGroups[
                                                                  t
                                                                    .activePlatform
                                                                ].color,
                                                            },
                                                          },
                                                          [
                                                            t._v(" 前往使用 "),
                                                            e("i", {
                                                              staticClass:
                                                                "el-icon-top-right",
                                                            }),
                                                          ],
                                                        ),
                                                      ],
                                                    ),
                                                  ],
                                                );
                                              },
                                            ),
                                            0,
                                          ),
                                        ]
                                      : t._e(),
                                  ],
                                  2,
                                ),
                              ],
                            )
                          : t._e(),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ],
        ),
      ],
    );
  } else {
    return t._e();
  }
}
var k = [
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-header-icon",
      },
      [
        e("i", {
          staticClass: "el-icon-s-custom",
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-qr-header",
      },
      [
        e("i", {
          staticClass: "el-icon-chat-dot-square",
        }),
        e("span", [t._v("客服微信")]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-quick-icon",
        staticStyle: {
          background: "#2563eb18",
        },
      },
      [
        e("i", {
          staticClass: "el-icon-document",
          staticStyle: {
            color: "#2563eb",
          },
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-quick-icon",
        staticStyle: {
          background: "#7c3aed18",
        },
      },
      [
        e("i", {
          staticClass: "el-icon-tickets",
          staticStyle: {
            color: "#7c3aed",
          },
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-quick-icon",
        staticStyle: {
          background: "#d9770618",
        },
      },
      [
        e("i", {
          staticClass: "el-icon-s-goods",
          staticStyle: {
            color: "#d97706",
          },
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-quick-icon",
        staticStyle: {
          background: "#05966918",
        },
      },
      [
        e("i", {
          staticClass: "el-icon-bell",
          staticStyle: {
            color: "#059669",
          },
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-invite-icon-wrap",
      },
      [
        e(
          "div",
          {
            staticClass: "uc-invite-icon",
          },
          [
            e("i", {
              staticClass: "el-icon-user-solid",
            }),
          ],
        ),
        e("div", [
          e(
            "div",
            {
              staticClass: "uc-invite-title",
            },
            [t._v("邀请好友")],
          ),
          e(
            "div",
            {
              staticClass: "uc-invite-sub",
            },
            [
              t._v("成功邀请获 "),
              e(
                "strong",
                {
                  staticStyle: {
                    color: "#6366f1",
                  },
                },
                [t._v("5次")],
              ),
              t._v(" 搬家奖励"),
            ],
          ),
        ]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-invite-gift",
      },
      [
        e("i", {
          staticClass: "el-icon-present",
          staticStyle: {
            color: "#f59e0b",
          },
        }),
        e(
          "span",
          {
            staticStyle: {
              color: "#d97706",
            },
          },
          [t._v("限时福利")],
        ),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-section-title",
      },
      [
        e("div", {
          staticClass: "uc-title-bar",
        }),
        e("span", [t._v("权益详情")]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-table-header",
      },
      [
        e(
          "div",
          {
            staticClass: "uc-th-cell col-detail",
          },
          [t._v("权益详情")],
        ),
        e(
          "div",
          {
            staticClass: "uc-th-cell col-type",
          },
          [t._v("类型")],
        ),
        e(
          "div",
          {
            staticClass: "uc-th-cell col-status",
          },
          [t._v("状态")],
        ),
        e(
          "div",
          {
            staticClass: "uc-th-cell col-remain",
          },
          [t._v("剩余次数/时长")],
        ),
        e(
          "div",
          {
            staticClass: "uc-th-cell col-period",
          },
          [t._v("有效期")],
        ),
        e(
          "div",
          {
            staticClass: "uc-th-cell col-expire",
          },
          [t._v("到期时间")],
        ),
        e(
          "div",
          {
            staticClass: "uc-th-cell col-action",
          },
          [t._v("操作")],
        ),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-section-head",
        staticStyle: {
          "margin-bottom": "16px",
        },
      },
      [
        e(
          "div",
          {
            staticClass: "uc-section-title",
          },
          [
            e("div", {
              staticClass: "uc-title-bar",
            }),
            e("span", [t._v("会员订购信息")]),
          ],
        ),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-renewal-tip",
      },
      [
        e(
          "span",
          {
            staticClass: "uc-tip-icon",
          },
          [t._v("💡")],
        ),
        e("div", [
          e(
            "div",
            {
              staticClass: "uc-tip-title",
            },
            [t._v("温馨提示")],
          ),
          e(
            "div",
            {
              staticClass: "uc-tip-content",
            },
            [
              t._v(
                "会员到期前请及时续费，以免影响正常使用。续费后权益立即生效，如有疑问请联系客服。",
              ),
            ],
          ),
        ]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-section-title",
      },
      [
        e("div", {
          staticClass: "uc-title-bar",
        }),
        e("span", [t._v("更新公告")]),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "uc-platform-tips",
      },
      [
        e("i", {
          staticClass: "el-icon-position",
        }),
        t._v(" 点击卡片跳转功能 "),
      ],
    );
  },
];
import * as _ from "./4335.js";
import * as C from "./8287.js";
var S = {
  name: "UserInfo",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      internalVisible: false,
      userInfo: {},
      activeTab: "benefits",
      tabs: [
        {
          key: "benefits",
          label: "权益信息",
        },
        {
          key: "membership",
          label: "会员订购",
        },
        {
          key: "updates",
          label: "更新记录",
        },
        {
          key: "navigation",
          label: "功能导航",
        },
      ],
      inviteUrl: "",
      copied: false,
      benefits: [],
      benefitsLoading: false,
      memberships: [
        {
          key: "h5Vip",
          name: "网页查号会员",
          icon: "🌐",
          type: "加载中...",
          startDate: "—",
          endDate: "—",
          daysLeft: 0,
          status: "none",
          statusLabel: "未开通",
          gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          url: "",
        },
        {
          key: "spkpVip",
          name: "打标黑科技会员",
          icon: "🏷️",
          type: "加载中...",
          startDate: "—",
          endDate: "—",
          daysLeft: 0,
          status: "none",
          statusLabel: "未开通",
          gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          url: "",
        },
        {
          key: "cjVip",
          name: "插件会员",
          icon: "🔌",
          type: "加载中...",
          startDate: "—",
          endDate: "—",
          daysLeft: 0,
          status: "none",
          statusLabel: "未开通",
          gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
          url: "",
        },
      ],
      membershipLoading: false,
      noticesList: [],
      displayedNotices: [],
      hasMoreNotices: false,
      expandedUpdates: [0],
      navGroups: [],
      activePlatform: 0,
      hoverTool: "",
      officialWebsite: "",
      pluginVersion: "",
      appConfig: {
        titleName: "电商工具网",
        pluginName: "工具插件",
        agentUrl: "",
        titleIcon: "",
        kfImg: "",
        agentLogo: "",
      },
    };
  },
  computed: {
    isVisible() {
      return this.visible || this.internalVisible;
    },
    displayName() {
      if (this.userInfo.username) {
        if (/^\d{11}$/.test(this.userInfo.username)) {
          return this.userInfo.username.replace(
            /(\d{3})\d{4}(\d{4})/,
            "$1****$2",
          );
        } else {
          return this.userInfo.username;
        }
      } else {
        return "用";
      }
    },
  },
  watch: {
    visible: {
      handler(t) {
        if (t) {
          this.onOpen();
        }
      },
      immediate: true,
    },
    internalVisible: {
      handler(t) {
        if (t) {
          this.onOpen();
        }
      },
    },
  },
  async mounted() {
    await this.loadAppConfig();
    await this.loadUserInfo();
    this.$root.$on("login-success", this.handleLoginSuccess);
  },
  beforeDestroy() {
    this.$root.$off("login-success", this.handleLoginSuccess);
  },
  methods: {
    onOpen() {
      this.loadUserInfo();
      this.loadUpdateNotices();
      this.loadPluginFeatures();
      this.loadBenefits();
      this.loadMemberships();
    },
    async loadUserInfo() {
      try {
        if (!(0, r.isLoggedIn)()) {
          this.userInfo = {};
          return;
        }
        (0, o.apiGet)("/plugin/api/user/info", {}, (t) => {
          if (t.code === 0 && t.data) {
            this.userInfo = t.data;
          } else {
            const t = (0, r.getUserInfo)();
            this.userInfo = t || {};
          }
          if (this.officialWebsite) {
            this.inviteUrl =
              this.officialWebsite +
              "/?inviteCode=" +
              (this.userInfo.invitation_code || "");
          }
          this.loadInviteInfo();
        });
      } catch (t) {
        this.userInfo = {};
      }
    },
    async handleLoginSuccess() {
      await this.loadUserInfo();
    },
    handleLogout() {
      this.$confirm("确定要退出登录吗？", "退出确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          (0, o.apiGet)("/plugin/api/longin/out_login", {}, () => {});
          (0, r.logout)();
          this.userInfo = {};
          this.$message.success("已成功退出登录");
          this.$emit("close");
        })
        .catch(() => {});
    },
    handleRecharge() {
      if (this.officialWebsite) {
        window.open(this.officialWebsite + "/recharge", "_blank");
      } else {
        this.$message.info("请前往官网充值");
      }
    },
    handleCopy() {
      const t = this.inviteUrl || this.officialWebsite + "/invite";
      try {
        const e = document.createElement("textarea");
        e.value = t;
        document.body.appendChild(e);
        e.select();
        document.execCommand("copy");
        document.body.removeChild(e);
        this.copied = true;
        setTimeout(() => {
          this.copied = false;
        }, 2500);
      } catch (e) {
        this.$message.error("复制失败，请手动复制");
      }
    },
    loadBenefits() {
      this.benefitsLoading = true;
      (0, o.apiGet)("/plugin/api/vipCenter/getUserBenefits", {}, (t) => {
        if (t.code === 0 && t.data && t.data.benefits) {
          this.benefits = t.data.benefits
            .filter((t) => t.status === 1)
            .map((t) => this.mapBenefitItem(t));
        } else {
          this.benefits = [];
        }
        this.benefitsLoading = false;
      });
    },
    mapBenefitItem(t) {
      const e = {
        trial: "体验版",
        monthly: "月卡",
        quarterly: "季卡",
        half_yearly: "半年卡",
        yearly: "年卡",
        gift: "赠送",
        traffic: "流量包",
      };
      const a = {
        trial: "#f3f4f6",
        monthly: "#dbeafe",
        quarterly: "#e0e7ff",
        half_yearly: "#f3e8ff",
        yearly: "#ffedd5",
        gift: "#fef9c3",
        traffic: "#dcfce7",
      };
      const i = {
        trial: "#6b7280",
        monthly: "#1d4ed8",
        quarterly: "#4338ca",
        half_yearly: "#7c3aed",
        yearly: "#c2410c",
        gift: "#a16207",
        traffic: "#15803d",
      };
      const n = Date.now();
      const o = t.endTime ? new Date(t.endTime).getTime() : 0;
      const r = o ? Math.ceil((o - n) / 86400000) : 0;
      let s = "warning";
      if (r > 7) {
        s = "ok";
      }
      if (r <= 0) {
        s = "expired";
      }
      const c = t.packageType === "traffic" || t.packageType === "gift";
      const d = [];
      if (t.moduleName) {
        d.push({
          label: t.moduleName,
          bg: "#e0e7ff",
          color: "#4338ca",
        });
      }
      if (t.platformName) {
        d.push({
          label: t.platformName,
          bg: "#dcfce7",
          color: "#15803d",
        });
      }
      if (t.packageType === "traffic") {
        d.push({
          label: "流量包",
          bg: "#ccfbf1",
          color: "#0f766e",
        });
      }
      return {
        id: "#" + t.id,
        category: t.domainName || "",
        name: t.fullName || t.moduleName || "—",
        tags: d,
        type: e[t.packageType] || t.packageType,
        typeBg: a[t.packageType] || "#f3f4f6",
        typeColor: i[t.packageType] || "#6b7280",
        statusActive: true,
        statusLabel: "有效",
        remainValue: String(
          c ? (t.remainingTimes ?? 0) : (t.durationDays ?? "—"),
        ),
        remainUnit: c ? "次" : "天",
        remainTotal: c ? "共" + (t.totalTimes || 0) + "次" : "",
        periodStart: t.startTime
          ? new Date(t.startTime).toLocaleDateString("zh-CN")
          : "—",
        periodEnd: t.endTime
          ? new Date(t.endTime).toLocaleDateString("zh-CN")
          : "—",
        daysLeft: Math.max(r, 0),
        daysLeftType: s,
        url: t.url || "",
      };
    },
    getDefaultMemberships() {
      const t = this.officialWebsite
        ? this.officialWebsite + "/vip/general"
        : "";
      return [
        {
          key: "h5Vip",
          name: "网页查号会员",
          icon: "🌐",
          type: "未开通",
          startDate: "—",
          endDate: "—",
          daysLeft: 0,
          status: "none",
          statusLabel: "未开通",
          gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          url: t,
        },
        {
          key: "spkpVip",
          name: "打标黑科技会员",
          icon: "🏷️",
          type: "未开通",
          startDate: "—",
          endDate: "—",
          daysLeft: 0,
          status: "none",
          statusLabel: "未开通",
          gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          url: t,
        },
        {
          key: "cjVip",
          name: "插件会员",
          icon: "🔌",
          type: "未开通",
          startDate: "—",
          endDate: "—",
          daysLeft: 0,
          status: "none",
          statusLabel: "未开通",
          gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
          url: t,
        },
      ];
    },
    loadMemberships() {
      this.membershipLoading = true;
      const t = {
        cjVip: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        h5Vip: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        spkpVip: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      };
      const e = {
        active: "正常",
        expiring: "即将到期",
        expired: "已到期",
        none: "未开通",
      };
      (0, o.apiGet)("/plugin/api/vipCenter/getMembershipInfo", {}, (a) => {
        if (
          a.code === 0 &&
          a.data &&
          a.data.memberships &&
          a.data.memberships.length > 0
        ) {
          this.memberships = a.data.memberships.map((a) => ({
            ...a,
            gradient: t[a.key] || t.cjVip,
            statusLabel: e[a.status] || "未知",
            url: this.officialWebsite
              ? this.officialWebsite + "/vip/general"
              : "",
          }));
        } else {
          this.memberships = this.getDefaultMemberships();
        }
        this.membershipLoading = false;
      });
    },
    loadInviteInfo() {
      (0, o.apiGet)("/plugin/api/vipCenter/getInviteInfo", {}, (t) => {
        if (t.code === 0 && t.data) {
          const e = t.data.inviteCode || "";
          if (e && this.officialWebsite) {
            this.inviteUrl = this.officialWebsite + "/?inviteCode=" + e;
          }
        }
      });
    },
    loadUpdateNotices() {
      (0, o.apiGet)("/plugin/api/index/getUpdateNotices", {}, (t) => {
        if (t.code === 0 && t.data && t.data.notices) {
          this.noticesList = t.data.notices.map((t) => ({
            ...t,
            items: (t.items || []).map((t) => ({
              type: t.type,
              content: Array.isArray(t.content) ? t.content : [t.content],
            })),
          }));
          this.displayedNotices = this.noticesList.slice(0, 3);
          this.hasMoreNotices = this.noticesList.length > 3;
          this.expandedUpdates = [0];
        }
      });
    },
    loadMoreNotices() {
      const t = this.displayedNotices.length + 5;
      this.displayedNotices = this.noticesList.slice(0, t);
      this.hasMoreNotices = t < this.noticesList.length;
    },
    toggleUpdate(t) {
      if (this.expandedUpdates.includes(t)) {
        this.expandedUpdates = this.expandedUpdates.filter((e) => e !== t);
      } else {
        this.expandedUpdates = [...this.expandedUpdates, t];
      }
    },
    loadPluginFeatures() {
      (0, o.apiGet)("/plugin/api/index/getPluginFeatures", {}, (t) => {
        if (t.code === 0 && t.data && t.data.platforms) {
          this.navGroups = t.data.platforms.map((t) => ({
            platform: t.name,
            icon: t.icon || "el-icon-goods",
            color: t.color || "#2563eb",
            bgColor: t.bgColor || "#eff6ff",
            items: (t.tools || []).map((t) => ({
              name: t.name,
              desc: t.description || "",
              tag: this.getNavTag(t.status),
              tagColor: this.getNavTagColor(t.status),
              url: t.url || "",
              status: t.status,
            })),
          }));
        } else {
          this.navGroups = this.getDefaultNavGroups();
        }
      });
    },
    getDefaultNavGroups() {
      return [
        {
          platform: "淘宝",
          icon: "el-icon-shopping-bag-1",
          color: "#ff5c00",
          bgColor: "#fff4ee",
          items: [
            {
              name: "超级推荐",
              desc: "商品智能推广工具，精准投放广告，提升商品曝光率和转化率。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "生意参谋",
              desc: "数据分析平台，提供店铺运营数据、市场行情分析、竞品监控等功能。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "订单批量插旗",
              desc: "店铺管理工具，支持批量订单标记、分类管理、快速筛选。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "店透视",
              desc: "竞品数据分析工具，实时监控竞争对手商品数据、销量趋势。",
              tag: "VIP",
              tagColor: "purple",
              url: "",
            },
          ],
        },
        {
          platform: "京东",
          icon: "el-icon-shopping-cart-2",
          color: "#e1251b",
          bgColor: "#fff0f0",
          items: [
            {
              name: "商品管理",
              desc: "批量上下架管理工具，支持商品信息编辑、库存同步、价格调整等功能。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "价格监控",
              desc: "实时竞品比价系统，自动监控同类商品价格变动，支持价格预警。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "选品助手",
              desc: "爆款选品推荐工具，基于大数据分析市场趋势，推荐高潜力商品。",
              tag: "新功能",
              tagColor: "blue",
              url: "",
            },
          ],
        },
        {
          platform: "1688",
          icon: "el-icon-office-building",
          color: "#ff6900",
          bgColor: "#fff5ec",
          items: [
            {
              name: "搬家工具",
              desc: "商品批量迁移助手，支持跨平台商品数据迁移，自动处理图片、描述、SKU等。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "打标黑科技",
              desc: "商品标签优化工具，智能生成商品标签和关键词，提升搜索排名。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
          ],
        },
        {
          platform: "网页工具",
          icon: "el-icon-monitor",
          color: "#2563eb",
          bgColor: "#eff6ff",
          items: [
            {
              name: "网页查号",
              desc: "快速查询账号信息工具，支持多平台账号数据查询、信用评估。",
              tag: "正常",
              tagColor: "green",
              url: "",
            },
            {
              name: "卡屏工具",
              desc: "商品卡片展示优化工具，提供多种卡片模板和自定义样式。",
              tag: "VIP",
              tagColor: "purple",
              url: "",
            },
            {
              name: "数据看板",
              desc: "多平台数据汇总分析看板，统一管理各平台运营数据。",
              tag: "新功能",
              tagColor: "blue",
              url: "",
            },
          ],
        },
      ];
    },
    getNavTag(t) {
      const e = {
        active: "正常",
        inactive: "未开通",
        expired: "已到期",
      };
      return e[t] || "正常";
    },
    getNavTagColor(t) {
      const e = {
        active: "green",
        inactive: "blue",
        expired: "purple",
      };
      return e[t] || "green";
    },
    getTagStyle(t) {
      const e = {
        green: {
          background: "#f0fdf4",
          color: "#16a34a",
          border: "1px solid #bbf7d0",
        },
        purple: {
          background: "#faf5ff",
          color: "#7c3aed",
          border: "1px solid #e9d5ff",
        },
        blue: {
          background: "#eff6ff",
          color: "#2563eb",
          border: "1px solid #bfdbfe",
        },
      };
      return e[t] || e.green;
    },
    openToolUrl(t) {
      if (!t.url) {
        this.$message.info("该功能暂未配置链接");
        return;
      }
      const e = t.url.startsWith("http") ? t.url : this.officialWebsite + t.url;
      window.open(e, "_blank");
    },
    openUrl(t) {
      if (t) {
        window.open(t, "_blank");
      }
    },
    async loadAppConfig() {
      try {
        await _.Ay.load();
        this.appConfig = {
          titleName: _.Ay.titleName || "电商工具网",
          pluginName: _.Ay.pluginName || "工具插件",
          agentUrl: _.Ay.agentUrl || "",
          titleIcon: _.Ay.titleIcon || "",
          kfImg: _.Ay.kfImg || "",
          agentLogo: _.Ay.agentLogo || "",
        };
        const t = _.Ay.get("data", {});
        let e = this.appConfig.agentUrl;
        e ||= t.agentUrl || t.agent_url || t.website_url;
        if (e) {
          this.officialWebsite = e;
        }
      } catch (t) {}
      if (window.ExtensionVersion) {
        this.pluginVersion = window.ExtensionVersion;
      } else {
        this.loadExtensionVersion();
      }
    },
    loadExtensionVersion() {
      (0, C.zJ)({
        type: "get_manifest_version",
        data: {},
        fun: (t) => {
          if (t && t.result && t.result.data) {
            this.pluginVersion = t.result.data;
          }
        },
      });
    },
    refreshData() {
      this.onOpen();
      this.$message.success("数据已刷新");
    },
    show() {
      this.internalVisible = true;
      this.$emit("open-user-center");
      this.$emit("update:visible", true);
    },
    openUserCenter() {
      this.show();
    },
    closeUserCenter() {
      this.internalVisible = false;
      this.$emit("close");
      this.$emit("update:visible", false);
    },
  },
};
var T = S;
require("./1980.js");
var I = (0, m.A)(T, w, k, false, null, "587833bc", null);
var z = I.exports;
function A(t, e) {
  if (t && typeof t === "string") {
    (0, o.apiPost)(
      "/plugin/api/feature/track",
      {
        featureCode: t,
      },
      (t) => {
        if (t && t.state) {
          if (e) {
            e(true);
          }
        } else if (e) {
          e(false);
        }
      },
      (t) => {
        if (e) {
          e(false);
        }
      },
    );
  } else if (e) {
    e(false);
  }
}
function P() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "vip-purchase-modal",
      on: {
        click: function (t) {
          t.stopPropagation();
        },
      },
    },
    [
      e(
        "div",
        {
          staticClass: "header-bar",
        },
        [
          e(
            "span",
            {
              staticClass: "service-title",
            },
            [t._v(t._s(t.webTile) + " | 订单排查服务")],
          ),
          e("el-button", {
            staticClass: "close-btn",
            attrs: {
              type: "text",
              icon: "el-icon-close",
            },
            on: {
              click: function (e) {
                return t.$emit("close");
              },
            },
          }),
        ],
        1,
      ),
      t.shopInfo
        ? e(
            "div",
            {
              staticClass: "shop-info",
            },
            [
              e(
                "span",
                {
                  staticClass: "shop-label",
                },
                [t._v("充值店铺：")],
              ),
              e(
                "span",
                {
                  staticClass: "shop-name",
                },
                [t._v(t._s(t.shopInfo.shopName || "当前店铺"))],
              ),
            ],
          )
        : t._e(),
      t.paymentInfo
        ? t._e()
        : e(
            "div",
            {
              staticClass: "package-section",
            },
            [
              e(
                "h3",
                {
                  staticClass: "section-title",
                },
                [t._v("选择套餐")],
              ),
              e(
                "div",
                {
                  directives: [
                    {
                      name: "loading",
                      rawName: "v-loading",
                      value: t.loading.packages,
                      expression: "loading.packages",
                    },
                  ],
                  staticClass: "package-options",
                },
                t._l(t.packages, function (a, i) {
                  return e(
                    "div",
                    {
                      key: a.id,
                      class: [
                        "package-item",
                        {
                          selected:
                            t.selectedPackage && t.selectedPackage.id === a.id,
                          recommended: i === 0,
                        },
                      ],
                      on: {
                        click: function (e) {
                          e.stopPropagation();
                          return t.selectPackage(a);
                        },
                      },
                    },
                    [
                      i === 0
                        ? e(
                            "div",
                            {
                              staticClass: "recommend-badge",
                            },
                            [t._v("推荐")],
                          )
                        : t._e(),
                      e(
                        "div",
                        {
                          staticClass: "package-price",
                        },
                        [
                          e(
                            "span",
                            {
                              staticClass: "price-num",
                            },
                            [t._v(t._s(a.vipUnitSale || a.vip_unit_sale))],
                          ),
                          e(
                            "span",
                            {
                              staticClass: "price-unit",
                            },
                            [t._v("元")],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "package-desc",
                        },
                        [
                          t._v(
                            t._s(
                              Math.round(
                                ((a.vipUnitSale || a.vip_unit_sale) /
                                  (a.vipDay || a.vip_day)) *
                                  30,
                              ),
                            ) + "元/月",
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "package-duration",
                        },
                        [
                          t._v(
                            t._s(Math.round((a.vipDay || a.vip_day) / 30)) +
                              "个月",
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
      t.paymentInfo
        ? t._e()
        : e(
            "div",
            {
              staticClass: "payment-section",
            },
            [
              e(
                "h3",
                {
                  staticClass: "section-title",
                },
                [t._v("支付方式")],
              ),
              t._m(0),
            ],
          ),
      t.paymentInfo
        ? t._e()
        : e(
            "div",
            {
              staticClass: "purchase-summary",
            },
            [
              e(
                "div",
                {
                  staticClass: "summary-row",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "label",
                    },
                    [t._v("充值店铺：")],
                  ),
                  e(
                    "span",
                    {
                      staticClass: "value highlight",
                    },
                    [t._v("【插件排查】")],
                  ),
                  e(
                    "span",
                    {
                      staticClass: "value",
                    },
                    [t._v(t._s(t.shopInfo?.shopName || "商誉旗舰网店"))],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "summary-row",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "label",
                    },
                    [t._v("购买到账：")],
                  ),
                  t.selectedPackage
                    ? e(
                        "span",
                        {
                          staticClass: "value",
                        },
                        [
                          t._v(
                            t._s(
                              Math.round(
                                (t.selectedPackage.vipDay ||
                                  t.selectedPackage.vip_day) / 30,
                              ),
                            ) + "个月",
                          ),
                        ],
                      )
                    : t._e(),
                  t.selectedPackage
                    ? e(
                        "span",
                        {
                          staticClass: "value",
                        },
                        [
                          t._v(
                            "【" +
                              t._s(
                                Math.round(
                                  ((t.selectedPackage.vipUnitSale ||
                                    t.selectedPackage.vip_unit_sale) /
                                    (t.selectedPackage.vipDay ||
                                      t.selectedPackage.vip_day)) *
                                    30,
                                ),
                              ) +
                              "元/月】",
                          ),
                        ],
                      )
                    : t._e(),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "summary-row",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "label",
                    },
                    [t._v("应付金额：")],
                  ),
                  t.selectedPackage
                    ? e(
                        "span",
                        {
                          staticClass: "value price",
                        },
                        [
                          t._v(
                            t._s(
                              t.selectedPackage.vipUnitSale ||
                                t.selectedPackage.vip_unit_sale,
                            ) + "元",
                          ),
                        ],
                      )
                    : t._e(),
                ],
              ),
            ],
          ),
      t.paymentInfo
        ? e(
            "div",
            {
              staticClass: "payment-qr-section",
            },
            [
              e(
                "div",
                {
                  staticClass: "payment-header",
                },
                [
                  e(
                    "el-button",
                    {
                      staticClass: "back-btn",
                      attrs: {
                        type: "text",
                        icon: "el-icon-arrow-left",
                      },
                      on: {
                        click: function (e) {
                          e.stopPropagation();
                          return t.cancelPayment.apply(null, arguments);
                        },
                      },
                    },
                    [t._v(" 返回套餐选择 ")],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "payment-title",
                    },
                    [t._v("扫码支付")],
                  ),
                  e("div", {
                    staticClass: "header-spacer",
                  }),
                ],
                1,
              ),
              e(
                "div",
                {
                  staticClass: "amount-card",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "amount-icon",
                    },
                    [t._v("💰")],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "amount-info",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "amount-label",
                        },
                        [t._v("支付金额")],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "amount-value",
                        },
                        [
                          t._v(
                            "¥" +
                              t._s(
                                t.selectedPackage?.vipUnitSale ||
                                  t.selectedPackage?.vip_unit_sale ||
                                  t.paymentInfo.amount ||
                                  0,
                              ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "qr-main-container",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "qr-display",
                    },
                    [
                      t.qrCodeUrl
                        ? e(
                            "div",
                            {
                              staticClass: "qr-wrapper",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticClass: "qr-frame",
                                },
                                [
                                  e("img", {
                                    staticClass: "qr-image",
                                    attrs: {
                                      src: t.qrCodeUrl,
                                      alt: "支付宝支付二维码",
                                    },
                                  }),
                                ],
                              ),
                            ],
                          )
                        : e(
                            "div",
                            {
                              staticClass: "qr-loading",
                            },
                            [
                              t._m(1),
                              e(
                                "span",
                                {
                                  staticClass: "loading-text",
                                },
                                [t._v("正在生成二维码...")],
                              ),
                            ],
                          ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "qr-info-section",
                    },
                    [
                      t._m(2),
                      e(
                        "div",
                        {
                          staticClass: "payment-status-card",
                        },
                        [
                          t.paymentStatus === "waiting"
                            ? e(
                                "div",
                                {
                                  staticClass: "status-waiting",
                                },
                                [
                                  t._m(3),
                                  e(
                                    "span",
                                    {
                                      staticClass: "status-text",
                                    },
                                    [t._v("等待支付中...")],
                                  ),
                                ],
                              )
                            : t.paymentStatus === "success"
                              ? e(
                                  "div",
                                  {
                                    staticClass: "status-success",
                                  },
                                  [
                                    t._m(4),
                                    e(
                                      "span",
                                      {
                                        staticClass: "status-text",
                                      },
                                      [t._v("支付成功！")],
                                    ),
                                  ],
                                )
                              : t.paymentStatus === "timeout"
                                ? e(
                                    "div",
                                    {
                                      staticClass: "status-timeout",
                                    },
                                    [
                                      t._m(5),
                                      e(
                                        "span",
                                        {
                                          staticClass: "status-text",
                                        },
                                        [t._v("支付超时，请重新购买")],
                                      ),
                                    ],
                                  )
                                : t._e(),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "order-details-card",
                },
                [
                  t._m(6),
                  e(
                    "div",
                    {
                      staticClass: "order-details",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "detail-item",
                        },
                        [
                          e(
                            "span",
                            {
                              staticClass: "detail-label",
                            },
                            [t._v("充值店铺")],
                          ),
                          e(
                            "span",
                            {
                              staticClass: "detail-value",
                            },
                            [t._v(t._s(t.shopInfo?.shopName || "当前店铺"))],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "detail-item",
                        },
                        [
                          e(
                            "span",
                            {
                              staticClass: "detail-label",
                            },
                            [t._v("套餐名称")],
                          ),
                          e(
                            "span",
                            {
                              staticClass: "detail-value highlight",
                            },
                            [
                              t._v(
                                t._s(
                                  t.paymentInfo.package_name ||
                                    t.selectedPackage?.vipName ||
                                    t.selectedPackage?.vip_name,
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "detail-item",
                        },
                        [
                          e(
                            "span",
                            {
                              staticClass: "detail-label",
                            },
                            [t._v("购买天数")],
                          ),
                          e(
                            "span",
                            {
                              staticClass: "detail-value highlight",
                            },
                            [
                              t._v(
                                t._s(
                                  t.paymentInfo.purchase_days ||
                                    t.selectedPackage?.vipDay ||
                                    t.selectedPackage?.vip_day,
                                ) + "天",
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "detail-item order-no-item",
                        },
                        [
                          e(
                            "span",
                            {
                              staticClass: "detail-label",
                            },
                            [t._v("订单号")],
                          ),
                          e(
                            "span",
                            {
                              staticClass: "detail-value order-no",
                            },
                            [
                              t._v(
                                t._s(
                                  t.paymentInfo.order_no ||
                                    t.paymentInfo.orderNo,
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
              t.paymentStatus === "success"
                ? e(
                    "div",
                    {
                      staticClass: "payment-footer-actions",
                    },
                    [
                      e(
                        "el-button",
                        {
                          staticClass: "complete-btn",
                          attrs: {
                            type: "primary",
                          },
                          on: {
                            click: function (e) {
                              e.stopPropagation();
                              return t.closePayment.apply(null, arguments);
                            },
                          },
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-check",
                          }),
                          t._v(" 完成 "),
                        ],
                      ),
                    ],
                    1,
                  )
                : t._e(),
            ],
          )
        : e(
            "div",
            {
              staticClass: "footer-section",
            },
            [
              e(
                "div",
                {
                  staticClass: "agreement-text",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "agreement-link",
                      on: {
                        click: function (e) {
                          e.stopPropagation();
                          return t.showAgreement.apply(null, arguments);
                        },
                      },
                    },
                    [t._v("购买协议")],
                  ),
                  t._v(
                    "，我已知晓，购买产品为订单排查服务，只能在店铺后台排推打款，如需复制信息至官网或小程序手工查询请购买VIP会员，一经购买不退不换 ",
                  ),
                ],
              ),
              e(
                "el-button",
                {
                  staticClass: "purchase-button",
                  attrs: {
                    type: "primary",
                    loading: t.loading.purchase,
                    disabled: !t.selectedPackage,
                  },
                  on: {
                    click: function (e) {
                      e.stopPropagation();
                      return t.confirmPurchase.apply(null, arguments);
                    },
                  },
                },
                [t._v(" 立即支付 ")],
              ),
            ],
            1,
          ),
    ],
  );
}
var E = [
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "payment-options",
      },
      [
        e(
          "div",
          {
            staticClass: "payment-item selected",
          },
          [
            e(
              "div",
              {
                staticClass: "payment-icon alipay",
              },
              [
                e(
                  "span",
                  {
                    staticClass: "alipay-text",
                  },
                  [t._v("支")],
                ),
              ],
            ),
            t._v(" 支付宝 "),
          ],
        ),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "loading-spinner",
      },
      [
        e("i", {
          staticClass: "el-icon-loading loading-icon",
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "payment-brand",
      },
      [
        e(
          "div",
          {
            staticClass: "brand-logo",
          },
          [
            e("img", {
              staticClass: "brand-icon",
              attrs: {
                src: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDBDNS4zNzMgMCAwIDUuMzczIDAgMTJzNS4zNzMgMTIgMTIgMTJzMTItNS4zNzMgMTItMTJTMTguNjI3IDAgMTIgMHptNS44NjggMTAuNzQ1Yy0uNTQ5IDIuNTEtMi44NTggNC4wNzUtNS4zOTcgNC4wNzVjLTEuMDc5IDAtMi4xMy0uMzItMy4wNzMtLjkxNGwtLjQ0NC0uMjc5LS4zNTYgMi4yNzFoLTIuMTMzbC44ODktNS42NDFoMS45OThsLS4yODkgMS44NGMuNTMxLS4xOTkgMS4wNzktLjMwMyAxLjY0Mi0uMzAzYzEuNDU2IDAgMi40OTYuNzM3IDIuNzIgMS44MjJjLjIgMS4wMjEtLjU2NyAyLjIzOC0yLjEzIDIuNDlsLS4wMjIuMDAyYy0uNzggMC0xLjUxOC0uMzU2LTEuNjk5LTEuMDY2LS4wNDQtLjE3OC0uMDA4LS4zNTYuMTAzLS41MDNsLjcyIDEuMjg0YzEuMDU3LS4xMTkgMS45NS0uOTAzIDEuOC0xLjk0MmMtLjE4OC0xLjMzNy0xLjQ0NS0xLjU3NC0yLjIzMy0xLjU3NGMtLjU3NCAwLTEuMTAyLjE5My0xLjU3LjU0N2wuMjk0LTEuODY1aDIuNzAybC0uNjc3IDQuMjk3aDEuOTcybC42NzctNC4yOTdoMi4xMzFsLS4xNzguNzM5SDEzLjRsLS4yNjcgMS42ODZIMTZsLS4yNzggMS4xNzZIMTEuNjJsLS4zNiAyLjI4N2gtMS45NzJsMS44NzktMTEuOTI2aDcuODU0bC0uMTUzLjc3M3oiIGZpbGw9IiMwMDlmZTgiLz4KPC9zdmc+",
                alt: "支付宝",
              },
            }),
          ],
        ),
        e(
          "div",
          {
            staticClass: "brand-text",
          },
          [t._v("支付宝扫码支付")],
        ),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "status-icon-wrapper",
      },
      [
        e("i", {
          staticClass: "el-icon-loading status-icon rotating",
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "status-icon-wrapper success",
      },
      [
        e("i", {
          staticClass: "el-icon-success status-icon",
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "status-icon-wrapper timeout",
      },
      [
        e("i", {
          staticClass: "el-icon-warning status-icon",
        }),
      ],
    );
  },
  function () {
    var t = this;
    var e = t._self._c;
    return e(
      "div",
      {
        staticClass: "card-header",
      },
      [
        e(
          "div",
          {
            staticClass: "card-title",
          },
          [t._v("订单详情")],
        ),
      ],
    );
  },
];
var M = {
  name: "VipPurchasePanel",
  props: {
    shopInfo: {
      type: Object,
      required: true,
    },
    webTile: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      loading: {
        packages: false,
        purchase: false,
      },
      packages: [],
      selectedPackage: null,
      paymentInfo: null,
      paymentStatus: "waiting",
      paymentTimer: null,
      qrCodeUrl: null,
    };
  },
  watch: {
    paymentInfo(t, e) {},
  },
  computed: {
    canPurchase() {
      return this.selectedPackage && !this.loading.purchase;
    },
  },
  async mounted() {
    await this.loadPackages();
  },
  beforeDestroy() {
    if (this.paymentTimer) {
      clearInterval(this.paymentTimer);
    }
  },
  methods: {
    async loadPackages() {
      this.loading.packages = true;
      try {
        (0, o.apiGet)("/plugin/check/packageList", {}, (t) => {
          if (t.code === 0) {
            this.packages = t.data;
            this.selectPackage(this.packages[0]);
          } else {
            this.$message.error(t.msg || "加载套餐失败");
          }
        });
      } catch (t) {
        this.$message.error("套餐加载失败");
      } finally {
        this.loading.packages = false;
      }
    },
    selectPackage(t) {
      this.selectedPackage = t;
    },
    showAgreement() {
      this.$alert(
        "购买产品为订单排查服务，只能在店铺后台排推打款，如需复制信息至官网或小程序手工查询请购买VIP会员，一经购买不退不换",
        "购买协议",
        {
          type: "info",
        },
      );
    },
    async confirmPurchase() {
      if (this.canPurchase) {
        this.loading.purchase = true;
        try {
          (0, o.apiPost)(
            "/plugin/check/vipBuy",
            {
              shop_id: this.shopInfo.shopId,
              package_id: this.selectedPackage.id,
            },
            (t) => {
              if (t.code === 0) {
                this.paymentInfo = t.data;
                this.paymentStatus = "waiting";
                this.generateQRCode(t.data.qrCode || t.data.qr_code);
                this.startPaymentStatusCheck();
              } else {
                this.$message.error(t.msg || "购买失败");
              }
            },
          );
        } catch (t) {
          this.$message.error("购买过程中发生异常");
        } finally {
          this.loading.purchase = false;
        }
      }
    },
    startPaymentStatusCheck() {
      if (!this.paymentInfo) {
        return;
      }
      let t = 0;
      const e = 60;
      this.paymentTimer = setInterval(() => {
        t++;
        if (t >= e) {
          this.paymentStatus = "timeout";
          clearInterval(this.paymentTimer);
          return;
        }
        (0, o.apiGet)(
          "/plugin/check/paymentStatus",
          {
            order_no: this.paymentInfo.orderNo || this.paymentInfo.order_no,
          },
          (t) => {
            if (t.code === 0 && t.data) {
              if (t.data.status === "paid") {
                this.paymentStatus = "success";
                clearInterval(this.paymentTimer);
                setTimeout(() => {
                  this.closePayment();
                  this.$emit("purchase-success", t.data);
                }, 2000);
              } else if (t.data.status === "failed") {
                this.paymentStatus = "timeout";
                clearInterval(this.paymentTimer);
              }
            }
          },
        );
      }, 5000);
    },
    cancelPayment() {
      if (this.paymentTimer) {
        clearInterval(this.paymentTimer);
      }
      this.closePayment();
    },
    generateQRCode(t) {
      if (!t) {
        return;
      }
      const e = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(t)}`;
      const a = new Image();
      a.onload = () => {
        this.qrCodeUrl = e;
      };
      a.onerror = () => {
        this.$message.error("二维码生成失败，请重试");
      };
      a.src = e;
    },
    copyPaymentLink() {
      const t = this.paymentInfo?.qrCode || this.paymentInfo?.qr_code;
      if (t) {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard
            .writeText(t)
            .then(() => {
              this.$message.success("支付链接已复制到剪贴板");
            })
            .catch(() => {
              this.fallbackCopyTextToClipboard(t);
            });
        } else {
          this.fallbackCopyTextToClipboard(t);
        }
      } else {
        this.$message.error("支付链接不存在");
      }
    },
    fallbackCopyTextToClipboard(t) {
      const e = document.createElement("textarea");
      e.value = t;
      e.style.position = "fixed";
      e.style.left = "-999999px";
      e.style.top = "-999999px";
      document.body.appendChild(e);
      e.focus();
      e.select();
      try {
        document.execCommand("copy");
        this.$message.success("支付链接已复制到剪贴板");
      } catch (a) {
        this.$message.error("复制失败，请手动复制");
      }
      document.body.removeChild(e);
    },
    closePayment() {
      this.paymentInfo = null;
      this.paymentStatus = "waiting";
      this.qrCodeUrl = null;
      if (this.paymentTimer) {
        clearInterval(this.paymentTimer);
        this.paymentTimer = null;
      }
    },
  },
};
var j = M;
require("./8013.js");
var O = (0, m.A)(j, P, E, false, null, "2d5daf8c", null);
var L = O.exports;
function D() {
  var t = this;
  var e = t._self._c;
  return e(
    "el-dialog",
    {
      staticClass: "detection-records-dialog",
      attrs: {
        title: t.dialogTitle,
        visible: t.dialogVisible,
        width: "1200px",
        modal: true,
        "modal-append-to-body": true,
        "append-to-body": "",
        "close-on-click-modal": false,
        "close-on-press-escape": true,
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
          staticClass: "filter-section",
        },
        [
          e(
            "div",
            {
              staticClass: "filter-row",
            },
            [
              e(
                "div",
                {
                  staticClass: "filter-item",
                },
                [
                  e("label", [t._v("时间范围：")]),
                  e(
                    "el-button-group",
                    {
                      attrs: {
                        size: "small",
                      },
                    },
                    [
                      e(
                        "el-button",
                        {
                          attrs: {
                            type:
                              t.currentTimeRange === "today" ? "primary" : "",
                          },
                          on: {
                            click: function (e) {
                              return t.handleTimeRangeChange("today");
                            },
                          },
                        },
                        [t._v("今天")],
                      ),
                      e(
                        "el-button",
                        {
                          attrs: {
                            type:
                              t.currentTimeRange === "week" ? "primary" : "",
                          },
                          on: {
                            click: function (e) {
                              return t.handleTimeRangeChange("week");
                            },
                          },
                        },
                        [t._v("本周")],
                      ),
                      e(
                        "el-button",
                        {
                          attrs: {
                            type:
                              t.currentTimeRange === "month" ? "primary" : "",
                          },
                          on: {
                            click: function (e) {
                              return t.handleTimeRangeChange("month");
                            },
                          },
                        },
                        [t._v("30天")],
                      ),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              e(
                "div",
                {
                  staticClass: "filter-item",
                },
                [
                  e("label", [t._v("风险等级：")]),
                  e(
                    "el-select",
                    {
                      attrs: {
                        size: "small",
                        clearable: "",
                        placeholder: "全部",
                      },
                      on: {
                        change: t.handleRiskLevelChange,
                      },
                      model: {
                        value: t.riskLevelFilter,
                        callback: function (e) {
                          t.riskLevelFilter = e;
                        },
                        expression: "riskLevelFilter",
                      },
                    },
                    [
                      e("el-option", {
                        attrs: {
                          label: "全部",
                          value: "",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "正常",
                          value: "0",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "低风险",
                          value: "1",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "中风险",
                          value: "2",
                        },
                      }),
                      e("el-option", {
                        attrs: {
                          label: "高风险",
                          value: "3",
                        },
                      }),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              e(
                "div",
                {
                  staticClass: "filter-item",
                },
                [
                  e("label", [t._v("买家昵称：")]),
                  e("el-input", {
                    staticStyle: {
                      width: "180px",
                    },
                    attrs: {
                      size: "small",
                      placeholder: "输入买家昵称搜索",
                      clearable: "",
                    },
                    on: {
                      input: t.handleSearch,
                    },
                    model: {
                      value: t.searchKeyword,
                      callback: function (e) {
                        t.searchKeyword = e;
                      },
                      expression: "searchKeyword",
                    },
                  }),
                ],
                1,
              ),
              e(
                "div",
                {
                  staticClass: "filter-actions",
                },
                [
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "small",
                        icon: "el-icon-refresh",
                        loading: t.loading,
                      },
                      on: {
                        click: t.refreshData,
                      },
                    },
                    [t._v("刷新")],
                  ),
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "small",
                        icon: "el-icon-download",
                        type: "success",
                        disabled: !t.recordList.length,
                      },
                      on: {
                        click: t.exportData,
                      },
                    },
                    [t._v("导出")],
                  ),
                ],
                1,
              ),
            ],
          ),
        ],
      ),
      e(
        "div",
        {
          staticClass: "stats-summary",
        },
        [
          e("span", [
            t._v("查询结果：共 " + t._s(t.pagination.total) + " 条记录"),
          ]),
          t.filteredStats.riskCount > 0
            ? e(
                "span",
                {
                  staticClass: "risk-info",
                },
                [
                  t._v(
                    " 风险订单 " +
                      t._s(t.filteredStats.riskCount) +
                      " 个，风险率 " +
                      t._s(t.filteredStats.riskRate) +
                      "% ",
                  ),
                ],
              )
            : t._e(),
        ],
      ),
      e(
        "el-table",
        {
          directives: [
            {
              name: "loading",
              rawName: "v-loading",
              value: t.loading,
              expression: "loading",
            },
          ],
          attrs: {
            data: t.recordList,
            height: "450",
            stripe: "",
            border: "",
            size: "small",
          },
        },
        [
          e("el-table-column", {
            attrs: {
              prop: "buyer_nick",
              label: "买家昵称",
              width: "130",
              "show-overflow-tooltip": "",
            },
          }),
          e("el-table-column", {
            attrs: {
              prop: "order_no",
              label: "订单号",
              width: "160",
              "show-overflow-tooltip": "",
            },
          }),
          e("el-table-column", {
            attrs: {
              label: "风险等级",
              width: "100",
              align: "center",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (a) {
                  return [
                    e(
                      "el-tag",
                      {
                        attrs: {
                          type: t.getRiskLevelTagType(a.row.risk_level),
                          size: "mini",
                        },
                      },
                      [
                        t._v(
                          " " +
                            t._s(t.getRiskLevelText(a.row.risk_level)) +
                            " ",
                        ),
                      ],
                    ),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              label: "风险标签",
              width: "200",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (a) {
                  return [
                    t.getRiskTagsArray(a.row.risk_tags) &&
                    t.getRiskTagsArray(a.row.risk_tags).length > 0
                      ? e(
                          "div",
                          t._l(
                            t.getRiskTagsArray(a.row.risk_tags),
                            function (a) {
                              return e(
                                "el-tag",
                                {
                                  key: a.id || a,
                                  staticStyle: {
                                    "margin-right": "4px",
                                    "margin-bottom": "2px",
                                  },
                                  attrs: {
                                    size: "mini",
                                    type: "warning",
                                  },
                                },
                                [t._v(" " + t._s(t.getRiskTagName(a)) + " ")],
                              );
                            },
                          ),
                          1,
                        )
                      : e(
                          "span",
                          {
                            staticClass: "no-risk",
                          },
                          [t._v("-")],
                        ),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              prop: "risk_detail",
              label: "风险详情",
              "min-width": "180",
              "show-overflow-tooltip": "",
            },
          }),
          e("el-table-column", {
            attrs: {
              label: "检测时间",
              width: "160",
              align: "center",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (e) {
                  return [
                    t._v(" " + t._s(t.formatDateTime(e.row.check_time)) + " "),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              label: "操作",
              width: "80",
              align: "center",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (a) {
                  return [
                    e(
                      "el-button",
                      {
                        attrs: {
                          type: "text",
                          size: "mini",
                        },
                        on: {
                          click: function (e) {
                            return t.showDetailDialog(a.row);
                          },
                        },
                      },
                      [t._v(" 详情 ")],
                    ),
                  ];
                },
              },
            ]),
          }),
        ],
        1,
      ),
      e(
        "div",
        {
          staticClass: "pagination-section",
        },
        [
          e("el-pagination", {
            attrs: {
              "current-page": t.pagination.current,
              "page-sizes": [10, 20, 50, 100],
              "page-size": t.pagination.size,
              layout: "total, sizes, prev, pager, next, jumper",
              total: t.pagination.total,
            },
            on: {
              "size-change": t.handleSizeChange,
              "current-change": t.handleCurrentChange,
            },
          }),
        ],
        1,
      ),
      e(
        "el-dialog",
        {
          attrs: {
            title: "检测详情",
            visible: t.detailDialogVisible,
            width: "700px",
            modal: true,
            "modal-append-to-body": true,
            "append-to-body": "",
            "close-on-click-modal": false,
          },
          on: {
            "update:visible": function (e) {
              t.detailDialogVisible = e;
            },
          },
        },
        [
          t.selectedRecord
            ? e(
                "div",
                {
                  staticClass: "detail-content",
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "detail-row",
                    },
                    [
                      e("label", [t._v("订单号：")]),
                      e("span", [t._v(t._s(t.selectedRecord.order_no || "-"))]),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "detail-row",
                    },
                    [
                      e("label", [t._v("买家昵称：")]),
                      e("span", [
                        t._v(t._s(t.selectedRecord.buyer_nick || "-")),
                      ]),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "detail-row",
                    },
                    [
                      e("label", [t._v("风险等级：")]),
                      e(
                        "el-tag",
                        {
                          attrs: {
                            type: t.getRiskLevelTagType(
                              t.selectedRecord.risk_level,
                            ),
                          },
                        },
                        [
                          t._v(
                            " " +
                              t._s(
                                t.getRiskLevelText(t.selectedRecord.risk_level),
                              ) +
                              " ",
                          ),
                        ],
                      ),
                    ],
                    1,
                  ),
                  t.getRiskTagsArray(t.selectedRecord.risk_tags) &&
                  t.getRiskTagsArray(t.selectedRecord.risk_tags).length > 0
                    ? e(
                        "div",
                        {
                          staticClass: "detail-row",
                        },
                        [
                          e("label", [t._v("风险标签：")]),
                          e(
                            "div",
                            t._l(
                              t.getRiskTagsArray(t.selectedRecord.risk_tags),
                              function (a) {
                                return e(
                                  "el-tag",
                                  {
                                    key: a.id || a,
                                    staticStyle: {
                                      "margin-right": "8px",
                                      "margin-bottom": "4px",
                                    },
                                    attrs: {
                                      size: "small",
                                      type: "warning",
                                    },
                                  },
                                  [t._v(" " + t._s(t.getRiskTagName(a)) + " ")],
                                );
                              },
                            ),
                            1,
                          ),
                        ],
                      )
                    : t._e(),
                  e(
                    "div",
                    {
                      staticClass: "detail-row",
                    },
                    [
                      e("label", [t._v("风险详情：")]),
                      e(
                        "p",
                        {
                          staticClass: "risk-detail-text",
                        },
                        [t._v(t._s(t.selectedRecord.risk_detail || "无异常"))],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "detail-row",
                    },
                    [
                      e("label", [t._v("检测时间：")]),
                      e("span", [
                        t._v(
                          t._s(t.formatDateTime(t.selectedRecord.check_time)),
                        ),
                      ]),
                    ],
                  ),
                ],
              )
            : t._e(),
        ],
      ),
    ],
    1,
  );
}
var R = [];
var q = {
  name: "DetectionRecordsDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    recordType: {
      type: String,
      default: "all",
    },
    timeRange: {
      type: String,
      default: "today",
    },
    shopId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      dialogVisible: false,
      detailDialogVisible: false,
      selectedRecord: null,
      riskLevelFilter: "",
      searchKeyword: "",
      currentTimeRange: "today",
      recordList: [],
      loading: false,
      pagination: {
        current: 1,
        size: 20,
        total: 0,
      },
      filteredStats: {
        riskCount: 0,
        riskRate: "0.0",
      },
    };
  },
  computed: {
    dialogTitle() {
      const t = {
        all: "全部检测记录",
        safe: "安全订单记录",
        risk: "风险订单记录",
      };
      return t[this.recordType] || "检测记录";
    },
  },
  watch: {
    visible(t) {
      this.dialogVisible = t;
      if (t) {
        this.initData();
      }
    },
    dialogVisible(t) {
      if (!t) {
        this.$emit("close");
      }
    },
    recordType() {
      if (this.dialogVisible) {
        this.loadRecords();
      }
    },
    timeRange(t) {
      this.currentTimeRange = t;
      if (this.dialogVisible) {
        this.pagination.current = 1;
        this.loadRecords();
      }
    },
  },
  methods: {
    initData() {
      this.pagination.current = 1;
      this.currentTimeRange = this.timeRange;
      this.riskLevelFilter = this.getInitialRiskFilter();
      this.loadRecords();
    },
    getInitialRiskFilter() {
      if (this.recordType !== "safe") {
        this.recordType;
      }
      return "";
    },
    handleTimeRangeChange(t) {
      this.currentTimeRange = t;
      this.$emit("update:timeRange", t);
      this.pagination.current = 1;
      this.loadRecords();
    },
    handleRiskLevelChange() {
      this.pagination.current = 1;
      this.loadRecords();
    },
    handleSearch() {
      clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => {
        this.pagination.current = 1;
        this.loadRecords();
      }, 500);
    },
    handleSizeChange(t) {
      this.pagination.size = t;
      this.pagination.current = 1;
      this.loadRecords();
    },
    handleCurrentChange(t) {
      this.pagination.current = t;
      this.loadRecords();
    },
    refreshData() {
      this.loadRecords();
    },
    loadRecords() {
      if (!this.shopId) {
        return;
      }
      this.loading = true;
      const t = {
        shop_id: this.shopId,
        time_range: this.currentTimeRange,
        page: this.pagination.current,
        size: this.pagination.size,
        keyword: this.searchKeyword,
      };
      if (this.recordType === "safe") {
        t.risk_level = "0";
      } else if (this.recordType === "risk") {
        if (this.riskLevelFilter && this.riskLevelFilter !== "") {
          t.risk_level = this.riskLevelFilter;
        } else {
          t.risk_level_range = "1,2,3";
        }
      } else if (this.riskLevelFilter && this.riskLevelFilter !== "") {
        t.risk_level = this.riskLevelFilter;
      }
      (0, o.apiGet)("/plugin/check/detectionRecords", t, (t) => {
        this.loading = false;
        if (t.code === 0) {
          this.recordList = t.data.records || [];
          this.pagination.total = t.data.total || 0;
          this.filteredStats = t.data.stats || {
            riskCount: 0,
            riskRate: "0.0",
          };
        } else {
          this.$message.error(t.msg || "加载记录失败");
          this.recordList = [];
          this.pagination.total = 0;
        }
      });
    },
    showDetailDialog(t) {
      this.selectedRecord = t;
      this.detailDialogVisible = true;
    },
    exportData() {
      if (!this.recordList.length) {
        this.$message.warning("没有数据可导出");
        return;
      }
      const t = [
        "买家昵称",
        "订单号",
        "风险等级",
        "风险标签",
        "风险详情",
        "检测时间",
      ];
      const e = this.recordList.map((t) => [
        t.buyer_nick || "",
        t.order_no || "",
        this.getRiskLevelText(t.risk_level),
        this.getRiskTagsArray(t.risk_tags)
          .map((t) => this.getRiskTagName(t))
          .join(","),
        t.risk_detail || "",
        this.formatDateTime(t.check_time),
      ]);
      this.downloadCSV(
        [t, ...e],
        `检测记录_${this.formatDate(new Date())}.csv`,
      );
    },
    downloadCSV(t, e) {
      const a = t
        .map((t) =>
          t.map((t) => `"${String(t).replace(/"/g, '""')}"`).join(","),
        )
        .join("\n");
      const i = "﻿";
      const n = new window.Blob([i + a], {
        type: "text/csv;charset=utf-8",
      });
      const o = document.createElement("a");
      const r = window.URL.createObjectURL(n);
      o.setAttribute("href", r);
      o.setAttribute("download", e);
      o.style.visibility = "hidden";
      document.body.appendChild(o);
      o.click();
      document.body.removeChild(o);
      window.URL.revokeObjectURL(r);
      this.$message.success("导出成功");
    },
    getRiskLevelText(t) {
      const e = {
        0: "正常",
        1: "低风险",
        2: "中风险",
        3: "高风险",
      };
      return e[t] || "未知";
    },
    getRiskLevelTagType(t) {
      const e = {
        0: "success",
        1: "warning",
        2: "warning",
        3: "danger",
      };
      return e[t] || "info";
    },
    formatDateTime(t) {
      if (!t) {
        return "-";
      }
      const e = new Date(t);
      return e.toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
    formatDate(t) {
      return t.toLocaleDateString("zh-CN").replace(/\//g, "-");
    },
    getRiskTagsArray(t) {
      if (!t) {
        return [];
      }
      if (Array.isArray(t)) {
        return t;
      }
      if (typeof t === "string") {
        try {
          const e = JSON.parse(t);
          if (Array.isArray(e)) {
            return e;
          } else {
            return [];
          }
        } catch (e) {
          return t
            .split(",")
            .filter(Boolean)
            .map((t) => t.trim());
        }
      }
      return [];
    },
    getRiskTagName(t) {
      if (!t) {
        return "";
      }
      if (typeof t === "object" && t !== null) {
        return t.name || this.getRiskTagNameById(t.id) || `标签${t.id}`;
      }
      if (typeof t === "string") {
        const e = parseInt(t);
        if (isNaN(e)) {
          return t;
        } else {
          return this.getRiskTagNameById(e) || t;
        }
      }
      if (typeof t === "number") {
        return this.getRiskTagNameById(t) || `标签${t}`;
      } else {
        return String(t);
      }
    },
    getRiskTagNameById(t) {
      const e = {
        1: "跑路",
        2: "威胁",
        3: "骗钱",
        4: "打假",
        5: "差评",
        6: "淘客拍单",
        7: "降权",
      };
      return e[t] || null;
    },
  },
};
var N = q;
require("./3432.js");
var U = (0, m.A)(N, D, R, false, null, "2e69aae2", null);
var F = U.exports;
function B() {
  var t = this;
  var e = t._self._c;
  return e(
    "div",
    {
      staticClass: "plugin-wrapper",
    },
    [
      t.visible
        ? e("div", {
            staticClass: "custom-modal-backdrop",
            on: {
              click: t.handleClose,
            },
          })
        : t._e(),
      e(
        "el-dialog",
        {
          staticClass: "report-dialog",
          attrs: {
            title: "🚨 举报买家账号",
            visible: t.visible,
            width: "800px",
            "close-on-click-modal": false,
            "close-on-press-escape": false,
            "modal-append-to-body": true,
            "append-to-body": true,
            "lock-scroll": false,
            "custom-class": "zgcc-report-dialog-wrapper",
            center: true,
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
              staticClass: "report-dialog-content",
            },
            [
              e(
                "div",
                {
                  staticClass: "report-tip",
                },
                [
                  e("i", {
                    staticClass: "el-icon-warning-outline",
                  }),
                  e("span", [
                    t._v("请详细填写举报信息，我们会在24小时内处理并反馈结果"),
                  ]),
                ],
              ),
              e(
                "el-form",
                {
                  ref: "reportForm",
                  staticClass: "report-form",
                  attrs: {
                    model: t.reportForm,
                    rules: t.formRules,
                    "label-width": "75px",
                    size: "small",
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "form-section",
                    },
                    [
                      e(
                        "h4",
                        {
                          staticClass: "section-title",
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-user",
                          }),
                          t._v(" 买家信息 "),
                        ],
                      ),
                      e(
                        "el-row",
                        {
                          attrs: {
                            gutter: 12,
                          },
                        },
                        [
                          e(
                            "el-col",
                            {
                              attrs: {
                                span: 12,
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "订单号",
                                  },
                                },
                                [
                                  e("el-input", {
                                    attrs: {
                                      placeholder: "订单号",
                                      readonly: "",
                                      size: "small",
                                    },
                                    model: {
                                      value: t.reportForm.order_id,
                                      callback: function (e) {
                                        t.$set(t.reportForm, "order_id", e);
                                      },
                                      expression: "reportForm.order_id",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                          e(
                            "el-col",
                            {
                              attrs: {
                                span: 12,
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "旺旺号",
                                    prop: "tb_user_id",
                                  },
                                },
                                [
                                  e("el-input", {
                                    attrs: {
                                      placeholder: "请输入买家旺旺号",
                                      size: "small",
                                      clearable: "",
                                    },
                                    model: {
                                      value: t.reportForm.tb_user_id,
                                      callback: function (e) {
                                        t.$set(t.reportForm, "tb_user_id", e);
                                      },
                                      expression: "reportForm.tb_user_id",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                      e(
                        "el-row",
                        {
                          attrs: {
                            gutter: 12,
                          },
                        },
                        [
                          e(
                            "el-col",
                            {
                              attrs: {
                                span: 8,
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "QQ",
                                  },
                                },
                                [
                                  e("el-input", {
                                    attrs: {
                                      placeholder: "选填",
                                      size: "small",
                                      clearable: "",
                                    },
                                    model: {
                                      value: t.reportForm.qq,
                                      callback: function (e) {
                                        t.$set(t.reportForm, "qq", e);
                                      },
                                      expression: "reportForm.qq",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                          e(
                            "el-col",
                            {
                              attrs: {
                                span: 8,
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "微信",
                                  },
                                },
                                [
                                  e("el-input", {
                                    attrs: {
                                      placeholder: "选填",
                                      size: "small",
                                      clearable: "",
                                    },
                                    model: {
                                      value: t.reportForm.wechat,
                                      callback: function (e) {
                                        t.$set(t.reportForm, "wechat", e);
                                      },
                                      expression: "reportForm.wechat",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                          e(
                            "el-col",
                            {
                              attrs: {
                                span: 8,
                              },
                            },
                            [
                              e(
                                "el-form-item",
                                {
                                  attrs: {
                                    label: "手机号",
                                  },
                                },
                                [
                                  e("el-input", {
                                    attrs: {
                                      placeholder: "选填",
                                      size: "small",
                                      clearable: "",
                                      maxlength: "11",
                                    },
                                    model: {
                                      value: t.reportForm.phone,
                                      callback: function (e) {
                                        t.$set(t.reportForm, "phone", e);
                                      },
                                      expression: "reportForm.phone",
                                    },
                                  }),
                                ],
                                1,
                              ),
                            ],
                            1,
                          ),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "form-section",
                    },
                    [
                      e(
                        "h4",
                        {
                          staticClass: "section-title",
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-warning",
                          }),
                          t._v(" 举报详情 "),
                        ],
                      ),
                      e(
                        "el-form-item",
                        {
                          attrs: {
                            label: "举报类型",
                            prop: "type",
                          },
                        },
                        [
                          e(
                            "el-radio-group",
                            {
                              staticClass: "type-radio-group",
                              attrs: {
                                size: "small",
                              },
                              model: {
                                value: t.reportForm.type,
                                callback: function (e) {
                                  t.$set(t.reportForm, "type", e);
                                },
                                expression: "reportForm.type",
                              },
                            },
                            t._l(t.reportTypes, function (a, i) {
                              return e(
                                "el-radio",
                                {
                                  key: i,
                                  staticClass: "type-radio",
                                  attrs: {
                                    label: parseInt(i),
                                  },
                                },
                                [t._v(" " + t._s(a) + " ")],
                              );
                            }),
                            1,
                          ),
                        ],
                        1,
                      ),
                      e(
                        "el-form-item",
                        {
                          attrs: {
                            label: "详细描述",
                            prop: "describe",
                          },
                        },
                        [
                          e("el-input", {
                            attrs: {
                              type: "textarea",
                              placeholder:
                                "请输入恶意交易经历、被骗经历等等。实事求是，请勿污辱、诽谤他人，否则可能承担相应法律责任。\n请不要输入买家名称、手机号码、地址、帐号等信息，否则会被禁用举报权限！（至少5个字）",
                              rows: 2,
                              maxlength: "500",
                              "show-word-limit": "",
                              size: "small",
                            },
                            model: {
                              value: t.reportForm.describe,
                              callback: function (e) {
                                t.$set(t.reportForm, "describe", e);
                              },
                              expression: "reportForm.describe",
                            },
                          }),
                        ],
                        1,
                      ),
                    ],
                    1,
                  ),
                  e(
                    "div",
                    {
                      staticClass: "form-section",
                    },
                    [
                      e(
                        "h4",
                        {
                          staticClass: "section-title",
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-picture",
                          }),
                          t._v(" 证据材料 "),
                          e(
                            "span",
                            {
                              staticClass: "required",
                            },
                            [t._v("(必填，最少1张，最多10张)")],
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticStyle: {
                            margin: "8px 0 10px",
                            padding: "6px 10px",
                            background: "#f4f6f8",
                            "border-radius": "4px",
                          },
                        },
                        [
                          e(
                            "p",
                            {
                              staticStyle: {
                                margin: "0",
                                "font-size": "12px",
                                color: "#666",
                                "line-height": "1.5",
                              },
                            },
                            [
                              t._v(
                                " 证据截图：请提供聊天截图、订单退款截图、评价截图等。注意截图里需要包含恶人信息（包括且不限于收货人旺旺、姓名、手机、地址等等）！ ",
                              ),
                            ],
                          ),
                        ],
                      ),
                      e(
                        "el-form-item",
                        {
                          attrs: {
                            label: "上传图片",
                          },
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "upload-section compact",
                            },
                            [
                              e(
                                "el-upload",
                                {
                                  ref: "imageUpload",
                                  staticClass:
                                    "image-uploader compact-uploader",
                                  attrs: {
                                    action: "",
                                    "http-request": t.handleImageUpload,
                                    "before-upload": t.beforeImageUpload,
                                    "on-success": t.handleUploadSuccess,
                                    "on-error": t.handleUploadError,
                                    "on-remove": t.handleImageRemove,
                                    "file-list": t.uploadedImages,
                                    "list-type": "picture-card",
                                    limit: 10,
                                    accept: "image/*",
                                    disabled: t.uploading,
                                  },
                                },
                                [
                                  t.uploading
                                    ? e(
                                        "div",
                                        {
                                          staticClass: "upload-loading",
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-loading",
                                          }),
                                        ],
                                      )
                                    : e(
                                        "div",
                                        {
                                          staticClass: "upload-trigger",
                                        },
                                        [
                                          e("i", {
                                            staticClass: "el-icon-plus",
                                          }),
                                        ],
                                      ),
                                ],
                              ),
                            ],
                            1,
                          ),
                        ],
                      ),
                    ],
                    1,
                  ),
                ],
              ),
            ],
            1,
          ),
          e(
            "div",
            {
              staticClass: "dialog-footer",
              attrs: {
                slot: "footer",
              },
              slot: "footer",
            },
            [
              e(
                "div",
                {
                  staticClass: "footer-buttons",
                },
                [
                  e(
                    "el-button",
                    {
                      attrs: {
                        size: "small",
                      },
                      on: {
                        click: t.handleClose,
                      },
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-close",
                      }),
                      t._v(" 取消 "),
                    ],
                  ),
                  e(
                    "el-button",
                    {
                      attrs: {
                        type: "primary",
                        loading: t.submitting,
                        size: "small",
                        disabled: !t.canSubmit,
                      },
                      on: {
                        click: t.handleSubmit,
                      },
                    },
                    [
                      e("i", {
                        staticClass: "el-icon-s-promotion",
                      }),
                      t._v(
                        " " +
                          t._s(t.submitting ? "提交中..." : "提交举报") +
                          " ",
                      ),
                    ],
                  ),
                ],
                1,
              ),
            ],
          ),
        ],
      ),
    ],
    1,
  );
}
var V = [];
var W = {
  name: "ReportDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    buyerInfo: {
      type: Object,
      default: () => ({
        tb_user_id: "",
        order_id: "",
      }),
    },
  },
  data() {
    return {
      reportForm: {
        tb_user_id: "",
        order_id: "",
        type: null,
        describe: "",
        qq: "",
        wechat: "",
        phone: "",
        platform: 1,
        images: [],
      },
      formRules: {
        tb_user_id: [
          {
            required: true,
            message: "请输入买家淘宝旺旺号",
            trigger: "blur",
          },
          {
            min: 2,
            message: "旺旺号长度不能少于2个字符",
            trigger: "blur",
          },
        ],
        type: [
          {
            required: true,
            message: "请选择举报类型",
            trigger: "change",
          },
        ],
        describe: [
          {
            required: true,
            message: "请填写举报描述",
            trigger: "blur",
          },
          {
            min: 5,
            message: "举报描述不能少于5个字",
            trigger: "blur",
          },
        ],
      },
      reportTypes: {
        1: "跑路",
        2: "威胁",
        3: "骗钱",
        4: "打假",
        5: "差评",
        6: "淘客拍单",
        7: "降权",
      },
      uploading: false,
      submitting: false,
      uploadProgress: 0,
      uploadedImages: [],
      uploadToken: "",
      uploadUrl: "https://upload.qiniup.com",
    };
  },
  computed: {
    canSubmit() {
      return (
        this.reportForm.tb_user_id.trim() &&
        this.reportForm.type &&
        this.reportForm.describe.trim().length >= 5 &&
        this.uploadedImages.length > 0 &&
        !this.submitting &&
        !this.uploading
      );
    },
  },
  watch: {
    visible(t) {
      if (t) {
        this.initDialog();
      } else {
        this.resetForm();
      }
    },
    buyerInfo: {
      handler(t) {
        if (t) {
          this.reportForm.order_id = t.order_id || "";
        }
      },
      immediate: true,
    },
  },
  methods: {
    extractBuyerDataFromOrder(t) {
      try {
        const e = document.querySelector(
          `.zgcc-order-detection-panel[data-order-id="${t}"]`,
        );
        if (!e) {
          return {
            dataNick: "",
            dataEncryptUid: "",
          };
        }
        const a = e.previousElementSibling;
        if (!a) {
          return {
            dataNick: "",
            dataEncryptUid: "",
          };
        }
        let i = "";
        let n = "";
        let o = "";
        const r = a.querySelectorAll(
          "[data-nick], [data-tnick], [data-encryptuid], [data-sceneparam]",
        );
        for (const t of r) {
          const e = t.getAttribute("data-nick");
          const a = t.getAttribute("data-tnick");
          const r = t.getAttribute("data-encryptuid");
          const s = t.getAttribute("data-sceneparam");
          i ||= e || a;
          n ||= r;
          o ||= s;
        }
        if (!n && a.parentElement) {
          const t = a.parentElement.querySelectorAll(
            "[data-nick], [data-encryptuid]",
          );
          for (const e of t) {
            i ||= e.getAttribute("data-nick") || e.getAttribute("data-tnick");
            n ||= e.getAttribute("data-encryptuid");
          }
        }
        return {
          dataNick: i || "",
          dataEncryptUid: n || "",
          dataSceneParam: o || "",
        };
      } catch (e) {
        return {
          dataNick: "",
          dataEncryptUid: "",
        };
      }
    },
    async getRealNickname(t, e) {
      if (e) {
        return new Promise((a) => {
          (0, o.apiGet)(
            "/plugin/check/getNickData",
            {
              nick: e,
            },
            (e) => {
              if (e.code === 0 && e.state === true && e.data) {
                a(e.data);
              } else {
                a(t || "");
              }
            },
          );
        });
      } else {
        return t || "";
      }
    },
    async initDialog() {
      const t = await (0, r.isLoggedIn)(true, this, "举报买家");
      if (t) {
        this.reportForm.order_id = this.buyerInfo.order_id || "";
        if (this.buyerInfo.order_id) {
          const t = this.extractBuyerDataFromOrder(this.buyerInfo.order_id);
          if (t.dataEncryptUid) {
            const e = await this.getRealNickname(t.dataNick, t.dataEncryptUid);
            this.reportForm.tb_user_id = e;
          } else if (t.dataNick && t.dataNick !== "***") {
            this.reportForm.tb_user_id = t.dataNick;
          } else if (
            this.buyerInfo.tb_user_id &&
            this.buyerInfo.tb_user_id !== this.buyerInfo.order_id
          ) {
            this.reportForm.tb_user_id = this.buyerInfo.tb_user_id;
          } else {
            this.reportForm.tb_user_id = "";
          }
        } else {
          this.reportForm.tb_user_id = "";
        }
        this.loadUploadToken();
        if (!this.reportForm.tb_user_id) {
          this.autoFillBuyerInfo(false);
        }
      } else {
        this.handleClose();
      }
    },
    autoFillBuyerInfo(t = true) {
      try {
        const e = this.extractBuyerInfoFromOrder();
        if (e.tb_user_id) {
          this.reportForm.tb_user_id = e.tb_user_id;
          if (t) {
            this.$message.success("已自动获取买家旺旺号");
          }
        } else if (t) {
          this.$message.warning("无法自动获取买家信息，请手动输入");
        }
      } catch (e) {
        if (t) {
          this.$message.error("自动填充失败，请手动输入买家信息");
        }
      }
    },
    extractBuyerInfoFromOrder() {
      try {
        const t = this.reportForm.order_id;
        if (!t) {
          return {
            tb_user_id: "",
          };
        }
        const e = document.querySelector(
          `.zgcc-order-detection-panel[data-order-id="${t}"]`,
        );
        if (!e) {
          return this.extractFromTableRow(t);
        }
        const a = e.previousElementSibling;
        if (!a) {
          return this.extractFromTableRow(t);
        }
        const i = a.textContent || "";
        const n = [
          /买家[：:]\s*([^\s]+)/,
          /昵称[：:]\s*([^\s]+)/,
          /旺旺[：:]\s*([^\s]+)/,
          /用户[：:]\s*([^\s]+)/,
          /会员[：:]\s*([^\s]+)/,
        ];
        let o = "";
        for (const r of n) {
          const t = i.match(r);
          if (t && t[1]) {
            o = t[1].trim();
            return {
              tb_user_id: o,
            };
          }
        }
        return this.extractFromTableRow(t);
      } catch (t) {
        return {
          tb_user_id: "",
        };
      }
    },
    extractFromTableRow(t) {
      try {
        const e = document.querySelectorAll("table");
        for (const a of e) {
          if (a.textContent && a.textContent.includes(t)) {
            const e = a.querySelectorAll("tr");
            for (const a of e) {
              if (a.textContent && a.textContent.includes(t)) {
                const t = [
                  'a[href*="member"]',
                  'a[href*="profile"]',
                  ".buyer-nick",
                  ".buyer-name",
                  "td:nth-child(2) a",
                  "td:nth-child(3) a",
                ];
                for (const e of t) {
                  const t = a.querySelector(e);
                  if (t) {
                    const e = t.textContent || t.innerText;
                    if (e && e.trim()) {
                      const t = e.trim();
                      return {
                        tb_user_id: t,
                      };
                    }
                  }
                }
              }
            }
          }
        }
        return {
          tb_user_id: "",
        };
      } catch (e) {
        return {
          tb_user_id: "",
        };
      }
    },
    getRiskIcon(t) {
      const e = {
        1: "🏃‍♂️",
        2: "⚔️",
        3: "💰",
        4: "🔍",
        5: "😡",
        6: "🤖",
        7: "📉",
      };
      return e[t] || "⚠️";
    },
    getRiskDescription(t) {
      const e = {
        1: "买家下单后恶意跑路",
        2: "威胁商家或进行敲诈",
        3: "通过虚假理由骗取金钱",
        4: "恶意打假牟取利益",
        5: "恶意给出差评影响店铺",
        6: "淘客违规拍单行为",
        7: "导致店铺被降权处罚",
      };
      return e[t] || "异常行为";
    },
    checkReportStatus() {
      if (this.reportForm.tb_user_id && this.reportForm.order_id) {
        (0, o.apiGet)(
          "/plugin/report/check",
          {
            tb_user_id: this.reportForm.tb_user_id,
            order_id: this.reportForm.order_id,
          },
          (t) => {
            if (t.code === 0 && t.data && t.data.has_reported) {
              const e = t.data;
              this.$message.warning(
                `您已经举报过该买家，举报类型：${e.type_text}，状态：${e.status}`,
              );
            }
          },
        );
      }
    },
    loadUploadToken() {
      (0, o.apiGet)("/plugin/report/uploadToken", {}, (t) => {
        if (t.code === 0 && t.data) {
          this.uploadToken = t.data.upload_token;
          this.uploadUrl = t.data.upload_url || "https://upload.qiniup.com";
        }
      });
    },
    beforeImageUpload(t) {
      const e = t.type.startsWith("image/");
      if (!e) {
        this.$message.error("只能上传图片文件");
        return false;
      }
      const a = t.size / 1024 / 1024 < 5;
      if (a) {
        if (this.uploadedImages.length >= 10) {
          this.$message.error("最多只能上传10张图片");
          return false;
        } else {
          return (
            !!this.uploadToken ||
            (this.$message.error("上传Token无效，请刷新后重试"), false)
          );
        }
      } else {
        this.$message.error("图片大小不能超过5MB");
        return false;
      }
    },
    handleImageUpload(t) {
      const { file: e } = t;
      this.uploading = true;
      this.uploadProgress = 0;
      const a = `report/${Date.now()}_${Math.random().toString(36).substring(7)}_${e.name}`;
      const i = new FormData();
      i.append("file", e);
      i.append("key", a);
      i.append("token", this.uploadToken);
      const n = new XMLHttpRequest();
      n.upload.addEventListener("progress", (t) => {
        if (t.lengthComputable) {
          this.uploadProgress = Math.round((t.loaded / t.total) * 100);
        }
      });
      n.addEventListener("load", () => {
        this.uploading = false;
        this.uploadProgress = 0;
        if (n.status === 200) {
          try {
            const t = JSON.parse(n.responseText);
            const a = {
              name: e.name,
              url: t.url || `https://cdn.example.com/${t.key}`,
              uid: Date.now() + Math.random(),
            };
            this.uploadedImages.push(a);
            this.reportForm.images.push(a.url);
            this.$message.success("图片上传成功");
          } catch (t) {
            this.$message.error("图片上传失败");
          }
        } else {
          this.$message.error("图片上传失败");
        }
      });
      n.addEventListener("error", () => {
        this.uploading = false;
        this.uploadProgress = 0;
        this.$message.error("上传失败，请检查网络连接");
      });
      n.open("POST", this.uploadUrl);
      n.send(i);
    },
    handleUploadSuccess(t, e, a) {},
    handleUploadError(t, e, a) {
      this.uploading = false;
      this.uploadProgress = 0;
      this.$message.error("图片上传失败");
    },
    handleImageRemove(t, e) {
      const a = this.uploadedImages.findIndex((e) => e.uid === t.uid);
      if (a > -1) {
        this.reportForm.images.splice(a, 1);
        this.uploadedImages.splice(a, 1);
      }
    },
    async handleSubmit() {
      if (this.uploadedImages.length !== 0) {
        this.$refs.reportForm.validate(async (t) => {
          if (!t) {
            this.$message.warning("请完善必填信息");
            return;
          }
          const e = await (0, r.isLoggedIn)(true, this, "提交举报");
          if (e) {
            this.submitReport();
          }
        });
      } else {
        this.$message.warning("请至少上传一张证据截图");
      }
    },
    submitReport() {
      this.submitting = true;
      const t = {
        tb_user_id: this.reportForm.tb_user_id.trim(),
        order_id: this.reportForm.order_id,
        type: this.reportForm.type,
        describe: this.reportForm.describe.trim(),
        qq: this.reportForm.qq.trim(),
        wechat: this.reportForm.wechat.trim(),
        phone: this.reportForm.phone.trim(),
        images: JSON.stringify(this.reportForm.images),
        platform: this.reportForm.platform || 1,
      };
      (0, o.apiPost)("/plugin/report/submit", t, (t) => {
        this.submitting = false;
        if (t.code === 0) {
          this.$message.success(t.msg || "举报提交成功");
          this.$emit("report-success", {
            ...t.data,
            buyer_info: {
              tb_user_id: this.reportForm.tb_user_id,
              order_id: this.reportForm.order_id,
            },
          });
          this.handleClose();
        } else {
          this.$message.error(t.msg || "举报提交失败");
        }
      });
    },
    resetForm() {
      this.reportForm = {
        tb_user_id: "",
        order_id: "",
        type: null,
        describe: "",
        qq: "",
        wechat: "",
        phone: "",
        platform: 1,
        images: [],
      };
      this.uploadedImages = [];
      this.uploading = false;
      this.submitting = false;
      this.uploadProgress = 0;
      this.$nextTick(() => {
        if (this.$refs.reportForm) {
          this.$refs.reportForm.clearValidate();
        }
      });
    },
    handleClose() {
      this.$emit("close");
    },
  },
};
var H = W;
require("./3966.js");
var Y = (0, m.A)(H, B, V, false, null, "8adba262", null);
var G = Y.exports;
var J = {
  name: "CheckPanelApp",
  data() {
    return {
      configReady: false,
      loginVisible: false,
      userInfo: null,
      userCenterVisible: false,
      showStatistics: false,
      showServiceQr: false,
      debugMode: false,
      vipPurchaseVisible: false,
      detectionRecordsVisible: false,
      recordType: "all",
      selectedTimeRange: "today",
      cachedOrderIds: [],
      loading: {
        binding: false,
        detection: false,
        statistics: false,
      },
      cachedShopInfo: null,
      shopInfoCacheTime: null,
      CACHE_DURATION: 300000,
      nicknameDB: null,
      shopStatus: {
        bound: false,
        shopName: "",
        shopId: "",
        platform: "taobao",
        isVip: false,
        remainingDays: 0,
        remainingQuota: 88,
        dailyLimit: 88,
      },
      selectedOrdersCount: 0,
      currentDetectionIndex: 0,
      detectionProgress: 0,
      riskOrderCount: 0,
      suspiciousAddressCount: 0,
      todayDetectionCount: 0,
      pageStats: {
        totalOrders: 0,
        detectedOrders: 0,
        normalOrders: 0,
        lowRiskOrders: 0,
        mediumRiskOrders: 0,
        highRiskOrders: 0,
      },
      detectionConfig: {
        highlightRisk: true,
        autoScroll: true,
      },
      autoDetection: false,
      statistics: {
        total_detections: 0,
        safe_orders: 0,
        risk_orders: 0,
        low_risk_orders: 0,
        medium_risk_orders: 0,
        high_risk_orders: 0,
      },
      selectedDays: 30,
      selectedPeriod: "today",
      currentStats: {
        totalDetections: 0,
        safeOrders: 0,
        riskOrders: 0,
        lowRiskOrders: 0,
        mediumRiskOrders: 0,
        highRiskOrders: 0,
        passRate: 0,
      },
      detectionRunning: false,
      selectedOrders: [],
      detectionResults: {},
      lastDetectionResult: null,
      currentUrl: "",
      injectionInProgress: false,
      lastInjectionTime: 0,
      injectionDebounceTimer: null,
      clearAttempts: 0,
      domObserverPaused: false,
      pauseObserverTimer: null,
      pendingPageChangeTimer: null,
      queryChangeTimer: null,
      lastPageSignature: null,
      reportDialogVisible: false,
      reportTarget: {
        orderId: "",
        tb_user_id: "",
        order_id: "",
      },
      reportedOrders: {},
    };
  },
  computed: {
    canStartDetection() {
      const t = this.shopStatus.bound;
      const e = this.selectedOrdersCount > 0;
      const a = !this.detectionRunning;
      const i = this.hasPermission;
      return t && e && a && i;
    },
    riskRate() {
      const t = this.statistics.total_detections || 0;
      const e = this.statistics.risk_orders || 0;
      if (t === 0) {
        return "0";
      } else {
        return ((e / t) * 100).toFixed(1);
      }
    },
    vipDisplayText() {
      if (!this.shopStatus.bound) {
        return "未绑定";
      }
      const t = this.shopStatus.remainingDays || 0;
      if (!this.shopStatus.isVip || t <= 0) {
        return "已到期";
      }
      const e = this.shopStatus.vipExpiredDate;
      let a = "";
      let i = `还有${t}天`;
      if (e) {
        const n = new Date(e);
        const o = n.getFullYear();
        const r = String(n.getMonth() + 1).padStart(2, "0");
        const s = String(n.getDate()).padStart(2, "0");
        a = `${o}-${r}-${s}`;
        i = `到期${a} 还有${t}天`;
      }
      if (this.shopStatus.isTrial) {
        return `试用期 ${i}`;
      }
      {
        const t = this.shopStatus.packageName || "会员";
        return `${t} ${i}`;
      }
    },
    appName() {
      if (!this.configReady) {
        return "电商工具";
      }
      const t = _.Ay._getData();
      return (
        (t && t.data && (t.data.pluginName || t.data.titleName)) || "电商工具"
      );
    },
    appWebsite() {
      if (!this.configReady) {
        return "www.a.com";
      }
      const t = _.Ay._getData();
      if (!t || !t.data) {
        return "www.a.com";
      }
      const e = t.data.agentUrl;
      if (!e) {
        return "www.a.com";
      }
      try {
        const t = new URL(e.startsWith("http") ? e : `https://${e}`);
        return t.hostname;
      } catch (a) {
        return e.replace(/^https?:\/\//, "").replace(/\/$/, "");
      }
    },
    appLogo() {
      if (!this.configReady) {
        return "";
      }
      const t = _.Ay._getData();
      return (
        (t && t.data && (t.data.agentDetailLogo || t.data.titleIcon)) || ""
      );
    },
    hasPermission() {
      if (!this.shopStatus.bound) {
        return false;
      }
      const t = this.shopStatus.remainingDays || 0;
      return (
        this.shopStatus.isVip && t > 0 && this.shopStatus.remainingQuota > 0
      );
    },
    appKfImg() {
      try {
        let e = "";
        if (typeof _.Ay !== "undefined") {
          e = _.Ay.kfImg || _.Ay.agentKfImg;
        }
        if (
          !e &&
          typeof _.Ay !== "undefined" &&
          typeof _.Ay._getData === "function"
        ) {
          try {
            const t = _.Ay._getData();
            e =
              t?.data?.kfImg ||
              t?.data?.agentKfImg ||
              t?.kfImg ||
              t?.agentKfImg;
          } catch (t) {}
        }
        if (!e && typeof window !== "undefined") {
          e =
            window.kfImg ||
            window.agentKfImg ||
            (window.appConfig && window.appConfig.kfImg);
        }
        const a = e || "";
        return a;
      } catch (t) {
        return "";
      }
    },
    currentUserInfo() {
      return this.userInfo;
    },
    isVipUser() {
      return (
        (this.userInfo && (this.userInfo.isVip || this.userInfo.vip)) || false
      );
    },
    totalRiskOrders() {
      return (
        this.pageStats.lowRiskOrders +
        this.pageStats.mediumRiskOrders +
        this.pageStats.highRiskOrders
      );
    },
  },
  async mounted() {
    await this.checkLoginStatus();
    try {
      try {
        await this.initNicknameCache();
      } catch (t) {}
      this.loadAutoDetectionSetting();
      try {
        await _.Ay.load();
        this.configReady = true;
      } catch (t) {
        this.configReady = true;
      }
      this.setupGlobalDetectionFunction();
      this.initSpaPageListener();
      await this.initializePlugin();
      const e = await (0, r.isLoggedIn)(false);
      if (e) {
        await this.loadStatisticsData("today");
      }
    } catch (t) {
      this.configReady = true;
    }
    ggUtils.postDesEncrypt(10001);
  },
  beforeDestroy() {
    try {
      this.cleanupSpaListener();
      this.clearDetectionResults();
      if (window.zgccDetectOrder) {
        delete window.zgccDetectOrder;
      }
      this.injectionInProgress = false;
      this.detectionRunning = false;
      this.selectedOrdersCount = 0;
      this.selectedOrders = [];
      this.detectionResults = {};
      this.cachedOrderIds = [];
      this.lastPageSignature = null;
    } catch (t) {}
  },
  methods: {
    async checkLoginStatus() {
      const t = await (0, r.isLoggedIn)(false);
      this.userInfo = t ? await (0, r.getUserInfo)() : null;
      return t;
    },
    handleServiceHover(t) {
      this.showServiceQr = t;
      if (t) {
        this.debugMode;
      }
    },
    async showDetectionRecords(t, e = "today") {
      const a = await this.checkLoginStatus();
      if (a) {
        if (this.shopStatus.bound && this.shopStatus.shopId) {
          this.recordType = t;
          this.selectedTimeRange = e;
          this.detectionRecordsVisible = true;
        } else {
          this.$message.warning("请先绑定店铺后查看检测记录");
        }
      } else {
        this.$message.warning("请先登录后查看检测记录");
      }
    },
    handleStatClick(t) {
      if (t === "total") {
        A("check_panel_stat_total");
      } else if (t === "safe") {
        A("check_panel_stat_safe");
      } else if (t === "risk") {
        A("check_panel_stat_risk");
      }
      switch (t) {
        case "total":
          this.showDetectionRecords("all", this.selectedPeriod);
          break;
        case "safe":
          this.showDetectionRecords("safe", this.selectedPeriod);
          break;
        case "risk":
          this.showDetectionRecords("risk", this.selectedPeriod);
          break;
        default:
          this.showDetectionRecords("all", this.selectedPeriod);
      }
    },
    closeDetectionRecords() {
      this.detectionRecordsVisible = false;
    },
    handleReportOrder(t) {
      try {
        const e = this.extractBuyerInfoFromOrder(t);
        if (!e.tb_user_id) {
          this.$message.error("无法获取买家信息，请刷新页面后重试");
          return;
        }
        this.reportTarget = {
          orderId: t,
          tb_user_id: e.tb_user_id,
          order_id: t,
        };
        this.reportDialogVisible = true;
      } catch (e) {
        this.$message.error("举报功能暂时不可用，请稍后重试");
      }
    },
    extractBuyerInfoFromOrder(t) {
      try {
        const e = document.querySelector(
          `.zgcc-order-detection-panel[data-order-id="${t}"]`,
        );
        if (!e) {
          return {
            tb_user_id: "",
            order_id: t,
          };
        }
        const a = e.previousElementSibling;
        if (!a) {
          return {
            tb_user_id: "",
            order_id: t,
          };
        }
        const i = a.textContent || "";
        const n = [
          /买家[：:]\s*([^\s]+)/,
          /收货人[：:]\s*([^\s]+)/,
          /昵称[：:]\s*([^\s]+)/,
          /旺旺[：:]\s*([^\s]+)/,
          /用户[：:]\s*([^\s]+)/,
        ];
        let o = "";
        for (const t of n) {
          const e = i.match(t);
          if (e && e[1]) {
            o = e[1].trim();
            break;
          }
        }
        if (!o && this.detectionResults[t]) {
          const e = this.detectionResults[t];
          o = e.buyer_nick || e.nickname || "";
        }
        o ||= `订单${t.substring(-6)}`;
        return {
          tb_user_id: o,
          order_id: t,
        };
      } catch (e) {
        return {
          tb_user_id: "",
          order_id: t,
        };
      }
    },
    closeReportDialog() {
      this.reportDialogVisible = false;
      this.reportTarget = {
        orderId: "",
        tb_user_id: "",
        order_id: "",
      };
    },
    onReportSuccess(t) {
      try {
        if (t.buyer_info && t.buyer_info.order_id) {
          this.reportedOrders[t.buyer_info.order_id] = {
            reportId: t.report_id,
            reportTime: new Date(),
            status: t.status || "pending",
          };
        }
        this.updateReportButtonStatus(t.buyer_info.order_id, true);
        this.$message.success("举报提交成功，感谢您的反馈！");
      } catch (e) {}
    },
    updateReportButtonStatus(t, e) {
      try {
        const a = document.querySelector(
          `.zgcc-report-btn[data-order-id="${t}"]`,
        );
        if (a) {
          if (e) {
            a.textContent = "已举报";
            a.style.background = "#909399";
            a.style.cursor = "not-allowed";
            a.disabled = true;
          } else {
            a.textContent = "举报";
            a.style.background = "#f56c6c";
            a.style.cursor = "pointer";
            a.disabled = false;
          }
        }
      } catch (a) {}
    },
    async handleAutoDetectionChange(t) {
      A("check_panel_auto_detection");
      try {
        localStorage.setItem("cj-auto-detection", t.toString());
        if (t) {
          this.$message.success("已开启自动排查，有订单时将自动检测");
          const t = await this.checkLoginStatus();
          if (
            this.selectedOrdersCount > 0 &&
            !this.detectionRunning &&
            t &&
            this.shopStatus.bound &&
            this.hasPermission
          ) {
            this.executeAutoDetection();
          }
        } else {
          this.$message.info("已关闭自动排查");
        }
      } catch (e) {
        this.$message.error("设置保存失败");
      }
    },
    openDetectionRecordsDialog() {
      if (
        (0, r.requireLoginCheck)(this, "查看检测记录", () => {
          this.openDetectionRecordsDialog();
        })
      ) {
        A("check_panel_open_records");
        this.detectionRecordsVisible = true;
      }
    },
    showOperationResult(t, e, a) {
      this.$message({
        type:
          t === "error"
            ? "error"
            : t === "warning"
              ? "warning"
              : t === "success"
                ? "success"
                : "info",
        message: `${e}: ${a}`,
        duration: 3000,
        showClose: true,
      });
    },
    async openBatchFlag() {
      try {
        await (0, r.executeWithLogin)(
          this,
          () => {
            A("check_panel_batch_flag");
            let t = $("#Order_List").find("button").eq(0);
            if (t && t.length) {
              t.click();
              this.showOperationResult(
                "success",
                "批量插旗",
                "已触发批量插旗功能",
              );
            } else {
              this.showOperationResult(
                "warning",
                "批量插旗",
                "未找到插旗功能按钮，请确保在正确的订单页面",
              );
            }
          },
          "批量插旗",
        );
      } catch (t) {
        this.showOperationResult("error", "批量插旗", t.message || "操作失败");
      }
    },
    async openCommentInsight() {
      try {
        await (0, r.executeWithLogin)(
          this,
          () => {
            A("check_panel_comment_insight");
            let t = $("#Order_List").find("button").eq(1);
            if (t && t.length && t.text() !== "评价透视") {
              t = $("#Order_List").find("button").eq(2);
            }
            if (t && t.length && t.text() !== "评价透视") {
              t = $("#Order_List > button:nth-child(3)");
            }
            if (t && t.text().trim() === "评价透视") {
              if (t && t.length) {
                t.click();
                this.showOperationResult(
                  "success",
                  "评论透视",
                  "已触发评论透视功能",
                );
              } else {
                const t = document.querySelector(
                  '[data-action="comment-insight"], .comment-insight-btn',
                );
                if (t) {
                  t.click();
                  this.showOperationResult(
                    "success",
                    "评论透视",
                    "已触发评论透视功能",
                  );
                } else {
                  this.showOperationResult(
                    "warning",
                    "评论透视",
                    "未找到评论透视功能按钮，请确保在正确的订单页面",
                  );
                }
              }
            } else {
              this.showOperationResult(
                "warning",
                "评论透视",
                "评论透视暂时不支持天猫！",
              );
            }
          },
          "评论透视",
        );
      } catch (t) {
        this.showOperationResult("error", "评论透视", t.message || "操作失败");
      }
    },
    async openOrderAnalysis() {
      try {
        await (0, r.executeWithLogin)(
          this,
          () => {
            A("check_panel_order_analysis");
            let t = $("#Order_List").find("button").eq(1);
            if (t && t.length && t.text() !== "订单分析") {
              t = $("#Order_List").find("button").eq(2);
            }
            if (
              (!t || !t.length || t.text() !== "订单分析") &&
              ((t = document
                .querySelector("#MonthagoOrderManager")
                ?.querySelectorAll("button")[0]),
              t)
            ) {
              t.click();
              this.showOperationResult(
                "success",
                "订单分析",
                "已触发订单分析功能",
              );
              return;
            }
            if (t && t.length && t.text() === "订单分析") {
              t.click();
              this.showOperationResult(
                "success",
                "订单分析",
                "已触发订单分析功能",
              );
            } else {
              const t = document.querySelector(
                '[data-action="order-analysis"], .order-analysis-btn',
              );
              if (t) {
                t.click();
                this.showOperationResult(
                  "success",
                  "订单分析",
                  "已触发订单分析功能",
                );
              } else {
                this.showOperationResult(
                  "warning",
                  "订单分析",
                  "未找到订单分析功能按钮，请确保在正确的订单页面",
                );
              }
            }
          },
          "订单分析",
        );
      } catch (t) {
        this.showOperationResult("error", "订单分析", t.message || "操作失败");
      }
    },
    async openRegionAnalysis() {
      try {
        await (0, r.executeWithLogin)(
          this,
          () => {
            A("check_panel_region_analysis");
            let t = $("#Order_List").find("button").eq(2);
            if (t && t.length && $(t).text() !== "地域分析") {
              t = $("#Order_List").find("button").eq(3);
            }
            if (!t || !t.length || $(t).text() !== "地域分析") {
              const t = document
                .querySelector("#MonthagoOrderManager")
                ?.querySelectorAll("button")[1];
              if (t) {
                t.click();
                this.showOperationResult(
                  "success",
                  "地域分析",
                  "已触发地域分析功能",
                );
                return;
              }
            }
            if (t && t.length && $(t).text() === "地域分析") {
              t.click();
              this.showOperationResult(
                "success",
                "地域分析",
                "已触发地域分析功能",
              );
            } else {
              const t = document.querySelector(
                '[data-action="region-analysis"], .region-analysis-btn',
              );
              if (t) {
                t.click();
                this.showOperationResult(
                  "success",
                  "地域分析",
                  "已触发地域分析功能",
                );
              } else {
                this.showOperationResult(
                  "warning",
                  "地域分析",
                  "未找到地域分析功能按钮，请确保在正确的订单页面",
                );
              }
            }
          },
          "地域分析",
        );
      } catch (t) {
        this.showOperationResult("error", "地域分析", t.message || "操作失败");
      }
    },
    async openBatchShipping() {
      try {
        await (0, r.executeWithLogin)(
          this,
          () => {
            A("check_panel_batch_shipping");
            let t = $("a[href*='logistics']")
              .filter(function () {
                return (
                  $(this).text().includes("批量发货") ||
                  $(this).text().includes("批量物流")
                );
              })
              .first();
            if (!t || !t.length) {
              t = $("button, .btn")
                .filter(function () {
                  return (
                    $(this).text().includes("批量发货") ||
                    $(this).text().includes("批量物流") ||
                    $(this).text().includes("礼品代发")
                  );
                })
                .first();
            }
            if (!t || !t.length) {
              t = $("a, button")
                .filter(function () {
                  return (
                    $(this).text().includes("发货") &&
                    $(this).text().includes("批量")
                  );
                })
                .first();
            }
            if (t && t.length) {
              if (t.is("a")) {
                window.open(t.attr("href"), "_blank");
                this.showOperationResult(
                  "success",
                  "礼品代发",
                  "已打开淘宝批量发货页面",
                );
              } else {
                t.click();
                this.showOperationResult(
                  "success",
                  "礼品代发",
                  "已触发批量发货功能",
                );
              }
            } else {
              const t = window.location.hostname;
              if (t.includes("taobao.com")) {
                window.open(
                  "https://myseller.taobao.com/home.htm#!/order/delivery",
                  "_blank",
                );
                this.showOperationResult(
                  "success",
                  "礼品代发",
                  "已打开淘宝发货管理页面",
                );
              } else {
                if (!t.includes("tmall.com")) {
                  this.showOperationResult(
                    "warning",
                    "礼品代发",
                    "当前页面不支持礼品代发功能，请在淘宝/天猫卖家中心使用",
                  );
                  return;
                }
                window.open(
                  "https://myseller.tmall.com/home.htm#!/order/delivery",
                  "_blank",
                );
                this.showOperationResult(
                  "success",
                  "礼品代发",
                  "已打开天猫发货管理页面",
                );
              }
            }
          },
          "礼品代发",
        );
      } catch (t) {
        this.showOperationResult("error", "礼品代发", t.message || "操作失败");
      }
    },
    async openFeatureNav() {
      try {
        await (0, r.executeWithLogin)(
          this,
          () => {
            A("check_panel_feature_nav");
            x();
            this.showOperationResult("success", "功能导航", "已打开功能导航");
          },
          "功能导航",
        );
      } catch (t) {
        this.showOperationResult("error", "功能导航", t.message || "操作失败");
      }
    },
    loadAutoDetectionSetting() {
      try {
        const t = localStorage.getItem("cj-auto-detection");
        if (t !== null) {
          this.autoDetection = t === "true";
        }
      } catch (t) {}
    },
    async executeAutoDetection() {
      try {
        if (this.detectionRunning) {
          return false;
        }
        const t = await this.checkLoginStatus();
        return (
          !!t &&
          !!this.shopStatus.bound &&
          (this.hasPermission
            ? this.selectedOrdersCount !== 0 && (this.startDetection(), true)
            : (this.showVipPurchase(),
              this.$message.error("VIP权限不足，请开通会员后继续使用"),
              false))
        );
      } catch (t) {
        return false;
      }
    },
    handleLogin() {
      (0, r.checkLoginStatus)(this, "查看检测功能需要先登录")
        .then(() => {
          this.$message.success("登录成功");
          this.userInfo = (0, r.getUserInfo)();
          if (this.autoDetection) {
            setTimeout(() => {
              if (!this.detectionRunning) {
                this.executeAutoDetection();
              }
            }, 1000);
          }
        })
        .catch((t) => {});
    },
    async openUserCenter() {
      const t = await (0, r.isLoggedIn)(true, this, "个人中心");
      if (t) {
        A("check_panel_open_user_center");
        this.userCenterVisible = true;
      }
    },
    closeUserCenter() {
      this.userCenterVisible = false;
    },
    async executeWithLogin(t, e = "此功能") {
      const a = await this.checkLoginStatus();
      if (a) {
        return t();
      } else {
        return (0, r.executeWithLogin)(this, t, e);
      }
    },
    async executeWithVip(t, e = "此功能") {
      const a = await this.checkLoginStatus();
      if (a) {
        return (0, r.executeWithVip)(this, t, e);
      } else {
        return this.handleLogin();
      }
    },
    initSpaPageListener() {
      this.currentUrl = window.location.href;
      this.urlCheckTimer = setInterval(() => {
        if (window.location.href !== this.currentUrl) {
          this.currentUrl = window.location.href;
          this.onPageChange();
        }
      }, 1500);
      this.queryChangeTimer = setInterval(() => {
        this.checkForQueryChanges();
      }, 1000);
      this.initDomObserver();
      window.addEventListener("popstate", this.onPageChange);
      this.overridePushState();
    },
    initDomObserver() {
      try {
        const t = document.body;
        this.pageObserver = new MutationObserver((t) => {
          let e = false;
          t.forEach((t) => {
            if (t.type === "childList") {
              const a = Array.from(t.addedNodes);
              const i = Array.from(t.removedNodes);
              const n = [...a, ...i].filter((t) => {
                if (t.nodeType === Node.ELEMENT_NODE) {
                  const e =
                    t.classList?.contains("zgcc-o-item") ||
                    t.querySelector?.(".zgcc-o-item") ||
                    t.querySelector?.(".zgcc-detect-btn") ||
                    t.innerHTML?.includes("订单风险检测");
                  return !e;
                }
                return false;
              });
              const o = n.some(
                (t) =>
                  t.nodeType === Node.ELEMENT_NODE &&
                  (t.classList?.contains("next-table-row") ||
                    t.querySelector?.(".next-table-row") ||
                    t.classList?.contains("sold_table-header-box__BlrO5")),
              );
              if (o) {
                e = true;
              }
            }
          });
          if (e && !this.domObserverPaused) {
            this.pauseDomObserver(500);
            setTimeout(() => {
              this.onPageChange(true);
            }, 100);
          } else if (e && this.domObserverPaused) {
            if (this.pendingPageChangeTimer) {
              clearTimeout(this.pendingPageChangeTimer);
            }
            this.pendingPageChangeTimer = setTimeout(() => {
              this.onPageChange(true);
            }, 600);
          }
        });
        this.pageObserver.observe(t, {
          childList: true,
          subtree: true,
        });
      } catch (t) {}
    },
    overridePushState() {
      const t = history.pushState;
      const e = history.replaceState;
      history.pushState = function (...e) {
        t.apply(history, e);
        setTimeout(() => {
          this.onPageChange();
        }, 100);
      }.bind(this);
      history.replaceState = function (...t) {
        e.apply(history, t);
        setTimeout(() => {
          this.onPageChange();
        }, 100);
      }.bind(this);
    },
    onPageChange(t = false) {
      const e = window.location.href;
      if (!e.includes("myseller.taobao.com") && !e.includes("qn.taobao.com")) {
        return;
      }
      const a = Date.now();
      if (t) {
        this.injectionInProgress = false;
        if (this.injectionDebounceTimer) {
          clearTimeout(this.injectionDebounceTimer);
          this.injectionDebounceTimer = null;
        }
      } else {
        if (this.injectionInProgress) {
          return;
        }
        if (a - this.lastInjectionTime < 500) {
          return;
        }
      }
      this.injectionInProgress = true;
      this.lastInjectionTime = a;
      if (this.injectionDebounceTimer) {
        clearTimeout(this.injectionDebounceTimer);
      }
      const i = this.countOrdersInPage();
      const n = this.getCurrentPageOrderIds();
      const o = this.hasOrderContentChanged(n);
      const r = this.detectionRunning;
      const s = t || (!r && (i !== this.selectedOrdersCount || o || i === 0));
      if (s) {
        this.clearDetectionResults();
        this.riskOrderCount = 0;
        this.suspiciousAddressCount = 0;
        this.selectedOrdersCount = 0;
      }
      if (t) {
        if (s) {
          this.detectOrdersInPage();
          setTimeout(() => {
            if (this.selectedOrdersCount > 0) {
              this.selectedOrdersCount;
            }
          }, 300);
        }
        this.injectionInProgress = false;
      } else {
        this.injectionDebounceTimer = setTimeout(() => {
          if (s) {
            this.detectOrdersInPage();
            setTimeout(() => {
              if (this.selectedOrdersCount > 0) {
                this.selectedOrdersCount;
              }
            }, 300);
          }
          this.injectionInProgress = false;
        }, 300);
      }
    },
    cleanupSpaListener() {
      if (this.urlCheckTimer) {
        clearInterval(this.urlCheckTimer);
        this.urlCheckTimer = null;
      }
      if (this.queryChangeTimer) {
        clearInterval(this.queryChangeTimer);
        this.queryChangeTimer = null;
      }
      if (this.injectionDebounceTimer) {
        clearTimeout(this.injectionDebounceTimer);
        this.injectionDebounceTimer = null;
      }
      if (this.pauseObserverTimer) {
        clearTimeout(this.pauseObserverTimer);
        this.pauseObserverTimer = null;
      }
      if (this.pendingPageChangeTimer) {
        clearTimeout(this.pendingPageChangeTimer);
        this.pendingPageChangeTimer = null;
      }
      if (this.pageObserver) {
        this.pageObserver.disconnect();
        this.pageObserver = null;
      }
      window.removeEventListener("popstate", this.onPageChange);
      this.injectionInProgress = false;
      this.lastInjectionTime = 0;
      this.clearDetectionResults();
    },
    countOrdersInPage() {
      try {
        const t = document.querySelector(
          "#icestarkNode > div > div:nth-child(6) > div > div:first-child > div:nth-child(2) > div",
        );
        if (!t) {
          return 0;
        }
        const e = t.querySelectorAll(".next-table-row");
        return e.length;
      } catch (t) {
        return 0;
      }
    },
    getCurrentPageOrderIds() {
      try {
        const t = document.querySelector(
          "#icestarkNode > div > div:nth-child(6) > div > div:first-child > div:nth-child(2) > div",
        );
        if (!t) {
          return [];
        }
        const e = t.querySelectorAll(".next-table-row");
        const a = [];
        e.forEach((t, e) => {
          const i = this.extractOrderIdFromElement(t);
          if (i) {
            a.push(i);
          }
        });
        return a;
      } catch (t) {
        return [];
      }
    },
    hasOrderContentChanged(t) {
      try {
        if (!this.cachedOrderIds || this.cachedOrderIds.length === 0) {
          this.cachedOrderIds = t;
          return true;
        }
        if (this.cachedOrderIds.length !== t.length) {
          this.cachedOrderIds = t;
          return true;
        }
        const e = !this.cachedOrderIds.every((e, a) => e === t[a]);
        return !!e && ((this.cachedOrderIds = t), true);
      } catch (e) {
        return true;
      }
    },
    checkForQueryChanges() {
      try {
        const t = document.querySelector(
          "#icestarkNode > div > div:nth-child(6) > div > div:first-child > div:nth-child(2) > div",
        );
        if (!t) {
          return;
        }
        const e = t.querySelectorAll(".next-table-row");
        const a = e.length;
        let i = "";
        if (e.length > 0) {
          const t = e[0];
          const a = t.textContent || "";
          const n = a.match(/订单号：(\d+)/);
          i = n ? n[1] : a.substring(0, 50);
        }
        const n = `${a}-${i}`;
        if (this.lastPageSignature && this.lastPageSignature !== n) {
          this.lastPageSignature = n;
          this.onPageChange(true);
        } else {
          this.lastPageSignature ||= n;
        }
      } catch (t) {}
    },
    pauseDomObserver(t = 500) {
      this.domObserverPaused = true;
      if (this.pauseObserverTimer) {
        clearTimeout(this.pauseObserverTimer);
      }
      this.pauseObserverTimer = setTimeout(() => {
        this.domObserverPaused = false;
        this.pauseObserverTimer = null;
      }, t);
    },
    setupGlobalDetectionFunction() {
      window.zgccDetectOrder = (t) => {
        this.detectSingleOrderById(t);
      };
    },
    async detectSingleOrderById(t) {
      A("check_panel_detect_single");
      try {
        const e = await (0, r.isLoggedIn)(true, this, "订单排查");
        if (!e) {
          return;
        }
        this.updateDetectionButtonState(t, "loading");
        const a = this.getOrderDataById(t);
        if (!a) {
          throw new Error("无法获取订单信息");
        }
        const i = await this.callDetectionAPI(t, a);
        this.updateSingleOrderResult(t, i.risk_level, i);
      } catch (e) {
        this.updateDetectionButtonState(t, "error");
        this.$message.error(`检测失败: ${e.message}`);
      }
    },
    updateDetectionButtonState(t, e) {
      const a = document.querySelector(`[data-order-id="${t}"]`);
      if (a) {
        switch (e) {
          case "loading":
            a.innerHTML = "检测中...";
            a.disabled = true;
            a.style.background = "#999";
            break;
          case "error":
            a.innerHTML = "检测失败";
            a.style.background = "#f56565";
            setTimeout(() => {
              a.innerHTML = "重新排查";
              a.disabled = false;
              a.style.background = "#1890ff";
            }, 2000);
            break;
        }
      }
    },
    getOrderDataById(t) {
      try {
        const e = document.querySelectorAll(".next-table-row");
        for (const a of e) {
          const e = a.innerHTML.match(/订单号：(\d+)/);
          if (e && e[1] === t) {
            const e =
              a.innerHTML.match(/data-nick="([^"]*)"/) ||
              a.innerHTML.match(/data-tnick="([^"]*)"/);
            const i = e ? e[1] : "未知用户";
            const n = a.innerHTML.match(/￥([\d,]+\.?\d*)/);
            const o = n ? n[1].replace(",", "") : "0.00";
            const r = a.innerHTML.match(
              /class="sold_product-title[^"]*"[^>]*>([^<]+)/,
            );
            const s = r ? r[1].trim() : "";
            return {
              orderId: t,
              buyerName: i,
              amount: o,
              productTitle: s,
              createTime: new Date().toISOString(),
            };
          }
        }
        return null;
      } catch (e) {
        return null;
      }
    },
    async callDetectionAPI(t, e) {
      return new Promise((e, a) => {
        this.extractBuyerNickname(t)
          .then((i) => {
            if (i) {
              (0, o.apiPost)(
                "/plugin/check/single",
                {
                  shop_id: this.shopStatus.shopId,
                  nickname: i,
                  order_id: t,
                },
                (t) => {
                  if (t.code === 0) {
                    e(t.data);
                  } else {
                    a(new Error(t.msg || "检测失败"));
                  }
                },
              );
            } else {
              a(new Error("无法获取买家昵称"));
            }
          })
          .catch((t) => {
            a(new Error(`获取昵称失败: ${t.message}`));
          });
      });
    },
    async extractBuyerNickname(t) {
      try {
        const e = document
          .querySelector(`[data-order-id="${t}"]`)
          ?.closest(".next-table-row");
        if (!e) {
          throw new Error("找不到订单行");
        }
        const a = [
          ".next-table-cell:nth-child(2) a",
          ".buyer-nick",
          ".buyer-name",
          "[data-buyer-nick]",
        ];
        let i = null;
        for (const t of a) {
          const a = e.querySelector(t);
          if (
            a &&
            ((i = a.textContent?.trim() || a.getAttribute("data-buyer-nick")),
            i)
          ) {
            break;
          }
        }
        i ||= `买家_${t.slice(-6)}`;
        return i;
      } catch (e) {
        return `买家_${t.slice(-6)}`;
      }
    },
    updateSingleOrderResult(t, e, a) {
      const i = document.querySelectorAll(".next-table-row");
      let n = null;
      for (const o of i) {
        if (o.innerHTML.includes("订单号：" + t)) {
          n = o;
          break;
        }
      }
      if (n) {
        const i = n.nextElementSibling?.querySelector(".zgcc-o-item");
        if (i) {
          i.closest("tr").remove();
        }
        const o = this.createDetectionResultRow(t, e, a);
        n.insertAdjacentHTML("afterend", o);
        const r = {
          0: "#52c41a",
          1: "#faad14",
          2: "#fa8c16",
          3: "#f5222d",
        };
        const s = r[e] || "#d9d9d9";
        n.style.borderLeft = `4px solid ${s}`;
        n.style.backgroundColor = `${s}15`;
        this.riskOrderCount++;
        if (e > 1) {
          this.suspiciousAddressCount++;
        }
        this.detectionResults[t] = a;
      }
    },
    async initializePlugin() {
      await this.checkShopStatus();
      this.detectOrdersInPage();
    },
    async checkShopStatus(t = false) {
      this.loading.binding = true;
      try {
        let e = null;
        if (t && this.cachedShopInfo) {
          e = this.cachedShopInfo;
        } else {
          e = await this.getTaobaoShopInfo();
          if (!e) {
            return;
          }
        }
        if (await (0, r.isLoggedIn)(false)) {
          await this.checkShopBindStatus(e);
        } else {
          this.shopStatus = {
            bound: false,
            shopId: e.shopId,
            shopName: e.shopName,
            platform: e.platform,
            shopType: e.shopType,
            avatar: e.avatar,
            isVip: false,
            remainingDays: 0,
            remainingQuota: 0,
            dailyLimit: 0,
          };
        }
      } catch (e) {
        this.$message.error("获取店铺状态失败");
      } finally {
        this.loading.binding = false;
      }
    },
    async getTaobaoShopInfo(t = false) {
      const e = Date.now();
      if (
        !t &&
        this.cachedShopInfo &&
        this.shopInfoCacheTime &&
        e - this.shopInfoCacheTime < this.CACHE_DURATION
      ) {
        return this.cachedShopInfo;
      } else {
        return new Promise((t) => {
          Promise.resolve()
            .then(require.bind(require, 2224))
            .then(({ AjaxH5: e }) => {
              e({
                api: "mtop.taobao.jdy.resource.shop.info.get",
                v: "1.0",
                data: {},
                callback: (e) => {
                  if (e && e.state && e.data && e.data.result) {
                    const a = e.data.result;
                    const i = {
                      shopId: String(a.shopId),
                      shopName: a.shopName || a.displayNick || a.nick,
                      platform: a.tbSeller ? "taobao" : "tmall",
                      shopType: a.tbSeller ? 1 : 2,
                      avatar: a.avatar || a.fullAvatar,
                      shopDomain: a.shopDomainUrl,
                      shopStatus: a.shopStatus,
                    };
                    this.cachedShopInfo = i;
                    this.shopInfoCacheTime = Date.now();
                    t(i);
                  } else {
                    t(null);
                  }
                },
              });
            })
            .catch((e) => {
              t(null);
            });
        });
      }
    },
    async checkShopBindStatus(t) {
      return new Promise((e) => {
        Promise.resolve()
          .then(require.bind(require, 491))
          .then(({ apiGet: a }) => {
            a(
              "/plugin/check/shopInfo",
              {
                shop_id: t.shopId,
              },
              (a) => {
                if (a.state) {
                  const e = a.data;
                  this.shopStatus = {
                    bound: true,
                    shopId: t.shopId,
                    shopName: t.shopName,
                    platform: t.platform,
                    shopType: t.shopType,
                    avatar: t.avatar,
                    isVip: e.vip_state === 1,
                    remainingDays: e.remaining_days || 0,
                    remainingQuota: e.daily_limit - e.daily_used,
                    dailyLimit: e.daily_limit,
                    vipExpiredDate: e.vip_expired_date,
                    packageName: e.package_name || "会员",
                    isTrial: e.is_trial === 1,
                  };
                  this.refreshStatistics();
                } else {
                  this.shopStatus = {
                    bound: false,
                    shopId: t.shopId,
                    shopName: t.shopName,
                    platform: t.platform,
                    shopType: t.shopType,
                    avatar: t.avatar,
                    isVip: false,
                    remainingDays: 0,
                    remainingQuota: 0,
                    dailyLimit: 0,
                  };
                }
                e();
              },
            );
          })
          .catch((t) => {
            e();
          });
      });
    },
    async confirmBindShop() {
      const t = await this.checkLoginStatus();
      if (!t) {
        this.$message.warning("请先登录后绑定店铺");
        this.handleLogin();
        return;
      }
      try {
        const t = this.shopStatus.shopName || "当前店铺";
        const e = await this.$confirm(
          `<div style="text-align: left;">\n            <p><strong>即将绑定店铺：</strong></p>\n            <p style="color: #409EFF; margin: 10px 0;">${t}</p>\n            <p style="color: #E6A23C; font-size: 13px;">⚠️ 重要提示：</p>\n            <ul style="color: #666; font-size: 13px; margin: 8px 0; padding-left: 20px;">\n              <li>绑定后将开通体验会员（1天免费）</li>\n              <li>绑定后账号信息不能修改</li>\n              <li>请确认当前店铺信息正确</li>\n            </ul>\n          </div>`,
          "确认绑定店铺",
          {
            confirmButtonText: "确认绑定",
            cancelButtonText: "取消",
            type: "warning",
            dangerouslyUseHTMLString: true,
            customClass: "shop-bind-confirm-dialog",
          },
        );
        if (e) {
          await this.bindShop();
        }
      } catch (e) {}
    },
    async bindShop() {
      const t = await (0, r.isLoggedIn)(true, this, "绑定店铺");
      if (t) {
        A("check_panel_bind_shop");
        if (this.shopStatus.shopId) {
          this.loading.binding = true;
          try {
            const { apiPost: t } = await Promise.resolve().then(
              require.bind(require, 491),
            );
            t(
              "/plugin/check/shopBind",
              {
                shop_id: this.shopStatus.shopId,
                shop_name: this.shopStatus.shopName,
                shop_type: this.shopStatus.shopType,
              },
              (t) => {
                if (t.code === 0) {
                  const e = t.data;
                  this.shopStatus = {
                    ...this.shopStatus,
                    bound: true,
                    isVip: e.vip_state === 1,
                    remainingDays: e.remaining_days || 1,
                    remainingQuota: e.daily_limit - e.daily_used,
                    dailyLimit: e.daily_limit,
                    vipExpiredDate: e.vip_expired_date,
                    packageName: e.package_name || "会员",
                    isTrial: e.is_trial === 1,
                  };
                  const a =
                    e.is_trial === 1
                      ? `绑定成功！赠送${e.daily_limit}次体验额度`
                      : "店铺绑定成功！";
                  this.$message.success(a);
                  this.refreshStatistics();
                } else {
                  this.$message.error(t.msg || "店铺绑定失败");
                }
              },
            );
          } catch (e) {
            this.$message.error("店铺绑定失败，请稍后重试");
          } finally {
            this.loading.binding = false;
          }
        } else {
          this.$message.error("无法获取店铺信息，请刷新页面重试");
        }
      }
    },
    detectOrdersInPage() {
      try {
        setTimeout(() => {
          this.performOrderDetection();
        }, 50);
      } catch (t) {
        this.selectedOrdersCount = 0;
      }
    },
    performOrderDetection() {
      try {
        const e = document.getElementById("icestarkNode");
        if (!e) {
          return;
        }
        const a = [
          "#icestarkNode > div > div:nth-child(6) > div > div:first-child > div:nth-child(2) > div",
          "#icestarkNode .sold_sold-container__4qwKM",
          '[class*="sold-container"]',
          '[class*="order-list"]',
          '[class*="trade-list"]',
          '[class*="table-wrap"]',
          '[class*="table-container"]',
        ];
        let i = null;
        for (const t of a) {
          i = document.querySelector(t);
          if (i) {
            break;
          }
        }
        i ||= e;
        const n = [
          ".next-table-row",
          '[class*="order-row"]',
          '[class*="trade-row"]',
          '[class*="sold-row"]',
          '[class*="order"]:contains("订单号")',
          "div[data-order-id]",
          "div[data-trade-id]",
        ];
        let o = [];
        for (const d of n) {
          try {
            if (d.includes(":contains")) {
              const t = i.querySelectorAll("div");
              o = Array.from(t).filter(
                (t) => t.textContent && t.textContent.includes("订单号"),
              );
            } else {
              o = i.querySelectorAll(d);
            }
            if (o.length > 0) {
              break;
            }
          } catch (t) {
            continue;
          }
        }
        if (o.length === 0) {
          const t = i.querySelectorAll("*");
          for (const e of t) {
            const t = e.textContent || "";
            if (
              t.includes("订单号") ||
              t.includes("交易号") ||
              t.match(/\d{10,}/)
            ) {
              let t = e;
              while (t && t !== i) {
                if (
                  t.classList.length > 0 ||
                  t.getAttribute("data-order-id") ||
                  t.getAttribute("data-trade-id")
                ) {
                  o.push(t);
                  break;
                }
                t = t.parentElement;
              }
            }
          }
          o = [...new Set(o)];
        }
        const r = Array.from(o).filter((t) => {
          const e = t.nextElementSibling;
          return !e || !e.classList.contains("zgcc-order-detection-panel");
        });
        const s = o.length;
        this.selectedOrdersCount = s;
        let c = 0;
        r.forEach((t, e) => {
          try {
            const a = this.extractOrderIdFromElement(t);
            if (a) {
              this.injectOrderDetectionPanel(t, a, e);
              c++;
            }
          } catch (a) {}
        });
        this.riskOrderCount = 0;
        this.suspiciousAddressCount = 0;
        this.pageStats.totalOrders = s;
        this.recalculatePageStats();
        this.$nextTick(() => {
          if (
            this.autoDetection &&
            this.selectedOrdersCount > 0 &&
            !this.detectionRunning
          ) {
            setTimeout(() => {
              this.executeAutoDetection();
            }, 100);
          }
        });
      } catch (e) {
        this.selectedOrdersCount = 0;
      }
    },
    extractOrderIdFromElement(t) {
      try {
        const e = t.textContent || t.innerHTML || "";
        const a = [
          /订单号[：:]\s*(\d+)/,
          /交易号[：:]\s*(\d+)/,
          /订单编号[：:]\s*(\d+)/,
          /(\d{15,20})/,
        ];
        for (const t of a) {
          const a = e.match(t);
          if (a) {
            return a[1];
          }
        }
        return null;
      } catch (e) {
        return null;
      }
    },
    injectOrderDetectionPanel(t, e, a) {
      try {
        const a = document.createElement("div");
        a.className = "zgcc-order-detection-panel";
        a.setAttribute("data-order-id", e);
        const i = this.detectionResults[e];
        let n;
        let o;
        let r;
        let s;
        if (i) {
          n = i.risk_level;
          o = this.getRiskLevelText(n);
          r = this.getRiskLevelColor(n);
          s = false;
        } else {
          n = null;
          o = "未检测";
          r = "#d9d9d9";
          s = true;
        }
        a.innerHTML = `\n          <div class="zgcc-panel-content" style="\n            display: flex !important;\n            align-items: center !important;\n            justify-content: flex-start !important;\n            background: linear-gradient(135deg, #f0f8ff 0%, #e6f3ff 100%) !important;\n            border: 1px solid #d1d5db !important;\n            border-left: 3px solid ${r} !important;\n            border-radius: 6px !important;\n            margin: 8px 0 !important;\n            padding: 8px 12px !important;\n            font-size: 12px !important;\n            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;\n            box-shadow: 0 1px 3px rgba(0,0,0,0.1) !important;\n          ">\n            \x3c!-- 左侧：品牌和状态 --\x3e\n            <div class="zgcc-panel-left" style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 8px !important;\n            ">\n              <div class="zgcc-brand-logo" style="\n                width: 16px !important;\n                height: 16px !important;\n                border-radius: 3px !important;\n                display: flex !important;\n                align-items: center !important;\n                justify-content: center !important;\n                color: white !important;\n                font-size: 10px !important;\n                font-weight: bold !important;\n                overflow: hidden !important;\n              ">\n                ${this.appLogo ? `<img src="${this.appLogo}" style="width: 100% !important; height: 100% !important; object-fit: cover !important; border-radius: 2px !important;" alt="${this.appName || "电商工具"}" />` : '<span style="font-size: 10px !important;">盾</span>'}\n              </div>\n              <span style="\n                color: #666 !important;\n                font-size: 11px !important;\n              ">${this.appName}</span>\n              <div style="\n                width: 1px !important;\n                height: 12px !important;\n                background: #d1d5db !important;\n                margin: 0 4px !important;\n              "></div>\n              <div class="zgcc-risk-status" style="\n                display: flex !important;\n                align-items: center !important;\n                gap: 4px !important;\n              ">\n                <span class="risk-indicator" style="\n                  width: 6px !important;\n                  height: 6px !important;\n                  border-radius: 50% !important;\n                  background: ${r} !important;\n                  display: inline-block !important;\n                "></span>\n                <span class="risk-text" style="\n                  color: ${r} !important;\n                  font-weight: 500 !important;\n                  font-size: 11px !important;\n                ">${o}</span>\n              </div>\n            </div>\n            \n            \x3c!-- 右侧：操作按钮或检测结果 --\x3e\n            <div class="zgcc-panel-right" style="\n              display: flex !important;\n              align-items: center !important;\n              justify-content: flex-start !important;\n              margin-left: 12px !important;\n              gap: 6px !important;\n            ">\n              ${s ? `\n                <button class="zgcc-check-btn" data-order-id="${e}" style="\n                  background: #52c41a !important;\n                  color: white !important;\n                  border: none !important;\n                  border-radius: 4px !important;\n                  padding: 3px 8px !important;\n                  font-size: 11px !important;\n                  cursor: pointer !important;\n                  transition: all 0.2s !important;\n                " onmouseover="this.style.background='#73d13d'" onmouseout="this.style.background='#52c41a'">\n                  排查\n                </button>\n                <button class="zgcc-report-btn" data-order-id="${e}" style="\n                  background: #f56c6c !important;\n                  color: white !important;\n                  border: none !important;\n                  border-radius: 4px !important;\n                  padding: 3px 8px !important;\n                  font-size: 11px !important;\n                  cursor: pointer !important;\n                  transition: all 0.2s !important;\n                " onmouseover="this.style.background='#f78989'" onmouseout="this.style.background='#f56c6c'">\n                  举报\n                </button>\n              ` : `\n                <div class="zgcc-detection-results" style="\n                  display: flex !important;\n                  align-items: center !important;\n                  gap: 8px !important;\n                  font-size: 10px !important;\n                  flex: 1 !important;\n                ">\n                  <span style="color: #666 !important;">买家:</span>\n                  <span style="color: #333 !important; font-weight: 500 !important; max-width: 80px !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;">${i.buyer_nick || i.nickname || "未知"}</span>\n                  <span style="color: #666 !important;">建议:</span>\n                  <span style="color: ${r} !important; font-weight: 500 !important; white-space: nowrap !important;">${this.getShippingAdvice(n)}</span>\n                </div>\n                <button class="zgcc-report-btn" data-order-id="${e}" style="\n                  background: #f56c6c !important;\n                  color: white !important;\n                  border: none !important;\n                  border-radius: 4px !important;\n                  padding: 3px 8px !important;\n                  font-size: 11px !important;\n                  cursor: pointer !important;\n                  transition: all 0.2s !important;\n                  margin-left: 8px !important;\n                " onmouseover="this.style.background='#f78989'" onmouseout="this.style.background='#f56c6c'">\n                  举报\n                </button>\n              `}\n            </div>\n          </div>\n        `;
        const c = a.querySelector(".zgcc-check-btn");
        const d = a.querySelector(".zgcc-report-btn");
        const l = this;
        if (s && c) {
          c.addEventListener("click", () => {
            l.checkOrderRisk(e);
          });
        }
        if (d) {
          d.addEventListener("click", () => {
            l.handleReportOrder(e);
          });
        }
        if (t.parentNode) {
          t.parentNode.insertBefore(a, t.nextSibling);
        }
      } catch (i) {}
    },
    showOrderDetail(t) {
      this.$message.info(`查看订单 ${t} 的详情`);
    },
    async checkOrderRisk(t) {
      try {
        this.$message.info(`正在排查订单 ${t}...`);
        const e = await (0, r.isLoggedIn)(true, this, "订单排查");
        if (!e) {
          return;
        }
        if (!this.shopStatus.shopId) {
          this.$message.error("请先绑定店铺");
          return;
        }
        if (!this.hasPermission) {
          this.showVipPurchase();
          this.$message.error("VIP权限不足，请开通会员后继续使用");
          return;
        }
        const a = await this.getBuyerNicknameByOrderId(t);
        if (!a) {
          this.$message.error(`未找到订单 ${t} 的买家信息`);
          return;
        }
        const i = await new Promise((e, i) => {
          (0, o.apiPost)(
            "/plugin/check/single",
            {
              shop_id: this.shopStatus.shopId,
              nickname: a,
              order_id: t,
            },
            (n) => {
              if (n.code === 0) {
                if (n.data === null || n.data === undefined) {
                  e({
                    risk_level: 0,
                    risk_score: 10,
                    risk_text: "正常",
                    order_id: t,
                    nickname: a,
                    tags: [],
                    msg: "检测成功但无详细数据",
                    buyer_nick: a,
                    shipping_advice: "建议正常发货",
                  });
                } else {
                  e(n.data);
                }
              } else {
                i(new Error(n.msg || "检测失败"));
              }
            },
          );
        });
        this.detectionResults[t] = i;
        this.updateOrderPanelResult(t, i);
        const n = this.getRiskLevelText(i.risk_level);
        this.$message.success(`订单 ${t} 检测完成: ${n}`);
        this.updatePageStatsAfterSingleDetection(i);
        await this.refreshStatistics();
      } catch (e) {
        const t = e.message || "";
        if (
          t.includes("会员已") ||
          t.includes("过期") ||
          t.includes("到期") ||
          t.includes("续费")
        ) {
          this.showVipPurchase();
          this.$message.error(`${t}，请开通会员后继续使用`);
        } else {
          this.$message.error(`排查失败: ${t}`);
        }
      }
    },
    updatePageStatsAfterSingleDetection(t) {
      try {
        this.pageStats.detectedOrders++;
        switch (t.risk_level) {
          case 0:
            this.pageStats.normalOrders++;
            break;
          case 1:
            this.pageStats.lowRiskOrders++;
            break;
          case 2:
            this.pageStats.mediumRiskOrders++;
            break;
          case 3:
            this.pageStats.highRiskOrders++;
            break;
          default:
            this.pageStats.normalOrders++;
        }
      } catch (e) {}
    },
    updatePageStatsAfterBatchDetection(t) {
      try {
        const e = t.results || [];
        e.forEach((t) => {
          if (t.success && typeof t.risk_level === "number") {
            this.pageStats.detectedOrders++;
            switch (t.risk_level) {
              case 0:
                this.pageStats.normalOrders++;
                break;
              case 1:
                this.pageStats.lowRiskOrders++;
                break;
              case 2:
                this.pageStats.mediumRiskOrders++;
                break;
              case 3:
                this.pageStats.highRiskOrders++;
                break;
              default:
                this.pageStats.normalOrders++;
            }
          }
        });
      } catch (e) {}
    },
    recalculatePageStats() {
      try {
        this.pageStats.totalOrders = this.selectedOrdersCount || 0;
        this.pageStats.detectedOrders = 0;
        this.pageStats.normalOrders = 0;
        this.pageStats.lowRiskOrders = 0;
        this.pageStats.mediumRiskOrders = 0;
        this.pageStats.highRiskOrders = 0;
        Object.values(this.detectionResults || {}).forEach((t) => {
          if (t && typeof t.risk_level === "number") {
            this.pageStats.detectedOrders++;
            switch (t.risk_level) {
              case 0:
                this.pageStats.normalOrders++;
                break;
              case 1:
                this.pageStats.lowRiskOrders++;
                break;
              case 2:
                this.pageStats.mediumRiskOrders++;
                break;
              case 3:
                this.pageStats.highRiskOrders++;
                break;
              default:
                this.pageStats.normalOrders++;
            }
          }
        });
      } catch (t) {}
    },
    switchPeriod(t) {
      A("check_panel_switch_period");
      this.selectedPeriod = t;
      this.loadStatisticsData(t);
    },
    async loadStatisticsData(t) {
      if (this.shopStatus.bound && this.shopStatus.shopId) {
        try {
          this.loading.statistics = true;
          const { apiPost: e } = await Promise.resolve().then(
            require.bind(require, 491),
          );
          e(
            "/plugin/check/summaryReport",
            {
              shop_id: this.shopStatus.shopId,
              period: t,
              shop_name: this.shopStatus.shopName || "",
              shop_type: this.shopStatus.shopType || 1,
            },
            (e) => {
              if (e.code === 0) {
                const a = e.data || {};
                const i = a[t] || {};
                this.currentStats = {
                  totalDetections: i.totalDetections || 0,
                  safeOrders: i.safeOrders || 0,
                  riskOrders: i.riskOrders || 0,
                  lowRiskOrders: i.lowRiskOrders || 0,
                  mediumRiskOrders: i.mediumRiskOrders || 0,
                  highRiskOrders: i.highRiskOrders || 0,
                  passRate: i.riskRate ? 100 - i.riskRate : 100,
                  trendText: i.trendText || "",
                  trendClass: i.trendClass || "",
                  trendIcon: i.trendIcon || "",
                };
              } else {
                this.$message.error(e.msg || "获取统计数据失败");
              }
            },
          );
        } catch (e) {
          this.$message.error("获取统计数据失败");
        } finally {
          this.loading.statistics = false;
        }
      }
    },
    formatPassRate(t) {
      if (typeof t === "number") {
        return t.toFixed(1) + "%";
      } else if (typeof t === "string" && t.includes("%")) {
        return t;
      } else if (t) {
        return t + "%";
      } else {
        return "0%";
      }
    },
    getTotalRiskCount() {
      const t = this.currentStats.lowRiskOrders || 0;
      const e = this.currentStats.mediumRiskOrders || 0;
      const a = this.currentStats.highRiskOrders || 0;
      return t + e + a;
    },
    getRiskPercent(t) {
      const e = this.getTotalRiskCount();
      if (e === 0) {
        return "0%";
      }
      let a = 0;
      switch (t) {
        case "low":
          a = this.currentStats.lowRiskOrders || 0;
          break;
        case "medium":
          a = this.currentStats.mediumRiskOrders || 0;
          break;
        case "high":
          a = this.currentStats.highRiskOrders || 0;
          break;
      }
      const i = ((a / e) * 100).toFixed(1);
      return `${i}%`;
    },
    getTrendColor() {
      if (this.currentStats.trendClass) {
        if (this.currentStats.trendClass.includes("up")) {
          return "#67c23a";
        } else if (this.currentStats.trendClass.includes("down")) {
          return "#f56c6c";
        } else {
          return "#909399";
        }
      } else {
        return "#909399";
      }
    },
    updateOrderPanelResult(t, e) {
      try {
        const a = document.querySelector(
          `.zgcc-order-detection-panel[data-order-id="${t}"]`,
        );
        if (!a) {
          return;
        }
        const i = this.getRiskLevelText(e.risk_level);
        const n = this.getRiskLevelColor(e.risk_level);
        const o = this.getShippingAdvice(e.risk_level);
        const r = a.querySelector(".risk-indicator");
        if (r) {
          r.style.background = n;
        }
        const s = a.querySelector(".risk-text");
        if (s) {
          s.textContent = i;
          s.style.color = n;
        }
        const c = a.querySelector(".zgcc-check-btn");
        if (c) {
          c.style.display = "none";
        }
        const d = a.querySelector(".zgcc-panel-content");
        if (d) {
          d.style.borderLeftColor = n;
        }
        const l = a.querySelector(".zgcc-panel-left");
        if (l) {
          const t = l.querySelector(".zgcc-detection-results");
          if (t) {
            t.remove();
          }
          const a = document.createElement("div");
          a.className = "zgcc-detection-results";
          a.style.cssText =
            "\n            display: flex !important;\n            align-items: center !important;\n            gap: 8px !important;\n            margin-left: 8px !important;\n            padding-left: 8px !important;\n            border-left: 1px solid #d1d5db !important;\n            font-size: 10px !important;\n          ";
          let i = "";
          if (e.risk_tags && e.risk_tags.length > 0) {
            const t = e.risk_tags
              .map(
                (t) =>
                  `<span style="display: inline-block; background-color: #ff4757; color: white; font-size: 10px; padding: 1px 4px; border-radius: 2px; margin-right: 2px;">${t.name || t}</span>`,
              )
              .join("");
            i = `<div style="margin-top: 2px;"><span style="color: #666 !important; font-size: 11px;">风险:</span> ${t}</div>`;
          }
          a.innerHTML = `\n            <span style="color: #666 !important;">买家:</span>\n            <span style="color: #333 !important; font-weight: 500 !important; max-width: 80px !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;">${e.buyer_nick || e.nickname || "未知"}</span>\n            <span style="color: #666 !important;">建议:</span>\n            <span style="color: ${n} !important; font-weight: 500 !important; white-space: nowrap !important;">${o}</span>\n            ${i}\n          `;
          l.appendChild(a);
        }
      } catch (a) {}
    },
    getRiskLevelColor(t) {
      const e = {
        0: "#52c41a",
        1: "#faad14",
        2: "#ff7875",
        3: "#ff4d4f",
      };
      return e[t] || "#52c41a";
    },
    getShippingAdvice(t) {
      const e = {
        0: "建议正常发货",
        1: "建议谨慎发货",
        2: "建议延缓发货",
        3: "建议暂停发货",
      };
      return e[t] || "建议正常发货";
    },
    async getBuyerNicknameByOrderId(t) {
      try {
        const a = document.querySelectorAll("table");
        for (let e = 0; e < a.length; e++) {
          const i = a[e];
          const n = i.textContent || i.innerHTML || "";
          if (n.includes(t)) {
            const t = await this.extractOrderFromTable(i, e, {
              name: "单个订单昵称查找",
              extractMethod: "table-based",
            });
            if (t && t.nickname) {
              return t.nickname;
            }
          }
        }
        const i = document.querySelectorAll("*");
        for (const n of i) {
          const a = n.textContent || "";
          if (a.includes(`订单号：${t}`) || a.includes(t)) {
            let t = n;
            for (let a = 0; a < 5; a++) {
              if (!t) {
                break;
              }
              const a = t.querySelectorAll("[data-nick], [data-encryptuid]");
              if (a.length > 0) {
                for (const t of a) {
                  const a =
                    t.getAttribute("data-nick") || t.getAttribute("data-tnick");
                  const i = t.getAttribute("data-encryptuid");
                  if (a || i) {
                    if (i) {
                      try {
                        const t = await this.getRealNickname(a, i, null, null);
                        if (t) {
                          return t;
                        }
                      } catch (e) {}
                    }
                    if (a) {
                      return a;
                    }
                  }
                }
              }
              t = t.parentElement;
            }
          }
        }
        return `买家_${t.slice(-6)}`;
      } catch (e) {
        return `买家_${t.slice(-6)}`;
      }
    },
    getOrderIdsFromContainer(t) {
      const e = [];
      try {
        const a = [
          /订单号[：:]\s*(\d+)/g,
          /交易号[：:]\s*(\d+)/g,
          /订单编号[：:]\s*(\d+)/g,
        ];
        const i = t.textContent || t.innerHTML || "";
        for (const t of a) {
          let a;
          while ((a = t.exec(i)) !== null) {
            const t = a[1];
            if (t && !e.includes(t)) {
              e.push(t);
            }
          }
        }
      } catch (a) {}
      return e;
    },
    async startBatchDetection(t) {
      for (const a of t) {
        try {
          await this.detectSingleOrderById(a);
          await new Promise((t) => setTimeout(t, 200));
        } catch (e) {}
      }
      this.$message.success(`批量检测完成！共检测 ${t.length} 个订单`);
    },
    async selectAllOrders() {
      const t = await this.checkLoginStatus();
      if (!t) {
        this.$message.warning("请先登录后使用此功能");
        this.handleLogin();
        return;
      }
      this.detectOrdersInPage();
      if (this.selectedOrdersCount > 0) {
        this.$message.success(`已选择 ${this.selectedOrdersCount} 个订单`);
      } else {
        this.$message.warning("未找到订单，请确认页面已加载完成");
      }
    },
    clearSelection() {
      this.selectedOrdersCount = 0;
      this.selectedOrders = [];
      this.detectionResults = {};
      this.clearDetectionResults();
      this.$message.info("已清除选择");
    },
    clearDetectionResults() {
      try {
        let t = 0;
        const e = Array.from(
          document.querySelectorAll(".zgcc-order-detection-panel"),
        );
        e.forEach((e, a) => {
          try {
            e.remove();
            t++;
          } catch (i) {}
        });
        const a = Array.from(
          document.querySelectorAll(".zgcc-detection-container"),
        );
        a.forEach((e, a) => {
          try {
            e.remove();
            t++;
          } catch (i) {}
        });
        const i = document.querySelector(
          "#icestarkNode > div > div:nth-child(6) > div > div:first-child > div:nth-child(2) > div",
        );
        if (i) {
          const e = i.querySelectorAll('[class*="zgcc-"], [id*="zgcc-"]');
          e.forEach((e, a) => {
            try {
              e.remove();
              t++;
            } catch (i) {}
          });
        }
        const n = Array.from(document.querySelectorAll("tr"));
        n.forEach((e, a) => {
          const i =
            e.innerHTML.includes("zgcc-o-item") ||
            e.innerHTML.includes("订单风险检测") ||
            (e.style.background && e.style.background.includes("#f8f9fa")) ||
            (e.style.border && e.style.border.includes("dashed"));
          if (i) {
            try {
              e.remove();
              t++;
            } catch (n) {}
          }
        });
        const o = Array.from(
          document.querySelectorAll(".zgcc-detect-btn, .zgcc-batch-detect-btn"),
        );
        o.forEach((e, a) => {
          try {
            e.remove();
            t++;
          } catch (i) {}
        });
        const r = document.querySelectorAll(".next-table-row");
        r.forEach((t) => {
          t.style.borderLeft = "";
          t.style.backgroundColor = "";
        });
        this.cachedOrderIds = [];
        this.lastPageSignature = null;
        return t > 0;
      } catch (t) {
        return false;
      }
    },
    refreshPage() {
      window.location.reload();
    },
    async startDetection() {
      if (!this.detectionRunning) {
        A("check_panel_detect_page");
        this.detectionRunning = true;
        this.loading.detection = true;
        try {
          if (!this.shopStatus.bound) {
            this.$message.warning("请先绑定店铺后再进行排查");
            this.detectionRunning = false;
            this.loading.detection = false;
            return;
          }
          const e = await (0, r.isLoggedIn)(true, this, "批量排查");
          if (!e) {
            this.detectionRunning = false;
            this.loading.detection = false;
            return;
          }
          if (this.selectedOrdersCount === 0) {
            this.$message.info("正在检测页面订单...");
            try {
              this.detectOrdersInPage();
              await new Promise((t) => setTimeout(t, 500));
              if (this.selectedOrdersCount === 0) {
                this.$message.warning(
                  "当前页面未找到订单，请确认页面已加载完成",
                );
                this.detectionRunning = false;
                this.loading.detection = false;
                return;
              }
            } catch (t) {
              this.$message.error("页面订单检测失败，请刷新页面重试");
              this.detectionRunning = false;
              this.loading.detection = false;
              return;
            }
          }
          this.detectionProgress = 0;
          this.currentDetectionIndex = 0;
          let a = await this.extractPageOrders();
          let i = [];
          let n = 0;
          if (a && a.length > 0) {
            for (const t of a) {
              const e = t.order_id || t.order_no;
              if (this.detectionResults[e]) {
                n++;
              } else {
                i.push(t);
              }
            }
            if (i.length === 0 && n > 0) {
              this.detectionRunning = false;
              this.loading.detection = false;
              return;
            }
            if (n > 0) {
              this.$message.info(
                `跳过${n}个已检测订单，将检测剩余${i.length}个订单`,
              );
            }
          }
          if (!i || i.length === 0) {
            if (!(this.selectedOrdersCount > 0)) {
              this.$message.warning("未找到订单数据，请检查页面是否正确加载");
              this.detectionRunning = false;
              this.loading.detection = false;
              return;
            }
            {
              i = [];
              const t = document.querySelectorAll(
                ".zgcc-order-detection-panel[data-order-id]",
              );
              t.forEach((t, e) => {
                const a = t.getAttribute("data-order-id");
                if (a) {
                  i.push({
                    order_no: a,
                    order_id: a,
                    buyer_nick: `买家_${a.slice(-6)}`,
                    buyer_phone: "",
                    buyer_address: "",
                  });
                }
              });
              if (i.length === 0) {
                this.$message.error(
                  "未检测到订单信息，请确认订单列表已加载完成",
                );
                return;
              }
            }
          }
          this.detectionProgress = 10;
          const o = await this.callBatchDetectionAPI(i);
          this.detectionProgress = 80;
          this.processBatchResults(o);
          this.detectionProgress = 100;
          const s = o.summary || {};
          const c = `批量检测完成！共检测${s.total_orders || 0}个订单，成功${s.success_count || 0}个，失败${s.fail_count || 0}个`;
          this.$message.success(c);
          await this.checkShopStatus(true);
          await this.refreshStatistics();
          this.hideIndividualDetectionButtons();
        } catch (t) {
          const e = t.message || "";
          if (
            e.includes("会员已") ||
            e.includes("过期") ||
            e.includes("到期") ||
            e.includes("续费")
          ) {
            this.showVipPurchase();
            this.$message.error(`${e}，请开通会员后继续使用`);
          } else {
            this.$message.error(`批量检测失败: ${e}`);
          }
        } finally {
          this.loading.detection = false;
          this.detectionRunning = false;
          this.detectionProgress = 100;
        }
      }
    },
    hideIndividualDetectionButtons() {
      try {
        const t = document.querySelectorAll(".zgcc-check-btn");
        let e = 0;
        t.forEach((t, a) => {
          try {
            t.style.display = "none";
            const a = document.createElement("span");
            a.className = "zgcc-batch-tip";
            a.style.cssText =
              "\n              color: #52c41a !important;\n              font-size: 11px !important;\n              background: rgba(82, 196, 26, 0.1) !important;\n              padding: 2px 6px !important;\n              border-radius: 10px !important;\n              border: 1px solid rgba(82, 196, 26, 0.3) !important;\n            ";
            a.textContent = "已批量检测";
            if (t.nextSibling) {
              t.parentNode.insertBefore(a, t.nextSibling);
            } else {
              t.parentNode.appendChild(a);
            }
            e++;
          } catch (i) {}
        });
        if (e > 0) {
          this.$message.success(`已隐藏 ${e} 个单个排查按钮`);
        }
      } catch (t) {}
    },
    async detectSingleOrder(t) {
      return new Promise((e, a) => {
        this.extractBuyerNickname(t.orderId)
          .then((i) => {
            (0, o.apiPost)(
              "/plugin/check/single",
              {
                shop_id: this.shopStatus.shopId,
                nickname: i,
                order_id: t.orderId,
              },
              (i) => {
                if (i.code === 0) {
                  this.detectionResults[t.orderId] = i.data;
                  this.highlightOrderInPage(
                    t.orderId,
                    i.data.risk_level,
                    i.data,
                  );
                  const a =
                    ["安全", "低风险", "中风险", "高风险"][i.data.risk_level] ||
                    "未知";
                  this.$message.success(
                    `订单检测完成：${a}（风险评分：${i.data.risk_score || 0}）`,
                  );
                  this.refreshStatistics().catch((t) => {});
                  this.updatePageStatsAfterSingleDetection(i.data);
                  e(i.data);
                } else {
                  const t = i.msg || "检测失败";
                  this.$message.error(`订单检测失败：${t}`);
                  a(new Error(t));
                }
              },
            );
          })
          .catch((t) => {
            const e = `获取昵称失败: ${t.message}`;
            this.$message.error(`订单检测失败：${e}`);
            a(new Error(e));
          });
      });
    },
    getOrdersFromPage() {
      const t = [];
      try {
        const e = document.querySelectorAll(".next-table-row");
        for (const a of e) {
          const e = a.innerHTML.match(/订单号：(\d+)/);
          if (!e) {
            continue;
          }
          const i = e[1];
          const n =
            a.innerHTML.match(/data-nick="([^"]*)"/) ||
            a.innerHTML.match(/data-tnick="([^"]*)"/);
          const o = n ? n[1] : "未知用户";
          const r = a.innerHTML.match(/￥([\d,]+\.?\d*)/);
          const s = r ? r[1].replace(",", "") : "0.00";
          const c = a.innerHTML.match(/class="sold_address[^"]*"[^>]*>([^<]+)/);
          const d = c ? c[1] : "";
          const l = a.innerHTML.match(
            /class="sold_product-title[^"]*"[^>]*>([^<]+)/,
          );
          const p = l ? l[1].trim() : "";
          t.push({
            orderId: i,
            buyerName: o,
            amount: s,
            address: d,
            productTitle: p,
            createTime: new Date().toISOString(),
          });
        }
        return t;
      } catch (e) {
        for (let a = 1; a <= this.selectedOrdersCount; a++) {
          t.push({
            orderId: `order_${Date.now()}_${a}`,
            buyerName: `买家${a}`,
            amount: "0.00",
            address: "",
            productTitle: "",
          });
        }
      }
      return t;
    },
    async extractPageOrders() {
      try {
        const e = [];
        const a = [
          {
            name: "淘宝卖家中心 - icestarkNode路径",
            containerSelector:
              "#icestarkNode div:nth-child(6) > div > div:nth-child(1) > div:nth-child(2) > div",
            rowSelector: "table",
            debug: true,
            isTableContainer: true,
            extractMethod: "table-based",
          },
          {
            name: "新版淘宝卖家中心订单表格",
            containerSelector: ".next-table-tbody, .next-table-body",
            rowSelector: 'tr.next-table-row, tr[class*="next-table-row"]',
            debug: true,
          },
          {
            name: "经典版订单表格",
            containerSelector: "table tbody, .order-table tbody",
            rowSelector: "tr",
            debug: true,
          },
          {
            name: "通用表格结构",
            containerSelector: '[class*="table"] tbody, .table tbody',
            rowSelector: "tr",
            debug: true,
          },
          {
            name: "淘宝手机版表格",
            containerSelector: ".list-container, .order-list",
            rowSelector: ".order-item, .list-item",
            debug: true,
          },
        ];
        let i = null;
        let n = [];
        for (const t of a) {
          const e = document.querySelectorAll(t.containerSelector);
          if (e.length > 0) {
            for (let a = 0; a < e.length; a++) {
              const o = e[a];
              const r = o.querySelectorAll(t.rowSelector);
              if (r.length > 0) {
                n = Array.from(r);
                i = t;
                break;
              }
            }
            if (n.length > 0) {
              break;
            }
          }
        }
        if (n.length === 0) {
          const t = [
            ".order-item",
            ".order-card",
            '[class*="order"][class*="item"]',
            "[data-order-id]",
            ".list-item",
            '[class*="order"][class*="row"]',
          ];
          for (const e of t) {
            n = Array.from(document.querySelectorAll(e));
            if (n.length > 0) {
              i = {
                name: "卡片结构",
                isCard: true,
              };
              break;
            }
          }
        }
        if (n.length === 0) {
          const t = document.body.textContent || "";
          const a = [...new Set(t.match(/\d{15,22}/g) || [])];
          if (a && a.length > 0) {
            const t = a.filter((t) => t.length >= 15).slice(0, 50);
            t.forEach((t, a) => {
              e.push({
                order_id: t,
                nickname: `买家_${t.slice(-6)}`,
              });
            });
            if (e.length > 0) {
              return e;
            }
          }
          throw new Error("未找到任何订单数据，请确认在正确的订单页面");
        }
        for (let o = 0; o < n.length; o++) {
          try {
            const t = n[o];
            const a = await this.extractOrderFromRow(t, o, i);
            if (a && a.nickname && a.order_id) {
              e.push(a);
            }
          } catch (t) {
            continue;
          }
        }
        if (e.length === 0) {
          throw new Error(
            "页面中没有找到有效的订单数据，请检查页面是否已加载完成",
          );
        }
        return e;
      } catch (e) {
        throw new Error(`订单数据提取失败: ${e.message}`);
      }
    },
    async extractOrderFromRow(t, e, a = {}) {
      try {
        if (a.isTableContainer && a.extractMethod === "table-based") {
          return await this.extractOrderFromTable(t, e, a);
        }
        const i = t.textContent || t.innerText || "";
        t.innerHTML;
        const n = [
          /订单号[：:\s]*(\d{15,22})/i,
          /order[：:\s]*(\d{15,22})/i,
          /id[：:\s]*(\d{15,22})/i,
          /(\d{15,22})/g,
          /(\d{12,14})/g,
        ];
        let o = null;
        let r = "未找到";
        const s =
          t.getAttribute("data-order-id") ||
          t.getAttribute("order-id") ||
          t.getAttribute("data-id");
        if (s && /^\d{12,22}$/.test(s)) {
          o = s;
          r = "HTML属性";
        }
        if (!o) {
          for (const t of n) {
            if (t.global) {
              const e = i.match(t);
              if (e && e.length > 0) {
                o = e.sort((t, e) => e.length - t.length)[0];
                r = "文本匹配";
                break;
              }
            } else {
              const e = i.match(t);
              if (e) {
                o = e[1] || e[0];
                r = "文本匹配";
                break;
              }
            }
          }
        }
        if (!o) {
          o = `UNKNOWN_${Date.now()}_${String(e).padStart(3, "0")}`;
          r = "自动生成";
        }
        let c = null;
        let d = "未找到";
        const l = [
          'a[href*="user.htm"]',
          'a[href*="member"]',
          'a[href*="profile"]',
          ".buyer-nick, .buyer-name",
          '[title*="买家"], [title*="用户"]',
          "td:nth-child(2) a, td:nth-child(3) a",
          'span[style*="color"], a[style*="color"]',
          "strong, b, .highlight",
        ];
        for (const e of l) {
          const a = t.querySelectorAll(e);
          for (const t of a) {
            const a = (t.textContent || t.title || "").trim();
            if (a && a.length > 0 && a.length < 50 && !/^\d+$/.test(a)) {
              c = a;
              d = `DOM元素 (${e})`;
              break;
            }
          }
          if (c) {
            break;
          }
        }
        if (!c) {
          const t = [
            /买家[：:\s]*([^\s，。；！？\n]{2,20})/i,
            /昵称[：:\s]*([^\s，。；！？\n]{2,20})/i,
            /用户[：:\s]*([^\s，。；！？\n]{2,20})/i,
            /客户[：:\s]*([^\s，。；！？\n]{2,20})/i,
            /收货人[：:\s]*([^\s，。；！？\n]{2,20})/i,
          ];
          for (const e of t) {
            const t = i.match(e);
            if (t && t[1] && t[1].trim()) {
              c = t[1].trim();
              d = "文本模式匹配";
              break;
            }
          }
        }
        if (!c) {
          const t = i
            .split(/[\s\t\n，。；！？|]/g)
            .map((t) => t.trim())
            .filter((t) => t.length >= 2 && t.length <= 20 && !/^\d+$/.test(t));
          for (const e of t) {
            if (/^[a-zA-Z0-9\u4e00-\u9fff_-]{2,20}$/.test(e)) {
              c = e;
              d = "智能分割提取";
              break;
            }
          }
        }
        if (!c) {
          c = `买家_${o.slice(-6)}`;
          d = "自动生成";
        }
        const p = {
          nickname: c,
          order_id: o,
        };
        return p;
      } catch (i) {
        const t = `ERROR_${Date.now()}_${e}`;
        return {
          nickname: `异常买家_${String(e).padStart(3, "0")}`,
          order_id: t,
        };
      }
    },
    async extractOrderFromTable(t, e, a = {}) {
      try {
        const a = t.textContent || t.innerText || "";
        t.innerHTML;
        let n = null;
        let o = null;
        let r = "未找到";
        let s = "未找到";
        const c = [
          "data-order-id",
          "data-order",
          "data-orderid",
          "order-id",
          "data-id",
          "data-key",
          "data-record-id",
        ];
        for (const e of c) {
          const a = t.getAttribute(e);
          if (a && /^\d{12,22}$/.test(a)) {
            n = a;
            r = `表格属性 ${e}`;
            break;
          }
          const i = t.querySelector(`[${e}]`);
          if (i) {
            const t = i.getAttribute(e);
            if (t && /^\d{12,22}$/.test(t)) {
              n = t;
              r = `子元素属性 ${e}`;
              break;
            }
          }
        }
        if (!n) {
          const t = [
            /订单号[：:\s]*(\d{15,22})/i,
            /order[：:\s#]*(\d{15,22})/i,
            /编号[：:\s]*(\d{15,22})/i,
            /(\d{18,22})/g,
            /(\d{15,17})/g,
          ];
          for (const e of t) {
            if (e.global) {
              const t = a.match(e);
              if (t && t.length > 0) {
                n = t.sort((t, e) => e.length - t.length)[0];
                r = "表格文本匹配";
                break;
              }
            } else {
              const t = a.match(e);
              if (t) {
                n = t[1] || t[0];
                r = "表格文本匹配";
                break;
              }
            }
          }
        }
        let d = null;
        let l = null;
        let p = null;
        let u = null;
        t.querySelectorAll("[data-nick], [data-encryptuid], [data-sceneparam]");
        const m = t.querySelectorAll(
          "[data-nick], [data-tnick], [data-encryptuid], [data-sceneparam]",
        );
        for (let t = 0; t < m.length; t++) {
          const e = m[t];
          const a = e.getAttribute("data-nick");
          const i = e.getAttribute("data-tnick");
          const n = e.getAttribute("data-encryptuid");
          const o = e.getAttribute("data-sceneparam");
          d ||= a || i;
          l ||= n;
          p ||= o;
          if (
            e.querySelector(".ww-online") ||
            e.classList.contains("ww-online")
          ) {
            const t = e.getBoundingClientRect();
            u = {
              x: Math.round(t.left + t.width / 2),
              y: Math.round(t.top + t.height / 2),
            };
          }
        }
        if (l && l.trim()) {
          try {
            o = await this.getRealNickname(d, l, p, u);
            s = "接口获取真实昵称";
          } catch (i) {
            o = d || `买家_${n.slice(-6)}`;
            s = "页面隐私昵称";
          }
        } else {
          o = d || `买家_${n.slice(-6)}`;
          s = "页面显示昵称";
        }
        if (!o) {
          const e = t.querySelectorAll("td, th");
          const a = [
            "打开",
            "售后",
            "入口",
            "补差价",
            "退款",
            "成功",
            "订单",
            "交易",
            "关闭",
            "详情",
            "查看",
            "物流",
            "评价",
            "打单",
            "双方已评",
          ];
          for (const t of e) {
            const e = t.textContent.trim();
            if (a.some((t) => e.includes(t))) {
              continue;
            }
            const i = e.match(
              /([a-zA-Z0-9\u4e00-\u9fff]{1,10}\*{1,10}[a-zA-Z0-9\u4e00-\u9fff]*)/g,
            );
            if (i && i.length > 0) {
              for (const t of i) {
                if (t.length >= 2 && t.length <= 20) {
                  o = t;
                  s = "表格星号用户名";
                  break;
                }
              }
              if (o) {
                break;
              }
            }
            if (
              !o &&
              e.length >= 2 &&
              e.length <= 20 &&
              !/^\d+$/.test(e) &&
              /^[a-zA-Z0-9\u4e00-\u9fff_*-]+$/.test(e)
            ) {
              const i = Array.from(t.parentNode.children).indexOf(t);
              if (i <= 3 && !a.some((t) => e.includes(t))) {
                o = e;
                s = `表格第${i + 1}列`;
                break;
              }
            }
          }
        }
        if (!o) {
          const t = a.match(
            /([a-zA-Z0-9\u4e00-\u9fff]{1,10}\*{1,10}[a-zA-Z0-9\u4e00-\u9fff]*)/g,
          );
          if (t && t.length > 0) {
            const e = t.sort((t, e) => t.length - e.length)[0];
            if (e.length >= 2 && e.length <= 20) {
              o = e;
              s = "文本星号用户名";
            }
          }
          if (!o) {
            const t = a
              .split(/[\s\t\n，。；！？|\u00A0]+/)
              .map((t) => t.trim())
              .filter(
                (t) => t.length >= 2 && t.length <= 20 && !/^\d+$/.test(t),
              );
            const e = [
              "订单",
              "金额",
              "商品",
              "数量",
              "状态",
              "打开",
              "售后",
              "入口",
              "补差价",
              "退款",
              "成功",
              "交易",
              "关闭",
              "详情",
              "查看",
              "物流",
              "评价",
              "打单",
              "双方已评",
              "创建时间",
              "旺旺在线",
              "号码保护",
              "含快递",
              "含平邮",
            ];
            for (const a of t) {
              if (
                /^[a-zA-Z0-9\u4e00-\u9fff_*-]{2,20}$/.test(a) &&
                !e.some((t) => a.includes(t))
              ) {
                o = a;
                s = "表格智能分析";
                break;
              }
            }
          }
        }
        if (!n) {
          n = `TABLE_${Date.now()}_${String(e).padStart(3, "0")}`;
          r = "表格自动生成";
        }
        if (!o) {
          o = `表格买家_${n.slice(-6)}`;
          s = "表格自动生成";
        }
        return {
          nickname: o,
          order_id: n,
        };
      } catch (i) {
        const t = `TABLE_ERROR_${Date.now()}_${e}`;
        return {
          nickname: `异常表格买家_${String(e).padStart(3, "0")}`,
          order_id: t,
        };
      }
    },
    async initNicknameCache() {
      return new Promise((t, e) => {
        const a = indexedDB.open("NicknameCache", 1);
        a.onerror = () => {
          e(a.error);
        };
        a.onsuccess = () => {
          this.nicknameDB = a.result;
          t(this.nicknameDB);
        };
        a.onupgradeneeded = (t) => {
          const e = t.target.result;
          const a = e.createObjectStore("nicknames", {
            keyPath: "encryptUid",
          });
          a.createIndex("dataNick", "dataNick", {
            unique: false,
          });
          a.createIndex("timestamp", "timestamp", {
            unique: false,
          });
        };
      });
    },
    async getNicknameFromCache(t) {
      try {
        if (!this.nicknameDB) {
          await this.initNicknameCache();
        }
        const e = this.nicknameDB.transaction(["nicknames"], "readonly");
        const a = e.objectStore("nicknames");
        return new Promise((e, i) => {
          const n = a.get(t);
          n.onsuccess = () => {
            const a = n.result;
            if (a) {
              const i = Date.now() - a.timestamp;
              const n = 86400000;
              if (i < n) {
                e(a.realNickname);
              } else {
                this.removeNicknameFromCache(t);
                e(null);
              }
            } else {
              e(null);
            }
          };
          n.onerror = () => {
            e(null);
          };
        });
      } catch (e) {
        return null;
      }
    },
    async saveNicknameToCache(t, e, a) {
      try {
        if (!this.nicknameDB) {
          await this.initNicknameCache();
        }
        const i = this.nicknameDB.transaction(["nicknames"], "readwrite");
        const n = i.objectStore("nicknames");
        const o = {
          encryptUid: e,
          dataNick: t,
          realNickname: a,
          timestamp: Date.now(),
        };
        return new Promise((t, e) => {
          const a = n.put(o);
          a.onsuccess = () => {
            t();
          };
          a.onerror = () => {
            e(a.error);
          };
        });
      } catch (i) {}
    },
    async removeNicknameFromCache(t) {
      try {
        if (!this.nicknameDB) {
          return;
        }
        const e = this.nicknameDB.transaction(["nicknames"], "readwrite");
        const a = e.objectStore("nicknames");
        a.delete(t);
      } catch (e) {}
    },
    async getRealNickname(t, e, a, i) {
      const n = await this.getNicknameFromCache(e);
      if (n) {
        return n;
      }
      try {
        const n = this.getTCookieValue();
        const o = this.getShopFromId();
        const r = i || {
          x: 500,
          y: 400,
        };
        if (!n) {
          throw new Error("未找到t参数(cookie)");
        }
        if (!o) {
          throw new Error("未找到店铺fromId");
        }
        const s = `https://dispatch.taobao.com/getRealCid.aw?fromurl=myseller.taobao.com/home.htm/trade-platform/tp/sold&t=${n}&toId=cntaobao${t}&charset=utf-8&clientX=${r.x}&clientY=${r.y}&fromId=${o}&scene=&toRole=&source=light&client=false&encryptToUid=${e}&bizType=0&bizDomain=taobao&pageSource=qianniuTpSold&appKey=&sceneParam=${encodeURIComponent(a || '{"toRole": "","bizRef": "qianniuTpSold"}')}`;
        const c = await new Promise((t, e) => {
          (0, C.zJ)({
            type: "http_data",
            data: {
              requestUrl: s,
            },
            fun: (a) => {
              let i = null;
              if (a.result && a.result.result) {
                i = a.result.result;
              } else if (a.result && typeof a.result === "string") {
                i = a.result;
              } else if (a && typeof a === "string") {
                i = a;
              } else if (a.data) {
                i = a.data;
              }
              if (i) {
                t(i);
              } else {
                e(new Error("淘宝接口无响应数据"));
              }
            },
          });
        });
        const d = c.match(/realcid='cntaobao([^']+)'/i);
        if (d && d[1]) {
          const a = d[1];
          await this.saveNicknameToCache(t, e, a);
          return a;
        }
        {
          const a = c.match(/realcid='([^']+)'/i);
          if (a && a[1]) {
            const i = a[1];
            const n = i.replace(/^cntaobao/i, "");
            await this.saveNicknameToCache(t, e, n);
            return n;
          }
          throw new Error("淘宝接口返回格式异常");
        }
      } catch (r) {}
      try {
        const a = await new Promise((t, a) => {
          (0, o.apiGet)(
            "/plugin/check/getNickData",
            {
              nick: e,
            },
            (e) => {
              if (e.code === 0 && e.state === true && e.data) {
                t(e.data);
              } else {
                a(new Error(e.msg || "后台接口返回失败"));
              }
            },
          );
        });
        if (a && a.trim()) {
          await this.saveNicknameToCache(t, e, a.trim());
          return a.trim();
        }
        throw new Error("后台接口返回空昵称");
      } catch (r) {}
      throw new Error("所有接口都失败");
    },
    getTCookieValue() {
      try {
        const t = document.cookie.split(";");
        for (const e of t) {
          const [t, a] = e.trim().split("=");
          if (t === "t") {
            return a;
          }
        }
        return null;
      } catch (t) {
        return null;
      }
    },
    getShopFromId() {
      try {
        const t = document.querySelectorAll("[data-from-id], [fromid]");
        for (const i of t) {
          const t = i.getAttribute("data-from-id") || i.getAttribute("fromid");
          if (t && t.startsWith("cntaobao")) {
            return t;
          }
        }
        const e = window.location.href.match(/seller[_-]?id=(\d+)/i);
        if (e && e[1]) {
          const t = `cntaobao${e[1]}`;
          return t;
        }
        const a = "cntaobao挪威三文鱼批发16760";
        return a;
      } catch (t) {
        return "cntaobao挪威三文鱼批发16760";
      }
    },
    getRiskLevelText(t) {
      const e = {
        0: "正常",
        1: "低风险",
        2: "中风险",
        3: "高风险",
      };
      return e[t] || "未知";
    },
    async callBatchDetectionAPI(t) {
      return new Promise((e, a) => {
        const i = JSON.stringify(t);
        (0, o.apiPost)(
          "/plugin/check/batch",
          {
            shop_id: this.shopStatus.shopId,
            orders: i,
          },
          (i) => {
            if (i.code === 0) {
              const a = i.data || {};
              if (!a.results) {
                const e = t.map((t, e) => ({
                  nickname: t.buyer_nick || t.nickname || `用户${e + 1}`,
                  buyer_nick: t.buyer_nick || t.nickname || `用户${e + 1}`,
                  order_id:
                    t.order_no || t.order_id || `order_${Date.now()}_${e}`,
                  success: true,
                  risk_level: 0,
                  risk_score: 85,
                  risk_level_text: "正常",
                  risk_detail: "检测正常，未发现风险行为",
                  shipping_advice: "建议正常发货",
                  from_cache: false,
                  check_time: new Date(),
                  risk_tags: [],
                }));
                a.results = e;
                a.summary = {
                  total_orders: t.length,
                  success_count: t.length,
                  fail_count: 0,
                  cache_hit_count: 0,
                  new_detection_count: t.length,
                  success_rate: "100%",
                };
              }
              e(a);
            } else {
              const t = i.msg || "批量检测失败";
              a(new Error(t));
            }
          },
        );
      });
    },
    processBatchResults(t) {
      try {
        const e = t.results || [];
        let a = 0;
        let i = 0;
        let n = 0;
        let o = 0;
        let r = 0;
        e.forEach((t, e) => {
          if (t.order_id && t.risk_level !== undefined) {
            if (t.risk_score === undefined || t.risk_score === null) {
              const e = {
                0: 85,
                1: 65,
                2: 45,
                3: 25,
              };
              t.risk_score = e[t.risk_level] || 50;
            }
            if (!t.buyer_nick && t.nickname) {
              t.buyer_nick = t.nickname;
            }
            t.shipping_advice ||= this.getShippingAdvice(t.risk_level);
            this.detectionResults[t.order_id] = t;
            this.updateOrderPanelResult(t.order_id, t);
            switch (t.risk_level) {
              case 0:
                i++;
                break;
              case 1:
                n++;
                break;
              case 2:
                o++;
                break;
              case 3:
                r++;
                break;
            }
            a++;
          } else if (t.error || t.message || t.msg) {
            if (!t.error && !t.message) {
              t.msg;
            }
          }
        });
        this.pageStats.detectedOrders = a;
        this.pageStats.normalOrders = i;
        this.pageStats.lowRiskOrders = n;
        this.pageStats.mediumRiskOrders = o;
        this.pageStats.highRiskOrders = r;
        const s = e.length;
        const c = a;
        const d = s - c;
        t.summary = {
          total_orders: s,
          success_count: c,
          fail_count: d,
          cache_hit_count: 0,
          new_detection_count: c,
          success_rate: s > 0 ? Math.round((c / s) * 100) + "%" : "0%",
        };
      } catch (e) {}
    },
    highlightOrderInPage(t, e, a = {}) {
      const i = {
        0: "#52c41a",
        1: "#faad14",
        2: "#fa8c16",
        3: "#f5222d",
      };
      const n = document.querySelectorAll(".next-table-row");
      let o = null;
      for (const r of n) {
        if (r.innerHTML.includes(t) || r.innerHTML.includes("订单号：" + t)) {
          o = r;
          break;
        }
      }
      if (o) {
        const n = o.nextElementSibling?.querySelector(".zgcc-o-item");
        if (n) {
          n.closest("tr").remove();
        }
        const r = this.createDetectionResultRow(t, e, a);
        o.insertAdjacentHTML("afterend", r);
        const s = i[e] || "#d9d9d9";
        o.style.borderLeft = `4px solid ${s}`;
        o.style.backgroundColor = `${s}15`;
      }
    },
    createUnifiedDetectionPanel(t, e, a = {}) {
      const i = {
        0: {
          text: "正常",
          color: "#52c41a",
          advice: "可发货",
        },
        1: {
          text: "低风险",
          color: "#fa8c16",
          advice: "需核实",
        },
        2: {
          text: "中风险",
          color: "#ff4d4f",
          advice: "建议拒绝",
        },
        3: {
          text: "高风险",
          color: "#f5222d",
          advice: "拒绝发货",
        },
      };
      const n = i[e] || i[0];
      const o =
        this.appLogo ||
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjMzMzIi8+Cjwvc3ZnPg==";
      let r = "无";
      if (a.risk_tags && Array.isArray(a.risk_tags)) {
        const t = a.risk_tags.map((t) => t.name || t.id).filter(Boolean);
        r = t.length > 0 ? t.slice(0, 2).join("、") : "无";
        if (t.length > 2) {
          r += "...";
        }
      }
      const s = (a.nickname || a.buyer_nick || "获取中...").slice(0, 12);
      const c = a.risk_score !== undefined ? a.risk_score : 0;
      let d = a.risk_detail || a.msg || "暂无详情";
      if (d.length > 30) {
        d = d.substring(0, 30) + "...";
      }
      let l = a.buyer_address || "未获取";
      if (l.length > 25) {
        l = l.substring(0, 25) + "...";
      }
      const p = document.createElement("div");
      p.className = "zgcc-order-detection-panel";
      p.setAttribute("data-order-id", t);
      p.innerHTML = `\n        <div class="zgcc-panel-content" style="\n          display: flex !important;\n          flex-direction: column !important;\n          background: linear-gradient(135deg, #f0f8ff 0%, #e6f3ff 100%) !important;\n          border: 1px solid #d1d5db !important;\n          border-left: 4px solid ${n.color} !important;\n          border-radius: 6px !important;\n          margin: 4px 0 !important;\n          padding: 8px 12px !important;\n          font-size: 12px !important;\n          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;\n          box-shadow: 0 1px 4px rgba(0,0,0,0.08) !important;\n          gap: 6px !important;\n          text-align: left !important;\n        ">\n          \x3c!-- 主信息行 --\x3e\n          <div style="\n            display: flex !important;\n            align-items: center !important;\n            gap: 12px !important;\n            justify-content: flex-start !important;\n            text-align: left !important;\n          ">\n            \x3c!-- 品牌图标和风险等级 --\x3e\n            <div style="display: flex !important; align-items: center !important; gap: 6px !important; flex-shrink: 0 !important;">\n              <div style="\n                width: 16px !important;\n                height: 16px !important;\n                border-radius: 3px !important;\n                overflow: hidden !important;\n              ">\n                ${this.appLogo ? `<img src="${o}" style="width: 100% !important; height: 100% !important; object-fit: cover !important;" alt="${this.appName}" />` : '<div style="width: 100%; height: 100%; background: #1890ff; display: flex; align-items: center; justify-content: center; color: white; font-size: 8px; font-weight: bold;">盾</div>'}\n              </div>\n              <div style="\n                background: ${n.color} !important;\n                color: white !important;\n                padding: 3px 8px !important;\n                border-radius: 10px !important;\n                font-size: 11px !important;\n                font-weight: 600 !important;\n                white-space: nowrap !important;\n              ">\n                ${n.text}\n              </div>\n              ${a.from_cache ? '<span style="color: #999 !important; font-size: 9px !important; background: #f5f5f5 !important; padding: 1px 4px !important; border-radius: 6px !important;">缓存</span>' : ""}\n            </div>\n\n            \x3c!-- 风险评分 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #999 !important; font-size: 10px !important;">评分:</span>\n              <span style="\n                color: ${c >= 80 ? "#52c41a" : c >= 60 ? "#faad14" : c >= 40 ? "#fa8c16" : "#f5222d"} !important; \n                font-size: 11px !important; \n                font-weight: 600 !important;\n              ">\n                ${c}分\n              </span>\n            </div>\n\n            \x3c!-- 账号昵称 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              min-width: 80px !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #999 !important; font-size: 10px !important; white-space: nowrap !important;">昵称:</span>\n              <span style="color: #333 !important; font-size: 11px !important; font-weight: 500 !important; max-width: 100px !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;" title="${s}">\n                ${s}\n              </span>\n            </div>\n\n            \x3c!-- 风险标签 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              min-width: 60px !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #999 !important; font-size: 10px !important; white-space: nowrap !important;">标签:</span>\n              <span style="color: ${r === "无" ? "#52c41a" : "#fa8c16"} !important; font-size: 11px !important; font-weight: 500 !important; max-width: 80px !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;" title="${r}">\n                ${r}\n              </span>\n            </div>\n\n            \x3c!-- 发货建议 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #999 !important; font-size: 10px !important; white-space: nowrap !important;">建议:</span>\n              <span style="color: ${n.color} !important; font-size: 11px !important; font-weight: 600 !important; white-space: nowrap !important;">\n                ${n.advice}\n              </span>\n            </div>\n\n            \x3c!-- 订单ID --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              margin-left: auto !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #ccc !important; font-size: 10px !important; white-space: nowrap !important;">ID: ${t.slice(-6)}</span>\n            </div>\n          </div>\n\n          \x3c!-- 详细信息行 --\x3e\n          <div style="\n            display: flex !important;\n            align-items: center !important;\n            gap: 16px !important;\n            padding-top: 4px !important;\n            border-top: 1px solid rgba(0,0,0,0.08) !important;\n            font-size: 10px !important;\n            color: #666 !important;\n            justify-content: flex-start !important;\n            text-align: left !important;\n          ">\n            \x3c!-- 风险详情 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              flex: 1 !important;\n            ">\n              <span style="color: #999 !important; white-space: nowrap !important;">详情:</span>\n              <span style="color: #333 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;" title="${a.risk_detail || a.msg || "暂无详情"}">\n                ${d}\n              </span>\n            </div>\n\n            \x3c!-- 收货地址 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              max-width: 200px !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #999 !important; white-space: nowrap !important;">地址:</span>\n              <span style="color: #333 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important;" title="${a.buyer_address || "未获取"}">\n                ${l}\n              </span>\n            </div>\n\n            \x3c!-- 检测时间 --\x3e\n            <div style="\n              display: flex !important;\n              align-items: center !important;\n              gap: 4px !important;\n              flex-shrink: 0 !important;\n            ">\n              <span style="color: #999 !important; white-space: nowrap !important;">检测:</span>\n              <span style="color: #333 !important; white-space: nowrap !important;">\n                ${new Date().toLocaleTimeString(
        "zh-CN",
        {
          hour: "2-digit",
          minute: "2-digit",
        },
      )}\n              </span>\n            </div>\n          </div>\n        </div>\n      `;
      return p;
    },
    createDetectionResultRow(t, e, a = {}) {
      const i = this.createUnifiedDetectionPanel(t, e, a);
      return `\n        <tr style="background: transparent !important;">\n          <td colspan="8" style="padding: 8px !important; text-align: left !important;">\n            ${i.outerHTML}\n          </td>\n        </tr>\n      `;
    },
    async refreshStatistics() {
      if (this.shopStatus.bound && this.shopStatus.shopId) {
        this.loading.statistics = true;
        try {
          (0, o.apiGet)(
            "/plugin/check/statistics",
            {
              shop_id: this.shopStatus.shopId,
              days: this.selectedDays,
            },
            (t) => {
              if (t.code === 0) {
                this.statistics = t.data || {};
                this.showTrendChart =
                  (this.statistics.total_detections || 0) > 10;
              } else {
                this.$message.error(t.msg || "获取统计数据失败");
              }
            },
          );
        } catch (t) {
        } finally {
          this.loading.statistics = false;
        }
      }
    },
    async exportStatistics() {
      const t = await this.checkLoginStatus();
      if (!t) {
        this.$message.warning("请先登录后使用导出功能");
        this.handleLogin();
        return;
      }
      if (this.statistics.total_detections) {
        try {
          const t = {
            导出时间: new Date().toLocaleString(),
            统计周期: `${this.selectedDays}天`,
            店铺信息: {
              店铺ID: this.shopStatus.shopId,
              店铺名称: this.shopStatus.shopName,
            },
            统计摘要: {
              总检测数: this.statistics.total_detections,
              安全订单: this.statistics.safe_orders,
              风险订单: this.statistics.risk_orders,
              风险率: this.riskRate + "%",
              检测效率: "100%",
            },
            风险分布: {
              低风险: this.statistics.low_risk_orders || 0,
              中风险: this.statistics.medium_risk_orders || 0,
              高风险: this.statistics.high_risk_orders || 0,
            },
          };
          const e = JSON.stringify(t, null, 2);
          const a = new Blob([e], {
            type: "application/json;charset=utf-8",
          });
          const i = URL.createObjectURL(a);
          const n = document.createElement("a");
          n.href = i;
          n.download = `检测统计_${this.shopStatus.shopName || this.shopStatus.shopId}_${this.selectedDays}天_${new Date().getTime()}.json`;
          document.body.appendChild(n);
          n.click();
          document.body.removeChild(n);
          URL.revokeObjectURL(i);
          this.$message.success("统计数据导出成功");
        } catch (e) {
          this.$message.error("导出失败");
        }
      } else {
        this.$message.warning("没有统计数据可以导出");
      }
    },
    async exportResults() {
      const t = await this.checkLoginStatus();
      if (!t) {
        this.$message.warning("请先登录后使用导出功能");
        this.handleLogin();
        return;
      }
      if (!this.lastDetectionResult) {
        this.$message.warning("暂无检测结果可导出");
        return;
      }
      const e = {
        导出时间: new Date().toLocaleString(),
        店铺信息: {
          店铺ID: this.shopStatus.shopId,
          店铺名称: this.shopStatus.shopName,
        },
        检测摘要: this.lastDetectionResult,
        检测结果: this.detectionResults,
      };
      const a = JSON.stringify(e, null, 2);
      const i = new Blob([a], {
        type: "application/json;charset=utf-8",
      });
      const n = URL.createObjectURL(i);
      const o = document.createElement("a");
      o.href = n;
      o.download = `检测结果_${this.shopStatus.shopName || this.shopStatus.shopId}_${new Date().getTime()}.json`;
      document.body.appendChild(o);
      o.click();
      document.body.removeChild(o);
      URL.revokeObjectURL(n);
      this.$message.success("检测结果导出成功");
    },
    showVipPurchase() {
      A("check_panel_vip_purchase");
      this.vipPurchaseVisible = true;
    },
    onVipPurchaseSuccess() {
      this.vipPurchaseVisible = false;
      this.checkShopStatus(true);
    },
  },
  components: {
    VipPurchasePanel: L,
    UserInfo: z,
    DetectionRecordsDialog: F,
    ReportDialog: G,
  },
};
var K = J;
require("./2148.js");
require("./6584.js");
var Q = (0, m.A)(K, i, n, false, null, "621d4977", null);
var Z = Q.exports;

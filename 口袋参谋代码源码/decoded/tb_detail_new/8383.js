require.d(exports, {
  A: function () {
    return h;
  },
});
function i() {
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
                                    staticClass: "uc-username-row",
                                  },
                                  [
                                    e(
                                      "span",
                                      {
                                        staticClass: "uc-username",
                                      },
                                      [t._v(t._s(t.displayName))],
                                    ),
                                    t.userInfo.is_enterprise_sub_account
                                      ? e(
                                          "span",
                                          {
                                            staticClass: "uc-sub-user-badge",
                                            attrs: {
                                              title:
                                                "企业子账号，权益来自主账号",
                                            },
                                          },
                                          [t._v("子账号")],
                                        )
                                      : t._e(),
                                  ],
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
                      t._l(t.visibleTabs, function (s) {
                        return e(
                          "button",
                          {
                            key: s.key,
                            staticClass: "uc-tab-btn",
                            class: {
                              active: t.activeTab === s.key,
                            },
                            on: {
                              click: function (e) {
                                t.activeTab = s.key;
                              },
                            },
                          },
                          [t._v(t._s(s.label))],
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
                                        t._l(t.benefits, function (s, i) {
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
                                                      t._v(t._s(s.id) + " "),
                                                      s.category
                                                        ? e(
                                                            "span",
                                                            {
                                                              staticClass:
                                                                "uc-benefit-cat",
                                                            },
                                                            [
                                                              t._v(
                                                                t._s(
                                                                  s.category,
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
                                                    [t._v(t._s(s.name))],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "uc-benefit-tags",
                                                    },
                                                    t._l(
                                                      s.tags,
                                                      function (s, i) {
                                                        return e(
                                                          "span",
                                                          {
                                                            key: i,
                                                            staticClass:
                                                              "uc-tag",
                                                            style: {
                                                              background: s.bg,
                                                              color: s.color,
                                                            },
                                                          },
                                                          [t._v(t._s(s.label))],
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
                                                        background: s.typeBg,
                                                        color: s.typeColor,
                                                      },
                                                    },
                                                    [t._v(t._s(s.type))],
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
                                                      class: s.statusActive
                                                        ? "status-active"
                                                        : "status-invalid",
                                                    },
                                                    [
                                                      e("i", {
                                                        class: s.statusActive
                                                          ? "el-icon-check"
                                                          : "el-icon-close",
                                                      }),
                                                      t._v(
                                                        " " +
                                                          t._s(s.statusLabel) +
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
                                                          t._s(s.remainValue),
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
                                                            t._s(s.remainUnit),
                                                        ),
                                                      ],
                                                    ),
                                                  ]),
                                                  s.remainTotal
                                                    ? e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "uc-remain-total",
                                                        },
                                                        [
                                                          t._v(
                                                            t._s(s.remainTotal),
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
                                                      t._s(s.periodStart) +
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
                                                      t._s(s.periodEnd) +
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
                                                  s.daysLeftType === "ok"
                                                    ? e(
                                                        "span",
                                                        {
                                                          staticClass:
                                                            "uc-days ok",
                                                        },
                                                        [
                                                          t._v(
                                                            "剩余" +
                                                              t._s(s.daysLeft) +
                                                              "天",
                                                          ),
                                                        ],
                                                      )
                                                    : s.daysLeftType ===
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
                                                                  s.daysLeft,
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
                                                          !s.statusActive,
                                                      },
                                                      attrs: {
                                                        disabled:
                                                          !s.statusActive,
                                                      },
                                                      on: {
                                                        click: function (e) {
                                                          return t.openUrl(
                                                            s.url,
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
                                      t._l(t.memberships, function (s, i) {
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
                                                  background: s.gradient,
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
                                                          [t._v(t._s(s.icon))],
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
                                                        [t._v(t._s(s.name))],
                                                      ),
                                                      e(
                                                        "div",
                                                        {
                                                          staticClass:
                                                            "uc-member-type-txt",
                                                        },
                                                        [t._v(t._s(s.type))],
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
                                                            s.status ===
                                                            "expiring",
                                                        },
                                                      },
                                                      [
                                                        t._v(
                                                          t._s(
                                                            s.status === "none"
                                                              ? "—"
                                                              : s.daysLeft,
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
                                                            s.status === "none"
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
                                                        class: s.status,
                                                      },
                                                      [
                                                        e("span", {
                                                          staticClass:
                                                            "uc-status-dot",
                                                        }),
                                                        t._v(
                                                          " " +
                                                            t._s(
                                                              s.statusLabel,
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
                                                          t._v(t._s(s.type)),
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
                                                            t._s(s.startDate),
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
                                                          t._v(t._s(s.endDate)),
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
                                                      background: s.gradient,
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.openUrl(s.url);
                                                      },
                                                    },
                                                  },
                                                  [
                                                    t._v(
                                                      t._s(
                                                        s.status === "none"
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
                                  t._l(t.displayedNotices, function (s, i) {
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
                                                  [t._v(t._s(s.date))],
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
                                                      "版本 " + t._s(s.version),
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
                                              t._l(s.items, function (i, a) {
                                                return e(
                                                  "div",
                                                  {
                                                    key: a,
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
                                                        a < s.items.length - 1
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
                                                            function (s, i) {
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
                                                                    t._s(s) +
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
                                    t._l(t.navGroups, function (s, i) {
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
                                                  color: s.color,
                                                  background: s.bgColor,
                                                  borderBottomColor: s.color,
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
                                            class: s.icon,
                                            style:
                                              t.activePlatform === i
                                                ? {
                                                    color: s.color,
                                                  }
                                                : {},
                                          }),
                                          t._v(" " + t._s(s.platform) + " "),
                                          e(
                                            "span",
                                            {
                                              staticClass: "uc-platform-count",
                                              style:
                                                t.activePlatform === i
                                                  ? {
                                                      background: s.color,
                                                      color: "#fff",
                                                    }
                                                  : {},
                                            },
                                            [t._v(t._s(s.items.length))],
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
                                              function (s, i) {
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
                                                        return t.openToolUrl(s);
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
                                                                  t._s(s.name),
                                                                ),
                                                              ],
                                                            ),
                                                            s.tag
                                                              ? e(
                                                                  "span",
                                                                  {
                                                                    staticClass:
                                                                      "uc-tool-tag",
                                                                    style:
                                                                      t.getTagStyle(
                                                                        s.tagColor,
                                                                      ),
                                                                  },
                                                                  [
                                                                    t._v(
                                                                      t._s(
                                                                        s.tag,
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
                                                          [t._v(t._s(s.desc))],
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
var a = [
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
require("./4114.js");
var o = require("./898.js");
var n = require("./491.js");
var r = require("./4335.js");
var l = require("./8287.js");
var c = {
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
    visibleTabs() {
      if (this.userInfo.is_enterprise_sub_account) {
        return this.tabs.filter((t) => t.key !== "membership");
      } else {
        return this.tabs;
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
    },
    async loadUserInfo() {
      try {
        if (!(0, o.isLoggedIn)()) {
          this.userInfo = {};
          return;
        }
        (0, n.Vg)("/plugin/api/user/info", {}, (t) => {
          if (t.code === 0 && t.data) {
            this.userInfo = t.data;
          } else {
            const t = (0, o.getUserInfo)();
            this.userInfo = t || {};
          }
          if (
            this.userInfo.is_enterprise_sub_account &&
            this.activeTab === "membership"
          ) {
            this.activeTab = "benefits";
          }
          if (this.officialWebsite) {
            this.inviteUrl =
              this.officialWebsite +
              "/?inviteCode=" +
              (this.userInfo.invitation_code || "");
          }
          this.loadInviteInfo();
          if (this.userInfo.is_enterprise_sub_account) {
            this.membershipLoading = false;
          } else {
            this.loadMemberships();
          }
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
          (0, n.Vg)("/plugin/api/longin/out_login", {}, () => {});
          (0, o.logout)();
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
      (0, n.Vg)("/plugin/api/vipCenter/getUserBenefits", {}, (t) => {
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
        enterprise: "企业会员",
      };
      const s = {
        trial: "#f3f4f6",
        monthly: "#dbeafe",
        quarterly: "#e0e7ff",
        half_yearly: "#f3e8ff",
        yearly: "#ffedd5",
        gift: "#fef9c3",
        traffic: "#dcfce7",
        enterprise: "#cffafe",
      };
      const i = {
        trial: "#6b7280",
        monthly: "#1d4ed8",
        quarterly: "#4338ca",
        half_yearly: "#7c3aed",
        yearly: "#c2410c",
        gift: "#a16207",
        traffic: "#15803d",
        enterprise: "#0e7490",
      };
      const a = Date.now();
      const o = t.endTime ? new Date(t.endTime).getTime() : 0;
      const n = o ? Math.ceil((o - a) / 86400000) : 0;
      let r = "warning";
      if (n > 7) {
        r = "ok";
      }
      if (n <= 0) {
        r = "expired";
      }
      const l = t.packageType === "traffic" || t.packageType === "gift";
      const c =
        t.packageType === "enterprise" ||
        t.scopeLevel === "enterprise_domain" ||
        t.benefitType === "enterprise";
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
      if (c) {
        d.push({
          label: "企业会员",
          bg: "#cffafe",
          color: "#0e7490",
        });
      }
      return {
        id: "#" + t.id,
        category: t.domainName || "",
        name: t.fullName || t.moduleName || "—",
        tags: d,
        type: c
          ? t.enterprisePackageName || e.enterprise
          : e[t.packageType] || t.packageType,
        typeBg: c ? s.enterprise : s[t.packageType] || "#f3f4f6",
        typeColor: c ? i.enterprise : i[t.packageType] || "#6b7280",
        statusActive: true,
        statusLabel: "有效",
        remainValue: String(
          l ? (t.remainingTimes ?? 0) : (t.durationDays ?? "—"),
        ),
        remainUnit: l ? "次" : "天",
        remainTotal: l ? "共" + (t.totalTimes || 0) + "次" : "",
        periodStart: t.startTime
          ? new Date(t.startTime).toLocaleDateString("zh-CN")
          : "—",
        periodEnd: t.endTime
          ? new Date(t.endTime).toLocaleDateString("zh-CN")
          : "—",
        daysLeft: Math.max(n, 0),
        daysLeftType: r,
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
      if (this.userInfo && this.userInfo.is_enterprise_sub_account) {
        this.membershipLoading = false;
        return;
      }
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
      (0, n.Vg)("/plugin/api/vipCenter/getMembershipInfo", {}, (s) => {
        if (
          s.code === 0 &&
          s.data &&
          s.data.memberships &&
          s.data.memberships.length > 0
        ) {
          this.memberships = s.data.memberships.map((s) => ({
            ...s,
            gradient: t[s.key] || t.cjVip,
            statusLabel: e[s.status] || "未知",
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
      (0, n.Vg)("/plugin/api/vipCenter/getInviteInfo", {}, (t) => {
        if (t.code === 0 && t.data) {
          const e = t.data.inviteCode || "";
          if (e && this.officialWebsite) {
            this.inviteUrl = this.officialWebsite + "/?inviteCode=" + e;
          }
        }
      });
    },
    loadUpdateNotices() {
      (0, n.Vg)("/plugin/api/index/getUpdateNotices", {}, (t) => {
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
      (0, n.Vg)("/plugin/api/index/getPluginFeatures", {}, (t) => {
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
        await r.Ay.load();
        this.appConfig = {
          titleName: r.Ay.titleName || "电商工具网",
          pluginName: r.Ay.pluginName || "工具插件",
          agentUrl: r.Ay.agentUrl || "",
          titleIcon: r.Ay.titleIcon || "",
          kfImg: r.Ay.kfImg || "",
          agentLogo: r.Ay.agentLogo || "",
        };
        const t = r.Ay.get("data", {});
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
      (0, l.zJ)({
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
var d = c;
var u = require("./845.js");
var p = (0, u.A)(d, i, a, false, null, "2ab9a198", null);
var h = p.exports;

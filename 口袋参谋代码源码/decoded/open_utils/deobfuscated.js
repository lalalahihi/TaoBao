(function () {
  var t = {
    845: function (t, e, n) {
      "use strict";

      function o(t, e, n, o, i, a, r, s) {
        var c;
        var d = typeof t === "function" ? t.options : t;
        if (e) {
          d.render = e;
          d.staticRenderFns = n;
          d._compiled = true;
        }
        if (o) {
          d.functional = true;
        }
        if (a) {
          d._scopeId = "data-v-" + a;
        }
        if (r) {
          c = function (t) {
            t =
              t ||
              (this.$vnode && this.$vnode.ssrContext) ||
              (this.parent &&
                this.parent.$vnode &&
                this.parent.$vnode.ssrContext);
            if (!t && typeof __VUE_SSR_CONTEXT__ !== "undefined") {
              t = __VUE_SSR_CONTEXT__;
            }
            if (i) {
              i.call(this, t);
            }
            if (t && t._registeredComponents) {
              t._registeredComponents.add(r);
            }
          };
          d._ssrRegister = c;
        } else if (i) {
          c = s
            ? function () {
                i.call(
                  this,
                  (d.functional ? this.parent : this).$root.$options.shadowRoot,
                );
              }
            : i;
        }
        if (c) {
          if (d.functional) {
            d._injectStyles = c;
            var l = d.render;
            d.render = function (t, e) {
              c.call(e);
              return l(t, e);
            };
          } else {
            var p = d.beforeCreate;
            d.beforeCreate = p ? [].concat(p, c) : [c];
          }
        }
        return {
          exports: t,
          options: d,
        };
      }
      n.d(e, {
        A: function () {
          return o;
        },
      });
    },
    6806: function (t, e, n) {
      "use strict";

      n.r(e);
      n.d(e, {
        LoginComponent: function () {
          return m;
        },
        checkLoginStatus: function () {
          return E;
        },
        checkVipPermission: function () {
          return L;
        },
        clearUserInfo: function () {
          return A;
        },
        default: function () {
          return h;
        },
        executeWithLogin: function () {
          return V;
        },
        executeWithVip: function () {
          return z;
        },
        getLoginDialogState: function () {
          return W;
        },
        getTokenSync: function () {
          return C;
        },
        getUserInfo: function () {
          return v;
        },
        getUserToken: function () {
          return x;
        },
        getUserVipState: function () {
          return k;
        },
        isCjLogin: function () {
          return $;
        },
        isLoggedIn: function () {
          return b;
        },
        isLoginCheck: function () {
          return y;
        },
        isVipUser: function () {
          return _;
        },
        logout: function () {
          return U;
        },
        requireLoginCheck: function () {
          return j;
        },
        requireVipCheck: function () {
          return M;
        },
        resetLoginCheckFlag: function () {
          return R;
        },
        resetLoginDialogState: function () {
          return D;
        },
        saveUserInfo: function () {
          return S;
        },
        showApiLoginDialog: function () {
          return B;
        },
        watchLoginStatus: function () {
          return P;
        },
        withLoginCheck: function () {
          return N;
        },
        withVipCheck: function () {
          return O;
        },
      });
      n(4114);
      function o() {
        var t = this;
        var e = t._self._c;
        if (t.visible) {
          return e(
            "div",
            {
              attrs: {
                id: "loginApp-gg",
              },
            },
            [
              e(
                "div",
                {
                  staticClass: "login login-Kdcm",
                },
                [
                  e("i", {
                    staticClass: "el-icon-circle-close close",
                    on: {
                      click: function (e) {
                        return t.close();
                      },
                    },
                  }),
                  e("i", {
                    staticClass: "close-bg",
                  }),
                  t.isOpenWxggh
                    ? e(
                        "div",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: t.loginType == "number",
                              expression: "loginType == 'number'",
                            },
                          ],
                          staticClass: "tsk-view",
                        },
                        [
                          e("div", {
                            staticClass: "zfx",
                          }),
                          e("div", {
                            staticClass: "sjx",
                          }),
                          e(
                            "div",
                            {
                              staticClass: "sjx-text",
                              on: {
                                click: function (e) {
                                  t.loginType = "wx";
                                },
                              },
                            },
                            [t._v("微信扫码登陆")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "toggle",
                              on: {
                                click: function (e) {
                                  t.loginType = "wx";
                                },
                              },
                            },
                            [
                              e("img", {
                                staticStyle: {
                                  width: "100%",
                                  height: "100%",
                                },
                                attrs: {
                                  src:
                                    t.cdnHost + "/assets/kdcm/kdcm-wx-icon.png",
                                  alt: "",
                                },
                              }),
                            ],
                          ),
                        ],
                      )
                    : t._e(),
                  t.isOpenWxggh
                    ? e(
                        "div",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: t.loginType == "wx",
                              expression: "loginType == 'wx'",
                            },
                          ],
                          staticClass: "tsk-view",
                        },
                        [
                          e("div", {
                            staticClass: "zfx",
                          }),
                          e("div", {
                            staticClass: "sjx",
                          }),
                          e(
                            "div",
                            {
                              staticClass: "sjx-text",
                              on: {
                                click: function (e) {
                                  t.loginType = "number";
                                },
                              },
                            },
                            [t._v("账号密码登陆")],
                          ),
                          e(
                            "div",
                            {
                              staticClass: "toggle-pc",
                              on: {
                                click: function (e) {
                                  t.loginType = "number";
                                },
                              },
                            },
                            [
                              e("img", {
                                staticStyle: {
                                  width: "100%",
                                  height: "100%",
                                },
                                attrs: {
                                  src:
                                    t.cdnHost + "/assets/kdcm/kdcm-pc-icon.png",
                                  alt: "",
                                },
                              }),
                            ],
                          ),
                        ],
                      )
                    : t._e(),
                  e(
                    "div",
                    {
                      staticClass: "login-left",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "web-title",
                        },
                        [
                          t._v(
                            t._s(
                              t.appConfig.pluginName ||
                                t.appConfig.titleName ||
                                "电商工具",
                            ),
                          ),
                        ],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "web-text",
                        },
                        [t._v("插件支持TB、TM、PDD、JD、1688")],
                      ),
                      t._m(0),
                      e(
                        "div",
                        {
                          staticClass: "text-botton",
                          on: {
                            click: function (e) {
                              return t.openMoreFeatures();
                            },
                          },
                        },
                        [t._v("查看更多黑科技功能 >")],
                      ),
                    ],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "login-right",
                    },
                    [
                      t.loginType == "wx"
                        ? e(
                            "div",
                            {
                              staticClass: "account-number",
                            },
                            [
                              e(
                                "div",
                                {
                                  staticStyle: {
                                    display: "flex",
                                    "justify-content": "center",
                                  },
                                  attrs: {
                                    id: "loginWxApp-gg",
                                  },
                                },
                                [
                                  e("div", [
                                    t._m(1),
                                    e(
                                      "div",
                                      {
                                        staticClass: "qr-content",
                                        staticStyle: {
                                          "text-align": "center",
                                        },
                                      },
                                      [
                                        e("img", {
                                          staticClass: "wx-img-center",
                                          attrs: {
                                            src:
                                              t.cdnHost +
                                              "/assets/kdcm/kdcm-wx.png",
                                          },
                                        }),
                                        e("img", {
                                          staticStyle: {
                                            width: "100%",
                                            height: "100%",
                                          },
                                          attrs: {
                                            src: t.wxQrCode.qrCodeUrl,
                                          },
                                        }),
                                      ],
                                    ),
                                    t.isPastDue
                                      ? e(
                                          "div",
                                          {
                                            staticStyle: {
                                              color: "red",
                                              cursor: "pointer",
                                            },
                                            on: {
                                              click: function (e) {
                                                return t.getWxQrCode();
                                              },
                                            },
                                          },
                                          [t._v("二维码已过期，请点我刷新")],
                                        )
                                      : t._e(),
                                    e(
                                      "div",
                                      {
                                        staticStyle: {
                                          "text-align": "center",
                                        },
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticStyle: {
                                              "font-size": "20px",
                                              "font-family":
                                                "Avenir,Helvetica,Arial,sans-serif",
                                            },
                                          },
                                          [
                                            t._v(
                                              "欢迎使用" +
                                                t._s(
                                                  t.appConfig.titleName ||
                                                    t.appConfig.pluginName ||
                                                    "电商工具",
                                                ),
                                            ),
                                          ],
                                        ),
                                        e(
                                          "div",
                                          {
                                            staticClass: "btn-tip",
                                          },
                                          [
                                            t._v(
                                              "新用户请扫码，关注公众号完成注册",
                                            ),
                                          ],
                                        ),
                                        t._m(2),
                                      ],
                                    ),
                                  ]),
                                ],
                              ),
                            ],
                          )
                        : t.loginType == "number"
                          ? e(
                              "div",
                              {
                                key: "kdcm-" + t.forceUpdateKey,
                                staticClass: "account-number",
                              },
                              [
                                t.type == "login"
                                  ? e(
                                      "div",
                                      {
                                        key: "login-" + t.forceUpdateKey,
                                        staticClass: "login-right-kdcm",
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "van",
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "van-col",
                                                on: {
                                                  click: t.testSetData,
                                                },
                                              },
                                              [t._v("账号登陆")],
                                            ),
                                          ],
                                        ),
                                        e(
                                          "div",
                                          {
                                            staticClass: "account-number",
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "kdcm-input-row",
                                              },
                                              [
                                                e(
                                                  "el-input",
                                                  {
                                                    staticClass: "kdcm-input",
                                                    attrs: {
                                                      placeholder:
                                                        "请输入你的手机号码",
                                                      maxlength: "11",
                                                      size: "large",
                                                    },
                                                    nativeOn: {
                                                      keyup: function (e) {
                                                        if (
                                                          !e.type.indexOf(
                                                            "key",
                                                          ) &&
                                                          t._k(
                                                            e.keyCode,
                                                            "enter",
                                                            13,
                                                            e.key,
                                                            "Enter",
                                                          )
                                                        ) {
                                                          return null;
                                                        } else {
                                                          return t.login();
                                                        }
                                                      },
                                                    },
                                                    model: {
                                                      value: t.form.username,
                                                      callback: function (e) {
                                                        t.$set(
                                                          t.form,
                                                          "username",
                                                          e,
                                                        );
                                                      },
                                                      expression:
                                                        "form.username",
                                                    },
                                                  },
                                                  [
                                                    e("i", {
                                                      staticClass:
                                                        "el-icon-user",
                                                      attrs: {
                                                        slot: "prefix",
                                                      },
                                                      slot: "prefix",
                                                    }),
                                                  ],
                                                ),
                                              ],
                                              1,
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "kdcm-input-row",
                                              },
                                              [
                                                e(
                                                  "el-input",
                                                  {
                                                    staticClass: "kdcm-input",
                                                    attrs: {
                                                      type: "password",
                                                      placeholder:
                                                        "请输入你的密码",
                                                      size: "large",
                                                    },
                                                    nativeOn: {
                                                      keyup: function (e) {
                                                        if (
                                                          !e.type.indexOf(
                                                            "key",
                                                          ) &&
                                                          t._k(
                                                            e.keyCode,
                                                            "enter",
                                                            13,
                                                            e.key,
                                                            "Enter",
                                                          )
                                                        ) {
                                                          return null;
                                                        } else {
                                                          return t.login();
                                                        }
                                                      },
                                                    },
                                                    model: {
                                                      value: t.form.password,
                                                      callback: function (e) {
                                                        t.$set(
                                                          t.form,
                                                          "password",
                                                          e,
                                                        );
                                                      },
                                                      expression:
                                                        "form.password",
                                                    },
                                                  },
                                                  [
                                                    e("i", {
                                                      staticClass:
                                                        "el-icon-lock",
                                                      attrs: {
                                                        slot: "prefix",
                                                      },
                                                      slot: "prefix",
                                                    }),
                                                  ],
                                                ),
                                              ],
                                              1,
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "gg-flex-spb",
                                                staticStyle: {
                                                  "margin-top": "12px",
                                                },
                                              },
                                              [
                                                e(
                                                  "el-checkbox",
                                                  {
                                                    staticStyle: {
                                                      color: "#409eff",
                                                    },
                                                    model: {
                                                      value: t.checked,
                                                      callback: function (e) {
                                                        t.checked = e;
                                                      },
                                                      expression: "checked",
                                                    },
                                                  },
                                                  [
                                                    e(
                                                      "span",
                                                      {
                                                        staticStyle: {
                                                          "font-size": "14px",
                                                          color: "#A6A9AD",
                                                        },
                                                      },
                                                      [t._v("记住密码")],
                                                    ),
                                                  ],
                                                ),
                                                e(
                                                  "div",
                                                  {
                                                    staticClass: "fjmm",
                                                    on: {
                                                      click: function (e) {
                                                        return t.openForgetPassword();
                                                      },
                                                    },
                                                  },
                                                  [t._v("忘记密码？")],
                                                ),
                                              ],
                                              1,
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "login-btn-kdcm",
                                                on: {
                                                  click: function (e) {
                                                    return t.login();
                                                  },
                                                },
                                              },
                                              [t._v("登 陆")],
                                            ),
                                            e(
                                              "div",
                                              {
                                                staticClass: "register",
                                                on: {
                                                  click: function (e) {
                                                    return t.switchType(
                                                      "register",
                                                    );
                                                  },
                                                },
                                              },
                                              [t._v("还没有账号？点我注册")],
                                            ),
                                          ],
                                        ),
                                        e(
                                          "div",
                                          {
                                            staticClass: "kf-view",
                                          },
                                          [
                                            e("div", [
                                              t._v("加客服微信·进500人商家群"),
                                            ]),
                                            e(
                                              "div",
                                              [
                                                e(
                                                  "el-popover",
                                                  {
                                                    attrs: {
                                                      placement: "top",
                                                      trigger: "hover",
                                                    },
                                                  },
                                                  [
                                                    e("img", {
                                                      staticStyle: {
                                                        width: "140px",
                                                        height: "140px",
                                                      },
                                                      attrs: {
                                                        src: t.kfImgUrl,
                                                      },
                                                    }),
                                                    e(
                                                      "div",
                                                      {
                                                        staticStyle: {
                                                          color: "#409eff",
                                                          "border-bottom":
                                                            "1px solid #409eff",
                                                        },
                                                        attrs: {
                                                          slot: "reference",
                                                        },
                                                        slot: "reference",
                                                      },
                                                      [t._v("客服微信 >")],
                                                    ),
                                                  ],
                                                ),
                                              ],
                                              1,
                                            ),
                                          ],
                                        ),
                                      ],
                                    )
                                  : t.type == "register"
                                    ? e(
                                        "div",
                                        {
                                          key: "register-" + t.forceUpdateKey,
                                          staticClass: "login-right-kdcm",
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "van",
                                              staticStyle: {
                                                "margin-top": "10px",
                                              },
                                            },
                                            [
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "van-col login-tab",
                                                  class:
                                                    t.type == "login"
                                                      ? "chec"
                                                      : "",
                                                  staticStyle: {
                                                    cursor: "pointer",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.switchType(
                                                        "login",
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v("账号登陆")],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass: "van-col",
                                                  class:
                                                    t.type == "register"
                                                      ? "chec"
                                                      : "",
                                                  staticStyle: {
                                                    "margin-left": "30px",
                                                    cursor: "pointer",
                                                  },
                                                  on: {
                                                    click: function (e) {
                                                      return t.switchType(
                                                        "register",
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v("注册账号")],
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "account-number",
                                            },
                                            [
                                              e(
                                                "div",
                                                {
                                                  staticClass: "kdcm-input-row",
                                                },
                                                [
                                                  e(
                                                    "el-input",
                                                    {
                                                      staticClass: "kdcm-input",
                                                      attrs: {
                                                        placeholder:
                                                          "请输入手机号",
                                                        maxlength: "11",
                                                        size: "large",
                                                      },
                                                      model: {
                                                        value: t.form.username,
                                                        callback: function (e) {
                                                          t.$set(
                                                            t.form,
                                                            "username",
                                                            e,
                                                          );
                                                        },
                                                        expression:
                                                          "form.username",
                                                      },
                                                    },
                                                    [
                                                      e("i", {
                                                        staticClass:
                                                          "el-icon-phone",
                                                        attrs: {
                                                          slot: "prefix",
                                                        },
                                                        slot: "prefix",
                                                      }),
                                                    ],
                                                  ),
                                                ],
                                                1,
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass: "kdcm-input-row",
                                                },
                                                [
                                                  e(
                                                    "el-input",
                                                    {
                                                      staticClass: "kdcm-input",
                                                      attrs: {
                                                        type: "password",
                                                        placeholder:
                                                          "请输入密码",
                                                        size: "large",
                                                      },
                                                      model: {
                                                        value: t.form.password,
                                                        callback: function (e) {
                                                          t.$set(
                                                            t.form,
                                                            "password",
                                                            e,
                                                          );
                                                        },
                                                        expression:
                                                          "form.password",
                                                      },
                                                    },
                                                    [
                                                      e("i", {
                                                        staticClass:
                                                          "el-icon-lock",
                                                        attrs: {
                                                          slot: "prefix",
                                                        },
                                                        slot: "prefix",
                                                      }),
                                                    ],
                                                  ),
                                                ],
                                                1,
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass: "kdcm-input-row",
                                                },
                                                [
                                                  e(
                                                    "el-input",
                                                    {
                                                      staticClass: "kdcm-input",
                                                      attrs: {
                                                        type: "password",
                                                        placeholder:
                                                          "请再次输入密码",
                                                        size: "large",
                                                      },
                                                      model: {
                                                        value:
                                                          t.form.confirmPwd,
                                                        callback: function (e) {
                                                          t.$set(
                                                            t.form,
                                                            "confirmPwd",
                                                            e,
                                                          );
                                                        },
                                                        expression:
                                                          "form.confirmPwd",
                                                      },
                                                    },
                                                    [
                                                      e("i", {
                                                        staticClass:
                                                          "el-icon-lock",
                                                        attrs: {
                                                          slot: "prefix",
                                                        },
                                                        slot: "prefix",
                                                      }),
                                                    ],
                                                  ),
                                                ],
                                                1,
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "kdcm-input-row kdcm-input-with-code",
                                                },
                                                [
                                                  e(
                                                    "el-input",
                                                    {
                                                      staticClass: "kdcm-input",
                                                      attrs: {
                                                        placeholder:
                                                          "请输入验证码",
                                                        size: "large",
                                                      },
                                                      model: {
                                                        value: t.form.code,
                                                        callback: function (e) {
                                                          t.$set(
                                                            t.form,
                                                            "code",
                                                            e,
                                                          );
                                                        },
                                                        expression: "form.code",
                                                      },
                                                    },
                                                    [
                                                      e("i", {
                                                        staticClass:
                                                          "el-icon-view",
                                                        attrs: {
                                                          slot: "prefix",
                                                        },
                                                        slot: "prefix",
                                                      }),
                                                    ],
                                                  ),
                                                  e("img", {
                                                    staticClass:
                                                      "register-code",
                                                    staticStyle: {
                                                      border: "1px solid #ddd",
                                                      background: "#f5f5f5",
                                                    },
                                                    attrs: {
                                                      src: t.codeSiginImg,
                                                    },
                                                    on: {
                                                      click: function (e) {
                                                        return t.changeSiginImg();
                                                      },
                                                      error:
                                                        t.handleCodeImageError,
                                                      load: t.handleCodeImageLoad,
                                                    },
                                                  }),
                                                ],
                                                1,
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "kdcm-input-row kdcm-input-with-sms",
                                                },
                                                [
                                                  e(
                                                    "el-input",
                                                    {
                                                      staticClass: "kdcm-input",
                                                      attrs: {
                                                        placeholder:
                                                          "请输入短信验证码",
                                                        size: "large",
                                                      },
                                                      model: {
                                                        value: t.form.yzm,
                                                        callback: function (e) {
                                                          t.$set(
                                                            t.form,
                                                            "yzm",
                                                            e,
                                                          );
                                                        },
                                                        expression: "form.yzm",
                                                      },
                                                    },
                                                    [
                                                      e("i", {
                                                        staticClass:
                                                          "el-icon-message",
                                                        attrs: {
                                                          slot: "prefix",
                                                        },
                                                        slot: "prefix",
                                                      }),
                                                    ],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass: "postCode",
                                                      on: {
                                                        click: function (e) {
                                                          return t.getCode();
                                                        },
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        t._s(
                                                          t.getCodes ||
                                                            "发送验证码",
                                                        ),
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                                1,
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass: "login-btn-kdcm",
                                                  on: {
                                                    click: function (e) {
                                                      return t.onRegister();
                                                    },
                                                  },
                                                },
                                                [t._v("注 册 登 陆")],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass: "register",
                                                  on: {
                                                    click: function (e) {
                                                      return t.switchType(
                                                        "login",
                                                      );
                                                    },
                                                  },
                                                },
                                                [t._v("已有账号？返回登陆")],
                                              ),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "kf-view",
                                            },
                                            [
                                              e("div", [
                                                t._v(
                                                  "加客服微信·进500人商家群",
                                                ),
                                              ]),
                                              e(
                                                "div",
                                                [
                                                  e(
                                                    "el-popover",
                                                    {
                                                      attrs: {
                                                        placement: "top",
                                                        trigger: "hover",
                                                      },
                                                    },
                                                    [
                                                      e("img", {
                                                        staticStyle: {
                                                          width: "140px",
                                                          height: "140px",
                                                        },
                                                        attrs: {
                                                          src: t.kfImgUrl,
                                                        },
                                                      }),
                                                      e(
                                                        "div",
                                                        {
                                                          staticStyle: {
                                                            color: "#409eff",
                                                            "border-bottom":
                                                              "1px solid #409eff",
                                                          },
                                                          attrs: {
                                                            slot: "reference",
                                                          },
                                                          slot: "reference",
                                                        },
                                                        [t._v("客服微信 >")],
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                                1,
                                              ),
                                            ],
                                          ),
                                        ],
                                      )
                                    : t._e(),
                              ],
                            )
                          : t._e(),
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
      var i = [
        function () {
          var t = this;
          var e = t._self._c;
          return e(
            "div",
            {
              staticClass: "texts",
            },
            [
              e(
                "div",
                {
                  staticClass: "text-col",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "text-col-index",
                    },
                    [t._v("①")],
                  ),
                  e("span", [t._v("指数转化插件·准确率99%")]),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "text-col",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "text-col-index",
                    },
                    [t._v("②")],
                  ),
                  e("span", [t._v("黑搜神器·汇总竞品流量报表")]),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "text-col",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "text-col-index",
                    },
                    [t._v("③")],
                  ),
                  e("span", [t._v("查降权号·规避降权 杜绝蒙骗")]),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "text-col",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "text-col-index",
                    },
                    [t._v("④")],
                  ),
                  e("span", [t._v("查搜索词·标题优化 蓝海选款")]),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "text-col",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "text-col-index",
                    },
                    [t._v("⑤")],
                  ),
                  e("span", [t._v("查宝贝排名·看关键词推广效果")]),
                ],
              ),
              e(
                "div",
                {
                  staticClass: "text-col",
                },
                [
                  e(
                    "span",
                    {
                      staticClass: "text-col-index",
                    },
                    [t._v("⑥")],
                  ),
                  e("span", [t._v("竞品监控·任意类目数据 一览无余")]),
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
              staticClass: "wx-top-tishi",
              staticStyle: {
                display: "flex",
                "justify-content": "center",
                "align-items": "center",
                "margin-top": "30px",
              },
            },
            [
              e(
                "div",
                {
                  staticStyle: {
                    "font-size": "26px",
                    "font-family": "Avenir,Helvetica,Arial,sans-serif",
                  },
                },
                [t._v("微信扫码登陆/注册")],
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
              staticStyle: {
                "font-size": "16px",
                color: "rgb(134, 134, 134)",
                "font-family": "Avenir,Helvetica,Arial,sans-serif",
              },
            },
            [
              t._v("登陆即表示您已同意 "),
              e(
                "span",
                {
                  staticStyle: {
                    color: "#fd4e4e",
                  },
                },
                [t._v("《隐私政策》")],
              ),
            ],
          );
        },
      ];
      var a = n(2855);
      var r = n(491);
      var s = n(9264);
      const c = window.CryptoJS;
      function d(t, e, n) {
        const o = c.enc.Utf8.parse(e);
        const i = c.enc.Utf8.parse(n);
        const a = c.AES.encrypt(t, o, {
          iv: i,
          mode: c.mode.CBC,
          padding: c.pad.Pkcs7,
        });
        return a.toString();
      }
      function l(t) {
        const e = "ToolsEncrypt0801";
        const n = "ToolsEncrypt0108";
        const o = d(t, e, n);
        return o + "";
      }
      var p = {
        name: "LoginComponent",
        props: {
          visible: {
            type: Boolean,
            default: false,
          },
          user: {
            type: Object,
            default: () => ({
              userInfo: null,
            }),
          },
        },
        data() {
          return {
            form: {
              username: "",
              password: "",
              confirmPwd: "",
              code: "",
              yzm: "",
              inviteCode: "",
            },
            checked: false,
            loginType: "number",
            type: "login",
            wxQrCode: {
              qrCodeUrl: "",
              sessionId: "",
            },
            isPastDue: false,
            codeSiginImg: "",
            getCodes: "发送验证码",
            codeTimer: null,
            wxTimer: null,
            devId: "",
            forceUpdateKey: 0,
            appConfig: {
              titleName: "电商工具",
              pluginName: "电商工具",
              agentUrl: "",
              pluginImg: "",
              agentLogo: "",
              titleIcon: "",
              kfImg: "",
              isVipEnabled: false,
              isPluginEnabled: true,
              isOpenWxggh: false,
            },
            _checkingWxStatus: false,
            internalVisible: false,
          };
        },
        computed: {
          isOpenWxggh() {
            return (
              this.appConfig?.isOpenWxggh ||
              window.CjConfig?.is_open_wxggh !== false
            );
          },
          cdnHost() {
            return window.AppConfig?.cdnHost || "";
          },
          kfImgUrl() {
            return this.appConfig?.kfImg || window.CjConfig?.kfImg || "";
          },
        },
        watch: {
          visible: {
            handler(t) {
              if (t) {
                if (
                  window._loginDialogOpen &&
                  window._loginDialogOpen !== this._uid
                ) {
                  this.$emit("update:visible", false);
                  return;
                }
                window._loginDialogOpen = this._uid;
                this.internalVisible = true;
                this.initLogin();
              } else {
                if (window._loginDialogOpen === this._uid) {
                  window._loginDialogOpen = null;
                }
                this.internalVisible = false;
                this.cleanup();
              }
            },
            immediate: false,
          },
          type(t, e) {
            if (t !== e) {
              this.forceUpdateKey++;
              this.$forceUpdate();
              this.$nextTick(() => {});
            }
          },
          loginType(t, e) {
            if (t === "wx" && e !== "wx" && this.visible) {
              this.$nextTick(() => {
                this.getWxQrCode();
              });
            } else if (t === "wx") {
              this.visible;
            }
          },
        },
        async mounted() {
          this.generateDevId();
          await this.loadAppConfig();
          if (a.Ay.env == "test") {
            this.username = "18589572937";
            this.password = "123456789";
          }
          await this.loadSavedAccount();
          this.getRegCodeImg();
          if (this.visible) {
            this.initLogin();
          }
          window.debugWxLoginStatus = () => {
            this.debugWxLoginStatus();
          };
          window.forceRefreshWxLoginStatus = () => {
            this.forceRefreshWxLoginStatus();
          };
          window.clearWxLoginCache = () => {
            this.clearWxLoginCache();
          };
        },
        beforeDestroy() {
          if (typeof window !== "undefined" && window._resetLoginCheckFlag) {
            window._resetLoginCheckFlag();
          }
          if (window._loginDialogOpen === this._uid) {
            window._loginDialogOpen = null;
          }
          this.cleanup();
          if (this.wxTimer) {
            clearInterval(this.wxTimer);
            this.wxTimer = null;
          }
          if (this.codeTimer) {
            clearInterval(this.codeTimer);
            this.codeTimer = null;
          }
          this.clearWxLoginCache();
          delete window.debugWxLoginStatus;
          delete window.forceRefreshWxLoginStatus;
          delete window.clearWxLoginCache;
        },
        methods: {
          async loadAppConfig() {
            try {
              if (a.Ay && a.Ay.isReady && a.Ay.isReady()) {
                const t = {
                  titleName:
                    a.Ay.pluginName || a.Ay.get("data.titleName") || "电商工具",
                  pluginName:
                    a.Ay.pluginName ||
                    a.Ay.get("data.pluginName") ||
                    "电商工具",
                  agentUrl: a.Ay.agentUrl || a.Ay.get("data.agentUrl") || "",
                  pluginImg: a.Ay.pluginImg || a.Ay.get("data.pluginImg") || "",
                  agentLogo: a.Ay.agentLogo || a.Ay.get("data.agentLogo") || "",
                  titleIcon: a.Ay.titleIcon || a.Ay.get("data.titleIcon") || "",
                  kfImg:
                    a.Ay.kfImg ||
                    a.Ay.get("data.kfImg") ||
                    window.CjConfig?.kfImg ||
                    "",
                  isVipEnabled:
                    a.Ay.isVipEnabled ||
                    a.Ay.get("data.configData.vip_turn_on", false),
                  isPluginEnabled:
                    a.Ay.isPluginEnabled ||
                    a.Ay.get("data.configData.plugin_state", true),
                  isOpenWxggh: false,
                };
                this.appConfig = t;
              } else {
                const t = await a.Ay.load();
                if (t) {
                  this.appConfig = {
                    titleName: a.Ay.pluginName || "电商工具",
                    pluginName: a.Ay.pluginName || "电商工具",
                    agentUrl: a.Ay.agentUrl || "",
                    pluginImg: a.Ay.pluginImg || "",
                    agentLogo: a.Ay.agentLogo || "",
                    titleIcon: a.Ay.titleIcon || "",
                    kfImg: a.Ay.kfImg || window.CjConfig?.kfImg || "",
                    isVipEnabled: a.Ay.isVipEnabled || false,
                    isPluginEnabled: a.Ay.isPluginEnabled || true,
                    isOpenWxggh: false,
                  };
                }
              }
              await this.checkWxLoginStatus();
            } catch (t) {
              this.appConfig = {
                titleName: window.CjConfig?.pluginName || "电商工具",
                pluginName: window.CjConfig?.pluginName || "电商工具",
                agentUrl: window.CjConfig?.agentUrl || "",
                pluginImg: window.CjConfig?.pluginImg || "",
                agentLogo: window.CjConfig?.agentLogo || "",
                titleIcon: window.CjConfig?.titleIcon || "",
                kfImg: window.CjConfig?.kfImg || "",
                isVipEnabled: false,
                isPluginEnabled: true,
                isOpenWxggh: false,
              };
            }
          },
          async checkWxLoginStatus() {
            if (window._wxLoginStatusCache) {
              if (Date.now() < window._wxLoginStatusCache.expires) {
                this.appConfig.isOpenWxggh =
                  window._wxLoginStatusCache.isOpenWxggh;
                return;
              }
              delete window._wxLoginStatusCache;
            }
            if (!window._globalWxCheckInProgress && !this._checkingWxStatus) {
              window._globalWxCheckInProgress = true;
              this._checkingWxStatus = true;
              try {
                (0, r.Vg)("/plugin/api/tools/config/checkWxLogin", {}, (t) => {
                  if (t && t.state && t.data) {
                    const e = t.data.is_open_wxggh || false;
                    window._wxLoginStatusCache = {
                      isOpenWxggh: e,
                      timestamp: Date.now(),
                      expires: Date.now() + 300000,
                    };
                    this.appConfig.isOpenWxggh = e;
                    if (e && !this.visible) {
                      this.$set(this, "loginType", "wx");
                    }
                  }
                  window._globalWxCheckInProgress = false;
                  this._checkingWxStatus = false;
                });
              } catch (t) {
                window._globalWxCheckInProgress = false;
                this._checkingWxStatus = false;
              }
            }
          },
          testSetData() {
            s.default
              .setChromeStorage("user_token", "test_token", "sync")
              .then(() => {
                (0, r.Vg)("/plugin/api/longin/getUserInfo", {}, (t) => {});
              });
          },
          initLogin() {
            if (this.isOpenWxggh) {
              this.$set(this, "loginType", "wx");
            } else {
              this.$set(this, "loginType", "number");
            }
            this.getRegCodeImg();
          },
          generateDevId() {
            this.devId = Date.now().toString();
          },
          async loadSavedAccount() {
            try {
              const e = await s.default.getChromeStorage(
                "login-account",
                null,
                "sync",
              );
              if (e && e.success && e.data) {
                const n = e.data;
                if (n) {
                  try {
                    const t = JSON.parse(n);
                    this.form.username = t.username || "";
                    this.form.password = t.password || "";
                    this.checked = true;
                  } catch (t) {}
                }
              }
            } catch (e) {}
          },
          close() {
            this.internalVisible = false;
            this.$emit("update:visible", false);
            this.$emit("close");
          },
          switchType(t) {
            this.type = t;
            if (t === "login") {
              this.form.confirmPwd = "";
              this.form.code = "";
              this.form.yzm = "";
              this.form.inviteCode = "";
            } else {
              this.form.password = "";
              this.$nextTick(() => {
                this.getRegCodeImg();
              });
            }
            this.$forceUpdate();
          },
          async login() {
            if (this.form.username && this.form.password) {
              try {
                if (this.checked) {
                  await this.setChromeStorage({
                    "login-account": JSON.stringify(this.form),
                  });
                } else {
                  await this.setChromeStorage({
                    "login-account": "",
                  });
                }
                const t = {
                  username: l(this.form.username),
                  pwd: l(this.form.password),
                };
                const e = await this.apiPostPromise(
                  "/plugin/api/longin/post",
                  t,
                );
                if (e.state) {
                  const { login_token: t } = e.data;
                  await this.setChromeStorage({
                    "cj-user-token": t,
                  });
                  window._tokenCache &&= {
                    token: t,
                    expires: Date.now() + 86400000,
                  };
                  const n = await s.default.getChromeStorage(
                    "cj-user-token",
                    null,
                    "sync",
                  );
                  if (n && n.success) {
                    n.data;
                  }
                  await this.getUserInfo();
                  this.user.userInfo = e.data;
                  if (window.getPluginPriv) {
                    window.getPluginPriv();
                  }
                  if (this.$message) {
                    this.$message.success(e.msg || "登录成功");
                  }
                  this.$emit("login-success", e.data);
                  if (this.$parent) {
                    this.$parent.$emit("login-success", e.data);
                  }
                  this.$nextTick(() => {
                    setTimeout(() => {
                      this.close();
                    }, 100);
                  });
                } else if (this.$message) {
                  this.$message.error(e.msg || "登录失败");
                }
              } catch (t) {
                if (this.$message) {
                  this.$message.error("登录失败，请重试");
                }
              }
            } else if (this.$message) {
              this.$message.warning("请输入手机号和密码");
            }
          },
          async onRegister() {
            if (this.validateRegisterForm()) {
              try {
                const t = {
                  username: this.form.username,
                  password: this.form.password,
                  confirmPwd: this.form.confirmPwd,
                  code: this.form.code,
                  yzm: this.form.yzm,
                  inviteCode: this.form.inviteCode,
                  dev_id: this.devId,
                };
                const e = await this.apiPostPromise(
                  "/plugin/api/longin/register",
                  t,
                );
                if (e.state) {
                  if (this.$message) {
                    this.$message.success(e.msg || "注册成功，请登录");
                  }
                  if (this.codeTimer) {
                    clearInterval(this.codeTimer);
                    this.codeTimer = null;
                  }
                  this.getCodes = "发送验证码";
                  this.$nextTick(() => {
                    this.type = "login";
                    this.form.confirmPwd = "";
                    this.form.code = "";
                    this.form.yzm = "";
                    this.form.inviteCode = "";
                    this.$forceUpdate();
                    this.$nextTick(() => {
                      document.querySelector(".van-col.login-tab");
                      document.querySelector(".van-col:not(.login-tab)");
                    });
                  });
                } else {
                  if (this.$message) {
                    this.$message.error(e.msg || "注册失败");
                  }
                  if (this.codeTimer) {
                    clearInterval(this.codeTimer);
                    this.codeTimer = null;
                  }
                  this.getCodes = "发送验证码";
                  this.changeSiginImg();
                }
              } catch (t) {
                if (this.$message) {
                  this.$message.error("注册失败，请重试");
                }
              }
            }
          },
          validateRegisterForm() {
            if (this.form.username) {
              if (/^1[3-9]\d{9}$/.test(this.form.username)) {
                if (this.form.password) {
                  if (this.form.password.length < 6) {
                    if (this.$message) {
                      this.$message.warning("密码长度不能少于6位");
                    }
                    return false;
                  } else if (this.form.password !== this.form.confirmPwd) {
                    if (this.$message) {
                      this.$message.warning("两次输入的密码不一致");
                    }
                    return false;
                  } else if (this.form.code) {
                    return (
                      !!this.form.yzm ||
                      (this.$message &&
                        this.$message.warning("请输入短信验证码"),
                      false)
                    );
                  } else {
                    if (this.$message) {
                      this.$message.warning("请输入图形验证码");
                    }
                    return false;
                  }
                } else {
                  if (this.$message) {
                    this.$message.warning("请输入密码");
                  }
                  return false;
                }
              } else {
                if (this.$message) {
                  this.$message.warning("请输入正确的手机号");
                }
                return false;
              }
            } else {
              if (this.$message) {
                this.$message.warning("请输入手机号");
              }
              return false;
            }
          },
          getRegCodeImg() {
            const t =
              window.AppConfig?.apiHost || window.CjConfig?.apiHost || "";
            this.codeSiginImg = `${t}/plugin/api/longin/code?dev_id=${this.devId}&t=${Date.now()}`;
          },
          changeSiginImg() {
            this.getRegCodeImg();
          },
          handleCodeImageLoad(t) {},
          handleCodeImageError(t) {
            if (this.$message) {
              this.$message.error("验证码加载失败，请刷新");
            }
            setTimeout(() => {
              this.getRegCodeImg();
            }, 3000);
          },
          async getCode() {
            if (this.form.username) {
              if (this.form.code) {
                try {
                  const t = await this.apiPostPromise(
                    "/plugin/api/longin/getRegCode",
                    {
                      username: this.form.username,
                      code: this.form.code,
                      dev_id: this.devId,
                    },
                  );
                  if (t.state) {
                    if (this.$message) {
                      this.$message.success(t.msg || "验证码发送成功");
                    }
                    this.startCodeCountdown();
                  } else {
                    if (this.$message) {
                      this.$message.error(t.msg || "发送失败");
                    }
                    this.changeSiginImg();
                  }
                } catch (t) {
                  if (this.$message) {
                    this.$message.error("发送失败，请重试");
                  }
                }
              } else if (this.$message) {
                this.$message.warning("请先输入图形验证码");
              }
            } else if (this.$message) {
              this.$message.warning("请先输入手机号");
            }
          },
          startCodeCountdown() {
            let t = 60;
            this.getCodes = `${t}秒后重新发送`;
            this.codeTimer = setInterval(() => {
              t--;
              if (t > 0) {
                this.getCodes = `${t}秒后重新发送`;
              } else {
                this.getCodes = "发送验证码";
                clearInterval(this.codeTimer);
                this.codeTimer = null;
              }
            }, 1000);
          },
          async getWxQrCode() {
            try {
              const t = await this.apiGetPromise(
                "/plugin/api/longin/getWxQrCode",
                {
                  a: 1,
                },
              );
              if (t.state) {
                this.wxQrCode = t.data;
                this.isPastDue = false;
                this.startWxCheck();
              } else if (this.$message) {
                this.$message.error(t.msg || "获取二维码失败");
              }
            } catch (t) {
              if (this.$message) {
                this.$message.error("获取二维码失败");
              }
            }
          },
          startWxCheck() {
            this.stopWxCheck();
            let t = 0;
            const e = 150;
            this.wxTimer = setInterval(async () => {
              if (this.visible) {
                t++;
                if (t > e) {
                  this.stopWxCheck();
                  if (this.$message) {
                    this.$message.warning("二维码检查超时，请刷新重试");
                  }
                  return;
                }
                try {
                  const t = await this.apiPostPromise(
                    "/plugin/api/longin/checkWxQrCode",
                    {
                      sessionId: this.wxQrCode.sessionId,
                    },
                  );
                  if (t.state) {
                    this.weixinId = t.data;
                    if (t.code == 10003) {
                      this.stopWxCheck();
                      const t =
                        this.appConfig.agentUrl || window.CjConfig?.agentUrl;
                      if (t) {
                        window.open(t + "?state=register");
                      }
                    } else {
                      const { login_token: e } = t.data;
                      await this.setChromeStorage({
                        "cj-user-token": e,
                      });
                      window._tokenCache &&= {
                        token: e,
                        expires: Date.now() + 86400000,
                      };
                      await this.getUserInfo();
                      this.user.userInfo = t.data;
                      if (window.getPluginPriv) {
                        window.getPluginPriv();
                      }
                      if (this.$message) {
                        this.$message.success(t.msg || "登录成功");
                      }
                      this.$emit("login-success", t.data);
                      if (this.$parent) {
                        this.$parent.$emit("login-success", t.data);
                      }
                      this.$nextTick(() => {
                        setTimeout(() => {
                          this.close();
                        }, 100);
                      });
                    }
                  } else if (t.code == 10001) {
                    this.isPastDue = true;
                    this.stopWxCheck();
                    if (this.$message) {
                      this.$message.error(t.msg || "二维码已过期，请刷新");
                    }
                  }
                } catch (n) {
                  if (t % 10 === 0) {
                    this.stopWxCheck();
                    if (this.$message) {
                      this.$message.error("网络连接异常，请刷新重试");
                    }
                  }
                }
              } else {
                this.stopWxCheck();
              }
            }, 2000);
          },
          stopWxCheck() {
            if (this.wxTimer) {
              clearInterval(this.wxTimer);
              this.wxTimer = null;
            }
          },
          apiPostPromise(t, e = {}) {
            return new Promise((n, o) => {
              (0, r.$P)(
                t,
                e,
                (t) => {
                  n(t);
                },
                false,
                (t) => {
                  o(t);
                },
              );
            });
          },
          apiGetPromise(t, e = {}) {
            return new Promise((n, o) => {
              (0, r.Vg)(
                t,
                e,
                (t) => {
                  n(t);
                },
                false,
                (t) => {
                  o(t);
                },
              );
            });
          },
          apiPostJsonPromise(t, e = {}) {
            return new Promise((n, o) => {
              (0, r.Hw)(
                t,
                e,
                (t) => {
                  n(t);
                },
                false,
                (t) => {
                  o(t);
                },
              );
            });
          },
          async getUserInfo() {
            try {
              window._isLoginInProgress = true;
              const t = await this.apiGetPromise(
                "/plugin/api/user/userInfo",
                {},
              );
              window._isLoginInProgress = false;
              if (t.state) {
                const e = await s.default.getChromeStorage(
                  "cj-user-token",
                  null,
                  "sync",
                );
                const n = e && e.success ? e.data : "";
                await this.saveUserInfo(t.data, n, t.data.vip_state);
                if (window.cjUserVipState !== undefined) {
                  window.cjUserVipState = t.data.vip_state;
                }
              } else if (this.$message) {
                this.$message.warning("获取用户信息失败: " + t.msg);
              }
            } catch (t) {
              window._isLoginInProgress = false;
              if (this.$message) {
                this.$message.warning("获取用户信息失败，请稍后重试");
              }
            }
          },
          openForgetPassword() {
            const t = this.appConfig?.agentUrl || window.CjConfig?.agentUrl;
            if (t) {
              window.open(`${t}?state=forgetPassword`);
            }
          },
          openMoreFeatures() {
            const t = this.appConfig?.agentUrl || window.CjConfig?.agentUrl;
            if (t) {
              window.open(`${t}/downloadPlugin/index`);
            }
          },
          cleanup() {
            this.stopWxCheck();
            if (this.codeTimer) {
              clearInterval(this.codeTimer);
              this.codeTimer = null;
            }
            this._checkingWxStatus = false;
            this._globalWxCheckInProgress = false;
            window._globalWxCheckInProgress &&= false;
          },
          clearWxLoginCache() {
            if (window._wxLoginStatusCache) {
              delete window._wxLoginStatusCache;
            }
          },
          async forceRefreshWxLoginStatus() {
            this.clearWxLoginCache();
            this._checkingWxStatus = false;
            window._globalWxCheckInProgress = false;
            await this.checkWxLoginStatus();
          },
          debugWxLoginStatus() {},
          getChromeStorage(t) {
            return s.default
              .getMultipleChromeStorage(t, "sync")
              .then((t) => (t && t.success && t.data) || {})
              .catch(() => ({}));
          },
          setChromeStorage(t) {
            return s.default
              .setMultipleChromeStorage(t, "sync")
              .catch(() => {});
          },
          async clearUserInfo() {
            await this.setChromeStorage({
              "cj-user-info": "",
              "cj-user-token": "",
              "cj-user-vipState": "",
            });
          },
          async saveUserInfo(t, e, n) {
            await this.setChromeStorage({
              "cj-user-info": JSON.stringify(t),
              "cj-user-token": e,
              "cj-user-vipState": JSON.stringify(n),
            });
          },
          async logout() {
            await this.clearUserInfo();
            this.$emit("logout");
          },
        },
      };
      var u = p;
      n(9459);
      var g = n(845);
      var f = (0, g.A)(u, o, i, false, null, "70ed3bf4", null);
      var m = f.exports;
      m.install = function (t) {
        t.component(m.name, m);
      };
      var h = m;
      let w = false;
      async function b(t = true, e = null, n = "此功能") {
        try {
          const i = await s.default.getChromeStorage(
            "cj-user-token",
            null,
            "sync",
          );
          const a = i && i.success ? i.data : "";
          const r = !!a;
          if (!r && t) {
            if (w) {
              const t = document.getElementById("login-wrapper-temp");
              if (t) {
                return false;
              }
              w = false;
              I = false;
            }
            w = true;
            try {
              if (
                !e &&
                (typeof window !== "undefined" &&
                  ((e = window.vm || window.vm1),
                  !e &&
                    window.getGlobalLoginVm &&
                    (e = window.getGlobalLoginVm()),
                  !e && window.Vue && (e = new window.Vue())),
                !e)
              ) {
                w = false;
                return false;
              }
              try {
                await E(e, n);
                const t = await s.default.getChromeStorage(
                  "cj-user-token",
                  null,
                  "sync",
                );
                const o = t && t.success ? t.data : "";
                return !!o;
              } catch (o) {
                return false;
              } finally {
                w = false;
              }
            } catch (o) {
              w = false;
              throw o;
            }
          }
          return r;
        } catch (o) {
          return false;
        }
      }
      function y(t, e = "此功能") {
        return new Promise(async (n) => {
          try {
            const o = await b(false);
            if (o) {
              n(true);
              return;
            }
            E(t, e)
              .then(() => {
                n(true);
              })
              .catch(() => {
                n(false);
              });
          } catch (o) {
            n(false);
          }
        });
      }
      async function v() {
        try {
          const e = await s.default.getChromeStorage(
            "cj-user-info",
            null,
            "sync",
          );
          const n = e && e.success ? e.data : "";
          if (n) {
            try {
              return JSON.parse(n);
            } catch (t) {
              return null;
            }
          }
          return null;
        } catch (e) {
          return null;
        }
      }
      async function x() {
        try {
          const t = await s.default.getChromeStorage(
            "cj-user-token",
            null,
            "sync",
          );
          const e = t && t.success ? t.data : "";
          return e || "";
        } catch (t) {
          return "";
        }
      }
      const C = x;
      async function k() {
        try {
          const e = await s.default.getChromeStorage(
            "cj-user-vipState",
            null,
            "sync",
          );
          const n = e && e.success ? e.data : "";
          if (n) {
            try {
              return JSON.parse(n);
            } catch (t) {
              return n;
            }
          }
          return null;
        } catch (e) {
          return null;
        }
      }
      async function _() {
        const t = await k();
        return t === 1 || t === "1";
      }
      async function A() {
        try {
          await s.default.setMultipleChromeStorage(
            {
              "cj-user-info": "",
              "cj-user-token": "",
              "cj-user-vipState": "",
            },
            "sync",
          );
        } catch (t) {}
      }
      async function S(t, e, n) {
        try {
          await s.default.setMultipleChromeStorage(
            {
              "cj-user-info": JSON.stringify(t),
              "cj-user-token": e,
              "cj-user-vipState": JSON.stringify(n),
            },
            "sync",
          );
        } catch (o) {}
      }
      let I = false;
      if (typeof window !== "undefined") {
        Object.defineProperty(window, "_isLoginDialogOpen", {
          get: () => I,
          set: (t) => {
            I = t;
          },
          configurable: true,
        });
      }
      let T = [];
      function E(t, e = "请先登录", n = null) {
        return new Promise(async (e, o) => {
          const i = await b(false);
          if (i) {
            e(true);
          } else if (I) {
            T.push({
              resolve: e,
              reject: o,
              callback: n,
            });
          } else {
            I = true;
            if (t) {
              if (n) {
                t._loginSuccessCallback = n;
              }
              let i = false;
              if (t && t.showLogin && typeof t.showLogin === "function") {
                t.showLogin();
                i = true;
              } else if (
                t &&
                t.$parent &&
                t.$parent.showLogin &&
                typeof t.$parent.showLogin === "function"
              ) {
                t.$parent.showLogin();
                i = true;
              } else if (
                t &&
                t.$root &&
                t.$root.showLogin &&
                typeof t.$root.showLogin === "function"
              ) {
                t.$root.showLogin();
                i = true;
              }
              if (!i) {
                const e = t && t.$el ? t.$el.ownerDocument.defaultView : window;
                if (e && e.Vue && e.Vue.prototype.$showLogin) {
                  e.Vue.prototype.$showLogin();
                  i = true;
                }
              }
              if (!i) {
                if (t && t.$emit) {
                  t.$emit("show-login");
                  if (t.$root) {
                    t.$root.$emit("show-login");
                  }
                }
              }
              if (!i) {
                try {
                  const t = m;
                  if (t && typeof window !== "undefined" && window.Vue) {
                    const a = window.Vue.extend({
                      template:
                        '\n                <div id="login-wrapper-temp" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 10000;">\n                  <LoginComponent \n                    ref="loginComponent"\n                    @login-success="onLoginSuccess"\n                    @close="onClose"\n                    @update:visible="onVisibleChange"\n                  />\n                </div>\n              ',
                      components: {
                        LoginComponent: t,
                      },
                      methods: {
                        onLoginSuccess(t) {
                          e(true);
                          if (n) {
                            n();
                          }
                          T.forEach((t) => {
                            t.resolve(true);
                            if (t.onLoginSuccess) {
                              t.onLoginSuccess();
                            }
                          });
                          T = [];
                          I = false;
                          w = false;
                          this.cleanup();
                        },
                        onClose() {
                          this.handleClose();
                        },
                        onVisibleChange(t) {
                          if (!t) {
                            this.handleClose();
                          }
                        },
                        handleClose() {
                          if (I) {
                            T.forEach((t) => {
                              t.reject(new Error("用户关闭登录弹窗"));
                            });
                            T = [];
                            I = false;
                            w = false;
                            o(new Error("用户关闭登录弹窗"));
                            this.cleanup();
                          }
                        },
                        cleanup() {
                          this.$destroy();
                          if (this.$el && this.$el.parentNode) {
                            this.$el.parentNode.removeChild(this.$el);
                          }
                          I = false;
                          w = false;
                        },
                      },
                      mounted() {
                        this.$nextTick(() => {
                          if (this.$refs.loginComponent) {
                            this.$refs.loginComponent.visible = true;
                          }
                        });
                        this.statusCheckTimer = setInterval(() => {
                          if (
                            this.$refs.loginComponent &&
                            !this.$refs.loginComponent.visible &&
                            I
                          ) {
                            this.handleClose();
                          }
                        }, 1000);
                      },
                      beforeDestroy() {
                        if (this.statusCheckTimer) {
                          clearInterval(this.statusCheckTimer);
                        }
                        I = false;
                      },
                    });
                    const r = new a();
                    r.$mount();
                    if (document.body) {
                      document.body.appendChild(r.$el);
                      i = true;
                    }
                  }
                } catch (a) {}
              }
              if (!i) {
                I = false;
                if (typeof window !== "undefined" && window.alert) {
                  alert("请先登录后再使用此功能");
                }
                o(new Error("未找到登录方法"));
                return;
              }
              const r = () => {
                e(true);
                if (n) {
                  n();
                }
                T.forEach((t) => {
                  t.resolve(true);
                  if (t.onLoginSuccess) {
                    t.onLoginSuccess();
                  }
                });
                T = [];
                I = false;
                t.$off("login-success", r);
              };
              t.$on("login-success", r);
              setTimeout(() => {
                if (I) {
                  I = false;
                  T.forEach((t) => {
                    t.reject(new Error("登录弹窗超时"));
                  });
                  T = [];
                  t.$off("login-success", r);
                  o(new Error("登录弹窗超时"));
                }
              }, 300000);
            } else {
              I = false;
              o(new Error("未提供Vue实例"));
            }
          }
        });
      }
      function L(t, e = "此功能") {
        return new Promise(async (n, o) => {
          const i = await b(false);
          if (!i) {
            E(t, "请先登录后使用VIP功能").catch(o);
            return;
          }
          const a = await _();
          if (a) {
            n(true);
          } else if (t && t.$confirm) {
            t.$confirm(`${e}需要VIP权限，是否开通VIP？`, "提示", {
              confirmButtonText: "开通VIP",
              cancelButtonText: "取消",
              type: "warning",
            })
              .then(() => {
                const t = window.CjConfig?.agentUrl || "";
                if (t) {
                  window.open(t + "/vip/cj");
                }
                o(new Error("需要VIP权限"));
              })
              .catch(() => {
                o(new Error("用户取消VIP开通"));
              });
          } else {
            o(new Error("需要VIP权限"));
          }
        });
      }
      function P(t) {
        let e = false;
        const n = async () => {
          const n = await b(false);
          if (n !== e) {
            e = n;
            const o = await v();
            t(n, o);
          }
        };
        const o = setInterval(n, 1000);
        const i = chrome.storage.onChanged.addListener((t, e) => {
          if (e === "sync" && (t["cj-user-token"] || t["cj-user-info"])) {
            n();
          }
        });
        return () => {
          clearInterval(o);
          if (chrome && chrome.storage && chrome.storage.onChanged) {
            chrome.storage.onChanged.removeListener(i);
          }
        };
      }
      function U() {
        A();
      }
      async function $(t) {
        const e = await b(false);
        return !!e || (t && E(t), false);
      }
      async function j(t, e = "此功能", n = null) {
        new Error().stack;
        if (I) {
          const t = document.getElementById("login-wrapper-temp");
          if (!t) {
            I = false;
            T = [];
          }
        }
        const o = await b(false);
        if (o) {
          if (n && typeof n === "function") {
            try {
              n();
            } catch (i) {}
          }
          return true;
        }
        if (I) {
          if (n && typeof n === "function") {
            T.push({
              resolve: () => {
                try {
                  n();
                } catch (i) {}
              },
              reject: () => {},
              onLoginSuccess: null,
            });
          }
          return false;
        } else {
          E(t, `${e}需要登录`)
            .then(() => {
              if (n && typeof n === "function") {
                try {
                  n();
                } catch (i) {}
              }
            })
            .catch(() => {});
          return false;
        }
      }
      async function M(t, e = "此功能", n = null) {
        const o = await b(false);
        if (!o) {
          if (I) {
            if (n && typeof n === "function") {
              T.push({
                resolve: () => {
                  _().then((o) => {
                    if (o) {
                      try {
                        n();
                      } catch (i) {}
                    } else if (t && t.$message) {
                      t.$message.warning(`${e}需要VIP权限`);
                    }
                  });
                },
                reject: () => {},
                onLoginSuccess: null,
              });
            }
            return false;
          } else {
            E(t, `${e}需要VIP权限，请先登录`)
              .then(async () => {
                const o = await _();
                if (o) {
                  if (n && typeof n === "function") {
                    try {
                      n();
                    } catch (i) {}
                  }
                } else if (t && t.$message) {
                  t.$message.warning(`${e}需要VIP权限`);
                }
              })
              .catch(() => {});
            return false;
          }
        }
        const i = await _();
        if (i) {
          if (n && typeof n === "function") {
            try {
              n();
            } catch (a) {}
          }
          return true;
        }
        L(t, e)
          .then(() => {
            if (n && typeof n === "function") {
              try {
                n();
              } catch (a) {}
            }
          })
          .catch(() => {});
        return false;
      }
      function N(t, e = "此功能") {
        return async function (...n) {
          const o = await b(false);
          if (!o) {
            await E(this, `${e}需要登录`);
          }
          return t.apply(this, n);
        };
      }
      function O(t, e = "此功能") {
        return async function (...n) {
          const o = await b(false);
          if (!o) {
            await E(this, `${e}需要VIP权限，请先登录`);
          }
          const i = await _();
          if (!i) {
            await L(this, e);
          }
          return t.apply(this, n);
        };
      }
      async function V(t, e, n = "此功能") {
        const o = await b(false);
        if (!o) {
          await E(t, `${n}需要登录`);
        }
        return e();
      }
      async function z(t, e, n = "此功能") {
        const o = await b(false);
        if (!o) {
          await E(t, `${n}需要VIP权限，请先登录`);
        }
        const i = await _();
        if (!i) {
          await L(t, n);
        }
        return e();
      }
      function R() {
        w = false;
      }
      function D() {
        I = false;
        w = false;
        if (T.length > 0) {
          T.forEach((t) => {
            t.reject(new Error("登录弹窗状态被重置"));
          });
          T = [];
        }
        const t = document.getElementById("login-wrapper-temp");
        if (t) {
          t.remove();
        }
        const e = document.querySelectorAll('[id*="login"], [class*="login"]');
        e.forEach((t) => {
          if (t.style.position === "fixed" && t.style.zIndex === "10000") {
            t.remove();
          }
        });
      }
      async function W() {
        const t = await b(false);
        const e = await x();
        return {
          isOpen: I,
          pendingCount: T.length,
          isLoggedIn: t,
          hasToken: !!e,
        };
      }
      function B(t = "登录已失效，请重新登录") {
        if (!I) {
          I = true;
          if (typeof window !== "undefined" && window.Vue) {
            const t = window.Vue.extend({
              template:
                '\n          <div id="api-login-wrapper" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 10000;">\n            <LoginComponent \n              ref="loginComponent"\n              @login-success="onLoginSuccess"\n              @close="onClose"\n              @update:visible="onVisibleChange"\n            />\n          </div>\n        ',
              components: {
                LoginComponent: m,
              },
              methods: {
                onLoginSuccess(t) {
                  I = false;
                  w = false;
                  this.cleanup();
                },
                onClose() {
                  I = false;
                  w = false;
                  this.cleanup();
                },
                onVisibleChange(t) {
                  if (!t) {
                    I = false;
                    w = false;
                    this.cleanup();
                  }
                },
                cleanup() {
                  this.$destroy();
                  if (this.$el && this.$el.parentNode) {
                    this.$el.parentNode.removeChild(this.$el);
                  }
                },
              },
              mounted() {
                this.$nextTick(() => {
                  if (this.$refs.loginComponent) {
                    this.$refs.loginComponent.visible = true;
                  }
                });
              },
            });
            const e = new t();
            e.$mount();
            if (document.body) {
              document.body.appendChild(e.$el);
            }
          } else {
            alert(t);
          }
        }
      }
      if (typeof window !== "undefined" && window.Vue) {
        const t = window.Vue.version && window.Vue.version.startsWith("3");
        if (t) {
          window.__VUE_COMPONENTS__ ||= {};
          window.__VUE_COMPONENTS__[m.name] = m;
        } else if (typeof window.Vue.component === "function") {
          window.Vue.component(m.name, m);
        }
        window._getUserToken = x;
        window._clearUserInfo = A;
        window._resetLoginDialogState = D;
        window._getLoginDialogState = W;
        window._resetLoginCheckFlag = R;
        window._loginComponentLoaded = true;
        window.debugLogin = async () => {
          const t = await W();
          return t;
        };
        window.forceResetLogin = async () => {
          D();
          R();
          return await W();
        };
      }
    },
    9264: function (t, e, n) {
      "use strict";

      n.r(e);
      n(4114);
      n(6573);
      n(8100);
      n(7936);
      n(7467);
      n(4732);
      n(9577);
      n(4979);
      class o {
        static waitForBridge() {
          return new Promise((t) => {
            if (window.chrome && window.chrome.runtime) {
              t();
              return;
            }
            let e = 0;
            const n = 100;
            const o = setInterval(() => {
              e++;
              if ((window.chrome && window.chrome.runtime) || e >= n) {
                clearInterval(o);
                t();
              }
            }, 100);
          });
        }
        static async sendMessage(t, e = {}) {
          await this.waitForBridge();
          return new Promise((n, o) => {
            if (!window.chrome || !window.chrome.runtime) {
              o(new Error("Chrome 扩展环境不可用"));
              return;
            }
            const i = {
              cmd: t,
              type: t,
              ...e,
            };
            chrome.runtime.sendMessage(i, (t) => {
              if (chrome.runtime.lastError) {
                o(new Error(chrome.runtime.lastError.message));
              } else {
                n(t);
              }
            });
          });
        }
        static async get(t, e = {}, n = {}) {
          return await this.sendMessage("fetch", {
            url: t,
            method: "GET",
            params: e,
            ...n,
          });
        }
        static async post(t, e, n = {}) {
          return await this.sendMessage("fetch", {
            url: t,
            method: "POST",
            data: e,
            ...n,
          });
        }
        static async fetch(t, e = {}) {
          return await this.sendMessage("fetch", {
            url: t,
            ...e,
          });
        }
        static async request(t, e = {}) {
          return await this.fetch(t, e);
        }
        static async fetchWithRetry(t, e = {}, n = 3) {
          return await this.sendMessage("fetch", {
            url: t,
            retries: n,
            ...e,
          });
        }
        static async fetchWithTimeout(t, e = {}, n = 10000) {
          return await this.sendMessage("fetch", {
            url: t,
            timeout: n,
            ...e,
          });
        }
        static async downloadFile(t, e = {}) {
          return await this.sendMessage("fetch", {
            url: t,
            method: "GET",
            ...e,
          });
        }
        static async fetchWithHeaders(t, e = {}) {
          const {
            customHeaders: n = {},
            method: o = "GET",
            data: i,
            credentials: a = "include",
            ...r
          } = e;
          const s = {};
          for (const [c, d] of Object.entries(n)) {
            s[`kdcm-header-${c.toLowerCase()}`] = d;
          }
          return await this.sendMessage("fetchWithHeaders", {
            url: t,
            method: o,
            headers: s,
            data: i,
            credentials: a,
            ...r,
          });
        }
        static async setSession(t, e) {
          return await this.sendMessage("sessionStorage", {
            action: "set",
            key: t,
            value: e,
          });
        }
        static async getSession(t, e = null) {
          return await this.sendMessage("sessionStorage", {
            action: "get",
            key: t,
            defaultValue: e,
          });
        }
        static async setMultipleSession(t = {}) {
          return await this.sendMessage("sessionStorage", {
            action: "setMultiple",
            items: t,
          });
        }
        static async getMultipleSession(t = []) {
          return await this.sendMessage("sessionStorage", {
            action: "getMultiple",
            keys: t,
          });
        }
        static async removeSession(t) {
          return await this.sendMessage("sessionStorage", {
            action: "remove",
            key: t,
          });
        }
        static async clearSession() {
          return await this.sendMessage("sessionStorage", {
            action: "clear",
          });
        }
        static async getAllSessionKeys() {
          return await this.sendMessage("sessionStorage", {
            action: "getAllKeys",
          });
        }
        static async setSessionWithExpiry(t, e, n = 30) {
          return await this.sendMessage("sessionStorage", {
            action: "setWithExpiry",
            key: t,
            value: e,
            expiryMinutes: n,
          });
        }
        static async getSessionWithExpiry(t) {
          return await this.sendMessage("sessionStorage", {
            action: "getWithExpiry",
            key: t,
          });
        }
        static async getCookies(t) {
          return await this.sendMessage("cookie", {
            action: "getAll",
            domain: t,
          });
        }
        static async getCookieString(t) {
          return await this.sendMessage("cookie", {
            action: "getString",
            domain: t,
          });
        }
        static async getCookie(t, e) {
          return await this.sendMessage("cookie", {
            action: "get",
            domain: t,
            name: e,
          });
        }
        static async setCookie(t) {
          return await this.sendMessage("cookie", {
            action: "set",
            details: t,
          });
        }
        static async removeCookie(t, e) {
          return await this.sendMessage("cookie", {
            action: "remove",
            url: t,
            name: e,
          });
        }
        static async removeAllCookies(t) {
          return await this.sendMessage("cookie", {
            action: "removeAll",
            domain: t,
          });
        }
        static async setBatchCookies(t) {
          return await this.sendMessage("cookie", {
            action: "setBatch",
            cookieList: t,
          });
        }
        static onCookieChanged(t) {
          if (!window.chrome || !window.chrome.cookies) {
            return () => {};
          }
          const e = (e) => {
            t(e);
          };
          chrome.cookies.onChanged.addListener(e);
          return () => {
            chrome.cookies.onChanged.removeListener(e);
          };
        }
        static async injectToAllFrames(t, e, n = {}) {
          return await this.sendMessage("iframe", {
            action: "injectToAllFrames",
            tabId: t,
            code: e,
            options: n,
          });
        }
        static async injectToFrame(t, e, n, o = {}) {
          return await this.sendMessage("iframe", {
            action: "injectToFrame",
            tabId: t,
            frameId: e,
            code: n,
            options: o,
          });
        }
        static async injectStyleToAllFrames(t, e, n = {}) {
          return await this.sendMessage("iframe", {
            action: "injectStyleToAllFrames",
            tabId: t,
            css: e,
            options: n,
          });
        }
        static async getAllFrames(t) {
          return await this.sendMessage("iframe", {
            action: "getAllFrames",
            tabId: t,
          });
        }
        static async findFrameByUrl(t, e) {
          return await this.sendMessage("iframe", {
            action: "findFrameByUrl",
            tabId: t,
            urlPattern: e,
          });
        }
        static async sendMessageToFrame(t, e, n) {
          return await this.sendMessage("iframe", {
            action: "sendMessageToFrame",
            tabId: t,
            frameId: e,
            message: n,
          });
        }
        static async injectToPageAndFrames(t, e, n = {}) {
          return await this.sendMessage("iframe", {
            action: "injectToPageAndFrames",
            tabId: t,
            code: e,
            options: n,
          });
        }
        static fileToBase64(t) {
          return new Promise((e, n) => {
            const o = new FileReader();
            o.onload = () => e(o.result);
            o.onerror = n;
            o.readAsDataURL(t);
          });
        }
        static async uploadFile(t, e, n = "file", o = {}) {
          const i = await this.fileToBase64(e);
          return await this.sendMessage("fileUpload", {
            action: "uploadSingle",
            url: t,
            file: {
              base64: i,
              name: e.name,
              type: e.type,
              size: e.size,
            },
            fieldName: n,
            extraData: o,
          });
        }
        static async uploadMultipleFiles(t, e, n = "files", o = {}) {
          const i = await Promise.all(
            e.map(async (t) => ({
              base64: await this.fileToBase64(t),
              name: t.name,
              type: t.type,
              size: t.size,
            })),
          );
          return await this.sendMessage("fileUpload", {
            action: "uploadMultiple",
            url: t,
            files: i,
            fieldName: n,
            extraData: o,
          });
        }
        static async uploadLargeFile(t, e, n = 1048576) {
          const o = await this.fileToBase64(e);
          return await this.sendMessage("fileUpload", {
            action: "uploadLarge",
            url: t,
            file: {
              base64: o,
              name: e.name,
              type: e.type,
              size: e.size,
            },
            chunkSize: n,
          });
        }
        static async validateFile(t, e = {}) {
          const n = await this.fileToBase64(t);
          return await this.sendMessage("fileUpload", {
            action: "validate",
            file: {
              base64: n,
              name: t.name,
              type: t.type,
              size: t.size,
            },
            options: e,
          });
        }
        static async base64ToFile(t, e, n = null) {
          return await this.sendMessage("fileUpload", {
            action: "base64ToFile",
            base64: t,
            filename: e,
            mimeType: n,
          });
        }
        static async setStorage(t, e) {
          return await this.sendMessage("set_storage", {
            [t]: e,
          });
        }
        static async getStorage(t) {
          return await this.sendMessage("get_storage", {
            data: t,
          });
        }
        static async getAllStorage() {
          return await this.sendMessage("get_storage", {
            data: null,
          });
        }
        static async removeStorage(t) {
          return await this.sendMessage("storage", {
            action: "remove",
            keys: t,
          });
        }
        static async clearStorage() {
          return await this.sendMessage("storage", {
            action: "clear",
          });
        }
        static async setChromeStorage(t, e, n = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "set",
            storageType: n,
            key: t,
            value: e,
          });
        }
        static async getChromeStorage(t, e = null, n = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "get",
            storageType: n,
            key: t,
            defaultValue: e,
          });
        }
        static async setMultipleChromeStorage(t, e = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "setMultiple",
            storageType: e,
            items: t,
          });
        }
        static async getMultipleChromeStorage(t, e = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "getMultiple",
            storageType: e,
            keys: t,
          });
        }
        static async getAllChromeStorage(t = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "getAll",
            storageType: t,
          });
        }
        static async removeChromeStorage(t, e = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "remove",
            storageType: e,
            keys: Array.isArray(t) ? t : [t],
          });
        }
        static async clearChromeStorage(t = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "clear",
            storageType: t,
          });
        }
        static async getAllChromeStorageKeys(t = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "getAllKeys",
            storageType: t,
          });
        }
        static async getChromeStorageBytesInUse(t = null, e = "sync") {
          return await this.sendMessage("chromeStorage", {
            action: "getBytesInUse",
            storageType: e,
            keys: t,
          });
        }
        static async setIndexedDB(t, e, n = null) {
          return await this.sendMessage("indexeddb_set", {
            data: {
              key: t,
              value: e,
              expireMinutes: n,
            },
          });
        }
        static async getIndexedDB(t) {
          return await this.sendMessage("indexeddb_get", {
            data: {
              key: t,
            },
          });
        }
        static async removeIndexedDB(t) {
          return await this.sendMessage("indexeddb_remove", {
            data: {
              key: t,
            },
          });
        }
        static async clearIndexedDB() {
          return await this.sendMessage("indexeddb_clear", {
            data: {},
          });
        }
        static async getAllIndexedDBKeys() {
          return await this.sendMessage("indexeddb_getAllKeys", {
            data: {},
          });
        }
        static async getIndexedDBStats() {
          return await this.sendMessage("indexeddb_getStats", {
            data: {},
          });
        }
        static async cleanExpiredIndexedDB() {
          return await this.sendMessage("indexeddb_cleanExpired", {
            data: {},
          });
        }
        static async setMultipleIndexedDB(t) {
          return await this.sendMessage("indexeddb_setMultiple", {
            data: t,
          });
        }
        static async clearCacheAndRefresh() {
          return new Promise((t) => {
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
                  if (chrome.runtime.lastError) {
                    t({
                      success: false,
                      message: chrome.runtime.lastError.message,
                      fallback: true,
                    });
                  } else if (e && e.success) {
                    t({
                      success: true,
                      message: e.message || "缓存已清除，插件配置已刷新",
                    });
                  } else {
                    t({
                      success: false,
                      message: e?.message || "清除失败",
                      fallback: true,
                    });
                  }
                },
              );
            } else {
              const e = "clear_cache_" + Date.now();
              const n = (o) => {
                if (
                  o.data &&
                  o.data.type === "CLEAR_CACHE_RESPONSE" &&
                  o.data.messageId === e
                ) {
                  window.removeEventListener("message", n);
                  if (o.data.success) {
                    t({
                      success: true,
                      message: o.data.message || "缓存已清除，插件配置已刷新",
                      method: "postMessage",
                    });
                  } else {
                    t({
                      success: false,
                      message: o.data.message || "清除失败",
                      method: "postMessage",
                    });
                  }
                }
              };
              window.addEventListener("message", n);
              window.postMessage(
                {
                  type: "CLEAR_CACHE_AND_REFRESH",
                  messageId: e,
                },
                "*",
              );
              setTimeout(() => {
                window.removeEventListener("message", n);
                t({
                  success: false,
                  message: "清除缓存请求超时",
                  timeout: true,
                });
              }, 3000);
            }
          });
        }
        static async clearCache(t = "config") {
          return new Promise((e) => {
            if (
              window.chrome &&
              window.chrome.runtime &&
              window.chrome.runtime.sendMessage
            ) {
              chrome.runtime.sendMessage(
                {
                  type: "clear_cache",
                  cacheType: t,
                },
                (t) => {
                  if (chrome.runtime.lastError) {
                    e({
                      success: false,
                      message: chrome.runtime.lastError.message,
                    });
                  } else {
                    e(
                      t || {
                        success: true,
                      },
                    );
                  }
                },
              );
            } else {
              const n = "clear_cache_type_" + Date.now();
              const o = (t) => {
                if (
                  t.data &&
                  t.data.type === "CLEAR_CACHE_TYPE_RESPONSE" &&
                  t.data.messageId === n
                ) {
                  window.removeEventListener("message", o);
                  e(t.data);
                }
              };
              window.addEventListener("message", o);
              window.postMessage(
                {
                  type: "CLEAR_CACHE_TYPE",
                  messageId: n,
                  cacheType: t,
                },
                "*",
              );
              setTimeout(() => {
                window.removeEventListener("message", o);
                e({
                  success: false,
                  message: "超时",
                  timeout: true,
                });
              }, 3000);
            }
          });
        }
        static async callChromeAPI(t) {
          const { api: e, params: n = [], options: o = {} } = t;
          if (!e || typeof e !== "string") {
            throw new Error("API 路径不能为空");
          }
          if (!Array.isArray(n)) {
            throw new Error("params 必须是数组");
          }
          if (!o.bypassWhitelist && !this._isAPIWhitelisted(e)) {
            throw new Error(
              `API "${e}" 不在白名单中，如需使用请添加到白名单或设置 bypassWhitelist: true`,
            );
          }
          return await this.sendMessage("chrome_api_call", {
            api: e,
            params: n,
            options: o,
          });
        }
        static async batchCallChromeAPI(t) {
          if (!Array.isArray(t)) {
            throw new Error("calls 必须是数组");
          }
          return await this.sendMessage("chrome_api_batch_call", {
            calls: t,
          });
        }
        static _isAPIWhitelisted(t) {
          const e = [
            "tabs.query",
            "tabs.get",
            "tabs.getCurrent",
            "tabs.create",
            "tabs.update",
            "tabs.remove",
            "tabs.reload",
            "tabs.sendMessage",
            "storage.local.get",
            "storage.local.set",
            "storage.local.remove",
            "storage.local.clear",
            "storage.local.getBytesInUse",
            "storage.sync.get",
            "storage.sync.set",
            "storage.sync.remove",
            "storage.sync.clear",
            "storage.sync.getBytesInUse",
            "cookies.get",
            "cookies.getAll",
            "cookies.set",
            "cookies.remove",
            "runtime.sendMessage",
            "runtime.getManifest",
            "runtime.getURL",
            "runtime.getPlatformInfo",
            "runtime.reload",
            "scripting.executeScript",
            "scripting.insertCSS",
            "scripting.removeCSS",
            "webRequest.onBeforeSendHeaders",
            "webRequest.onHeadersReceived",
            "declarativeNetRequest.updateDynamicRules",
            "declarativeNetRequest.getDynamicRules",
            "declarativeNetRequest.getEnabledRulesets",
            "windows.getCurrent",
            "windows.getAll",
            "windows.create",
            "windows.update",
            "bookmarks.get",
            "bookmarks.getChildren",
            "bookmarks.create",
            "bookmarks.remove",
            "history.search",
            "history.getVisits",
            "history.addUrl",
            "history.deleteUrl",
            "downloads.download",
            "downloads.search",
            "downloads.cancel",
            "downloads.pause",
            "downloads.resume",
            "notifications.create",
            "notifications.update",
            "notifications.clear",
            "contextMenus.create",
            "contextMenus.update",
            "contextMenus.remove",
            "alarms.create",
            "alarms.get",
            "alarms.getAll",
            "alarms.clear",
            "alarms.clearAll",
          ];
          return e.includes(t);
        }
        static addToWhitelist(t) {}
        static async queryTabs(t = {}) {
          const e = await this.callChromeAPI({
            api: "tabs.query",
            params: [t],
          });
          if (e.success) {
            return e.data;
          } else {
            return [];
          }
        }
        static async getCurrentTab() {
          const t = await this.queryTabs({
            active: true,
            currentWindow: true,
          });
          if (t && t.length > 0) {
            return t[0];
          } else {
            return null;
          }
        }
        static async createTab(t) {
          const e = await this.callChromeAPI({
            api: "tabs.create",
            params: [t],
          });
          if (e.success) {
            return e.data;
          } else {
            return null;
          }
        }
        static async sendMessageToTab(t, e) {
          return await this.callChromeAPI({
            api: "tabs.sendMessage",
            params: [t, e],
          });
        }
        static async executeScriptInWorld(t) {
          const { tabId: e, func: n, args: o = [], world: i = "ISOLATED" } = t;
          return await this.callChromeAPI({
            api: "scripting.executeScript",
            params: [
              {
                target: {
                  tabId: e,
                },
                world: i,
                func: n,
                args: o,
              },
            ],
            options: {
              world: i,
            },
          });
        }
        static async insertCSSInWorld(t) {
          const { tabId: e, css: n, world: o = "ISOLATED" } = t;
          return await this.callChromeAPI({
            api: "scripting.insertCSS",
            params: [
              {
                target: {
                  tabId: e,
                },
                css: n,
                origin: o === "MAIN" ? "USER" : "AUTHOR",
              },
            ],
            options: {
              world: o,
            },
          });
        }
        static async getManifest() {
          return await this.callChromeAPI({
            api: "runtime.getManifest",
            params: [],
          });
        }
        static async getPlatformInfo() {
          return await this.callChromeAPI({
            api: "runtime.getPlatformInfo",
            params: [],
          });
        }
        static async createNotification(t, e) {
          return await this.callChromeAPI({
            api: "notifications.create",
            params: [t, e],
          });
        }
        static async downloadFile(t) {
          return await this.callChromeAPI({
            api: "downloads.download",
            params: [t],
          });
        }
        static async downloadFileAsDataURL(t) {
          try {
            const e =
              typeof t === "string"
                ? {
                    url: t,
                  }
                : t;
            if (!e.url || typeof e.url !== "string") {
              return null;
            }
            const n = await this.sendMessage("Browser_axios_blob", {
              config: e,
            });
            if (n && n.success) {
              return n.data;
            } else {
              return null;
            }
          } catch (e) {
            return null;
          }
        }
        static async downloadFileAsBlob(t) {
          try {
            const e = await this.downloadFileAsDataURL(t);
            if (!e) {
              return null;
            }
            const n = e.split(",");
            const o = n[0].match(/:(.*?);/)[1];
            const i = atob(n[1]);
            const a = new Uint8Array(i.length);
            for (let t = 0; t < i.length; t++) {
              a[t] = i.charCodeAt(t);
            }
            return new Blob([a], {
              type: o,
            });
          } catch (e) {
            return null;
          }
        }
        static async downloadMultipleFilesAsDataURL(t, e = {}) {
          const { concurrency: n = 3, onProgress: o } = e;
          const i = [];
          let a = 0;
          for (let r = 0; r < t.length; r += n) {
            const e = t.slice(r, r + n);
            const s = await Promise.all(
              e.map(async (e) => {
                const n = typeof e === "string" ? e : e.url;
                const i = await this.downloadFileAsDataURL(e);
                a++;
                if (o) {
                  o(a, t.length);
                }
                return {
                  url: n,
                  dataUrl: i,
                  success: i !== null,
                };
              }),
            );
            i.push(...s);
          }
          return i;
        }
      }
      e.default = o;
      if (typeof window !== "undefined") {
        window.PluginAPI = o;
      }
    },
    2855: function (t, e, n) {
      "use strict";

      n.d(e, {
        Ay: function () {
          return s;
        },
      });
      var o = n(491);
      n(4603);
      n(7566);
      n(8721);
      function i(t) {
        if (!t || !t.type) {
          return;
        }
        const e = Date.now() + "" + Math.floor(Math.random() * 99 + 1);
        if (t.fun && typeof t.fun === "function") {
          window.funObj[e] = t.fun;
        }
        const n = {
          type: t.type,
          funId: e,
          data: t.data,
        };
        if (
          typeof chrome !== "undefined" &&
          chrome.runtime &&
          chrome.runtime.sendMessage
        ) {
          chrome.runtime.sendMessage(n, (t) => {
            if (chrome.runtime.lastError) {
              n.result = {
                success: false,
                error:
                  chrome.runtime.lastError.message ||
                  `Runtime error: ${chrome.runtime.lastError}`,
              };
            } else {
              n.result = t;
            }
            if (n && n.data && n.data.funId && window.funObj[n.data.funId]) {
              window.funObj[n.data.funId](n);
              setTimeout(() => {
                delete window.funObj[n.data.funId];
              }, 500);
            } else if (n.funId && window.funObj[n.funId]) {
              window.funObj[n.funId](n);
              setTimeout(() => {
                delete window.funObj[n.funId];
              }, 500);
            }
          });
        } else if (t.fun) {
          setTimeout(() => {
            t.fun({
              result: {
                error: "不在 Chrome 扩展环境中",
              },
            });
          }, 100);
        }
      }
      window.funObj = window.funObj || {};
      class a {
        constructor() {
          this.cacheKey = "cj_app_config_2025";
          this.defaultCacheTime = 1800000;
          this.maxRetries = 3;
          this.retryDelay = 1000;
          this.isLoading = false;
          this.configPromise = null;
          this._configData = null;
          this._lastUpdate = 0;
          this.init();
        }
        async init() {
          try {
            const t = await this.getCachedData();
            if (t && this.isCacheValid(t)) {
              this._configData = t.data;
              this._lastUpdate = t.timestamp;
            } else {
              this.load().catch((t) => {});
            }
          } catch (t) {}
        }
        async load(t = {}) {
          const {
            forceRefresh: e = false,
            cacheTime: n = this.defaultCacheTime,
          } = t;
          if (
            !e &&
            this._configData &&
            this.isCacheValid(
              {
                timestamp: this._lastUpdate,
              },
              n,
            )
          ) {
            return this._configData;
          }
          if (this.configPromise) {
            return this.configPromise;
          }
          this.configPromise = this.fetchConfigFromServer();
          try {
            const t = await this.configPromise;
            this.configPromise = null;
            return t;
          } catch (o) {
            this.configPromise = null;
            throw o;
          }
        }
        async getData(t = {}) {
          const e = await this.load(t);
          return e?.data || {};
        }
        async getConfig(t = {}) {
          return await this.load(t);
        }
        _getData() {
          return this._configData;
        }
        isReady() {
          return (
            this._getData() !== null &&
            this.isCacheValid({
              timestamp: this._lastUpdate,
            })
          );
        }
        get(t, e = null) {
          if (this._getData()) {
            return this.getNestedValue(this._getData(), t, e);
          } else {
            return e;
          }
        }
        async getAsync(t, e = null, n = {}) {
          try {
            const o = await this.load(n);
            return this.getNestedValue(o, t, e);
          } catch (o) {
            return e;
          }
        }
        async refresh() {
          return this.load({
            forceRefresh: true,
          });
        }
        async refreshData() {
          const t = await this.load({
            forceRefresh: true,
          });
          return t?.data || {};
        }
        async clearCache() {
          try {
            await this.setCachedData(null);
            this._configData = null;
            this._lastUpdate = 0;
          } catch (t) {}
        }
        getStatus() {
          return {
            isLoaded: !!this._getData(),
            isValid: this.isReady(),
            lastUpdate: this._lastUpdate,
            isLoading: this.isLoading,
          };
        }
        get titleName() {
          return this.get("data.titleName", "电商工具网");
        }
        get pluginName() {
          return this.get("data.pluginName", "工具插件");
        }
        get agentUrl() {
          return this.get("data.agentUrl", "");
        }
        get isVipEnabled() {
          return this.get("data.is_open_vip", false);
        }
        get isPluginEnabled() {
          return this.get("data.is_open_plugin", true);
        }
        get pluginImg() {
          return this.get("data.pluginImg", "");
        }
        get agentLogo() {
          return this.get("data.agentLogo", "");
        }
        get titleIcon() {
          return this.get("data.titleIcon", "");
        }
        get kfImg() {
          return this.get("data.kfImg", "");
        }
        get websiteType() {
          return this.get("data.website_type", 1);
        }
        get isUserRegisterEnabled() {
          return this.get("data.configData.switch_user_register", 0) === 1;
        }
        get isUserRechargeEnabled() {
          return this.get("data.switch_user_recharge", 0) === 1;
        }
        get isSmsLoginEnabled() {
          return this.get("data.is_switch_sms_login", false);
        }
        get rechargeAmount() {
          return this.get("data.configData.recharge_money", 30);
        }
        async fetchConfigFromServer() {
          this.isLoading = true;
          let t = null;
          for (let o = 1; o <= this.maxRetries; o++) {
            try {
              const t = await this.makeApiRequest();
              if (t && t.code === 0 && t.data) {
                const e = {
                  data: t,
                  timestamp: Date.now(),
                };
                this._configData = t;
                this._lastUpdate = e.timestamp;
                this.setCachedData(e).catch((t) => {});
                this.isLoading = false;
                return t;
              }
              throw new Error(`API返回错误: ${t?.msg || "未知错误"}`);
            } catch (n) {
              t = n;
              if (o < this.maxRetries) {
                await this.sleep(this.retryDelay * o);
              }
            }
          }
          this.isLoading = false;
          if (this._configData) {
            return this._configData;
          }
          const e = await this.getCachedData();
          if (e && e.data) {
            this._configData = e.data;
            this._lastUpdate = e.timestamp;
            return e.data;
          }
          throw new Error(`配置数据获取失败: ${t?.message || "网络错误"}`);
        }
        makeApiRequest() {
          return new Promise((t, e) => {
            (0, o.Vg)("/plugin/api/tools/config/new2025", {}, (n) => {
              if (n) {
                t(n);
              } else {
                e(new Error("API响应为空"));
              }
            });
          });
        }
        async getCachedData() {
          return new Promise((t) => {
            try {
              if (typeof i !== "function") {
                const e = localStorage.getItem(this.cacheKey);
                t(e ? JSON.parse(e) : null);
                return;
              }
              i({
                type: "get_storage",
                data: {
                  [this.cacheKey]: null,
                },
                fun: (e) => {
                  try {
                    if (e && e.result && e.result.args) {
                      const n = e.result.args[this.cacheKey];
                      t(n ? JSON.parse(n) : null);
                    } else {
                      t(null);
                    }
                  } catch (n) {
                    t(null);
                  }
                },
              });
            } catch (e) {
              t(null);
            }
          });
        }
        async setCachedData(t) {
          return new Promise((e) => {
            try {
              if (typeof i !== "function") {
                if (t === null) {
                  localStorage.removeItem(this.cacheKey);
                } else {
                  localStorage.setItem(this.cacheKey, JSON.stringify(t));
                }
                e();
                return;
              }
              const n = {};
              n[this.cacheKey] = t === null ? "" : JSON.stringify(t);
              i({
                type: "set_storage",
                data: n,
                fun: (t) => {
                  if (t && t.result) {
                    t.result.msg;
                  }
                  e();
                },
              });
            } catch (n) {
              e();
            }
          });
        }
        isCacheValid(t, e = this.defaultCacheTime) {
          return Date.now() - t.timestamp < e;
        }
        getNestedValue(t, e, n = null) {
          const o = e.split(".");
          let i = t;
          for (const a of o) {
            if (!i || typeof i !== "object" || !(a in i)) {
              return n;
            }
            i = i[a];
          }
          return i;
        }
        sleep(t) {
          return new Promise((e) => setTimeout(e, t));
        }
      }
      const r = new a();
      var s = r;
    },
    491: function (t, e, n) {
      "use strict";

      n.d(e, {
        $P: function () {
          return g;
        },
        Hw: function () {
          return f;
        },
        Vg: function () {
          return m;
        },
      });
      var o = n(6806);
      const i = window.ELEMENT
        ? window.ELEMENT.Message
        : window.ElementUI
          ? window.ElementUI.Message
          : null;
      const a = window.ELEMENT
        ? window.ELEMENT.MessageBox
        : window.ElementUI
          ? window.ElementUI.MessageBox
          : null;
      async function r() {
        try {
          const t = await (0, o.getUserToken)();
          return t || "";
        } catch (t) {
          return "";
        }
      }
      function s() {
        return (
          window.localStorage.getItem("cj-tools-plugin-token") ||
          (window.AppConfig && window.AppConfig.toolsPluginToken) ||
          ""
        );
      }
      function c() {
        if (window.vm_new && window.vm_new.$loading) {
          return window.vm_new.$loading({
            background: "rgba(0,0,0,0.1)",
          });
        } else {
          return null;
        }
      }
      function d(t) {
        if (i && i.error) {
          i.error(t || "服务器开小差了,请稍候再查！");
        } else {
          alert(t || "服务器开小差了,请稍候再查！");
        }
      }
      function l() {
        if (!window._isLoginInProgress && !window._isLoginDialogOpen) {
          if (window._tokenCache) {
            if (window._tokenCache.expires === 0) {
              setTimeout(() => {
                if (!window._tokenCache || !window._tokenCache.token) {
                  p();
                }
              }, 500);
              return;
            }
            if (window._tokenCache.token) {
              return;
            }
          }
          p();
        }
      }
      function p() {
        try {
          Promise.resolve()
            .then(n.bind(n, 6806))
            .then((e) => {
              const { showApiLoginDialog: n } = e;
              if (n) {
                n("登录已失效，请重新登录");
              } else {
                t();
              }
            })
            .catch((e) => {
              t();
            });
        } catch (e) {
          t();
        }
        function t() {
          if (a && a.alert) {
            a.alert("登录已失效，请重新登录", "提示", {
              type: "warning",
              confirmButtonText: "确定",
            });
          } else {
            alert("登录已失效，请重新登录");
          }
        }
      }
      function u(t) {
        if (window.vm_new && window.vm_new.openBlock) {
          window.vm_new.openBlock(t);
        } else if (a && a.alert) {
          a.alert("请完成滑块验证", "提示", {
            type: "warning",
          });
        } else {
          alert("请完成滑块验证");
        }
      }
      function g(t, e = {}, o, i = false, a, p = {}) {
        let g = "";
        if (!i) {
          g = c();
        }
        r()
          .then((r) => {
            p["tools-plugin-token"] = s();
            p["user-token"] = r;
            let c =
              (window.AppConfig && window.AppConfig.apiHost) ||
              "https://safe.koudai89.com";
            let f = t.indexOf("http") !== -1 ? t : c + t;
            $.ajax({
              type: "post",
              dataType: "json",
              data: e,
              url: f,
              headers: p,
              success: function (e) {
                if (!i && g) {
                  g.close();
                }
                if (e.code === 102 || e.code === 101) {
                  if (t.includes("/plugin/api/feature/track")) {
                    if (o) {
                      o(e);
                    }
                    return;
                  } else {
                    l();
                    return;
                  }
                }
                if (e.code !== 55555) {
                  if (o) {
                    o(e);
                  }
                } else {
                  u(e.data);
                }
              },
              error: function (t) {
                const r =
                  t &&
                  (t.statusText === "error" ||
                    t.status === 0 ||
                    (t.responseText &&
                      t.responseText.includes("Content Security Policy")));
                if (r) {
                  Promise.resolve()
                    .then(n.bind(n, 9264))
                    .then((t) => {
                      const n = t.default;
                      n.get(f, e, {
                        method: "POST",
                        headers: p,
                        body: e,
                      })
                        .then((t) => {
                          if (!i && g) {
                            g.close();
                          }
                          let e = null;
                          if (t && t.success && t.data) {
                            e = t.data;
                          } else if (t) {
                            e = t;
                          }
                          if (e) {
                            if (e.code === 102 || e.code === 101) {
                              l();
                              return;
                            }
                            if (e.code === 55555) {
                              u(e.data);
                              return;
                            }
                            if (o) {
                              o(e);
                            }
                          } else if (typeof a === "function") {
                            a(new Error("PluginAPI返回数据为空"));
                          } else {
                            d("请求失败");
                          }
                        })
                        .catch((t) => {
                          if (!i && g) {
                            g.close();
                          }
                          if (typeof a === "function") {
                            a(t);
                          } else {
                            d("请求失败");
                          }
                        });
                    })
                    .catch((e) => {
                      if (!i && g) {
                        g.close();
                      }
                      if (typeof a === "function") {
                        a(t);
                      } else {
                        d(t && t.statusText);
                      }
                    });
                } else {
                  if (!i && g) {
                    g.close();
                  }
                  if (typeof a === "function") {
                    a(t);
                  } else {
                    d(t && t.statusText);
                  }
                }
              },
            });
          })
          .catch((t) => {
            if (!i && g) {
              g.close();
            }
            if (typeof a === "function") {
              a(t);
            } else {
              d("获取登录信息失败");
            }
          });
      }
      function f(t, e = {}, o, i = false, a, p = {}) {
        let g = "";
        if (!i) {
          g = c();
        }
        r()
          .then((r) => {
            p["tools-plugin-token"] = s();
            p["user-token"] = r;
            p["Content-Type"] = "application/json";
            let c =
              (window.AppConfig && window.AppConfig.apiHost) ||
              "https://safe.koudai89.com";
            let f = t.indexOf("http") !== -1 ? t : c + t;
            $.ajax({
              type: "post",
              dataType: "json",
              contentType: "application/json",
              data: JSON.stringify(e),
              url: f,
              headers: p,
              success: function (e) {
                if (!i && g) {
                  g.close();
                }
                if (e.code === 102 || e.code === 101) {
                  if (t.includes("/plugin/api/feature/track")) {
                    if (o) {
                      o(e);
                    }
                    return;
                  } else {
                    l();
                    return;
                  }
                }
                if (e.code !== 55555) {
                  if (o) {
                    o(e);
                  }
                } else {
                  u(e.data);
                }
              },
              error: function (t) {
                const r =
                  t &&
                  (t.statusText === "error" ||
                    t.status === 0 ||
                    (t.responseText &&
                      t.responseText.includes("Content Security Policy")));
                if (r) {
                  Promise.resolve()
                    .then(n.bind(n, 9264))
                    .then((t) => {
                      const n = t.default;
                      n.post(f, e, {
                        headers: p,
                      })
                        .then((t) => {
                          if (!i && g) {
                            g.close();
                          }
                          let e = null;
                          if (t && t.success && t.data) {
                            e = t.data;
                          } else if (t) {
                            e = t;
                          }
                          if (e) {
                            if (e.code === 102 || e.code === 101) {
                              l();
                              return;
                            }
                            if (e.code === 55555) {
                              u(e.data);
                              return;
                            }
                            if (o) {
                              o(e);
                            }
                          } else if (typeof a === "function") {
                            a(new Error("PluginAPI返回数据为空"));
                          } else {
                            d("请求失败");
                          }
                        })
                        .catch((t) => {
                          if (!i && g) {
                            g.close();
                          }
                          if (typeof a === "function") {
                            a(t);
                          } else {
                            d("请求失败");
                          }
                        });
                    })
                    .catch((e) => {
                      if (!i && g) {
                        g.close();
                      }
                      if (typeof a === "function") {
                        a(t);
                      } else {
                        d(t && t.statusText);
                      }
                    });
                } else {
                  if (!i && g) {
                    g.close();
                  }
                  if (typeof a === "function") {
                    a(t);
                  } else {
                    d(t && t.statusText);
                  }
                }
              },
            });
          })
          .catch((t) => {
            if (!i && g) {
              g.close();
            }
            if (typeof a === "function") {
              a(t);
            } else {
              d("获取登录信息失败");
            }
          });
      }
      function m(t, e = {}, o, i = false, a, p = {}) {
        let g = "";
        if (!i) {
          g = c();
        }
        r()
          .then((r) => {
            p["tools-plugin-token"] = s();
            p["user-token"] = r;
            let c =
              (window.AppConfig && window.AppConfig.apiHost) ||
              "https://safe.koudai89.com";
            let f = t.indexOf("http") !== -1 ? t : c + t;
            $.ajax({
              type: "get",
              dataType: "json",
              data: e,
              url: f,
              headers: p,
              success: function (t) {
                if (!i && g) {
                  g.close();
                }
                if (t.code !== 102 && t.code !== 101) {
                  if (t.code !== 55555) {
                    if (o) {
                      o(t);
                    }
                  } else {
                    u(t.data);
                  }
                } else {
                  l();
                }
              },
              error: function (t) {
                const r =
                  t &&
                  (t.statusText === "error" ||
                    t.status === 0 ||
                    (t.responseText &&
                      t.responseText.includes("Content Security Policy")));
                if (r) {
                  Promise.resolve()
                    .then(n.bind(n, 9264))
                    .then((t) => {
                      const n = t.default;
                      let r = f;
                      if (e && Object.keys(e).length > 0) {
                        const t = $.param(e);
                        r += (r.includes("?") ? "&" : "?") + t;
                      }
                      n.get(
                        r,
                        {},
                        {
                          headers: p,
                        },
                      )
                        .then((t) => {
                          if (!i && g) {
                            g.close();
                          }
                          let e = null;
                          if (t && t.success && t.data) {
                            e = t.data;
                          } else if (t) {
                            e = t;
                          }
                          if (e) {
                            if (e.code === 102 || e.code === 101) {
                              l();
                              return;
                            }
                            if (e.code === 55555) {
                              u(e.data);
                              return;
                            }
                            if (o) {
                              o(e);
                            }
                          } else if (typeof a === "function") {
                            a(new Error("PluginAPI返回数据为空"));
                          } else {
                            d("请求失败");
                          }
                        })
                        .catch((t) => {
                          if (!i && g) {
                            g.close();
                          }
                          if (typeof a === "function") {
                            a(t);
                          } else {
                            d("请求失败");
                          }
                        });
                    })
                    .catch((e) => {
                      if (!i && g) {
                        g.close();
                      }
                      if (typeof a === "function") {
                        a(t);
                      } else {
                        d(t && t.statusText);
                      }
                    });
                } else {
                  if (!i && g) {
                    g.close();
                  }
                  if (typeof a === "function") {
                    a(t);
                  } else {
                    d(t && t.statusText);
                  }
                }
              },
            });
          })
          .catch((t) => {
            if (!i && g) {
              g.close();
            }
            if (typeof a === "function") {
              a(t);
            } else {
              d("获取登录信息失败");
            }
          });
      }
    },
    501: function (t, e, n) {
      "use strict";

      n.r(e);
      var o = n(1601);
      var i = n.n(o);
      var a = n(6314);
      var r = n.n(a);
      var s = r()(i());
      s.push([
        t.id,
        '#loginApp-gg[data-v-70ed3bf4]{top:0!important;left:0!important;z-index:2002!important;display:flex!important;align-items:center!important;justify-content:center!important;position:fixed!important;width:100%!important;height:100vh!important;background:rgba(0,0,0,.3)!important;transition:none!important;animation:none!important;opacity:1!important}.el-message-box__wrapper[data-v-70ed3bf4]{z-index:99999999999!important}#APP[data-v-70ed3bf4]{position:relative}#loginApp-gg .login[data-v-70ed3bf4]{width:835px!important;height:594px!important;background:#fff!important;border-radius:12px!important;opacity:1!important;display:flex!important;position:relative!important}#loginApp-gg .icon-close-gg[data-v-70ed3bf4]{font-size:30px!important;position:absolute!important;top:10px!important;right:10px!important;cursor:pointer!important}#loginApp-gg .el-icon-close[data-v-70ed3bf4]:before{color:#000!important}#loginApp-gg .login-left[data-v-70ed3bf4]{width:419px!important;height:594px!important;background:linear-gradient(180deg,#1e90fd,#0f77ff)!important;border-radius:12px 0 0 12px!important;opacity:1!important;position:relative!important;overflow:hidden!important}#loginApp-gg .login-left .login-yuan1[data-v-70ed3bf4]{right:20px!important;width:90px!important;height:90px!important;opacity:.8!important}#loginApp-gg .login-left .login-yuan1[data-v-70ed3bf4],#loginApp-gg .login-left .login-yuan2[data-v-70ed3bf4]{position:absolute!important;background:linear-gradient(180deg,hsla(0,0%,100%,0),hsla(0,0%,100%,.2))!important;border-radius:50%!important;filter:blur(undefinedpx)!important}#loginApp-gg .login-left .login-yuan2[data-v-70ed3bf4]{left:-50px!important;top:-10px!important;width:200px!important;height:200px!important;opacity:.5!important}#loginApp-gg .login-left .login-yuan3[data-v-70ed3bf4]{bottom:15px!important;right:-10px!important;position:absolute!important;border-radius:50%!important;width:100px!important;height:100px!important;background:linear-gradient(180deg,hsla(0,0%,100%,0),hsla(0,0%,100%,.2))!important;opacity:.8!important;filter:blur(undefinedpx)!important}#loginApp-gg .login-left .login-left-img[data-v-70ed3bf4]{margin:10px auto!important;width:150px!important;display:flex!important;justify-content:center!important;align-items:center!important;background:#fff!important}#loginApp-gg .login-left .login-left-title[data-v-70ed3bf4]{margin-top:78px!important;color:#fff!important;font-weight:600!important;margin-bottom:30px!important;font-size:20px!important;width:100%!important;text-align:center!important}#loginApp-gg .login-left .login-left-text[data-v-70ed3bf4]{color:#fff!important;margin-bottom:15px!important;font-size:14px!important}#loginApp-gg .login-right[data-v-70ed3bf4]{flex:1!important;width:416px!important;max-width:416px!important;padding:50px!important;box-sizing:border-box!important;overflow:hidden!important}#loginApp-gg .login-right .van[data-v-70ed3bf4]{display:flex!important;margin-bottom:50px!important}#loginApp-gg .login-right .van .van-col[data-v-70ed3bf4]{cursor:pointer!important;font-size:22px!important;line-height:24px!important;margin-right:52px!important}#loginApp-gg .login-right .van .chec[data-v-70ed3bf4]{font-weight:600!important;position:relative!important}#loginApp-gg .login-right .van .chec[data-v-70ed3bf4]:before{content:""!important;position:absolute!important;width:calc(100% - 10px)!important;height:5px!important;background:#0f77ff!important;top:35px!important;left:5px!important}#loginApp-gg .account-number[data-v-70ed3bf4]{margin:30px 15px 30px 20px!important;width:calc(100% - 35px)!important;max-width:280px!important;box-sizing:border-box!important}#loginApp-gg .form-row[data-v-70ed3bf4]{padding:0 15px!important;background:#e2efff!important;margin-bottom:32px!important;justify-content:flex-start!important;box-sizing:border-box!important}#loginApp-gg .form-row[data-v-70ed3bf4],#loginApp-gg .login-btn[data-v-70ed3bf4]{height:48px!important;border-radius:4px 4px 4px 4px!important;opacity:1!important;display:flex!important;align-items:center!important}#loginApp-gg .login-btn[data-v-70ed3bf4]{width:100%!important;background:#0f77ff!important;color:#fff!important;font-size:18px!important;justify-content:center!important;cursor:pointer!important}#loginApp-gg .register[data-v-70ed3bf4]{width:100%!important;text-align:center!important;color:#409eff!important;line-height:24px!important;font-size:16px!important;cursor:pointer!important;margin-top:50px!important;margin-bottom:30px!important}.contact-us-section[data-v-70ed3bf4]{position:absolute!important;bottom:20px!important;left:47px!important;right:47px!important;padding:12px!important;background:hsla(0,0%,100%,.9)!important;border-radius:8px!important;box-shadow:0 2px 8px rgba(0,0,0,.05)!important;z-index:101!important}.contact-title[data-v-70ed3bf4]{font-size:14px!important;font-weight:600!important;color:#333!important;margin-bottom:8px!important}.contact-content[data-v-70ed3bf4]{display:flex!important;justify-content:space-between!important;align-items:center!important;font-size:13px!important;color:#666!important}.contact-content span[data-v-70ed3bf4]{flex:1!important}.contact-link[data-v-70ed3bf4]{color:#409eff!important;cursor:pointer!important;text-decoration:underline!important;font-size:13px!important;transition:color .3s ease!important}.contact-link[data-v-70ed3bf4]:hover{color:#66b1ff!important}#loginApp-gg .login.login-Kdcm[data-v-70ed3bf4]{width:835px!important;height:594px!important;background:#fff!important;border-radius:13px!important;opacity:1!important;display:flex!important;position:relative!important;background-size:100% 100%!important;background-image:url(https://cdn.lipinduihuan.com/v2_build/assets/kdcm/login-bg.png)!important;transition:none!important;animation:none!important}#loginApp-gg .login.login-Kdcm .login-left[data-v-70ed3bf4]{width:419px!important;height:594px!important;background:none!important;border-radius:8px 0 0 8px!important;opacity:1!important;position:relative!important;overflow:hidden!important}#loginApp-gg .login-left .web-title[data-v-70ed3bf4]{position:absolute!important;top:45px!important;left:47px!important;font-size:36px!important;font-weight:600!important;font-family:BDZYJT!important;color:#333!important;line-height:1.667!important;text-align:center!important;z-index:53!important}#loginApp-gg .login-left .web-text[data-v-70ed3bf4]{position:absolute!important;top:90px!important;left:47px!important;font-size:18px!important;font-family:PingFang!important;color:#333!important;line-height:3.333!important;text-align:left!important;z-index:52!important}#loginApp-gg .login-left .texts[data-v-70ed3bf4]{position:absolute!important;top:181px!important;left:47px!important}#loginApp-gg .login-left .text-col-index[data-v-70ed3bf4]{margin-right:10px!important}#loginApp-gg .login-left .text-col[data-v-70ed3bf4]{font-size:17.605px!important;font-family:PingFang!important;color:rgba(51,51,51,.851)!important;line-height:1.363!important;text-align:left!important;-moz-transform:matrix(1.0224290942,0,0,1.0224290942,0,0)!important;-webkit-transform:matrix(1.0224290942,0,0,1.0224290942,0,0)!important;-ms-transform:matrix(1.0224290942,0,0,1.0224290942,0,0)!important;margin-bottom:27px!important;z-index:15!important}#loginApp-gg .login-left .text-botton[data-v-70ed3bf4]{font-size:16px!important;font-family:PingFang!important;color:#000!important;text-decoration:underline!important;text-transform:uppercase!important;line-height:1.2!important;-moz-transform:scaleY(.94)!important;-webkit-transform:scaleY(.94)!important;-ms-transform:scaleY(.94)!important;position:absolute!important;left:129px!important;top:514px!important;z-index:50!important;cursor:pointer!important}#loginApp-gg .close[data-v-70ed3bf4]{width:18px!important;height:18px!important;right:-13px!important;top:-27px!important;z-index:3!important}#loginApp-gg .close[data-v-70ed3bf4],#loginApp-gg .close-bg[data-v-70ed3bf4]{position:absolute!important;font-size:28px!important;font-weight:500!important;color:#fff!important;cursor:pointer!important}#loginApp-gg .close-bg[data-v-70ed3bf4]{right:-21px!important;top:-26px!important;width:24px!important;height:24px!important;border-radius:50%!important;z-index:2!important}.close:hover+.close-bg[data-v-70ed3bf4]{background-color:#2e8ded!important}#loginApp-gg .login-right-kdcm[data-v-70ed3bf4]{flex:1!important;width:416px!important;max-width:416px!important;padding:0!important;overflow:hidden!important;box-sizing:border-box!important}#loginApp-gg .login-right-kdcm .van[data-v-70ed3bf4]{display:flex!important;justify-content:center!important;margin-bottom:50px!important;margin-top:50px!important}#loginApp-gg .login-right-kdcm .van .van-col[data-v-70ed3bf4]{cursor:pointer!important;font-size:26px!important;line-height:24px!important;font-weight:600!important;transition:all .3s ease!important;color:#999!important}#loginApp-gg .login-right-kdcm .van .van-col[data-v-70ed3bf4]:hover{color:#0f77ff!important}#loginApp-gg .login-right-kdcm .van .chec[data-v-70ed3bf4]{font-weight:600!important;position:relative!important;color:#0f77ff!important}#loginApp-gg .login-right-kdcm .van .chec[data-v-70ed3bf4]:before{content:""!important;position:absolute!important;width:calc(100% - 10px)!important;height:5px!important;background:#0f77ff!important;top:35px!important;left:5px!important}#loginApp-gg .login.login-Kdcm .account-number[data-v-70ed3bf4]{margin:30px 15px 30px 20px!important;width:calc(100% - 35px)!important;max-width:280px!important;box-sizing:border-box!important}#loginApp-gg .login.login-Kdcm .form-row[data-v-70ed3bf4]{height:48px!important;padding:0 10px!important;background:#fff!important;border-radius:0!important;border-bottom:1px solid #aaa!important;opacity:1!important;margin-bottom:32px!important;display:flex!important;justify-content:start!important;align-items:center!important}.kdcm-input-row[data-v-70ed3bf4]{margin-bottom:16px!important;position:relative!important}.kdcm-input[data-v-70ed3bf4]{width:100%!important;max-width:100%!important;box-sizing:border-box!important}#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__inner[data-v-70ed3bf4]{width:100%!important;height:36px!important;line-height:36px!important;border:1px solid #dcdfe6!important;border-radius:4px!important;font-size:14px!important;padding:0 15px 0 35px!important;background-color:#f5f7fa!important;color:#606266!important;transition:all .3s ease!important;box-sizing:border-box!important}#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__inner[data-v-70ed3bf4]:focus{border-color:#0f77ff!important;background-color:#fff!important;box-shadow:0 0 0 2px rgba(15,119,255,.1)!important}#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__inner[data-v-70ed3bf4]:hover{border-color:#c0c4cc!important;background-color:#fff!important}#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__prefix[data-v-70ed3bf4]{left:10px!important;top:0!important;height:36px!important;line-height:36px!important;color:#909399!important;font-size:14px!important;display:flex!important;align-items:center!important;justify-content:center!important;position:absolute!important;width:25px!important}#loginApp-gg .login.login-Kdcm .kdcm-input.is-focus .el-input__prefix[data-v-70ed3bf4]{color:#0f77ff!important}#loginApp-gg .kdcm-input .el-input__prefix i[data-v-70ed3bf4],#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__prefix i[data-v-70ed3bf4]{display:flex!important;align-items:center!important;justify-content:center!important;height:100%!important;width:100%!important}#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__inner[data-v-70ed3bf4]::-moz-placeholder{color:#c0c4cc!important;font-size:13px!important}#loginApp-gg .login.login-Kdcm .kdcm-input .el-input__inner[data-v-70ed3bf4]::placeholder{color:#c0c4cc!important;font-size:13px!important}.kdcm-input-with-code[data-v-70ed3bf4]{position:relative!important}.kdcm-input-with-code .kdcm-input[data-v-70ed3bf4]{width:calc(100% - 110px)!important;display:inline-block!important}.kdcm-input-with-code .register-code[data-v-70ed3bf4]{position:absolute!important;right:0!important;top:0!important;height:36px!important;width:100px!important;border-radius:4px!important;cursor:pointer!important;border:1px solid #dcdfe6!important}.kdcm-input-with-sms[data-v-70ed3bf4]{position:relative!important}.kdcm-input-with-sms .kdcm-input[data-v-70ed3bf4]{width:calc(100% - 85px)!important;display:inline-block!important}#loginApp-gg .login.login-Kdcm .kdcm-input-with-sms .postCode[data-v-70ed3bf4]{position:absolute!important;right:0!important;top:0!important;height:34px!important;width:78px!important;line-height:34px!important;text-align:center!important;cursor:pointer!important;color:#0f77ff!important;font-size:11px!important;border:1px solid #0f77ff!important;border-radius:3px!important;background:#fff!important;transition:all .3s ease!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Hiragino Sans GB,Microsoft YaHei,Helvetica Neue,Helvetica,Arial,sans-serif!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;padding:0!important;border-left:none!important}#loginApp-gg .login-btn-kdcm[data-v-70ed3bf4],#loginApp-gg .login.login-Kdcm .kdcm-input-with-sms .postCode[data-v-70ed3bf4]:hover{background:#0f77ff!important;color:#fff!important}#loginApp-gg .login-btn-kdcm[data-v-70ed3bf4]{width:100%!important;height:32px!important;border-radius:4px 4px 4px 4px!important;opacity:1!important;display:flex!important;align-items:center!important;font-size:14px!important;justify-content:center!important;cursor:pointer!important;margin-top:20px!important}#loginApp-gg .login.login-Kdcm .register[data-v-70ed3bf4]{width:100%!important;text-align:center!important;color:#666!important;line-height:24px!important;font-size:16px!important;cursor:pointer!important;margin-top:30px!important;margin-bottom:30px!important}#loginApp-gg[data-v-70ed3bf4] ::-webkit-input-placeholder{color:#999!important;font-size:16px!important}#loginApp-gg[data-v-70ed3bf4] :-moz-placeholder{color:#999!important;font-size:16px!important}#loginApp-gg[data-v-70ed3bf4] ::moz-placeholder{color:#999!important;font-size:16px!important}#loginApp-gg[data-v-70ed3bf4] :-ms-input-placeholder{color:#999!important;font-size:16px!important}#loginApp-gg .login-icon[data-v-70ed3bf4]{color:#409eff!important;font-size:20px!important;margin-right:10px!important;display:flex!important;align-items:center!important;align-self:center!important;height:48px!important;width:20px!important;justify-content:center!important;flex-shrink:0!important}#loginApp-gg .postCode[data-v-70ed3bf4]{right:8px!important;top:8px!important;font-size:16px!important;color:#333!important;padding:0 23px!important;border-left:2px solid #666!important}#loginApp-gg .postCode[data-v-70ed3bf4],#loginApp-gg .register-code[data-v-70ed3bf4]{position:absolute!important;cursor:pointer!important}#loginApp-gg .register-code[data-v-70ed3bf4]{height:38px!important;width:120px!important;top:1px!important;right:1px!important}#loginApp-gg .fjmm[data-v-70ed3bf4]{color:#409eff!important;line-height:24px!important;font-size:16px!important;cursor:pointer!important}#loginApp-gg .register-text[data-v-70ed3bf4]{display:none!important}#loginApp-gg .el-checkbox__input.is-checked .el-checkbox__inner[data-v-70ed3bf4],.el-checkbox__input.is-indeterminate .el-checkbox__inner[data-v-70ed3bf4]{background-color:#409eff!important;border-color:#409eff!important}#loginApp-gg .el-checkbox__inner[data-v-70ed3bf4]:hover{border-color:#409eff!important}#loginApp-gg .qr-content[data-v-70ed3bf4]{position:relative!important;width:230px!important;height:230px!important;background:#fff!important;border:1px solid #e9e9e9!important;border-radius:6px!important;padding:10px!important;box-sizing:border-box!important;margin:15px auto!important}#loginApp-gg .qr-content .wx-img-center[data-v-70ed3bf4]{background:#fff!important;border-radius:50%!important;padding:5px!important;position:absolute!important;top:calc(50% - 30px)!important;left:calc(50% - 30px)!important;width:50px!important;height:50px!important}#loginApp-gg .btn-tip[data-v-70ed3bf4]{height:33px!important;background:#2e8ded!important;border-radius:8px!important;color:#fff!important;font-size:15px!important;text-align:center!important;line-height:33px!important;margin:13px auto!important;padding:0 20px!important;max-width:270px!important}.text-song[data-v-70ed3bf4]{font-family:Avenir,Helvetica,Arial,sans-serif!important}#loginApp-gg .tsk-view[data-v-70ed3bf4]{transform:scale(.7)!important;position:absolute!important;top:10px!important;right:58px!important;z-index:100!important}#loginApp-gg .tsk-view .zfx[data-v-70ed3bf4]{width:160px!important;height:40px!important;border:1px solid #409eff!important;background-color:#eef5fe!important;border-radius:6px!important}#loginApp-gg .tsk-view .sjx[data-v-70ed3bf4]{position:absolute!important;top:11px!important;right:-19px!important;width:0!important;height:0!important;border:10px solid transparent!important;border-bottom-color:#409eff!important;margin-left:10px!important;-moz-transform:rotate(-270deg)!important;-webkit-transform:rotate(-270deg)!important}.tsk-view .sjx[data-v-70ed3bf4]:after{content:""!important;display:block!important;width:0!important;height:0!important;border:10px solid transparent!important;border-bottom-color:#eef5fe!important;position:relative!important;top:-9px!important;left:-10px!important}#loginApp-gg .tsk-view .sjx-text[data-v-70ed3bf4]{top:6px!important;left:19px!important;font-size:20px!important;position:absolute!important;z-index:20!important;color:#409eff!important;cursor:pointer!important;line-height:30px!important}#loginApp-gg .tsk-view .toggle[data-v-70ed3bf4]{width:100px!important;height:100px!important}#loginApp-gg .tsk-view .toggle[data-v-70ed3bf4],#loginApp-gg .tsk-view .toggle-pc[data-v-70ed3bf4]{position:absolute!important;top:-14px!important;right:-109px!important;overflow:hidden!important;cursor:pointer!important}#loginApp-gg .tsk-view .toggle-pc[data-v-70ed3bf4]{width:90px!important;height:80px!important}.toggle-pc[data-v-70ed3bf4]:after{content:""!important;position:absolute!important;width:121px!important;height:69px!important;background-color:#fff!important;transform:rotate(45deg)!important;left:-42px!important;top:52px!important}.cj-kf[data-v-70ed3bf4]{position:relative!important;margin-left:15px!important;cursor:pointer!important}.cj-kf-view[data-v-70ed3bf4]{box-shadow:2px 2px 10px #aaa!important;position:absolute!important;display:none!important;padding:10px!important;background:#fff!important;border-radius:5px!important;z-index:1!important;top:25px!important;right:-6px!important;border:1px solid #eee!important}.cj-kf:hover .cj-kf-view[data-v-70ed3bf4]{display:block!important}#loginApp-gg .kf-view[data-v-70ed3bf4]{font-size:14px!important;color:#999!important;position:absolute!important;bottom:0!important;right:0!important;width:378px!important;height:40px!important;background-color:#eef5fe!important;display:flex!important;justify-content:space-between!important;padding:0 20px!important;align-items:center!important}.agentDetailLogo img[data-v-70ed3bf4]{width:30px!important}.gg-flex-spb[data-v-70ed3bf4]{display:flex!important;justify-content:space-between!important;align-items:center!important}#loginApp-gg .login.login-Kdcm .el-checkbox[data-v-70ed3bf4]{height:20px!important;line-height:20px!important}#loginApp-gg .login.login-Kdcm .el-checkbox__label[data-v-70ed3bf4]{font-size:14px!important;color:#a6a9ad!important}@media(max-width:768px){#loginApp-gg .login[data-v-70ed3bf4]{width:90%!important;height:auto!important;flex-direction:column!important}#loginApp-gg .login-left[data-v-70ed3bf4]{width:100%!important;height:200px!important}#loginApp-gg .login-right[data-v-70ed3bf4]{width:100%!important;padding:20px!important}}',
        "",
      ]);
      e.default = s;
    },
    4959: function (t, e, n) {
      "use strict";

      n.r(e);
      var o = n(1601);
      var i = n.n(o);
      var a = n(6314);
      var r = n.n(a);
      var s = r()(i());
      s.push([
        t.id,
        '.user-info-component[data-v-6edc05a4]{display:inline-flex;align-items:center}.user-center-overlay[data-v-6edc05a4]{position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;z-index:9999;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.user-center-modal[data-v-6edc05a4]{width:95vw;max-width:1200px;height:85vh;max-height:750px;background:#fff;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.3);overflow:hidden;animation:modalSlideIn-6edc05a4 .4s cubic-bezier(.25,.46,.45,.94);display:flex;flex-direction:column}@keyframes modalSlideIn-6edc05a4{0%{opacity:0;transform:scale(.8) translateY(60px)}to{opacity:1;transform:scale(1) translateY(0)}}.user-center-modal .dashboard-header[data-v-6edc05a4]{background:linear-gradient(135deg,#097fff,#0066e6);flex-shrink:0}.user-center-modal .dashboard-header .header-content[data-v-6edc05a4]{padding:0 20px;height:60px;display:flex;align-items:center;justify-content:space-between}.user-center-modal .dashboard-header .header-content .header-left .header-title[data-v-6edc05a4]{margin:0;color:#fff;font-size:20px;font-weight:600}.user-center-modal .dashboard-header .header-content .header-left .header-title i[data-v-6edc05a4]{margin-right:8px;color:#fff}.user-center-modal .dashboard-header .header-content .header-right[data-v-6edc05a4]{display:flex;gap:8px;align-items:center}.user-center-modal .dashboard-header .header-content .header-right .header-btn[data-v-6edc05a4]{width:32px;height:32px;border-radius:50%;background:hsla(0,0%,100%,.2);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .3s;color:#fff}.user-center-modal .dashboard-header .header-content .header-right .header-btn[data-v-6edc05a4]:hover{background:hsla(0,0%,100%,.3);transform:scale(1.05)}.user-center-modal .dashboard-header .header-content .header-right .header-btn i[data-v-6edc05a4]{font-size:14px}.user-center-modal .dashboard-body[data-v-6edc05a4]{flex:1;display:flex;overflow:hidden}.user-center-modal .dashboard-body .left-panel[data-v-6edc05a4]{width:240px;background:#f5f7fa;padding:14px;overflow-y:auto;flex-shrink:0}.user-center-modal .dashboard-body .left-panel .website-info-card[data-v-6edc05a4]{background:linear-gradient(135deg,#097fff,#0066e6);border-radius:12px;box-shadow:0 4px 20px rgba(9,127,255,.25);padding:16px;margin-bottom:14px;color:#fff}.user-center-modal .dashboard-body .left-panel .website-info-card .website-header[data-v-6edc05a4]{display:flex;align-items:center;gap:12px;margin-bottom:12px}.user-center-modal .dashboard-body .left-panel .website-info-card .website-header .website-logo[data-v-6edc05a4]{width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:hsla(0,0%,100%,.2);border-radius:8px;flex-shrink:0}.user-center-modal .dashboard-body .left-panel .website-info-card .website-header .website-logo img[data-v-6edc05a4]{width:28px;height:28px;-o-object-fit:contain;object-fit:contain}.user-center-modal .dashboard-body .left-panel .website-info-card .website-header .website-title[data-v-6edc05a4]{flex:1}.user-center-modal .dashboard-body .left-panel .website-info-card .website-header .website-title .title-name[data-v-6edc05a4]{font-size:16px;font-weight:600;line-height:1.3;margin-bottom:2px}.user-center-modal .dashboard-body .left-panel .website-info-card .website-header .website-title .plugin-name[data-v-6edc05a4]{font-size:12px;opacity:.8;line-height:1.2}.user-center-modal .dashboard-body .left-panel .website-info-card .website-url[data-v-6edc05a4]{display:flex;align-items:center;gap:6px;font-size:13px;opacity:.9;padding:8px 12px;background:hsla(0,0%,100%,.1);border-radius:6px}.user-center-modal .dashboard-body .left-panel .website-info-card .website-url i[data-v-6edc05a4]{font-size:14px}.user-center-modal .dashboard-body .left-panel .qrcode-card[data-v-6edc05a4]{background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.1);padding:16px;margin-bottom:14px;text-align:center}.user-center-modal .dashboard-body .left-panel .qrcode-card .qrcode-header[data-v-6edc05a4]{display:flex;align-items:center;justify-content:center;gap:6px;margin-bottom:12px;color:#67c23a;font-size:14px;font-weight:600}.user-center-modal .dashboard-body .left-panel .qrcode-card .qrcode-header i[data-v-6edc05a4]{font-size:16px}.user-center-modal .dashboard-body .left-panel .qrcode-card .qrcode-image[data-v-6edc05a4]{width:120px;height:120px;margin:0 auto 10px;border:2px solid #f0f0f0;border-radius:8px;overflow:hidden}.user-center-modal .dashboard-body .left-panel .qrcode-card .qrcode-image img[data-v-6edc05a4]{width:100%;height:100%;-o-object-fit:cover;object-fit:cover}.user-center-modal .dashboard-body .left-panel .qrcode-card .qrcode-tip[data-v-6edc05a4]{font-size:12px;color:#666;line-height:1.3}.user-center-modal .dashboard-body .left-panel .contact-card[data-v-6edc05a4]{background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.1);padding:16px;margin-bottom:14px}.user-center-modal .dashboard-body .left-panel .contact-card .contact-header[data-v-6edc05a4]{margin-bottom:12px;padding-bottom:8px;border-bottom:1px solid #f0f0f0}.user-center-modal .dashboard-body .left-panel .contact-card .contact-header h4[data-v-6edc05a4]{margin:0;font-size:14px;font-weight:600;color:#333;display:flex;align-items:center;gap:6px}.user-center-modal .dashboard-body .left-panel .contact-card .contact-header h4 i[data-v-6edc05a4]{color:#67c23a;font-size:16px}.user-center-modal .dashboard-body .left-panel .contact-card .contact-info[data-v-6edc05a4]{padding:8px;background:#f8f9fa;border-radius:6px}.user-center-modal .dashboard-body .left-panel .contact-card .contact-info .contact-item[data-v-6edc05a4]{display:flex;align-items:center;margin-bottom:8px;font-size:11px}.user-center-modal .dashboard-body .left-panel .contact-card .contact-info .contact-item[data-v-6edc05a4]:last-child{margin-bottom:0}.user-center-modal .dashboard-body .left-panel .contact-card .contact-info .contact-item>i[data-v-6edc05a4]{color:#909399;margin-right:6px;width:14px;font-size:12px}.user-center-modal .dashboard-body .left-panel .contact-card .contact-info .contact-item span[data-v-6edc05a4]{color:#333}.user-center-modal .dashboard-body .left-panel .user-info-card[data-v-6edc05a4]{background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.1);padding:14px;margin-bottom:14px}.user-center-modal .dashboard-body .left-panel .user-info-card .user-avatar-section[data-v-6edc05a4]{display:flex;align-items:center;gap:10px}.user-center-modal .dashboard-body .left-panel .user-info-card .user-avatar-section .user-basic-info[data-v-6edc05a4]{flex:1}.user-center-modal .dashboard-body .left-panel .user-info-card .user-avatar-section .user-basic-info .username[data-v-6edc05a4]{font-size:14px;font-weight:600;color:#333;margin-bottom:4px}.user-center-modal .dashboard-body .left-panel .user-info-card .user-avatar-section .user-basic-info .vip-info .vip-badge[data-v-6edc05a4]{display:inline-flex;align-items:center;gap:3px;background:#e6a23c;color:#fff;padding:2px 5px;border-radius:8px;font-size:10px}.user-center-modal .dashboard-body .left-panel .user-info-card .user-avatar-section .user-basic-info .vip-info .vip-badge.is-vip[data-v-6edc05a4]{background:linear-gradient(45deg,#e6a23c,#f56c6c)}.user-center-modal .dashboard-body .left-panel .user-info-card .user-avatar-section .user-basic-info .vip-info .vip-badge i[data-v-6edc05a4]{font-size:10px}.user-center-modal .dashboard-body .left-panel .user-info-card .user-actions[data-v-6edc05a4]{margin-top:10px;padding-top:10px;border-top:1px solid #f0f0f0;text-align:center}.user-center-modal .dashboard-body .left-panel .user-info-card .user-actions .logout-btn[data-v-6edc05a4]{color:#909399;font-size:12px;padding:4px 8px;transition:all .3s ease}.user-center-modal .dashboard-body .left-panel .user-info-card .user-actions .logout-btn[data-v-6edc05a4]:hover{color:#f56c6c;background-color:hsla(0,87%,69%,.1)}.user-center-modal .dashboard-body .left-panel .user-info-card .user-actions .logout-btn i[data-v-6edc05a4]{margin-right:4px;font-size:12px}.user-center-modal .dashboard-body .left-panel .balance-card[data-v-6edc05a4]{background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.1);padding:14px;text-align:center}.user-center-modal .dashboard-body .left-panel .balance-card .balance-header[data-v-6edc05a4]{display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:10px;color:#666;font-size:12px}.user-center-modal .dashboard-body .left-panel .balance-card .balance-header i[data-v-6edc05a4]{color:#e6a23c;font-size:14px}.user-center-modal .dashboard-body .left-panel .balance-card .balance-amount[data-v-6edc05a4]{font-size:24px;font-weight:700;color:#e6a23c;margin-bottom:10px}.user-center-modal .dashboard-body .left-panel .balance-card .recharge-btn[data-v-6edc05a4]{width:100%;font-size:12px}.user-center-modal .dashboard-body .main-content[data-v-6edc05a4]{flex:1;display:flex;flex-direction:column;gap:12px;padding:12px;overflow-y:hidden;min-height:0}.user-center-modal .dashboard-body .main-content .content-section[data-v-6edc05a4]{background:#fff;border-radius:8px;box-shadow:0 2px 12px rgba(0,0,0,.08);padding:14px}.user-center-modal .dashboard-body .main-content .content-section .section-header[data-v-6edc05a4]{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.user-center-modal .dashboard-body .main-content .content-section .section-header h3[data-v-6edc05a4]{margin:0;font-size:16px;font-weight:600;color:#333;display:flex;align-items:center;gap:6px}.user-center-modal .dashboard-body .main-content .content-section .section-header h3 i[data-v-6edc05a4]{color:#097fff}.user-center-modal .dashboard-body .main-content .plugin-tools-section[data-v-6edc05a4]{flex:1;min-height:0}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container[data-v-6edc05a4]{display:flex;gap:12px;height:280px;overflow:hidden}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact[data-v-6edc05a4]{width:140px;min-width:140px;background:#f5f7fa;border-radius:8px;padding:8px;overflow-y:auto}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item[data-v-6edc05a4]{display:flex;align-items:center;padding:8px 6px;margin-bottom:4px;border-radius:6px;cursor:pointer;transition:all .3s;background:transparent;min-height:36px}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item[data-v-6edc05a4]:hover{background:rgba(9,127,255,.1)}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item.active[data-v-6edc05a4]{background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.08)}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item.active .tab-name[data-v-6edc05a4]{color:#303133;font-weight:600}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item .tab-icon[data-v-6edc05a4]{width:20px;height:20px;margin-right:6px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item .tab-icon i[data-v-6edc05a4]{font-size:14px;transition:color .3s}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .platform-tabs-compact .platform-tab-item .tab-name[data-v-6edc05a4]{flex:1;font-size:12px;color:#606266;transition:all .3s;line-height:1.2;word-break:keep-all;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact[data-v-6edc05a4]{flex:1;overflow-y:auto;padding:8px}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact[data-v-6edc05a4]::-webkit-scrollbar{width:4px}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact[data-v-6edc05a4]::-webkit-scrollbar-thumb{background:#dcdfe6;border-radius:2px}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact[data-v-6edc05a4]::-webkit-scrollbar-thumb:hover{background:#c0c4cc}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact[data-v-6edc05a4]{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;padding:0}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact[data-v-6edc05a4]{border:1px solid #e1e8ed;border-radius:8px;padding:12px;background:#fff;transition:all .3s;cursor:pointer;position:relative}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact.active[data-v-6edc05a4]{border-color:#67c23a;background:rgba(103,194,58,.05)}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact.inactive[data-v-6edc05a4]{opacity:.75;background:hsla(220,4%,58%,.05)}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact.expired[data-v-6edc05a4]{border-color:#f56c6c;background:hsla(0,87%,69%,.05)}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact[data-v-6edc05a4]:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,.1)}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact .tool-info[data-v-6edc05a4]{margin-bottom:10px}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact .tool-info .tool-name[data-v-6edc05a4]{font-weight:600;color:#333;font-size:14px;margin-bottom:4px;line-height:1.3}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact .tool-info .tool-description[data-v-6edc05a4]{color:#666;font-size:11px;line-height:1.4}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact .tool-status-action[data-v-6edc05a4]{display:flex;justify-content:flex-end;align-items:center}.user-center-modal .dashboard-body .main-content .plugin-tools-section .plugin-tools-container .tools-content-compact .tools-grid-compact .tool-card-compact .tool-status-action[data-v-6edc05a4] .el-tag{border-radius:4px;font-size:10px;padding:2px 6px}.user-center-modal .dashboard-body .main-content .update-section[data-v-6edc05a4]{flex:0 0 auto}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper[data-v-6edc05a4]{position:relative}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .update-notices-fixed[data-v-6edc05a4]{height:180px;overflow-y:auto;position:relative;padding-right:8px;border:1px solid #f0f0f0;border-radius:6px;background:#fafbfc;padding:8px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .update-notices-fixed[data-v-6edc05a4]::-webkit-scrollbar{width:6px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .update-notices-fixed[data-v-6edc05a4]::-webkit-scrollbar-track{background:#f5f7fa;border-radius:3px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .update-notices-fixed[data-v-6edc05a4]::-webkit-scrollbar-thumb{background:#c0c4cc;border-radius:3px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .update-notices-fixed[data-v-6edc05a4]::-webkit-scrollbar-thumb:hover{background:#a4a9ae}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .load-more-compact[data-v-6edc05a4]{display:flex;justify-content:center;margin-top:8px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .load-more-compact .load-more-link[data-v-6edc05a4]{display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:16px;background:#f5f7fa;color:#097fff;font-size:12px;cursor:pointer;transition:all .3s ease;border:1px solid transparent}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .load-more-compact .load-more-link[data-v-6edc05a4]:hover{background:rgba(9,127,255,.1);border-color:#097fff;color:#0066e6;transform:translateY(-1px);box-shadow:0 2px 6px rgba(9,127,255,.25)}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .load-more-compact .load-more-link:hover i[data-v-6edc05a4]{transform:scale(1.1)}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .load-more-compact .load-more-link .load-more-text[data-v-6edc05a4]{font-weight:500;white-space:nowrap}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .load-more-compact .load-more-link i[data-v-6edc05a4]{font-size:12px;transition:transform .3s ease}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign[data-v-6edc05a4]{border:1px solid #e1e8ed;border-radius:6px;padding:10px;margin-bottom:8px;transition:all .3s;background:#fff}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign[data-v-6edc05a4]:last-child{margin-bottom:0}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign.latest[data-v-6edc05a4]{border-color:#f56c6c;background:linear-gradient(135deg,hsla(0,87%,69%,.05),#fff);position:relative}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign.latest[data-v-6edc05a4]:before{content:"";position:absolute;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#f56c6c,#f78989);border-radius:8px 8px 0 0}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign.newly-loaded[data-v-6edc05a4]{animation:highlightNew-6edc05a4 3s ease-out;position:relative}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign.newly-loaded[data-v-6edc05a4]:after{content:"";position:absolute;top:-2px;left:-2px;right:-2px;bottom:-2px;background:linear-gradient(135deg,rgba(9,127,255,.15),rgba(0,102,230,.08));border-radius:8px;z-index:-1;opacity:1;animation:fadeHighlight-6edc05a4 3s ease-out}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign[data-v-6edc05a4]:hover{box-shadow:0 2px 8px rgba(0,0,0,.08)}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-header[data-v-6edc05a4]{display:flex;justify-content:flex-start;align-items:center;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid #f0f0f0}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-header .notice-meta[data-v-6edc05a4]{display:flex;align-items:center;gap:10px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-header .notice-meta .notice-date[data-v-6edc05a4]{font-size:13px;color:#666;font-weight:500}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item[data-v-6edc05a4]{display:flex;align-items:flex-start;margin-bottom:6px;padding:6px;background:#f8f9fa;border-radius:4px;transition:all .2s}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item[data-v-6edc05a4]:last-child{margin-bottom:0}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item[data-v-6edc05a4]:hover{background:#f0f2f5}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item .update-icon[data-v-6edc05a4]{width:20px;height:20px;display:flex;align-items:center;justify-content:center;border-radius:3px;background:rgba(9,127,255,.1);margin-right:6px;flex-shrink:0}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item .update-icon i[data-v-6edc05a4]{font-size:10px;color:#097fff}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item .update-content[data-v-6edc05a4]{flex:1;min-width:0}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item .update-content .update-type-and-desc[data-v-6edc05a4]{display:flex;align-items:flex-start;gap:8px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item .update-content .update-type-and-desc .update-type-tag[data-v-6edc05a4]{font-weight:500;border-radius:3px;font-size:10px;padding:2px 5px;flex-shrink:0;margin-top:1px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .notice-item-redesign .notice-content .update-item .update-content .update-type-and-desc .update-description[data-v-6edc05a4]{font-size:11px;line-height:1.3;color:#333;word-wrap:break-word;white-space:pre-wrap;flex:1}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .no-notices[data-v-6edc05a4]{text-align:center;padding:40px 20px;color:#909399}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .no-notices i[data-v-6edc05a4]{font-size:36px;color:#c0c4cc;margin-bottom:12px;display:block}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .no-notices p[data-v-6edc05a4]{margin:0;font-size:14px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .no-update-content[data-v-6edc05a4]{text-align:center;padding:20px;color:#909399;background:#f8f9fa;border-radius:6px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .no-update-content i[data-v-6edc05a4]{font-size:24px;color:#c0c4cc;margin-right:8px}.user-center-modal .dashboard-body .main-content .update-section .update-notices-wrapper .no-update-content span[data-v-6edc05a4]{font-size:13px}.user-center-modal .dashboard-body .right-panel[data-v-6edc05a4]{width:240px;display:flex;flex-direction:column;gap:16px;padding:16px;background:#f5f7fa;overflow-y:auto}.user-center-modal .dashboard-body .right-panel .user-details-card[data-v-6edc05a4]{background:#fff;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,.1);padding:16px}.user-center-modal .dashboard-body .right-panel .user-details-card .detail-item[data-v-6edc05a4]{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid #f0f0f0;font-size:12px}.user-center-modal .dashboard-body .right-panel .user-details-card .detail-item[data-v-6edc05a4]:last-child{border-bottom:none}.user-center-modal .dashboard-body .right-panel .user-details-card .detail-item .label[data-v-6edc05a4]{color:#666}.user-center-modal .dashboard-body .right-panel .user-details-card .detail-item .value[data-v-6edc05a4]{color:#333;font-weight:500}.user-center-modal .dashboard-body .right-panel .service-info .service-content .qr-wrapper[data-v-6edc05a4]{display:flex;justify-content:center;margin-bottom:12px}.user-center-modal .dashboard-body .right-panel .service-info .service-content .qr-wrapper .qr-placeholder[data-v-6edc05a4]{width:100px;height:100px;background:#f0f2f5;border:2px dashed #d9d9d9;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#999;font-size:12px}.user-center-modal .dashboard-body .right-panel .service-info .service-content .website-info[data-v-6edc05a4]{text-align:center}.user-center-modal .dashboard-body .right-panel .service-info .service-content .website-info .website-title[data-v-6edc05a4]{font-weight:600;color:#097fff;margin-bottom:4px;font-size:13px}.user-center-modal .dashboard-body .right-panel .service-info .service-content .website-info .website-url[data-v-6edc05a4]{color:#666;font-size:11px;text-decoration:none}.user-center-modal .dashboard-body .right-panel .service-info .service-content .website-info .website-url[data-v-6edc05a4]:hover{color:#097fff}@keyframes highlightNew-6edc05a4{0%{transform:scale(1.02);box-shadow:0 4px 20px rgba(9,127,255,.3)}to{transform:scale(1);box-shadow:none}}@keyframes fadeHighlight-6edc05a4{0%{opacity:1}70%{opacity:.6}to{opacity:0}}@media(max-width:1024px){.user-center-modal .dashboard-body .left-panel[data-v-6edc05a4],.user-center-modal .dashboard-body .right-panel[data-v-6edc05a4]{width:200px}}',
        "",
      ]);
      e.default = s;
    },
    6314: function (t) {
      "use strict";

      t.exports = function (t) {
        var e = [];
        e.toString = function () {
          return this.map(function (e) {
            var n = "";
            var o = typeof e[5] !== "undefined";
            if (e[4]) {
              n += `@supports (${e[4]}) {`;
            }
            if (e[2]) {
              n += `@media ${e[2]} {`;
            }
            if (o) {
              n += `@layer${e[5].length > 0 ? ` ${e[5]}` : ""} {`;
            }
            n += t(e);
            if (o) {
              n += "}";
            }
            if (e[2]) {
              n += "}";
            }
            if (e[4]) {
              n += "}";
            }
            return n;
          }).join("");
        };
        e.i = function (t, n, o, i, a) {
          if (typeof t === "string") {
            t = [[null, t, undefined]];
          }
          var r = {};
          if (o) {
            for (var s = 0; s < this.length; s++) {
              var c = this[s][0];
              if (c != null) {
                r[c] = true;
              }
            }
          }
          for (var d = 0; d < t.length; d++) {
            var l = [].concat(t[d]);
            if (!o || !r[l[0]]) {
              if (typeof a !== "undefined") {
                if (typeof l[5] !== "undefined") {
                  l[1] = `@layer${l[5].length > 0 ? ` ${l[5]}` : ""} {${l[1]}}`;
                }
                l[5] = a;
              }
              if (n) {
                if (l[2]) {
                  l[1] = `@media ${l[2]} {${l[1]}}`;
                  l[2] = n;
                } else {
                  l[2] = n;
                }
              }
              if (i) {
                if (l[4]) {
                  l[1] = `@supports (${l[4]}) {${l[1]}}`;
                  l[4] = i;
                } else {
                  l[4] = `${i}`;
                }
              }
              e.push(l);
            }
          }
        };
        return e;
      };
    },
    1601: function (t) {
      "use strict";

      t.exports = function (t) {
        return t[1];
      };
    },
    9459: function (t, e, n) {
      var o = n(501);
      if (o.__esModule) {
        o = o.default;
      }
      if (typeof o === "string") {
        o = [[t.id, o, ""]];
      }
      if (o.locals) {
        t.exports = o.locals;
      }
      var i = n(9548).A;
      i("81e54be8", o, true, {
        sourceMap: false,
        shadowMode: false,
      });
    },
    6869: function (t, e, n) {
      var o = n(4959);
      if (o.__esModule) {
        o = o.default;
      }
      if (typeof o === "string") {
        o = [[t.id, o, ""]];
      }
      if (o.locals) {
        t.exports = o.locals;
      }
      var i = n(9548).A;
      i("322df319", o, true, {
        sourceMap: false,
        shadowMode: false,
      });
    },
    9548: function (t, e, n) {
      "use strict";

      function o(t, e) {
        var n = [];
        var o = {};
        for (var i = 0; i < e.length; i++) {
          var a = e[i];
          var r = a[0];
          var s = a[1];
          var c = a[2];
          var d = a[3];
          var l = {
            id: t + ":" + i,
            css: s,
            media: c,
            sourceMap: d,
          };
          if (o[r]) {
            o[r].parts.push(l);
          } else {
            n.push(
              (o[r] = {
                id: r,
                parts: [l],
              }),
            );
          }
        }
        return n;
      }
      n.d(e, {
        A: function () {
          return f;
        },
      });
      var i = typeof document !== "undefined";
      if (typeof DEBUG !== "undefined" && DEBUG && !i) {
        throw new Error(
          "vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.",
        );
      }
      var a = {};
      var r = i && (document.head || document.getElementsByTagName("head")[0]);
      var s = null;
      var c = 0;
      var d = false;
      function l() {}
      var p = null;
      var u = "data-vue-ssr-id";
      var g =
        typeof navigator !== "undefined" &&
        /msie [6-9]\b/.test(navigator.userAgent.toLowerCase());
      function f(t, e, n, i) {
        d = n;
        p = i || {};
        var r = o(t, e);
        m(r);
        return function (e) {
          var n = [];
          for (var i = 0; i < r.length; i++) {
            var s = r[i];
            var c = a[s.id];
            c.refs--;
            n.push(c);
          }
          if (e) {
            r = o(t, e);
            m(r);
          } else {
            r = [];
          }
          for (i = 0; i < n.length; i++) {
            c = n[i];
            if (c.refs === 0) {
              for (var d = 0; d < c.parts.length; d++) {
                c.parts[d]();
              }
              delete a[c.id];
            }
          }
        };
      }
      function m(t) {
        for (var e = 0; e < t.length; e++) {
          var n = t[e];
          var o = a[n.id];
          if (o) {
            o.refs++;
            for (var i = 0; i < o.parts.length; i++) {
              o.parts[i](n.parts[i]);
            }
            for (; i < n.parts.length; i++) {
              o.parts.push(w(n.parts[i]));
            }
            if (o.parts.length > n.parts.length) {
              o.parts.length = n.parts.length;
            }
          } else {
            var r = [];
            for (i = 0; i < n.parts.length; i++) {
              r.push(w(n.parts[i]));
            }
            a[n.id] = {
              id: n.id,
              refs: 1,
              parts: r,
            };
          }
        }
      }
      function h() {
        var t = document.createElement("style");
        t.type = "text/css";
        r.appendChild(t);
        return t;
      }
      function w(t) {
        var e;
        var n;
        var o = document.querySelector("style[" + u + '~="' + t.id + '"]');
        if (o) {
          if (d) {
            return l;
          }
          o.parentNode.removeChild(o);
        }
        if (g) {
          var i = c++;
          o = s ||= h();
          e = y.bind(null, o, i, false);
          n = y.bind(null, o, i, true);
        } else {
          o = h();
          e = v.bind(null, o);
          n = function () {
            o.parentNode.removeChild(o);
          };
        }
        e(t);
        return function (o) {
          if (o) {
            if (
              o.css === t.css &&
              o.media === t.media &&
              o.sourceMap === t.sourceMap
            ) {
              return;
            }
            e((t = o));
          } else {
            n();
          }
        };
      }
      var b = (function () {
        var t = [];
        return function (e, n) {
          t[e] = n;
          return t.filter(Boolean).join("\n");
        };
      })();
      function y(t, e, n, o) {
        var i = n ? "" : o.css;
        if (t.styleSheet) {
          t.styleSheet.cssText = b(e, i);
        } else {
          var a = document.createTextNode(i);
          var r = t.childNodes;
          if (r[e]) {
            t.removeChild(r[e]);
          }
          if (r.length) {
            t.insertBefore(a, r[e]);
          } else {
            t.appendChild(a);
          }
        }
      }
      function v(t, e) {
        var n = e.css;
        var o = e.media;
        var i = e.sourceMap;
        if (o) {
          t.setAttribute("media", o);
        }
        if (p.ssrId) {
          t.setAttribute(u, e.id);
        }
        if (i) {
          n += "\n/*# sourceURL=" + i.sources[0] + " */";
          n +=
            "\n/*# sourceMappingURL=data:application/json;base64," +
            btoa(unescape(encodeURIComponent(JSON.stringify(i)))) +
            " */";
        }
        if (t.styleSheet) {
          t.styleSheet.cssText = n;
        } else {
          while (t.firstChild) {
            t.removeChild(t.firstChild);
          }
          t.appendChild(document.createTextNode(n));
        }
      }
    },
    9306: function (t, e, n) {
      "use strict";

      var o = n(4901);
      var i = n(6823);
      var a = TypeError;
      t.exports = function (t) {
        if (o(t)) {
          return t;
        }
        throw new a(i(t) + " is not a function");
      };
    },
    3506: function (t, e, n) {
      "use strict";

      var o = n(3925);
      var i = String;
      var a = TypeError;
      t.exports = function (t) {
        if (o(t)) {
          return t;
        }
        throw new a("Can't set " + i(t) + " as a prototype");
      };
    },
    679: function (t, e, n) {
      "use strict";

      var o = n(1625);
      var i = TypeError;
      t.exports = function (t, e) {
        if (o(e, t)) {
          return t;
        }
        throw new i("Incorrect invocation");
      };
    },
    8551: function (t, e, n) {
      "use strict";

      var o = n(34);
      var i = String;
      var a = TypeError;
      t.exports = function (t) {
        if (o(t)) {
          return t;
        }
        throw new a(i(t) + " is not an object");
      };
    },
    7811: function (t) {
      "use strict";

      t.exports =
        typeof ArrayBuffer != "undefined" && typeof DataView != "undefined";
    },
    7394: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(6706);
      var a = n(2195);
      var r = o.ArrayBuffer;
      var s = o.TypeError;
      t.exports =
        (r && i(r.prototype, "byteLength", "get")) ||
        function (t) {
          if (a(t) !== "ArrayBuffer") {
            throw new s("ArrayBuffer expected");
          }
          return t.byteLength;
        };
    },
    3238: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(7476);
      var a = n(7394);
      var r = o.ArrayBuffer;
      var s = r && r.prototype;
      var c = s && i(s.slice);
      t.exports = function (t) {
        if (a(t) !== 0) {
          return false;
        }
        if (!c) {
          return false;
        }
        try {
          c(t, 0, 0);
          return false;
        } catch (e) {
          return true;
        }
      };
    },
    5169: function (t, e, n) {
      "use strict";

      var o = n(3238);
      var i = TypeError;
      t.exports = function (t) {
        if (o(t)) {
          throw new i("ArrayBuffer is detached");
        }
        return t;
      };
    },
    5636: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(9504);
      var a = n(6706);
      var r = n(7696);
      var s = n(5169);
      var c = n(7394);
      var d = n(4483);
      var l = n(1548);
      var p = o.structuredClone;
      var u = o.ArrayBuffer;
      var g = o.DataView;
      var f = Math.min;
      var m = u.prototype;
      var h = g.prototype;
      var w = i(m.slice);
      var b = a(m, "resizable", "get");
      var y = a(m, "maxByteLength", "get");
      var v = i(h.getInt8);
      var x = i(h.setInt8);
      t.exports =
        (l || d) &&
        function (t, e, n) {
          var o;
          var i = c(t);
          var a = e === undefined ? i : r(e);
          var m = !b || !b(t);
          s(t);
          if (
            l &&
            ((t = p(t, {
              transfer: [t],
            })),
            i === a && (n || m))
          ) {
            return t;
          }
          if (i >= a && (!n || m)) {
            o = w(t, 0, a);
          } else {
            var h =
              n && !m && y
                ? {
                    maxByteLength: y(t),
                  }
                : undefined;
            o = new u(a, h);
            var C = new g(t);
            var k = new g(o);
            for (var _ = f(a, i), A = 0; A < _; A++) {
              x(k, A, v(C, A));
            }
          }
          if (!l) {
            d(t);
          }
          return o;
        };
    },
    4644: function (t, e, n) {
      "use strict";

      var o;
      var i;
      var a;
      var r = n(7811);
      var s = n(3724);
      var c = n(4576);
      var d = n(4901);
      var l = n(34);
      var p = n(9297);
      var u = n(6955);
      var g = n(6823);
      var f = n(6699);
      var m = n(6840);
      var h = n(2106);
      var w = n(1625);
      var b = n(2787);
      var y = n(2967);
      var v = n(8227);
      var x = n(3392);
      var C = n(1181);
      var k = C.enforce;
      var _ = C.get;
      var A = c.Int8Array;
      var S = A && A.prototype;
      var I = c.Uint8ClampedArray;
      var T = I && I.prototype;
      var E = A && b(A);
      var L = S && b(S);
      var P = Object.prototype;
      var U = c.TypeError;
      var $ = v("toStringTag");
      var j = x("TYPED_ARRAY_TAG");
      var M = "TypedArrayConstructor";
      var N = r && !!y && u(c.opera) !== "Opera";
      var O = false;
      var V = {
        Int8Array: 1,
        Uint8Array: 1,
        Uint8ClampedArray: 1,
        Int16Array: 2,
        Uint16Array: 2,
        Int32Array: 4,
        Uint32Array: 4,
        Float32Array: 4,
        Float64Array: 8,
      };
      var z = {
        BigInt64Array: 8,
        BigUint64Array: 8,
      };
      function R(t) {
        if (!l(t)) {
          return false;
        }
        var e = u(t);
        return e === "DataView" || p(V, e) || p(z, e);
      }
      function D(t) {
        var e = b(t);
        if (l(e)) {
          var n = _(e);
          if (n && p(n, M)) {
            return n[M];
          } else {
            return D(e);
          }
        }
      }
      function W(t) {
        if (!l(t)) {
          return false;
        }
        var e = u(t);
        return p(V, e) || p(z, e);
      }
      function B(t) {
        if (W(t)) {
          return t;
        }
        throw new U("Target is not a typed array");
      }
      function F(t) {
        if (d(t) && (!y || w(E, t))) {
          return t;
        }
        throw new U(g(t) + " is not a typed array constructor");
      }
      function q(t, e, n, o) {
        if (s) {
          if (n) {
            for (var i in V) {
              var a = c[i];
              if (a && p(a.prototype, t)) {
                try {
                  delete a.prototype[t];
                } catch (r) {
                  try {
                    a.prototype[t] = e;
                  } catch (d) {}
                }
              }
            }
          }
          if (!L[t] || !!n) {
            m(L, t, n ? e : (N && S[t]) || e, o);
          }
        }
      }
      function H(t, e, n) {
        var o;
        var i;
        if (s) {
          if (y) {
            if (n) {
              for (o in V) {
                i = c[o];
                if (i && p(i, t)) {
                  try {
                    delete i[t];
                  } catch (a) {}
                }
              }
            }
            if (E[t] && !n) {
              return;
            }
            try {
              return m(E, t, n ? e : (N && E[t]) || e);
            } catch (a) {}
          }
          for (o in V) {
            i = c[o];
            if (!!i && (!i[t] || !!n)) {
              m(i, t, e);
            }
          }
        }
      }
      for (o in V) {
        i = c[o];
        a = i && i.prototype;
        if (a) {
          k(a)[M] = i;
        } else {
          N = false;
        }
      }
      for (o in z) {
        i = c[o];
        a = i && i.prototype;
        if (a) {
          k(a)[M] = i;
        }
      }
      if (
        (!N || !d(E) || E === Function.prototype) &&
        ((E = function () {
          throw new U("Incorrect invocation");
        }),
        N)
      ) {
        for (o in V) {
          if (c[o]) {
            y(c[o], E);
          }
        }
      }
      if ((!N || !L || L === P) && ((L = E.prototype), N)) {
        for (o in V) {
          if (c[o]) {
            y(c[o].prototype, L);
          }
        }
      }
      if (N && b(T) !== L) {
        y(T, L);
      }
      if (s && !p(L, $)) {
        O = true;
        h(L, $, {
          configurable: true,
          get: function () {
            if (l(this)) {
              return this[j];
            } else {
              return undefined;
            }
          },
        });
        for (o in V) {
          if (c[o]) {
            f(c[o], j, o);
          }
        }
      }
      t.exports = {
        NATIVE_ARRAY_BUFFER_VIEWS: N,
        TYPED_ARRAY_TAG: O && j,
        aTypedArray: B,
        aTypedArrayConstructor: F,
        exportTypedArrayMethod: q,
        exportTypedArrayStaticMethod: H,
        getTypedArrayConstructor: D,
        isView: R,
        isTypedArray: W,
        TypedArray: E,
        TypedArrayPrototype: L,
      };
    },
    5370: function (t, e, n) {
      "use strict";

      var o = n(6198);
      t.exports = function (t, e, n) {
        var i = 0;
        var a = arguments.length > 2 ? n : o(e);
        var r = new t(a);
        while (a > i) {
          r[i] = e[i++];
        }
        return r;
      };
    },
    9617: function (t, e, n) {
      "use strict";

      var o = n(5397);
      var i = n(5610);
      var a = n(6198);
      function r(t) {
        return function (e, n, r) {
          var s = o(e);
          var c = a(s);
          if (c === 0) {
            return !t && -1;
          }
          var d;
          var l = i(r, c);
          if (t && n !== n) {
            while (c > l) {
              d = s[l++];
              if (d !== d) {
                return true;
              }
            }
          } else {
            for (; c > l; l++) {
              if ((t || l in s) && s[l] === n) {
                return t || l || 0;
              }
            }
          }
          return !t && -1;
        };
      }
      t.exports = {
        includes: r(true),
        indexOf: r(false),
      };
    },
    4527: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(4376);
      var a = TypeError;
      var r = Object.getOwnPropertyDescriptor;
      var s =
        o &&
        !(function () {
          if (this !== undefined) {
            return true;
          }
          try {
            Object.defineProperty([], "length", {
              writable: false,
            }).length = 1;
          } catch (t) {
            return t instanceof TypeError;
          }
        })();
      t.exports = s
        ? function (t, e) {
            if (i(t) && !r(t, "length").writable) {
              throw new a("Cannot set read only .length");
            }
            return (t.length = e);
          }
        : function (t, e) {
            return (t.length = e);
          };
    },
    7628: function (t, e, n) {
      "use strict";

      var o = n(6198);
      t.exports = function (t, e) {
        for (var n = o(t), i = new e(n), a = 0; a < n; a++) {
          i[a] = t[n - a - 1];
        }
        return i;
      };
    },
    9928: function (t, e, n) {
      "use strict";

      var o = n(6198);
      var i = n(1291);
      var a = RangeError;
      t.exports = function (t, e, n, r) {
        var s = o(t);
        var c = i(n);
        var d = c < 0 ? s + c : c;
        if (d >= s || d < 0) {
          throw new a("Incorrect index");
        }
        var l = new e(s);
        for (var p = 0; p < s; p++) {
          l[p] = p === d ? r : t[p];
        }
        return l;
      };
    },
    2195: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = o({}.toString);
      var a = o("".slice);
      t.exports = function (t) {
        return a(i(t), 8, -1);
      };
    },
    6955: function (t, e, n) {
      "use strict";

      var o = n(2140);
      var i = n(4901);
      var a = n(2195);
      var r = n(8227);
      var s = r("toStringTag");
      var c = Object;
      var d =
        a(
          (function () {
            return arguments;
          })(),
        ) === "Arguments";
      function l(t, e) {
        try {
          return t[e];
        } catch (n) {}
      }
      t.exports = o
        ? a
        : function (t) {
            var e;
            var n;
            var o;
            if (t === undefined) {
              return "Undefined";
            } else if (t === null) {
              return "Null";
            } else if (typeof (n = l((e = c(t)), s)) == "string") {
              return n;
            } else if (d) {
              return a(e);
            } else if ((o = a(e)) === "Object" && i(e.callee)) {
              return "Arguments";
            } else {
              return o;
            }
          };
    },
    7740: function (t, e, n) {
      "use strict";

      var o = n(9297);
      var i = n(5031);
      var a = n(7347);
      var r = n(4913);
      t.exports = function (t, e, n) {
        for (var s = i(e), c = r.f, d = a.f, l = 0; l < s.length; l++) {
          var p = s[l];
          if (!o(t, p) && (!n || !o(n, p))) {
            c(t, p, d(e, p));
          }
        }
      };
    },
    2211: function (t, e, n) {
      "use strict";

      var o = n(9039);
      t.exports = !o(function () {
        function t() {}
        t.prototype.constructor = null;
        return Object.getPrototypeOf(new t()) !== t.prototype;
      });
    },
    6699: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(4913);
      var a = n(6980);
      t.exports = o
        ? function (t, e, n) {
            return i.f(t, e, a(1, n));
          }
        : function (t, e, n) {
            t[e] = n;
            return t;
          };
    },
    6980: function (t) {
      "use strict";

      t.exports = function (t, e) {
        return {
          enumerable: !(t & 1),
          configurable: !(t & 2),
          writable: !(t & 4),
          value: e,
        };
      };
    },
    2106: function (t, e, n) {
      "use strict";

      var o = n(283);
      var i = n(4913);
      t.exports = function (t, e, n) {
        if (n.get) {
          o(n.get, e, {
            getter: true,
          });
        }
        if (n.set) {
          o(n.set, e, {
            setter: true,
          });
        }
        return i.f(t, e, n);
      };
    },
    6840: function (t, e, n) {
      "use strict";

      var o = n(4901);
      var i = n(4913);
      var a = n(283);
      var r = n(9433);
      t.exports = function (t, e, n, s) {
        s ||= {};
        var c = s.enumerable;
        var d = s.name !== undefined ? s.name : e;
        if (o(n)) {
          a(n, d, s);
        }
        if (s.global) {
          if (c) {
            t[e] = n;
          } else {
            r(e, n);
          }
        } else {
          try {
            if (s.unsafe) {
              if (t[e]) {
                c = true;
              }
            } else {
              delete t[e];
            }
          } catch (l) {}
          if (c) {
            t[e] = n;
          } else {
            i.f(t, e, {
              value: n,
              enumerable: false,
              configurable: !s.nonConfigurable,
              writable: !s.nonWritable,
            });
          }
        }
        return t;
      };
    },
    9433: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = Object.defineProperty;
      t.exports = function (t, e) {
        try {
          i(o, t, {
            value: e,
            configurable: true,
            writable: true,
          });
        } catch (n) {
          o[t] = e;
        }
        return e;
      };
    },
    3724: function (t, e, n) {
      "use strict";

      var o = n(9039);
      t.exports = !o(function () {
        return (
          Object.defineProperty({}, 1, {
            get: function () {
              return 7;
            },
          })[1] !== 7
        );
      });
    },
    4483: function (t, e, n) {
      "use strict";

      var o;
      var i;
      var a;
      var r;
      var s = n(4576);
      var c = n(9429);
      var d = n(1548);
      var l = s.structuredClone;
      var p = s.ArrayBuffer;
      var u = s.MessageChannel;
      var g = false;
      if (d) {
        g = function (t) {
          l(t, {
            transfer: [t],
          });
        };
      } else if (p) {
        try {
          if (!u) {
            o = c("worker_threads");
            if (o) {
              u = o.MessageChannel;
            }
          }
          if (u) {
            i = new u();
            a = new p(2);
            r = function (t) {
              i.port1.postMessage(null, [t]);
            };
            if (a.byteLength === 2) {
              r(a);
              if (a.byteLength === 0) {
                g = r;
              }
            }
          }
        } catch (f) {}
      }
      t.exports = g;
    },
    4055: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(34);
      var a = o.document;
      var r = i(a) && i(a.createElement);
      t.exports = function (t) {
        if (r) {
          return a.createElement(t);
        } else {
          return {};
        }
      };
    },
    6837: function (t) {
      "use strict";

      var e = TypeError;
      var n = 9007199254740991;
      t.exports = function (t) {
        if (t > n) {
          throw e("Maximum allowed index exceeded");
        }
        return t;
      };
    },
    5002: function (t) {
      "use strict";

      t.exports = {
        IndexSizeError: {
          s: "INDEX_SIZE_ERR",
          c: 1,
          m: 1,
        },
        DOMStringSizeError: {
          s: "DOMSTRING_SIZE_ERR",
          c: 2,
          m: 0,
        },
        HierarchyRequestError: {
          s: "HIERARCHY_REQUEST_ERR",
          c: 3,
          m: 1,
        },
        WrongDocumentError: {
          s: "WRONG_DOCUMENT_ERR",
          c: 4,
          m: 1,
        },
        InvalidCharacterError: {
          s: "INVALID_CHARACTER_ERR",
          c: 5,
          m: 1,
        },
        NoDataAllowedError: {
          s: "NO_DATA_ALLOWED_ERR",
          c: 6,
          m: 0,
        },
        NoModificationAllowedError: {
          s: "NO_MODIFICATION_ALLOWED_ERR",
          c: 7,
          m: 1,
        },
        NotFoundError: {
          s: "NOT_FOUND_ERR",
          c: 8,
          m: 1,
        },
        NotSupportedError: {
          s: "NOT_SUPPORTED_ERR",
          c: 9,
          m: 1,
        },
        InUseAttributeError: {
          s: "INUSE_ATTRIBUTE_ERR",
          c: 10,
          m: 1,
        },
        InvalidStateError: {
          s: "INVALID_STATE_ERR",
          c: 11,
          m: 1,
        },
        SyntaxError: {
          s: "SYNTAX_ERR",
          c: 12,
          m: 1,
        },
        InvalidModificationError: {
          s: "INVALID_MODIFICATION_ERR",
          c: 13,
          m: 1,
        },
        NamespaceError: {
          s: "NAMESPACE_ERR",
          c: 14,
          m: 1,
        },
        InvalidAccessError: {
          s: "INVALID_ACCESS_ERR",
          c: 15,
          m: 1,
        },
        ValidationError: {
          s: "VALIDATION_ERR",
          c: 16,
          m: 0,
        },
        TypeMismatchError: {
          s: "TYPE_MISMATCH_ERR",
          c: 17,
          m: 1,
        },
        SecurityError: {
          s: "SECURITY_ERR",
          c: 18,
          m: 1,
        },
        NetworkError: {
          s: "NETWORK_ERR",
          c: 19,
          m: 1,
        },
        AbortError: {
          s: "ABORT_ERR",
          c: 20,
          m: 1,
        },
        URLMismatchError: {
          s: "URL_MISMATCH_ERR",
          c: 21,
          m: 1,
        },
        QuotaExceededError: {
          s: "QUOTA_EXCEEDED_ERR",
          c: 22,
          m: 1,
        },
        TimeoutError: {
          s: "TIMEOUT_ERR",
          c: 23,
          m: 1,
        },
        InvalidNodeTypeError: {
          s: "INVALID_NODE_TYPE_ERR",
          c: 24,
          m: 1,
        },
        DataCloneError: {
          s: "DATA_CLONE_ERR",
          c: 25,
          m: 1,
        },
      };
    },
    8727: function (t) {
      "use strict";

      t.exports = [
        "constructor",
        "hasOwnProperty",
        "isPrototypeOf",
        "propertyIsEnumerable",
        "toLocaleString",
        "toString",
        "valueOf",
      ];
    },
    6193: function (t, e, n) {
      "use strict";

      var o = n(4215);
      t.exports = o === "NODE";
    },
    2839: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = o.navigator;
      var a = i && i.userAgent;
      t.exports = a ? String(a) : "";
    },
    9519: function (t, e, n) {
      "use strict";

      var o;
      var i;
      var a = n(4576);
      var r = n(2839);
      var s = a.process;
      var c = a.Deno;
      var d = (s && s.versions) || (c && c.version);
      var l = d && d.v8;
      if (l) {
        o = l.split(".");
        i = o[0] > 0 && o[0] < 4 ? 1 : +(o[0] + o[1]);
      }
      if (!i && r) {
        o = r.match(/Edge\/(\d+)/);
        if (!o || o[1] >= 74) {
          o = r.match(/Chrome\/(\d+)/);
          if (o) {
            i = +o[1];
          }
        }
      }
      t.exports = i;
    },
    4215: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(2839);
      var a = n(2195);
      function r(t) {
        return i.slice(0, t.length) === t;
      }
      t.exports = (function () {
        if (r("Bun/")) {
          return "BUN";
        } else if (r("Cloudflare-Workers")) {
          return "CLOUDFLARE";
        } else if (r("Deno/")) {
          return "DENO";
        } else if (r("Node.js/")) {
          return "NODE";
        } else if (o.Bun && typeof Bun.version == "string") {
          return "BUN";
        } else if (o.Deno && typeof Deno.version == "object") {
          return "DENO";
        } else if (a(o.process) === "process") {
          return "NODE";
        } else if (o.window && o.document) {
          return "BROWSER";
        } else {
          return "REST";
        }
      })();
    },
    8574: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = Error;
      var a = o("".replace);
      var r = (function (t) {
        return String(new i(t).stack);
      })("zxcasd");
      var s = /\n\s*at [^:]*:[^\n]*/;
      var c = s.test(r);
      t.exports = function (t, e) {
        if (c && typeof t == "string" && !i.prepareStackTrace) {
          while (e--) {
            t = a(t, s, "");
          }
        }
        return t;
      };
    },
    6518: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(7347).f;
      var a = n(6699);
      var r = n(6840);
      var s = n(9433);
      var c = n(7740);
      var d = n(2796);
      t.exports = function (t, e) {
        var n;
        var l;
        var p;
        var u;
        var g;
        var f;
        var m = t.target;
        var h = t.global;
        var w = t.stat;
        l = h ? o : w ? o[m] || s(m, {}) : o[m] && o[m].prototype;
        if (l) {
          for (p in e) {
            g = e[p];
            if (t.dontCallGetSet) {
              f = i(l, p);
              u = f && f.value;
            } else {
              u = l[p];
            }
            n = d(h ? p : m + (w ? "." : "#") + p, t.forced);
            if (!n && u !== undefined) {
              if (typeof g == typeof u) {
                continue;
              }
              c(g, u);
            }
            if (t.sham || (u && u.sham)) {
              a(g, "sham", true);
            }
            r(l, p, g, t);
          }
        }
      };
    },
    9039: function (t) {
      "use strict";

      t.exports = function (t) {
        try {
          return !!t();
        } catch (e) {
          return true;
        }
      };
    },
    616: function (t, e, n) {
      "use strict";

      var o = n(9039);
      t.exports = !o(function () {
        var t = function () {}.bind();
        return typeof t != "function" || t.hasOwnProperty("prototype");
      });
    },
    9565: function (t, e, n) {
      "use strict";

      var o = n(616);
      var i = Function.prototype.call;
      t.exports = o
        ? i.bind(i)
        : function () {
            return i.apply(i, arguments);
          };
    },
    350: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(9297);
      var a = Function.prototype;
      var r = o && Object.getOwnPropertyDescriptor;
      var s = i(a, "name");
      var c = s && function () {}.name === "something";
      var d = s && (!o || (o && r(a, "name").configurable));
      t.exports = {
        EXISTS: s,
        PROPER: c,
        CONFIGURABLE: d,
      };
    },
    6706: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = n(9306);
      t.exports = function (t, e, n) {
        try {
          return o(i(Object.getOwnPropertyDescriptor(t, e)[n]));
        } catch (a) {}
      };
    },
    7476: function (t, e, n) {
      "use strict";

      var o = n(2195);
      var i = n(9504);
      t.exports = function (t) {
        if (o(t) === "Function") {
          return i(t);
        }
      };
    },
    9504: function (t, e, n) {
      "use strict";

      var o = n(616);
      var i = Function.prototype;
      var a = i.call;
      var r = o && i.bind.bind(a, a);
      t.exports = o
        ? r
        : function (t) {
            return function () {
              return a.apply(t, arguments);
            };
          };
    },
    9429: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(6193);
      t.exports = function (t) {
        if (i) {
          try {
            return o.process.getBuiltinModule(t);
          } catch (e) {}
          try {
            return Function('return require("' + t + '")')();
          } catch (e) {}
        }
      };
    },
    7751: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(4901);
      function a(t) {
        if (i(t)) {
          return t;
        } else {
          return undefined;
        }
      }
      t.exports = function (t, e) {
        if (arguments.length < 2) {
          return a(o[t]);
        } else {
          return o[t] && o[t][e];
        }
      };
    },
    5966: function (t, e, n) {
      "use strict";

      var o = n(9306);
      var i = n(4117);
      t.exports = function (t, e) {
        var n = t[e];
        if (i(n)) {
          return undefined;
        } else {
          return o(n);
        }
      };
    },
    4576: function (t, e, n) {
      "use strict";

      function o(t) {
        return t && t.Math === Math && t;
      }
      t.exports =
        o(typeof globalThis == "object" && globalThis) ||
        o(typeof window == "object" && window) ||
        o(typeof self == "object" && self) ||
        o(typeof n.g == "object" && n.g) ||
        o(typeof this == "object" && this) ||
        (function () {
          return this;
        })() ||
        Function("return this")();
    },
    9297: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = n(8981);
      var a = o({}.hasOwnProperty);
      t.exports =
        Object.hasOwn ||
        function (t, e) {
          return a(i(t), e);
        };
    },
    421: function (t) {
      "use strict";

      t.exports = {};
    },
    5917: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(9039);
      var a = n(4055);
      t.exports =
        !o &&
        !i(function () {
          return (
            Object.defineProperty(a("div"), "a", {
              get: function () {
                return 7;
              },
            }).a !== 7
          );
        });
    },
    7055: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = n(9039);
      var a = n(2195);
      var r = Object;
      var s = o("".split);
      t.exports = i(function () {
        return !r("z").propertyIsEnumerable(0);
      })
        ? function (t) {
            if (a(t) === "String") {
              return s(t, "");
            } else {
              return r(t);
            }
          }
        : r;
    },
    3167: function (t, e, n) {
      "use strict";

      var o = n(4901);
      var i = n(34);
      var a = n(2967);
      t.exports = function (t, e, n) {
        var r;
        var s;
        if (
          a &&
          o((r = e.constructor)) &&
          r !== n &&
          i((s = r.prototype)) &&
          s !== n.prototype
        ) {
          a(t, s);
        }
        return t;
      };
    },
    3706: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = n(4901);
      var a = n(7629);
      var r = o(Function.toString);
      if (!i(a.inspectSource)) {
        a.inspectSource = function (t) {
          return r(t);
        };
      }
      t.exports = a.inspectSource;
    },
    1181: function (t, e, n) {
      "use strict";

      var o;
      var i;
      var a;
      var r = n(8622);
      var s = n(4576);
      var c = n(34);
      var d = n(6699);
      var l = n(9297);
      var p = n(7629);
      var u = n(6119);
      var g = n(421);
      var f = "Object already initialized";
      var m = s.TypeError;
      var h = s.WeakMap;
      function w(t) {
        if (a(t)) {
          return i(t);
        } else {
          return o(t, {});
        }
      }
      function b(t) {
        return function (e) {
          var n;
          if (!c(e) || (n = i(e)).type !== t) {
            throw new m("Incompatible receiver, " + t + " required");
          }
          return n;
        };
      }
      if (r || p.state) {
        var y = (p.state ||= new h());
        y.get = y.get;
        y.has = y.has;
        y.set = y.set;
        o = function (t, e) {
          if (y.has(t)) {
            throw new m(f);
          }
          e.facade = t;
          y.set(t, e);
          return e;
        };
        i = function (t) {
          return y.get(t) || {};
        };
        a = function (t) {
          return y.has(t);
        };
      } else {
        var v = u("state");
        g[v] = true;
        o = function (t, e) {
          if (l(t, v)) {
            throw new m(f);
          }
          e.facade = t;
          d(t, v, e);
          return e;
        };
        i = function (t) {
          if (l(t, v)) {
            return t[v];
          } else {
            return {};
          }
        };
        a = function (t) {
          return l(t, v);
        };
      }
      t.exports = {
        set: o,
        get: i,
        has: a,
        enforce: w,
        getterFor: b,
      };
    },
    4376: function (t, e, n) {
      "use strict";

      var o = n(2195);
      t.exports =
        Array.isArray ||
        function (t) {
          return o(t) === "Array";
        };
    },
    1108: function (t, e, n) {
      "use strict";

      var o = n(6955);
      t.exports = function (t) {
        var e = o(t);
        return e === "BigInt64Array" || e === "BigUint64Array";
      };
    },
    4901: function (t) {
      "use strict";

      var e = typeof document == "object" && document.all;
      t.exports =
        typeof e == "undefined" && e !== undefined
          ? function (t) {
              return typeof t == "function" || t === e;
            }
          : function (t) {
              return typeof t == "function";
            };
    },
    2796: function (t, e, n) {
      "use strict";

      var o = n(9039);
      var i = n(4901);
      var a = /#|\.prototype\./;
      function r(t, e) {
        var n = c[s(t)];
        return n === l || (n !== d && (i(e) ? o(e) : !!e));
      }
      var s = (r.normalize = function (t) {
        return String(t).replace(a, ".").toLowerCase();
      });
      var c = (r.data = {});
      var d = (r.NATIVE = "N");
      var l = (r.POLYFILL = "P");
      t.exports = r;
    },
    4117: function (t) {
      "use strict";

      t.exports = function (t) {
        return t === null || t === undefined;
      };
    },
    34: function (t, e, n) {
      "use strict";

      var o = n(4901);
      t.exports = function (t) {
        if (typeof t == "object") {
          return t !== null;
        } else {
          return o(t);
        }
      };
    },
    3925: function (t, e, n) {
      "use strict";

      var o = n(34);
      t.exports = function (t) {
        return o(t) || t === null;
      };
    },
    6395: function (t) {
      "use strict";

      t.exports = false;
    },
    757: function (t, e, n) {
      "use strict";

      var o = n(7751);
      var i = n(4901);
      var a = n(1625);
      var r = n(7040);
      var s = Object;
      t.exports = r
        ? function (t) {
            return typeof t == "symbol";
          }
        : function (t) {
            var e = o("Symbol");
            return i(e) && a(e.prototype, s(t));
          };
    },
    6198: function (t, e, n) {
      "use strict";

      var o = n(8014);
      t.exports = function (t) {
        return o(t.length);
      };
    },
    283: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = n(9039);
      var a = n(4901);
      var r = n(9297);
      var s = n(3724);
      var c = n(350).CONFIGURABLE;
      var d = n(3706);
      var l = n(1181);
      var p = l.enforce;
      var u = l.get;
      var g = String;
      var f = Object.defineProperty;
      var m = o("".slice);
      var h = o("".replace);
      var w = o([].join);
      var b =
        s &&
        !i(function () {
          return (
            f(function () {}, "length", {
              value: 8,
            }).length !== 8
          );
        });
      var y = String(String).split("String");
      var v = (t.exports = function (t, e, n) {
        if (m(g(e), 0, 7) === "Symbol(") {
          e = "[" + h(g(e), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
        }
        if (n && n.getter) {
          e = "get " + e;
        }
        if (n && n.setter) {
          e = "set " + e;
        }
        if (!r(t, "name") || (c && t.name !== e)) {
          if (s) {
            f(t, "name", {
              value: e,
              configurable: true,
            });
          } else {
            t.name = e;
          }
        }
        if (b && n && r(n, "arity") && t.length !== n.arity) {
          f(t, "length", {
            value: n.arity,
          });
        }
        try {
          if (n && r(n, "constructor") && n.constructor) {
            if (s) {
              f(t, "prototype", {
                writable: false,
              });
            }
          } else {
            t.prototype &&= undefined;
          }
        } catch (i) {}
        var o = p(t);
        if (!r(o, "source")) {
          o.source = w(y, typeof e == "string" ? e : "");
        }
        return t;
      });
      Function.prototype.toString = v(function () {
        return (a(this) && u(this).source) || d(this);
      }, "toString");
    },
    741: function (t) {
      "use strict";

      var e = Math.ceil;
      var n = Math.floor;
      t.exports =
        Math.trunc ||
        function (t) {
          var o = +t;
          return (o > 0 ? n : e)(o);
        };
    },
    2603: function (t, e, n) {
      "use strict";

      var o = n(655);
      t.exports = function (t, e) {
        if (t === undefined) {
          if (arguments.length < 2) {
            return "";
          } else {
            return e;
          }
        } else {
          return o(t);
        }
      };
    },
    4913: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(5917);
      var a = n(8686);
      var r = n(8551);
      var s = n(6969);
      var c = TypeError;
      var d = Object.defineProperty;
      var l = Object.getOwnPropertyDescriptor;
      var p = "enumerable";
      var u = "configurable";
      var g = "writable";
      e.f = o
        ? a
          ? function (t, e, n) {
              r(t);
              e = s(e);
              r(n);
              if (
                typeof t === "function" &&
                e === "prototype" &&
                "value" in n &&
                g in n &&
                !n[g]
              ) {
                var o = l(t, e);
                if (o && o[g]) {
                  t[e] = n.value;
                  n = {
                    configurable: u in n ? n[u] : o[u],
                    enumerable: p in n ? n[p] : o[p],
                    writable: false,
                  };
                }
              }
              return d(t, e, n);
            }
          : d
        : function (t, e, n) {
            r(t);
            e = s(e);
            r(n);
            if (i) {
              try {
                return d(t, e, n);
              } catch (o) {}
            }
            if ("get" in n || "set" in n) {
              throw new c("Accessors not supported");
            }
            if ("value" in n) {
              t[e] = n.value;
            }
            return t;
          };
    },
    7347: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(9565);
      var a = n(8773);
      var r = n(6980);
      var s = n(5397);
      var c = n(6969);
      var d = n(9297);
      var l = n(5917);
      var p = Object.getOwnPropertyDescriptor;
      e.f = o
        ? p
        : function (t, e) {
            t = s(t);
            e = c(e);
            if (l) {
              try {
                return p(t, e);
              } catch (n) {}
            }
            if (d(t, e)) {
              return r(!i(a.f, t, e), t[e]);
            }
          };
    },
    8480: function (t, e, n) {
      "use strict";

      var o = n(1828);
      var i = n(8727);
      var a = i.concat("length", "prototype");
      e.f =
        Object.getOwnPropertyNames ||
        function (t) {
          return o(t, a);
        };
    },
    3717: function (t, e) {
      "use strict";

      e.f = Object.getOwnPropertySymbols;
    },
    2787: function (t, e, n) {
      "use strict";

      var o = n(9297);
      var i = n(4901);
      var a = n(8981);
      var r = n(6119);
      var s = n(2211);
      var c = r("IE_PROTO");
      var d = Object;
      var l = d.prototype;
      t.exports = s
        ? d.getPrototypeOf
        : function (t) {
            var e = a(t);
            if (o(e, c)) {
              return e[c];
            }
            var n = e.constructor;
            if (i(n) && e instanceof n) {
              return n.prototype;
            } else if (e instanceof d) {
              return l;
            } else {
              return null;
            }
          };
    },
    1625: function (t, e, n) {
      "use strict";

      var o = n(9504);
      t.exports = o({}.isPrototypeOf);
    },
    1828: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = n(9297);
      var a = n(5397);
      var r = n(9617).indexOf;
      var s = n(421);
      var c = o([].push);
      t.exports = function (t, e) {
        var n;
        var o = a(t);
        var d = 0;
        var l = [];
        for (n in o) {
          if (!i(s, n) && i(o, n)) {
            c(l, n);
          }
        }
        while (e.length > d) {
          if (i(o, (n = e[d++]))) {
            if (!~r(l, n)) {
              c(l, n);
            }
          }
        }
        return l;
      };
    },
    8773: function (t, e) {
      "use strict";

      var n = {}.propertyIsEnumerable;
      var o = Object.getOwnPropertyDescriptor;
      var i =
        o &&
        !n.call(
          {
            1: 2,
          },
          1,
        );
      e.f = i
        ? function (t) {
            var e = o(this, t);
            return !!e && e.enumerable;
          }
        : n;
    },
    2967: function (t, e, n) {
      "use strict";

      var o = n(6706);
      var i = n(34);
      var a = n(7750);
      var r = n(3506);
      t.exports =
        Object.setPrototypeOf ||
        ("__proto__" in {}
          ? (function () {
              var t;
              var e = false;
              var n = {};
              try {
                t = o(Object.prototype, "__proto__", "set");
                t(n, []);
                e = n instanceof Array;
              } catch (s) {}
              return function (n, o) {
                a(n);
                r(o);
                if (i(n)) {
                  if (e) {
                    t(n, o);
                  } else {
                    n.__proto__ = o;
                  }
                  return n;
                } else {
                  return n;
                }
              };
            })()
          : undefined);
    },
    4270: function (t, e, n) {
      "use strict";

      var o = n(9565);
      var i = n(4901);
      var a = n(34);
      var r = TypeError;
      t.exports = function (t, e) {
        var n;
        var s;
        if (e === "string" && i((n = t.toString)) && !a((s = o(n, t)))) {
          return s;
        }
        if (i((n = t.valueOf)) && !a((s = o(n, t)))) {
          return s;
        }
        if (e !== "string" && i((n = t.toString)) && !a((s = o(n, t)))) {
          return s;
        }
        throw new r("Can't convert object to primitive value");
      };
    },
    5031: function (t, e, n) {
      "use strict";

      var o = n(7751);
      var i = n(9504);
      var a = n(8480);
      var r = n(3717);
      var s = n(8551);
      var c = i([].concat);
      t.exports =
        o("Reflect", "ownKeys") ||
        function (t) {
          var e = a.f(s(t));
          var n = r.f;
          if (n) {
            return c(e, n(t));
          } else {
            return e;
          }
        };
    },
    7750: function (t, e, n) {
      "use strict";

      var o = n(4117);
      var i = TypeError;
      t.exports = function (t) {
        if (o(t)) {
          throw new i("Can't call method on " + t);
        }
        return t;
      };
    },
    6119: function (t, e, n) {
      "use strict";

      var o = n(5745);
      var i = n(3392);
      var a = o("keys");
      t.exports = function (t) {
        return (a[t] ||= i(t));
      };
    },
    7629: function (t, e, n) {
      "use strict";

      var o = n(6395);
      var i = n(4576);
      var a = n(9433);
      var r = "__core-js_shared__";
      var s = (t.exports = i[r] || a(r, {}));
      (s.versions ||= []).push({
        version: "3.38.1",
        mode: o ? "pure" : "global",
        copyright: "© 2014-2024 Denis Pushkarev (zloirock.ru)",
        license: "https://github.com/zloirock/core-js/blob/v3.38.1/LICENSE",
        source: "https://github.com/zloirock/core-js",
      });
    },
    5745: function (t, e, n) {
      "use strict";

      var o = n(7629);
      t.exports = function (t, e) {
        return (o[t] ||= e || {});
      };
    },
    1548: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(9039);
      var a = n(9519);
      var r = n(4215);
      var s = o.structuredClone;
      t.exports =
        !!s &&
        !i(function () {
          if (
            (r === "DENO" && a > 92) ||
            (r === "NODE" && a > 94) ||
            (r === "BROWSER" && a > 97)
          ) {
            return false;
          }
          var t = new ArrayBuffer(8);
          var e = s(t, {
            transfer: [t],
          });
          return t.byteLength !== 0 || e.byteLength !== 8;
        });
    },
    4495: function (t, e, n) {
      "use strict";

      var o = n(9519);
      var i = n(9039);
      var a = n(4576);
      var r = a.String;
      t.exports =
        !!Object.getOwnPropertySymbols &&
        !i(function () {
          var t = Symbol("symbol detection");
          return (
            !r(t) ||
            !(Object(t) instanceof Symbol) ||
            (!Symbol.sham && o && o < 41)
          );
        });
    },
    5610: function (t, e, n) {
      "use strict";

      var o = n(1291);
      var i = Math.max;
      var a = Math.min;
      t.exports = function (t, e) {
        var n = o(t);
        if (n < 0) {
          return i(n + e, 0);
        } else {
          return a(n, e);
        }
      };
    },
    5854: function (t, e, n) {
      "use strict";

      var o = n(2777);
      var i = TypeError;
      t.exports = function (t) {
        var e = o(t, "number");
        if (typeof e == "number") {
          throw new i("Can't convert number to bigint");
        }
        return BigInt(e);
      };
    },
    7696: function (t, e, n) {
      "use strict";

      var o = n(1291);
      var i = n(8014);
      var a = RangeError;
      t.exports = function (t) {
        if (t === undefined) {
          return 0;
        }
        var e = o(t);
        var n = i(e);
        if (e !== n) {
          throw new a("Wrong length or index");
        }
        return n;
      };
    },
    5397: function (t, e, n) {
      "use strict";

      var o = n(7055);
      var i = n(7750);
      t.exports = function (t) {
        return o(i(t));
      };
    },
    1291: function (t, e, n) {
      "use strict";

      var o = n(741);
      t.exports = function (t) {
        var e = +t;
        if (e !== e || e === 0) {
          return 0;
        } else {
          return o(e);
        }
      };
    },
    8014: function (t, e, n) {
      "use strict";

      var o = n(1291);
      var i = Math.min;
      t.exports = function (t) {
        var e = o(t);
        if (e > 0) {
          return i(e, 9007199254740991);
        } else {
          return 0;
        }
      };
    },
    8981: function (t, e, n) {
      "use strict";

      var o = n(7750);
      var i = Object;
      t.exports = function (t) {
        return i(o(t));
      };
    },
    2777: function (t, e, n) {
      "use strict";

      var o = n(9565);
      var i = n(34);
      var a = n(757);
      var r = n(5966);
      var s = n(4270);
      var c = n(8227);
      var d = TypeError;
      var l = c("toPrimitive");
      t.exports = function (t, e) {
        if (!i(t) || a(t)) {
          return t;
        }
        var n;
        var c = r(t, l);
        if (c) {
          if (e === undefined) {
            e = "default";
          }
          n = o(c, t, e);
          if (!i(n) || a(n)) {
            return n;
          }
          throw new d("Can't convert object to primitive value");
        }
        if (e === undefined) {
          e = "number";
        }
        return s(t, e);
      };
    },
    6969: function (t, e, n) {
      "use strict";

      var o = n(2777);
      var i = n(757);
      t.exports = function (t) {
        var e = o(t, "string");
        if (i(e)) {
          return e;
        } else {
          return e + "";
        }
      };
    },
    2140: function (t, e, n) {
      "use strict";

      var o = n(8227);
      var i = o("toStringTag");
      var a = {
        [i]: "z",
      };
      t.exports = String(a) === "[object z]";
    },
    655: function (t, e, n) {
      "use strict";

      var o = n(6955);
      var i = String;
      t.exports = function (t) {
        if (o(t) === "Symbol") {
          throw new TypeError("Cannot convert a Symbol value to a string");
        }
        return i(t);
      };
    },
    6823: function (t) {
      "use strict";

      var e = String;
      t.exports = function (t) {
        try {
          return e(t);
        } catch (n) {
          return "Object";
        }
      };
    },
    3392: function (t, e, n) {
      "use strict";

      var o = n(9504);
      var i = 0;
      var a = Math.random();
      var r = o((1).toString);
      t.exports = function (t) {
        return "Symbol(" + (t === undefined ? "" : t) + ")_" + r(++i + a, 36);
      };
    },
    7040: function (t, e, n) {
      "use strict";

      var o = n(4495);
      t.exports = o && !Symbol.sham && typeof Symbol.iterator == "symbol";
    },
    8686: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(9039);
      t.exports =
        o &&
        i(function () {
          return (
            Object.defineProperty(function () {}, "prototype", {
              value: 42,
              writable: false,
            }).prototype !== 42
          );
        });
    },
    2812: function (t) {
      "use strict";

      var e = TypeError;
      t.exports = function (t, n) {
        if (t < n) {
          throw new e("Not enough arguments");
        }
        return t;
      };
    },
    8622: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(4901);
      var a = o.WeakMap;
      t.exports = i(a) && /native code/.test(String(a));
    },
    8227: function (t, e, n) {
      "use strict";

      var o = n(4576);
      var i = n(5745);
      var a = n(9297);
      var r = n(3392);
      var s = n(4495);
      var c = n(7040);
      var d = o.Symbol;
      var l = i("wks");
      var p = c ? d.for || d : (d && d.withoutSetter) || r;
      t.exports = function (t) {
        if (!a(l, t)) {
          l[t] = s && a(d, t) ? d[t] : p("Symbol." + t);
        }
        return l[t];
      };
    },
    6573: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(2106);
      var a = n(3238);
      var r = ArrayBuffer.prototype;
      if (o && !("detached" in r)) {
        i(r, "detached", {
          configurable: true,
          get: function () {
            return a(this);
          },
        });
      }
    },
    7936: function (t, e, n) {
      "use strict";

      var o = n(6518);
      var i = n(5636);
      if (i) {
        o(
          {
            target: "ArrayBuffer",
            proto: true,
          },
          {
            transferToFixedLength: function () {
              return i(
                this,
                arguments.length ? arguments[0] : undefined,
                false,
              );
            },
          },
        );
      }
    },
    8100: function (t, e, n) {
      "use strict";

      var o = n(6518);
      var i = n(5636);
      if (i) {
        o(
          {
            target: "ArrayBuffer",
            proto: true,
          },
          {
            transfer: function () {
              return i(this, arguments.length ? arguments[0] : undefined, true);
            },
          },
        );
      }
    },
    4114: function (t, e, n) {
      "use strict";

      var o = n(6518);
      var i = n(8981);
      var a = n(6198);
      var r = n(4527);
      var s = n(6837);
      var c = n(9039);
      var d = c(function () {
        return (
          [].push.call(
            {
              length: 4294967296,
            },
            1,
          ) !== 4294967297
        );
      });
      function l() {
        try {
          Object.defineProperty([], "length", {
            writable: false,
          }).push();
        } catch (t) {
          return t instanceof TypeError;
        }
      }
      var p = d || !l();
      o(
        {
          target: "Array",
          proto: true,
          arity: 1,
          forced: p,
        },
        {
          push: function (t) {
            var e = i(this);
            var n = a(e);
            var o = arguments.length;
            s(n + o);
            for (var c = 0; c < o; c++) {
              e[n] = arguments[c];
              n++;
            }
            r(e, n);
            return n;
          },
        },
      );
    },
    7467: function (t, e, n) {
      "use strict";

      var o = n(7628);
      var i = n(4644);
      var a = i.aTypedArray;
      var r = i.exportTypedArrayMethod;
      var s = i.getTypedArrayConstructor;
      r("toReversed", function () {
        return o(a(this), s(this));
      });
    },
    4732: function (t, e, n) {
      "use strict";

      var o = n(4644);
      var i = n(9504);
      var a = n(9306);
      var r = n(5370);
      var s = o.aTypedArray;
      var c = o.getTypedArrayConstructor;
      var d = o.exportTypedArrayMethod;
      var l = i(o.TypedArrayPrototype.sort);
      d("toSorted", function (t) {
        if (t !== undefined) {
          a(t);
        }
        var e = s(this);
        var n = r(c(e), e);
        return l(n, t);
      });
    },
    9577: function (t, e, n) {
      "use strict";

      var o = n(9928);
      var i = n(4644);
      var a = n(1108);
      var r = n(1291);
      var s = n(5854);
      var c = i.aTypedArray;
      var d = i.getTypedArrayConstructor;
      var l = i.exportTypedArrayMethod;
      var p = !!(function () {
        try {
          new Int8Array(1).with(2, {
            valueOf: function () {
              throw 8;
            },
          });
        } catch (t) {
          return t === 8;
        }
      })();
      l(
        "with",
        {
          with: function (t, e) {
            var n = c(this);
            var i = r(t);
            var l = a(n) ? s(e) : +e;
            return o(n, d(n), i, l);
          },
        }.with,
        !p,
      );
    },
    4979: function (t, e, n) {
      "use strict";

      var o = n(6518);
      var i = n(4576);
      var a = n(7751);
      var r = n(6980);
      var s = n(4913).f;
      var c = n(9297);
      var d = n(679);
      var l = n(3167);
      var p = n(2603);
      var u = n(5002);
      var g = n(8574);
      var f = n(3724);
      var m = n(6395);
      var h = "DOMException";
      var w = a("Error");
      var b = a(h);
      function y() {
        d(this, v);
        var t = arguments.length;
        var e = p(t < 1 ? undefined : arguments[0]);
        var n = p(t < 2 ? undefined : arguments[1], "Error");
        var o = new b(e, n);
        var i = new w(e);
        i.name = h;
        s(o, "stack", r(1, g(i.stack, 1)));
        l(o, this, y);
        return o;
      }
      var v = (y.prototype = b.prototype);
      var x = "stack" in new w(h);
      var C = "stack" in new b(1, 2);
      var k = b && f && Object.getOwnPropertyDescriptor(i, h);
      var _ = !!k && (!k.writable || !k.configurable);
      var A = x && !_ && !C;
      o(
        {
          global: true,
          constructor: true,
          forced: m || A,
        },
        {
          DOMException: A ? y : b,
        },
      );
      var S = a(h);
      var I = S.prototype;
      if (I.constructor !== S) {
        if (!m) {
          s(I, "constructor", r(1, S));
        }
        for (var T in u) {
          if (c(u, T)) {
            var E = u[T];
            var L = E.s;
            if (!c(S, L)) {
              s(S, L, r(6, E.c));
            }
          }
        }
      }
    },
    4603: function (t, e, n) {
      "use strict";

      var o = n(6840);
      var i = n(9504);
      var a = n(655);
      var r = n(2812);
      var s = URLSearchParams;
      var c = s.prototype;
      var d = i(c.append);
      var l = i(c.delete);
      var p = i(c.forEach);
      var u = i([].push);
      var g = new s("a=1&a=2&b=3");
      g.delete("a", 1);
      g.delete("b", undefined);
      if (g + "" !== "a=2") {
        o(
          c,
          "delete",
          function (t) {
            var e = arguments.length;
            var n = e < 2 ? undefined : arguments[1];
            if (e && n === undefined) {
              return l(this, t);
            }
            var o = [];
            p(this, function (t, e) {
              u(o, {
                key: e,
                value: t,
              });
            });
            r(e, 1);
            var i;
            var s = a(t);
            var c = a(n);
            var g = 0;
            var f = 0;
            var m = false;
            var h = o.length;
            while (g < h) {
              i = o[g++];
              if (m || i.key === s) {
                m = true;
                l(this, i.key);
              } else {
                f++;
              }
            }
            while (f < h) {
              i = o[f++];
              if (i.key !== s || i.value !== c) {
                d(this, i.key, i.value);
              }
            }
          },
          {
            enumerable: true,
            unsafe: true,
          },
        );
      }
    },
    7566: function (t, e, n) {
      "use strict";

      var o = n(6840);
      var i = n(9504);
      var a = n(655);
      var r = n(2812);
      var s = URLSearchParams;
      var c = s.prototype;
      var d = i(c.getAll);
      var l = i(c.has);
      var p = new s("a=1");
      if (!!p.has("a", 2) || !p.has("a", undefined)) {
        o(
          c,
          "has",
          function (t) {
            var e = arguments.length;
            var n = e < 2 ? undefined : arguments[1];
            if (e && n === undefined) {
              return l(this, t);
            }
            var o = d(this, t);
            r(e, 1);
            var i = a(n);
            var s = 0;
            while (s < o.length) {
              if (o[s++] === i) {
                return true;
              }
            }
            return false;
          },
          {
            enumerable: true,
            unsafe: true,
          },
        );
      }
    },
    8721: function (t, e, n) {
      "use strict";

      var o = n(3724);
      var i = n(9504);
      var a = n(2106);
      var r = URLSearchParams.prototype;
      var s = i(r.forEach);
      if (o && !("size" in r)) {
        a(r, "size", {
          get: function () {
            var t = 0;
            s(this, function () {
              t++;
            });
            return t;
          },
          configurable: true,
          enumerable: true,
        });
      }
    },
  };
  var e = {};
  function n(o) {
    var i = e[o];
    if (i !== undefined) {
      return i.exports;
    }
    var a = (e[o] = {
      id: o,
      exports: {},
    });
    t[o].call(a.exports, a, a.exports, n);
    return a.exports;
  }
  (function () {
    n.n = function (t) {
      var e =
        t && t.__esModule
          ? function () {
              return t.default;
            }
          : function () {
              return t;
            };
      n.d(e, {
        a: e,
      });
      return e;
    };
  })();
  (function () {
    n.d = function (t, e) {
      for (var o in e) {
        if (n.o(e, o) && !n.o(t, o)) {
          Object.defineProperty(t, o, {
            enumerable: true,
            get: e[o],
          });
        }
      }
    };
  })();
  (function () {
    n.g = (function () {
      if (typeof globalThis === "object") {
        return globalThis;
      }
      try {
        return this || new Function("return this")();
      } catch (t) {
        if (typeof window === "object") {
          return window;
        }
      }
    })();
  })();
  (function () {
    n.o = function (t, e) {
      return Object.prototype.hasOwnProperty.call(t, e);
    };
  })();
  (function () {
    n.r = function (t) {
      if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
        Object.defineProperty(t, Symbol.toStringTag, {
          value: "Module",
        });
      }
      Object.defineProperty(t, "__esModule", {
        value: true,
      });
    };
  })();
  (function () {
    "use strict";

    var t = n(6806);
    function e() {
      var t = this;
      var e = t._self._c;
      if (t.isVisible) {
        return e(
          "div",
          {
            staticClass: "user-center-overlay",
            on: {
              click: t.closeUserCenter,
            },
          },
          [
            e(
              "div",
              {
                staticClass: "user-center-modal",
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
                    staticClass: "dashboard-header",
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
                              "h2",
                              {
                                staticClass: "header-title",
                              },
                              [
                                e("i", {
                                  staticClass: "el-icon-user",
                                }),
                                t._v(
                                  " " +
                                    t._s(
                                      t.appConfig.titleName || "电商工具网",
                                    ) +
                                    " -- 用户中心 ",
                                ),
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
                              "div",
                              {
                                staticClass: "header-btn",
                                attrs: {
                                  title: "刷新数据",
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
                              "div",
                              {
                                staticClass: "header-btn",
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
                  ],
                ),
                e(
                  "div",
                  {
                    staticClass: "dashboard-body",
                  },
                  [
                    e(
                      "div",
                      {
                        staticClass: "left-panel",
                      },
                      [
                        e(
                          "div",
                          {
                            staticClass: "website-info-card",
                            staticStyle: {
                              display: "none",
                            },
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "website-header",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "website-logo",
                                  },
                                  [
                                    t.appConfig.titleIcon
                                      ? e("img", {
                                          attrs: {
                                            src: t.appConfig.titleIcon,
                                            alt: t.appConfig.titleName,
                                          },
                                        })
                                      : e("i", {
                                          staticClass: "el-icon-s-grid",
                                          staticStyle: {
                                            "font-size": "24px",
                                            color: "rgb(9, 127, 255)",
                                          },
                                        }),
                                  ],
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "website-title",
                                  },
                                  [
                                    e(
                                      "div",
                                      {
                                        staticClass: "title-name",
                                      },
                                      [
                                        t._v(
                                          t._s(
                                            t.appConfig.titleName ||
                                              "电商工具网",
                                          ),
                                        ),
                                      ],
                                    ),
                                    e(
                                      "div",
                                      {
                                        staticClass: "plugin-name",
                                      },
                                      [
                                        t._v(
                                          t._s(
                                            t.appConfig.pluginName ||
                                              "工具插件",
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
                                staticClass: "website-url",
                              },
                              [
                                e("i", {
                                  staticClass: "el-icon-link",
                                }),
                                e("span", [
                                  e(
                                    "a",
                                    {
                                      attrs: {
                                        href: t.officialWebsite,
                                        target: "_blank",
                                      },
                                    },
                                    [t._v(t._s(t.officialWebsite))],
                                  ),
                                ]),
                              ],
                            ),
                          ],
                        ),
                        e(
                          "div",
                          {
                            staticClass: "user-info-card",
                          },
                          [
                            e(
                              "div",
                              {
                                staticClass: "user-avatar-section",
                              },
                              [
                                e(
                                  "el-avatar",
                                  {
                                    staticStyle: {
                                      background:
                                        "linear-gradient(135deg, rgb(9, 127, 255) 0%, rgb(0, 102, 230) 100%)",
                                    },
                                    attrs: {
                                      size: 50,
                                      src: t.userInfo.avatar || "",
                                    },
                                  },
                                  [
                                    e("i", {
                                      staticClass: "el-icon-user",
                                      staticStyle: {
                                        "font-size": "24px",
                                        color: "#fff",
                                      },
                                    }),
                                  ],
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "user-basic-info",
                                  },
                                  [
                                    e(
                                      "div",
                                      {
                                        staticClass: "username",
                                      },
                                      [t._v(t._s(t.displayName))],
                                    ),
                                    e(
                                      "div",
                                      {
                                        staticClass: "vip-info",
                                      },
                                      [
                                        e(
                                          "span",
                                          {
                                            staticClass: "vip-badge",
                                            class: {
                                              "is-vip": t.isUserVip,
                                            },
                                          },
                                          [
                                            e("i", {
                                              staticClass: "el-icon-star-on",
                                            }),
                                            t._v(
                                              " " + t._s(t.vipLevelText) + " ",
                                            ),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ],
                              1,
                            ),
                            e(
                              "div",
                              {
                                staticClass: "user-actions",
                              },
                              [
                                e(
                                  "el-button",
                                  {
                                    staticClass: "logout-btn",
                                    attrs: {
                                      type: "text",
                                      size: "small",
                                      icon: "el-icon-switch-button",
                                    },
                                    on: {
                                      click: t.handleLogout,
                                    },
                                  },
                                  [t._v(" 退出登录 ")],
                                ),
                              ],
                              1,
                            ),
                          ],
                        ),
                        t.appConfig.kfImg
                          ? e(
                              "div",
                              {
                                staticClass: "qrcode-card",
                              },
                              [
                                t._m(0),
                                e(
                                  "div",
                                  {
                                    staticClass: "qrcode-image",
                                  },
                                  [
                                    e("img", {
                                      attrs: {
                                        src: t.appConfig.kfImg,
                                        alt: "客服二维码",
                                      },
                                    }),
                                  ],
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "qrcode-tip",
                                  },
                                  [t._v("扫码添加客服微信")],
                                ),
                              ],
                            )
                          : t._e(),
                        e(
                          "div",
                          {
                            staticClass: "balance-card",
                          },
                          [
                            t._m(1),
                            e(
                              "div",
                              {
                                staticClass: "balance-amount",
                              },
                              [t._v("¥" + t._s(t.userInfo.balance || 0))],
                            ),
                            e(
                              "el-button",
                              {
                                staticClass: "recharge-btn",
                                attrs: {
                                  type: "primary",
                                  size: "small",
                                },
                              },
                              [t._v("立即充值")],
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
                            staticClass: "content-section update-section",
                          },
                          [
                            t._m(2),
                            e(
                              "div",
                              {
                                staticClass: "update-notices-wrapper",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "update-notices-fixed",
                                  },
                                  [
                                    t._l(t.displayedNotices, function (n, o) {
                                      if (
                                        t.displayedNotices &&
                                        t.displayedNotices.length > 0
                                      ) {
                                        return e(
                                          "div",
                                          {
                                            key: o,
                                            staticClass: "notice-item-redesign",
                                            class: {
                                              latest: o === 0,
                                            },
                                          },
                                          [
                                            e(
                                              "div",
                                              {
                                                staticClass: "notice-header",
                                              },
                                              [
                                                e(
                                                  "div",
                                                  {
                                                    staticClass: "notice-meta",
                                                  },
                                                  [
                                                    e(
                                                      "span",
                                                      {
                                                        staticClass:
                                                          "notice-date",
                                                      },
                                                      [t._v(t._s(n.date))],
                                                    ),
                                                    e(
                                                      "el-tag",
                                                      {
                                                        attrs: {
                                                          type: "info",
                                                          size: "mini",
                                                        },
                                                      },
                                                      [
                                                        t._v(
                                                          "版本 " +
                                                            t._s(n.version),
                                                        ),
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
                                                staticClass: "notice-content",
                                              },
                                              [
                                                t._l(n.items, function (o, i) {
                                                  if (
                                                    n.items &&
                                                    n.items.length > 0
                                                  ) {
                                                    return e(
                                                      "div",
                                                      {
                                                        key: i,
                                                        staticClass:
                                                          "update-item",
                                                      },
                                                      [
                                                        e(
                                                          "div",
                                                          {
                                                            staticClass:
                                                              "update-icon",
                                                          },
                                                          [
                                                            e("i", {
                                                              class:
                                                                t.getUpdateIcon(
                                                                  o.type,
                                                                ),
                                                            }),
                                                          ],
                                                        ),
                                                        e(
                                                          "div",
                                                          {
                                                            staticClass:
                                                              "update-content",
                                                          },
                                                          [
                                                            e(
                                                              "div",
                                                              {
                                                                staticClass:
                                                                  "update-type-and-desc",
                                                              },
                                                              [
                                                                e(
                                                                  "el-tag",
                                                                  {
                                                                    staticClass:
                                                                      "update-type-tag",
                                                                    attrs: {
                                                                      type: t.getNoticeTagType(
                                                                        o.type,
                                                                      ),
                                                                      size: "mini",
                                                                    },
                                                                  },
                                                                  [
                                                                    t._v(
                                                                      " " +
                                                                        t._s(
                                                                          o.type,
                                                                        ) +
                                                                        " ",
                                                                    ),
                                                                  ],
                                                                ),
                                                                e(
                                                                  "span",
                                                                  {
                                                                    staticClass:
                                                                      "update-description",
                                                                  },
                                                                  [
                                                                    t._v(
                                                                      t._s(
                                                                        o.content,
                                                                      ),
                                                                    ),
                                                                  ],
                                                                ),
                                                              ],
                                                              1,
                                                            ),
                                                          ],
                                                        ),
                                                      ],
                                                    );
                                                  } else {
                                                    return t._e();
                                                  }
                                                }),
                                                n.items && n.items.length !== 0
                                                  ? t._e()
                                                  : e(
                                                      "div",
                                                      {
                                                        staticClass:
                                                          "no-update-content",
                                                      },
                                                      [
                                                        e("i", {
                                                          staticClass:
                                                            "el-icon-info",
                                                        }),
                                                        e("span", [
                                                          t._v(
                                                            "暂无详细更新内容",
                                                          ),
                                                        ]),
                                                      ],
                                                    ),
                                              ],
                                              2,
                                            ),
                                          ],
                                        );
                                      } else {
                                        return t._e();
                                      }
                                    }),
                                    t.displayedNotices &&
                                    t.displayedNotices.length !== 0
                                      ? t._e()
                                      : e(
                                          "div",
                                          {
                                            staticClass: "no-notices",
                                          },
                                          [
                                            e("i", {
                                              staticClass: "el-icon-bell",
                                            }),
                                            e("p", [t._v("暂无更新记录")]),
                                          ],
                                        ),
                                  ],
                                  2,
                                ),
                                t.hasMoreNotices && !t.showAllNotices
                                  ? e(
                                      "div",
                                      {
                                        staticClass: "load-more-compact",
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "load-more-link",
                                            on: {
                                              click: t.loadMoreNotices,
                                            },
                                          },
                                          [
                                            e(
                                              "span",
                                              {
                                                staticClass: "load-more-text",
                                              },
                                              [t._v("查看更多")],
                                            ),
                                            e("i", {
                                              staticClass: "el-icon-arrow-down",
                                            }),
                                          ],
                                        ),
                                      ],
                                    )
                                  : t._e(),
                                t.showAllNotices &&
                                t.displayedNotices.length > 1
                                  ? e(
                                      "div",
                                      {
                                        staticClass: "load-more-compact",
                                      },
                                      [
                                        e(
                                          "div",
                                          {
                                            staticClass: "load-more-link",
                                            on: {
                                              click: t.showLessNotices,
                                            },
                                          },
                                          [
                                            e(
                                              "span",
                                              {
                                                staticClass: "load-more-text",
                                              },
                                              [t._v("收起")],
                                            ),
                                            e("i", {
                                              staticClass: "el-icon-arrow-up",
                                            }),
                                          ],
                                        ),
                                      ],
                                    )
                                  : t._e(),
                              ],
                            ),
                          ],
                        ),
                        e(
                          "div",
                          {
                            staticClass: "content-section plugin-tools-section",
                          },
                          [
                            t._m(3),
                            e(
                              "div",
                              {
                                staticClass: "plugin-tools-container",
                              },
                              [
                                e(
                                  "div",
                                  {
                                    staticClass: "platform-tabs-compact",
                                  },
                                  t._l(
                                    t.pluginFeatures.platforms,
                                    function (n) {
                                      return e(
                                        "div",
                                        {
                                          key: n.id,
                                          staticClass: "platform-tab-item",
                                          class: {
                                            active: t.activePlatform === n.id,
                                          },
                                          on: {
                                            click: function (e) {
                                              t.activePlatform = n.id;
                                            },
                                          },
                                        },
                                        [
                                          e(
                                            "div",
                                            {
                                              staticClass: "tab-icon",
                                            },
                                            [
                                              e("i", {
                                                class: n.icon,
                                                style: {
                                                  color: n.color,
                                                },
                                              }),
                                            ],
                                          ),
                                          e(
                                            "div",
                                            {
                                              staticClass: "tab-name",
                                            },
                                            [
                                              t._v(
                                                t._s(
                                                  n.name
                                                    .replace("店铺工具", "")
                                                    .replace("电商", ""),
                                                ),
                                              ),
                                            ],
                                          ),
                                        ],
                                      );
                                    },
                                  ),
                                  0,
                                ),
                                e(
                                  "div",
                                  {
                                    staticClass: "tools-content-compact",
                                  },
                                  t._l(
                                    t.pluginFeatures.platforms,
                                    function (n) {
                                      return e(
                                        "div",
                                        {
                                          directives: [
                                            {
                                              name: "show",
                                              rawName: "v-show",
                                              value: t.activePlatform === n.id,
                                              expression:
                                                "activePlatform === platform.id",
                                            },
                                          ],
                                          key: n.id,
                                          staticClass: "tools-grid-compact",
                                        },
                                        t._l(n.tools, function (n) {
                                          return e(
                                            "div",
                                            {
                                              key: n.name,
                                              staticClass: "tool-card-compact",
                                              class: n.status,
                                              on: {
                                                click: function (e) {
                                                  return t.openToolUrl(n);
                                                },
                                              },
                                            },
                                            [
                                              e(
                                                "div",
                                                {
                                                  staticClass: "tool-info",
                                                },
                                                [
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass: "tool-name",
                                                    },
                                                    [t._v(t._s(n.name))],
                                                  ),
                                                  e(
                                                    "div",
                                                    {
                                                      staticClass:
                                                        "tool-description",
                                                    },
                                                    [t._v(t._s(n.description))],
                                                  ),
                                                ],
                                              ),
                                              e(
                                                "div",
                                                {
                                                  staticClass:
                                                    "tool-status-action",
                                                },
                                                [
                                                  e(
                                                    "el-tag",
                                                    {
                                                      attrs: {
                                                        type: t.getToolStatusType(
                                                          n.status,
                                                        ),
                                                        size: "mini",
                                                      },
                                                    },
                                                    [
                                                      t._v(
                                                        " " +
                                                          t._s(
                                                            t.getToolStatusText(
                                                              n.status,
                                                            ),
                                                          ) +
                                                          " ",
                                                      ),
                                                    ],
                                                  ),
                                                ],
                                                1,
                                              ),
                                            ],
                                          );
                                        }),
                                        0,
                                      );
                                    },
                                  ),
                                  0,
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
        );
      } else {
        return t._e();
      }
    }
    var o = [
      function () {
        var t = this;
        var e = t._self._c;
        return e(
          "div",
          {
            staticClass: "qrcode-header",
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
            staticClass: "balance-header",
          },
          [
            e("i", {
              staticClass: "el-icon-wallet",
            }),
            e("span", [t._v("账户余额")]),
          ],
        );
      },
      function () {
        var t = this;
        var e = t._self._c;
        return e(
          "div",
          {
            staticClass: "section-header",
          },
          [
            e("h3", [
              e("i", {
                staticClass: "el-icon-bell",
              }),
              t._v(" 更新公告 "),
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
            staticClass: "section-header",
          },
          [
            e("h3", [
              e("i", {
                staticClass: "el-icon-menu",
              }),
              t._v(" 插件工具介绍 "),
            ]),
          ],
        );
      },
    ];
    var i = n(491);
    var a = n(2855);
    var r = {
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
          isUserLoggedIn: false,
          isUserVip: false,
          noticesList: [],
          displayedNotices: [],
          hasMoreNotices: false,
          showAllNotices: false,
          pluginFeatures: {
            platforms: [],
            stats: {},
            config: {},
          },
          activePlatform: "taobao",
          toolsLoading: false,
          noticesLoading: false,
          officialWebsite: "1.com",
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
            return "用户";
          }
        },
        vipLevelText() {
          return this.userInfo.vip_name || "普通用户";
        },
      },
      watch: {
        visible: {
          handler(t) {
            if (t) {
              this.loadUserInfo();
              this.loadUpdateNotices();
              this.loadPluginFeatures();
            }
          },
          immediate: true,
        },
        internalVisible: {
          handler(t) {
            if (t) {
              this.loadUserInfo();
              this.loadUpdateNotices();
              this.loadPluginFeatures();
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
        async loadUserInfo() {
          try {
            const e = (0, t.isLoggedIn)();
            if (!e) {
              this.userInfo = {};
              return;
            }
            const n = await (0, t.getUserInfo)();
            this.userInfo = n || {};
          } catch (e) {
            this.userInfo = {};
          }
        },
        async handleLoginSuccess(t) {
          await this.loadUserInfo();
        },
        handleLogout() {
          this.$confirm("确定要退出登录吗？", "退出确认", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          })
            .then(async () => {
              try {
                (0, t.logout)();
                this.userInfo = {};
                this.$message.success("已成功退出登录");
                this.$emit("close");
              } catch (e) {
                this.$message.error("退出登录失败，请重试");
              }
            })
            .catch(() => {});
        },
        toggleNoticeExpand(t) {
          this.$set(t, "expanded", !t.expanded);
        },
        loadMoreNotices() {
          const t = this.displayedNotices.length;
          const e = this.noticesList.slice(t, t + 5);
          const n = this.$el.querySelector(".update-notices-fixed");
          const o = n ? n.scrollTop : 0;
          this.displayedNotices = [...this.displayedNotices, ...e];
          this.$nextTick(() => {
            this.scrollToNewContent(t, n, o);
          });
          if (this.displayedNotices.length >= this.noticesList.length) {
            this.showAllNotices = true;
            this.hasMoreNotices = false;
          }
        },
        scrollToNewContent(t, e, n) {
          if (e) {
            try {
              const o = e.querySelectorAll(".update-notice-item");
              if (o.length > t) {
                const i = o[t];
                const a = e.getBoundingClientRect();
                const r = i.getBoundingClientRect();
                const s = n + (r.top - a.top) - 20;
                this.smoothScrollTo(e, s, 800);
                this.highlightNewContent(o, t);
              }
            } catch (o) {
              e.scrollTo({
                top: e.scrollHeight,
                behavior: "smooth",
              });
            }
          }
        },
        smoothScrollTo(t, e, n = 600) {
          const o = t.scrollTop;
          const i = e - o;
          const a = performance.now();
          const r = (t) =>
            t < 0.5 ? t * 4 * t * t : (t - 1) * (t * 2 - 2) * (t * 2 - 2) + 1;
          const s = (e) => {
            const c = e - a;
            const d = Math.min(c / n, 1);
            const l = r(d);
            t.scrollTop = o + i * l;
            if (d < 1) {
              requestAnimationFrame(s);
            }
          };
          requestAnimationFrame(s);
        },
        highlightNewContent(t, e) {
          for (let n = e; n < t.length; n++) {
            const e = t[n];
            e.classList.add("newly-loaded");
            setTimeout(() => {
              e.classList.remove("newly-loaded");
            }, 3000);
          }
        },
        showLessNotices() {
          this.displayedNotices = this.noticesList.slice(0, 1);
          this.showAllNotices = false;
        },
        loadPluginFeatures() {
          this.toolsLoading = true;
          (0, i.Vg)("/plugin/api/index/getPluginFeatures", {}, (t) => {
            if (t.code === 0 && t.data) {
              this.pluginFeatures = t.data;
            } else {
              this.$message.error("获取插件功能配置失败: " + (t.msg || ""));
            }
            this.toolsLoading = false;
          });
        },
        async loadAppConfig() {
          try {
            await a.Ay.load();
            this.appConfig = {
              titleName: a.Ay.titleName || "电商工具网",
              pluginName: a.Ay.pluginName || "工具插件",
              agentUrl: a.Ay.agentUrl || "",
              titleIcon: a.Ay.titleIcon || "",
              kfImg: a.Ay.kfImg || "",
              agentLogo: a.Ay.agentLogo || "",
              pluginImg: a.Ay.pluginImg || "",
            };
            let e = this.appConfig.agentUrl;
            if (!e) {
              const t = a.Ay.get("data", {});
              e = t.agentUrl || t.agent_url || t.agent_link || t.website_url;
            }
            if (!e) {
              const t = a.Ay.get("data.configData", {});
              e = t.agent_url || t.agentUrl || t.agent_link || t.website_url;
            }
            if (e) {
              try {
                this.officialWebsite = e;
              } catch (t) {}
            }
          } catch (e) {
            this.officialWebsite = "1.com";
          }
        },
        loadUpdateNotices() {
          this.noticesLoading = true;
          (0, i.Vg)("/plugin/api/index/getUpdateNotices", {}, (t) => {
            if (t.code === 0 && t.data && t.data.notices) {
              this.noticesList = t.data.notices;
              this.displayedNotices = this.noticesList.slice(0, 1);
              this.hasMoreNotices = this.noticesList.length > 1;
              this.showAllNotices = false;
            } else {
              this.$message.error("获取更新记录失败: " + (t.msg || ""));
            }
            this.noticesLoading = false;
          });
        },
        refreshData() {
          this.loadUserInfo();
          this.loadUpdateNotices();
          this.loadPluginFeatures();
          this.$message.success("数据已刷新");
        },
        show() {
          return this.openUserCenter();
        },
        openUserCenter() {
          this.internalVisible = true;
          this.$emit("open-user-center");
          this.$emit("update:visible", true);
        },
        closeUserCenter() {
          this.internalVisible = false;
          this.$emit("close");
          this.$emit("update:visible", false);
        },
        getNoticeTagType(t) {
          const e = {
            新增: "success",
            优化: "primary",
            修复: "warning",
            紧急: "danger",
          };
          return e[t] || "info";
        },
        getToolStatusType(t) {
          const e = {
            active: "success",
            inactive: "info",
            expired: "danger",
          };
          return e[t] || "info";
        },
        getToolStatusText(t) {
          const e = {
            active: "正常",
            inactive: "未开通",
            expired: "已到期",
          };
          return e[t] || "未知";
        },
        openToolUrl(t) {
          if (t.status === "active" && t.url) {
            if (t.url.includes("http://") || t.url.includes("https://")) {
              window.open(t.url, "_blank");
            } else {
              window.open(this.officialWebsite + t.url, "_blank");
            }
          } else if (t.status === "inactive") {
            this.$message.warning("该工具尚未开通，请先开通后使用");
          } else if (t.status === "expired") {
            this.$message.warning("该工具已到期，请续费后使用");
          }
        },
        handleOpenTool(t) {
          this.$confirm(`确定要开通「${t.name}」吗？`, "提示", {
            confirmButtonText: "立即开通",
            cancelButtonText: "取消",
            type: "info",
          })
            .then(() => {
              this.$message.info("正在跳转到开通页面...");
            })
            .catch(() => {});
        },
        handleRenewTool(t) {
          this.$confirm(`「${t.name}」已到期，是否立即续费？`, "提示", {
            confirmButtonText: "立即续费",
            cancelButtonText: "取消",
            type: "warning",
          })
            .then(() => {
              this.$message.info("正在跳转到续费页面...");
            })
            .catch(() => {});
        },
        getUpdateIcon(t) {
          const e = {
            新增: "el-icon-plus",
            优化: "el-icon-edit",
            修复: "el-icon-warning",
            紧急: "el-icon-warning-outline",
          };
          return e[t] || "el-icon-info";
        },
        getToolIcon(t, e) {
          const n = {
            taobao: {
              万相台无界: "el-icon-data-line",
              超级推荐: "el-icon-star-on",
              生意参谋: "el-icon-data-analysis",
              千牛工作台: "el-icon-monitor",
            },
            douyin: {
              抖店罗盘: "el-icon-compass",
              巨量千川: "el-icon-video-play",
              抖音商家后台: "el-icon-shop",
            },
            jd: {
              京东商智: "el-icon-pie-chart",
              京准通: "el-icon-aim",
              店铺诊断: "el-icon-first-aid-kit",
              京麦工作台: "el-icon-office-building",
            },
            1688: {
              生意参谋: "el-icon-data-board",
              网销宝: "el-icon-promotion",
              千牛卖家: "el-icon-user",
              诚信通: "el-icon-medal",
            },
            pdd: {
              多多参谋: "el-icon-odometer",
              多多进宝: "el-icon-present",
              商家后台: "el-icon-setting",
              多多客服: "el-icon-service",
            },
            cross: {
              店透视: "el-icon-view",
              选品助手: "el-icon-search",
              价格监控: "el-icon-price-tag",
              评论分析: "el-icon-chat-line-square",
            },
          };
          return (n[t] && n[t][e]) || "el-icon-s-grid";
        },
        formatTime(t) {
          if (!t) {
            return "--";
          }
          try {
            const e = new Date(t);
            if (isNaN(e.getTime())) {
              return "--";
            } else {
              return e.toLocaleDateString() + " " + e.toLocaleTimeString();
            }
          } catch (e) {
            return "--";
          }
        },
      },
    };
    var s = r;
    n(6869);
    var c = n(845);
    var d = (0, c.A)(s, e, o, false, null, "6edc05a4", null);
    var l = d.exports;
    l.install = function (t) {
      t.component("UserInfo", l);
      t.component("MyUserCenter", l);
    };
    var p = l;
    let u = null;
    function g() {
      if (!u && typeof window !== "undefined" && window.Vue) {
        const t = window.Vue.extend(l);
        u = new t();
        const e = document.createElement("div");
        e.id = "user-center-mount";
        document.body.appendChild(e);
        u.$mount(e);
      }
      return u;
    }
    function f(t = {}) {
      const e = g();
      if (e) {
        if (typeof e.internalVisible !== "undefined") {
          e.internalVisible = true;
          return Promise.resolve();
        } else if (typeof e.openUserCenter === "function") {
          e.openUserCenter();
          return Promise.resolve();
        } else if (typeof e.show === "function") {
          e.show();
          return Promise.resolve();
        } else {
          return Promise.reject(new Error("用户中心实例没有可用的打开方法"));
        }
      } else {
        return Promise.reject(new Error("无法创建用户中心实例"));
      }
    }
    if (typeof window !== "undefined" && window.Vue) {
      window.Vue.component("UserInfo", l);
      window.Vue.component("MyUserCenter", l);
    }
    let m = null;
    function h() {
      if (m) {
        return m;
      }
      if (typeof window !== "undefined" && window.Vue) {
        let e = document.getElementById("global-login-app");
        if (!e) {
          e = document.createElement("div");
          e.id = "global-login-app";
          e.style.cssText =
            "position: fixed; top: 0; left: 0; width: 0; height: 0; z-index: -1;";
          document.body.appendChild(e);
        }
        m = new window.Vue({
          el: "#global-login-app",
          data: {
            loginVisible: false,
            user: {
              userInfo: null,
            },
          },
          components: {
            LoginComponent: t.default,
          },
          template:
            '\n        <div>\n          <LoginComponent \n            :visible.sync="loginVisible"\n            :user="user"\n            @login-success="onLoginSuccess"\n            @close="onClose"\n          />\n        </div>\n      ',
          methods: {
            showLogin() {
              this.loginVisible = true;
            },
            onLoginSuccess(t) {
              this.user.userInfo = t;
              this.$emit("login-success", t);
            },
            onClose() {
              this.loginVisible = false;
            },
          },
        });
      }
      return m;
    }
    window.getGlobalLoginVm = h;
    window.LoginBridge = {
      LoginComponent: t.default,
      UserInfo: p,
      isLoggedIn: t.isLoggedIn,
      isCjLogin: t.isCjLogin,
      getUserInfo: t.getUserInfo,
      getUserToken: t.getUserToken,
      getTokenSync: t.getTokenSync,
      getUserVipState: t.getUserVipState,
      isVipUser: t.isVipUser,
      checkLoginStatus: t.checkLoginStatus,
      checkVipPermission: t.checkVipPermission,
      requireLoginCheck: t.requireLoginCheck,
      requireVipCheck: t.requireVipCheck,
      saveUserInfo: t.saveUserInfo,
      clearUserInfo: t.clearUserInfo,
      logout: t.logout,
      getUserCenterInstance: g,
      openUserCenter: f,
      watchLoginStatus: t.watchLoginStatus,
      withLoginCheck: t.withLoginCheck,
      withVipCheck: t.withVipCheck,
      executeWithLogin: t.executeWithLogin,
      executeWithVip: t.executeWithVip,
      resetLoginDialogState: t.resetLoginDialogState,
      getLoginDialogState: t.getLoginDialogState,
      showApiLoginDialog: t.showApiLoginDialog,
    };
    window.isCjLogin = function (e) {
      return (0, t.isCjLogin)(e);
    };
    window.isCjVip = async function (e, n) {
      const o = await (0, t.isLoggedIn)(true, e, n || "VIP功能");
      return (
        !!o &&
        (!!(0, t.isVipUser)() ||
          (e &&
            e.$confirm &&
            typeof e.$confirm === "function" &&
            e
              .$confirm(n || "此功能需要VIP权限，是否开通VIP？", "提示", {
                confirmButtonText: "开通VIP",
                cancelButtonText: "取消",
                type: "warning",
              })
              .then(() => {
                const t = window.CjConfig?.agentUrl || "";
                if (t) {
                  window.open(t + "/vip/cj");
                }
              })
              .catch(() => {}),
          false))
      );
    };
    window.openLogin = function (e, n) {
      e ||= h();
      if (e) {
        (0, t.checkLoginStatus)(e, "请先登录", n).catch((t) => {});
      }
    };
    window.openUserCenter = async function (e) {
      if (await (0, t.isLoggedIn)()) {
        f().catch((t) => {});
      } else if (e) {
        (0, t.checkLoginStatus)(e, "请先登录后查看用户中心")
          .then(() => {
            f().catch((t) => {});
          })
          .catch((t) => {});
      }
    };
    if (typeof window !== "undefined" && window.Vue) {
      const e = window.Vue.version && window.Vue.version.startsWith("3");
      if (e) {
        window.__VUE_COMPONENTS__ ||= {};
        window.__VUE_COMPONENTS__.LoginComponent = t.default;
        window.__VUE_COMPONENTS__.login = t.default;
        window.__VUE_COMPONENTS__.UserInfo = p;
        window.__VUE_COMPONENTS__.MyUserCenter = p;
        window.__VUE_COMPONENTS__["user-info"] = p;
        window.__registerVueComponents__ = function (e) {
          if (e && typeof e.component === "function") {
            e.component("LoginComponent", t.default);
            e.component("login", t.default);
            e.component("UserInfo", p);
            e.component("MyUserCenter", p);
            e.component("user-info", p);
          }
        };
        window.__addVueGlobalMethods__ = function (e) {
          if (e && e.config && e.config.globalProperties) {
            e.config.globalProperties.$checkLogin = function (e, n) {
              return (0, t.checkLoginStatus)(this, e, n);
            };
            e.config.globalProperties.$checkVip = function (e) {
              return (0, t.checkVipPermission)(this, e);
            };
          }
        };
      } else {
        if (typeof window.Vue.component === "function") {
          window.Vue.component("LoginComponent", t.default);
          window.Vue.component("login", t.default);
          window.Vue.component("UserInfo", p);
          window.Vue.component("MyUserCenter", p);
          window.Vue.component("user-info", p);
        }
        if (window.Vue.prototype) {
          window.Vue.prototype.$checkLogin = function (e, n) {
            return (0, t.checkLoginStatus)(this, e, n);
          };
          window.Vue.prototype.$checkVip = function (e) {
            return (0, t.checkVipPermission)(this, e);
          };
        }
      }
      if (window.Vue && window.Vue.prototype) {
        window.Vue.prototype.$openLogin = function (e) {
          return (0, t.checkLoginStatus)(this, "请先登录", e);
        };
        window.Vue.prototype.$openUserCenter = function () {
          return f();
        };
        window.Vue.prototype.$isLoggedIn = t.isLoggedIn;
        window.Vue.prototype.$isVipUser = t.isVipUser;
        window.Vue.prototype.$getUserInfo = t.getUserInfo;
        window.Vue.prototype.$getUserToken = t.getUserToken;
      }
    }
    function w() {
      return window.vm || window.vm1 || h();
    }
    function b(e, n) {
      if (e && typeof e === "object") {
        e.checkLogin ||= function (e, n) {
          return (0, t.checkLoginStatus)(this, e, n);
        };
        e.checkVip ||= function (e) {
          return (0, t.checkVipPermission)(this, e);
        };
        e.openLogin ||= function (e) {
          return (0, t.checkLoginStatus)(this, "请先登录", e);
        };
        e.openUserCenter ||= async function () {
          const e = await (0, t.isLoggedIn)(true, this, "用户中心");
          if (e) {
            return f();
          }
        };
        e.isLoggedIn ||= t.isLoggedIn;
        e.isVipUser ||= t.isVipUser;
      }
    }
    window.checkLogin = function (e, n) {
      const o = w();
      return !!o && (0, t.requireLoginCheck)(o, e || "此功能", n);
    };
    window.checkVip = function (e, n) {
      const o = w();
      return !!o && (0, t.requireVipCheck)(o, e || "此功能", n);
    };
    Object.defineProperty(window, "vm", {
      get() {
        return window._vm;
      },
      set(t) {
        window._vm = t;
        if (t) {
          b(t, "vm");
        }
      },
      configurable: true,
    });
    Object.defineProperty(window, "vm1", {
      get() {
        return window._vm1;
      },
      set(t) {
        window._vm1 = t;
        if (t) {
          b(t, "vm1");
        }
      },
      configurable: true,
    });
    if (window._vm) {
      b(window._vm, "vm");
    }
    if (window._vm1) {
      b(window._vm1, "vm1");
    }
    window.debugLoginBridge = async function () {
      const e = await (0, t.isLoggedIn)();
      return {
        isLoggedIn: e,
        userInfo: (0, t.getUserInfo)(),
        isVip: (0, t.isVipUser)(),
        hasToken: !!(0, t.getUserToken)(),
        dialogState: (0, t.getLoginDialogState)(),
        hasVm: !!window.vm,
        hasVm1: !!window.vm1,
        vueVersion: window.Vue ? window.Vue.version : null,
      };
    };
    t.default;
    t.isLoggedIn;
    t.getUserInfo;
    t.getUserToken;
    t.getTokenSync;
    t.getUserVipState;
    t.isVipUser;
    t.checkLoginStatus;
    t.checkVipPermission;
    t.saveUserInfo;
    t.clearUserInfo;
    t.logout;
    t.requireLoginCheck;
    t.requireVipCheck;
    t.isCjLogin;
  })();
})();

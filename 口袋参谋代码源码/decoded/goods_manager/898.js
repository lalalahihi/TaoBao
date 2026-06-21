require.d(exports, {
  LoginComponent: function () {
    return m;
  },
  checkLoginStatus: function () {
    return A;
  },
  checkVipPermission: function () {
    return P;
  },
  clearUserInfo: function () {
    return C;
  },
  default: function () {
    return g;
  },
  executeWithLogin: function () {
    return j;
  },
  executeWithVip: function () {
    return F;
  },
  getLoginDialogState: function () {
    return $;
  },
  getTokenSync: function () {
    return k;
  },
  getUserInfo: function () {
    return b;
  },
  getUserToken: function () {
    return v;
  },
  getUserVipState: function () {
    return S;
  },
  isCjLogin: function () {
    return O;
  },
  isLoggedIn: function () {
    return _;
  },
  isLoginCheck: function () {
    return w;
  },
  isVipUser: function () {
    return x;
  },
  logout: function () {
    return M;
  },
  requireLoginCheck: function () {
    return L;
  },
  requireVipCheck: function () {
    return R;
  },
  resetLoginCheckFlag: function () {
    return U;
  },
  resetLoginDialogState: function () {
    return B;
  },
  saveUserInfo: function () {
    return E;
  },
  showApiLoginDialog: function () {
    return V;
  },
  watchLoginStatus: function () {
    return D;
  },
  withLoginCheck: function () {
    return N;
  },
  withVipCheck: function () {
    return q;
  },
});
require("./4114.js");
function r() {
  var e = this;
  var t = e._self._c;
  if (e.visible) {
    return t(
      "div",
      {
        attrs: {
          id: "loginApp-gg",
        },
      },
      [
        t(
          "div",
          {
            staticClass: "login login-Kdcm",
          },
          [
            t("i", {
              staticClass: "el-icon-circle-close close",
              on: {
                click: function (t) {
                  return e.close();
                },
              },
            }),
            t("i", {
              staticClass: "close-bg",
            }),
            e.isOpenWxggh
              ? t(
                  "div",
                  {
                    directives: [
                      {
                        name: "show",
                        rawName: "v-show",
                        value: e.loginType == "number",
                        expression: "loginType == 'number'",
                      },
                    ],
                    staticClass: "tsk-view",
                  },
                  [
                    t("div", {
                      staticClass: "zfx",
                    }),
                    t("div", {
                      staticClass: "sjx",
                    }),
                    t(
                      "div",
                      {
                        staticClass: "sjx-text",
                        on: {
                          click: function (t) {
                            e.loginType = "wx";
                          },
                        },
                      },
                      [e._v("微信扫码登陆")],
                    ),
                    t(
                      "div",
                      {
                        staticClass: "toggle",
                        on: {
                          click: function (t) {
                            e.loginType = "wx";
                          },
                        },
                      },
                      [
                        t("img", {
                          staticStyle: {
                            width: "100%",
                            height: "100%",
                          },
                          attrs: {
                            src: e.cdnHost + "/assets/kdcm/kdcm-wx-icon.png",
                            alt: "",
                          },
                        }),
                      ],
                    ),
                  ],
                )
              : e._e(),
            e.isOpenWxggh
              ? t(
                  "div",
                  {
                    directives: [
                      {
                        name: "show",
                        rawName: "v-show",
                        value: e.loginType == "wx",
                        expression: "loginType == 'wx'",
                      },
                    ],
                    staticClass: "tsk-view",
                  },
                  [
                    t("div", {
                      staticClass: "zfx",
                    }),
                    t("div", {
                      staticClass: "sjx",
                    }),
                    t(
                      "div",
                      {
                        staticClass: "sjx-text",
                        on: {
                          click: function (t) {
                            e.loginType = "number";
                          },
                        },
                      },
                      [e._v("账号密码登陆")],
                    ),
                    t(
                      "div",
                      {
                        staticClass: "toggle-pc",
                        on: {
                          click: function (t) {
                            e.loginType = "number";
                          },
                        },
                      },
                      [
                        t("img", {
                          staticStyle: {
                            width: "100%",
                            height: "100%",
                          },
                          attrs: {
                            src: e.cdnHost + "/assets/kdcm/kdcm-pc-icon.png",
                            alt: "",
                          },
                        }),
                      ],
                    ),
                  ],
                )
              : e._e(),
            t(
              "div",
              {
                staticClass: "login-left",
              },
              [
                t(
                  "div",
                  {
                    staticClass: "web-title",
                  },
                  [
                    e._v(
                      e._s(
                        e.appConfig.pluginName ||
                          e.appConfig.titleName ||
                          "电商工具",
                      ),
                    ),
                  ],
                ),
                t(
                  "div",
                  {
                    staticClass: "web-text",
                  },
                  [e._v("插件支持TB、TM、PDD、JD、1688")],
                ),
                e._m(0),
                t(
                  "div",
                  {
                    staticClass: "text-botton",
                    on: {
                      click: function (t) {
                        return e.openMoreFeatures();
                      },
                    },
                  },
                  [e._v("查看更多黑科技功能 >")],
                ),
              ],
            ),
            t(
              "div",
              {
                staticClass: "login-right",
              },
              [
                e.loginType == "wx"
                  ? t(
                      "div",
                      {
                        staticClass: "account-number",
                      },
                      [
                        t(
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
                            t("div", [
                              e._m(1),
                              t(
                                "div",
                                {
                                  staticClass: "qr-content",
                                  staticStyle: {
                                    "text-align": "center",
                                  },
                                },
                                [
                                  t("img", {
                                    staticClass: "wx-img-center",
                                    attrs: {
                                      src:
                                        e.cdnHost + "/assets/kdcm/kdcm-wx.png",
                                    },
                                  }),
                                  t("img", {
                                    staticStyle: {
                                      width: "100%",
                                      height: "100%",
                                    },
                                    attrs: {
                                      src: e.wxQrCode.qrCodeUrl,
                                    },
                                  }),
                                ],
                              ),
                              e.isPastDue
                                ? t(
                                    "div",
                                    {
                                      staticStyle: {
                                        color: "red",
                                        cursor: "pointer",
                                      },
                                      on: {
                                        click: function (t) {
                                          return e.getWxQrCode();
                                        },
                                      },
                                    },
                                    [e._v("二维码已过期，请点我刷新")],
                                  )
                                : e._e(),
                              t(
                                "div",
                                {
                                  staticStyle: {
                                    "text-align": "center",
                                  },
                                },
                                [
                                  t(
                                    "div",
                                    {
                                      staticStyle: {
                                        "font-size": "20px",
                                        "font-family":
                                          "Avenir,Helvetica,Arial,sans-serif",
                                      },
                                    },
                                    [
                                      e._v(
                                        "欢迎使用" +
                                          e._s(
                                            e.appConfig.titleName ||
                                              e.appConfig.pluginName ||
                                              "电商工具",
                                          ),
                                      ),
                                    ],
                                  ),
                                  t(
                                    "div",
                                    {
                                      staticClass: "btn-tip",
                                    },
                                    [e._v("新用户请扫码，关注公众号完成注册")],
                                  ),
                                  e._m(2),
                                ],
                              ),
                            ]),
                          ],
                        ),
                      ],
                    )
                  : e.loginType == "number"
                    ? t(
                        "div",
                        {
                          key: "kdcm-" + e.forceUpdateKey,
                          staticClass: "account-number",
                        },
                        [
                          e.type == "login"
                            ? t(
                                "div",
                                {
                                  key: "login-" + e.forceUpdateKey,
                                  staticClass: "login-right-kdcm",
                                },
                                [
                                  t(
                                    "div",
                                    {
                                      staticClass: "van",
                                    },
                                    [
                                      t(
                                        "div",
                                        {
                                          staticClass: "van-col",
                                          on: {
                                            click: e.testSetData,
                                          },
                                        },
                                        [e._v("账号登陆")],
                                      ),
                                    ],
                                  ),
                                  t(
                                    "div",
                                    {
                                      staticClass: "account-number",
                                    },
                                    [
                                      t(
                                        "div",
                                        {
                                          staticClass: "kdcm-input-row",
                                        },
                                        [
                                          t(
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
                                                keyup: function (t) {
                                                  if (
                                                    !t.type.indexOf("key") &&
                                                    e._k(
                                                      t.keyCode,
                                                      "enter",
                                                      13,
                                                      t.key,
                                                      "Enter",
                                                    )
                                                  ) {
                                                    return null;
                                                  } else {
                                                    return e.login();
                                                  }
                                                },
                                              },
                                              model: {
                                                value: e.form.username,
                                                callback: function (t) {
                                                  e.$set(e.form, "username", t);
                                                },
                                                expression: "form.username",
                                              },
                                            },
                                            [
                                              t("i", {
                                                staticClass: "el-icon-user",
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
                                      t(
                                        "div",
                                        {
                                          staticClass: "kdcm-input-row",
                                        },
                                        [
                                          t(
                                            "el-input",
                                            {
                                              staticClass: "kdcm-input",
                                              attrs: {
                                                type: "password",
                                                placeholder: "请输入你的密码",
                                                size: "large",
                                              },
                                              nativeOn: {
                                                keyup: function (t) {
                                                  if (
                                                    !t.type.indexOf("key") &&
                                                    e._k(
                                                      t.keyCode,
                                                      "enter",
                                                      13,
                                                      t.key,
                                                      "Enter",
                                                    )
                                                  ) {
                                                    return null;
                                                  } else {
                                                    return e.login();
                                                  }
                                                },
                                              },
                                              model: {
                                                value: e.form.password,
                                                callback: function (t) {
                                                  e.$set(e.form, "password", t);
                                                },
                                                expression: "form.password",
                                              },
                                            },
                                            [
                                              t("i", {
                                                staticClass: "el-icon-lock",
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
                                      t(
                                        "div",
                                        {
                                          staticClass: "gg-flex-spb",
                                          staticStyle: {
                                            "margin-top": "12px",
                                          },
                                        },
                                        [
                                          t(
                                            "el-checkbox",
                                            {
                                              staticStyle: {
                                                color: "#409eff",
                                              },
                                              model: {
                                                value: e.checked,
                                                callback: function (t) {
                                                  e.checked = t;
                                                },
                                                expression: "checked",
                                              },
                                            },
                                            [
                                              t(
                                                "span",
                                                {
                                                  staticStyle: {
                                                    "font-size": "14px",
                                                    color: "#A6A9AD",
                                                  },
                                                },
                                                [e._v("记住密码")],
                                              ),
                                            ],
                                          ),
                                          t(
                                            "div",
                                            {
                                              staticClass: "fjmm",
                                              on: {
                                                click: function (t) {
                                                  return e.openForgetPassword();
                                                },
                                              },
                                            },
                                            [e._v("忘记密码？")],
                                          ),
                                        ],
                                        1,
                                      ),
                                      t(
                                        "div",
                                        {
                                          staticClass: "login-btn-kdcm",
                                          on: {
                                            click: function (t) {
                                              return e.login();
                                            },
                                          },
                                        },
                                        [e._v("登 陆")],
                                      ),
                                      t(
                                        "div",
                                        {
                                          staticClass: "register",
                                          on: {
                                            click: function (t) {
                                              return e.switchType("register");
                                            },
                                          },
                                        },
                                        [e._v("还没有账号？点我注册")],
                                      ),
                                    ],
                                  ),
                                  t(
                                    "div",
                                    {
                                      staticClass: "kf-view",
                                    },
                                    [
                                      t("div", [
                                        e._v("加客服微信·进500人商家群"),
                                      ]),
                                      t(
                                        "div",
                                        [
                                          t(
                                            "el-popover",
                                            {
                                              attrs: {
                                                placement: "top",
                                                trigger: "hover",
                                              },
                                            },
                                            [
                                              t("img", {
                                                staticStyle: {
                                                  width: "140px",
                                                  height: "140px",
                                                },
                                                attrs: {
                                                  src: e.kfImgUrl,
                                                },
                                              }),
                                              t(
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
                                                [e._v("客服微信 >")],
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
                            : e.type == "register"
                              ? t(
                                  "div",
                                  {
                                    key: "register-" + e.forceUpdateKey,
                                    staticClass: "login-right-kdcm",
                                  },
                                  [
                                    t(
                                      "div",
                                      {
                                        staticClass: "van",
                                        staticStyle: {
                                          "margin-top": "10px",
                                        },
                                      },
                                      [
                                        t(
                                          "div",
                                          {
                                            staticClass: "van-col login-tab",
                                            class:
                                              e.type == "login" ? "chec" : "",
                                            staticStyle: {
                                              cursor: "pointer",
                                            },
                                            on: {
                                              click: function (t) {
                                                return e.switchType("login");
                                              },
                                            },
                                          },
                                          [e._v("账号登陆")],
                                        ),
                                        t(
                                          "div",
                                          {
                                            staticClass: "van-col",
                                            class:
                                              e.type == "register"
                                                ? "chec"
                                                : "",
                                            staticStyle: {
                                              "margin-left": "30px",
                                              cursor: "pointer",
                                            },
                                            on: {
                                              click: function (t) {
                                                return e.switchType("register");
                                              },
                                            },
                                          },
                                          [e._v("注册账号")],
                                        ),
                                      ],
                                    ),
                                    t(
                                      "div",
                                      {
                                        staticClass: "account-number",
                                      },
                                      [
                                        t(
                                          "div",
                                          {
                                            staticClass: "kdcm-input-row",
                                          },
                                          [
                                            t(
                                              "el-input",
                                              {
                                                staticClass: "kdcm-input",
                                                attrs: {
                                                  placeholder: "请输入手机号",
                                                  maxlength: "11",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: e.form.username,
                                                  callback: function (t) {
                                                    e.$set(
                                                      e.form,
                                                      "username",
                                                      t,
                                                    );
                                                  },
                                                  expression: "form.username",
                                                },
                                              },
                                              [
                                                t("i", {
                                                  staticClass: "el-icon-phone",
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
                                        t(
                                          "div",
                                          {
                                            staticClass: "kdcm-input-row",
                                          },
                                          [
                                            t(
                                              "el-input",
                                              {
                                                staticClass: "kdcm-input",
                                                attrs: {
                                                  type: "password",
                                                  placeholder: "请输入密码",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: e.form.password,
                                                  callback: function (t) {
                                                    e.$set(
                                                      e.form,
                                                      "password",
                                                      t,
                                                    );
                                                  },
                                                  expression: "form.password",
                                                },
                                              },
                                              [
                                                t("i", {
                                                  staticClass: "el-icon-lock",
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
                                        t(
                                          "div",
                                          {
                                            staticClass: "kdcm-input-row",
                                          },
                                          [
                                            t(
                                              "el-input",
                                              {
                                                staticClass: "kdcm-input",
                                                attrs: {
                                                  type: "password",
                                                  placeholder: "请再次输入密码",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: e.form.confirmPwd,
                                                  callback: function (t) {
                                                    e.$set(
                                                      e.form,
                                                      "confirmPwd",
                                                      t,
                                                    );
                                                  },
                                                  expression: "form.confirmPwd",
                                                },
                                              },
                                              [
                                                t("i", {
                                                  staticClass: "el-icon-lock",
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
                                        t(
                                          "div",
                                          {
                                            staticClass:
                                              "kdcm-input-row kdcm-input-with-code",
                                          },
                                          [
                                            t(
                                              "el-input",
                                              {
                                                staticClass: "kdcm-input",
                                                attrs: {
                                                  placeholder: "请输入验证码",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: e.form.code,
                                                  callback: function (t) {
                                                    e.$set(e.form, "code", t);
                                                  },
                                                  expression: "form.code",
                                                },
                                              },
                                              [
                                                t("i", {
                                                  staticClass: "el-icon-view",
                                                  attrs: {
                                                    slot: "prefix",
                                                  },
                                                  slot: "prefix",
                                                }),
                                              ],
                                            ),
                                            t("img", {
                                              staticClass: "register-code",
                                              staticStyle: {
                                                border: "1px solid #ddd",
                                                background: "#f5f5f5",
                                              },
                                              attrs: {
                                                src: e.codeSiginImg,
                                              },
                                              on: {
                                                click: function (t) {
                                                  return e.changeSiginImg();
                                                },
                                                error: e.handleCodeImageError,
                                                load: e.handleCodeImageLoad,
                                              },
                                            }),
                                          ],
                                          1,
                                        ),
                                        t(
                                          "div",
                                          {
                                            staticClass:
                                              "kdcm-input-row kdcm-input-with-sms",
                                          },
                                          [
                                            t(
                                              "el-input",
                                              {
                                                staticClass: "kdcm-input",
                                                attrs: {
                                                  placeholder:
                                                    "请输入短信验证码",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: e.form.yzm,
                                                  callback: function (t) {
                                                    e.$set(e.form, "yzm", t);
                                                  },
                                                  expression: "form.yzm",
                                                },
                                              },
                                              [
                                                t("i", {
                                                  staticClass:
                                                    "el-icon-message",
                                                  attrs: {
                                                    slot: "prefix",
                                                  },
                                                  slot: "prefix",
                                                }),
                                              ],
                                            ),
                                            t(
                                              "div",
                                              {
                                                staticClass: "postCode",
                                                on: {
                                                  click: function (t) {
                                                    return e.getCode();
                                                  },
                                                },
                                              },
                                              [
                                                e._v(
                                                  e._s(
                                                    e.getCodes || "发送验证码",
                                                  ),
                                                ),
                                              ],
                                            ),
                                          ],
                                          1,
                                        ),
                                        t(
                                          "div",
                                          {
                                            staticClass: "login-btn-kdcm",
                                            on: {
                                              click: function (t) {
                                                return e.onRegister();
                                              },
                                            },
                                          },
                                          [e._v("注 册 登 陆")],
                                        ),
                                        t(
                                          "div",
                                          {
                                            staticClass: "register",
                                            on: {
                                              click: function (t) {
                                                return e.switchType("login");
                                              },
                                            },
                                          },
                                          [e._v("已有账号？返回登陆")],
                                        ),
                                      ],
                                    ),
                                    t(
                                      "div",
                                      {
                                        staticClass: "kf-view",
                                      },
                                      [
                                        t("div", [
                                          e._v("加客服微信·进500人商家群"),
                                        ]),
                                        t(
                                          "div",
                                          [
                                            t(
                                              "el-popover",
                                              {
                                                attrs: {
                                                  placement: "top",
                                                  trigger: "hover",
                                                },
                                              },
                                              [
                                                t("img", {
                                                  staticStyle: {
                                                    width: "140px",
                                                    height: "140px",
                                                  },
                                                  attrs: {
                                                    src: e.kfImgUrl,
                                                  },
                                                }),
                                                t(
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
                                                  [e._v("客服微信 >")],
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
                              : e._e(),
                        ],
                      )
                    : e._e(),
              ],
            ),
          ],
        ),
      ],
    );
  } else {
    return e._e();
  }
}
var i = [
  function () {
    var e = this;
    var t = e._self._c;
    return t(
      "div",
      {
        staticClass: "texts",
      },
      [
        t(
          "div",
          {
            staticClass: "text-col",
          },
          [
            t(
              "span",
              {
                staticClass: "text-col-index",
              },
              [e._v("①")],
            ),
            t("span", [e._v("指数转化插件·准确率99%")]),
          ],
        ),
        t(
          "div",
          {
            staticClass: "text-col",
          },
          [
            t(
              "span",
              {
                staticClass: "text-col-index",
              },
              [e._v("②")],
            ),
            t("span", [e._v("黑搜神器·汇总竞品流量报表")]),
          ],
        ),
        t(
          "div",
          {
            staticClass: "text-col",
          },
          [
            t(
              "span",
              {
                staticClass: "text-col-index",
              },
              [e._v("③")],
            ),
            t("span", [e._v("查降权号·规避降权 杜绝蒙骗")]),
          ],
        ),
        t(
          "div",
          {
            staticClass: "text-col",
          },
          [
            t(
              "span",
              {
                staticClass: "text-col-index",
              },
              [e._v("④")],
            ),
            t("span", [e._v("查搜索词·标题优化 蓝海选款")]),
          ],
        ),
        t(
          "div",
          {
            staticClass: "text-col",
          },
          [
            t(
              "span",
              {
                staticClass: "text-col-index",
              },
              [e._v("⑤")],
            ),
            t("span", [e._v("查宝贝排名·看关键词推广效果")]),
          ],
        ),
        t(
          "div",
          {
            staticClass: "text-col",
          },
          [
            t(
              "span",
              {
                staticClass: "text-col-index",
              },
              [e._v("⑥")],
            ),
            t("span", [e._v("竞品监控·任意类目数据 一览无余")]),
          ],
        ),
      ],
    );
  },
  function () {
    var e = this;
    var t = e._self._c;
    return t(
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
        t(
          "div",
          {
            staticStyle: {
              "font-size": "26px",
              "font-family": "Avenir,Helvetica,Arial,sans-serif",
            },
          },
          [e._v("微信扫码登陆/注册")],
        ),
      ],
    );
  },
  function () {
    var e = this;
    var t = e._self._c;
    return t(
      "div",
      {
        staticStyle: {
          "font-size": "16px",
          color: "rgb(134, 134, 134)",
          "font-family": "Avenir,Helvetica,Arial,sans-serif",
        },
      },
      [
        e._v("登陆即表示您已同意 "),
        t(
          "span",
          {
            staticStyle: {
              color: "#fd4e4e",
            },
          },
          [e._v("《隐私政策》")],
        ),
      ],
    );
  },
];
import * as s from "./4335.js";
import * as a from "./491.js";
import * as o from "./9264.js";
const l = window.CryptoJS;
function c(e, t, n) {
  const r = l.enc.Utf8.parse(t);
  const i = l.enc.Utf8.parse(n);
  const s = l.AES.encrypt(e, r, {
    iv: i,
    mode: l.mode.CBC,
    padding: l.pad.Pkcs7,
  });
  return s.toString();
}
function u(e) {
  const t = "ToolsEncrypt0801";
  const n = "ToolsEncrypt0108";
  const r = c(e, t, n);
  return r + "";
}
var d = {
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
        this.appConfig?.isOpenWxggh || window.CjConfig?.is_open_wxggh !== false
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
      handler(e) {
        if (e) {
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
    type(e, t) {
      if (e !== t) {
        this.forceUpdateKey++;
        this.$forceUpdate();
        this.$nextTick(() => {});
      }
    },
    loginType(e, t) {
      if (e === "wx" && t !== "wx" && this.visible) {
        this.$nextTick(() => {
          this.getWxQrCode();
        });
      } else if (e === "wx") {
        this.visible;
      }
    },
  },
  async mounted() {
    this.generateDevId();
    await this.loadAppConfig();
    if (s.Ay.env == "test") {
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
        if (s.Ay && s.Ay.isReady && s.Ay.isReady()) {
          const e = {
            titleName:
              s.Ay.pluginName || s.Ay.get("data.titleName") || "电商工具",
            pluginName:
              s.Ay.pluginName || s.Ay.get("data.pluginName") || "电商工具",
            agentUrl: s.Ay.agentUrl || s.Ay.get("data.agentUrl") || "",
            pluginImg: s.Ay.pluginImg || s.Ay.get("data.pluginImg") || "",
            agentLogo: s.Ay.agentLogo || s.Ay.get("data.agentLogo") || "",
            titleIcon: s.Ay.titleIcon || s.Ay.get("data.titleIcon") || "",
            kfImg:
              s.Ay.kfImg ||
              s.Ay.get("data.kfImg") ||
              window.CjConfig?.kfImg ||
              "",
            isVipEnabled:
              s.Ay.isVipEnabled ||
              s.Ay.get("data.configData.vip_turn_on", false),
            isPluginEnabled:
              s.Ay.isPluginEnabled ||
              s.Ay.get("data.configData.plugin_state", true),
            isOpenWxggh: false,
          };
          this.appConfig = e;
        } else {
          const e = await s.Ay.load();
          if (e) {
            this.appConfig = {
              titleName: s.Ay.pluginName || "电商工具",
              pluginName: s.Ay.pluginName || "电商工具",
              agentUrl: s.Ay.agentUrl || "",
              pluginImg: s.Ay.pluginImg || "",
              agentLogo: s.Ay.agentLogo || "",
              titleIcon: s.Ay.titleIcon || "",
              kfImg: s.Ay.kfImg || window.CjConfig?.kfImg || "",
              isVipEnabled: s.Ay.isVipEnabled || false,
              isPluginEnabled: s.Ay.isPluginEnabled || true,
              isOpenWxggh: false,
            };
          }
        }
        await this.checkWxLoginStatus();
      } catch (e) {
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
          this.appConfig.isOpenWxggh = window._wxLoginStatusCache.isOpenWxggh;
          return;
        }
        delete window._wxLoginStatusCache;
      }
      if (!window._globalWxCheckInProgress && !this._checkingWxStatus) {
        window._globalWxCheckInProgress = true;
        this._checkingWxStatus = true;
        try {
          (0, a.apiGet)("/plugin/api/tools/config/checkWxLogin", {}, (e) => {
            if (e && e.state && e.data) {
              const t = e.data.is_open_wxggh || false;
              window._wxLoginStatusCache = {
                isOpenWxggh: t,
                timestamp: Date.now(),
                expires: Date.now() + 300000,
              };
              this.appConfig.isOpenWxggh = t;
              if (t && !this.visible) {
                this.$set(this, "loginType", "wx");
              }
            }
            window._globalWxCheckInProgress = false;
            this._checkingWxStatus = false;
          });
        } catch (e) {
          window._globalWxCheckInProgress = false;
          this._checkingWxStatus = false;
        }
      }
    },
    testSetData() {
      o.default
        .setChromeStorage("user_token", "test_token", "sync")
        .then(() => {
          (0, a.apiGet)("/plugin/api/longin/getUserInfo", {}, (e) => {});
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
        const t = await o.default.getChromeStorage(
          "login-account",
          null,
          "sync",
        );
        if (t && t.success && t.data) {
          const n = t.data;
          if (n) {
            try {
              const e = JSON.parse(n);
              this.form.username = e.username || "";
              this.form.password = e.password || "";
              this.checked = true;
            } catch (e) {}
          }
        }
      } catch (t) {}
    },
    close() {
      this.internalVisible = false;
      this.$emit("update:visible", false);
      this.$emit("close");
    },
    switchType(e) {
      this.type = e;
      if (e === "login") {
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
          const e = {
            username: u(this.form.username),
            pwd: u(this.form.password),
          };
          const t = await this.apiPostPromise("/plugin/api/longin/post", e);
          if (t.state) {
            const { login_token: e } = t.data;
            await this.setChromeStorage({
              "cj-user-token": e,
            });
            window._tokenCache &&= {
              token: e,
              expires: Date.now() + 86400000,
            };
            const n = await o.default.getChromeStorage(
              "cj-user-token",
              null,
              "sync",
            );
            if (n && n.success) {
              n.data;
            }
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
          } else if (this.$message) {
            this.$message.error(t.msg || "登录失败");
          }
        } catch (e) {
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
          const e = {
            username: this.form.username,
            password: this.form.password,
            confirmPwd: this.form.confirmPwd,
            code: this.form.code,
            yzm: this.form.yzm,
            inviteCode: this.form.inviteCode,
            dev_id: this.devId,
          };
          const t = await this.apiPostPromise("/plugin/api/longin/register", e);
          if (t.state) {
            if (this.$message) {
              this.$message.success(t.msg || "注册成功，请登录");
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
              this.$message.error(t.msg || "注册失败");
            }
            if (this.codeTimer) {
              clearInterval(this.codeTimer);
              this.codeTimer = null;
            }
            this.getCodes = "发送验证码";
            this.changeSiginImg();
          }
        } catch (e) {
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
                (this.$message && this.$message.warning("请输入短信验证码"),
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
      const e = window.AppConfig?.apiHost || window.CjConfig?.apiHost || "";
      this.codeSiginImg = `${e}/plugin/api/longin/code?dev_id=${this.devId}&t=${Date.now()}`;
    },
    changeSiginImg() {
      this.getRegCodeImg();
    },
    handleCodeImageLoad(e) {},
    handleCodeImageError(e) {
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
            const e = await this.apiPostPromise(
              "/plugin/api/longin/getRegCode",
              {
                username: this.form.username,
                code: this.form.code,
                dev_id: this.devId,
              },
            );
            if (e.state) {
              if (this.$message) {
                this.$message.success(e.msg || "验证码发送成功");
              }
              this.startCodeCountdown();
            } else {
              if (this.$message) {
                this.$message.error(e.msg || "发送失败");
              }
              this.changeSiginImg();
            }
          } catch (e) {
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
      let e = 60;
      this.getCodes = `${e}秒后重新发送`;
      this.codeTimer = setInterval(() => {
        e--;
        if (e > 0) {
          this.getCodes = `${e}秒后重新发送`;
        } else {
          this.getCodes = "发送验证码";
          clearInterval(this.codeTimer);
          this.codeTimer = null;
        }
      }, 1000);
    },
    async getWxQrCode() {
      try {
        const e = await this.apiGetPromise("/plugin/api/longin/getWxQrCode", {
          a: 1,
        });
        if (e.state) {
          this.wxQrCode = e.data;
          this.isPastDue = false;
          this.startWxCheck();
        } else if (this.$message) {
          this.$message.error(e.msg || "获取二维码失败");
        }
      } catch (e) {
        if (this.$message) {
          this.$message.error("获取二维码失败");
        }
      }
    },
    startWxCheck() {
      this.stopWxCheck();
      let e = 0;
      const t = 150;
      this.wxTimer = setInterval(async () => {
        if (this.visible) {
          e++;
          if (e > t) {
            this.stopWxCheck();
            if (this.$message) {
              this.$message.warning("二维码检查超时，请刷新重试");
            }
            return;
          }
          try {
            const e = await this.apiPostPromise(
              "/plugin/api/longin/checkWxQrCode",
              {
                sessionId: this.wxQrCode.sessionId,
              },
            );
            if (e.state) {
              this.weixinId = e.data;
              if (e.code == 10003) {
                this.stopWxCheck();
                const e = this.appConfig.agentUrl || window.CjConfig?.agentUrl;
                if (e) {
                  window.open(e + "?state=register");
                }
              } else {
                const { login_token: t } = e.data;
                await this.setChromeStorage({
                  "cj-user-token": t,
                });
                window._tokenCache &&= {
                  token: t,
                  expires: Date.now() + 86400000,
                };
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
              }
            } else if (e.code == 10001) {
              this.isPastDue = true;
              this.stopWxCheck();
              if (this.$message) {
                this.$message.error(e.msg || "二维码已过期，请刷新");
              }
            }
          } catch (n) {
            if (e % 10 === 0) {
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
    apiPostPromise(e, t = {}) {
      return new Promise((n, r) => {
        (0, a.apiPost)(
          e,
          t,
          (e) => {
            n(e);
          },
          false,
          (e) => {
            r(e);
          },
        );
      });
    },
    apiGetPromise(e, t = {}) {
      return new Promise((n, r) => {
        (0, a.apiGet)(
          e,
          t,
          (e) => {
            n(e);
          },
          false,
          (e) => {
            r(e);
          },
        );
      });
    },
    apiPostJsonPromise(e, t = {}) {
      return new Promise((n, r) => {
        (0, a.apiPostJson)(
          e,
          t,
          (e) => {
            n(e);
          },
          false,
          (e) => {
            r(e);
          },
        );
      });
    },
    async getUserInfo() {
      try {
        window._isLoginInProgress = true;
        const e = await this.apiGetPromise("/plugin/api/user/userInfo", {});
        window._isLoginInProgress = false;
        if (e.state) {
          const t = await o.default.getChromeStorage(
            "cj-user-token",
            null,
            "sync",
          );
          const n = t && t.success ? t.data : "";
          await this.saveUserInfo(e.data, n, e.data.vip_state);
          if (window.cjUserVipState !== undefined) {
            window.cjUserVipState = e.data.vip_state;
          }
        } else if (this.$message) {
          this.$message.warning("获取用户信息失败: " + e.msg);
        }
      } catch (e) {
        window._isLoginInProgress = false;
        if (this.$message) {
          this.$message.warning("获取用户信息失败，请稍后重试");
        }
      }
    },
    openForgetPassword() {
      const e = this.appConfig?.agentUrl || window.CjConfig?.agentUrl;
      if (e) {
        window.open(`${e}?state=forgetPassword`);
      }
    },
    openMoreFeatures() {
      const e = this.appConfig?.agentUrl || window.CjConfig?.agentUrl;
      if (e) {
        window.open(`${e}/downloadPlugin/index`);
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
    getChromeStorage(e) {
      return o.default
        .getMultipleChromeStorage(e, "sync")
        .then((e) => (e && e.success && e.data) || {})
        .catch(() => ({}));
    },
    setChromeStorage(e) {
      return o.default.setMultipleChromeStorage(e, "sync").catch(() => {});
    },
    async clearUserInfo() {
      await this.setChromeStorage({
        "cj-user-info": "",
        "cj-user-token": "",
        "cj-user-vipState": "",
      });
    },
    async saveUserInfo(e, t, n) {
      await this.setChromeStorage({
        "cj-user-info": JSON.stringify(e),
        "cj-user-token": t,
        "cj-user-vipState": JSON.stringify(n),
      });
    },
    async logout() {
      await this.clearUserInfo();
      this.$emit("logout");
    },
  },
};
var p = d;
import * as h from "./845.js";
var f = (0, h.A)(p, r, i, false, null, "70ed3bf4", null);
var m = f.exports;
m.install = function (e) {
  e.component(m.name, m);
};
var g = m;
let y = false;
async function _(e = true, t = null, n = "此功能") {
  try {
    const i = await o.default.getChromeStorage("cj-user-token", null, "sync");
    const s = i && i.success ? i.data : "";
    const a = !!s;
    if (!a && e) {
      if (y) {
        const e = document.getElementById("login-wrapper-temp");
        if (e) {
          return false;
        }
        y = false;
        I = false;
      }
      y = true;
      try {
        if (
          !t &&
          (typeof window !== "undefined" &&
            ((t = window.vm || window.vm1),
            !t && window.getGlobalLoginVm && (t = window.getGlobalLoginVm()),
            !t && window.Vue && (t = new window.Vue())),
          !t)
        ) {
          y = false;
          return false;
        }
        try {
          await A(t, n);
          const e = await o.default.getChromeStorage(
            "cj-user-token",
            null,
            "sync",
          );
          const r = e && e.success ? e.data : "";
          return !!r;
        } catch (r) {
          return false;
        } finally {
          y = false;
        }
      } catch (r) {
        y = false;
        throw r;
      }
    }
    return a;
  } catch (r) {
    return false;
  }
}
function w(e, t = "此功能") {
  return new Promise(async (n) => {
    try {
      const r = await _(false);
      if (r) {
        n(true);
        return;
      }
      A(e, t)
        .then(() => {
          n(true);
        })
        .catch(() => {
          n(false);
        });
    } catch (r) {
      n(false);
    }
  });
}
async function b() {
  try {
    const t = await o.default.getChromeStorage("cj-user-info", null, "sync");
    const n = t && t.success ? t.data : "";
    if (n) {
      try {
        return JSON.parse(n);
      } catch (e) {
        return null;
      }
    }
    return null;
  } catch (t) {
    return null;
  }
}
async function v() {
  try {
    const e = await o.default.getChromeStorage("cj-user-token", null, "sync");
    const t = e && e.success ? e.data : "";
    return t || "";
  } catch (e) {
    return "";
  }
}
const k = v;
async function S() {
  try {
    const t = await o.default.getChromeStorage(
      "cj-user-vipState",
      null,
      "sync",
    );
    const n = t && t.success ? t.data : "";
    if (n) {
      try {
        return JSON.parse(n);
      } catch (e) {
        return n;
      }
    }
    return null;
  } catch (t) {
    return null;
  }
}
async function x() {
  const e = await S();
  return e === 1 || e === "1";
}
async function C() {
  try {
    await o.default.setMultipleChromeStorage(
      {
        "cj-user-info": "",
        "cj-user-token": "",
        "cj-user-vipState": "",
      },
      "sync",
    );
  } catch (e) {}
}
async function E(e, t, n) {
  try {
    await o.default.setMultipleChromeStorage(
      {
        "cj-user-info": JSON.stringify(e),
        "cj-user-token": t,
        "cj-user-vipState": JSON.stringify(n),
      },
      "sync",
    );
  } catch (r) {}
}
let I = false;
if (typeof window !== "undefined") {
  Object.defineProperty(window, "_isLoginDialogOpen", {
    get: () => I,
    set: (e) => {
      I = e;
    },
    configurable: true,
  });
}
let T = [];
function A(e, t = "请先登录", n = null) {
  return new Promise(async (t, r) => {
    const i = await _(false);
    if (i) {
      t(true);
    } else if (I) {
      T.push({
        resolve: t,
        reject: r,
        callback: n,
      });
    } else {
      I = true;
      if (e) {
        if (n) {
          e._loginSuccessCallback = n;
        }
        let i = false;
        if (e && e.showLogin && typeof e.showLogin === "function") {
          e.showLogin();
          i = true;
        } else if (
          e &&
          e.$parent &&
          e.$parent.showLogin &&
          typeof e.$parent.showLogin === "function"
        ) {
          e.$parent.showLogin();
          i = true;
        } else if (
          e &&
          e.$root &&
          e.$root.showLogin &&
          typeof e.$root.showLogin === "function"
        ) {
          e.$root.showLogin();
          i = true;
        }
        if (!i) {
          const t = e && e.$el ? e.$el.ownerDocument.defaultView : window;
          if (t && t.Vue && t.Vue.prototype.$showLogin) {
            t.Vue.prototype.$showLogin();
            i = true;
          }
        }
        if (!i) {
          if (e && e.$emit) {
            e.$emit("show-login");
            if (e.$root) {
              e.$root.$emit("show-login");
            }
          }
        }
        if (!i) {
          try {
            const e = m;
            if (e && typeof window !== "undefined" && window.Vue) {
              const s = window.Vue.extend({
                template:
                  '\n                <div id="login-wrapper-temp" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 10000;">\n                  <LoginComponent \n                    ref="loginComponent"\n                    @login-success="onLoginSuccess"\n                    @close="onClose"\n                    @update:visible="onVisibleChange"\n                  />\n                </div>\n              ',
                components: {
                  LoginComponent: e,
                },
                methods: {
                  onLoginSuccess(e) {
                    t(true);
                    if (n) {
                      n();
                    }
                    T.forEach((e) => {
                      e.resolve(true);
                      if (e.onLoginSuccess) {
                        e.onLoginSuccess();
                      }
                    });
                    T = [];
                    I = false;
                    y = false;
                    this.cleanup();
                  },
                  onClose() {
                    this.handleClose();
                  },
                  onVisibleChange(e) {
                    if (!e) {
                      this.handleClose();
                    }
                  },
                  handleClose() {
                    if (I) {
                      T.forEach((e) => {
                        e.reject(new Error("用户关闭登录弹窗"));
                      });
                      T = [];
                      I = false;
                      y = false;
                      r(new Error("用户关闭登录弹窗"));
                      this.cleanup();
                    }
                  },
                  cleanup() {
                    this.$destroy();
                    if (this.$el && this.$el.parentNode) {
                      this.$el.parentNode.removeChild(this.$el);
                    }
                    I = false;
                    y = false;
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
              const a = new s();
              a.$mount();
              if (document.body) {
                document.body.appendChild(a.$el);
                i = true;
              }
            }
          } catch (s) {}
        }
        if (!i) {
          I = false;
          if (typeof window !== "undefined" && window.alert) {
            alert("请先登录后再使用此功能");
          }
          r(new Error("未找到登录方法"));
          return;
        }
        const a = () => {
          t(true);
          if (n) {
            n();
          }
          T.forEach((e) => {
            e.resolve(true);
            if (e.onLoginSuccess) {
              e.onLoginSuccess();
            }
          });
          T = [];
          I = false;
          e.$off("login-success", a);
        };
        e.$on("login-success", a);
        setTimeout(() => {
          if (I) {
            I = false;
            T.forEach((e) => {
              e.reject(new Error("登录弹窗超时"));
            });
            T = [];
            e.$off("login-success", a);
            r(new Error("登录弹窗超时"));
          }
        }, 300000);
      } else {
        I = false;
        r(new Error("未提供Vue实例"));
      }
    }
  });
}
function P(e, t = "此功能") {
  return new Promise(async (n, r) => {
    const i = await _(false);
    if (!i) {
      A(e, "请先登录后使用VIP功能").catch(r);
      return;
    }
    const s = await x();
    if (s) {
      n(true);
    } else if (e && e.$confirm) {
      e.$confirm(`${t}需要VIP权限，是否开通VIP？`, "提示", {
        confirmButtonText: "开通VIP",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const e = window.CjConfig?.agentUrl || "";
          if (e) {
            window.open(e + "/vip/cj");
          }
          r(new Error("需要VIP权限"));
        })
        .catch(() => {
          r(new Error("用户取消VIP开通"));
        });
    } else {
      r(new Error("需要VIP权限"));
    }
  });
}
function D(e) {
  let t = false;
  const n = async () => {
    const n = await _(false);
    if (n !== t) {
      t = n;
      const r = await b();
      e(n, r);
    }
  };
  const r = setInterval(n, 1000);
  const i = chrome.storage.onChanged.addListener((e, t) => {
    if (t === "sync" && (e["cj-user-token"] || e["cj-user-info"])) {
      n();
    }
  });
  return () => {
    clearInterval(r);
    if (chrome && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.removeListener(i);
    }
  };
}
function M() {
  C();
}
async function O(e) {
  const t = await _(false);
  return !!t || (e && A(e), false);
}
async function L(e, t = "此功能", n = null) {
  new Error().stack;
  if (I) {
    const e = document.getElementById("login-wrapper-temp");
    if (!e) {
      I = false;
      T = [];
    }
  }
  const r = await _(false);
  if (r) {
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
    A(e, `${t}需要登录`)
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
async function R(e, t = "此功能", n = null) {
  const r = await _(false);
  if (!r) {
    if (I) {
      if (n && typeof n === "function") {
        T.push({
          resolve: () => {
            x().then((r) => {
              if (r) {
                try {
                  n();
                } catch (i) {}
              } else if (e && e.$message) {
                e.$message.warning(`${t}需要VIP权限`);
              }
            });
          },
          reject: () => {},
          onLoginSuccess: null,
        });
      }
      return false;
    } else {
      A(e, `${t}需要VIP权限，请先登录`)
        .then(async () => {
          const r = await x();
          if (r) {
            if (n && typeof n === "function") {
              try {
                n();
              } catch (i) {}
            }
          } else if (e && e.$message) {
            e.$message.warning(`${t}需要VIP权限`);
          }
        })
        .catch(() => {});
      return false;
    }
  }
  const i = await x();
  if (i) {
    if (n && typeof n === "function") {
      try {
        n();
      } catch (s) {}
    }
    return true;
  }
  P(e, t)
    .then(() => {
      if (n && typeof n === "function") {
        try {
          n();
        } catch (s) {}
      }
    })
    .catch(() => {});
  return false;
}
function N(e, t = "此功能") {
  return async function (...n) {
    const r = await _(false);
    if (!r) {
      await A(this, `${t}需要登录`);
    }
    return e.apply(this, n);
  };
}
function q(e, t = "此功能") {
  return async function (...n) {
    const r = await _(false);
    if (!r) {
      await A(this, `${t}需要VIP权限，请先登录`);
    }
    const i = await x();
    if (!i) {
      await P(this, t);
    }
    return e.apply(this, n);
  };
}
async function j(e, t, n = "此功能") {
  const r = await _(false);
  if (!r) {
    await A(e, `${n}需要登录`);
  }
  return t();
}
async function F(e, t, n = "此功能") {
  const r = await _(false);
  if (!r) {
    await A(e, `${n}需要VIP权限，请先登录`);
  }
  const i = await x();
  if (!i) {
    await P(e, n);
  }
  return t();
}
function U() {
  y = false;
}
function B() {
  I = false;
  y = false;
  if (T.length > 0) {
    T.forEach((e) => {
      e.reject(new Error("登录弹窗状态被重置"));
    });
    T = [];
  }
  const e = document.getElementById("login-wrapper-temp");
  if (e) {
    e.remove();
  }
  const t = document.querySelectorAll('[id*="login"], [class*="login"]');
  t.forEach((e) => {
    if (e.style.position === "fixed" && e.style.zIndex === "10000") {
      e.remove();
    }
  });
}
async function $() {
  const e = await _(false);
  const t = await v();
  return {
    isOpen: I,
    pendingCount: T.length,
    isLoggedIn: e,
    hasToken: !!t,
  };
}
function V(e = "登录已失效，请重新登录") {
  if (!I) {
    I = true;
    if (typeof window !== "undefined" && window.Vue) {
      const e = window.Vue.extend({
        template:
          '\n          <div id="api-login-wrapper" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 10000;">\n            <LoginComponent \n              ref="loginComponent"\n              @login-success="onLoginSuccess"\n              @close="onClose"\n              @update:visible="onVisibleChange"\n            />\n          </div>\n        ',
        components: {
          LoginComponent: m,
        },
        methods: {
          onLoginSuccess(e) {
            I = false;
            y = false;
            this.cleanup();
          },
          onClose() {
            I = false;
            y = false;
            this.cleanup();
          },
          onVisibleChange(e) {
            if (!e) {
              I = false;
              y = false;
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
      const t = new e();
      t.$mount();
      if (document.body) {
        document.body.appendChild(t.$el);
      }
    } else {
      alert(e);
    }
  }
}
if (typeof window !== "undefined" && window.Vue) {
  const e = window.Vue.version && window.Vue.version.startsWith("3");
  if (e) {
    window.__VUE_COMPONENTS__ ||= {};
    window.__VUE_COMPONENTS__[m.name] = m;
  } else if (typeof window.Vue.component === "function") {
    window.Vue.component(m.name, m);
  }
  window._getUserToken = v;
  window._clearUserInfo = C;
  window._resetLoginDialogState = B;
  window._getLoginDialogState = $;
  window._resetLoginCheckFlag = U;
  window._loginComponentLoaded = true;
  window.debugLogin = async () => {
    const e = await $();
    return e;
  };
  window.forceResetLogin = async () => {
    B();
    U();
    return await $();
  };
}

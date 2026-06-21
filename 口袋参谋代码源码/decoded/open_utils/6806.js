require.d(exports, {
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
require("./4114.js");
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
                            src: t.cdnHost + "/assets/kdcm/kdcm-wx-icon.png",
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
                            src: t.cdnHost + "/assets/kdcm/kdcm-pc-icon.png",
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
                                        t.cdnHost + "/assets/kdcm/kdcm-wx.png",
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
                                    [t._v("新用户请扫码，关注公众号完成注册")],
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
                                                    !e.type.indexOf("key") &&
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
                                                  t.$set(t.form, "username", e);
                                                },
                                                expression: "form.username",
                                              },
                                            },
                                            [
                                              e("i", {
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
                                                placeholder: "请输入你的密码",
                                                size: "large",
                                              },
                                              nativeOn: {
                                                keyup: function (e) {
                                                  if (
                                                    !e.type.indexOf("key") &&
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
                                                  t.$set(t.form, "password", e);
                                                },
                                                expression: "form.password",
                                              },
                                            },
                                            [
                                              e("i", {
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
                                              return t.switchType("register");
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
                                            staticClass: "van-col login-tab",
                                            class:
                                              t.type == "login" ? "chec" : "",
                                            staticStyle: {
                                              cursor: "pointer",
                                            },
                                            on: {
                                              click: function (e) {
                                                return t.switchType("login");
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
                                                return t.switchType("register");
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
                                                  placeholder: "请输入手机号",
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
                                                  expression: "form.username",
                                                },
                                              },
                                              [
                                                e("i", {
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
                                                  placeholder: "请输入密码",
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
                                                  expression: "form.password",
                                                },
                                              },
                                              [
                                                e("i", {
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
                                                  placeholder: "请再次输入密码",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: t.form.confirmPwd,
                                                  callback: function (e) {
                                                    t.$set(
                                                      t.form,
                                                      "confirmPwd",
                                                      e,
                                                    );
                                                  },
                                                  expression: "form.confirmPwd",
                                                },
                                              },
                                              [
                                                e("i", {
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
                                                  placeholder: "请输入验证码",
                                                  size: "large",
                                                },
                                                model: {
                                                  value: t.form.code,
                                                  callback: function (e) {
                                                    t.$set(t.form, "code", e);
                                                  },
                                                  expression: "form.code",
                                                },
                                              },
                                              [
                                                e("i", {
                                                  staticClass: "el-icon-view",
                                                  attrs: {
                                                    slot: "prefix",
                                                  },
                                                  slot: "prefix",
                                                }),
                                              ],
                                            ),
                                            e("img", {
                                              staticClass: "register-code",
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
                                                error: t.handleCodeImageError,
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
                                                    t.$set(t.form, "yzm", e);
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
                                                    t.getCodes || "发送验证码",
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
                                                return t.switchType("login");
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
import * as a from "./2855.js";
import * as r from "./491.js";
import * as s from "./9264.js";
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
              a.Ay.pluginName || a.Ay.get("data.pluginName") || "电商工具",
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
          this.appConfig.isOpenWxggh = window._wxLoginStatusCache.isOpenWxggh;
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
          const e = await this.apiPostPromise("/plugin/api/longin/post", t);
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
          const e = await this.apiPostPromise("/plugin/api/longin/register", t);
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
      const t = window.AppConfig?.apiHost || window.CjConfig?.apiHost || "";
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
        const t = await this.apiGetPromise("/plugin/api/longin/getWxQrCode", {
          a: 1,
        });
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
                const t = this.appConfig.agentUrl || window.CjConfig?.agentUrl;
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
        const t = await this.apiGetPromise("/plugin/api/user/userInfo", {});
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
      return s.default.setMultipleChromeStorage(t, "sync").catch(() => {});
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
require("./9459.js");
import * as g from "./845.js";
var f = (0, g.A)(u, o, i, false, null, "70ed3bf4", null);
var m = f.exports;
m.install = function (t) {
  t.component(m.name, m);
};
var h = m;
let w = false;
async function b(t = true, e = null, n = "此功能") {
  try {
    const i = await s.default.getChromeStorage("cj-user-token", null, "sync");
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
            !e && window.getGlobalLoginVm && (e = window.getGlobalLoginVm()),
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
    const e = await s.default.getChromeStorage("cj-user-info", null, "sync");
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
    const t = await s.default.getChromeStorage("cj-user-token", null, "sync");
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

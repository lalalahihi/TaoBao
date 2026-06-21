require.d(exports, {
  A: function () {
    return m;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  return t(
    "kd-dialog",
    {
      attrs: {
        visible: e.visible,
        width: "900px",
        "show-footer": false,
        "destroy-on-close": false,
        "custom-class": "mcd-manager-dialog",
      },
      on: {
        "update:visible": function (t) {
          return e.$emit("update:visible", t);
        },
        open: e.onOpen,
      },
    },
    [
      t(
        "div",
        {
          staticClass: "dialog-header",
          attrs: {
            slot: "title",
          },
          slot: "title",
        },
        [
          t(
            "span",
            {
              staticClass: "dialog-title",
            },
            [e._v("搬家配置管理")],
          ),
        ],
      ),
      t(
        "div",
        {
          staticClass: "mcd-manager-body-scroll",
        },
        [
          t(
            "div",
            {
              staticClass: "mcd-toolbar",
            },
            [
              t(
                "div",
                {
                  staticClass: "mcd-toolbar__filters",
                },
                [
                  t(
                    "el-select",
                    {
                      staticClass: "mcd-toolbar__select",
                      attrs: {
                        placeholder: "全部平台",
                        clearable: "",
                        size: "small",
                        "popper-append-to-body": false,
                      },
                      on: {
                        change: e.loadList,
                      },
                      model: {
                        value: e.filterPlatform,
                        callback: function (t) {
                          e.filterPlatform = t;
                        },
                        expression: "filterPlatform",
                      },
                    },
                    e._l(e.platformOptions, function (e) {
                      return t("el-option", {
                        key: e.value,
                        attrs: {
                          label: e.label,
                          value: e.value,
                        },
                      });
                    }),
                    1,
                  ),
                  t(
                    "el-input",
                    {
                      staticClass: "mcd-toolbar__search",
                      attrs: {
                        placeholder: "搜索标题",
                        clearable: "",
                        size: "small",
                      },
                      on: {
                        clear: e.loadList,
                      },
                      nativeOn: {
                        keyup: function (t) {
                          if (
                            !t.type.indexOf("key") &&
                            e._k(t.keyCode, "enter", 13, t.key, "Enter")
                          ) {
                            return null;
                          } else {
                            return e.loadList.apply(null, arguments);
                          }
                        },
                      },
                      model: {
                        value: e.filterTitle,
                        callback: function (t) {
                          e.filterTitle = t;
                        },
                        expression: "filterTitle",
                      },
                    },
                    [
                      t("i", {
                        staticClass: "el-input__icon el-icon-search",
                        attrs: {
                          slot: "prefix",
                        },
                        slot: "prefix",
                      }),
                    ],
                  ),
                  t(
                    "el-button",
                    {
                      attrs: {
                        size: "small",
                        type: "primary",
                        plain: "",
                      },
                      on: {
                        click: e.loadList,
                      },
                    },
                    [e._v("查询")],
                  ),
                ],
                1,
              ),
              t(
                "el-button",
                {
                  attrs: {
                    size: "small",
                    type: "primary",
                    icon: "el-icon-plus",
                  },
                  on: {
                    click: e.openCreateDialog,
                  },
                },
                [e._v("新建配置")],
              ),
            ],
            1,
          ),
          t(
            "div",
            {
              staticClass: "mcd-intro",
            },
            [
              t("i", {
                staticClass: "el-icon-info",
              }),
              t("span", [
                e._v(
                  "支持同平台多套配置，并可按当前浏览器一键切换使用配置。同时数据保留在服务端，支持跨设备使用。",
                ),
              ]),
            ],
          ),
          t(
            "el-table",
            {
              directives: [
                {
                  name: "loading",
                  rawName: "v-loading",
                  value: e.loading,
                  expression: "loading",
                },
              ],
              staticClass: "mcd-table",
              attrs: {
                data: e.list,
                size: "small",
                "empty-text": "暂无配置，点击右上角「新建配置」创建",
              },
            },
            [
              t("el-table-column", {
                attrs: {
                  label: "标题",
                  "min-width": "100",
                },
                scopedSlots: e._u([
                  {
                    key: "default",
                    fn: function ({ row: n }) {
                      return [
                        t(
                          "span",
                          {
                            staticClass: "mcd-title-cell",
                          },
                          [
                            t(
                              "el-tooltip",
                              {
                                attrs: {
                                  content: n.config_title || "",
                                  placement: "top",
                                  disabled:
                                    !n.config_title ||
                                    !(n.config_title.length > 14),
                                },
                              },
                              [
                                t(
                                  "span",
                                  {
                                    staticClass:
                                      "mcd-title mcd-title--ellipsis",
                                  },
                                  [e._v(e._s(n.config_title))],
                                ),
                              ],
                            ),
                            e.isDefaultConfig(n)
                              ? t(
                                  "el-tag",
                                  {
                                    staticClass: "mcd-default-tag",
                                    attrs: {
                                      type: "success",
                                      size: "mini",
                                    },
                                  },
                                  [e._v("默认")],
                                )
                              : e._e(),
                          ],
                          1,
                        ),
                      ];
                    },
                  },
                ]),
              }),
              t("el-table-column", {
                attrs: {
                  label: "平台",
                  width: "72",
                  "show-overflow-tooltip": "",
                },
                scopedSlots: e._u([
                  {
                    key: "default",
                    fn: function ({ row: n }) {
                      return [
                        t("span", [e._v(e._s(e.getPlatformDisplayName(n)))]),
                      ];
                    },
                  },
                ]),
              }),
              t("el-table-column", {
                attrs: {
                  label: "状态",
                  width: "118",
                },
                scopedSlots: e._u([
                  {
                    key: "default",
                    fn: function ({ row: n }) {
                      return [
                        n.config_json
                          ? t(
                              "span",
                              {
                                staticClass:
                                  "mcd-status mcd-status--done mcd-status--stack",
                              },
                              [
                                t(
                                  "span",
                                  {
                                    staticClass: "mcd-status__row",
                                  },
                                  [
                                    t("i", {
                                      staticClass: "el-icon-success",
                                    }),
                                    t(
                                      "span",
                                      {
                                        staticClass: "mcd-status__main",
                                      },
                                      [e._v("已配置")],
                                    ),
                                  ],
                                ),
                                t(
                                  "el-tooltip",
                                  {
                                    attrs: {
                                      content: e.formatTime(n.last_update_time),
                                      placement: "top",
                                    },
                                  },
                                  [
                                    t(
                                      "span",
                                      {
                                        staticClass: "mcd-status__sub",
                                      },
                                      [
                                        e._v(
                                          e._s(
                                            e.formatTime(n.last_update_time),
                                          ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ],
                              1,
                            )
                          : t(
                              "span",
                              {
                                staticClass: "mcd-status mcd-status--empty",
                              },
                              [
                                t("i", {
                                  staticClass: "el-icon-warning-outline",
                                }),
                                e._v(" 未配置 "),
                              ],
                            ),
                      ];
                    },
                  },
                ]),
              }),
              t(
                "el-table-column",
                {
                  attrs: {
                    width: "78",
                  },
                  scopedSlots: e._u([
                    {
                      key: "default",
                      fn: function ({ row: n }) {
                        return [
                          e.isActiveConfig(n)
                            ? t(
                                "span",
                                {
                                  staticClass: "mcd-status mcd-status--active",
                                  attrs: {
                                    title: "当前浏览器正在使用此配置",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-check",
                                  }),
                                  e._v(" 在用 "),
                                ],
                              )
                            : t(
                                "span",
                                {
                                  staticClass:
                                    "mcd-status mcd-status--inactive",
                                  attrs: {
                                    title: "未设为当前浏览器使用",
                                  },
                                },
                                [
                                  t("i", {
                                    staticClass: "el-icon-minus",
                                  }),
                                  e._v(" 未用 "),
                                ],
                              ),
                        ];
                      },
                    },
                  ]),
                },
                [
                  t(
                    "template",
                    {
                      slot: "header",
                    },
                    [
                      t(
                        "span",
                        {
                          staticClass: "mcd-usage-header",
                        },
                        [
                          e._v(" 使用状态 "),
                          t(
                            "el-tooltip",
                            {
                              attrs: {
                                content:
                                  "仅当前浏览器生效；更换浏览器或清理扩展数据后需重新设置",
                                placement: "top",
                                effect: "dark",
                              },
                            },
                            [
                              t("i", {
                                staticClass: "el-icon-question mcd-usage-help",
                              }),
                            ],
                          ),
                        ],
                        1,
                      ),
                    ],
                  ),
                ],
                2,
              ),
              t("el-table-column", {
                attrs: {
                  label: "操作",
                  width: "168",
                  align: "right",
                  "class-name": "mcd-op-col",
                },
                scopedSlots: e._u([
                  {
                    key: "default",
                    fn: function ({ row: n }) {
                      return [
                        t(
                          "div",
                          {
                            staticClass: "mcd-action-cell",
                          },
                          [
                            t(
                              "el-button",
                              {
                                staticClass: "mcd-op-btn mcd-op-btn--primary",
                                attrs: {
                                  type: "text",
                                  size: "mini",
                                },
                                on: {
                                  click: function (t) {
                                    return e.handleEdit(n);
                                  },
                                },
                              },
                              [e._v("编辑")],
                            ),
                            e.isDefaultConfig(n)
                              ? e._e()
                              : t(
                                  "el-button",
                                  {
                                    staticClass: "mcd-op-btn",
                                    attrs: {
                                      type: "text",
                                      size: "mini",
                                    },
                                    on: {
                                      click: function (t) {
                                        return e.handleSetDefault(n);
                                      },
                                    },
                                  },
                                  [e._v("默认")],
                                ),
                            t(
                              "el-button",
                              {
                                staticClass: "mcd-op-btn mcd-op-btn--success",
                                attrs: {
                                  type: "text",
                                  size: "mini",
                                  disabled: e.isActiveConfig(n),
                                },
                                on: {
                                  click: function (t) {
                                    return e.handleSetActive(n);
                                  },
                                },
                              },
                              [
                                e._v(
                                  e._s(e.isActiveConfig(n) ? "使用中" : "使用"),
                                ),
                              ],
                            ),
                            t(
                              "el-popconfirm",
                              {
                                attrs: {
                                  title: `确认删除「${n.config_title}」吗？`,
                                  "confirm-button-text": "确认删除",
                                  "cancel-button-text": "取消",
                                },
                                on: {
                                  confirm: function (t) {
                                    return e.handleDelete(n);
                                  },
                                },
                              },
                              [
                                t(
                                  "el-button",
                                  {
                                    staticClass:
                                      "mcd-op-btn mcd-op-btn--danger",
                                    attrs: {
                                      slot: "reference",
                                      type: "text",
                                      size: "mini",
                                      disabled: e.isDefaultConfig(n),
                                      title: e.isDefaultConfig(n)
                                        ? "默认配置不可删除"
                                        : "",
                                    },
                                    slot: "reference",
                                  },
                                  [e._v("删除")],
                                ),
                              ],
                              1,
                            ),
                          ],
                          1,
                        ),
                      ];
                    },
                  },
                ]),
              }),
            ],
            1,
          ),
          t(
            "div",
            {
              staticClass: "mcd-pagination",
            },
            [
              e.total > e.pageSize
                ? t("el-pagination", {
                    attrs: {
                      "current-page": e.currentPage,
                      "page-size": e.pageSize,
                      total: e.total,
                      layout: "total, prev, pager, next",
                      small: "",
                    },
                    on: {
                      "current-change": e.onPageChange,
                    },
                  })
                : e._e(),
            ],
            1,
          ),
        ],
        1,
      ),
      t(
        "kd-dialog",
        {
          attrs: {
            visible: e.createDialogVisible,
            width: "420px",
            "show-footer": true,
            "close-on-click-modal": false,
            "append-to-body": true,
            "custom-class": "mcd-create-dialog",
          },
          on: {
            "update:visible": function (t) {
              e.createDialogVisible = t;
            },
          },
        },
        [
          t(
            "div",
            {
              staticClass: "dialog-header",
              attrs: {
                slot: "title",
              },
              slot: "title",
            },
            [
              t(
                "span",
                {
                  staticClass: "dialog-title",
                },
                [e._v("新建搬家配置")],
              ),
            ],
          ),
          t(
            "el-form",
            {
              ref: "createForm",
              attrs: {
                model: e.createForm,
                rules: e.createRules,
                "label-width": "80px",
                size: "small",
              },
            },
            [
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "目标平台",
                    prop: "platform",
                  },
                },
                [
                  t(
                    "el-select",
                    {
                      staticStyle: {
                        width: "100%",
                      },
                      attrs: {
                        placeholder: "请选择平台",
                        "popper-append-to-body": false,
                      },
                      model: {
                        value: e.createForm.platform,
                        callback: function (t) {
                          e.$set(e.createForm, "platform", t);
                        },
                        expression: "createForm.platform",
                      },
                    },
                    e._l(e.platformOptions, function (e) {
                      return t("el-option", {
                        key: e.value,
                        attrs: {
                          label: e.label,
                          value: e.value,
                        },
                      });
                    }),
                    1,
                  ),
                ],
                1,
              ),
              t(
                "el-form-item",
                {
                  attrs: {
                    label: "配置标题",
                    prop: "title",
                  },
                },
                [
                  t("el-input", {
                    attrs: {
                      placeholder: "中文/英文/数字，64字符以内",
                      maxlength: 64,
                      "show-word-limit": "",
                      clearable: "",
                    },
                    model: {
                      value: e.createForm.title,
                      callback: function (t) {
                        e.$set(e.createForm, "title", t);
                      },
                      expression: "createForm.title",
                    },
                  }),
                  t(
                    "div",
                    {
                      staticClass: "mcd-form-tip",
                    },
                    [e._v("不允许含空格或符号")],
                  ),
                ],
                1,
              ),
            ],
            1,
          ),
          t(
            "div",
            {
              staticClass: "mcd-create-footer",
              attrs: {
                slot: "footer",
              },
              slot: "footer",
            },
            [
              t(
                "el-button",
                {
                  attrs: {
                    size: "small",
                  },
                  on: {
                    click: function (t) {
                      e.createDialogVisible = false;
                    },
                  },
                },
                [e._v("取消")],
              ),
              t(
                "el-button",
                {
                  attrs: {
                    size: "small",
                    type: "primary",
                    loading: e.createLoading,
                  },
                  on: {
                    click: e.submitCreate,
                  },
                },
                [e._v("确认创建")],
              ),
            ],
            1,
          ),
        ],
        1,
      ),
    ],
    1,
  );
}
var i = [];
var s = require("./1866.js");
var a = require("./491.js");
var o = require("./5250.js");
var l = require("./2597.js");
const c = [
  {
    value: "taobao",
    label: "淘宝",
  },
  {
    value: "tmall",
    label: "天猫",
  },
  {
    value: "pinduoduo",
    label: "拼多多",
  },
  {
    value: "douyin",
    label: "抖店",
  },
  {
    value: "xiaohongshu",
    label: "小红书",
  },
  {
    value: "1688",
    label: "1688",
  },
  {
    value: "kuaishou",
    label: "快手",
  },
  {
    value: "weidian",
    label: "微信小店",
  },
  {
    value: "jd",
    label: "京东",
  },
  {
    value: "xianyu",
    label: "闲鱼",
  },
];
const u = /^[\u4e00-\u9fa5a-zA-Z0-9]{1,64}$/;
var d = {
  name: "MoveConfigManagerDialog",
  components: {
    KdDialog: s.A,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    defaultPlatform: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      list: [],
      total: 0,
      currentPage: 1,
      pageSize: 10,
      filterPlatform: "",
      filterTitle: "",
      platformOptions: c,
      activeConfigMap: {},
      createDialogVisible: false,
      createLoading: false,
      createForm: {
        platform: "",
        title: "",
      },
      createRules: {
        platform: [
          {
            required: true,
            message: "请选择平台",
            trigger: "change",
          },
        ],
        title: [
          {
            required: true,
            message: "请输入标题",
            trigger: "blur",
          },
          {
            validator: (e, t, n) => {
              if (u.test(t)) {
                n();
              } else {
                n(
                  new Error("仅允许中文、英文、数字，不允许空格或符号，1~64位"),
                );
              }
            },
            trigger: "blur",
          },
        ],
      },
    };
  },
  methods: {
    onOpen() {
      this.currentPage = 1;
      if (this.defaultPlatform) {
        this.filterPlatform = this.defaultPlatform;
      }
      this.loadList();
    },
    async loadList() {
      this.loading = true;
      try {
        this.activeConfigMap = await l.A.getActiveConfigMap();
      } catch (e) {
        this.activeConfigMap = {};
      }
      (0, a.apiGet)(
        "/plugin/api/move/config/loadData",
        {
          platform: this.filterPlatform || undefined,
          title: this.filterTitle || undefined,
          page: this.currentPage,
          pageSize: this.pageSize,
        },
        (e) => {
          this.loading = false;
          if (e.code === 0 && e.data) {
            this.list = e.data.list || [];
            this.total = e.data.totalRow || 0;
            this.refreshActiveConfigMap();
          } else {
            this.$message.error(e.msg || "加载失败");
          }
        },
      );
    },
    onPageChange(e) {
      this.currentPage = e;
      this.loadList();
    },
    getPlatformLabel(e) {
      const t = c.find((t) => t.value === e);
      if (t) {
        return t.label;
      } else {
        return e;
      }
    },
    isDefaultConfig(e) {
      return Number(e && (e.is_default ?? e.isDefault)) === 1;
    },
    getPlatformDisplayName(e) {
      const t = this.getPlatformLabel(e && e.platform);
      return t;
    },
    formatTime(e) {
      if (!e) {
        return "";
      }
      const t = new Date(e);
      if (isNaN(t)) {
        return e;
      }
      const n = (e) => String(e).padStart(2, "0");
      return `${t.getMonth() + 1}/${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`;
    },
    openCreateDialog() {
      this.createForm = {
        platform: this.defaultPlatform || "",
        title: "",
      };
      this.$nextTick(() => {
        if (this.$refs.createForm) {
          this.$refs.createForm.clearValidate();
        }
      });
      this.createDialogVisible = true;
    },
    submitCreate() {
      this.$refs.createForm.validate((e) => {
        if (e) {
          this.createLoading = true;
          (0, a.apiPostJson)(
            "/plugin/api/move/config/createConfig",
            {
              platform: this.createForm.platform,
              title: this.createForm.title,
            },
            (e) => {
              this.createLoading = false;
              if (e.code === 0) {
                this.$message.success("创建成功");
                this.createDialogVisible = false;
                this.currentPage = 1;
                this.loadList();
              } else {
                this.$message.error(e.msg || "创建失败");
              }
            },
          );
        }
      });
    },
    handleEdit(e) {
      this.$emit("open-editor", {
        configId: e.id,
        platform: e.platform,
        title: e.config_title,
      });
    },
    refreshActiveConfigMap() {
      l.A.getActiveConfigMap()
        .then((e) => {
          this.activeConfigMap = e || {};
        })
        .catch(() => {
          this.activeConfigMap = {};
        });
    },
    isActiveConfig(e) {
      const t = parseInt(e && e.id, 10);
      if (!(t > 0)) {
        return false;
      }
      const n = parseInt(this.activeConfigMap[e.platform], 10);
      return n > 0 && n === t;
    },
    async syncCurrentSessionProductData(e, t, n) {
      try {
        const r = `goods_manager_execute_productData_${e}`;
        const i = await o.default.getCachedData(r, null);
        if (!i || !i.cjProductId || !i.cjPt) {
          return;
        }
        const s = await o.default.getProductByPlatformId(i.cjPt, i.cjProductId);
        if (!s) {
          return;
        }
        s.moveConfig = {
          configId: t,
          platform: e,
          schemaVersion: 2,
          configJson: n || {},
        };
        await o.default.saveProductByPlatformId(i.cjPt, i.cjProductId, s);
        await o.default.cacheData(
          r,
          {
            ...i,
            configId: t,
          },
          1440,
        );
      } catch (r) {}
    },
    async handleSetActive(e) {
      const t = parseInt(e && e.id, 10);
      if (!(t > 0)) {
        return;
      }
      if (this.isActiveConfig(e)) {
        return;
      }
      const n = e.config_title || `配置#${t}`;
      try {
        await this.$confirm(
          `是否将“${n}”设为当前浏览器使用配置？`,
          "切换使用配置",
          {
            type: "warning",
            confirmButtonText: "确认切换",
            cancelButtonText: "取消",
            closeOnClickModal: false,
            zIndex: 4000000,
          },
        );
      } catch (i) {
        return;
      }
      const r = await l.A.getConfigDetail(t);
      if (r) {
        await l.A.setActiveConfigId(e.platform, t);
        await this.syncCurrentSessionProductData(
          e.platform,
          t,
          r.configJson || {},
        );
        this.refreshActiveConfigMap();
        this.$message.success(`已切换当前浏览器使用配置：${n}`);
      } else {
        this.$message.error("读取配置详情失败，请稍后重试");
      }
    },
    handleSetDefault(e) {
      (0, a.apiPostJson)(
        "/plugin/api/move/config/setDefault",
        {
          configId: e.id,
        },
        (e) => {
          if (e.code === 0) {
            this.$message.success("已设为默认");
            this.loadList();
          } else {
            this.$message.error(e.msg || "操作失败");
          }
        },
      );
    },
    async handleDelete(e) {
      const t = parseInt(e && e.id, 10);
      if (!(t > 0)) {
        return;
      }
      const n = e.platform;
      const r = this.isActiveConfig(e);
      try {
        const e = await new Promise((e) => {
          (0, a.apiPostJson)(
            "/plugin/api/move/config/deleteConfig",
            {
              configId: t,
            },
            (t) => e(t || {}),
          );
        });
        if (e.code !== 0) {
          this.$message.error(e.msg || "删除失败");
          return;
        }
        if (r) {
          const e = await l.A.fallbackActiveToDefaultAfterDelete(n, {
            listHint: this.list,
          });
          this.refreshActiveConfigMap();
          if (e.ok) {
            await this.syncCurrentSessionProductData(
              n,
              e.defaultId,
              e.configJson || {},
            );
            this.$message.success("已删除，已自动切换至默认配置");
          } else {
            this.$message.warning(
              "已删除，但未能自动切换默认配置，请手动点击使用",
            );
          }
        } else {
          this.$message.success("删除成功");
        }
        this.loadList();
      } catch (i) {
        this.$message.error("删除失败，请稍后重试");
      }
    },
  },
};
var p = d;
var h = require("./845.js");
var f = (0, h.A)(p, r, i, false, null, "784f1b51", null);
var m = f.exports;

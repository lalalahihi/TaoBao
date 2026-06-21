require.d(exports, {
  A: function () {
    return f;
  },
});
function r() {
  var e = this;
  var t = e._self._c;
  if (e.enableMoveConfigV2) {
    return t(
      "div",
      {
        staticClass: "select-move-config",
        style: e.weidianContainerStyle,
      },
      [
        t(
          "div",
          {
            staticClass: "smc-header",
            style: e.weidianHeaderStyle,
          },
          [
            t(
              "div",
              {
                staticClass: "smc-title-wrap",
                style: e.weidianTitleWrapStyle,
              },
              [
                t(
                  "div",
                  {
                    staticClass: "smc-title",
                    style: e.weidianTitleStyle,
                  },
                  [e._v("搬家配置")],
                ),
                t(
                  "div",
                  {
                    staticClass: "smc-subtitle",
                    style: e.weidianSubtitleStyle,
                  },
                  [
                    e._v(" 当前使用： "),
                    t(
                      "span",
                      {
                        staticClass: "smc-active-name",
                        style: e.weidianActiveNameStyle,
                      },
                      [e._v(e._s(e.activeConfigName || "未选择"))],
                    ),
                  ],
                ),
              ],
            ),
            t(
              "div",
              {
                staticClass: "smc-actions",
                style: e.weidianActionsStyle,
              },
              [
                t(
                  "el-button",
                  {
                    style: e.weidianDefaultButtonStyle,
                    attrs: {
                      size: "mini",
                      type: "default",
                      plain: "",
                      loading: e.loading,
                    },
                    on: {
                      click: e.refreshData,
                    },
                  },
                  [e._v(" 刷新 ")],
                ),
                t(
                  "el-button",
                  {
                    style: e.weidianPrimaryButtonStyle,
                    attrs: {
                      size: "mini",
                      type: "primary",
                      plain: "",
                    },
                    on: {
                      click: e.openManagerDialog,
                    },
                  },
                  [e._v("去新建配置")],
                ),
              ],
              1,
            ),
          ],
        ),
        e.errorMessage
          ? t(
              "div",
              {
                staticClass: "smc-error",
              },
              [e._v(e._s(e.errorMessage))],
            )
          : e._e(),
        t(
          "div",
          {
            directives: [
              {
                name: "loading",
                rawName: "v-loading",
                value: e.loading,
                expression: "loading",
              },
            ],
            staticClass: "smc-card-list",
            style: e.weidianCardListStyle,
          },
          [
            e._l(e.configList, function (n) {
              return t(
                "div",
                {
                  key: n.id,
                  staticClass: "smc-card",
                  class: {
                    "is-active": Number(e.activeConfigId) === Number(n.id),
                  },
                  style: e.weidianCardStyle,
                  on: {
                    click: function (t) {
                      return e.handleSelect(n);
                    },
                  },
                },
                [
                  t(
                    "div",
                    {
                      staticClass: "smc-card-title",
                      style: e.weidianCardTitleStyle,
                    },
                    [
                      t(
                        "div",
                        {
                          staticClass: "smc-card-title-main",
                        },
                        [
                          t(
                            "span",
                            {
                              staticClass: "smc-card-title-text",
                            },
                            [e._v(e._s(n.config_title || `配置#${n.id}`))],
                          ),
                          Number(n.is_default || n.isDefault) === 1
                            ? t(
                                "el-tag",
                                {
                                  style: e.weidianTagStyle,
                                  attrs: {
                                    size: "mini",
                                    type: "success",
                                  },
                                },
                                [e._v("默认")],
                              )
                            : e._e(),
                        ],
                        1,
                      ),
                      t(
                        "el-button",
                        {
                          staticClass: "smc-card-edit",
                          style: e.weidianEditButtonStyle,
                          attrs: {
                            size: "mini",
                            type: "text",
                          },
                          on: {
                            click: function (t) {
                              t.stopPropagation();
                              return e.openConfigEditor(n);
                            },
                          },
                        },
                        [e._v("编辑")],
                      ),
                    ],
                    1,
                  ),
                  t(
                    "div",
                    {
                      staticClass: "smc-card-meta",
                      style: e.weidianMetaStyle,
                    },
                    [
                      e._v(
                        "创建时间：" +
                          e._s(e.formatTime(n.create_time || n.createTime)),
                      ),
                    ],
                  ),
                ],
              );
            }),
            e.loading || e.configList.length
              ? e._e()
              : t(
                  "div",
                  {
                    staticClass: "smc-empty",
                    style: e.weidianEmptyStyle,
                  },
                  [e._v(" 当前平台暂无配置，请点击「去新建配置」 ")],
                ),
          ],
          2,
        ),
        t("MoveConfigManagerDialog", {
          attrs: {
            visible: e.managerVisible,
            "default-platform": e.platform,
          },
          on: {
            "update:visible": [
              function (t) {
                e.managerVisible = t;
              },
              e.onManagerVisibleChange,
            ],
            "open-editor": e.handleOpenEditor,
          },
        }),
        e.editingConfig
          ? t("MoveConfigEditorDialog", {
              attrs: {
                visible: e.editorVisible,
                "config-id": e.editingConfig.configId,
                platform: e.editingConfig.platform,
                title: e.editingConfig.title,
              },
              on: {
                "update:visible": [
                  function (t) {
                    e.editorVisible = t;
                  },
                  e.onEditorVisibleChange,
                ],
                saved: e.onEditorSaved,
              },
            })
          : e._e(),
      ],
      1,
    );
  } else {
    return e._e();
  }
}
var i = [];
var s = require("./5250.js");
var a = require("./8559.js");
var o = require("./9307.js");
var l = require("./2597.js");
var c = require("./2388.js");
var u = {
  name: "SelectMoveConfig",
  components: {
    MoveConfigManagerDialog: a.A,
    MoveConfigEditorDialog: o.A,
  },
  props: {
    platform: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      managerVisible: false,
      editorVisible: false,
      editingConfig: null,
      configList: [],
      activeConfigId: null,
      errorMessage: "",
    };
  },
  computed: {
    enableMoveConfigV2() {
      return !!c.$.enableMoveConfigV2;
    },
    isWeidianPlatform() {
      return String(this.platform || "").trim() === "weidian";
    },
    activeConfigName() {
      const e = parseInt(this.activeConfigId, 10);
      if (!(e > 0)) {
        return "";
      }
      const t = this.configList.find((t) => Number(t.id) === e);
      return (t && t.config_title) || `配置#${e}`;
    },
    weidianTitleStyle() {
      if (this.isWeidianPlatform) {
        return {
          fontSize: "14px",
          fontWeight: 600,
          color: "#303133",
          lineHeight: "20px",
        };
      } else {
        return null;
      }
    },
    weidianSubtitleStyle() {
      if (this.isWeidianPlatform) {
        return {
          fontSize: "12px",
          color: "#909399",
          lineHeight: "18px",
        };
      } else {
        return null;
      }
    },
    weidianActiveNameStyle() {
      if (this.isWeidianPlatform) {
        return {
          color: "#409eff",
        };
      } else {
        return null;
      }
    },
    weidianDefaultButtonStyle() {
      if (this.isWeidianPlatform) {
        return {
          fontSize: "12px",
          lineHeight: "1",
          padding: "7px 12px",
          height: "28px",
          borderRadius: "4px",
          border: "1px solid #dcdfe6",
          background: "#fff",
          color: "#606266",
          boxShadow: "none",
        };
      } else {
        return null;
      }
    },
    weidianPrimaryButtonStyle() {
      if (this.isWeidianPlatform) {
        return {
          fontSize: "12px",
          lineHeight: "1",
          padding: "7px 12px",
          height: "28px",
          borderRadius: "4px",
          border: "1px solid #409eff",
          background: "#409eff",
          color: "#fff",
          boxShadow: "none",
        };
      } else {
        return null;
      }
    },
    weidianTagStyle() {
      if (this.isWeidianPlatform) {
        return {
          height: "20px",
          lineHeight: "18px",
          padding: "0 6px",
          borderRadius: "3px",
          fontSize: "12px",
        };
      } else {
        return null;
      }
    },
    weidianMetaStyle() {
      if (this.isWeidianPlatform) {
        return {
          fontSize: "12px",
          color: "#909399",
          lineHeight: "18px",
        };
      } else {
        return null;
      }
    },
    weidianContainerStyle() {
      if (this.isWeidianPlatform) {
        return {
          marginTop: "12px",
          padding: "12px",
          background: "#f8f9fb",
          borderRadius: "6px",
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif',
          fontSize: "14px",
          color: "#303133",
          boxSizing: "border-box",
        };
      } else {
        return null;
      }
    },
    weidianHeaderStyle() {
      if (this.isWeidianPlatform) {
        return {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "10px",
        };
      } else {
        return null;
      }
    },
    weidianTitleWrapStyle() {
      if (this.isWeidianPlatform) {
        return {
          display: "flex",
          alignItems: "center",
          gap: "10px",
        };
      } else {
        return null;
      }
    },
    weidianActionsStyle() {
      if (this.isWeidianPlatform) {
        return {
          display: "flex",
          alignItems: "center",
          gap: "8px",
        };
      } else {
        return null;
      }
    },
    weidianCardListStyle() {
      if (this.isWeidianPlatform) {
        return {
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "8px",
        };
      } else {
        return null;
      }
    },
    weidianCardStyle() {
      if (this.isWeidianPlatform) {
        return {
          background: "#fff",
          border: "1px solid #e4e7ed",
          borderRadius: "6px",
          padding: "10px 12px",
          cursor: "pointer",
          transition: "all .15s",
        };
      } else {
        return null;
      }
    },
    weidianCardTitleStyle() {
      if (this.isWeidianPlatform) {
        return {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          fontSize: "13px",
          color: "#303133",
          marginBottom: "6px",
          lineHeight: "18px",
        };
      } else {
        return null;
      }
    },
    weidianEditButtonStyle() {
      if (this.isWeidianPlatform) {
        return {
          flexShrink: 0,
          padding: "0 6px",
          fontSize: "12px",
          height: "24px",
          lineHeight: "22px",
        };
      } else {
        return null;
      }
    },
    weidianEmptyStyle() {
      if (this.isWeidianPlatform) {
        return {
          gridColumn: "1 / -1",
          fontSize: "12px",
          color: "#909399",
          padding: "10px 0",
        };
      } else {
        return null;
      }
    },
  },
  watch: {
    platform: {
      immediate: true,
      handler() {
        if (this.enableMoveConfigV2) {
          this.refreshData();
        }
      },
    },
  },
  methods: {
    formatTime(e) {
      if (!e) {
        return "-";
      }
      const t = new Date(e);
      if (Number.isNaN(t.getTime())) {
        return String(e);
      }
      const n = t.getFullYear();
      const r = String(t.getMonth() + 1).padStart(2, "0");
      const i = String(t.getDate()).padStart(2, "0");
      const s = String(t.getHours()).padStart(2, "0");
      const a = String(t.getMinutes()).padStart(2, "0");
      return `${n}-${r}-${i} ${s}:${a}`;
    },
    sortConfigList(e) {
      return (Array.isArray(e) ? e : []).slice().sort((e, t) => {
        const n = new Date(e.create_time || e.createTime || 0).getTime() || 0;
        const r = new Date(t.create_time || t.createTime || 0).getTime() || 0;
        return r - n;
      });
    },
    async refreshData() {
      if (this.enableMoveConfigV2 && this.platform) {
        this.loading = true;
        this.errorMessage = "";
        try {
          const e = await l.A.loadConfigList(this.platform);
          this.configList = this.sortConfigList(e);
          let t = await l.A.getActiveConfigId(this.platform);
          if (!(t > 0)) {
            t = await l.A.getOrInitDefaultByPlatform(this.platform);
            if (t > 0) {
              await l.A.setActiveConfigId(this.platform, t);
            }
          }
          this.activeConfigId = t > 0 ? t : null;
          if (this.activeConfigId > 0) {
            const e = await l.A.getConfigDetail(this.activeConfigId);
            if (e) {
              this.$emit("config-change", {
                configId: this.activeConfigId,
                configJson: e.configJson || {},
                platform: this.platform,
              });
            }
          }
        } catch (e) {
          this.errorMessage = "配置加载失败，请稍后重试";
        } finally {
          this.loading = false;
        }
      }
    },
    async syncCurrentSessionProductData(e, t) {
      try {
        const n = `goods_manager_execute_productData_${this.platform}`;
        const r = await s.default.getCachedData(n, null);
        if (!r || !r.cjProductId || !r.cjPt) {
          return;
        }
        const i = await s.default.getProductByPlatformId(r.cjPt, r.cjProductId);
        if (!i) {
          return;
        }
        i.moveConfig = {
          configId: e,
          platform: this.platform,
          schemaVersion: 2,
          configJson: t || {},
        };
        await s.default.saveProductByPlatformId(r.cjPt, r.cjProductId, i);
        await s.default.cacheData(
          n,
          {
            ...r,
            configId: e,
          },
          1440,
        );
      } catch (n) {}
    },
    async handleSelect(e) {
      if (!this.enableMoveConfigV2) {
        return;
      }
      const t = parseInt(e && e.id, 10);
      if (!(t > 0)) {
        return;
      }
      if (Number(this.activeConfigId) === t) {
        return;
      }
      try {
        await this.$confirm(
          `是否使用当前“${e.config_title || `配置#${t}`}"搬家配置？`,
          "切换搬家配置",
          {
            type: "warning",
            confirmButtonText: "确认切换",
            cancelButtonText: "取消",
          },
        );
      } catch (r) {
        return;
      }
      const n = await l.A.getConfigDetail(t);
      if (n) {
        await l.A.setActiveConfigId(this.platform, t);
        this.activeConfigId = t;
        await this.syncCurrentSessionProductData(t, n.configJson || {});
        this.$emit("config-change", {
          configId: t,
          configJson: n.configJson || {},
          platform: this.platform,
        });
        this.$message.success(`已切换为“${e.config_title || `配置#${t}`}"`);
      } else {
        this.$message.error("读取配置详情失败，请稍后重试");
      }
    },
    openManagerDialog() {
      if (this.enableMoveConfigV2) {
        this.managerVisible = true;
        this.$emit("open-create");
      }
    },
    openConfigEditor(e) {
      if (!this.enableMoveConfigV2) {
        return;
      }
      const t = parseInt(e && e.id, 10);
      if (t > 0) {
        this.handleOpenEditor({
          configId: t,
          platform: this.platform,
          title: (e && e.config_title) || `配置#${t}`,
        });
      }
    },
    handleOpenEditor(e) {
      if (this.enableMoveConfigV2 && e && e.configId) {
        this.editingConfig = {
          configId: e.configId,
          platform: e.platform || this.platform,
          title: e.title || "",
        };
        this.editorVisible = true;
      }
    },
    onEditorVisibleChange(e) {
      if (this.enableMoveConfigV2) {
        this.editorVisible = !!e;
        if (!this.editorVisible) {
          this.editingConfig = null;
          this.refreshData();
        }
      }
    },
    onEditorSaved(e) {
      if (!this.enableMoveConfigV2) {
        return;
      }
      const t = parseInt(
        (e && e.configId) ||
          (this.editingConfig && this.editingConfig.configId),
        10,
      );
      if (t > 0) {
        this.activeConfigId = t;
      }
      this.refreshData();
    },
    onManagerVisibleChange(e) {
      if (this.enableMoveConfigV2) {
        this.managerVisible = !!e;
        if (!this.managerVisible) {
          this.refreshData();
        }
      }
    },
  },
};
var d = u;
var p = require("./845.js");
var h = (0, p.A)(d, r, i, false, null, "01e9a0a6", null);
var f = h.exports;

require.d(exports, {
  A: function () {
    return m;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        title: "车图下载",
        visible: t.dialogVisible,
        width: "95%",
        top: "30px",
        "append-to-body": "",
        "close-on-click-modal": false,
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
          staticClass: "ctxz-container",
        },
        [
          e(
            "div",
            {
              staticClass: "search-section",
            },
            [
              e(
                "div",
                {
                  staticClass: "search-input",
                },
                [
                  e(
                    "el-input",
                    {
                      staticStyle: {
                        width: "600px",
                      },
                      attrs: {
                        placeholder: "请输入关键词",
                        size: "medium",
                      },
                      model: {
                        value: t.searchInput,
                        callback: function (e) {
                          t.searchInput = e;
                        },
                        expression: "searchInput",
                      },
                    },
                    [
                      e(
                        "el-button",
                        {
                          attrs: {
                            slot: "append",
                            icon: "el-icon-search",
                          },
                          on: {
                            click: function (e) {
                              return t.searchCarImages(t.searchInput);
                            },
                          },
                          slot: "append",
                        },
                        [t._v("搜索")],
                      ),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              t.recommendKeywords.length > 0
                ? e(
                    "div",
                    {
                      staticClass: "recommend-section",
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "recommend-title",
                        },
                        [t._v("推荐搜索词：")],
                      ),
                      e(
                        "div",
                        {
                          staticClass: "recommend-buttons",
                        },
                        t._l(t.recommendKeywords, function (s, i) {
                          return e(
                            "el-button",
                            {
                              key: i,
                              staticStyle: {
                                margin: "6px 6px",
                              },
                              attrs: {
                                size: "mini",
                                plain: "",
                              },
                              on: {
                                click: function (e) {
                                  return t.searchCarImages(s);
                                },
                              },
                            },
                            [t._v(" " + t._s(s) + " ")],
                          );
                        }),
                        1,
                      ),
                    ],
                  )
                : t._e(),
            ],
          ),
          e(
            "div",
            {
              staticClass: "operation-bar",
            },
            [
              e(
                "div",
                {
                  staticClass: "operation-left",
                },
                [
                  e(
                    "el-checkbox",
                    {
                      on: {
                        change: t.handleSelectAll,
                      },
                      model: {
                        value: t.selectAll,
                        callback: function (e) {
                          t.selectAll = e;
                        },
                        expression: "selectAll",
                      },
                    },
                    [t._v("全选")],
                  ),
                  e(
                    "el-checkbox",
                    {
                      model: {
                        value: t.showProductInfo,
                        callback: function (e) {
                          t.showProductInfo = e;
                        },
                        expression: "showProductInfo",
                      },
                    },
                    [t._v("商品信息")],
                  ),
                  e(
                    "div",
                    {
                      staticClass: "sort-section",
                    },
                    [
                      e("span", [t._v("排序：")]),
                      e(
                        "el-radio-group",
                        {
                          attrs: {
                            size: "mini",
                          },
                          on: {
                            change: t.handleSort,
                          },
                          model: {
                            value: t.sortType,
                            callback: function (e) {
                              t.sortType = e;
                            },
                            expression: "sortType",
                          },
                        },
                        [
                          e(
                            "el-radio",
                            {
                              attrs: {
                                label: "1",
                              },
                            },
                            [t._v("默认")],
                          ),
                          e(
                            "el-radio",
                            {
                              attrs: {
                                label: "2",
                              },
                            },
                            [t._v("价格升序")],
                          ),
                          e(
                            "el-radio",
                            {
                              attrs: {
                                label: "3",
                              },
                            },
                            [t._v("价格降序")],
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
                      staticClass: "price-filter",
                    },
                    [
                      e("span", [t._v("价格区间：")]),
                      e("el-input", {
                        staticStyle: {
                          width: "80px",
                        },
                        attrs: {
                          size: "mini",
                          clearable: "",
                        },
                        model: {
                          value: t.priceMin,
                          callback: function (e) {
                            t.priceMin = e;
                          },
                          expression: "priceMin",
                        },
                      }),
                      e(
                        "span",
                        {
                          staticStyle: {
                            margin: "0 10px",
                          },
                        },
                        [t._v("~")],
                      ),
                      e("el-input", {
                        staticStyle: {
                          width: "80px",
                        },
                        attrs: {
                          size: "mini",
                          clearable: "",
                        },
                        model: {
                          value: t.priceMax,
                          callback: function (e) {
                            t.priceMax = e;
                          },
                          expression: "priceMax",
                        },
                      }),
                      e(
                        "el-button",
                        {
                          staticStyle: {
                            "margin-left": "10px",
                          },
                          attrs: {
                            type: "primary",
                            size: "mini",
                          },
                          on: {
                            click: t.handlePriceFilter,
                          },
                        },
                        [t._v("确定")],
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
                  staticClass: "operation-right",
                },
                [
                  e(
                    "div",
                    {
                      staticStyle: {
                        "margin-right": "20px",
                      },
                    },
                    [t._v("当前选中" + t._s(t.selectedCount) + "张图片")],
                  ),
                  e(
                    "el-dropdown",
                    {
                      attrs: {
                        "split-button": "",
                        type: "primary",
                        size: "mini",
                      },
                      on: {
                        click: function (e) {
                          return t.downloadImages(1);
                        },
                      },
                    },
                    [
                      t._v(" 下载图片 "),
                      e(
                        "el-dropdown-menu",
                        {
                          attrs: {
                            slot: "dropdown",
                          },
                          slot: "dropdown",
                        },
                        [
                          e(
                            "el-dropdown-item",
                            {
                              on: {
                                click: function (e) {
                                  return t.downloadImages(1);
                                },
                              },
                            },
                            [t._v("下载原图")],
                          ),
                          e(
                            "el-dropdown-item",
                            {
                              on: {
                                click: function (e) {
                                  return t.downloadImages(2);
                                },
                              },
                            },
                            [t._v("下载缩略图")],
                          ),
                        ],
                        1,
                      ),
                      e(
                        "el-tooltip",
                        {
                          staticClass: "item",
                          attrs: {
                            effect: "dark",
                            content:
                              "缩略图下载尺寸为260*260；原图下载保留原有尺寸，下载时间相对较长",
                            placement: "top-start",
                          },
                        },
                        [
                          e("i", {
                            staticClass: "el-icon-question",
                            staticStyle: {
                              position: "absolute",
                              right: "-38px",
                              color: "#E6A23C",
                              top: "-11px",
                              "z-index": "9",
                              "font-size": "15px",
                            },
                          }),
                        ],
                      ),
                    ],
                    1,
                  ),
                  e(
                    "el-button",
                    {
                      staticStyle: {
                        "margin-left": "20px",
                      },
                      attrs: {
                        type: "primary",
                        size: "mini",
                      },
                      on: {
                        click: t.showExportDialog,
                      },
                    },
                    [t._v("导出")],
                  ),
                ],
                1,
              ),
            ],
          ),
          e(
            "div",
            {
              staticClass: "image-grid",
              staticStyle: {
                height: "calc(100vh - 350px)",
                "overflow-y": "auto",
              },
            },
            t._l(t.carImageList, function (s, i) {
              return e(
                "div",
                {
                  key: i,
                  staticClass: "image-item",
                  on: {
                    click: function (e) {
                      return t.toggleSelection(s, i);
                    },
                  },
                },
                [
                  e(
                    "div",
                    {
                      staticClass: "image-card",
                      class: {
                        selected: s.selected,
                      },
                    },
                    [
                      e(
                        "div",
                        {
                          staticClass: "image-wrapper",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "image-container",
                            },
                            [
                              e("img", {
                                staticClass: "product-image",
                                attrs: {
                                  src: s.product_url + "_260x260.jpg",
                                },
                              }),
                            ],
                          ),
                          s.selected
                            ? e("div", {
                                staticClass: "selected-badge",
                              })
                            : t._e(),
                        ],
                      ),
                      e(
                        "div",
                        {
                          directives: [
                            {
                              name: "show",
                              rawName: "v-show",
                              value: t.showProductInfo,
                              expression: "showProductInfo",
                            },
                          ],
                          staticClass: "product-info",
                        },
                        [
                          e(
                            "div",
                            {
                              staticClass: "price-info",
                            },
                            [
                              e(
                                "span",
                                {
                                  staticClass: "price",
                                },
                                [t._v("￥" + t._s(s.min_price || s.max_price))],
                              ),
                              e(
                                "a",
                                {
                                  attrs: {
                                    href: s.detail_url,
                                    target: "_blank",
                                  },
                                },
                                [
                                  e("i", {
                                    staticClass: "el-icon-link",
                                  }),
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
            }),
            0,
          ),
        ],
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "正在下载...",
            visible: t.downloadDialogVisible,
            "close-on-click-modal": false,
            "show-close": false,
            width: "500px",
          },
          on: {
            "update:visible": function (e) {
              t.downloadDialogVisible = e;
            },
          },
        },
        [
          e(
            "div",
            {
              staticStyle: {
                "text-align": "center",
              },
            },
            [
              e("el-progress", {
                attrs: {
                  percentage: t.downloadProgress,
                  status: t.downloadProgress === 100 ? "success" : undefined,
                },
              }),
              e(
                "div",
                {
                  staticStyle: {
                    "margin-top": "20px",
                  },
                },
                [t._v(t._s(t.downloadStatusText))],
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
var a = [];
require("./4114.js");
var o = require("./491.js");
var n = require("./169.js");
var r = require("./898.js");
var l = require("./4887.js");
const c = window.JSZip;
const d = window.saveAs;
var u = {
  name: "Ctxz",
  components: {
    KdDialog: l.A,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dialogVisible: false,
      downloadDialogVisible: false,
      exportDialogVisible: false,
      searchInput: "",
      recommendKeywords: [],
      currentKeyword: "",
      carImageListRaw: [],
      carImageList: [],
      selectAll: false,
      showProductInfo: true,
      sortType: "1",
      priceMin: "",
      priceMax: "",
      downloadProgress: 0,
      downloadStatusText: "",
      exportData: [],
    };
  },
  computed: {
    selectedCount() {
      return this.carImageList.filter((t) => t.selected).length;
    },
  },
  watch: {
    visible(t) {
      this.dialogVisible = t;
    },
    dialogVisible(t) {
      this.$emit("update:visible", t);
    },
  },
  methods: {
    show(t) {
      if ((0, r.requireLoginCheck)(this, "车图下载")) {
        this.currentKeyword = t || "";
        this.dialogVisible = true;
        if (this.currentKeyword) {
          setTimeout(() => {
            this.searchCarImages(this.currentKeyword);
          }, 1000);
        }
      }
    },
    searchCarImages(t) {
      if (!t) {
        this.$message.warning("请输入搜索关键词");
        return;
      }
      this.searchInput = t;
      this.resetData();
      const e = localStorage.getItem("cookie_tools_tb") || "";
      const s = {
        key_word: t,
        "tb-cookie": window.setAES(e),
      };
      const i = window.setAES(JSON.stringify(s));
      (0, o.$P)(
        "/plugin/api/tools/chetu/search",
        i,
        (e) => {
          if (e.code === 0) {
            if (e.data && Array.isArray(e.data)) {
              e.data.forEach((t, e) => {
                t.sort = e + 1;
                t.selected = false;
                t.min_price ||= t.max_price;
              });
              this.carImageListRaw = e.data;
              this.carImageList = [...e.data];
              this.getRecommendKeywords(t);
            } else if (e.data === null || e.data === undefined) {
              this.$message.warning("未找到相关车图数据");
            } else {
              this.$message.error("数据格式异常");
            }
          } else {
            this.$message.error(e.msg || "搜索失败");
          }
        },
        false,
      );
    },
    getRecommendKeywords(t) {
      const e = localStorage.getItem("cookie_tools_tb") || "";
      const s = {
        key_word: t,
        "tb-cookie": window.setAES(e),
      };
      const i = window.setAES(JSON.stringify(s));
      (0, o.$P)(
        "/plugin/api/tools/chetu/keyWord",
        i,
        (t) => {
          if (t.code === 0 && t.data && Array.isArray(t.data)) {
            this.recommendKeywords = t.data;
          } else {
            this.recommendKeywords = [];
          }
        },
        false,
      );
    },
    resetData() {
      this.carImageListRaw = [];
      this.carImageList = [];
      this.selectAll = false;
      this.sortType = "1";
      this.priceMin = "";
      this.priceMax = "";
      this.recommendKeywords = [];
    },
    handleSelectAll() {
      this.carImageList.forEach((t) => {
        t.selected = this.selectAll;
      });
      this.carImageList = [...this.carImageList];
    },
    toggleSelection(t, e) {
      t.selected = !t.selected;
      this.$set(this.carImageList, e, t);
      this.selectAll = this.carImageList.every((t) => t.selected);
    },
    handleSort() {
      if (this.sortType === "1") {
        this.carImageList.sort((t, e) => t.sort - e.sort);
      } else if (this.sortType === "2") {
        this.carImageList.sort(
          (t, e) => (t.min_price || 0) - (e.min_price || 0),
        );
      } else if (this.sortType === "3") {
        this.carImageList.sort(
          (t, e) => (e.min_price || 0) - (t.min_price || 0),
        );
      }
      this.carImageList = [...this.carImageList];
    },
    handlePriceFilter() {
      this.selectAll = false;
      if (this.priceMin === "" && this.priceMax === "") {
        this.carImageListRaw.forEach((t) => {
          t.selected = false;
        });
        this.carImageList = [...this.carImageListRaw];
        this.handleSort();
        return;
      }
      if (this.priceMin === "" && this.priceMax !== "") {
        this.$message.error("请输入最小价格！");
        return;
      }
      if (this.priceMax === "" && this.priceMin !== "") {
        this.$message.error("请输入最大价格！");
        return;
      }
      const t = parseFloat(this.priceMin);
      const e = parseFloat(this.priceMax);
      const s = this.carImageListRaw.filter((s) => {
        const i = s.min_price || 0;
        return i >= t && i <= e;
      });
      s.forEach((t) => {
        t.selected = false;
      });
      this.carImageList = s;
      this.handleSort();
    },
    downloadImages(t) {
      const e = this.carImageList.filter((t) => t.selected);
      if (e.length === 0) {
        this.$message.warning("请选择要下载的图片");
        return;
      }
      this.downloadDialogVisible = true;
      this.downloadProgress = 0;
      this.downloadStatusText = "正在准备下载...";
      const s = e.map((e) => {
        const s = t === 1 ? "" : "_260x260.jpg";
        return e.product_url + s;
      });
      this.processImageDownload(s);
    },
    async processImageDownload(t) {
      try {
        const s = new c();
        const i = s.folder("images");
        const a = [];
        const o = [];
        t.forEach((t) => {
          const e = t.substring(t.lastIndexOf("."));
          o.push(e);
        });
        for (let l = 0; l < t.length; l++) {
          try {
            const e = await this.getImageBase64(t[l]);
            a.push(e.substring(22));
            this.updateDownloadProgress(l + 1, t.length);
          } catch (e) {
            a.push("");
          }
        }
        this.downloadStatusText = "正在生成ZIP文件...";
        for (let t = 0; t < a.length; t++) {
          if (a[t]) {
            i.file(`${t}${o[t]}`, a[t], {
              base64: true,
            });
          }
        }
        const n = await s.generateAsync({
          type: "blob",
        });
        const r = `车图下载_${this.searchInput}_${new Date().getTime()}.zip`;
        d(n, r);
        this.downloadProgress = 100;
        this.downloadStatusText = "下载完成！";
        setTimeout(() => {
          this.downloadDialogVisible = false;
        }, 2000);
      } catch (e) {
        this.$message.error("下载失败");
        this.downloadDialogVisible = false;
      }
    },
    updateDownloadProgress(t, e) {
      this.downloadProgress = Math.floor((t / e) * 100);
      this.downloadStatusText = `正在处理图片 ${t}/${e}...`;
    },
    getImageBase64(t) {
      return new Promise((e, s) => {
        const i = new Image();
        i.crossOrigin = "anonymous";
        i.onload = function () {
          try {
            const t = document.createElement("canvas");
            t.width = i.width;
            t.height = i.height;
            const s = t.getContext("2d");
            s.drawImage(i, 0, 0);
            const a = t.toDataURL("image/jpeg", 0.95);
            e(a);
          } catch (t) {
            s(t);
          }
        };
        i.onerror = function () {
          s(new Error("图片加载失败"));
        };
        if (t.includes("alicdn.com") || t.includes("tbcdn.cn")) {
          t += (t.includes("?") ? "&" : "?") + "_t=" + Date.now();
        }
        i.src = t;
      });
    },
    showExportDialog() {
      const t = this.carImageList.filter((t) => t.selected);
      if (t.length !== 0) {
        this.exportData = t;
        this.exportDialogVisible = true;
      } else {
        this.$message.warning("请先选择需要导出的车图！");
      }
    },
    copyExportData() {
      let t = "商品id\t图片\t促销价\n";
      this.exportData.forEach((e) => {
        t += `${e.product_id}\t${e.product_url}\t${e.min_price || ""}\n`;
      });
      (0, n.C)(t);
      this.$message.success("数据已复制到剪贴板");
    },
    exportTable() {
      const t = this.exportData;
      const e = ["商品id", "图片", "促销价"];
      const s = ["product_id", "product_url", "min_price"];
      const i = `车图下载-${this.searchInput}`;
      (0, n.Zc)(t, e, s, i);
    },
  },
};
var p = u;
var h = require("./845.js");
var g = (0, h.A)(p, i, a, false, null, "43df6880", null);
var m = g.exports;

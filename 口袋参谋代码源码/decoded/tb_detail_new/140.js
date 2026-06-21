require.d(exports, {
  A: function () {
    return u;
  },
});
function i() {
  var t = this;
  var e = t._self._c;
  return e(
    "kd-dialog",
    {
      attrs: {
        title: "买家秀下载",
        "close-on-click-modal": false,
        visible: t.dialogVisible,
        width: "90%",
        "modal-append-to-body": true,
        "append-to-body": true,
        top: "30px",
        "custom-class": "buyer-show-dialog",
        "z-index": 2147483640,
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
          staticClass: "gg-flex mjx-top-btns",
        },
        [
          e("div", [t._v("抓取类型：")]),
          e(
            "el-select",
            {
              staticStyle: {
                width: "80px",
              },
              attrs: {
                placeholder: "请选择",
                size: "mini",
              },
              on: {
                change: t.handleFilterChange,
              },
              model: {
                value: t.form.plgz,
                callback: function (e) {
                  t.$set(t.form, "plgz", e);
                },
                expression: "form.plgz",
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
                  label: "有图",
                  value: "3",
                },
              }),
              e("el-option", {
                attrs: {
                  label: "追评",
                  value: "2",
                },
              }),
            ],
            1,
          ),
          e(
            "div",
            {
              staticStyle: {
                "margin-left": "30px",
                "margin-right": "10px",
              },
            },
            [t._v("下载配置:")],
          ),
          e(
            "el-checkbox-group",
            {
              model: {
                value: t.checkList,
                callback: function (e) {
                  t.checkList = e;
                },
                expression: "checkList",
              },
            },
            [
              e("el-checkbox", {
                attrs: {
                  label: "文本",
                },
              }),
              e("el-checkbox", {
                attrs: {
                  label: "图片",
                },
              }),
              e("el-checkbox", {
                attrs: {
                  label: "视频",
                },
              }),
            ],
            1,
          ),
          e(
            "div",
            {
              staticStyle: {
                "margin-left": "12px",
              },
            },
            [
              e(
                "el-dropdown",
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
                        type: "primary",
                        size: "mini",
                      },
                    },
                    [t._v("批量下载")],
                  ),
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
                          nativeOn: {
                            click: function (e) {
                              return t.plDow("all");
                            },
                          },
                        },
                        [t._v("多文件夹下载")],
                      ),
                      e(
                        "el-dropdown-item",
                        {
                          nativeOn: {
                            click: function (e) {
                              return t.plDow("one");
                            },
                          },
                        },
                        [t._v("单文件夹下载")],
                      ),
                    ],
                    1,
                  ),
                ],
                1,
              ),
              e(
                "el-button",
                {
                  attrs: {
                    type: "primary",
                    size: "mini",
                  },
                  on: {
                    click: function (e) {
                      return t.dowTexts();
                    },
                  },
                },
                [t._v("下载单文档评论")],
              ),
            ],
            1,
          ),
        ],
        1,
      ),
      e(
        "el-table",
        {
          directives: [
            {
              name: "loading",
              rawName: "v-loading",
              value: t.isLoading,
              expression: "isLoading",
            },
          ],
          ref: "table",
          staticStyle: {
            width: "100%",
          },
          attrs: {
            data: t.tableData,
            height: "calc(100vh - 220px)",
            border: "",
            size: "mini",
          },
          on: {
            "selection-change": t.handleSelectionChange,
          },
        },
        [
          e("el-table-column", {
            attrs: {
              type: "selection",
              width: "55",
              align: "center",
            },
          }),
          e("el-table-column", {
            attrs: {
              type: "index",
              label: "",
              width: "60",
              align: "center",
            },
          }),
          e("el-table-column", {
            attrs: {
              label: "类型",
              width: "70",
              align: "center",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    s.row.append
                      ? e(
                          "el-tag",
                          {
                            attrs: {
                              size: "mini",
                              type: "success",
                            },
                          },
                          [t._v("追评")],
                        )
                      : e(
                          "el-tag",
                          {
                            attrs: {
                              size: "mini",
                            },
                          },
                          [t._v("首评")],
                        ),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              prop: "content",
              label: "内容",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    s.row.append
                      ? e("span", [t._v(t._s(s.row.append.content))])
                      : e("span", [t._v(t._s(s.row.content))]),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              prop: "address",
              label: "视频/图片",
              width: "290",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    s.row.append
                      ? e(
                          "div",
                          {
                            staticClass: "gg-flex",
                            staticStyle: {
                              "flex-wrap": "wrap",
                            },
                          },
                          [
                            s.row.append.videos && s.row.append.videos.length
                              ? t._l(s.row.append.videos, function (s) {
                                  return e(
                                    "el-popover",
                                    {
                                      key: s.fileId,
                                      attrs: {
                                        placement: "top-start",
                                        trigger: "hover",
                                      },
                                    },
                                    [
                                      e("img", {
                                        staticStyle: {
                                          width: "400px",
                                          height: "400px",
                                        },
                                        attrs: {
                                          src: s.coverUrl,
                                        },
                                      }),
                                      e("img", {
                                        staticStyle: {
                                          width: "50px",
                                          height: "50px",
                                          margin: "2px",
                                          cursor: "pointer",
                                        },
                                        attrs: {
                                          slot: "reference",
                                          src: "https://icweiliimg1.pstatp.com/weili/bl/247692533563654530.jpg",
                                        },
                                        on: {
                                          click: function (e) {
                                            return t.toUrl(s.cloudVideoUrl);
                                          },
                                        },
                                        slot: "reference",
                                      }),
                                    ],
                                  );
                                })
                              : t._e(),
                            s.row.append.photos && s.row.append.photos.length
                              ? t._l(s.row.append.photos, function (t) {
                                  return e(
                                    "el-popover",
                                    {
                                      key: t.fileId,
                                      attrs: {
                                        placement: "top-start",
                                        trigger: "hover",
                                      },
                                    },
                                    [
                                      e("img", {
                                        staticStyle: {
                                          width: "400px",
                                          height: "400px",
                                        },
                                        attrs: {
                                          src: t.url,
                                        },
                                      }),
                                      e("img", {
                                        staticStyle: {
                                          width: "50px",
                                          height: "50px",
                                          margin: "2px",
                                        },
                                        attrs: {
                                          slot: "reference",
                                          src: t.url,
                                        },
                                        slot: "reference",
                                      }),
                                    ],
                                  );
                                })
                              : t._e(),
                          ],
                          2,
                        )
                      : e(
                          "div",
                          {
                            staticClass: "gg-flex",
                            staticStyle: {
                              "flex-wrap": "wrap",
                            },
                          },
                          [
                            s.row.video
                              ? [
                                  e(
                                    "el-popover",
                                    {
                                      attrs: {
                                        placement: "top-start",
                                        trigger: "hover",
                                      },
                                    },
                                    [
                                      e("img", {
                                        staticStyle: {
                                          width: "400px",
                                          height: "400px",
                                        },
                                        attrs: {
                                          src: s.row.video.coverUrl,
                                        },
                                      }),
                                      e("img", {
                                        staticStyle: {
                                          width: "50px",
                                          height: "50px",
                                          margin: "2px",
                                          cursor: "pointer",
                                        },
                                        attrs: {
                                          slot: "reference",
                                          src: "https://icweiliimg1.pstatp.com/weili/bl/247692533563654530.jpg",
                                        },
                                        on: {
                                          click: function (e) {
                                            return t.toUrl(
                                              s.row.video.cloudVideoUrl,
                                            );
                                          },
                                        },
                                        slot: "reference",
                                      }),
                                    ],
                                  ),
                                ]
                              : t._e(),
                            t._l(s.row.photos, function (t) {
                              return e(
                                "el-popover",
                                {
                                  key: t.fileId,
                                  attrs: {
                                    placement: "top-start",
                                    trigger: "hover",
                                  },
                                },
                                [
                                  e("img", {
                                    staticStyle: {
                                      width: "400px",
                                      height: "400px",
                                    },
                                    attrs: {
                                      src: t.url,
                                    },
                                  }),
                                  e("img", {
                                    staticStyle: {
                                      width: "50px",
                                      height: "50px",
                                      margin: "2px",
                                    },
                                    attrs: {
                                      slot: "reference",
                                      src: t.url,
                                    },
                                    slot: "reference",
                                  }),
                                ],
                              );
                            }),
                          ],
                          2,
                        ),
                  ];
                },
              },
            ]),
          }),
          e("el-table-column", {
            attrs: {
              prop: "auction.sku",
              label: "SKU",
            },
          }),
          e("el-table-column", {
            attrs: {
              prop: "date",
              label: "评论时间",
              width: "160",
              align: "center",
            },
            scopedSlots: t._u([
              {
                key: "default",
                fn: function (s) {
                  return [
                    s.row.append
                      ? e("span", [
                          t._v(t._s(s.row.append.dayAfterConfirm + "天后追加")),
                        ])
                      : e("span", [t._v(t._s(s.row.date))]),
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
                fn: function (s) {
                  return [
                    e(
                      "el-button",
                      {
                        attrs: {
                          type: "primary",
                          size: "mini",
                        },
                        on: {
                          click: function (e) {
                            return t.dow([s.row], "all");
                          },
                        },
                      },
                      [t._v("下载")],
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
          staticClass: "gg-flex-center",
        },
        [
          e("el-pagination", {
            attrs: {
              "current-page": t.currentPage,
              "page-size": t.pageSize,
              "page-sizes": [20, 40, 60, 80, 100, 500, 1000],
              layout: "total, prev, pager, next, sizes",
              total: t.list.length,
            },
            on: {
              "current-change": t.handleCurrentChange,
              "size-change": t.handleSizeChange,
              "update:currentPage": function (e) {
                t.currentPage = e;
              },
              "update:current-page": function (e) {
                t.currentPage = e;
              },
            },
          }),
        ],
        1,
      ),
      e(
        "kd-dialog",
        {
          attrs: {
            title: "正在下载...",
            visible: t.dialogVisibleDownload,
            "close-on-click-modal": false,
            "show-close": false,
            "modal-append-to-body": true,
            "custom-class": "download-progress-dialog",
            width: "600px",
            "z-index": 2147483645,
          },
          on: {
            "update:visible": function (e) {
              t.dialogVisibleDownload = e;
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
var o = require("./9264.js");
var n = require("./4887.js");
var r = {
  name: "BuyerShowDownload",
  components: {
    KdDialog: n.A,
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    productId: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      dialogVisible: false,
      dialogVisibleDownload: false,
      isLoading: false,
      downloadProgress: 0,
      downloadStatusText: "",
      list: [],
      tableData: [],
      selectedRows: [],
      currentPage: 1,
      pageSize: 20,
      apiPage: 1,
      apiPageNew: 1,
      apiSizeNew: 1,
      folded: 0,
      form: {
        plgz: "",
        dowType: "0",
      },
      checkList: ["文本", "图片", "视频"],
      httpYanZheng: "",
      isContinueToDownload: false,
    };
  },
  watch: {
    visible(t) {
      this.dialogVisible = t;
    },
    dialogVisible(t) {
      this.$emit("update:visible", t);
      if (t) {
        this.$nextTick(() => {
          this.adjustDialogZIndex();
        });
      }
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.adjustDialogZIndex();
    });
  },
  methods: {
    adjustDialogZIndex() {
      this.$nextTick(() => {
        const t =
          document.querySelector(".buyer-show-dialog .el-dialog__wrapper") ||
          document.querySelector(".el-dialog__wrapper");
        if (t && this.dialogVisible) {
          t.style.zIndex = "2147483640";
        }
        const e = document.querySelector(".v-modal");
        if (e && this.dialogVisible) {
          e.style.zIndex = "2147483639";
          e.style.position = "fixed";
        }
        const s = document.querySelector(".buyer-show-dialog");
        if (s && this.dialogVisible) {
          s.style.zIndex = "2147483640";
        }
      });
    },
    getType(t) {
      this.form.dowType = t + "";
      this.dialogVisible = true;
      this.reset();
      this.getLisNew();
    },
    reset() {
      this.list = [];
      this.tableData = [];
      this.currentPage = 1;
      this.apiPage = 1;
      this.apiPageNew = 1;
      this.folded = 0;
      this.apiSizeNew = Math.ceil(this.pageSize / 20);
    },
    handleFilterChange() {
      this.currentPage = 1;
      this.apiPage = 1;
      this.apiPageNew = 1;
      this.getLisNew();
    },
    async getLisNew() {
      this.isLoading = true;
      let t = (this.apiPage - 1) * this.apiSizeNew + this.apiPageNew;
      const e = `https://rate.taobao.com/feedRateList.htm?currentPageNum=${t}&attribute=&auctionNumId=${this.productId}&userNumId=&folded=${this.folded}&pageSize=20&rateType=${this.form.plgz}&orderType=sort_weight`;
      try {
        const t = await o.default.fetch(e, {
          method: "GET",
          credentials: "include",
        });
        if (!t || !t.data) {
          this.isLoading = false;
          this.$message.error("获取评论数据失败");
          return;
        }
        try {
          let e = t.data;
          if (e.indexOf("(") > -1) {
            e = e.substring(e.indexOf("(") + 1, e.lastIndexOf(")"));
          }
          const s = JSON.parse(e);
          if (s) {
            if (s.url) {
              this.isLoading = false;
              this.httpYanZheng = s.url;
              this.isContinueToDownload = true;
              this.$message.warning("需要进行滑块验证");
              window.open(s.url);
            } else {
              if (this.apiPageNew === 1) {
                this.list = s.comments || [];
              } else {
                this.list.push(...(s.comments || []));
              }
              this.apiPageNew++;
              if (this.apiPageNew === this.apiSizeNew + 1) {
                this.isLoading = false;
                this.apiPageNew = 1;
                this.updateTableData();
              } else {
                this.getLisNew();
              }
            }
          } else {
            this.getLisNew();
          }
        } catch (s) {
          this.isLoading = false;
          this.$message.error("解析评论数据失败");
        }
      } catch (i) {
        this.isLoading = false;
        this.$message.error("获取评论数据失败：" + (i.message || "网络错误"));
      }
    },
    updateTableData() {
      const t = (this.currentPage - 1) * this.pageSize;
      const e = t + this.pageSize;
      this.tableData = this.list.slice(t, e);
    },
    handleSizeChange(t) {
      this.pageSize = t;
      this.currentPage = 1;
      this.apiPage = 1;
      this.apiPageNew = 1;
      this.apiSizeNew = Math.ceil(this.pageSize / 20);
      this.getLisNew();
    },
    handleCurrentChange(t) {
      this.currentPage = t;
      this.updateTableData();
    },
    handleSelectionChange(t) {
      this.selectedRows = t;
    },
    toUrl(t) {
      window.open(t);
    },
    plDow(t) {
      let e = this.$refs.table.selection;
      if (!e.length) {
        this.$message({
          message: "请勾选需要下载的行",
          type: "warning",
        });
        return;
      }
      let s = t;
      if (t === "all") {
        s = "more";
      }
      this.form.dowType = s;
      this.dow(e, s);
    },
    dowTexts() {
      let t = this.$refs.table.selection;
      if (t.length) {
        this.dow(t, "texts");
      } else {
        this.$message({
          message: "请勾选需要下载的行",
          type: "warning",
        });
      }
    },
    dow(t, e) {
      let s = {};
      t.forEach((t, e) => {
        let i = e + 1;
        let a = "";
        a =
          t.auction && t.auction.sku
            ? "(" + i + ") " + t.auction.sku.replace(/\//g, "-")
            : "(" + i + ")";
        if (s[a]) {
          s[a].push(t);
        } else {
          s[a] = [t];
        }
      });
      this.FileSaverZip(s, e);
    },
    FileSaverZip(t, e) {
      const s = new window.JSZip();
      const i = this.productId;
      let a = 0;
      let o = 0;
      Object.keys(t).forEach((e) => {
        const s = t[e];
        s.forEach((t) => {
          if (this.checkList.includes("图片")) {
            if (t.photos) {
              o += t.photos.length;
            }
            if (t.append && t.append.photos) {
              o += t.append.photos.length;
            }
          }
          if (this.checkList.includes("视频")) {
            if (t.video) {
              o++;
            }
            if (t.append && t.append.videos) {
              o += t.append.videos.length;
            }
          }
        });
      });
      this.dialogVisibleDownload = true;
      this.downloadProgress = 0;
      this.downloadStatusText = "正在准备下载...";
      const n = async () => {
        try {
          if (e === "one") {
            let e = [];
            Object.keys(t).forEach((s) => {
              e.push(...t[s]);
            });
            for (let t = 0; t < e.length; t++) {
              const i = e[t];
              const n = t + 1;
              a = await this.processItemDownload(s, i, n, a, o);
            }
          } else {
            for (const [e, i] of Object.entries(t)) {
              const t = s.folder(e);
              for (let e = 0; e < i.length; e++) {
                const s = i[e];
                const n = e + 1;
                a = await this.processItemDownload(t, s, n, a, o);
              }
            }
          }
          this.downloadStatusText = "正在生成ZIP文件...";
          const n = await s.generateAsync({
            type: "blob",
          });
          const r = `买家秀_${i}_${new Date().getTime()}.zip`;
          window.saveAs(n, r);
          this.downloadProgress = 100;
          this.downloadStatusText = "下载完成！";
          setTimeout(() => {
            this.dialogVisibleDownload = false;
            this.$nextTick(() => {
              const t = document.querySelectorAll(".v-modal");
              t.forEach((t) => {
                if (t.style.zIndex < 3000) {
                  t.remove();
                }
              });
            });
          }, 2000);
        } catch (n) {
          this.$message.error("下载失败");
          this.dialogVisibleDownload = false;
        }
      };
      n();
    },
    async processItemDownload(t, e, s, i, a) {
      if (this.checkList.includes("文本")) {
        let i = `评论${s}:\n`;
        i += `买家昵称: ${e.user?.nick || ""}\n`;
        i += `评论时间: ${e.date || ""}\n`;
        i += `评论内容: ${e.content || ""}\n`;
        i += `SKU: ${e.auction?.sku || ""}\n`;
        if (e.append) {
          i += `\n追评内容: ${e.append.content || ""}\n`;
          i += `追评时间: ${e.append.dayAfterConfirm ? e.append.dayAfterConfirm + "天后" : ""}\n`;
        }
        t.file(`评论${s}.txt`, i);
      }
      if (this.checkList.includes("图片")) {
        if (e.photos && e.photos.length > 0) {
          for (let n = 0; n < e.photos.length; n++) {
            const r = e.photos[n];
            try {
              const e = this.getOriginalImageUrl(r.url);
              const o = await fetch(e);
              const l = await o.blob();
              t.file(`首评图片_${s}_${n + 1}.jpg`, l);
              i++;
              this.updateProgress(i, a);
            } catch (o) {}
          }
        }
        if (e.append && e.append.photos && e.append.photos.length > 0) {
          for (let n = 0; n < e.append.photos.length; n++) {
            const r = e.append.photos[n];
            try {
              const e = this.getOriginalImageUrl(r.url);
              const o = await fetch(e);
              const l = await o.blob();
              t.file(`追评图片_${s}_${n + 1}.jpg`, l);
              i++;
              this.updateProgress(i, a);
            } catch (o) {}
          }
        }
      }
      if (this.checkList.includes("视频")) {
        if (e.video) {
          t.file(`首评视频链接_${s}.txt`, e.video.cloudVideoUrl || "");
        }
        if (e.append && e.append.videos && e.append.videos.length > 0) {
          e.append.videos.forEach((e, i) => {
            t.file(`追评视频链接_${s}_${i + 1}.txt`, e.cloudVideoUrl || "");
          });
        }
      }
      return i;
    },
    getOriginalImageUrl(t) {
      if (!t) {
        return t;
      }
      let e = t;
      e = e.replace(/_\d+x\d+\.jpg$/i, "");
      e = e.replace(/_\d+x\d+q\d+\.jpg_\.webp$/i, "");
      e = e.replace(/_\d+x\d+\.webp$/i, "");
      e = e.replace(/_\.webp$/i, "");
      if (!e.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
        e += ".jpg";
      }
      return e;
    },
    updateProgress(t, e) {
      this.downloadProgress = Math.floor((t / e) * 100);
      this.downloadStatusText = `正在下载文件 ${t}/${e}...`;
    },
  },
};
var l = r;
var c = require("./845.js");
var d = (0, c.A)(l, i, a, false, null, "bd0396a8", null);
var u = d.exports;

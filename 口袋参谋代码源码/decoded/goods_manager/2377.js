require.d(exports, {
  UR: function () {
    return l;
  },
  V6: function () {
    return o;
  },
});
require("./4114.js");
require("./4603.js");
require("./7566.js");
require("./8721.js");
var r = require("./2224.js");
let i = 0;
try {
  const e = localStorage.getItem("taobaoSelectCateryForm");
  if (e) {
    const t = JSON.parse(e);
    if (t && t.folderId) {
      i = t.folderId;
    }
  }
} catch (c) {}
class s {
  constructor() {
    this.uploadEndpoint =
      "https://stream-upload.taobao.com/api/upload.api?_input_charset=utf-8&appkey=tu&folderId=" +
      i +
      "&picCompress=false&watermark=false";
    this.defaultHeaders = {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 Edg/139.0.0.0",
      "sec-ch-ua":
        '"Not;A=Brand";v="99", "Microsoft Edge";v="139", "Chromium";v="139"',
      "sec-ch-ua-mobile": "?0",
      Accept: "*/*",
      "Sec-Fetch-Site": "same-site",
      "Sec-Fetch-Mode": "cors",
      "Sec-Fetch-Dest": "empty",
      Referer: "https://market.m.taobao.com/",
      "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
    };
  }
  async reencodeImage(e) {
    return new Promise((t, n) => {
      const r = new Image();
      r.crossOrigin = "anonymous";
      r.onload = function () {
        try {
          const e = document.createElement("canvas");
          e.width = r.width;
          e.height = r.height;
          const i = e.getContext("2d");
          i.drawImage(r, 0, 0);
          e.toBlob(
            function (e) {
              if (e) {
                t(e);
              } else {
                n(new Error("图片重新编码失败，未获取到blob"));
              }
            },
            "image/jpeg",
            0.92,
          );
        } catch (e) {
          n(e);
        }
      };
      r.onerror = function (t) {
        n(new Error("图片加载失败: " + e));
      };
      r.src = e + (e.includes("?") ? "&" : "?") + "t=" + Date.now();
    });
  }
  async uploadFromUrl(e, t = {}) {
    const n = localStorage.getItem("taobaoSelectCateryForm");
    let r = {};
    if (n) {
      r = JSON.parse(n);
    }
    try {
      if (!this.isValidImageUrl(e)) {
        throw new Error("无效的图片URL格式");
      }
      const n = t.filename || this.extractFilename(e);
      let i = null;
      i = r.md5Value
        ? await this.reencodeImage(e, t.onProgress)
        : await this.downloadImage(e, t.onProgress);
      return await this.uploadBlob(i, n, {
        onSuccess: t.onSuccess,
        onError: t.onError,
      });
    } catch (i) {
      if (t.onError) {
        t.onError(i);
      }
      throw i;
    }
  }
  async downloadImage(e, t) {
    return new Promise((n, r) => {
      const i = this.getOriginalImageUrl(e);
      window.$.ajax({
        url: i,
        type: "GET",
        xhrFields: {
          responseType: "blob",
          withCredentials: false,
        },
        headers: {
          Accept: "image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        },
        xhr: function () {
          const e = new XMLHttpRequest();
          if (t) {
            e.addEventListener("progress", function (e) {
              if (e.lengthComputable) {
                const n = (e.loaded / e.total) * 100;
                t({
                  phase: "download",
                  progress: n,
                  loaded: e.loaded,
                  total: e.total,
                  url: i,
                });
              }
            });
          }
          return e;
        },
        success: function (e) {
          if (e instanceof Blob) {
            n(e);
          } else {
            r(new Error("下载的数据不是Blob格式"));
          }
        },
        error: function (s, a, o) {
          if (i !== e) {
            this.downloadImageFallback(e, t).then(n).catch(r);
          } else {
            r(new Error(`图片下载失败: ${o}`));
          }
        }.bind(this),
      });
    });
  }
  async downloadImageFallback(e, t) {
    return new Promise((t, n) => {
      window.$.ajax({
        url: e,
        type: "GET",
        xhrFields: {
          responseType: "blob",
          withCredentials: false,
        },
        success: function (e) {
          if (e instanceof Blob) {
            t(e);
          } else {
            n(new Error("备用下载失败"));
          }
        },
        error: function (e, t, r) {
          n(new Error(`备用下载失败: ${r}`));
        },
      });
    });
  }
  getOriginalImageUrl(e) {
    try {
      const t = new URL(e);
      if (t.hostname.includes("alicdn.com")) {
        t.pathname = t.pathname.replace(/_q\d+\.jpg.*$/, ".jpg");
        t.search = "";
        return t.href;
      } else {
        return e;
      }
    } catch (t) {
      return e;
    }
  }
  async uploadBlob(e, t, n = {}) {
    return new Promise((i, s) => {
      const a = e.size / 1024;
      const o = new FormData();
      o.append("name", t);
      o.append("file", e, t);
      const l = this.uploadEndpoint;
      window.$.ajax({
        url: l,
        type: "POST",
        data: o,
        processData: false,
        contentType: false,
        headers: this.defaultHeaders,
        xhrFields: {
          withCredentials: true,
        },
        xhr: function () {
          const e = new XMLHttpRequest();
          e.upload.addEventListener("progress", function (e) {
            if (e.lengthComputable) {
              const t = (e.loaded / e.total) * 100;
              if (n.onProgress) {
                n.onProgress({
                  phase: "upload",
                  progress: t,
                  loaded: e.loaded,
                  total: e.total,
                });
              }
            }
          });
          return e;
        },
        success: async function (e, o) {
          let l = e;
          let u = false;
          if (
            l.ret &&
            (l.ret.includes("被挤爆啦") ||
              l.ret.includes("FAIL_SYS_USER_VALIDATE"))
          ) {
            u = true;
            (0, r.fc)(l.data.url, "");
          }
          if (typeof e === "string") {
            try {
              l = JSON.parse(e);
            } catch (c) {
              l = {
                message: e,
              };
            }
          }
          const d =
            l.success !== false &&
            l.errorCode !== "QUALITY_TOO_LOW" &&
            !l.message?.includes("压缩过度") &&
            !u;
          const p = {
            success: d,
            data: l,
            filename: t,
            fileSize: a,
            status: o,
            timestamp: new Date().toISOString(),
          };
          if (d && n.onSuccess) {
            n.onSuccess(p);
          } else if (!d && n.onError) {
            n.onError(p);
          }
          if (d) {
            i(p);
          } else {
            s(p);
          }
        },
        error: function (e, r, i) {
          let o = null;
          try {
            o = JSON.parse(e.responseText);
          } catch (c) {
            o = {
              message: e.responseText || i,
            };
          }
          let l = false;
          let u = "";
          if (
            (typeof o === "string" &&
              (o.includes("被挤爆啦") || o.includes("被挤爆啦"))) ||
            (typeof o === "object" &&
              ((o.ret &&
                Array.isArray(o.ret) &&
                o.ret.some(
                  (e) =>
                    typeof e === "string" &&
                    (e.includes("被挤爆啦") || e.includes("被挤爆啦")),
                )) ||
                (o.message &&
                  (o.message.includes("被挤爆啦") ||
                    o.message.includes("被挤爆啦")))))
          ) {
            l = true;
            if (typeof o === "string") {
              u = o;
            } else if (o.ret && Array.isArray(o.ret)) {
              u =
                o.ret.find(
                  (e) =>
                    typeof e === "string" &&
                    (e.includes("被挤爆啦") || e.includes("被挤爆啦")),
                ) || "";
            } else if (o.message) {
              u = o.message;
            }
          }
          if (l) {
            if (window.ELEMENT && window.ELEMENT.MessageBox) {
              window.ELEMENT.MessageBox.alert(
                u || "检测到淘宝风控，请手动完成滑块验证后重试。",
                "淘宝风控提示",
                {
                  confirmButtonText: "知道了",
                  type: "warning",
                  customClass: "taobao-slider-warning",
                },
              );
            } else if (window.$notify) {
              window.$notify({
                title: "淘宝风控提示",
                message: u || "检测到淘宝风控，请手动完成滑块验证后重试。",
                type: "warning",
              });
            } else {
              alert(u || "检测到淘宝风控，请手动完成滑块验证后重试。");
            }
            const r = {
              success: false,
              error: i,
              status: e.status,
              statusText: e.statusText,
              response: o,
              filename: t,
              fileSize: a,
              slider: true,
              message: u,
              timestamp: new Date().toISOString(),
            };
            if (n.onError) {
              n.onError(r);
            }
            return s(r);
          }
          const d = {
            success: false,
            error: i,
            status: e.status,
            statusText: e.statusText,
            response: o,
            filename: t,
            fileSize: a,
            timestamp: new Date().toISOString(),
          };
          if (n.onError) {
            n.onError(d);
          }
          s(d);
        },
      });
    });
  }
  isValidImageUrl(e) {
    if (!e || typeof e !== "string") {
      return false;
    }
    try {
      const t = new URL(e);
      if (t.protocol !== "https:") {
        return false;
      }
      const n = t.pathname.toLowerCase();
      const r = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".bmp"];
      return r.some((e) => n.includes(e));
    } catch (t) {
      return false;
    }
  }
  extractFilename(e) {
    try {
      const t = new URL(e);
      let n = t.pathname;
      if (n.includes("_q")) {
        n = n.replace(/_q\d+\.jpg.*$/, ".jpg");
      }
      const r = n.split("/");
      let i = r[r.length - 1];
      if (!i.includes(".")) {
        i += ".jpg";
      }
      return i || "上传图片.jpg";
    } catch (t) {
      return "上传图片.jpg";
    }
  }
  async batchUpload(e, t = {}) {
    const n = [];
    const r = t.maxConcurrent || 3;
    for (let i = 0; i < e.length; i += r) {
      const s = e.slice(i, i + r);
      const a = s.map(async (n, r) => {
        try {
          const s = await this.uploadFromUrl(n, {
            filename: t.filename ? `${t.filename}_${i + r + 1}` : undefined,
            onProgress: (s) => {
              if (t.onProgress) {
                t.onProgress({
                  ...s,
                  currentIndex: i + r,
                  totalCount: e.length,
                  url: n,
                });
              }
            },
          });
          return {
            url: n,
            success: true,
            result: s,
          };
        } catch (s) {
          return {
            url: n,
            success: false,
            error: s.message,
          };
        }
      });
      const o = await Promise.all(a);
      n.push(...o);
      if (i + r < e.length) {
        await this.delay(t.batchDelay || 1000);
      }
    }
    n.filter((e) => e.success).length;
    return n;
  }
  delay(e) {
    return new Promise((t) => setTimeout(t, e));
  }
}
const a = new s();
const o = (e, t = {}) => a.uploadFromUrl(e, t);
const l = (e, t = {}) => a.batchUpload(e, t);

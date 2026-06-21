var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__ = require("./4114.js");
var core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0___default =
  core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_0__;
var _utils_db__WEBPACK_IMPORTED_MODULE_1__ = require("./7948.js");
var _utils_FileUploadUtil__WEBPACK_IMPORTED_MODULE_2__ = require("./2377.js");
var _components_login__WEBPACK_IMPORTED_MODULE_3__ = require("./898.js");
class TestUtils {
  constructor(e) {
    this.vm = e;
  }
  testContent(e) {
    const t = window.location.href;
    const n =
      t.includes("item.upload.taobao.com/sell/v2/draft.htm") ||
      t.includes("sell.taobao.com") ||
      t.includes("item.publish.taobao.com");
    if (n) {
      try {
        let t = document.querySelector("#sell-field-title input");
        if (!t) {
          const e = [
            '#sell-field-title input[type="text"]',
            "#sell-field-title textarea",
            'input[name="title"]',
            'input[placeholder*="标题"]',
            'input[placeholder*="宝贝标题"]',
            '.sell-o-text input[type="text"]',
            '[data-field="title"] input',
            '.next-input input[placeholder*="标题"]',
          ];
          for (const n of e) {
            t = document.querySelector(n);
            if (t) {
              break;
            }
          }
        }
        if (t) {
          t.value;
          t.value = e;
          this.triggerInputEvents(t, e);
          this.vm.$message.success(`✅ 标题回填成功: "${e}"`);
          setTimeout(() => {
            const n = t.value;
            if (n !== e) {
              this.forceSetInputValue(t, e);
            }
          }, 500);
        } else {
          this.vm.$message.error("❌ 未找到标题输入框，请确保在正确的页面");
          document.querySelectorAll('input[type="text"], textarea');
          document.getElementById("sell-field-title");
        }
      } catch (r) {
        this.vm.$message.error(`回填失败: ${r.message}`);
      }
    } else {
      this.vm.$message.warning("请在淘宝商品发布页面使用此功能");
    }
  }
  triggerInputEvents(e, t) {
    const n = ["input", "change", "blur", "keyup"];
    n.forEach((t) => {
      const n = new Event(t, {
        bubbles: true,
        cancelable: true,
      });
      e.dispatchEvent(n);
    });
    const r = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    ).set;
    if (r) {
      r.call(e, t);
      const n = new Event("input", {
        bubbles: true,
      });
      e.dispatchEvent(n);
    }
  }
  forceSetInputValue(e, t) {
    e.value = t;
    e.setAttribute("value", t);
    e.focus();
    e.select();
    document.execCommand("insertText", false, t);
    this.triggerInputEvents(e, t);
  }
  fillShoppingTitle(e = "导购标题回填") {
    const t = window.location.href;
    const n =
      t.includes("item.upload.taobao.com/sell/v2/draft.htm") ||
      t.includes("sell.taobao.com") ||
      t.includes("item.publish.taobao.com");
    if (!n) {
      this.vm.$message.warning("请在淘宝商品发布页面使用此功能");
      return false;
    }
    try {
      let t = document.querySelector("#sell-field-shopping_title input");
      if (!t) {
        const e = [
          '#sell-field-shopping_title input[type="text"]',
          "#sell-field-shopping_title textarea",
          'input[name="shopping_title"]',
          'input[placeholder*="导购标题"]',
          'input[placeholder*="导购"]',
          '[data-field="shopping_title"] input',
          ".shopping-title-input input",
          '[class*="shopping"][class*="title"] input',
        ];
        for (const n of e) {
          t = document.querySelector(n);
          if (t) {
            break;
          }
        }
      }
      if (t) {
        t.value;
        t.value = e;
        this.triggerInputEvents(t, e);
        this.vm.$message.success(`✅ 导购标题回填成功: "${e}"`);
        setTimeout(() => {
          const n = t.value;
          if (n !== e) {
            this.forceSetInputValue(t, e);
          }
        }, 500);
        return true;
      }
      {
        this.vm.$message.warning("⚠️ 未找到导购标题输入框");
        const e = document.getElementById("sell-field-shopping_title");
        if (e);
        else {
          const e = document.querySelectorAll("label, span, div");
          const t = Array.from(e).filter(
            (e) =>
              e.textContent.includes("导购") &&
              !e.textContent.includes("script"),
          );
          if (t.length > 0) {
            t.slice(0, 3).forEach((e, t) => {
              if (e.parentElement) {
                e.parentElement.querySelector("input, textarea");
              }
            });
          }
        }
        return false;
      }
    } catch (r) {
      this.vm.$message.error(`导购标题回填失败: ${r.message}`);
      return false;
    }
  }
  async batchFillProductInfo(e = {}) {
    const t = {
      title: false,
      shoppingTitle: false,
      threeToFourImages: false,
    };
    let n = 0;
    if (e.title) {
      n++;
    }
    if (e.shoppingTitle) {
      n++;
    }
    if (e.threeToFourImages && e.threeToFourImages.length > 0) {
      n++;
    }
    if (e.title) {
      try {
        this.testContent(e.title);
        t.title = true;
      } catch (i) {}
    }
    await this.delay(300);
    if (e.shoppingTitle) {
      t.shoppingTitle = this.fillShoppingTitle(e.shoppingTitle);
    }
    await this.delay(300);
    if (
      e.threeToFourImages &&
      Array.isArray(e.threeToFourImages) &&
      e.threeToFourImages.length > 0
    ) {
      try {
        const n = await this.fillThreeToFourImages(e.threeToFourImages);
        t.threeToFourImages = n.success;
        t.threeToFourImagesDetail = n;
        n.success;
      } catch (i) {
        t.threeToFourImages = false;
      }
    }
    const r = Object.keys(t).filter(
      (e) => e !== "threeToFourImagesDetail" && t[e] === true,
    ).length;
    if (n > 0) {
      if (r === n) {
        this.vm.$message.success(`✅ 批量回填完成！成功 ${r}/${n} 个字段`);
      } else if (r > 0) {
        this.vm.$message.warning(`⚠️ 批量回填部分成功：${r}/${n} 个字段`);
      } else {
        this.vm.$message.error("❌ 批量回填失败");
      }
      if (e.threeToFourImages) {
        t.threeToFourImagesDetail;
      }
    } else {
      this.vm.$message.warning("没有需要回填的数据");
    }
    return t;
  }
  async fillThreeToFourImages(e = []) {
    const t = await this.tryNativeImageUpload(e);
    if (t) {
      return t;
    }
    if (!Array.isArray(e) || e.length === 0) {
      this.vm.$message.warning("请提供要上传的图片URL");
      return {
        success: false,
        message: "无效的图片URL数组",
      };
    }
    const n = window.location.href;
    const r =
      n.includes("item.upload.taobao.com/sell/v2/draft.htm") ||
      n.includes("sell.taobao.com") ||
      n.includes("item.publish.taobao.com");
    if (!r) {
      this.vm.$message.warning("请在淘宝商品发布页面使用此功能");
      return {
        success: false,
        message: "不是商品发布页面",
      };
    }
    try {
      const t = document.querySelector("#struct-threeToFourImages .image-list");
      if (!t) {
        this.vm.$message.error("未找到3:4主图区域");
        return {
          success: false,
          message: "未找到3:4主图区域",
        };
      }
      const n = t.querySelectorAll(".drag-item");
      if (n.length === 0) {
        this.vm.$message.error("未找到图片位置");
        return {
          success: false,
          message: "未找到图片位置",
        };
      }
      this.vm.$message.info(`开始上传 ${e.length} 张图片...`);
      const r = await (0,
      _utils_FileUploadUtil__WEBPACK_IMPORTED_MODULE_2__.UR)(e, {
        filename: "3_4主图",
        maxConcurrent: 2,
        batchDelay: 1000,
        onProgress: (e) => {
          e.currentIndex;
          e.totalCount;
        },
      });
      const s = r.filter((e) => e.success && e.url);
      if (s.length === 0) {
        this.vm.$message.error("所有图片上传失败");
        return {
          success: false,
          message: "图片上传失败",
        };
      }
      let a = 0;
      const o = Math.min(s.length, n.length);
      for (let e = 0; e < o; e++) {
        const t = n[e];
        const r = s[e].url;
        const o = `${r}_320x320q80_.webp`;
        try {
          this.replaceImageElement(t, o);
          a++;
        } catch (i) {}
      }
      if (a > 0) {
        this.vm.$message.success(`✅ 3:4主图回填成功！替换了 ${a} 张图片`);
        s.length;
        n.length;
        n.length;
        s.length;
      } else {
        this.vm.$message.error("❌ 3:4主图回填失败");
      }
      return {
        success: a > 0,
        replacedCount: a,
        totalPositions: n.length,
        uploadedCount: s.length,
        uploadResults: r,
      };
    } catch (i) {
      this.vm.$message.error(`3:4主图回填失败: ${i.message}`);
      return {
        success: false,
        message: i.message,
      };
    }
  }
  replaceImageElement(e, t) {
    const n = e.querySelector(
      ".sell-component-material-item-view.sell-component-image-v2",
    );
    if (!n) {
      return;
    }
    const r = n.querySelector(".main-content");
    if (r) {
      e.setAttribute("draggable", "true");
      r.classList.remove("dashed");
      r.classList.add("solid");
      try {
        const n = r.querySelector(".image-empty");
        if (n) {
          n.remove();
        }
        let i = r.querySelector("img.image-item");
        if (i) {
          i.src = t;
        } else {
          i = document.createElement("img");
          i.src = t;
          i.className = "image-item";
          i.alt = "";
          i.loading = "lazy";
          r.appendChild(i);
        }
        let s = r.querySelector(".trigger-item");
        if (!s) {
          s = document.createElement("div");
          s.className = "trigger-item";
          s.setAttribute("aria-haspopup", "true");
          s.setAttribute("aria-expanded", "false");
          r.appendChild(s);
        }
        this.triggerTaobaoEvents(e, r, i);
        this.updateTaobaoDataModel(e, t);
      } catch (i) {
        r.innerHTML = `<img\n                    src="${t}"\n                    class="image-item" alt="" loading="lazy">\n                <div class="trigger-item" aria-haspopup="true" aria-expanded="false"></div>`;
        this.updateTaobaoDataModel(e, t);
        this.rebindTaobaoEvents(e, r);
      }
    }
  }
  updateTaobaoDataModel(e, t) {
    try {
      const r = document.querySelectorAll(
        "#struct-threeToFourImages .drag-item",
      );
      const i = Array.from(r).indexOf(e);
      if (i === -1) {
        return;
      }
      const s = t.split("/");
      const a = s[s.length - 1];
      const o = a.split("_")[0] + ".jpg";
      const l = {
        url: t.replace("_320x320q80_.webp", ""),
        pix: "750x1000",
        name: o,
      };
      if (i === 0) {
        this.findAllFormData();
      }
      const c = this.findPageState();
      if (c && c.threeToFourImages) {
        c.threeToFourImages[i] = l;
        if (c.setState) {
          c.setState({
            threeToFourImages: c.threeToFourImages,
          });
        }
      }
      const u = document.querySelector("#struct-threeToFourImages");
      if (u) {
        if (u._reactInternalInstance || u.__reactFiber$) {
          const e = u._reactInternalInstance || u.__reactFiber$;
          this.updateReactState(e, i, l);
        }
        if (u.__vue__) {
          this.updateVueData(u.__vue__, i, l);
        }
      }
      const d = document.querySelector(
        'input[name*="threeToFour"], input[name*="3:4"]',
      );
      if (d) {
        let e = [];
        try {
          e = JSON.parse(d.value || "[]");
        } catch (n) {
          e = [];
        }
        while (e.length <= i) {
          e.push({
            url: "",
          });
        }
        e[i] = l;
        d.value = JSON.stringify(e);
        d.dispatchEvent(
          new Event("change", {
            bubbles: true,
          }),
        );
      }
      if (window.TBSell && window.TBSell.updateImageData) {
        window.TBSell.updateImageData("threeToFourImages", i, l);
      }
    } catch (r) {}
  }
  findPageState() {
    const possibleStateKeys = [
      "window.pageState",
      "window.tbSellState",
      "window.sellPageData",
      "window.formData",
      "window.componentData",
      "window.AppData",
      "window.sellData",
      "window.tbData",
      "window.taobaoData",
    ];
    for (const key of possibleStateKeys) {
      try {
        const state = eval(key);
        if (state && typeof state === "object") {
          state.threeToFourImages;
          return state;
        }
      } catch (e) {}
    }
    const foundStates = this.deepSearchWindowObject();
    if (foundStates.length > 0) {
      return foundStates[0];
    } else {
      return null;
    }
  }
  deepSearchWindowObject() {
    const e = [];
    for (const n in window) {
      try {
        const t = window[n];
        if (t && typeof t === "object" && t.threeToFourImages) {
          e.push(t);
        }
      } catch (t) {}
    }
    return e;
  }
  findAllFormData() {
    const e = document.querySelectorAll('input[type="hidden"]');
    e.forEach((e, t) => {
      const n =
        e.name.includes("three") ||
        e.name.includes("3") ||
        e.name.includes("image") ||
        e.name.includes("four") ||
        e.name.includes("main") ||
        e.name.includes("pic");
      const r = e.value.includes("img.alicdn.com") || e.value.includes("http");
      if ((n || r) && (e.value.startsWith("[") || e.value.startsWith("{"))) {
        try {
          JSON.parse(e.value);
        } catch (i) {}
      }
    });
    const t = document.querySelector("#struct-threeToFourImages");
    if (t) {
      for (const n of t.attributes) {
        n.name.startsWith("data-");
      }
    }
    this.findComponentData();
  }
  findComponentData() {
    const e = document.querySelector("#struct-threeToFourImages");
    if (!e) {
      return;
    }
    const t = Object.keys(e).filter(
      (e) =>
        e.startsWith("__reactInternalInstance") ||
        e.startsWith("_reactInternalFiber"),
    );
    if (t.length > 0) {
      const n = e[t[0]];
      this.searchReactTree(n, 0);
    }
    if (e.__vue__) {
      this.searchVueTree(e.__vue__, 0);
    }
  }
  searchReactTree(e, t) {
    if (e && !(t > 10)) {
      if (e.memoizedState || (e.stateNode && e.stateNode.state)) {
        const t = e.memoizedState || e.stateNode.state;
        if (t) {
          t.threeToFourImages;
        }
      }
      if (e.child) {
        this.searchReactTree(e.child, t + 1);
      }
      if (e.sibling) {
        this.searchReactTree(e.sibling, t + 1);
      }
      if (e.return) {
        this.searchReactTree(e.return, t + 1);
      }
    }
  }
  searchVueTree(e, t) {
    if (!!e && !(t > 10)) {
      if (e.$data) {
        e.$data.threeToFourImages;
      }
      if (e.$children) {
        e.$children.forEach((e) => this.searchVueTree(e, t + 1));
      }
      if (e.$parent && t < 5) {
        this.searchVueTree(e.$parent, t + 1);
      }
    }
  }
  updateReactState(e, t, n) {
    try {
      let r = e;
      let i = 0;
      while (r && i < 20) {
        if (r.stateNode && r.stateNode.setState) {
          const e = r.stateNode;
          if (e.state && e.state.threeToFourImages) {
            const r = [...e.state.threeToFourImages];
            r[t] = n;
            e.setState({
              threeToFourImages: r,
            });
            return;
          }
        }
        r = r.return;
        i++;
      }
    } catch (r) {}
  }
  updateVueData(e, t, n) {
    try {
      if (e.threeToFourImages) {
        e.$set(e.threeToFourImages, t, n);
      } else if (e.$parent) {
        this.updateVueData(e.$parent, t, n);
      }
    } catch (r) {}
  }
  triggerTaobaoEvents(e, t, n) {
    const r = ["DOMNodeInserted", "DOMSubtreeModified", "change", "update"];
    r.forEach((e) => {
      try {
        const n = new Event(e, {
          bubbles: true,
          cancelable: true,
        });
        t.dispatchEvent(n);
      } catch (n) {}
    });
    if (n && n.complete) {
      n.dispatchEvent(
        new Event("load", {
          bubbles: true,
        }),
      );
    }
    if (window.React || window.Vue) {
      const t = new Event("input", {
        bubbles: true,
      });
      e.dispatchEvent(t);
    }
    setTimeout(() => {
      const e = new MouseEvent("mouseenter", {
        view: window,
        bubbles: true,
        cancelable: true,
      });
      const n = new MouseEvent("mouseleave", {
        view: window,
        bubbles: true,
        cancelable: true,
      });
      t.dispatchEvent(e);
      setTimeout(() => {
        t.dispatchEvent(n);
      }, 100);
    }, 300);
  }
  rebindTaobaoEvents(e, t) {
    const n = t.querySelector(".trigger-item");
    const r = t.querySelector("img.image-item");
    if (n && r) {
      const s = (t) => {
        n.setAttribute("aria-expanded", "true");
        const i = new CustomEvent("image:hover", {
          detail: {
            image: r.src,
          },
          bubbles: true,
        });
        e.dispatchEvent(i);
        this.triggerNativeHover(true, r.src);
      };
      const a = (e) => {
        n.setAttribute("aria-expanded", "false");
        this.triggerNativeHover(false);
      };
      const o = (e) => {
        const t = this.findWorkingReferenceElement();
        if (t) {
          const e = t.parentElement.querySelector("img.image-item");
          if (e) {
            const n = e.src;
            e.src = r.src;
            t.click();
            setTimeout(() => {
              e.src = n;
            }, 100);
          }
        }
      };
      t.addEventListener("mouseenter", s);
      t.addEventListener("mouseleave", a);
      n.addEventListener("mouseenter", s);
      n.addEventListener("mouseleave", a);
      n.addEventListener("click", o);
      if (window.TB && window.TB.init) {
        try {
          window.TB.init(e);
        } catch (i) {}
      }
      if (window.Next && window.Next.Component) {
        try {
          const t = window.Next.Component.getInstance(e);
          if (t && t.init) {
            t.init();
          }
        } catch (i) {}
      }
      setTimeout(() => {
        const e = document.querySelector("#struct-threeToFourImages");
        if (e) {
          const t = new Event("DOMNodeInserted", {
            bubbles: true,
          });
          e.dispatchEvent(t);
          if (e._reactRootContainer || e.__reactInternalInstance) {
            const t = e._reactInternalInstance || e._reactRootContainer;
            if (t && t.forceUpdate) {
              t.forceUpdate();
            }
          }
          if (window.goldlog && window.goldlog.record) {
            window.goldlog.record(
              "/tbsell.sys.image.update",
              "EXP",
              "",
              "H46836981",
            );
          }
        }
      }, 500);
    }
  }
  triggerNativeHover(e, t = "") {
    const n = document.querySelectorAll(".drag-item .main-content.solid");
    for (const r of n) {
      const n = r.querySelector("img.image-item");
      const i = r.querySelector(".trigger-item");
      if (n && i && n.src && !n.src.includes(t)) {
        i.getAttribute("aria-expanded");
        if (e) {
          const e = new MouseEvent("mouseenter", {
            view: window,
            bubbles: true,
            cancelable: true,
            clientX: r.getBoundingClientRect().left + 50,
            clientY: r.getBoundingClientRect().top + 50,
          });
          r.dispatchEvent(e);
          i.dispatchEvent(e);
        } else {
          const e = new MouseEvent("mouseleave", {
            view: window,
            bubbles: true,
            cancelable: true,
          });
          r.dispatchEvent(e);
          i.dispatchEvent(e);
        }
        break;
      }
    }
  }
  async uploadGroupedImagesWithProgress(e = {}) {
    if (!e || typeof e !== "object" || Object.keys(e).length === 0) {
      this.vm.$message.warning("请传入分组图片对象");
      return {};
    }
    const t = Object.keys(e);
    let n = 0;
    t.forEach((t) => {
      if (Array.isArray(e[t])) {
        n += e[t].length;
      }
    });
    if (n === 0) {
      this.vm.$message.warning("没有需要上传的图片");
      return {};
    }
    let r = 0;
    const i = () => {
      const e = Math.round((r / n) * 100);
      if (this.vm.$notify && this.vm.$notify.closeAll) {
        this.vm.$notify.closeAll();
      }
      this.vm.$notify({
        title: "图片上传中",
        message: `已上传 ${r}/${n} 张图片`,
        type: "info",
        duration: 1000,
        customClass: "el-progress-notify",
        dangerouslyUseHTMLString: true,
        offset: 60,
        onClose: () => {},
      });
      if (this.vm.$refs && this.vm.$refs.uploadProgress) {
        this.vm.$refs.uploadProgress.percentage = e;
      }
    };
    const s = {};
    for (const o of t) {
      const t = e[o];
      if (Array.isArray(t) && t.length !== 0) {
        s[o] = [];
        for (const e of t) {
          try {
            const t = await (0,
            _utils_FileUploadUtil__WEBPACK_IMPORTED_MODULE_2__.V6)(e, {
              filename: o,
            });
            s[o].push(t);
          } catch (a) {
            s[o].push({
              success: false,
              url: e,
              error: a.message,
            });
          }
          r++;
          i();
        }
      } else {
        s[o] = [];
      }
    }
    if (this.vm.$notify.closeAll) {
      this.vm.$notify.closeAll();
    }
    this.vm.$message.success(`✅ 图片上传完成！共上传 ${r}/${n} 张图片`);
    return s;
  }
  findWorkingReferenceElement() {
    const e = document.querySelectorAll(
      ".drag-item .main-content.solid .trigger-item",
    );
    for (const n of e) {
      try {
        if (typeof getEventListeners !== "undefined") {
          const e = getEventListeners(n);
          if (e && e.click && e.click.length > 0) {
            return n;
          }
        }
      } catch (t) {}
      const e = n.parentElement.querySelector("img.image-item");
      if (e && e.src && !e.src.includes("placeholder")) {
        return n;
      }
    }
    return null;
  }
  debugDataModel() {
    this.findAllFormData();
    const e = this.findPageState();
    this.findStorageData();
    this.findGlobalVariables();
    this.testDraftSave();
    return {
      pageState: e,
      message: "请查看控制台输出的详细信息",
    };
  }
  findStorageData() {
    for (let e = 0; e < localStorage.length; e++) {
      const t = localStorage.key(e);
      if (
        t &&
        (t.includes("three") ||
          t.includes("image") ||
          t.includes("sell") ||
          t.includes("draft"))
      ) {
        const e = localStorage.getItem(t);
        if (e) {
          e.substring(0, 200);
          e.length;
        }
      }
    }
    for (let e = 0; e < sessionStorage.length; e++) {
      const t = sessionStorage.key(e);
      if (
        t &&
        (t.includes("three") ||
          t.includes("image") ||
          t.includes("sell") ||
          t.includes("draft"))
      ) {
        sessionStorage.getItem(t);
      }
    }
  }
  findGlobalVariables() {
    const e = [];
    for (const n in window) {
      try {
        const t = window[n];
        if (t && typeof t === "object") {
          const r = JSON.stringify(t).toLowerCase();
          if (
            r.includes("threetofour") ||
            r.includes("img.alicdn.com") ||
            r.includes("750x1000") ||
            r.includes("threeToFourImages")
          ) {
            e.push(n);
          }
        }
      } catch (t) {}
    }
    e.length;
  }
  testDraftSave() {
    const e = document.querySelectorAll(
      'button, .btn, [class*="save"], [class*="draft"]',
    );
    const t = [];
    e.forEach((e, n) => {
      const r = e.textContent || e.innerText || "";
      if (
        r.includes("保存") ||
        r.includes("草稿") ||
        r.includes("save") ||
        r.includes("draft")
      ) {
        t.push({
          index: n,
          text: r.trim(),
          element: e,
        });
      }
    });
    if (t.length > 0) {
      t.forEach((e) => {});
    }
    this.monitorNetworkRequests();
  }
  monitorNetworkRequests() {
    if (window.performance && window.performance.getEntriesByType) {
      const e = window.performance.getEntriesByType("resource");
      const t = e.slice(-10);
      t.forEach((e, t) => {
        if (!e.name.includes("draft") && !e.name.includes("save")) {
          e.name.includes("sell");
        }
      });
    }
  }
  async testFileUpload() {
    this.vm.$message.info("🚀 开始测试文件上传功能...");
    const e = [
      "https://img.alicdn.com/imgextra/i2/47315968/O1CN01zPGgDf1txOkJGZmvB_!!47315968.jpg",
      "https://img.alicdn.com/imgextra/i3/47315968/O1CN0150lXQC1txObHDBlFk_!!47315968.jpg_q50.jpg",
    ];
    try {
      this.vm.$message.info("测试1: 单张图片上传");
      const t = await (0,
      _utils_FileUploadUtil__WEBPACK_IMPORTED_MODULE_2__.V6)(e[0], {
        filename: "高质量测试图片_1.jpg",
        onProgress: (e) => {
          if (e.phase === "download") {
            this.vm.$message.info(`下载进度: ${e.progress.toFixed(1)}%`);
          } else if (e.phase === "upload") {
            this.vm.$message.info(`上传进度: ${e.progress.toFixed(1)}%`);
          }
        },
        onSuccess: (e) => {
          this.vm.$message.success(
            `单张图片上传成功! (${e.fileSize.toFixed(2)}KB)`,
          );
        },
        onError: (e) => {
          let t = "单张上传失败";
          if (e.response && e.response.errorCode === "QUALITY_TOO_LOW") {
            t = `图片质量过低 (${e.fileSize.toFixed(2)}KB)`;
          } else if (e.response && e.response.message) {
            t = e.response.message;
          }
          this.vm.$message.error(t);
        },
      });
      await this.delay(2000);
      this.vm.$message.info("测试2: 批量图片上传");
      const n = await (0,
      _utils_FileUploadUtil__WEBPACK_IMPORTED_MODULE_2__.UR)(e.slice(0, 2), {
        filename: "批量测试图片",
        maxConcurrent: 2,
        batchDelay: 1000,
        onProgress: (e) => {
          const t = ((e.currentIndex + 1) / e.totalCount) * 100;
          this.vm.$message.info(`批量进度: ${t.toFixed(1)}%`);
        },
      });
      const r = n.filter((e) => e.success).length;
      const i = n.length - r;
      const s = [
        "🎯 文件上传测试完成!",
        "",
        "📊 测试结果:",
        "✅ 单张上传: " + (t.success ? "成功" : "失败"),
        `📦 批量上传: ${r}/${n.length} 成功`,
        `❌ 失败数量: ${i}`,
        "",
        "⏰ 测试时间: " + new Date().toLocaleTimeString(),
        "🌐 测试平台: " + this.detectCurrentPlatform(),
      ].join("\n");
      this.vm.$alert(s, "📋 文件上传测试报告", {
        confirmButtonText: "确定",
        type: r === n.length && t.success ? "success" : "warning",
        customClass: "upload-test-dialog",
      });
      const a = {
        timestamp: Date.now(),
        singleResult: t,
        batchResults: n,
        summary: {
          singleSuccess: t.success,
          batchSuccess: r,
          batchTotal: n.length,
          platform: this.detectCurrentPlatform(),
        },
      };
      await _utils_db__WEBPACK_IMPORTED_MODULE_1__.default.setItem(
        "uploadTestResult",
        a,
      );
      this.vm.$message.success(
        `🎉 文件上传测试完成! 成功率: ${(((r + (t.success ? 1 : 0)) / (n.length + 1)) * 100).toFixed(1)}%`,
      );
    } catch (t) {
      this.vm.$message.error(`文件上传测试失败: ${t.message}`);
      this.vm.$alert(
        `错误类型: ${t.name || "Unknown"}\n错误信息: ${t.message}\n时间: ${new Date().toLocaleTimeString()}`,
        "❌ 上传测试失败",
        {
          confirmButtonText: "确定",
          type: "error",
        },
      );
    }
  }
  async testIndexDb() {
    if (
      !(await (0, _components_login__WEBPACK_IMPORTED_MODULE_3__.isLoggedIn)())
    ) {
      this.vm.$message.warning("请先登录后再测试文件上传");
      (0, _components_login__WEBPACK_IMPORTED_MODULE_3__.checkLoginStatus)(
        this.vm,
      ).then(() => {
        this.testFileUpload();
      });
      return;
    }
    this.testFileUpload();
  }
  delay(e) {
    return new Promise((t) => setTimeout(t, e));
  }
  detectCurrentPlatform() {
    const e = window.location.hostname.toLowerCase();
    if (e.includes("tmall.com")) {
      return "天猫";
    } else if (e.includes("taobao.com")) {
      return "淘宝";
    } else if (e.includes("jd.com")) {
      return "京东";
    } else if (e.includes("pdd.com")) {
      return "拼多多";
    } else {
      return "未知平台";
    }
  }
}
exports.A = TestUtils;

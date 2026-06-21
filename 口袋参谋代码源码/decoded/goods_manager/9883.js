var r = require("./4932.js");
var i = a(r);
var s = require("./5870.js");
function a(e) {
  if (e && e.__esModule) {
    return e;
  } else {
    return {
      default: e,
    };
  }
}
var o = false;
var l = false;
var c = undefined;
function u() {
  if (!i.default.prototype.$isServer) {
    var e = p.modalDom;
    if (e) {
      o = true;
    } else {
      o = false;
      e = document.createElement("div");
      p.modalDom = e;
      e.addEventListener("touchmove", function (e) {
        e.preventDefault();
        e.stopPropagation();
      });
      e.addEventListener("click", function () {
        if (p.doOnModalClick) {
          p.doOnModalClick();
        }
      });
    }
    return e;
  }
}
var d = {};
var p = {
  modalFade: true,
  getInstance: function (e) {
    return d[e];
  },
  register: function (e, t) {
    if (e && t) {
      d[e] = t;
    }
  },
  deregister: function (e) {
    if (e) {
      d[e] = null;
      delete d[e];
    }
  },
  nextZIndex: function () {
    return p.zIndex++;
  },
  modalStack: [],
  doOnModalClick: function () {
    var e = p.modalStack[p.modalStack.length - 1];
    if (e) {
      var t = p.getInstance(e.id);
      if (t && t.closeOnClickModal) {
        t.close();
      }
    }
  },
  openModal: function (e, t, n, r, a) {
    if (!i.default.prototype.$isServer && e && t !== undefined) {
      this.modalFade = a;
      var l = this.modalStack;
      for (var c = 0, d = l.length; c < d; c++) {
        var p = l[c];
        if (p.id === e) {
          return;
        }
      }
      var h = u();
      (0, s.addClass)(h, "v-modal");
      if (this.modalFade && !o) {
        (0, s.addClass)(h, "v-modal-enter");
      }
      if (r) {
        var f = r.trim().split(/\s+/);
        f.forEach(function (e) {
          return (0, s.addClass)(h, e);
        });
      }
      setTimeout(function () {
        (0, s.removeClass)(h, "v-modal-enter");
      }, 200);
      if (n && n.parentNode && n.parentNode.nodeType !== 11) {
        n.parentNode.appendChild(h);
      } else {
        document.body.appendChild(h);
      }
      if (t) {
        h.style.zIndex = t;
      }
      h.tabIndex = 0;
      h.style.display = "";
      this.modalStack.push({
        id: e,
        zIndex: t,
        modalClass: r,
      });
    }
  },
  closeModal: function (e) {
    var t = this.modalStack;
    var n = u();
    if (t.length > 0) {
      var r = t[t.length - 1];
      if (r.id === e) {
        if (r.modalClass) {
          var i = r.modalClass.trim().split(/\s+/);
          i.forEach(function (e) {
            return (0, s.removeClass)(n, e);
          });
        }
        t.pop();
        if (t.length > 0) {
          n.style.zIndex = t[t.length - 1].zIndex;
        }
      } else {
        for (var a = t.length - 1; a >= 0; a--) {
          if (t[a].id === e) {
            t.splice(a, 1);
            break;
          }
        }
      }
    }
    if (t.length === 0) {
      if (this.modalFade) {
        (0, s.addClass)(n, "v-modal-leave");
      }
      setTimeout(function () {
        if (t.length === 0) {
          if (n.parentNode) {
            n.parentNode.removeChild(n);
          }
          n.style.display = "none";
          p.modalDom = undefined;
        }
        (0, s.removeClass)(n, "v-modal-leave");
      }, 200);
    }
  },
};
Object.defineProperty(p, "zIndex", {
  configurable: true,
  get: function () {
    if (!l) {
      c = c || (i.default.prototype.$ELEMENT || {}).zIndex || 2000;
      l = true;
    }
    return c;
  },
  set: function (e) {
    c = e;
  },
});
function h() {
  if (!i.default.prototype.$isServer && p.modalStack.length > 0) {
    var e = p.modalStack[p.modalStack.length - 1];
    if (!e) {
      return;
    }
    var t = p.getInstance(e.id);
    return t;
  }
}
if (!i.default.prototype.$isServer) {
  window.addEventListener("keydown", function (e) {
    if (e.keyCode === 27) {
      var t = h();
      if (t && t.closeOnPressEscape) {
        if (t.handleClose) {
          t.handleClose();
        } else if (t.handleAction) {
          t.handleAction("cancel");
        } else {
          t.close();
        }
      }
    }
  });
}
exports.A = p;

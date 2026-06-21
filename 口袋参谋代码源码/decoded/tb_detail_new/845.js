function i(t, e, s, i, a, o, n, r) {
  var l;
  var c = typeof t === "function" ? t.options : t;
  if (e) {
    c.render = e;
    c.staticRenderFns = s;
    c._compiled = true;
  }
  if (i) {
    c.functional = true;
  }
  if (o) {
    c._scopeId = "data-v-" + o;
  }
  if (n) {
    l = function (t) {
      t =
        t ||
        (this.$vnode && this.$vnode.ssrContext) ||
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext);
      if (!t && typeof __VUE_SSR_CONTEXT__ !== "undefined") {
        t = __VUE_SSR_CONTEXT__;
      }
      if (a) {
        a.call(this, t);
      }
      if (t && t._registeredComponents) {
        t._registeredComponents.add(n);
      }
    };
    c._ssrRegister = l;
  } else if (a) {
    l = r
      ? function () {
          a.call(
            this,
            (c.functional ? this.parent : this).$root.$options.shadowRoot,
          );
        }
      : a;
  }
  if (l) {
    if (c.functional) {
      c._injectStyles = l;
      var d = c.render;
      c.render = function (t, e) {
        l.call(e);
        return d(t, e);
      };
    } else {
      var u = c.beforeCreate;
      c.beforeCreate = u ? [].concat(u, l) : [l];
    }
  }
  return {
    exports: t,
    options: c,
  };
}
require.d(exports, {
  A: function () {
    return i;
  },
});

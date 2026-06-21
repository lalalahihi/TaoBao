function o(t, e, n, o, i, a, r, s) {
  var c;
  var d = typeof t === "function" ? t.options : t;
  if (e) {
    d.render = e;
    d.staticRenderFns = n;
    d._compiled = true;
  }
  if (o) {
    d.functional = true;
  }
  if (a) {
    d._scopeId = "data-v-" + a;
  }
  if (r) {
    c = function (t) {
      t =
        t ||
        (this.$vnode && this.$vnode.ssrContext) ||
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext);
      if (!t && typeof __VUE_SSR_CONTEXT__ !== "undefined") {
        t = __VUE_SSR_CONTEXT__;
      }
      if (i) {
        i.call(this, t);
      }
      if (t && t._registeredComponents) {
        t._registeredComponents.add(r);
      }
    };
    d._ssrRegister = c;
  } else if (i) {
    c = s
      ? function () {
          i.call(
            this,
            (d.functional ? this.parent : this).$root.$options.shadowRoot,
          );
        }
      : i;
  }
  if (c) {
    if (d.functional) {
      d._injectStyles = c;
      var l = d.render;
      d.render = function (t, e) {
        c.call(e);
        return l(t, e);
      };
    } else {
      var p = d.beforeCreate;
      d.beforeCreate = p ? [].concat(p, c) : [c];
    }
  }
  return {
    exports: t,
    options: d,
  };
}
require.d(exports, {
  A: function () {
    return o;
  },
});

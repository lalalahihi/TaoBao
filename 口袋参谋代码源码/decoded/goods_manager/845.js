function r(e, t, n, r, i, s, a, o) {
  var l;
  var c = typeof e === "function" ? e.options : e;
  if (t) {
    c.render = t;
    c.staticRenderFns = n;
    c._compiled = true;
  }
  if (r) {
    c.functional = true;
  }
  if (s) {
    c._scopeId = "data-v-" + s;
  }
  if (a) {
    l = function (e) {
      e =
        e ||
        (this.$vnode && this.$vnode.ssrContext) ||
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext);
      if (!e && typeof __VUE_SSR_CONTEXT__ !== "undefined") {
        e = __VUE_SSR_CONTEXT__;
      }
      if (i) {
        i.call(this, e);
      }
      if (e && e._registeredComponents) {
        e._registeredComponents.add(a);
      }
    };
    c._ssrRegister = l;
  } else if (i) {
    l = o
      ? function () {
          i.call(
            this,
            (c.functional ? this.parent : this).$root.$options.shadowRoot,
          );
        }
      : i;
  }
  if (l) {
    if (c.functional) {
      c._injectStyles = l;
      var u = c.render;
      c.render = function (e, t) {
        l.call(t);
        return u(e, t);
      };
    } else {
      var d = c.beforeCreate;
      c.beforeCreate = d ? [].concat(d, l) : [l];
    }
  }
  return {
    exports: e,
    options: c,
  };
}
require.d(exports, {
  A: function () {
    return r;
  },
});

require.d(exports, {
  kM: function () {
    return a;
  },
});
var i = require("./491.js");
function a(t, e) {
  if (t && typeof t === "string") {
    (0, i.$P)(
      "/plugin/api/feature/track",
      {
        featureCode: t,
      },
      (t) => {
        if (t && t.state) {
          if (e) {
            e(true);
          }
        } else if (e) {
          e(false);
        }
      },
      (t) => {
        if (e) {
          e(false);
        }
      },
    );
  } else if (e) {
    e(false);
  }
}

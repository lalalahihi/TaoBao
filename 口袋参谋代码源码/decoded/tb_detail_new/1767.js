module.exports = function (t) {
  return {
    iterator: t,
    next: t.next,
    done: false,
  };
};

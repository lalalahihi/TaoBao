module.exports = function (e) {
  return {
    iterator: e,
    next: e.next,
    done: false,
  };
};

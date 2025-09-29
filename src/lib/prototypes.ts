String.prototype.slugify = function () {
  return this.trim().toLowerCase().replace(/\s+/g, '-');
};

String.prototype.slugify = function (this: string) {
  return this.trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
};

export {};

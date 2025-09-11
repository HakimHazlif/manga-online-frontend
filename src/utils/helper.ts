export function getPictureUrlFormat(slug: string, category: string = 'manga') {
  return `https://www.onma.top/uploads/${category}/${slug}/cover/cover_250x350.jpg`;
}

export function getDateDiffInSeconds(date: Date | string): number {
  const now = new Date();
  const past = new Date(date);
  return Math.floor((now.getTime() - past.getTime()) / 1000);
}

export function getDateAgoFormat(date: Date | string): string {
  const diff = getDateDiffInSeconds(date);

  if (diff < 60) return `منذ ${diff} ثانية`;
  if (diff < 3600) return `منذ ${Math.floor(diff / 60)} دقيقة`;
  if (diff < 86400) return `منذ ${Math.floor(diff / 3600)} ساعة`;
  if (diff < 604800) return `منذ ${Math.floor(diff / 86400)} يوم`;
  if (diff < 2629800) return `منذ ${Math.floor(diff / 604800)} أسبوع`;
  if (diff < 31557600) return `منذ ${Math.floor(diff / 2629800)} شهر`;
  return `منذ ${Math.floor(diff / 31557600)} عام`;
}

export function isNewItemExpired(date: Date | string): boolean {
  const diff = getDateDiffInSeconds(date);

  // the item get expired after a week
  if (diff < 2629800) return true;
  return false;
}

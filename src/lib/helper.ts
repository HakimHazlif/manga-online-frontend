export function getPictureUrlFormat(slug: string, category: string = 'manga') {
  return `${process.env.SITE_URL}/uploads/${category}/${slug}/cover/cover_250x350.jpg`;
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000_000) {
    const val = n / 1_000_000_000;
    return val % 1 === 0 ? `${val}B` : `${val.toFixed(2)}B`;
  }
  if (n >= 1_000_000) {
    const val = n / 1_000_000;
    return val % 1 === 0 ? `${val}M` : `${val.toFixed(2)}M`;
  }
  if (n >= 1_000) {
    const val = n / 1_000;
    return val % 1 === 0 ? `${val}K` : `${val.toFixed(2)}K`;
  }
  return String(n);
}

export function getDateDiffInSeconds(date: Date | string): number {
  const now = new Date();
  const past = new Date(date);
  return Math.floor((now.getTime() - past.getTime()) / 1000);
}

export function getDateAgoFormat(date: Date | string): string {
  const diff = getDateDiffInSeconds(date);

  if (diff < 60) return getDateAgoExpression(diff, 'ثانية', 'ثانيتين', 'ثوان');
  if (diff < 3600)
    return getDateAgoExpression(
      Math.floor(diff / 60),
      'دقيقة',
      'دقيقتين',
      'دقائق',
    );
  if (diff < 86400)
    return getDateAgoExpression(
      Math.floor(diff / 3600),
      'ساعة',
      'ساعتين',
      'ساعات',
    );
  if (diff < 604800)
    return getDateAgoExpression(
      Math.floor(diff / 86400),
      'يوما',
      'يومين',
      'أيام',
    );
  if (diff < 2629800)
    return getDateAgoExpression(
      Math.floor(diff / 604800),
      'أسبوعا',
      'أسبوعين',
      'أسابيع',
    );
  if (diff < 31557600)
    return getDateAgoExpression(
      Math.floor(diff / 2629800),
      'شهرا',
      'شهرين',
      'أشهر',
    );
  return getDateAgoExpression(
    Math.floor(diff / 31557600),
    'سنة',
    'سنتين',
    'سنوات',
  );
}

export function isNewItemExpired(date: Date | string): boolean {
  const diff = getDateDiffInSeconds(date);

  // the item get expired after a week
  if (diff < 2629800) return true;
  return false;
}

function getDateAgoExpression(
  dateCount: number,
  singleExpression: string,
  doubleExpression: string,
  severalExpression: string,
): string {
  const daySyntaxt =
    dateCount <= 10 && dateCount !== 1
      ? dateCount === 2
        ? doubleExpression
        : severalExpression
      : singleExpression;

  return `منذ ${dateCount === 2 ? '' : dateCount} ${daySyntaxt}`;
}

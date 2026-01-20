import { NumberSuffixeObj, numberSuffixes } from '@/constants/numricObjects';

export function setCommentFormData(
  content: string | undefined = undefined,
  images: (File | null | undefined)[] = [],
): FormData {
  const formData = new FormData();
  if (content) formData.append('content', content);

  if (images.length)
    images?.forEach((file) => {
      if (file instanceof File) {
        formData.append('images', file);
      }
    });

  return formData;
}

export function getPictureUrlFormat(
  slug: string,
  category: 'manga' = 'manga',
): string {
  return `${process.env.SITE_URL}/uploads/${category}/${slug}/cover/cover_250x350.jpg`;
}

export function getChapterPageImageURLFormat(
  slug: string,
  chapterSlug: string,
  pageSlug: string,
): string {
  return `${process.env.SITE_URL}/uploads/manga/${slug}/chapters/${chapterSlug}/${pageSlug}`;
}

export function trimRatingDecimals(ratingScore: number): number {
  return ratingScore % 1 === 0 ? ratingScore : Number(ratingScore?.toFixed(2));
}

export function formatNumber(n: number): string {
  const { billion, million, thousand } = numberSuffixes;

  if (n >= billion.coefficient) return getStringFormat(billion);
  if (n >= million.coefficient) return getStringFormat(million);
  if (n >= thousand.coefficient) return getStringFormat(thousand);

  return String(n);

  function getStringFormat(coeObj: NumberSuffixeObj) {
    const val = n / coeObj.coefficient;
    return val % 1 === 0
      ? `${val}${coeObj.letter}`
      : `${val.toFixed(1)}${coeObj.letter}`;
  }
}

export function getDateDiffInSeconds(date: Date | string): number {
  const now = new Date();
  const past = new Date(date);
  return Math.floor((now.getTime() - past.getTime()) / 1000);
}

export function getDateAgoFormat(date: Date | string): string {
  const diff = getDateDiffInSeconds(date);

  if (diff < 60)
    return getMorphologyExpression(diff, 'ثانية', 'ثانيتين', 'ثوان');
  if (diff < 3600)
    return getMorphologyExpression(
      Math.floor(diff / 60),
      'دقيقة',
      'دقيقتين',
      'دقائق',
    );
  if (diff < 86400)
    return getMorphologyExpression(
      Math.floor(diff / 3600),
      'ساعة',
      'ساعتين',
      'ساعات',
    );
  if (diff < 604800)
    return getMorphologyExpression(
      Math.floor(diff / 86400),
      'يوم',
      'يومين',
      'أيام',
    );
  if (diff < 2629800)
    return getMorphologyExpression(
      Math.floor(diff / 604800),
      'أسبوع',
      'أسبوعين',
      'أسابيع',
    );
  if (diff < 31557600)
    return getMorphologyExpression(
      Math.floor(diff / 2629800),
      'شهر',
      'شهرين',
      'أشهر',
    );
  return getMorphologyExpression(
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

export function getMorphologyExpression(
  itemsCount: number,
  singleExpression: string,
  doubleExpression: string,
  severalExpression: string,
): string {
  const daySyntaxt =
    itemsCount <= 10 && itemsCount !== 1
      ? itemsCount === 2
        ? doubleExpression
        : severalExpression
      : singleExpression;

  return `${itemsCount === 2 ? '' : itemsCount} ${daySyntaxt}`;
}

export function getMorphologDate(
  dateCount: number,
  singleExpression: string,
  doubleExpression: string,
  severalExpression: string,
): string {
  return `منذ ${getMorphologyExpression(dateCount, singleExpression, doubleExpression, severalExpression)}`;
}

export function getPageImageURL(
  slug: string,
  chapterSlug: string,
  pageSlug: string,
): string {
  return `${process.env.SITE_URL}/uploads/manga/${slug}/chapters/${chapterSlug}/${pageSlug}`;
}

export function getCoverUrlFormat(
  slug: string,
  category: 'manga' = 'manga',
): string {
  return `${process.env.SITE_URL}/uploads/${category}/${slug}/cover/cover_250x350.jpg`;
}

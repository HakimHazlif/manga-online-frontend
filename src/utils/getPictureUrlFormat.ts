export function getPictureUrlFormat(slug: string, category: string = 'manga') {
  return `https://www.onma.top/uploads/${category}/${slug}/cover/cover_250x350.jpg`;
}

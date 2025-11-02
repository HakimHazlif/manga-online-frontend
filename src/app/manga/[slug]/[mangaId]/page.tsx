import { getPopularManga } from '@/services/manga.action';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const manga = await getPopularManga();

  return manga.map((m) => ({ slug: m.slug, id: m.id }));
}

const MangaPage = () => null;

export default MangaPage;

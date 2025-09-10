import { getManga, getPopularManga } from '@/lib/actions/manga.action';
import { Manga } from '@/types/manga';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  const manga = await getPopularManga();

  return manga.map((m) => ({ slug: m.slug }));
}

const MangaPage = async ({
  params,
}: {
  params: {
    slug: string;
  };
}) => {
  const { slug } = await params;
  const manga: Manga = await getManga(slug);

  return (
    <main>
      <h1>{manga.name}</h1>
    </main>
  );
};

export default MangaPage;

import { ReactNode } from 'react';
import Tabs from './Tabs';

const MangaContentSection = ({
  children,
  mangaId,
}: {
  children: ReactNode;
  mangaId: number;
}) => {
  // let CurrentComponent: ReactNode;
  // switch (activeTab) {
  //   case 'chapters':
  //     CurrentComponent = <MangaChapters mangaId={manga.id} />;
  //     break;
  //   case 'similar':
  //     CurrentComponent = <SimilarManga mangaId={manga.id} />;
  //     break;
  // }

  return (
    <section className="max-w-7xl mx-auto px-4 pb-8 pt-14">
      <Tabs mangaId={mangaId} />

      {children}
    </section>
  );
};

export default MangaContentSection;

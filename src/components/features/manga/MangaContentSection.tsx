import { ReactNode } from 'react';
import Tabs from '../../ui/Tabs';

const MangaContentSection = ({ children }: { children: ReactNode }) => {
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
      <Tabs />

      {children}
    </section>
  );
};

export default MangaContentSection;

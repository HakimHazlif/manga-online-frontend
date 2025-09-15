'use client';

import { ReactNode, useState } from 'react';
import Tabs from '../../ui/Tabs';
import { Manga } from '@/types/manga';
import MangaDetails from './MangaDetails';
import MangaChapters from './MangaChapters';
import SimilarManga from './SimilarManga';

export type MangaTab = { id: string; label: string };

export const tabs: MangaTab[] = [
  { id: 'overview', label: 'نظرة عامة' },
  { id: 'chapters', label: 'الفصول' },
  { id: 'reviews', label: 'المراجعات' },
  { id: 'similar', label: 'مماثلة' },
];

const MangaContentSection = ({ manga }: { manga: Manga }) => {
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  let CurrentComponent: ReactNode;
  switch (activeTab) {
    case 'overview':
      CurrentComponent = <MangaDetails summary={manga.summary} />;
      break;
    case 'chapters':
      CurrentComponent = <MangaChapters mangaId={manga.id} />;
      break;
    case 'similar':
      CurrentComponent = <SimilarManga mangaId={manga.id} />;
      break;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 pb-8 pt-14">
      <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />

      {CurrentComponent}
    </section>
  );
};

export default MangaContentSection;

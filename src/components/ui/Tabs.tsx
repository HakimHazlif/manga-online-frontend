'use client';

import { Dispatch, SetStateAction } from 'react';
import { MangaTab } from '../features/manga/MangaContentSection';

const Tabs = ({
  tabs,
  activeTab,
  setActiveTab,
}: {
  tabs: MangaTab[];
  activeTab: string;
  setActiveTab: Dispatch<SetStateAction<string>>;
}) => {
  return (
    <div className={`grid grid-cols-4 mb-8 border-b border-slate-600`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`py-4 px-2 font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === tab.id
              ? 'border-primary-400 text-primary-400'
              : 'border-transparent text-zinc-400 hover:text-white'
          }`}
          data-testid="tab-button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Tabs;

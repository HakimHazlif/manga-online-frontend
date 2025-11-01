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
    <div
      className={`grid mb-8 border-b border-color-4`}
      style={{
        gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`,
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`py-4 px-2 font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === tab.id
              ? 'border-primary-400 text-primary-400'
              : 'border-transparent text-color-2 hover:text-color-1'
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

'use client';

import { PageTypes } from '@/types/chapter';
import { ReaderContextValue } from '@/types/contextsValues.type';
import { Slugs } from '@/types/general';
import { useRouter } from 'next/navigation';
import { createContext, ReactNode, useContext, useState } from 'react';

const ReaderContext = createContext<ReaderContextValue | null>(null);

const ReaderContextProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>(() => {
    if (typeof window !== 'undefined') {
      const storagedViewMode = localStorage.getItem('viewMode');

      if (storagedViewMode === 'vertical' || storagedViewMode === 'horizontal')
        return storagedViewMode;
    }
    return 'vertical';
  });
  const [pages, setPages] = useState<PageTypes[]>([]);
  const [currentPage, setCurrentPage] = useState<PageTypes | undefined>(
    undefined,
  );
  const [pageSlugs, setPageSlugs] = useState<Slugs>({
    prevSlug: null,
    nextSlug: null,
  });
  const [isFirstPage, setIsFirstPage] = useState<boolean>(false);
  const [isLastPage, setIsLastPage] = useState<boolean>(false);

  function goToPreviousPage(): void {
    if (isFirstPage) {
      if (pageSlugs.prevSlug) router.push(`../${pageSlugs.prevSlug}/1`);
      return;
    }

    if (!currentPage?.slug) return;

    router.push(`./${currentPage.slug - 1}`);
  }

  function goToNextPage(): void {
    if (isLastPage) {
      if (pageSlugs.nextSlug) router.push(`../${pageSlugs.nextSlug}/1`);
      return;
    }

    if (!currentPage?.slug) return;

    router.push(`./${currentPage.slug + 1}`);
  }

  function handleViewModeToggle(view: 'vertical' | 'horizontal') {
    localStorage.setItem('viewMode', view);
    setViewMode(view);
  }

  return (
    <ReaderContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        isFirstPage,
        setIsFirstPage,
        isLastPage,
        setIsLastPage,
        viewMode,
        setViewMode,
        pages,
        setPages,
        pageSlugs,
        setPageSlugs,
        goToPreviousPage,
        goToNextPage,
        handleViewModeToggle,
      }}
    >
      {children}
    </ReaderContext.Provider>
  );
};

export const useReader = () => {
  return useContext(ReaderContext) as ReaderContextValue;
};

export default ReaderContextProvider;

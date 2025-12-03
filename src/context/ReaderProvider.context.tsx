import { PageTypes } from '@/types/chapter';
import { CategoryType } from '@/types/general';
import { useParams, useRouter } from 'next/navigation';
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from 'react';

type Slugs = {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
};

type ReaderContextValue = {
  currentPage: PageTypes | undefined;
  setCurrentPage: Dispatch<SetStateAction<PageTypes | undefined>>;
  isFirstPage: boolean;
  setIsFirstPage: Dispatch<SetStateAction<boolean>>;
  isLastPage: boolean;
  setIsLastPage: Dispatch<SetStateAction<boolean>>;
  viewMode: 'vertical' | 'horizontal';
  setViewMode: Dispatch<SetStateAction<'vertical' | 'horizontal'>>;
  pages: PageTypes[];
  setPages: Dispatch<SetStateAction<PageTypes[]>>;
  pageSlugs: Slugs;
  setPageSlugs: Dispatch<SetStateAction<Slugs>>;
  currentItemData: { itemId: number; category: CategoryType } | undefined;
  setCurrentItemData: Dispatch<
    SetStateAction<{ itemId: number; category: CategoryType } | undefined>
  >;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
};

const ReaderContext = createContext<ReaderContextValue | null>(null);

const ReaderContextProvider = ({ children }: { children: ReactNode }) => {
  // const pageNumber = Number(useParams().pageNumber);
  const router = useRouter();

  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>(
    'vertical',
  );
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

  // because we use slugs as params, we actually have to use State here to prevent any kind of prop drilling
  const [currentItemData, setCurrentItemData] = useState<
    { itemId: number; category: CategoryType } | undefined
  >(undefined);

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
        currentItemData,
        setCurrentItemData,
        goToPreviousPage,
        goToNextPage,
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

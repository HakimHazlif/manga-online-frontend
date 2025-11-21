import { PageTypes } from '@/types/chapter';
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from 'react';

type ReaderContextValue = {
  viewMode: 'vertical' | 'horizontal';
  setViewMode: Dispatch<SetStateAction<'vertical' | 'horizontal'>>;
  pages: PageTypes[];
  setPages: Dispatch<SetStateAction<PageTypes[]>>;
  getCurrentPage: (pageSlug: number | null) => PageTypes | undefined;
};

const ReaderContext = createContext<ReaderContextValue | null>(null);

const ReaderContextProvider = ({ children }: { children: ReactNode }) => {
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>(
    'vertical',
  );
  const [pages, setPages] = useState<PageTypes[]>([]);

  function getCurrentPage(pageSlug: number | null): PageTypes | undefined {
    if (!pageSlug) return undefined;

    return pages.find((p) => p.slug === pageSlug);
  }

  return (
    <ReaderContext.Provider
      value={{
        viewMode,
        setViewMode,
        pages,
        setPages,
        getCurrentPage,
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

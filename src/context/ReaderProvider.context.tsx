'use client';

import { PageTypes } from '@/types/chapter';
import { ReaderContextValue } from '@/types/contextsValues.type';
import { Slugs } from '@/types/general';
import { useRouter } from 'next/navigation';
import {
  createContext,
  ReactNode,
  useContext,
  useReducer,
  useRef,
  useState,
} from 'react';

export type ReaderState = {
  pages: PageTypes[];
  viewMode: 'vertical' | 'horizontal' | (() => 'vertical' | 'horizontal');
  currentPage: PageTypes | undefined;
  pageSlugs: Slugs;
  isFirstPage: boolean;
  isLastPage: boolean;
};

export type ReaderTogglesState = {
  showFooter: boolean;
  showHeader: boolean;
  preventMouseEvents: boolean;
};

export type ReaderAction =
  | { type: 'change-view-mode' }
  | {
      type: 'assign-pages';
      payload: {
        pages: PageTypes[];
        pageNumber: number;
        prevSlug: string | null | undefined;
        nextSlug: string | null | undefined;
      };
    };

export type ReaderTogglesAction = {
  type:
    | 'toggle-both'
    | 'close-footer'
    | 'open-footer'
    | 'close-header'
    | 'open-header';
};

const initialReacderState: ReaderState = {
  pages: [],
  viewMode: () => {
    if (typeof window !== 'undefined') {
      const storagedViewMode = localStorage.getItem('viewMode');

      if (storagedViewMode === 'vertical' || storagedViewMode === 'horizontal')
        return storagedViewMode;
    }
    return 'vertical';
  },
  currentPage: undefined,
  pageSlugs: {
    prevSlug: null,
    nextSlug: null,
  },
  isFirstPage: false,
  isLastPage: false,
};

const initialReaderToggles: ReaderTogglesState = {
  showFooter: false,
  showHeader: false,
  preventMouseEvents: false,
};

function reducerReader(state: ReaderState, action: ReaderAction): ReaderState {
  switch (action.type) {
    case 'change-view-mode':
      const viewMode =
        state.viewMode === 'vertical' ? 'horizontal' : 'vertical';

      localStorage.setItem('viewMode', viewMode);
      return { ...state, viewMode };

    case 'assign-pages':
      const { pages, pageNumber, prevSlug, nextSlug } = action.payload;

      return {
        ...state,
        pages,
        currentPage: pages.find((p) => p.slug === pageNumber),
        pageSlugs: {
          prevSlug,
          nextSlug,
        },
        isFirstPage: pages.findIndex((el) => el.slug === pageNumber) === 0,
        isLastPage:
          pages.findIndex((el) => el.slug === pageNumber) === pages.length - 1,
      };
  }
}

function reducerReaderToggles(
  state: ReaderTogglesState,
  action: ReaderTogglesAction,
): ReaderTogglesState {
  switch (action.type) {
    case 'open-header':
      return {
        ...state,
        showHeader: state.preventMouseEvents ? state.showHeader : true,
      };
    case 'close-header':
      return {
        ...state,
        showHeader: state.preventMouseEvents ? state.showHeader : false,
      };
    case 'open-footer':
      return {
        ...state,
        showFooter: state.preventMouseEvents ? state.showFooter : true,
      };
    case 'close-footer':
      return {
        ...state,
        showFooter: state.preventMouseEvents ? state.showFooter : false,
      };
    case 'toggle-both':
      return {
        showHeader: !state.showHeader,
        showFooter: !state.showFooter,
        preventMouseEvents: !state.preventMouseEvents,
      };
  }
}

const ReaderContext = createContext<ReaderContextValue | null>(null);

const ReaderContextProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  const [commentsPopup, setCommentsPopup] = useState<boolean>(false);
  const [settingsPopup, setSettingsPopup] = useState<boolean>(false);
  const commentsPopupRef = useRef<HTMLDivElement | null>(null);
  const settingsPopupRef = useRef<HTMLDivElement | null>(null);
  const commentsButtonRef = useRef<HTMLButtonElement | null>(null);
  const settingsButtonRef = useRef<HTMLButtonElement | null>(null);

  const [readerState, dispatchReader] = useReducer(
    reducerReader,
    initialReacderState,
  );
  const [readerToggles, dispatchToggles] = useReducer(
    reducerReaderToggles,
    initialReaderToggles,
  );

  function goToPreviousPage(): void {
    if (readerState.isFirstPage) {
      if (readerState.pageSlugs.prevSlug)
        router.push(`../${readerState.pageSlugs.prevSlug}/1`);
      return;
    }

    if (!readerState.currentPage?.slug) return;

    router.push(`./${readerState.currentPage.slug - 1}`);
  }

  function goToNextPage(): void {
    if (readerState.isLastPage) {
      if (readerState.pageSlugs.nextSlug)
        router.push(`../${readerState.pageSlugs.nextSlug}/1`);
      return;
    }

    if (!readerState.currentPage?.slug) return;

    router.push(`./${readerState.currentPage.slug + 1}`);
  }

  function handleCloseCommentsPopup() {
    setCommentsPopup(false);
  }
  function handleCloseSettingsPopup() {
    setSettingsPopup(false);
  }

  return (
    <ReaderContext.Provider
      value={{
        readerState,
        dispatchReader,
        readerToggles,
        dispatchToggles,
        goToPreviousPage,
        goToNextPage,
        handleCloseSettingsPopup,
        handleCloseCommentsPopup,
        commentsPopup,
        setCommentsPopup,
        settingsPopup,
        setSettingsPopup,
        settingsPopupRef,
        commentsPopupRef,
        commentsButtonRef,
        settingsButtonRef,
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

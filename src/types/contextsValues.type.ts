import { Dispatch, SetStateAction } from 'react';
import { PageTypes } from './chapter';
import { ThemeStatus } from './user.enum';
import { CommentableTypes } from './enums';
import { Slugs } from './general';

export type ThemeContextType = {
  theme: ThemeStatus;
};

export interface ReaderContextValue {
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
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  handleViewModeToggle: (view: 'vertical' | 'horizontal') => void;
}

export interface CommentsContextType {
  openCommentField: number | null;
  setOpenCommentField: Dispatch<SetStateAction<number | null>>;
  openCommentUpdate: number | null;
  setOpenCommentUpdate: Dispatch<SetStateAction<number | null>>;
  currentItemData: { itemId: number; category: CommentableTypes } | undefined;
  setCurrentItemData: Dispatch<
    SetStateAction<{ itemId: number; category: CommentableTypes } | undefined>
  >;
  currentParentCommentId: number | undefined;
  setCurrentParentCommentId: Dispatch<SetStateAction<number | undefined>>;
}

import { ActionDispatch, Dispatch, RefObject, SetStateAction } from 'react';
import { PageTypes } from './chapter';
import { ThemeStatus } from './user.enum';
import { CommentableTypes } from './enums';
import { Slugs } from './general';
import {
  ReaderAction,
  ReaderState,
  ReaderTogglesAction,
  ReaderTogglesState,
} from '@/context/ReaderProvider.context';

export type ThemeContextType = {
  theme: ThemeStatus;
};

export interface ReaderContextValue {
  readerState: ReaderState;
  dispatchReader: ActionDispatch<[action: ReaderAction]>;
  readerToggles: ReaderTogglesState;
  dispatchToggles: ActionDispatch<[action: ReaderTogglesAction]>;
  goToPreviousPage: () => void;
  goToNextPage: () => void;
  handleCloseCommentsPopup: () => void;
  commentsPopup: boolean;
  setCommentsPopup: Dispatch<SetStateAction<boolean>>;
  commentsPopupRef: RefObject<HTMLDivElement | null>;
  commentsButtonRef: RefObject<HTMLButtonElement | null>;
  isScrolling: boolean;
  setIsScrolling: Dispatch<SetStateAction<boolean>>;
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

'use client';

import { CommentsContextType } from '@/features/comment/types/commentsContext';
import { CommentableTypes } from '@/features/comment/enums/enums';
import { createContext, ReactNode, useContext, useState } from 'react';

const CommentsContext = createContext<CommentsContextType | null>(null);

const CommentsContextProvider = ({ children }: { children: ReactNode }) => {
  const [openCommentField, setOpenCommentField] = useState<string | null>(null);
  const [openCommentUpdate, setOpenCommentUpdate] = useState<string | null>(
    null,
  );
  const [currentParentCommentId, setCurrentParentCommentId] = useState<
    string | undefined
  >(undefined);

  // because we use slugs as params, we actually have to use State here to prevent any kind of prop drilling
  const [currentItemData, setCurrentItemData] = useState<
    { itemId: string; category: CommentableTypes } | undefined
  >(undefined);

  return (
    <CommentsContext.Provider
      value={{
        openCommentField,
        setOpenCommentField,
        openCommentUpdate,
        setOpenCommentUpdate,
        currentItemData,
        setCurrentItemData,
        currentParentCommentId,
        setCurrentParentCommentId,
      }}
    >
      {children}
    </CommentsContext.Provider>
  );
};

export const useCommentContext = () =>
  useContext(CommentsContext) as CommentsContextType;

export default CommentsContextProvider;

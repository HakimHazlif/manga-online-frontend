'use client';

import { CommentsContextType } from '@/types/contextsValues.type';
import { CommentableTypes } from '@/types/enums';
import { createContext, ReactNode, useContext, useState } from 'react';

const CommentsContext = createContext<CommentsContextType | null>(null);

const CommentsContextProvider = ({ children }: { children: ReactNode }) => {
  const [openCommentField, setOpenCommentField] = useState<number | null>(null);

  // because we use slugs as params, we actually have to use State here to prevent any kind of prop drilling
  const [currentItemData, setCurrentItemData] = useState<
    { itemId: number; category: CommentableTypes } | undefined
  >(undefined);

  return (
    <CommentsContext.Provider
      value={{
        openCommentField,
        setOpenCommentField,
        currentItemData,
        setCurrentItemData,
      }}
    >
      {children}
    </CommentsContext.Provider>
  );
};

export const useCommentContext = () =>
  useContext(CommentsContext) as CommentsContextType;

export default CommentsContextProvider;
